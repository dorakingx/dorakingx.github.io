import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import worker from "../worker/contact.mjs";

const inbox = "contact@doraking.xyz";
const origin = "https://doraking.xyz";
const endpoint = "https://doraking-xyz-contact.doraking.workers.dev/contact";
const values = { name: "Doraking", email: "visitor@example.org", message: "制作のご相談" };

function request(fields = {}, options = {}) {
  const data = options.multipart ? new FormData() : new URLSearchParams();
  for (const [key, value] of Object.entries({ ...values, ...fields })) data.set(key, value);
  return new Request(endpoint, {
    method: "POST",
    headers: { Origin: options.origin ?? origin, Accept: options.accept ?? "application/json",
      "Content-Length": String(options.bytes ?? 800) },
    body: data
  });
}

function bindings() {
  const sent = [];
  return {
    sent,
    MAIL: { send: async mail => { sent.push(mail); return { messageId: "test" }; } },
    PER_CLIENT: { limit: async () => ({ success: true }) },
    PER_LOCATION: { limit: async () => ({ success: true }) }
  };
}

test("both languages send to the fixed address and preserve the visitor's reply address", async () => {
  for (const locale of ["ja", "en"]) {
    const env = bindings();
    const res = await worker.fetch(request({ locale, to: "other@example.org" }, { multipart: true }), env);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
    assert.equal(res.headers.get("Access-Control-Allow-Origin"), origin);
    assert.deepEqual(env.sent, [{
      from: { name: "Doraking Tech", email: inbox }, to: inbox, replyTo: values.email,
      subject: locale === "ja" ? "【Doraking Tech】ポートフォリオへのお問い合わせ" : "[Doraking Tech] Portfolio inquiry",
      text: [values.name, values.email, "", values.message].join("\n")
    }]);
  }
});

test("rejects invalid requests and ignores the honeypot without sending", async () => {
  const env = bindings();
  for (const [fields, options, status] of [
    [{}, {origin:"https://elsewhere.example"}, 403],
    [{}, {bytes:70000}, 413],
    [{email:"bad@example.org\r\nBcc: someone@example.org"}, {}, 400],
    [{name:"n".repeat(121)}, {}, 400],
    [{message:" "}, {}, 400],
    [{message:"a".repeat(5001)}, {}, 400],
    [{_gotcha:"bot"}, {}, 200]
  ]) {
    assert.equal((await worker.fetch(request(fields, options), env)).status, status);
  }
  assert.equal(env.sent.length, 0);
});

test("rate limits and mail failures do not report delivery", async () => {
  for (const limit of ["PER_CLIENT","PER_LOCATION"]) {
    const env = bindings();
    env[limit].limit = async () => ({ success: false });
    assert.equal((await worker.fetch(request(), env)).status, 429);
    assert.equal(env.sent.length, 0);
  }
  const env = bindings();
  env.MAIL.send = async () => { throw new Error("delivery failed"); };
  const res = await worker.fetch(request(), env);
  assert.equal(res.status, 503);
  assert.deepEqual(await res.json(), { ok:false });
  const html = await worker.fetch(request({locale:"ja"},{accept:"text/html"}), env);
  assert.equal(html.status, 503);
  assert.ok((await html.text()).includes("mailto:" + inbox));
});

test("the page and worker share one destination and the binding cannot be used as an open relay", () => {
  const config = JSON.parse(readFileSync(new URL("../worker/wrangler.json", import.meta.url)));
  const page = readFileSync(new URL("../components/ContactForm.tsx", import.meta.url), "utf8");
  assert.deepEqual(config.send_email, [{name:"MAIL", allowed_destination_addresses:[inbox]}]);
  assert.ok(page.includes(endpoint));
  assert.ok(page.includes(inbox));
});

test("the business page, the privacy policy and the footer name no other address than the form", () => {
  const copy = readFileSync(new URL("../data/business.ts", import.meta.url), "utf8");
  assert.deepEqual([...new Set(copy.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g))], [inbox]);
});
