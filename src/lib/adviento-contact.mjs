// Questions from the advent calendar landing page (/calendario-de-adviento).
// The pop-up form posts to /api/adviento-contact, and this module relays the
// message by email through FormSubmit (https://formsubmit.co), which needs no
// account or key: the first message makes FormSubmit send one activation
// email to the recipient, and nothing is delivered until that link is clicked.
//
// The recipient is fixed here. It is never read from the request, so the
// route cannot be used to send mail anywhere else.
//
// To change provider, replace deliver(). The form and the route stay as they are.

import { SITE_ORIGIN } from "./blog.mjs";

export const RECIPIENT = "hola@colmena-experience.com";
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${RECIPIENT}`;
const PAGE_URL = `${SITE_ORIGIN}/calendario-de-adviento`;

export const LIMITS = { name: 100, email: 200, message: 2000 };
// FormSubmit can be slow. Past this, the visitor gets the error message, which
// shows the email address, instead of a button stuck on "Enviando…".
const DELIVERY_TIMEOUT_MS = 20000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Checks a form payload.
 * Returns { ok: true, value } with trimmed fields, { ok: true, spam: true }
 * when the hidden field was filled in, or { ok: false, error }.
 */
export function validateQuestion(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { ok: false, error: "invalid_payload" };
  }
  // Hidden field. People never see it, so only bots fill it in.
  if (clean(payload.website)) return { ok: true, spam: true };

  const name = clean(payload.name);
  const email = clean(payload.email);
  const message = clean(payload.message);

  if (!name || name.length > LIMITS.name) return { ok: false, error: "invalid_name" };
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) {
    return { ok: false, error: "invalid_email" };
  }
  if (!message || message.length > LIMITS.message) {
    return { ok: false, error: "invalid_message" };
  }
  return { ok: true, value: { name, email, message } };
}

async function deliver({ name, email, message }, fetchImpl) {
  const res = await fetchImpl(FORMSUBMIT_URL, {
    method: "POST",
    signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      // FormSubmit expects the call to come from a web page.
      Origin: SITE_ORIGIN,
      Referer: PAGE_URL,
    },
    body: JSON.stringify({
      name,
      email,
      message,
      _subject: `Calendario de Adviento Luminia · pregunta de ${name}`,
      _replyto: email,
      _template: "table",
      _captcha: "false",
    }),
  });
  if (!res.ok) return false;
  const body = await res.json().catch(() => null);
  // FormSubmit answers 200 with success "false" while the address is not activated.
  return body !== null && String(body.success) === "true";
}

/**
 * Validates and relays one question.
 * Returns { status, body } for the route to answer with.
 */
export async function sendQuestion(payload, fetchImpl = fetch) {
  const checked = validateQuestion(payload);
  if (!checked.ok) return { status: 400, body: { ok: false, error: checked.error } };
  // Bots get the same answer as people, and nothing is sent.
  if (checked.spam) return { status: 200, body: { ok: true } };

  try {
    const delivered = await deliver(checked.value, fetchImpl);
    if (delivered) return { status: 200, body: { ok: true } };
    return { status: 502, body: { ok: false, error: "delivery_failed" } };
  } catch {
    return { status: 502, body: { ok: false, error: "delivery_failed" } };
  }
}
