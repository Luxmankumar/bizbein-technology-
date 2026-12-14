import { NextResponse } from "next/server";
import { requireAdmin } from "../../../lib/auth";
import { addDocument, listCollection } from "../../../lib/db";
import { sendNotificationEmail } from "../../../lib/email";
import { adminStorage } from "../../../lib/firebaseAdmin";
import { checkRateLimit } from "../../../lib/rateLimit";
import { verifyRecaptcha } from "../../../lib/recaptcha";

const ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export async function GET(request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const applications = await listCollection("applications");
  return NextResponse.json({ applications });
}

export async function POST(request) {
  const limit = checkRateLimit(request, { limit: 4, windowMs: 60_000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many applications submitted. Please try again shortly." },
      { status: 429 }
    );
  }

  try {
    const form = await request.formData();
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const jobId = String(form.get("jobId") || "").trim();
    const jobTitle = String(form.get("jobTitle") || "General Application").trim();
    const note = String(form.get("note") || "").trim();
    const recaptchaToken = String(form.get("recaptchaToken") || "").trim();
    const resume = form.get("resume");

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and phone are required." },
        { status: 400 }
      );
    }

    const captcha = await verifyRecaptcha(recaptchaToken);
    if (!captcha.ok) {
      return NextResponse.json({ error: captcha.error }, { status: 400 });
    }

    let resumeUrl = "";
    let resumeName = "";

    if (resume && typeof resume === "object" && "arrayBuffer" in resume && resume.size > 0) {
      if (!ALLOWED_TYPES.has(resume.type)) {
        return NextResponse.json(
          { error: "Resume must be a PDF, DOC, or DOCX file." },
          { status: 400 }
        );
      }
      if (resume.size > MAX_SIZE_BYTES) {
        return NextResponse.json(
          { error: "Resume file size must be 5 MB or less." },
          { status: 400 }
        );
      }

      resumeName = resume.name || "resume.pdf";
      if (adminStorage) {
        const buffer = Buffer.from(await resume.arrayBuffer());
        const safeName = resumeName.replace(/[^a-zA-Z0-9._-]/g, "_");
        const path = `resumes/${Date.now()}-${safeName}`;
        const bucket = adminStorage.bucket();
        const file = bucket.file(path);
        await file.save(buffer, { contentType: resume.type });
        const [signedUrl] = await file.getSignedUrl({
          action: "read",
          expires: "2030-01-01",
        });
        resumeUrl = signedUrl;
      }
    }

    const saved = await addDocument("applications", {
      name,
      email,
      phone,
      jobId,
      jobTitle,
      note,
      resumeName,
      resumeUrl,
    });

    await sendNotificationEmail({
      subject: `[BizBein Careers] Application for ${jobTitle} — ${name}`,
      replyTo: email,
      html: `<h2>New Job Application</h2>
        <p><strong>Role:</strong> ${jobTitle}</p>
        <p><strong>Candidate:</strong> ${name} (${email}, ${phone})</p>
        <p><strong>Resume:</strong> ${resumeUrl ? `<a href="${resumeUrl}">${resumeName}</a>` : resumeName || "Not attached"}</p>
        <p><strong>Note:</strong> ${note || "—"}</p>`,
    }).catch(() => {});

    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to submit application." }, { status: 500 });
  }
}
