import { NextResponse } from "next/server";
import { contactSchema, serviceOptions } from "@/lib/contact-schema";

const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
/** Per-instance limit. For stronger protection add a Vercel Firewall rate-limit rule. */
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return fail("Request not allowed.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return fail("Unsupported request.", 415);

  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) return fail("Too many attempts. Wait ten minutes and try again.", 429);

  const raw = await request.text();
  if (raw.length > 20_000) return fail("Your message is too long.", 413);
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail("The form data could not be read.", 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return fail("Check the highlighted fields and try again.", 422);
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true });

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.warn("Contact form: email delivery is not configured.");
    return fail("Online enquiries are not available yet. Your message was not sent.", 503);
  }

  const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");
  const service = serviceOptions.find((o) => o.value === d.service)?.label ?? d.service;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: d.email,
        subject: oneLine(`Website enquiry: ${service} (${d.company})`),
        // Plain text only, so submitted content is never rendered as HTML.
        text: [
          `Name: ${d.name}`, `Organisation: ${d.company}`, `Email: ${d.email}`, `Phone: ${d.phone}`,
          `Service: ${service}`, `Engagement: ${d.engagement}`, `Budget: ${d.budget || "Not given"}`, "", d.description,
        ].join("\n"),
      }),
    });
    if (!res.ok) throw new Error(`Email provider returned ${res.status}`);
  } catch (error) {
    console.error("Contact form delivery failed:", error instanceof Error ? error.message : error);
    return fail("We could not send your message. Please try again shortly.", 502);
  }
  return NextResponse.json({ ok: true });
}
