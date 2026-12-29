import { validateContact, type ContactFields } from "@/lib/contact";

/** At most this many messages from one address in each window. */
const MAX_MESSAGES = 3;
const WINDOW_MS = 10 * 60 * 1000;
const MIN_FILL_MS = 2500;
const MAX_BODY = 20_000;

// Kept in memory, so it limits bursts on one server instance. See
// docs/DEPLOYMENT.md for stronger protection if you ever need it.
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) if (times.every((t) => now - t > WINDOW_MS)) recent.delete(key);
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_MESSAGES) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const fail = (status: number, error: string) => Response.json({ error }, { status });
const text = (v: unknown) => (typeof v === "string" ? v : "");
/** Line breaks in a subject could be used to add email headers. */
const oneLine = (v: string) => v.replace(/[\r\n\t]+/g, " ").trim();

export async function POST(request: Request) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) return fail(503, "The contact form is not connected yet.");

  const origin = request.headers.get("origin");
  if (origin && URL.canParse(origin) && new URL(origin).host !== request.headers.get("host"))
    return fail(403, "This message did not come from the website.");

  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail(413, "The message is too long.");
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return fail(400, "The message could not be read.");
  }

  // Spam checks. A filled trap gets a normal-looking answer, so bots learn nothing.
  if (text(body.website)) return Response.json({ ok: true });
  if (typeof body.elapsed !== "number" || body.elapsed < MIN_FILL_MS)
    return fail(400, "That was very quick. Wait a moment and send it again.");

  const fields: ContactFields = {
    name: text(body.name),
    email: text(body.email).trim(),
    company: text(body.company),
    message: text(body.message),
  };
  const errors = validateContact(fields);
  if (Object.keys(errors).length) return Response.json({ error: "Check the form and try again.", errors }, { status: 400 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return fail(429, "Too many messages. Try again in ten minutes.");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `Portfolio <${CONTACT_FROM_EMAIL || "onboarding@resend.dev"}>`,
        to: [CONTACT_TO_EMAIL],
        reply_to: fields.email,
        subject: `Portfolio message from ${oneLine(fields.name)}`,
        text: `Name: ${oneLine(fields.name)}\nEmail: ${fields.email}\nCompany: ${oneLine(fields.company) || "Not given"}\n\n${fields.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Resend refused the message:", res.status, await res.text());
      return fail(502, "The message could not be sent.");
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Could not reach Resend:", error);
    return fail(502, "The message could not be sent.");
  }
}
