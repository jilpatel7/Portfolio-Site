import assert from "node:assert/strict";
import { after, test } from "node:test";
import { POST } from "../src/app/api/contact/route.ts";

const originalFetch = globalThis.fetch;
const originalKey = process.env.RESEND_API_KEY;
process.env.RESEND_API_KEY = "test-key-not-a-real-secret";
after(() => {
  globalThis.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = originalKey;
});

let address = 0;
const valid = { name: "Visitor", email: "visitor@example.com", topic: "A project", message: "Let's build something.", website: "" };
function request(body = valid, headers = {}) {
  return new Request("https://www.jilpatel.site/api/contact", {
    method: "POST",
    headers: {
      origin: "https://www.jilpatel.site",
      "content-type": "application/json",
      "x-forwarded-for": `192.0.2.${++address}`,
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

test("invalid and cross-site requests never reach the email provider", async () => {
  globalThis.fetch = () => { throw new Error("Unexpected provider call"); };
  for (const body of [null, [], {}, { ...valid, name: "  " }, { ...valid, email: "a@example.com\r\nBcc:x@example.com" }, { ...valid, topic: "spam" }, { ...valid, message: " " }, { ...valid, message: "x".repeat(5001) }, "invalid JSON"]) {
    assert.equal((await POST(request(body))).status, 400);
  }
  assert.equal((await POST(request(valid, { origin: "https://other.example" }))).status, 403);
  assert.equal((await POST(request(valid, { "content-type": "text/plain" }))).status, 415);
  assert.equal((await POST(request("x".repeat(32_001)))).status, 413);
  assert.equal((await POST(request({ ...valid, website: "https://spam.example" }))).status, 200);
});

test("sends to the fixed inbox with visitor Reply-To and plain-text content", async () => {
  let calls = 0;
  globalThis.fetch = async (url, options) => {
    calls++;
    assert.equal(url, "https://api.resend.com/emails");
    assert.equal(options.headers.Authorization, "Bearer test-key-not-a-real-secret");
    const email = JSON.parse(options.body);
    assert.equal(email.from, "Jil Patel Portfolio <contact@jilpatel.site>");
    assert.deepEqual(email.to, ["pateljil8244@gmail.com"]);
    assert.equal(email.reply_to, valid.email);
    assert.equal(email.subject, "Portfolio inquiry: A project");
    assert.ok(email.text.includes("<script>example</script>"));
    assert.equal(email.html, undefined);
    return Response.json({ id: "test-message" });
  };
  const response = await POST(request({ ...valid, message: "<script>example</script>", to: "attacker@example.com" }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(calls, 1);
});

test("missing configuration and provider failures return safe errors", async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await POST(request())).status, 503);
  process.env.RESEND_API_KEY = "test-key-not-a-real-secret";
  globalThis.fetch = async () => Response.json({ message: "private provider detail" }, { status: 403 });
  const rejected = await POST(request());
  assert.equal(rejected.status, 502);
  assert.ok(!(await rejected.text()).includes("private provider detail"));
  globalThis.fetch = async () => { throw new Error("network failure"); };
  assert.equal((await POST(request())).status, 502);
});

test("limits repeated submissions from the same address", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return Response.json({ id: "test-message" }); };
  const headers = { "x-forwarded-for": "198.51.100.1" };
  for (let i = 0; i < 5; i++) assert.equal((await POST(request(valid, headers))).status, 200);
  const response = await POST(request(valid, headers));
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("Retry-After"), "600");
  assert.equal(calls, 5);
});
