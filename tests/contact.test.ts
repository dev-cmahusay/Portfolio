import assert from "node:assert/strict";
import test from "node:test";
import { contactPayloadSchema } from "../lib/contact/schema.ts";
import {
  createFormToken,
  createRateLimiter,
  verifyFormToken,
} from "../lib/contact/security.ts";

test("contactPayloadSchema accepts valid sanitized input", () => {
  const result = contactPayloadSchema.safeParse({
    name: "  Christian Mahusay  ",
    email: "  Visitor@Example.COM ",
    message: "Hello Christian, I would like to discuss a web project with you.",
    website: "",
    formToken: "token",
  });

  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.name, "Christian Mahusay");
    assert.equal(result.data.email, "visitor@example.com");
  }
});

test("contactPayloadSchema rejects invalid email and short message", () => {
  const result = contactPayloadSchema.safeParse({
    name: "A",
    email: "not-an-email",
    message: "Too short",
  });

  assert.equal(result.success, false);
  if (!result.success) {
    const fields = result.error.issues.map((i) => i.path[0]);
    assert.ok(fields.includes("name"));
    assert.ok(fields.includes("email"));
    assert.ok(fields.includes("message"));
  }
});

test("verifyFormToken rejects instant submissions and accepts normal dwell times", async () => {
  const secret = "test-hmac-secret";
  const issuedAt = 1_700_000_000_000;
  const token = await createFormToken(secret, issuedAt);

  const tooFast = await verifyFormToken(token, secret, issuedAt + 500);
  assert.deepEqual(tooFast, { valid: false, reason: "too-fast" });

  const valid = await verifyFormToken(token, secret, issuedAt + 3000);
  assert.deepEqual(valid, { valid: true });

  const tampered = await verifyFormToken(`${token}x`, secret, issuedAt + 3000);
  assert.deepEqual(tampered, { valid: false, reason: "invalid" });

  const expired = await verifyFormToken(
    token,
    secret,
    issuedAt + 1000 * 60 * 60 * 25,
  );
  assert.deepEqual(expired, { valid: false, reason: "expired" });
});

test("createRateLimiter enforces maxRequests per window and resets after window", () => {
  const check = createRateLimiter({ maxRequests: 2, windowMs: 10_000 });
  const t0 = 1_000_000;

  assert.equal(check("client-1", t0).allowed, true);
  assert.equal(check("client-1", t0 + 1000).allowed, true);

  const blocked = check("client-1", t0 + 2000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 8);

  // Separate client is unaffected
  assert.equal(check("client-2", t0 + 2000).allowed, true);

  // Allowed again after window expires
  assert.equal(check("client-1", t0 + 11_000).allowed, true);
});
