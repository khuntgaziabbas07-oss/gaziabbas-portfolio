import { contactEmail } from "@/data/site";
import { checkMessage, contactLimits, type ContactField, type ContactMessage, type SendFailure } from "@/lib/contact-message";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_BODY = 30_000;

/** Recent attempts per visitor. Held in memory, so each server instance keeps its own count. */
const attempts = new Map<string, number[]>();

function isRateLimited(visitor: string) {
  const now = Date.now();
  for (const [key, times] of attempts) {
    if (now - times[times.length - 1] > WINDOW_MS) attempts.delete(key);
  }
  const recent = (attempts.get(visitor) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  attempts.set(visitor, [...recent, now]);
  return false;
}

/** Browsers state this themselves, so it holds even behind a proxy that rewrites the host. */
function isSameOrigin(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin";
  // Not sent over plain http on a network address, so compare the addresses instead.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host")?.split(",")[0].trim() ?? request.headers.get("host");
  try {
    return origin !== null && new URL(origin).host === host;
  } catch {
    return false;
  }
}

const reply = (status: number, body: Record<string, unknown>) => Response.json(body, { status });

/** Logs the full reason. Visitors get the code; the explanation is added only in development. */
function refuse(status: number, error: SendFailure, detail: string) {
  console.error(`Contact form: ${error}. ${detail}`);
  return reply(status, process.env.NODE_ENV === "development" ? { error, detail } : { error });
}

/** Resend uses the name "validation_error" for several problems, so its message decides. */
function readRefusal(status: number, name: string, text: string): SendFailure {
  if (/api key/i.test(text) || /api_key/.test(name)) return "invalid-key";
  if (/only send testing emails/i.test(text)) return "test-recipient-only";
  if (/domain.*not verified|verify your domain/i.test(text)) return "sender-not-verified";
  if (status === 429) return "quota-exceeded";
  return "provider-refused";
}

/** Checks a message and hands it to Resend. Answers 200 only once Resend has accepted it. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    const seen = ["origin", "host", "x-forwarded-host", "sec-fetch-site"].map((key) => `${key}=${request.headers.get(key)}`);
    return refuse(403, "forbidden", `The request did not come from this site (${seen.join(", ")}).`);
  }

  let input: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return reply(413, { error: "too-large" });
    input = Object(JSON.parse(text));
  } catch {
    return refuse(400, "unreadable", "The request body was not valid JSON.");
  }

  // People never see this field and browsers do not autofill it, so only automated submissions fill it in.
  if (input.trap) return refuse(400, "looks-automated", "The hidden spam-trap field was filled in.");

  const message = Object.fromEntries(
    (Object.keys(contactLimits) as ContactField[]).map((field) => [field, String(input[field] ?? "").trim()]),
  ) as unknown as ContactMessage;
  const errors = checkMessage(message);
  if (Object.keys(errors).length > 0) {
    console.error("Contact form: invalid.", errors);
    return reply(400, { error: "invalid", errors });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    const unset = [!apiKey && "RESEND_API_KEY", !from && "CONTACT_FROM_EMAIL"].filter(Boolean).join(" and ");
    return refuse(503, "not-configured", `${unset} must be set on the server, for example in .env.local.`);
  }

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isRateLimited(visitor)) return reply(429, { error: "rate-limited" });

  const id = typeof input.id === "string" && /^[\w-]{16,64}$/.test(input.id) ? input.id : crypto.randomUUID();
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        // Resend drops repeats that carry the same key.
        "Idempotency-Key": `contact-${id}`,
      },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO_EMAIL?.trim() || contactEmail],
        reply_to: message.email,
        subject: `Portfolio enquiry: ${message.subject.replace(/\s+/g, " ")}`,
        text: `${message.message}\n\nFrom: ${message.name.replace(/\s+/g, " ")}\nEmail: ${message.email}`,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    const result = await response.json().catch(() => null);
    if (response.ok && result?.id) {
      // Accepted is not yet delivered: look this id up under Resend > Emails.
      console.info(`Contact form: Resend accepted email ${result.id}.`);
      return reply(200, { ok: true });
    }
    const text = String(result?.message ?? "Resend gave no reason.");
    return refuse(502, readRefusal(response.status, String(result?.name ?? ""), text), `Resend answered ${response.status}: ${text}`);
  } catch (error) {
    return refuse(502, "provider-unreachable", `Resend could not be reached: ${error instanceof Error ? error.message : error}`);
  }
}
