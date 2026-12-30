import { NextResponse } from "next/server";

export const runtime = "nodejs";

/* Contact sender for the executive portfolio. Mirrors the engineering
   portfolio's proven route: honeypot, per-instance rate limit, validation,
   Resend delivery. Returns 503 when RESEND_API_KEY is not configured so the
   form can fall back to the visitor's email app. */

const TO = "ronricmanguiat29@gmail.com";
// Until ronric.* is verified in Resend, the free tier must send from
// onboarding@resend.dev (and may deliver only to the account owner's inbox).
const FROM = process.env.CONTACT_FROM ?? "Executive Portfolio <onboarding@resend.dev>";

const hits = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const esc = (v: unknown) =>
  String(v ?? "")
    .slice(0, 2000)
    .replace(/[<>&]/g, (c) => (({ "<": "&lt;", ">": "&gt;", "&": "&amp;" } as Record<string, string>)[c]!));

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  const { name, email, company, need, message, website } = body ?? {};

  // Honeypot: real visitors never see this field; pretend success for bots.
  if (typeof website === "string" && website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const emailOk = typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk || String(message ?? "").trim().length < 10) {
    return NextResponse.json(
      { error: "Please add a valid email and a few lines of context." },
      { status: 400 }
    );
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    return NextResponse.json(
      { error: "Too many messages from this network — try again later or email me directly." },
      { status: 429 }
    );
  }
  recent.push(now);
  hits.set(ip, recent);

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json({ configured: false, error: "Email service not configured yet." }, { status: 503 });
  }

  const row = (k: string, v: unknown) =>
    `<tr><td style="padding:6px 14px 6px 0;color:#52635b;font-size:12px;text-transform:uppercase;letter-spacing:.08em;vertical-align:top">${k}</td><td style="padding:6px 0;color:#202d28;font-size:14px">${esc(v)}</td></tr>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `Executive portfolio — ${esc(need)} — ${esc(name || company || email)}`,
      html: `<div style="font-family:-apple-system,Helvetica,Arial,sans-serif;max-width:560px">
        <h2 style="font-size:18px;color:#202d28;margin:0 0 4px">New inquiry — executive operations</h2>
        <p style="color:#52635b;font-size:12px;margin:0 0 18px">via the executive portfolio contact form</p>
        <table style="border-collapse:collapse">
          ${row("Name", name || "—")}
          ${row("Email", email)}
          ${row("Company", company || "—")}
          ${row("Needs", need || "—")}
        </table>
        <p style="color:#52635b;font-size:12px;text-transform:uppercase;letter-spacing:.08em;margin:18px 0 6px">Context</p>
        <p style="color:#202d28;font-size:14px;line-height:1.6;white-space:pre-wrap">${esc(message)}</p>
      </div>`,
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    console.error("resend error", res.status, detail.slice(0, 300));
    return NextResponse.json({ error: "Could not send right now — email me directly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
