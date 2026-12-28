import { defaultSpec } from "../../generator/inputs.mjs";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { read, resolve } from "../../generator/openapi.ts";
import { typeOf } from "../../generator/node.ts";

const spec = JSON.parse(readFileSync(defaultSpec));
const contract = read(spec);
const dist = fileURLToPath(new URL("../dist/index.js", import.meta.url));
const declarations = readFileSync(new URL("../dist/generated.d.ts", import.meta.url), "utf8");
const names = [...declarations.matchAll(/^export (?:type|interface) (\w+)/gm)].map(([, name]) => name);
const lines = [`import type { Flint, ${names.join(", ")} } from ${JSON.stringify(dist)};`];
const locations = [""];
const counts = { request: 0, response: 0, webhook: 0, returned: 0 };
const examples = media => [
  ...(media?.example === undefined ? [] : [["example", media.example]]),
  ...Object.entries(media?.examples ?? {}).map(([name, item]) => [name, resolve(spec, item).value]),
];
const add = (kind, location, type, value) => {
  counts[kind]++;
  locations.push(`${kind} ${location}`);
  lines.push(`({} as (value: ${type}) => void)(${JSON.stringify(value)});`);
};

for (const op of contract.operations) {
  const method = `Flint[${JSON.stringify(op.resource)}][${JSON.stringify(op.name)}]`;
  const result = `Awaited<ReturnType<${method}>>`;
  for (const [name, value] of examples(op.body?.content)) {
    add("request", `${op.id} ${name}`, `NonNullable<Parameters<${method}>[${op.ids.length}]>`, value);
  }
  for (const [status, entry] of Object.entries(spec.paths[op.path][op.method.toLowerCase()].responses)) {
    for (const [media, content] of Object.entries(resolve(spec, entry).content ?? {})) {
      for (const [name, value] of examples(content)) {
        const location = `${op.id} ${status} ${name}`;
        add("response", location, typeOf(content.schema).replaceAll("\n", " "), value);
        if (!status.startsWith("2") || media !== "application/json") continue;
        if (op.result === "data") add("returned", location, result, value?.data);
        if (op.result === "page") {
          const { data, next_page_token } = value;
          add("returned", location, result, { data, next_page_token });
        }
        if (op.result === "json") add("returned", location, result, value);
      }
    }
  }
}
for (const [event, item] of Object.entries(spec.webhooks)) {
  for (const [name, value] of examples(resolve(spec, item.post.requestBody).content["application/json"])) {
    add("webhook", `${event} ${name}`, `WebhookEvent<${JSON.stringify(event)}>`, value);
  }
}

console.log("OpenAPI examples", counts);
const directory = mkdtempSync(fileURLToPath(new URL("../.sdk-build-examples-", import.meta.url)));
try {
  const readme = join(directory, "readme.mts");
  const snippets = [...readFileSync(new URL("../README.md", import.meta.url), "utf8").matchAll(/```ts\n([\s\S]*?)```/g)];
  if (!snippets.length) throw new Error("No README examples found");
  writeFileSync(readme, [`
import type { InstallAttempt } from "@flintpay/sdk/partner";
declare const cart: { id: string }, studioId: string, configuredEndpointId: string, signupCode: string, signupVerifier: string;
declare const session: { flint?: Record<string, { studioId: string; attempt: InstallAttempt } | undefined> };
declare function recordOnce(eventId: string, orderId: string): Promise<void>;
declare function requireAccess(studio: string): Promise<void>;
declare function confirmAccountName(studio: string, merchant: string): Promise<void>;
declare function saveInstall(studio: string, install: Install): Promise<void>;
declare function loadInstall(studio: string): Promise<Install>;
declare function compareInstall(id: string): Promise<void>;
`, ...snippets.map(([, code]) => code)].join("\n"));
  console.log("README examples", snippets.length);
  const input = join(directory, "examples.mts");
  writeFileSync(input, lines.join("\n"));
  const tsc = fileURLToPath(new URL("../node_modules/typescript/lib/tsc.js", import.meta.url));
  const { stdout, stderr, status, error } = spawnSync(process.execPath, [
    tsc, "--strict", "--exactOptionalPropertyTypes", "--noEmit", "--module", "NodeNext", "--target", "ES2023",
    "--lib", "ES2023,DOM,DOM.Iterable", "--pretty", "false", input, readme,
    fileURLToPath(new URL("./consumer.mts", import.meta.url)),
  ], { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
  if (error) throw error;
  // Each line of the generated file checks one example, so name the example with its error.
  for (const line of stdout.trim().split("\n").filter(Boolean)) {
    const match = /examples\.mts\((\d+),/.exec(line);
    console.error(match ? `${locations[Number(match[1]) - 1]}: ${line}` : line);
  }
  if (stderr) console.error(stderr);
  if (stderr || status !== 0) process.exitCode = 1;
} finally {
  rmSync(directory, { recursive: true, force: true });
}
