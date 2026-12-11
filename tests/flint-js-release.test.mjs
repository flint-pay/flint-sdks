import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { resolve } from "node:path";

const verifier = resolve(import.meta.dirname, "../scripts/verify-flint-js-release.py");

test("JS publication rejects duplicates, build metadata, and stable tag rollbacks", () => {
  const check = spawnSync("python3", ["-c", `
import runpy, sys
release = runpy.run_path(sys.argv[1])["publication_dist_tag"]
registry = {"versions": {"0.2.0": {}, "0.3.0-beta.2": {}}, "dist-tags": {"latest": "0.2.0"}}
assert release("js-v0.3.0-beta.3", registry) == "next"
assert release("js-v0.3.0", registry) == "latest"
for tag, reason in [
    ("js-v0.1.9", "newer than npm latest"),
    ("js-v0.2.0", "already published"),
    ("js-v0.3.0-beta.2", "already published"),
    ("js-v0.3.0+build", "Invalid canonical npm version"),
    ("js-v0.3.0-beta.03", "Invalid canonical npm version"),
]:
    try:
        release(tag, registry)
    except ValueError as error:
        assert reason in str(error), (tag, error)
    else:
        raise AssertionError(tag)
`, verifier], { encoding: "utf8" });
  assert.equal(check.status, 0, check.stderr);
});
