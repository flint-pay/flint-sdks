// Credentials that belong on a server. Any of them in the browser means a leak.
// A test compares this list with the API's credential table.
export const SERVER_CREDENTIAL_PREFIXES = [
  "flint_test_",
  "flint_live_",
  "fpat_",
  "fwat_",
  "fcat_",
  "fmat_",
  "devsess_v1.",
  "fps_",
  "whsec_",
  "ckat_",
  "flint_cses_",
  "sk_live_",
  "sk_test_",
  "rk_live_",
  "rk_test_",
] as const;

const BEARER = /^bearer\s+/i;

export function looksLikeServerCredential(value: string): boolean {
  const trimmed = value.trim();
  const token = trimmed.replace(BEARER, "");
  return SERVER_CREDENTIAL_PREFIXES.some((prefix) => trimmed.startsWith(prefix) || token.startsWith(prefix));
}

/** Finds a server credential in any string inside `value`, to depth 5. */
export function containsServerCredential(value: unknown, depth = 0): boolean {
  if (typeof value === "string") return looksLikeServerCredential(value);
  if (depth >= 5 || value === null || typeof value !== "object") return false;
  const children = Array.isArray(value) ? value : Object.values(value as Record<string, unknown>);
  return children.some((child) => containsServerCredential(child, depth + 1));
}
