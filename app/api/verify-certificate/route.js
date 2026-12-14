import { NextResponse } from "next/server";
import { requireAdmin } from "../../../lib/auth";
import { addDocument, findCertificateById } from "../../../lib/db";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id || !id.trim()) {
    return NextResponse.json({ error: "Certificate ID is required." }, { status: 400 });
  }

  const certificate = await findCertificateById(id);
  if (!certificate) {
    return NextResponse.json({ found: false, certificate: null }, { status: 404 });
  }

  return NextResponse.json({ found: true, certificate });
}

export async function POST(request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const id = String(body.id || "").trim().toUpperCase();
    const studentName = String(body.studentName || "").trim();
    const program = String(body.program || "").trim();
    const track = String(body.track || "").trim();
    const issuedAt = String(body.issuedAt || new Date().toISOString().slice(0, 10)).trim();
    const grade = String(body.grade || "A").trim();

    if (!id || !studentName || !program) {
      return NextResponse.json(
        { error: "Certificate ID, student name, and program are required." },
        { status: 400 }
      );
    }

    const certificate = await addDocument("certificates", {
      id,
      studentName,
      program,
      track,
      issuedAt,
      grade,
      status: "Verified",
    });

    return NextResponse.json({ ok: true, certificate }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid certificate payload." }, { status: 400 });
  }
}
