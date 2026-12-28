import { bindMerchant } from "./client.js";
import { FlintError, invalid } from "./error.js";
import Flint, { type OauthAuthorizeUrlParams, type OAuthTokenResponse } from "./index.js";
import { failed, jwt, signInClient, tokenSource, type GetJwt, type SignInOptions } from "./tokens.js";

export type PartnerAppOptions = SignInOptions & { clientId: string } & (
  /** The PKCS#8 PEM of your P-256 key. Set `keyId` if you publish several keys at a JWKS URL. */
  | { privateKey: string; keyId?: string; assertion?: never }
  /** Returns a signed client assertion: your platform's OIDC token, or one your key service signs. */
  | { assertion: GetJwt; privateKey?: never; keyId?: never }
);
export type InstallParams = Pick<OauthAuthorizeUrlParams, "redirect_uri" | "scope" | "sandbox_id" | "merchant_id"> & { mode: "test" | "live" };
/** Keep it in this browser's session until the callback. */
export type InstallAttempt = Omit<InstallParams, "scope"> & { state: string; code_verifier: string; startedAt: number };
type InstallIds = "merchant_id" | "partner_app_install_id" | "environment_grant_id" | "partner_app_id";
export type Install = Required<Pick<OAuthTokenResponse, InstallIds>> & Pick<OAuthTokenResponse, "scope"> &
  ({ mode: "test"; sandbox_id: string } | { mode: "live"; sandbox_id?: never });
/** A saved install, or an installed-merchant webhook's `source`. */
export interface MerchantRef { merchant_id?: string | null; mode?: string | null; sandbox_id?: string | null }

const base64url = (data: Uint8Array | ArrayBuffer) =>
  btoa(String.fromCharCode(...new Uint8Array(data))).replace(/[+/=]/g, c => ({ "+": "-", "/": "_" })[c] ?? "");
const random = () => base64url(crypto.getRandomValues(new Uint8Array(32)));

function signer(clientId: string, pem: string, keyId: string | undefined, audience: string) {
  // Settings pages and .env files often turn line breaks into a literal \n.
  const normalized = pem.replace(/(?:\\r)?\\n/g, "\n");
  const body = /^\s*-----BEGIN PRIVATE KEY-----([\s\S]+)-----END PRIVATE KEY-----\s*$/.exec(normalized)?.[1];
  const algorithm = { name: "ECDSA", namedCurve: "P-256", hash: "SHA-256" };
  const key = (async () => {
    if (!body) return null;
    const bytes = Uint8Array.from(atob(body.replace(/\s/g, "")), c => c.charCodeAt(0));
    return crypto.subtle.importKey("pkcs8", bytes, algorithm, false, ["sign"]);
  })().catch(() => null);
  const check = async () => {
    const signingKey = await key;
    if (!signingKey) throw failed("privateKey must be an unencrypted P-256 key in PEM, starting with BEGIN PRIVATE KEY.");
    return signingKey;
  };
  const sign = async () => {
    const signingKey = await check();
    // No iat: Flint refuses one from a clock slightly ahead of its own. Half of the five-minute limit
    // accepts a clock up to two and a half minutes off either way.
    const claims = { iss: clientId, sub: clientId, aud: audience, jti: random(), exp: Math.floor(Date.now() / 1000) + 150 };
    const header = { alg: "ES256", typ: "JWT", ...(keyId && { kid: keyId }) };
    const input = [header, claims].map(part => base64url(new TextEncoder().encode(JSON.stringify(part)))).join(".");
    try {
      const signature = await crypto.subtle.sign(algorithm, signingKey, new TextEncoder().encode(input));
      return `${input}.${base64url(signature)}`;
    } catch {
      throw failed("The private key could not sign.");
    }
  };
  return { check, sign };
}

/** Your partner app: installs it on merchants, then calls Flint for each of them. */
export class PartnerApp {
  readonly #clientId: string;
  readonly #options: SignInOptions;
  readonly #oauth: Flint;
  readonly #signer: { check?: () => Promise<CryptoKey>; sign: () => Promise<string> };
  readonly #clients = new Map<string, Flint>();

  constructor({ clientId, privateKey, keyId, assertion, ...options }: PartnerAppOptions) {
    if (!clientId || (!privateKey === !assertion)) throw failed("Pass clientId, and either privateKey or assertion.");
    this.#clientId = clientId;
    this.#options = options;
    this.#oauth = signInClient(options);
    this.#signer = assertion ? { sign: () => jwt(assertion, "The assertion function") }
      : signer(clientId, privateKey!, keyId, new URL(this.#oauth.baseUrl).origin);
  }

  /** Send the merchant's browser to `url`. Save `attempt` in that browser's session. */
  async startInstall(params: InstallParams) {
    const { scope, ...context } = params;
    checkMode(context.mode);
    await this.#signer.check?.();
    const attempt: InstallAttempt = { ...context, state: random(), code_verifier: random(), startedAt: Date.now() };
    const url = this.#oauth.oauth.authorizeUrl({
      ...context, scope, state: attempt.state, response_type: "code", client_id: this.#clientId, code_challenge_method: "S256",
      code_challenge: base64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(attempt.code_verifier))),
    });
    return { url, state: attempt.state, attempt };
  }

  /** Check the callback and activate the install. Works once per attempt. */
  async finishInstall(callback: string | URL, attempt: InstallAttempt | null | undefined): Promise<Install> {
    const query = URL.parse(callback, "http://callback.invalid")?.searchParams;
    if (!attempt?.state || !query || query.getAll("state").length !== 1 || query.get("state") !== attempt.state ||
        !Number.isFinite(attempt.startedAt) || Date.now() - attempt.startedAt > 3_600_000 ||
        typeof attempt.code_verifier !== "string" || !attempt.code_verifier ||
        typeof attempt.redirect_uri !== "string" || !attempt.redirect_uri ||
        (attempt.mode !== "test" && attempt.mode !== "live") ||
        (attempt.merchant_id !== undefined && typeof attempt.merchant_id !== "string") ||
        (attempt.sandbox_id !== undefined && typeof attempt.sandbox_id !== "string")) {
      throw new FlintError("This callback doesn't belong to an install this browser started.", { code: "state_mismatch", outcome: "not_applied", retry: "none" });
    }
    const code = query.get("code");
    if (!code || query.has("error") || query.getAll("code").length !== 1) {
      const reason = query.get("error") ?? "";
      const reasons = ["access_denied", "invalid_request", "invalid_scope", "unsupported_response_type", "server_error"];
      throw new FlintError("The merchant didn't install the app.", {
        code: reasons.includes(reason) ? reason : "invalid_callback", outcome: "not_applied", retry: "none",
      });
    }
    const token = await this.#oauth.oauth.exchangeToken({
      grant_type: "authorization_code", code, code_verifier: attempt.code_verifier, redirect_uri: attempt.redirect_uri,
      ...await this.clientAuthentication(),
    });
    const { merchant_id, mode, sandbox_id, partner_app_id, partner_app_install_id, environment_grant_id, scope } = token ?? {};
    if (!merchant_id || (mode === "test" && !sandbox_id) || mode !== attempt.mode || (attempt.merchant_id && merchant_id !== attempt.merchant_id) ||
        (attempt.sandbox_id && sandbox_id !== attempt.sandbox_id)) {
      throw new FlintError("The install did not match this attempt.", { code: "invalid_callback", outcome: "unknown", retry: "none" });
    }
    return { merchant_id, mode, partner_app_id, partner_app_install_id, environment_grant_id, scope,
      ...(mode === "test" && { sandbox_id }) } as Install;
  }

  /** A Flint client that acts for one merchant and nobody else. Never take the ID from a request. */
  merchant(install: MerchantRef | null | undefined): Flint {
    const { merchant_id, mode, sandbox_id } = install ?? {};
    if (typeof merchant_id !== "string" || !/^mer_[\w-]+$/.test(merchant_id)) throw invalid("merchant_id must be a Flint merchant ID.");
    const checked = checkMode(mode);
    if (checked === "test" && (typeof sandbox_id !== "string" || !/^[\w-]+$/.test(sandbox_id))) {
      throw invalid("Pass the install's sandbox_id in test mode.");
    }
    let client = this.#clients.get(checked);
    if (!client) {
      const apiKey = tokenSource(this.#oauth, async () => ({
        grant_type: "client_credentials", mode: checked, ...await this.clientAuthentication(),
      }));
      client = new Flint({ ...this.#options, apiKey });
      this.#clients.set(checked, client);
    }
    return bindMerchant(client.with({ merchantId: merchant_id, mode: checked, ...(checked === "test" && { sandboxId: sandbox_id! }) }));
  }

  /** Fields for `flint.oauth.exchangeToken` and `revokeToken`. Each result works once. */
  async clientAuthentication() {
    return {
      client_id: this.#clientId,
      client_assertion_type: "urn:ietf:params:oauth:client-assertion-type:jwt-bearer" as const,
      client_assertion: await this.#signer.sign(),
    };
  }
}

function checkMode(mode: unknown) {
  if (mode !== "test" && mode !== "live") throw invalid("mode must be test or live.");
  return mode;
}
