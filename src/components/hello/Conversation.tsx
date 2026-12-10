"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { sendContact, type ContactState } from "@/app/actions";
import { company, site } from "@/content/site";
import { replyProblem, type ReplyProblem } from "@/lib/reply";
import { useHop } from "../useHop";

/*
 * Hello, as a conversation: one question at a time, in big type, with a small
 * stair that shows how far along you are. Back always works and nothing typed
 * is lost (it's kept for this tab too, in case the page reloads). Without
 * JavaScript it is a normal form with all four questions.
 *
 * `canSend`: the server can send (Brevo is set up). If not, Send opens the
 * visitor's email app with the message already written.
 */

const h = site.hello;
const q = h.questions;
const STEPS = ["reason", "name", "reply", "message"] as const;
type Step = (typeof STEPS)[number];
type Values = Record<Step, string>;
const EMPTY: Values = { reason: "", name: "", reply: "", message: "" };
const DRAFT = "mdh-hello-draft";

const field =
  "mt-6 w-full rounded-button border-2 border-soft bg-white px-4 py-3 text-subheading text-blue outline-none transition-colors focus:border-blue";

export function Conversation({ canSend }: { canSend: boolean }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const [enhanced, setEnhanced] = useState(false);
  // One question at a time, or every question at once as a plain form: the visitor chooses
  const [asForm, setAsForm] = useState(false);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(() => state.values ?? EMPTY);
  const [problem, setProblem] = useState<{ step: Step; reason: ReplyProblem } | null>(() =>
    state.status === "invalid" && state.field && state.reason ? { step: state.field, reason: state.reason } : null,
  );
  const oneByOne = enhanced && !asForm;
  const stepRefs = useRef<(HTMLFieldSetElement | null)[]>([]);
  const ballRef = useRef<HTMLSpanElement>(null);
  const moved = useRef(false);
  const fromServer = useRef(state.values); // typed before JavaScript arrived, handed back by the server
  useHop(ballRef, step);

  // Once JavaScript runs: one question at a time, the saved draft back, and the
  // sentence from Build (?need=…&for=…) as the start of the message.
  useEffect(() => {
    let draft: Partial<Values> = {};
    try {
      draft = JSON.parse(sessionStorage.getItem(DRAFT) ?? "{}");
    } catch {}
    const params = new URLSearchParams(window.location.search);
    const need = site.build.sentence.needs.find((n) => n.value === params.get("need"));
    const forWhom = site.build.sentence.fors.find((f) => f.value === params.get("for"));
    const s = site.build.sentence;
    const sentence = need && forWhom ? `${s.before} ${need.label} ${s.middle} ${forWhom.label}${s.after} ` : "";
    setValues({
      ...EMPTY,
      ...draft,
      ...fromServer.current,
      ...(sentence && !draft.message?.startsWith(sentence.trim()) ? { message: sentence + (draft.message ?? ""), reason: q.reason.options[2] } : {}),
    });
    setEnhanced(true);
  }, []);

  // Keep the draft for this tab
  useEffect(() => {
    if (!enhanced) return;
    try {
      if (state.status === "sent") sessionStorage.removeItem(DRAFT);
      else sessionStorage.setItem(DRAFT, JSON.stringify(values));
    } catch {}
  }, [values, enhanced, state.status]);

  // The server found something: go back to that question
  useEffect(() => {
    if (state.status !== "invalid" || !state.field || !state.reason) return;
    const k = STEPS.indexOf(state.field);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reacting to the server's answer
    setStep(k);
    setProblem({ step: state.field, reason: state.reason });
  }, [state]);

  // Focus follows the question (not on first load)
  useEffect(() => {
    if (!moved.current) return;
    const fs = stepRefs.current[step];
    const target = fs?.querySelector<HTMLElement>("input:checked, input:not([type=hidden]), textarea") ?? fs;
    target?.focus();
  }, [step]);

  const set = (k: Step, v: string) => {
    setValues((old) => ({ ...old, [k]: v }));
    if (problem?.step === k) setProblem(null);
  };

  const check = (k: Step): boolean => {
    const v = values[k].trim();
    const reason = k === "reply" ? replyProblem(v) : k === "reason" || v ? undefined : "missing";
    setProblem(reason ? { step: k, reason } : null);
    return !reason;
  };

  const go = (to: number) => {
    moved.current = true;
    setStep(Math.max(0, Math.min(STEPS.length - 1, to)));
  };

  const openMail = () => {
    const v = values;
    const body = [v.message.trim(), "", v.name.trim(), v.reply.trim(), v.reason].filter((l, i) => l || i === 1).join("\n");
    window.location.href = `mailto:${company.infoEmail}?subject=${encodeURIComponent(`Hello from ${v.name.trim()}`)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!enhanced) return;
    // Enter on an early question moves on instead of sending
    if (oneByOne && step < STEPS.length - 1) {
      e.preventDefault();
      if (check(STEPS[step])) go(step + 1);
      return;
    }
    for (let k = 0; k < STEPS.length; k++) {
      if (!check(STEPS[k])) {
        e.preventDefault();
        go(k);
        if (asForm) stepRefs.current[k]?.querySelector<HTMLElement>("input, textarea")?.focus();
        return;
      }
    }
    if (!canSend) {
      e.preventDefault();
      openMail();
    }
  };

  if (state.status === "sent") {
    return (
      <div role="status" className="py-10">
        <p className="max-w-[18ch] font-display text-heading font-bold">{h.sent}</p>
      </div>
    );
  }

  const progress = h.progress.replace("{n}", String(step + 1)).replace("{total}", String(STEPS.length));
  const errorText = (k: Step) => (problem?.step === k ? { missing: h.missing, badEmail: h.badEmail, badPhone: h.badPhone }[problem.reason] : null);

  const question = (k: Step, i: number, label: string, body: React.ReactNode, hint?: string) => {
    const err = errorText(k);
    return (
      <fieldset
        key={k}
        ref={(el) => {
          stepRefs.current[i] = el;
        }}
        tabIndex={-1}
        hidden={oneByOne && step !== i}
        aria-describedby={err ? `${k}-err` : hint ? `${k}-hint` : undefined}
        className="min-w-0 outline-none"
      >
        <legend className="max-w-[20ch] font-display text-heading font-bold">{label}</legend>
        {hint && (
          <p id={`${k}-hint`} className="mt-3 text-muted">
            {hint}
          </p>
        )}
        {body}
        {err && (
          <p id={`${k}-err`} role="alert" className="mt-3 font-medium text-error">
            {err}
          </p>
        )}
      </fieldset>
    );
  };

  return (
    <form
      action={canSend ? action : `mailto:${company.infoEmail}`}
      method={canSend ? undefined : "post"}
      encType={canSend ? undefined : "text/plain"}
      onSubmit={onSubmit}
      noValidate={enhanced}
      className="grid gap-10"
    >
      {/* The choice: a conversation or a plain form (what's typed stays either way) */}
      {enhanced && (
        <button type="button" onClick={() => setAsForm((f) => !f)} className="link -mb-4 inline-flex min-h-11 items-center justify-self-start text-left">
          {asForm ? h.asSteps : h.asForm}
        </button>
      )}

      {/* How far along: four steps, the ball on the current one */}
      {oneByOne && (
        <div className="flex items-end gap-4">
          <div aria-hidden="true" className="relative flex items-end gap-1">
            {STEPS.map((k, i) => (
              <span key={k} className="relative block w-5">
                {i === step && (
                  <span ref={ballRef} className="absolute bottom-full left-0 mb-1 block size-5 rounded-full bg-lime" style={{ transformOrigin: "50% 100%" }} />
                )}
                <span className={`block w-5 rounded-[21%] ${i <= step ? "bg-blue" : "bg-soft"}`} style={{ height: `${20 + i * 10}px` }} />
              </span>
            ))}
          </div>
          <p className="text-small text-muted" aria-live="polite">
            {progress}
          </p>
        </div>
      )}

      <div className={oneByOne ? "min-h-[18rem]" : "grid gap-14"}>
        {question(
          "reason",
          0,
          q.reason.label,
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {q.reason.options.map((o) => (
              <label
                key={o}
                className="flex min-h-14 cursor-pointer items-center gap-3 rounded-button border-2 border-soft bg-white px-4 py-3 font-medium text-blue transition-colors has-[:checked]:border-blue has-[:checked]:bg-blue has-[:checked]:text-white has-[:focus-visible]:outline-3"
              >
                <input type="radio" name="reason" value={o} checked={values.reason === o} onChange={() => set("reason", o)} className="sr-only" />
                {o}
              </label>
            ))}
          </div>,
        )}
        {question(
          "name",
          1,
          q.name.label,
          <input
            name="name"
            aria-label={q.name.label}
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            className={field}
          />,
        )}
        {question(
          "reply",
          2,
          q.reply.label,
          <input
            name="reply"
            aria-label={q.reply.label}
            autoComplete="email"
            inputMode="email"
            required
            value={values.reply}
            onChange={(e) => set("reply", e.target.value)}
            className={field}
          />,
          q.reply.hint,
        )}
        {question(
          "message",
          3,
          q.message.label,
          <textarea
            name="message"
            aria-label={q.message.label}
            required
            rows={5}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            className={`${field} resize-y`}
          />,
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          {oneByOne && step > 0 && (
            <button type="button" onClick={() => go(step - 1)} className="btn bg-mist text-blue">
              {h.back}
            </button>
          )}
          {oneByOne && step < STEPS.length - 1 ? (
            <button type="submit" className="btn btn-blue">
              {h.next}
            </button>
          ) : (
            <button type="submit" disabled={pending} className="btn btn-blue disabled:opacity-60">
              {pending ? h.sending : h.send}
            </button>
          )}
        </div>
        <p className="mt-4 text-small text-muted">{h.privacy}</p>
        {state.status === "error" && (
          <p role="alert" className="mt-4 max-w-[46ch] font-medium text-error">
            {h.failed}
          </p>
        )}
      </div>
    </form>
  );
}
