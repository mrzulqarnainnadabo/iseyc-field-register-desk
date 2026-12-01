import { NextRequest, NextResponse } from "next/server";
import { followUpSchema } from "@/lib/gtg-validation";
import { createFollowUp } from "@/lib/gtg-notion";
import { isRateLimitedAttempt } from "@/lib/gtg-security";

export const runtime = "nodejs";
const attempts = new Map<string, { count: number; resetAt: number }>();
const releaseAt = new Date("2026-12-29T00:00:00+01:00").getTime();

export async function POST(request: NextRequest) {
  if (process.env.GTG_CI_MODE !== "1" && Date.now() < releaseAt) {
    return NextResponse.json({ ok: false, error: "The 30-day reflection opens on 29 December 2026." }, { status: 403 });
  }
  const body = await request.json().catch(() => null);
  const parsed = followUpSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message || "Check your reflection and try again." }, { status: 400 });
  const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",").pop()?.trim() || "unknown";
  if (isRateLimitedAttempt(attempts, ip, 5, 10 * 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Too many submissions. Please wait and try again later." }, { status: 429 });
  }
  try {
    const result = await createFollowUp(parsed.data);
    return NextResponse.json({ ok: true, repeatedRequest: result.duplicate });
  } catch {
    return NextResponse.json({ ok: false, error: "Your reflection could not be saved. Please try again later." }, { status: 503 });
  }
}
