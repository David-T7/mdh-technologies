/**
 * Where can we reply? An email or a phone, as the visitor typed it. Used by
 * the Hello form in the browser and again by the server action, so both
 * agree.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Digits with the usual spaces, dashes, dots, brackets and a leading +; 7 to 15 digits. */
function isPhone(s: string) {
  const digits = s.match(/\d/g)?.length ?? 0;
  return /^\+?[\d\s().-]+$/.test(s) && digits >= 7 && digits <= 15;
}

export const isEmailReply = (reply: string) => reply.includes("@");

export type ReplyProblem = "missing" | "badEmail" | "badPhone";

export function replyProblem(reply: string): ReplyProblem | undefined {
  if (!reply) return "missing";
  if (isEmailReply(reply)) return EMAIL.test(reply) ? undefined : "badEmail";
  return isPhone(reply) ? undefined : "badPhone";
}
