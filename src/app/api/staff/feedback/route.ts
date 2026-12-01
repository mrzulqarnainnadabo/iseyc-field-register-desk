import { NextResponse } from "next/server";
import { isStaffAuthenticated } from "@/lib/gtg-security";
import { listFeedback } from "@/lib/gtg-notion";

export const runtime = "nodejs";
export async function GET() {
  if (!(await isStaffAuthenticated())) return NextResponse.json({ ok: false, error: "Sign in required." }, { status: 401 });
  try {
    const reflections = await listFeedback();
    return NextResponse.json({ ok: true, reflections });
  } catch {
    return NextResponse.json({ ok: false, error: "Reflections are temporarily unavailable." }, { status: 503 });
  }
}
