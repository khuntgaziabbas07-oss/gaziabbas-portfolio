/** Rules shared by the form and the API route, so both always agree. */
export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactField = keyof ContactMessage;
export type ContactErrors = Partial<Record<ContactField, string>>;

/** Why a message was not sent. The API answers with one of these, never with a secret. */
export type SendFailure =
  | "forbidden"
  | "invalid"
  | "unreadable"
  | "looks-automated"
  | "rate-limited"
  | "not-configured"
  | "invalid-key"
  | "sender-not-verified"
  | "test-recipient-only"
  | "quota-exceeded"
  | "provider-refused"
  | "provider-unreachable";

export const contactLimits: Record<ContactField, number> = {
  name: 100,
  email: 200,
  subject: 150,
  message: 5000,
};

const missing: Record<ContactField, string> = {
  name: "Please enter your name.",
  email: "Please enter your email address.",
  subject: "Please enter a subject.",
  message: "Please write a message.",
};

function checkEmail(text: string): string | undefined {
  if (/\s/.test(text)) return "An email address cannot contain spaces.";
  if (!text.includes("@")) return "This email address is missing an @ sign.";
  if (!/@[^@]*[^@.]\.[^@.]{2,}$/.test(text)) return "Please add the full ending, such as @gmail.com.";
  if (!/^[^@<>,;"]+@[^@<>,;".]+(\.[^@<>,;".]+)+$/.test(text)) {
    return "Please enter a valid email address, such as name@example.com.";
  }
}

export function checkField(field: ContactField, value: string): string | undefined {
  const text = value.trim();
  if (!text) return missing[field];
  if (text.length > contactLimits[field]) return `Please keep this under ${contactLimits[field]} characters.`;
  if (field === "email") return checkEmail(text);
}

export function checkMessage(message: ContactMessage): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of Object.keys(contactLimits) as ContactField[]) {
    const problem = checkField(field, message[field]);
    if (problem) errors[field] = problem;
  }
  return errors;
}
