import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/auth";
import { listCollection } from "../../../../lib/db";

export async function GET(request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const [jobs, enquiries, applications, enrollments, certificates] = await Promise.all([
    listCollection("jobs"),
    listCollection("enquiries"),
    listCollection("applications"),
    listCollection("enrollments"),
    listCollection("certificates"),
  ]);

  return NextResponse.json({ jobs, enquiries, applications, enrollments, certificates });
}
