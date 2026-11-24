// Advent landing contact form: payload validation and the relay to FormSubmit,
// with the network mocked out. No real email is sent from these tests.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  LIMITS,
  RECIPIENT,
  sendQuestion,
  validateQuestion,
} from "../src/lib/adviento-contact.mjs";

const good = () => ({
  name: "  Ana  ",
  email: "ana@example.com",
  message: "¿Puedo regalarlo?",
  website: "",
});

const fetchReturning = (status, body) => {
  const calls = [];
  const impl = async (url, init) => {
    calls.push({ url, init });
    return {
      ok: status >= 200 && status < 300,
      status,
      json: async () => body,
    };
  };
  return { impl, calls };
};

describe("validateQuestion", () => {
  it("accepts a complete message and trims it", () => {
    const res = validateQuestion(good());
    assert.deepEqual(res, {
      ok: true,
      value: { name: "Ana", email: "ana@example.com", message: "¿Puedo regalarlo?" },
    });
  });

  it("rejects payloads that are not objects", () => {
    for (const bad of [null, undefined, "x", 3, []]) {
      assert.equal(validateQuestion(bad).error, "invalid_payload");
    }
  });

  it("rejects missing, blank and oversized fields", () => {
    assert.equal(validateQuestion({ ...good(), name: "   " }).error, "invalid_name");
    assert.equal(
      validateQuestion({ ...good(), name: "a".repeat(LIMITS.name + 1) }).error,
      "invalid_name"
    );
    assert.equal(validateQuestion({ ...good(), email: "ana@" }).error, "invalid_email");
    assert.equal(validateQuestion({ ...good(), email: "ana example.com" }).error, "invalid_email");
    assert.equal(validateQuestion({ ...good(), message: "" }).error, "invalid_message");
    assert.equal(
      validateQuestion({ ...good(), message: "a".repeat(LIMITS.message + 1) }).error,
      "invalid_message"
    );
    assert.equal(validateQuestion({ ...good(), message: 42 }).error, "invalid_message");
  });

  it("flags a filled hidden field as spam", () => {
    assert.deepEqual(validateQuestion({ ...good(), website: "http://spam" }), {
      ok: true,
      spam: true,
    });
  });
});

describe("sendQuestion", () => {
  it("relays a valid message to the fixed recipient", async () => {
    const { impl, calls } = fetchReturning(200, { success: "true" });
    const res = await sendQuestion(good(), impl);

    assert.deepEqual(res, { status: 200, body: { ok: true } });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, `https://formsubmit.co/ajax/${RECIPIENT}`);
    const sent = JSON.parse(calls[0].init.body);
    assert.equal(sent.name, "Ana");
    assert.equal(sent.email, "ana@example.com");
    assert.equal(sent._replyto, "ana@example.com");
    assert.equal(sent.message, "¿Puedo regalarlo?");
  });

  it("ignores a recipient supplied by the client", async () => {
    const { impl, calls } = fetchReturning(200, { success: "true" });
    await sendQuestion({ ...good(), to: "other@example.com", _cc: "x@example.com" }, impl);

    assert.equal(calls[0].url, `https://formsubmit.co/ajax/${RECIPIENT}`);
    const sent = JSON.parse(calls[0].init.body);
    assert.equal("to" in sent, false);
    assert.equal("_cc" in sent, false);
  });

  it("answers 400 and sends nothing when the payload is invalid", async () => {
    const { impl, calls } = fetchReturning(200, { success: "true" });
    const res = await sendQuestion({ ...good(), email: "nope" }, impl);

    assert.equal(res.status, 400);
    assert.equal(calls.length, 0);
  });

  it("answers 200 and sends nothing for spam", async () => {
    const { impl, calls } = fetchReturning(200, { success: "true" });
    const res = await sendQuestion({ ...good(), website: "http://spam" }, impl);

    assert.deepEqual(res, { status: 200, body: { ok: true } });
    assert.equal(calls.length, 0);
  });

  it("answers 502 when the address is not activated yet", async () => {
    const { impl } = fetchReturning(200, { success: "false", message: "needs Activation" });
    assert.equal((await sendQuestion(good(), impl)).status, 502);
  });

  it("answers 502 when the relay fails or is unreachable", async () => {
    const { impl } = fetchReturning(500, null);
    assert.equal((await sendQuestion(good(), impl)).status, 502);

    const broken = async () => {
      throw new Error("network down");
    };
    assert.equal((await sendQuestion(good(), broken)).status, 502);
  });
});
