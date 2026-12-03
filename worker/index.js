const recipient = "danielhowlett2002@gmail.com";

function json(ok, status) {
  return Response.json({ ok }, { status, headers: { "Cache-Control": "no-store" } });
}

function boundedText(value, max) {
  return typeof value === "string" && value.length <= max ? value.trim() : "";
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/contact") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return json(false, 405);
    if (request.headers.get("Origin") !== url.origin) return json(false, 403);
    if (!request.headers.get("Content-Type")?.startsWith("application/json")) return json(false, 415);

    let body;
    try {
      const raw = await request.text();
      if (raw.length > 16_000) return json(false, 413);
      body = JSON.parse(raw);
    } catch {
      return json(false, 400);
    }

    const name = boundedText(body?.name, 120);
    const email = boundedText(body?.email, 254);
    const company = boundedText(body?.company, 160);
    const message = boundedText(body?.message, 5000);
    const token = boundedText(body?.token, 4096);
    const plan = ["Monthly", "Annual", "Custom"].includes(body?.plan) ? body.plan : "";
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10 || !body?.privacyConsent || !token) {
      return json(false, 400);
    }

    if (!env.RECAPTCHA_SECRET_KEY || !env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL) return json(false, 503);

    try {
      const verification = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret: env.RECAPTCHA_SECRET_KEY, response: token }),
        signal: AbortSignal.timeout(5_000),
      });
      if (!verification.ok) return json(false, 502);
      const result = await verification.json();
      if (!result.success || result.action !== "submit" || !(result.score >= 0.5) || result.hostname !== url.hostname) {
        return json(false, 403);
      }

      const delivery = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: env.CONTACT_FROM_EMAIL,
          to: [recipient],
          reply_to: email,
          subject: "New Pixel Lift website inquiry",
          text: [`Name: ${name}`, `Email: ${email}`, company && `Company: ${company}`, plan && `Plan: ${plan}`, "", message].join("\n"),
        }),
        signal: AbortSignal.timeout(8_000),
      });
      if (!delivery.ok || !(await delivery.json()).id) return json(false, 502);
      return json(true, 200);
    } catch {
      return json(false, 502);
    }
  },
};
