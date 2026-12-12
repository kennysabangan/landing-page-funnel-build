// Receives funnel submissions. Works with zero configuration (demo mode).
// Optional: set LEAD_WEBHOOK_URL (e.g. a Zapier/Make/n8n/CRM webhook) to forward leads.

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    return Response.json({ ok: true, mode: "demo" });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source: "lumenridge-funnel", receivedAt: new Date().toISOString(), lead: body }),
    });
    return Response.json({ ok: res.ok, mode: "webhook" }, { status: res.ok ? 200 : 502 });
  } catch {
    // Never block the visitor because a downstream tool is down.
    return Response.json({ ok: false, mode: "webhook" }, { status: 502 });
  }
}
