// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  MAX_RECORDS,
  RECORD_TTL_MS,
  STORAGE_KEY,
  canonicalJson,
  findByKey,
  findBySession,
  fnv1a64,
  newCheckoutId,
  putRecord,
  readRecords,
  recordKey,
  removeRecord,
  resetStorageForTests,
  updateRecord,
} from "./storage.js";

beforeEach(() => {
  sessionStorage.clear();
  resetStorageForTests();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("hashing", () => {
  it("is FNV-1a 64", () => {
    expect(fnv1a64("")).toBe("cbf29ce484222325");
    expect(fnv1a64("a")).toBe("af63dc4c8601ec8c");
    expect(fnv1a64("foobar")).toBe("85944171f73967e8");
  });

  it("keys equal bodies alike, whatever their key order", () => {
    expect(canonicalJson({ b: 1, a: [{ d: 1, c: null }] })).toBe('{"a":[{"c":null,"d":1}],"b":1}');
    expect(recordKey("/e", { a: 1, b: 2 })).toBe(recordKey("/e", { b: 2, a: 1 }));
    expect(recordKey("/e", { a: 1 })).not.toBe(recordKey("/f", { a: 1 }));
    expect(recordKey("/e", undefined)).toBe(recordKey("/e", null));
  });
});

describe("checkout IDs", () => {
  it("are 128 random bits in base64url", () => {
    const ids = new Set(Array.from({ length: 50 }, newCheckoutId));
    expect(ids.size).toBe(50);
    for (const id of ids) expect(id).toMatch(/^[A-Za-z0-9_-]{22}$/);
  });
});

describe("records", () => {
  const make = (n: number, at = Date.now()) => ({ key: `k${n}`, checkout_id: `id${n}`, created_at: at });

  it("keeps at most eight, newest first", () => {
    for (let i = 0; i < 10; i++) putRecord(make(i));
    const records = readRecords();
    expect(records).toHaveLength(MAX_RECORDS);
    expect(records[0]?.key).toBe("k9");
    expect(findByKey("k1")).toBeUndefined();
    expect(JSON.parse(sessionStorage.getItem(STORAGE_KEY) as string)).toHaveLength(MAX_RECORDS);
  });

  it("drops records 23 hours after they were made", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    putRecord(make(1));
    vi.advanceTimersByTime(RECORD_TTL_MS - 1000);
    expect(findByKey("k1")).toBeDefined();
    vi.advanceTimersByTime(2000);
    expect(findByKey("k1")).toBeUndefined();
  });

  it("updates, finds by session and removes", () => {
    putRecord(make(1));
    updateRecord("id1", { checkout_session_id: "cs_1", mount_secret: "ckms_v1.x", merchant_id: "mer_1" });
    expect(findBySession("cs_1")).toMatchObject({ key: "k1", merchant_id: "mer_1" });
    updateRecord("id1", { merchant_id: undefined });
    expect("merchant_id" in (findBySession("cs_1") as object)).toBe(false);
    removeRecord("id1");
    expect(readRecords()).toEqual([]);
  });

  it("ignores malformed storage", () => {
    sessionStorage.setItem(STORAGE_KEY, "{nope");
    expect(readRecords()).toEqual([]);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify([{ key: 1 }, make(2)]));
    expect(readRecords().map((r) => r.key)).toEqual(["k2"]);
  });
});
