import { NextResponse } from "next/server";
import { sendDiagnosticsEnquiryEmail } from "@/lib/graphMail";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Light in-memory throttle (per server instance): 5 enquiries per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  try {
    const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
    if (tooMany(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please try again shortly, or email info@lincsknee.com." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot: bots fill the hidden field; pretend success and send nothing.
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ success: true });
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 200);
    const phone = clean(body.phone, 40);
    const scan = clean(body.scan, 120);
    const location = clean(body.location, 160);
    const scheme = clean(body.scheme, 80) || "Self-Pay Direct";
    const details = clean(body.details, 1500);

    if (!name) return NextResponse.json({ success: false, error: "Name is required." }, { status: 400 });
    if (!EMAIL_PATTERN.test(email)) return NextResponse.json({ success: false, error: "A valid email address is required." }, { status: 400 });
    if (!phone) return NextResponse.json({ success: false, error: "A phone number is required." }, { status: 400 });
    if (!scan) return NextResponse.json({ success: false, error: "Please choose a scan." }, { status: 400 });
    if (body.consent !== true) {
      return NextResponse.json({ success: false, error: "Please tick the consent box so we can respond to your enquiry." }, { status: 400 });
    }

    const result = await sendDiagnosticsEnquiryEmail({ name, email, phone, scan, location, scheme, details });
    if (!result.success) {
      console.error("Diagnostics enquiry email failed:", result.error);
      return NextResponse.json(
        { success: false, error: "We couldn't send your enquiry just now. Please email info@lincsknee.com instead." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Diagnostics enquiry error:", error);
    return NextResponse.json({ success: false, error: "Something went wrong. Please email info@lincsknee.com instead." }, { status: 500 });
  }
}
