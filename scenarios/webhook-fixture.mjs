import { defaultSpec } from "../generator/inputs.mjs";
import { createHash, createHmac, generateKeyPairSync, sign } from "node:crypto";
import { readFileSync } from "node:fs";

const API_VERSION = JSON.parse(readFileSync(defaultSpec))["x-flint-api-version"];

const toPart = object => Buffer.from(JSON.stringify(object)).toString("base64url");
const secrets = { current: Buffer.alloc(32, 1), other: Buffer.alloc(32, 2) };
const baseKey = key("fixture");
const wrongKey = key("wrong");
export const endpoint = "whep_fixture";
export const secret = name => name in secrets ? `whsec_${secrets[name].toString("base64")}` : name;
export const date = value => value === "$date" || value === undefined ? API_VERSION : value;

export function readError(read, apiKey) {
  return read.message && {
    type: "authorization_error", code: "FORBIDDEN", message: read.message.replace("$key", apiKey),
    request_id: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4A", error_source: "caller",
    doc_url: "https://flint.invalid/errors", remediation: { retry: "none" },
  };
}

export function key(kid) {
  const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
  return { privateKey, jwk: { ...publicKey.export({ format: "jwk" }), kid, use: "sig", alg: "ES256" } };
}

export function signedDelivery(scenario, origin, signingKey = baseKey) {
  const now = Math.floor(Date.now() / 1000);
  const event = {
    webhook_event_id: scenario.bodyId ?? "whev_fixture", event_type: scenario.eventType ?? "order.paid",
    event_source: scenario.source ?? "merchant", api_version: date(scenario.date),
    ...(scenario.install && { source: scenario.install }),
    data: "data" in scenario ? scenario.data : { object: { order_id: "ord_fixture", note: "é" } },
  };
  const body = scenario.raw ?? JSON.stringify(event);
  const id = scenario.signId ?? event.webhook_event_id;
  const at = scenario.timestamp === "$milliseconds" ? String(now * 1000)
    : scenario.timestamp ?? String(now + (scenario.clockOffset ?? 0));
  const headers = { "webhook-id": id, "webhook-timestamp": at };
  if (scenario.scheme === "hmac" || scenario.alsoHmac) {
    const signature = createHmac("sha256", secrets.current).update(`${id}.${at}.${body}`).digest("base64");
    headers["webhook-signature"] = `${scenario.signaturePrefix ?? ""}v1,${signature}`;
  }
  if (scenario.scheme === "jwt") {
    const { iatOffset = 0, expOffset = 300, nbfOffset, ...override } = scenario.claims ?? {};
    const jwtHeader = { alg: "ES256", typ: "flint-webhook+jwt", kid: signingKey.jwk.kid, ...scenario.protected };
    const claims = {
      jti: "watt_fixture", iss: origin, aud: endpoint, iat: now + iatOffset, exp: now + expOffset,
      body_sha256: createHash("sha256").update(body).digest("base64url"),
      ...(nbfOffset !== undefined ? { nbf: now + nbfOffset } : {}), ...override,
    };
    if (scenario.noncanonicalDigest) {
      const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
      const hash = claims.body_sha256;
      claims.body_sha256 = hash.slice(0, -1) + alphabet[alphabet.indexOf(hash.at(-1)) + 1];
    }
    const data = `${toPart(jwtHeader)}.${toPart(claims)}`;
    const signer = scenario.wrongSigningKey ? wrongKey : signingKey;
    const signature = sign("sha256", Buffer.from(data), { key: signer.privateKey, dsaEncoding: "ieee-p1363" });
    headers.authorization = `Bearer ${data}.${signature.toString("base64url")}${scenario.extraSegment ? ".extra" : ""}`;
    headers[scenario.legacyEndpoint ? "x-flint-webhook-endpoint-id" : "flint-webhook-endpoint-id"] = endpoint;
    headers["webhook-timestamp"] = String(claims.iat);
  }
  for (const [name, value] of Object.entries(scenario.headers ?? {})) {
    if (value === null) delete headers[name];
    else headers[name] = value;
  }
  return { body: body + (scenario.appendAfterSigning ?? ""), headers, event, jwk: signingKey.jwk };
}
