"use server";

import { company, site } from "@/content/site";
import { isEmailReply, replyProblem, type ReplyProblem } from "@/lib/reply";

export type ContactState = {
  status: "idle" | "sent" | "error" | "invalid";
  /** Which question needs another look, and why */
  field?: "reply" | "message" | "name";
  reason?: ReplyProblem;
  /** What was typed, handed back so nothing is lost (also without JavaScript) */
  values?: { reason: string; name: string; reply: string; message: string };
};

const clean = (v: FormDataEntryValue | null, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Single line only: keeps names out of headers as multi-line text. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

/** Parses `Name <email@domain>` or a bare `email@domain`. */
function parseAddress(raw: string | undefined, fallbackName: string) {
  const m = raw?.match(/^\s*(?:"?([^"<]*?)"?\s*)?<([^>]+)>\s*$/);
  if (m) return { name: m[1]?.trim() || fallbackName, email: m[2].trim() };
  return raw?.trim() ? { name: fallbackName, email: raw.trim() } : null;
}

/**
 * Sends the Hello conversation through Brevo's transactional email API.
 * When BREVO_API_KEY or CONTACT_FROM is missing, the page opens the visitor's
 * email app instead (see /contact), so this is only called when both are set.
 *
 * Env:
 *   BREVO_API_KEY  required to send (Brevo → SMTP & API → API keys)
 *   CONTACT_FROM   a sender verified in Brevo, e.g. "MDH Technologies Team <info@mdhtechnologies.com>"
 *   CONTACT_TO     inbox to receive messages (default: the company email)
 *
 * The reply can be an email or a phone. With an email, it's the reply-to.
 * With only a phone, there is no reply-to and the phone goes at the very top
 * of the message, so nobody hits "reply" into the void.
 */
export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: real people never fill this hidden field.
  if (clean(form.get("company_website"))) return { status: "sent" };

  const reasons = site.hello.questions.reason.options;
  const rawReason = oneLine(clean(form.get("reason"), 80));
  const reason = reasons.includes(rawReason) ? rawReason : "";
  const name = oneLine(clean(form.get("name"), 120));
  const reply = oneLine(clean(form.get("reply"), 200));
  const message = clean(form.get("message"), 5000);

  const values = { reason, name, reply, message };
  if (!name) return { status: "invalid", field: "name", reason: "missing", values };
  const problem = replyProblem(reply);
  if (problem) return { status: "invalid", field: "reply", reason: problem, values };
  if (!message) return { status: "invalid", field: "message", reason: "missing", values };

  const apiKey = process.env.BREVO_API_KEY;
  const sender = parseAddress(process.env.CONTACT_FROM, "MDH Technologies Team");
  if (!apiKey || !sender) {
    console.error("Hello form: BREVO_API_KEY or CONTACT_FROM is not set");
    return { status: "error", values };
  }

  const isEmail = isEmailReply(reply);
  const text = [
    ...(isEmail ? [] : [`Reply by phone: ${reply}`, ""]),
    `Name: ${name}`,
    `Here because: ${reason || "—"}`,
    `Reply to: ${reply}`,
    "",
    message,
  ].join("\n");

  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender,
        to: [{ email: process.env.CONTACT_TO || company.infoEmail }],
        ...(isEmail ? { replyTo: { email: reply, name } } : {}),
        // "[Website]" keeps these easy to spot and filter in the inbox
        subject: `[Website] ${reason ? `${reason}, ` : ""}${name}${isEmail ? "" : " (phone)"}`,
        textContent: text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Hello form: Brevo responded", res.status, await res.text().catch(() => ""));
      return { status: "error", values };
    }
    return { status: "sent" };
  } catch (err) {
    console.error("Hello form: Brevo request failed", err);
    return { status: "error", values };
  }
}
