// The tab's checkouts, in sessionStorage so they survive a same-tab trip to Checkout
// and stay out of every other tab. When storage throws, records live in memory and a
// return to the page cannot resume.

export const STORAGE_KEY = "flint.checkouts.v1";
export const MAX_RECORDS = 8;
export const RECORD_TTL_MS = 23 * 60 * 60 * 1000;

export interface CheckoutRecord {
  key: string;
  checkout_id: string;
  /** Milliseconds since the epoch; records older than 23 hours are dropped. */
  created_at: number;
  checkout_session_id?: string;
  mount_secret?: string;
  /** From the route's `open` answer under a partner token; sent back on every `mount`. */
  merchant_id?: string;
  display?: "overlay" | "new_tab" | "same_tab";
  left_for?: "payment_step" | "same_tab";
  page_href?: string;
}

let memory: CheckoutRecord[] = [];
let broken = false;

const prune = (records: CheckoutRecord[]) => {
  const now = Date.now();
  return records
    .filter((r) => typeof r?.key === "string" && typeof r.checkout_id === "string" && now - r.created_at < RECORD_TTL_MS)
    .slice(0, MAX_RECORDS);
};

export function readRecords(): CheckoutRecord[] {
  if (!broken) {
    try {
      const parsed: unknown = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? prune(parsed) : [];
    } catch (error) {
      if (error instanceof SyntaxError) return [];
      broken = true;
    }
  }
  return prune(memory);
}

function writeRecords(records: CheckoutRecord[]): void {
  // JSON drops fields set to undefined, which is how a patch removes one.
  memory = prune(JSON.parse(JSON.stringify(records)));
  if (!broken) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(memory));
    } catch {
      broken = true;
    }
  }
}

/** Whether records reach sessionStorage, so they are still here when the tab comes back to this page. */
export const recordsPersist = () => !broken;

export const findByKey = (key: string) => readRecords().find((r) => r.key === key);

export const findBySession = (checkoutSessionId: string) => readRecords().find((r) => r.checkout_session_id === checkoutSessionId);

/** Adds a record newest first, replacing any with the same key. */
export const putRecord = (record: CheckoutRecord) =>
  writeRecords([record, ...readRecords().filter((r) => r.key !== record.key && r.checkout_id !== record.checkout_id)]);

export const updateRecord = (checkoutId: string, patch: Partial<CheckoutRecord>) =>
  writeRecords(readRecords().map((r) => (r.checkout_id === checkoutId ? { ...r, ...patch } : r)));

export const removeRecord = (checkoutId: string) => writeRecords(readRecords().filter((r) => r.checkout_id !== checkoutId));

/** 128 random bits, base64url: 22 characters. */
export function newCheckoutId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** JSON with object keys sorted, so equal bodies hash alike. */
export const canonicalJson = (value: unknown): string => canonical(JSON.parse(JSON.stringify(value) ?? "null"));

function canonical(value: unknown): string {
  if (!value || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonical)}]`;
  const object = value as Record<string, unknown>;
  return `{${Object.keys(object).sort().map((k) => `${JSON.stringify(k)}:${canonical(object[k])}`)}}`;
}

/** FNV-1a, 64 bit, over UTF-8, as 16 hex digits. */
export function fnv1a64(input: string): string {
  let hash = 0xcbf29ce484222325n;
  for (const byte of new TextEncoder().encode(input)) hash = ((hash ^ BigInt(byte)) * 0x100000001b3n) & 0xffffffffffffffffn;
  return hash.toString(16).padStart(16, "0");
}

export const recordKey = (endpoint: string, body: unknown) => fnv1a64(`${endpoint}\n${canonicalJson(body)}`);

/** @internal Test hook: forget memory records and retry storage. */
export function resetStorageForTests(): void {
  memory = [];
  broken = false;
}
