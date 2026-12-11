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
assert release("js-v9007199254740991.0.0", registry) == "latest"
assert release("js-v0.3.0-" + "x" * 250, registry) == "next"
for tag, reason in [
    ("js-v0.1.9", "newer than npm latest"),
    ("js-v0.2.0", "already published"),
    ("js-v0.3.0-beta.2", "already published"),
    ("js-v0.3.0+build", "Invalid canonical npm version"),
    ("js-v0.3.0-beta.03", "Invalid canonical npm version"),
    ("js-v9007199254740992.0.0", "Invalid canonical npm version"),
    ("js-v0.9007199254740992.0", "Invalid canonical npm version"),
    ("js-v0.3.9007199254740992", "Invalid canonical npm version"),
    ("js-v0.3.0-" + "x" * 251, "Invalid canonical npm version"),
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

test("registry errors and incomplete responses block JS publication", () => {
  const check = spawnSync("python3", ["-c", `
import io, json, runpy, sys
from urllib.error import HTTPError
check = runpy.run_path(sys.argv[1])["check_registry"]
def not_found(*args, **kwargs):
    raise HTTPError("https://example.invalid", 404, "Not found", {}, None)
check.__globals__["urlopen"] = not_found
try:
    check("js-v0.3.0")
except HTTPError as error:
    assert error.code == 404
else:
    raise AssertionError("404 allowed publication")
for malformed in [
    {},
    {"name": "@flintpay/js", "versions": {}, "dist-tags": {}},
    {"name": "@flintpay/js", "versions": {"0.2.0": {}}, "dist-tags": {"latest": None}},
]:
    def fetch(*args, **kwargs):
        response = io.BytesIO(json.dumps(malformed).encode())
        response.status = 200
        return response
    check.__globals__["urlopen"] = fetch
    try:
        check("js-v0.3.0")
    except ValueError as error:
        assert "Incomplete npm registry metadata" in str(error)
    else:
        raise AssertionError("Invalid registry metadata allowed publication")
`, verifier], { encoding: "utf8" });
  assert.equal(check.status, 0, check.stderr);
});
