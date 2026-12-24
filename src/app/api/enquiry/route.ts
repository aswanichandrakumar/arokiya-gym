import { NextRequest, NextResponse } from "next/server";
import { BUSINESS, buildWhatsAppEnquiryUrl } from "@/data/business";

interface EnquiryPayload {
  name?: unknown;
  phone?: unknown;
  goal?: unknown;
  preferredTime?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLength);
}

export async function POST(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-for") ?? "local";
  const clientIp = forwarded.split(",")[0]?.trim() || "local";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many enquiries sent in a short time. Please wait a minute or reach us directly on WhatsApp." },
      { status: 429 }
    );
  }

  let body: EnquiryPayload;
  try {
    body = (await req.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot check: silently acknowledge bots without processing
  const honeypot = cleanString(body.website, 100);
  if (honeypot.length > 0) {
    return NextResponse.json({ ok: true, whatsappUrl: BUSINESS.contact.whatsappUrl });
  }

  const name = cleanString(body.name, 80);
  const phone = cleanString(body.phone, 24);
  const goal = cleanString(body.goal, 80);
  const preferredTime = cleanString(body.preferredTime, 80);
  const message = cleanString(body.message, 600);

  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return NextResponse.json(
      { error: "Please provide a valid 10-digit mobile or WhatsApp number." },
      { status: 400 }
    );
  }

  const whatsappSummary = [
    `Hello ${BUSINESS.name},`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    goal ? `Fitness Goal: ${goal}` : null,
    preferredTime ? `Preferred Time: ${preferredTime}` : null,
    message ? `Message: ${message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsAppEnquiryUrl(whatsappSummary);

  // Optional Supabase persistence when environment keys are configured
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  let storedInDatabase = false;

  if (supabaseUrl && supabaseKey) {
    try {
      const res = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/membership_enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name,
          phone,
          goal: goal || "General Membership",
          preferred_time: preferredTime || "Flexible",
          message,
          source: "arokiya-website",
        }),
      });
      storedInDatabase = res.ok;
    } catch {
      storedInDatabase = false;
    }
  }

  return NextResponse.json({
    ok: true,
    storedInDatabase,
    whatsappUrl,
    enquiry: { name, phone, goal, preferredTime },
  });
}
