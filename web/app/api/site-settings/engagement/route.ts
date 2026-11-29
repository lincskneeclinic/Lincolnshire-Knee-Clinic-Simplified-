import { NextResponse } from "next/server";
import { getStoreValue } from "@/lib/dataStore";
import { ENGAGEMENT_STORE_KEY, DEFAULT_ENGAGEMENT_SETTINGS, type EngagementSettings } from "@/lib/engagementSettings";

// Public, unauthenticated — read by ProactivePagePrompt.tsx and
// PageInterestCapture.tsx on the live site, not just the portal.
export async function GET() {
  const settings = await getStoreValue<EngagementSettings>(ENGAGEMENT_STORE_KEY, DEFAULT_ENGAGEMENT_SETTINGS);
  return NextResponse.json({ success: true, settings });
}
