import { runtime } from "./runtime.js";

const IPV4 = /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
const IPV6_CHARS = /^[0-9A-Fa-f:.]+$/;

/** A light shape check; the API validates the address itself. */
export function looksLikeIp(value: string): boolean {
  if (IPV4.test(value)) return true;
  if (value.length < 2 || value.length > 45 || !IPV6_CHARS.test(value) || !value.includes(":")) return false;
  const tail = value.slice(value.lastIndexOf(":") + 1);
  return !tail.includes(".") || IPV4.test(tail);
}

function first(value: string | null): string | undefined {
  if (!value) return undefined;
  const candidate = value.split(",")[0]?.trim();
  return candidate && looksLikeIp(candidate) ? candidate : undefined;
}

/**
 * Reads the buyer's IP only from a header the hosting platform itself sets,
 * and only on that platform:
 *
 * - Cloudflare Workers (`request.cf` exists): `cf-connecting-ip`, the address
 *   that connected to Cloudflare.
 * - Vercel (`VERCEL` is set): `x-vercel-forwarded-for`, which Vercel overwrites
 *   with the client's public address to prevent spoofing.
 * - Fly (`FLY_APP_NAME` is set): `fly-client-ip`, the client as Fly Proxy saw it.
 *
 * Returns `undefined` anywhere else. `x-forwarded-for` is never read.
 */
export function platformBuyerIp(request: Request): string | undefined {
  const cf = (request as Request & { cf?: unknown }).cf;
  if (cf !== null && typeof cf === "object") return first(request.headers.get("cf-connecting-ip"));
  if (runtime.env("VERCEL")) return first(request.headers.get("x-vercel-forwarded-for"));
  if (runtime.env("FLY_APP_NAME")) return first(request.headers.get("fly-client-ip"));
  return undefined;
}

let warned = false;

export function warnBuyerIpUnsetOnce(): void {
  if (warned) return;
  warned = true;
  runtime.warn(
    "@flintpay/js/server: this runtime sets no buyer IP header the kit trusts, so Flint-Buyer-Ip-Address is not sent " +
      "and Flint limits checkouts per merchant only. Pass buyerIp(request) to the handler, reading the address your " +
      "own proxy guarantees.",
  );
}

/** @internal Test seam that lets the warning fire again. */
export function resetBuyerIpWarning(): void {
  warned = false;
}
