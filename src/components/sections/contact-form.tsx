"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { useRef, useState, type FocusEvent, type FormEvent } from "react";
import { contactEmail, mailHref } from "@/data/site";
import { easeOut } from "@/lib/motion";
import {
  checkField,
  checkMessage,
  contactLimits,
  type ContactErrors,
  type ContactField,
  type ContactMessage,
  type SendFailure,
} from "@/lib/contact-message";

interface Field {
  name: ContactField;
  label: string;
  type?: "email";
  autoComplete?: string;
}

const fields: Field[] = [
  { name: "name", label: "Full Name", autoComplete: "name" },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message" },
];

/** The last two happen before the API can answer. */
type Failure = SendFailure | "offline" | "no-server";
type Result = "sent" | Failure;

/** randomUUID is missing on plain http network addresses, such as a phone opening the dev server. */
const newId = () => crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint32Array(4)), (part) => part.toString(16).padStart(8, "0")).join("");

const readForm = (form: HTMLFormElement) => {
  const data = new FormData(form);
  return Object.fromEntries(fields.map(({ name }) => [name, String(data.get(name) ?? "").trim()])) as unknown as ContactMessage;
};

/** "sent" is only returned once the email provider has accepted the message. */
async function send(message: ContactMessage, id: string, trap: string) {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...message, id, trap }),
    });
    const body = await response.json().catch(() => null);
    // No answer in our own format means that the API route is not running at this address.
    const result: Result = response.ok && body?.ok === true ? "sent" : body?.error in problems ? body.error : "no-server";
    return { result, detail: body?.detail as string | undefined, errors: (body?.errors ?? {}) as ContactErrors };
  } catch {
    return { result: "offline" as Result, errors: {} };
  }
}

/** The same message as an email draft, for when it cannot be sent from here. */
const draftHref = ({ name, email, subject, message }: ContactMessage) =>
  `${mailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`;

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sending, setSending] = useState(false);
  const [outcome, setOutcome] = useState<OutcomeProps | null>(null);
  // State updates arrive a render later; the ref stops a second submit at once.
  const locked = useRef(false);
  // Sending the same text again reuses its id, so a retry can never arrive twice.
  const attempt = useRef({ content: "", id: "" });

  const validateField = ({ currentTarget: { name, value } }: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // An untouched field is only reported on submit.
    if (value || errors[name as ContactField]) {
      setErrors((current) => ({ ...current, [name]: checkField(name as ContactField, value) }));
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (locked.current) return;
    const form = event.currentTarget;
    const message = readForm(form);
    const found = checkMessage(message);
    setErrors(found);
    setOutcome(null);
    const first = fields.find(({ name }) => found[name]);
    if (first) {
      (form.elements.namedItem(first.name) as HTMLElement).focus();
      return;
    }

    locked.current = true;
    setSending(true);
    const content = JSON.stringify(message);
    if (attempt.current.content !== content) attempt.current = { content, id: newId() };
    const trap = form.elements.namedItem("contact-trap") as HTMLInputElement;
    const { result, detail, errors: refused } = await send(message, attempt.current.id, trap.value);
    setErrors(refused);
    // If something on the page did fill the trap, a person can still send by trying again.
    trap.value = "";
    if (result === "sent") form.reset();
    setOutcome({ result, detail, message });
    setSending(false);
    locked.current = false;
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Contact"
      aria-busy={sending}
      className="panel relative grid gap-x-8 gap-y-8 p-6 sm:grid-cols-2 sm:p-10 lg:p-12"
    >
      {/* A trap for automated submissions. Read-only, hidden and neutrally named, so that browsers and
          password managers do not autofill it and turn a real visitor away. */}
      <div hidden>
        <input
          name="contact-trap"
          type="text"
          readOnly
          tabIndex={-1}
          autoComplete="off"
          data-1p-ignore
          data-bwignore
          data-lpignore="true"
        />
      </div>
      {fields.map(({ name, label, type, ...rest }) => {
        const error = errors[name];
        const shared = {
          ...rest,
          id: `contact-${name}`,
          maxLength: contactLimits[name],
          name,
          required: true,
          readOnly: sending,
          onBlur: validateField,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `contact-${name}-error` : undefined,
        };
        return (
          <div key={name} className={name === "name" || name === "email" ? undefined : "sm:col-span-2"}>
            <label htmlFor={shared.id} className="block text-[0.95rem] text-muted">
              {label}
            </label>
            {name === "message" ? (
              <textarea {...shared} rows={4} className="field resize-y" />
            ) : (
              <input {...shared} type={type ?? "text"} className="field" />
            )}
            {error && (
              <p id={`contact-${name}-error`} className="mt-2 text-sm text-[#f0a899]">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div className="sm:col-span-2">
        <button
          type="submit"
          aria-disabled={sending}
          className="group/send inline-flex h-15 w-full items-center justify-center gap-4 rounded-full bg-linear-to-b from-white to-[#ddd5c6] px-9 font-medium text-void shadow-[0_20px_50px_-18px_rgb(220_197_151/0.55)] transition-[box-shadow,opacity] duration-700 hover:shadow-[0_24px_70px_-14px_rgb(220_197_151/0.8)] aria-disabled:cursor-progress aria-disabled:opacity-70 sm:w-auto"
        >
          {sending ? "Sending…" : "Send Message"}
          {sending ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden />
          ) : (
            <Send className="size-4 transition-transform duration-700 ease-out-expo motion-safe:group-hover/send:-translate-y-0.5 motion-safe:group-hover/send:translate-x-1" aria-hidden />
          )}
        </button>

        <div aria-live="polite">
          <AnimatePresence initial={false}>
            {outcome && (
              <motion.div
                key={outcome.result}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.5, ease: easeOut }}
                className="mt-6 flex gap-3.5 rounded-2xl bg-ink/7 p-5 leading-relaxed"
              >
                <Outcome {...outcome} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}

const serverProblem = "Your message was not sent, because of a problem with this site\u2019s email service. Please ";

const problems: Record<Failure, string> = {
  offline: "Your message was not sent, because the site could not be reached. Check your connection and try again, or ",
  "no-server": serverProblem,
  forbidden: "Your message was not sent, because this address was not recognised. Please reload the page and try again, or ",
  invalid: "Your message was not sent. Please correct the fields marked above, or ",
  unreadable: "Your message did not arrive in full. Please try again, or ",
  "looks-automated": "Your message was held back by the spam filter. Please press Send Message again, or ",
  "invalid-key": serverProblem,
  "sender-not-verified": serverProblem,
  "test-recipient-only": serverProblem,
  "quota-exceeded": serverProblem,
  "provider-refused": serverProblem,
  "provider-unreachable": "The email service did not respond. Please try again in a moment, or ",
  "rate-limited": "Several messages were just sent from here. Please wait ten minutes, or ",
  "not-configured": "Your message was not sent, because the form is not connected yet. Please ",
};

interface OutcomeProps {
  result: Result;
  /** The full reason, which the API includes only in development. */
  detail?: string;
  message: ContactMessage;
}

function Outcome({ result, detail, message }: OutcomeProps) {
  if (result === "sent") {
    return (
      <>
        <CircleCheck className="mt-0.5 size-5 shrink-0 text-[#8fc7a0]" aria-hidden />
        <p>Your message has been sent. Thank you, I&rsquo;ll reply by email.</p>
      </>
    );
  }
  return (
    <>
      <CircleAlert className="mt-0.5 size-5 shrink-0 text-[#f0a899]" aria-hidden />
      <p>
        {problems[result]}
        <a href={draftHref(message)} className="underline underline-offset-4">
          send it from your email app
        </a>{" "}
        to {contactEmail}. <span className="text-muted">(Error: {detail ?? result})</span>
      </p>
    </>
  );
}
