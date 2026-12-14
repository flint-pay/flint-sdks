import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import credentialPrefixes from "../../test/vectors/credential_prefixes.json";
import issuedCredentials from "../../test/vectors/issued_credentials.json";
import { SERVER_CREDENTIAL_PREFIXES, containsServerCredential, looksLikeServerCredential } from "./guard.js";

const monolith = new URL("../../../../../server/monolith/", import.meta.url);

describe("the secret key guard", () => {
  it.runIf(existsSync(monolith))("keeps the scanner and guard fixtures in sync with Flint credentials", () => {
    const generator = new URL("../../../../../scripts/flint-js-credential-fixtures.py", import.meta.url);
    execFileSync("python3", [fileURLToPath(generator), "--check"]);
  }, 15_000);

  for (const prefix of ["ckms_v1.", "ckmt_v1.", "ckmp_v1."]) {
    it(`includes ${prefix} in the scanner fixture and allows it in the browser`, () => {
      const fixture = issuedCredentials.find((credential) => credential.prefix === prefix);
      expect(fixture).toBeDefined();
      expect(credentialPrefixes).not.toContain(prefix);
      expect(looksLikeServerCredential(prefix + fixture?.suffix)).toBe(false);
    });
  }

  it("covers every server-held credential prefix in the fixture", () => {
    for (const prefix of credentialPrefixes) expect(SERVER_CREDENTIAL_PREFIXES).toContain(prefix);
  });

  it("also covers the partner client secret, webhook secret, the two credentials the server keeps, and Stripe's keys", () => {
    const table = new Set<string>(credentialPrefixes);
    const extra = SERVER_CREDENTIAL_PREFIXES.filter((prefix) => !table.has(prefix));
    expect(extra.sort()).toEqual(["ckat_", "flint_cses_", "fps_", "rk_live_", "rk_test_", "sk_live_", "sk_test_", "whsec_"]);
  });

  it("matches a credential alone or after Bearer", () => {
    expect(looksLikeServerCredential("flint_test_abc")).toBe(true);
    expect(looksLikeServerCredential("Bearer  sk_live_abc")).toBe(true);
    expect(looksLikeServerCredential("pk_live_abc")).toBe(false);
    expect(looksLikeServerCredential("sk_blue_shirt")).toBe(false);
    expect(looksLikeServerCredential("rk_test_abc")).toBe(true);
    expect(looksLikeServerCredential("https://shop.example/api/checkout")).toBe(false);
  });

  it("looks into bodies to depth five", () => {
    expect(containsServerCredential({ a: [{ b: "fcat_x" }] })).toBe(true);
    expect(containsServerCredential([[[[["fcat_x"]]]]])).toBe(true);
    expect(containsServerCredential([[[[[["fcat_x"]]]]]])).toBe(false);
    expect(containsServerCredential({ cartId: "c_1", quantity: 2 })).toBe(false);
  });
});
