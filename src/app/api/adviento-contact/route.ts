// Pop-up contact form on /calendario-de-adviento. Validation and delivery
// live in src/lib/adviento-contact.mjs.
import { sendQuestion } from "@/lib/adviento-contact.mjs";

// Longer than the relay timeout in the library, so the function is not cut off first.
export const maxDuration = 30;

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const { status, body } = await sendQuestion(payload);
  return Response.json(body, { status });
}
