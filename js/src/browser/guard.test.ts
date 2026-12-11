import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import credentialPrefixes from "../../test/vectors/credential_prefixes.json";
import { SERVER_CREDENTIAL_PREFIXES, containsServerCredential, looksLikeServerCredential } from "./guard.js";

const monolith = new URL("../../../../../server/monolith/", import.meta.url);
const read = (path: string) => readFileSync(fileURLToPath(new URL(path, monolith)), "utf8");

// The API's credential table, resolved enough to read each row's prefixes and kind.
function serverHeldPrefixes(): string[] {
  const source = read("internal/publicapi/credential_types.go");
  const assistant = read("internal/services/cli_oauth/application/assistant.go");
  const constant = (name: string) => {
    const match = new RegExp(`${name}\\s*=\\s*"([^"]+)"`).exec(assistant);
    if (!match?.[1]) throw new Error(`cannot resolve ${name}`);
    return match[1];
  };
  const prefixes: string[] = [];
  for (const row of source.matchAll(/^\s*\{[^,]+,\s*(nil|\[\]string\{([^}]*)\}),\s*"([a-z_]+)"/gm)) {
    const kind = row[3];
    if (kind !== "scoped_key" && kind !== "scoped_token" && kind !== "user_session") continue;
    for (const item of (row[2] ?? "").split(",").map((s) => s.trim()).filter(Boolean)) {
      prefixes.push(item.startsWith('"') ? JSON.parse(item) : constant(item.replace(/^clioauth\./, "")));
    }
  }
  return prefixes;
}

describe("the secret key guard", () => {
  it.runIf(existsSync(monolith))("keeps the release scanner fixture in sync with Flint credential issuers", () => {
    const generator = new URL("../../../../../scripts/flint-js-credential-fixtures.py", import.meta.url);
    execFileSync("python3", [fileURLToPath(generator), "--check"]);
  }, 15_000);
  it.runIf(existsSync(monolith))("keeps the fixture in sync with the API's credential table", () => {
    expect(serverHeldPrefixes().sort()).toEqual([...credentialPrefixes].sort());
  });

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
    expect(looksLikeServerCredential("ckms_v1.abc")).toBe(false);
    expect(looksLikeServerCredential("https://shop.example/api/checkout")).toBe(false);
  });

  it("looks into bodies to depth five", () => {
    expect(containsServerCredential({ a: [{ b: "fcat_x" }] })).toBe(true);
    expect(containsServerCredential([[[[["fcat_x"]]]]])).toBe(true);
    expect(containsServerCredential([[[[[["fcat_x"]]]]]])).toBe(false);
    expect(containsServerCredential({ cartId: "c_1", quantity: 2 })).toBe(false);
  });
});
