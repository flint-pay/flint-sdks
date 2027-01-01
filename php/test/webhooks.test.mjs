import assert from "node:assert/strict";
import { createPublicKey } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import scenarios from "../../scenarios/webhooks.json" with { type: "json" };
import { date, endpoint, key, readError, secret, signedDelivery } from "../../scenarios/webhook-fixture.mjs";
import { php } from "./php.mjs";

test("webhook deliveries, key rotation and cache integrity", async t => {
  // The rejected HMAC timestamp is just one second outside the window.
  const now = Date.now();
  t.mock.method(Date, "now", () => now);
  const dir = mkdtempSync(join(tmpdir(), "flint-webhooks-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const origin = "https://flint.invalid";
  const cases = scenarios.map((s, i) => {
    const delivery = signedDelivery(s, origin);
    const read = s.readBack;
    const readBack = read && { status: read.status, drop: read.drop, error: readError(read, `fixture-${i}`), data: {
      ...delivery.event, read_back: true, webhook_event_id: read.id ?? delivery.event.webhook_event_id,
      event_type: read.eventType ?? delivery.event.event_type, event_source: read.source ?? delivery.event.event_source,
      api_version: date(read.date), ...(read.omitData && { data: undefined }), ...("data" in read && { data: read.data }),
    } };
    const options = s.noOptions ? {} : s.scheme === "hmac" ? { secret: (s.secrets ?? ["current"]).map(secret) }
      : { endpointId: s.endpointIds ?? endpoint };
    if (s.bothOptions) options.secret = secret("current");
    return { ...s, ...delivery, options, readBack };
  });
  const jwt = signedDelivery({ scheme: "jwt" }, origin);
  const rotated = signedDelivery({ scheme: "jwt" }, origin, key("new"));
  const planted = signedDelivery({ scheme: "jwt" }, origin, key("fixture"));
  planted.pem = createPublicKey({ key: planted.jwk, format: "jwk" }).export({ format: "pem", type: "spki" });
  const checked = await php("webhooks", { cases, origin, jwt, rotated, planted, endpoint, now: Math.floor(now / 1000) }, ["-d", `sys_temp_dir=${dir}`]);
  assert.equal(checked, cases.length);
});
