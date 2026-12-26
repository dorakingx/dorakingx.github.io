const site = "https://doraking.xyz";
const mailbox = "contact@doraking.xyz";
const maxBytes = 65536;
const headers = {
  "Access-Control-Allow-Origin": site,
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer"
};

function respond(request, status, ja = false) {
  const ok = status === 200;
  if (request.headers.get("Accept")?.includes("application/json")) {
    return Response.json({ ok }, { status, headers });
  }
  const message = ok
    ? (ja ? "お問い合わせを送信しました。" : "Your message was sent.")
    : (ja ? "送信できませんでした。メールでお問い合わせください。" : "Your message could not be sent. Please email us directly.");
  const lang = ja ? "ja" : "en";
  return new Response(
    `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Doraking</title>
    <main><p>${message}</p>${ok ? "" : `<p><a href="mailto:${mailbox}">${mailbox}</a></p>`}
    <a href="${site}/${lang}/#contact">${ja ? "サイトに戻る" : "Back to portfolio"}</a></main></html>`,
    { status, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" } }
  );
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/contact") return respond(request, 404);
    if (request.headers.get("Origin") !== site) return respond(request, 403);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: {
        ...headers, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type"
      } });
    }
    if (request.method !== "POST") return respond(request, 405);
    const type = request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
    if (type !== "multipart/form-data" && type !== "application/x-www-form-urlencoded") {
      return respond(request, 415);
    }
    const length = request.headers.get("Content-Length");
    if (!length || !/^\d+$/.test(length)) return respond(request, 411);
    if (Number(length) > maxBytes) return respond(request, 413);

    let data;
    try {
      data = await request.formData();
    } catch {
      return respond(request, 400);
    }
    const ja = data.get("locale") === "ja";
    const answer = status => respond(request, status, ja);
    if (data.get("_gotcha")) return answer(200);
    const name = data.get("name") ?? "";
    const email = data.get("email");
    const message = data.get("message");
    if (typeof name !== "string" || name.length > 120 || /[\r\n\0]/.test(name) ||
        typeof message !== "string" || !message.trim() || message.length > 5000 ||
        typeof email !== "string" || email.length > 254 ||
        !/^[^\s@<>,;:"\\\x00-\x1f\x7f]+@[^\s@<>,;:"\\\x00-\x1f\x7f]+\.[^\s@<>,;:"\\\x00-\x1f\x7f]+$/.test(email)) {
      return answer(400);
    }
    try {
      const client = request.headers.get("CF-Connecting-IP") || "unknown";
      if (!(await env.PER_CLIENT.limit({ key: client })).success ||
          !(await env.PER_LOCATION.limit({ key: "contact" })).success) return answer(429);
      const result = await env.MAIL.send({
        from: { name: "Doraking Tech", email: mailbox },
        to: mailbox,
        replyTo: email,
        subject: ja ? "【Doraking Tech】ポートフォリオへのお問い合わせ" : "[Doraking Tech] Portfolio inquiry",
        text: [name.trim(), email, "", message.trim()].join("\n")
      });
      return answer(result?.messageId ? 200 : 502);
    } catch {
      return answer(503);
    }
  }
};
