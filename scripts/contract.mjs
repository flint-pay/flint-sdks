import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";

export const digest = bytes => createHash("sha256").update(bytes).digest("hex");
export const read = path => JSON.parse(readFileSync(path));

export function candidate(required = true) {
  const pkg = read("node/package.json");
  assert.equal(pkg.name, "@flintpay/sdk");
  assert.match(pkg.version, /^[1-9]\d+\.(0|[1-9]\d*)\.(0|[1-9]\d*)(-beta\.[1-9]\d*)?$/);
  assert.ok(Number(pkg.version.split(".")[0]) >= 10);
  const release = existsSync("release.json") ? read("release.json") : null;
  assert.ok(release || !required, "A release requires release.json");
  const apiVersion = read("spec/openapi.json")["x-flint-api-version"];
  const hashes = {};
  for (const name of readdirSync("spec")) {
    const bytes = readFileSync("spec/" + name);
    const doc = JSON.parse(bytes);
    const date = doc["x-flint-api-version"];
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(name, date === apiVersion ? "openapi.json" : date + ".json");
    if (release) assert.ok(doc.components.schemas.ErrorObject.required.includes("outcome"), "Missing required outcome");
    hashes[date] = digest(bytes);
  }
  if (release) {
    assert.ok(!("fixture" in release), "Cannot release a fixture");
    for (const sha of [release.productionCommit, release.flintCommit]) assert.match(sha, /^(?!0{40})[a-f0-9]{40}$/);
    assert.equal(release.version, pkg.version);
    assert.equal(release.apiVersion, apiVersion);
    assert.deepEqual(release.openapiSha256, hashes);
  }
  return { version: pkg.version, apiVersion, ...release };
}

export async function production(release, request = fetch) {
  const get = (path, headers) => request("https://api.withflintpay.com" + path, {
    redirect: "error", headers: { "Cache-Control": "no-cache", ...headers }, signal: AbortSignal.timeout(60000),
  });
  let build;
  const checkHealth = async () => {
    const response = await get("/health");
    assert.equal(response.status, 200);
    const sha = (await response.json()).build.sha;
    assert.match(sha, /^[a-f0-9]{40}$/);
    build ??= sha;
    assert.equal(sha, build, "Production changed during the check. Retry after the rollout.");
  };
  for (let i = 0; i < 9; i++) await checkHealth();
  const current = await get("/v1/openapi.json");
  assert.equal(current.status, 200);
  const catalog = (await current.json())["x-flint-api-releases"];
  assert.equal(catalog.current_version, release.apiVersion);
  const dates = catalog.releases.filter(({ sunset_at }) => {
    if (!sunset_at) return true;
    assert.ok(Number.isFinite(Date.parse(sunset_at)));
    return Date.parse(sunset_at) > Date.now();
  }).map(r => r.version);
  assert.deepEqual(dates.sort(), Object.keys(release.openapiSha256).sort());
  for (const date of dates) {
    const doc = await get("/v1/openapi.json?version=" + date);
    assert.equal(doc.status, 200);
    assert.equal(digest(Buffer.from(await doc.arrayBuffer())), release.openapiSha256[date], "OpenAPI changed for " + date);
    const response = await get("/v1/orders", { "Flint-Version": date });
    assert.equal(response.status, 401);
    assert.equal(response.headers.get("Flint-Version"), date);
    const { error } = await response.json();
    assert.equal(error.code, "AUTHENTICATION_REQUIRED");
    assert.ok(["unknown", "not_applied"].includes(error.outcome), "Missing raw error.outcome for " + date);
  }
  await checkHealth();
}
