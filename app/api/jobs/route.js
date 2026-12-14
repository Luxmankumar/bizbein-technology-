import { NextResponse } from "next/server";
import { requireAdmin } from "../../../lib/auth";
import { addDocument, deleteDocument, listCollection } from "../../../lib/db";

export async function GET() {
  const jobs = await listCollection("jobs");
  return NextResponse.json({ jobs });
}

export async function POST(request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    const type = String(body.type || "Full-time").trim();
    const place = String(body.place || "Zirakpur").trim();
    const about = String(body.about || "").trim();

    if (!title) {
      return NextResponse.json({ error: "Job title is required." }, { status: 400 });
    }

    const job = await addDocument("jobs", { title, type, place, about });
    return NextResponse.json({ ok: true, job }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid job payload." }, { status: 400 });
  }
}

export async function DELETE(request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Job id is required." }, { status: 400 });
  }

  await deleteDocument("jobs", id);
  return NextResponse.json({ ok: true });
}
