import { describe, expect, it } from "vitest";
import { ERROR_CODES } from "../contract.js";
import { CODES, parseAnswer } from "./route.js";

describe("route answers", () => {
  it("keeps the browser's code table equal to the contract's", () => {
    expect(Object.fromEntries(Object.entries(CODES).map(([code, retryable]) => [code, retryable === 1])))
      .toEqual(Object.fromEntries(Object.entries(ERROR_CODES).map(([code, entry]) => [code, entry.retryable])));
  });

  it("accepts a mount answer without a mount secret and keeps merchant_id on open", () => {
    const mount = { token: "ckmt_v1.t", expires_at: "x", mount_url: "https://checkout.flint.test/checkout/mount/p" };
    expect(parseAnswer({ status: "open", checkout_session_id: "cs_1", mount }, "mount")).toBeDefined();
    expect(parseAnswer({ status: "open", checkout_session_id: "cs_1", mount }, "open")).toBeUndefined();
    expect(parseAnswer({ status: "open", checkout_session_id: "cs_1", mount_secret: "s", merchant_id: "mer_1", mount }, "open"))
      .toMatchObject({ merchant_id: "mer_1" });
    expect(parseAnswer({ status: "open", checkout_session_id: "cs_1", mount_secret: "s", merchant_id: 5, mount }, "open")).toBeUndefined();
    expect(parseAnswer(null, "open")).toBeUndefined();
    expect(parseAnswer({ status: "ended", checkout_session_id: "cs_1", reason: "expired" }, "mount")).toBeDefined();
  });
});
