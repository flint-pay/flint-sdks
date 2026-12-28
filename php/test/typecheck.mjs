import { defaultSpec } from "../../generator/inputs.mjs";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { read, resolve } from "../../generator/openapi.ts";

function literal(value) {
  if (Array.isArray(value)) return `[${value.map(literal).join(", ")}]`;
  if (value && typeof value === "object") {
    return `[${Object.entries(value).map(([key, item]) => `${literal(key)} => ${literal(item)}`).join(", ")}]`;
  }
  if (typeof value === "string") return `'${value.replaceAll("\\", "\\\\").replaceAll("'", "\\'")}'`;
  return JSON.stringify(value);
}

const spec = JSON.parse(readFileSync(defaultSpec));
const calls = [];
for (const op of read(spec).operations) {
  const media = op.body?.content;
  if (!media) continue;
  const examples = Object.values(media.examples ?? {}).map(item => resolve(spec, item).value);
  if ("example" in media) examples.push(media.example);
  for (const body of examples) {
    const args = [...op.ids.map(() => "'fixture'"), literal(body)];
    if (op.key === "required") args.push("'fixture'");
    calls.push(`    $client->${op.resource}->${op.name}(${args.join(", ")});`);
  }
}
const directory = mkdtempSync(".phpstan-examples-");
process.on("exit", () => rmSync(directory, { recursive: true, force: true }));
const sample = join(directory, "examples.php");
writeFileSync(sample, ["<?php", "function examples(Flint\\Client $client): void {", ...calls, "}"].join("\n"));
const readme = join(directory, "readme.php");
const snippets = [...readFileSync("README.md", "utf8").matchAll(/```php\n([\s\S]*?)```/g)];
writeFileSync(readme, [`<?php
/** @param array<string, mixed> $params */
function saveRequest(string $id, string $key, array $params): void {}
function markForReconciliation(string $orderId, ?string $key): void {}
function recordOnce(string $eventId, string $orderId): void {}
function requireAccess(string $studioId): void {}
function confirmAccountName(string $studioId, string $merchantId): void {}
/** @param array<string, string> $install */
function saveInstall(string $studioId, array $install): void {}
function compareInstall(string $id): void {}
$clientId = $privateKey = $identityId = $ownerIdentityId = $signupCode = $signupVerifier = $studioId = 'fixture';
$cache = new stdClass();
$session = ['flint' => []];
$cartId = $paymentId = $confirmationToken = $refundId = 'fixture';
$merchantId = $sandboxId = $configuredEndpointId = 'fixture';
`, ...snippets.map(([, code]) => code)].join("\n"));

execFileSync("composer", ["install", "--no-plugins", "--no-scripts", "--no-interaction", "--no-progress"], { stdio: "inherit" });
const run = spawnSync("php", ["vendor/bin/phpstan", "analyse", "test/consumer.php", "test/invalid.php", sample, readme,
  "-c", "test/phpstan.neon", "--memory-limit=512M", "--error-format=json", "--no-progress"], {
  encoding: "utf8", maxBuffer: 16 * 1024 * 1024,
});
if (run.error) throw run.error;
if (run.stderr && !run.stdout) console.error(run.stderr);
const report = JSON.parse(run.stdout);
assert.deepEqual(report.errors, []);
const expected = new Map();
for (const [index, line] of readFileSync("test/invalid.php", "utf8").split("\n").entries()) {
  const match = /\/\/ expect (\S+)(?: (.*))?/.exec(line);
  if (match) expected.set(index + 1, match.slice(1));
}
const count = expected.size;
for (const [file, result] of Object.entries(report.files)) {
  for (const { line, identifier, message } of result.messages) {
    const want = file.endsWith("/invalid.php") && expected.get(line);
    if (want && want[0] === identifier && message.includes(want[1] ?? "")) expected.delete(line);
    else {
      console.error(`${file}:${line} ${identifier} ${message.slice(0, 400)}`);
      process.exitCode = 1;
    }
  }
}
assert.deepEqual([...expected], [], "PHPStan missed an expected error");
assert.equal(run.status, 1, "PHPStan must reject the negative examples");
if (!process.exitCode) console.log(`PHPStan max accepted the sample, ${snippets.length} README examples and ${calls.length} OpenAPI examples and rejected ${count} consumer mistakes.`);
