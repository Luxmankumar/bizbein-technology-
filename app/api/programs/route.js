import { NextResponse } from "next/server";
import { tracks } from "../../../lib/data";
import { listCollection } from "../../../lib/db";

export async function GET() {
  const programs = await listCollection("programs");
  return NextResponse.json({ programs, tracks });
}
