import { NextResponse } from "next/server";
import { requireAdmin } from "../../../lib/auth";
import { addDocument, listCollection } from "../../../lib/db";
import { sendNotificationEmail } from "../../../lib/email";
import { checkRateLimit } from "../../../lib/rateLimit";
import { verifyRecaptcha } from "../../../lib/recaptcha";

export async function GET(request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const enrollments = await listCollection("enrollments");
  return NextResponse.json({ enrollments });
}

export async function POST(request) {
  const limit = checkRateLimit(request, { limit: 5, windowMs: 60_000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many enrollment requests. Please wait a minute." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const college = String(body.college || "").trim();
    const program = String(body.program || "").trim();
    const track = String(body.track || "").trim();

    if (!name || !email || !phone || !program) {
      return NextResponse.json(
        { error: "Name, email, phone, and program are required." },
        { status: 400 }
      );
    }

    const captcha = await verifyRecaptcha(body.recaptchaToken);
    if (!captcha.ok) {
      return NextResponse.json({ error: captcha.error }, { status: 400 });
    }

    const enrollment = await addDocument("enrollments", {
      name,
      email,
      phone,
      college,
      program,
      track,
    });

    await sendNotificationEmail({
      subject: `[BizBein Training] Enrollment: ${program} — ${name}`,
      replyTo: email,
      html: `<h2>New Training Enrollment</h2>
        <p><strong>Student:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email} | <strong>Phone:</strong> ${phone}</p>
        <p><strong>College:</strong> ${college || "Not specified"}</p>
        <p><strong>Program:</strong> ${program}</p>
        <p><strong>Track:</strong> ${track || "Not specified"}</p>`,
    }).catch(() => {});

    return NextResponse.json({ ok: true, id: enrollment.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid enrollment request." }, { status: 400 });
  }
}
