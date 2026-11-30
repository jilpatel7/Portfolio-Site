export const runtime = "nodejs";

// Best-effort throttling per warm server instance; not a distributed quota.
const attempts = new Map<string, { count: number; expires: number }>();
const windowMs = 10 * 60 * 1000;
const topics = ["A project", "An opportunity", "Just saying hello"];
const failureMessage = "Your message could not be sent. Please try again or email me directly.";

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return Response.json({ error: "This request is not allowed." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Expected a JSON request." }, { status: 415 });
  }

  let input: unknown;
  try {
    const body = await request.text();
    if (Buffer.byteLength(body, "utf8") > 32_000) {
      return Response.json({ error: "Your message is too large." }, { status: 413 });
    }
    input = JSON.parse(body);
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const data = input as Record<string, unknown>;
  if (typeof data.website === "string" && data.website.trim()) {
    return Response.json({ success: true });
  }
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  const topic = typeof data.topic === "string" ? data.topic : "";
  if (
    !name || name.length > 100 || /[\r\n]/.test(name) ||
    email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
    !message || message.length > 5000 || !topics.includes(topic)
  ) {
    return Response.json({ error: "Please enter a valid name, email, topic, and message." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ error: failureMessage }, { status: 503 });
  }

  const now = Date.now();
  for (const [key, entry] of attempts) {
    if (entry.expires <= now) attempts.delete(key);
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const entry = attempts.get(ip);
  if ((entry && entry.count >= 5) || (!entry && attempts.size >= 1000)) {
    return Response.json(
      { error: "Too many requests. Please wait ten minutes or email me directly." },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }
  attempts.set(ip, { count: (entry?.count ?? 0) + 1, expires: entry?.expires ?? now + windowMs });

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Jil Patel Portfolio <contact@jilpatel.site>",
        to: ["pateljil8244@gmail.com"],
        reply_to: email,
        subject: `Portfolio inquiry: ${topic}`,
        text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      return Response.json({ error: failureMessage }, { status: 502 });
    }
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: failureMessage }, { status: 502 });
  }
}
