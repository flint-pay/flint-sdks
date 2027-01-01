import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { digest } from "./contract.mjs";

const npmUrl = "https://registry.npmjs.org/@flintpay%2fsdk";
const phpUrl = "https://repo.packagist.org/p2/flintpay/flint.json";

class RegistryRequestError extends Error {}

async function get(url, archive = false) {
  try {
    return await request(url, archive);
  } catch (cause) {
    throw new RegistryRequestError("Registry request failed: " + url, { cause });
  }
}

async function request(url, archive) {
  const response = await fetch(url, {
    redirect: "error", headers: { "Cache-Control": "no-cache" }, signal: AbortSignal.timeout(60_000),
  });
  if (response.status === 404 && url === npmUrl && (await response.json()).error === "Not found") return null;
  assert.equal(response.status, 200, "Registry request failed: " + url);
  return archive ? Buffer.from(await response.arrayBuffer()) : await response.json();
}

// Compare stable versions and numbered betas numerically.
function order(value) {
  // npm adds the 0.0.0-stage stub to new packages and keeps it listed.
  if (["0.0.0-bootstrap.0", "0.0.0-stage"].includes(value)) return [0, 0, 0, 0];
  const match = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-beta\.([1-9]\d*))?$/.exec(value);
  assert.ok(match, "Unexpected registry version: " + value);
  const numbers = match.slice(1, 4).map(Number);
  assert.ok(numbers.every(Number.isSafeInteger));
  if (match[4]) assert.ok(Number.isSafeInteger(Number(match[4])));
  return [...numbers, match[4] ? Number(match[4]) : Infinity];
}

function requireOlder(version, prior, source) {
  const target = order(version), other = order(prior);
  const index = target.findIndex((part, i) => part !== other[i]);
  assert.ok(index !== -1 && target[index] > other[index], "Newer " + source + " version: " + prior);
}

export function npmState(version, metadata) {
  if (!metadata) return { label: "latest" };
  assert.equal(metadata.name, "@flintpay/sdk");
  const tags = metadata["dist-tags"];
  assert.ok(tags.latest && Object.hasOwn(metadata.versions, tags.latest), "Missing npm latest");
  if ("next" in tags) assert.ok(tags.next && Object.hasOwn(metadata.versions, tags.next), "Missing npm next");
  for (const prior of Object.keys(metadata.versions)) {
    if (prior === version) continue;
    requireOlder(version, prior, "npm");
  }
  const stable = Object.keys(metadata.versions).some(v => !v.includes("-"));
  const label = stable && version.includes("-") ? "next" : "latest";
  const published = metadata.versions[version];
  if (!Object.hasOwn(metadata.versions, version)) return { label };
  assert.equal(published.version, version);
  assert.equal(tags[label], version, "Published version has a different npm label");
  const url = "https://registry.npmjs.org/@flintpay/sdk/-/sdk-" + version + ".tgz";
  assert.equal(published.dist.tarball, url);
  return { label, url };
}

export function phpState(version, commit, entries) {
  assert.ok(Array.isArray(entries) && entries.length, "Empty Packagist response");
  let found = false;
  for (const pkg of entries) {
    const prior = pkg.version.replace(/^v/, "");
    if (prior !== version) {
      requireOlder(version, prior, "Packagist");
      continue;
    }
    assert.equal(pkg.source.reference, commit, "Different Packagist commit");
    assert.equal(pkg.dist.reference, commit, "Different Packagist archive");
    found = true;
  }
  return found;
}

export function tagState(version, commit, refs) {
  const tags = new Map(refs.trim().split("\n").filter(Boolean).map(line => line.split("\t").reverse()));
  const name = "refs/tags/v" + version;
  assert.ok(!tags.has("refs/tags/" + version), "An unprefixed release tag already exists");
  for (const ref of tags.keys()) {
    const prior = ref.replace(/^refs\/tags\/v?/, "");
    if (/^\d/.test(prior) && !prior.endsWith("^{}") && prior !== version) requireOlder(version, prior, "tag");
  }
  if (!tags.has(name)) return false;
  assert.equal(tags.get(name + "^{}") ?? tags.get(name), commit, "Different release tag commit");
  return true;
}

export async function npmStatus({ version, npmHash }) {
  const state = npmState(version, await get(npmUrl));
  if (state.url) {
    assert.equal(digest(await get(state.url, true)), npmHash, "Published npm bytes differ");
  }
  return state;
}

export async function phpStatus({ version, commit }) {
  const data = await get(phpUrl);
  return phpState(version, commit, data.packages["flintpay/flint"]);
}

export async function inspect(plan) {
  const [npm, php] = await Promise.all([npmStatus(plan), phpStatus(plan)]);
  const refs = execFileSync("git", ["ls-remote", "--tags", "origin"], { encoding: "utf8" });
  const tagged = tagState(plan.version, plan.commit, refs);
  assert.ok(!php || tagged, "Packagist has a release without the approved tag");
  assert.ok(!tagged || npm.url, "Tag exists before npm publication");
  return { ...npm, tagged, php };
}

export async function waitFor(label, ready, minutes, pause = delay) {
  const end = Date.now() + minutes * 60_000;
  do {
    try {
      if (await ready()) return;
    } catch (error) {
      if (!(error instanceof RegistryRequestError)) throw error;
      console.warn(error.message);
    }
    await pause(Math.min(30_000, Math.max(0, end - Date.now())));
  } while (Date.now() < end);
  throw new Error(label + " timed out. Check the registry and rerun this job.");
}
