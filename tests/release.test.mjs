import assert from "node:assert/strict";
import test from "node:test";
import { digest, production } from "../scripts/contract.mjs";
import { npmState, npmStatus, phpState, phpStatus, tagState, waitFor } from "../scripts/registry.mjs";
import { advance, publish } from "../scripts/release.mjs";
import { releaseNotes } from "../scripts/release-notes.mjs";

const version = "10.0.0-beta.10";
const commit = "1".repeat(40);
const plan = { version, commit, npmHash: digest("approved") };
const archive = "https://registry.npmjs.org/@flintpay/sdk/-/sdk-" + version + ".tgz";
function registry(latest, next) {
  return {
    name: "@flintpay/sdk",
    "dist-tags": { latest, ...(next && { next }) },
    versions: Object.fromEntries([latest, next].filter(Boolean).map(v => [v, { version: v, dist: { tarball: archive } }])),
  };
}

test("beta labels, numeric version order and stable releases", () => {
  assert.equal(npmState(version, registry("0.0.0-bootstrap.0")).label, "latest");
  const created = registry("0.0.0-bootstrap.0");
  created.versions["0.0.0-stage"] = { version: "0.0.0-stage", stub: true };
  assert.equal(npmState(version, created).label, "latest");
  created.versions["0.0.0-other"] = {};
  assert.throws(() => npmState(version, created), /Unexpected registry version/);
  assert.equal(npmState(version, registry("10.0.0-beta.9")).label, "latest");
  assert.equal(npmState("10.1.0-beta.1", registry("10.0.0")).label, "next");
  assert.equal(npmState("10.1.0", registry("10.0.0", "10.1.0-beta.9")).label, "latest");
  assert.throws(() => npmState(version, registry("10.0.0")), /Newer npm/);
  assert.throws(() => npmState("10.1.0-beta.1", registry("10.0.0", "10.1.0-beta.2")), /Newer npm/);
  assert.throws(() => npmState(version, { ...registry(version), versions: {} }), /Missing npm/);
});

test("npm must serve exactly the approved bytes", async t => {
  let bytes = "approved";
  t.mock.method(globalThis, "fetch", async url => url === archive ? new Response(bytes, { status: bytes ? 200 : 404 }) : Response.json(registry(version)));
  assert.equal((await npmStatus(plan)).url, archive);
  bytes += "!";
  await assert.rejects(npmStatus(plan), /bytes differ/);
  bytes = "";
  await waitFor("npm", async () => (await npmStatus(plan)).url, 1, () => { bytes = "approved"; });
  bytes = "";
  await assert.rejects(npmStatus(plan), /Registry request failed/);
});

test("Packagist and both tag spellings cannot claim another commit", () => {
  const php = { version: "v" + version, source: { reference: commit }, dist: { reference: commit } };
  assert.ok(phpState(version, commit, [php]));
  assert.throws(() => phpState(version, commit, [{ ...php, dist: { reference: "other" } }]), /archive/);
  assert.throws(() => phpState(version, commit, [{ version: "v10.0.0" }]), /Newer Packagist/);
  const ref = "\trefs/tags/v" + version;
  assert.ok(tagState(version, commit, commit + ref));
  assert.ok(tagState(version, commit, "object" + ref + "\n" + commit + ref + "^{}"));
  assert.throws(() => tagState(version, commit, "other" + ref), /Different/);
  assert.throws(() => tagState(version, commit, commit + "\trefs/tags/" + version), /unprefixed/);
  assert.throws(() => tagState(version, commit, commit + "\trefs/tags/v10.0.0"), /Newer tag/);
  assert.equal(tagState(version, commit, "other\trefs/tags/js-v20.0.0"), false);
});

test("a later stable build can serve the approved document bytes and raw errors", async () => {
  const dates = ["2026-09-07", "2026-12-14"];
  const release = { productionCommit: "2".repeat(40), apiVersion: dates[1],
    openapiSha256: Object.fromEntries(dates.map(date => [date, digest(date)])) };
  let health, reads;
  const check = async failure => {
    health = 0;
    reads = [];
    await production(release, async (url, { headers }) => {
      if (url.endsWith("/health")) return Response.json({ build: { sha: ++health === 10 && failure === "rollout" ? "3".repeat(40) : commit } });
      if (url.endsWith("/orders")) {
        const date = headers["Flint-Version"];
        reads.push(date);
        const outcome = failure === "outcome" && date === dates[1] ? undefined : "unknown";
        return Response.json({ error: { code: "AUTHENTICATION_REQUIRED", outcome } }, { status: 401, headers });
      }
      if (url.includes("?version=")) return new Response(url.split("=")[1] + (failure === "bytes" ? "\n" : ""));
      return Response.json({ "x-flint-api-releases": { current_version: dates[1], releases: dates.map(version => ({ version })) } });
    });
  };
  await check();
  assert.equal(health, 10);
  assert.deepEqual(reads, dates);
  await assert.rejects(check("rollout"), /Production changed/);
  await assert.rejects(check("bytes"), /OpenAPI changed/);
  await assert.rejects(check("outcome"), /error.outcome/);
});

test("a retry skips completed writes and a rollback blocks the tag", async () => {
  const calls = [];
  const actions = Object.fromEntries(["production", "publish", "waitNpm", "tag", "waitPhp", "release"]
    .map(name => [name, () => calls.push(name)]));
  await advance("npm", plan, {}, actions);
  await advance("tag", plan, { url: archive }, actions);
  const published = { url: archive, tagged: true };
  await advance("release", plan, published, actions);
  assert.deepEqual(calls.splice(0), ["production", "publish", "waitNpm", "production", "tag", "waitPhp", "release"]);
  await advance("npm", plan, published, actions);
  await advance("tag", plan, published, actions);
  await advance("release", plan, { ...published, php: true }, actions);
  assert.deepEqual(calls.splice(0), ["waitNpm", "release"]);
  await assert.rejects(advance("tag", plan, {}, actions), /npm has not served/);
  actions.production = () => { throw new Error("rollback"); };
  await assert.rejects(advance("tag", plan, { url: archive }, actions), /rollback/);
  await assert.rejects(advance("npm", plan, {}, actions), /rollback/);
  assert.deepEqual(calls, []);
});

test("the first GitHub release omits the historical changelog link", () => {
  const link = "[Earlier releases](https://github.com/flint-pay/flint-sdks/blob/v9.0.0-beta.2/CHANGELOG.md)";
  assert.equal(releaseNotes("## " + version + "\n\n- New SDKs\n\n" + link + "\n", version), "- New SDKs\n");
});

test("registry waits retry failed requests and stop on conflicting contents", async t => {
  let calls = 0;
  t.mock.method(globalThis, "fetch", async () => {
    if (++calls === 1) throw new TypeError("connection lost");
    if (calls === 2) return new Response(null, { status: 503 });
    const reference = calls === 3 ? commit : "other";
    return Response.json({ packages: { "flintpay/flint": [{ version, source: { reference }, dist: { reference } }] } });
  });
  await waitFor("Packagist", () => phpStatus(plan), 1, () => {});
  assert.equal(calls, 3);
  await assert.rejects(waitFor("Packagist", () => phpStatus(plan), 1, assert.fail), /Different Packagist/);
});

test("a duplicate publish still requires matching bytes and other errors stop", async () => {
  const fail = message => () => { throw Object.assign(new Error("npm failed"), { stderr: message }); };
  const actions = {
    production: () => {},
    publish: () => publish("latest", fail("E403 You cannot publish over the previously published versions")),
    waitNpm: () => { throw new Error("Published npm bytes differ"); },
  };
  await assert.rejects(advance("npm", plan, {}, actions), /bytes differ/);
  assert.throws(() => publish("latest", fail("E403 permission denied")), /npm failed/);
});
