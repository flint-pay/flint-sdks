import { defaultSpec } from "../../generator/inputs.mjs";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { read, resolve } from "../../generator/openapi.ts";
import { buildPhp } from "../../generator/php.ts";
import { php } from "./php.mjs";

const spec = JSON.parse(readFileSync(defaultSpec));
const api = read(spec);
const examples = media => [
  ...("example" in (media ?? {}) ? [media.example] : []),
  ...Object.values(media?.examples ?? {}).map(item => resolve(spec, item).value),
];

function* emptyContainers(value) {
  if (!value || typeof value !== "object") return;
  yield Array.isArray(value) ? [] : {};
  for (const [key, child] of Object.entries(value)) {
    for (const replacement of emptyContainers(child)) {
      const copy = Array.isArray(value) ? [...value] : { ...value };
      copy[key] = replacement;
      yield copy;
    }
  }
}

test("all operations, request containers and response examples", async () => {
  const routes = api.operations.map(op => {
    const entry = spec.paths[op.path][op.method.toLowerCase()];
    const ids = op.ids.map((_, i) => `part/${i} ?+%`);
    const params = {};
    const search = new URLSearchParams();
    const parameters = (entry.parameters ?? []).map(item => resolve(spec, item));
    for (const p of parameters.filter(p => p.in === "query")) {
      const schema = resolve(spec, p.schema);
      const sample = { integer: 42, number: 1.5, boolean: false }[schema.type] ?? "a? *+";
      if (schema.type === "array") {
        params[p.name] = [sample, sample];
        if (p.explode === false) search.append(p.name, params[p.name].join(","));
        else for (const item of params[p.name]) search.append(p.name, item);
      } else {
        params[p.name] = sample;
        search.append(p.name, sample);
      }
    }
    const header = parameters.find(p => p.name === "Idempotency-Key");
    const bodies = examples(op.body?.content);
    const requests = op.body?.media === "json"
      ? bodies.flatMap(body => [body, ...emptyContainers(body)].filter(v => Object.keys(v).length || op.body.required || !op.query.length)) : [];
    const successes = Object.entries(entry.responses).filter(([status]) => status.startsWith("2"))
      .flatMap(([, value]) => examples(resolve(spec, value).content?.["application/json"]));
    let index = 0;
    const path = op.path.replace(/\{\w+\}/g, () => encodeURIComponent(ids[index++]));
    return { name: op.id, service: op.resource, action: op.name, method: op.method, ids, params,
      url: "https://flint.invalid/prefix" + path + (search.size ? "?" + search : ""),
      key: header ? header.required ? "required" : "optional" : "none",
      bearer: entry.security.some(s => Object.keys(s).length > 0), body: op.body?.media,
      kind: op.result, requests, successes };
  });
  const result = await php("reach", routes);
  assert.equal(result.operations, Object.values(spec.paths).flatMap(item => Object.keys(item)).length);
  console.log(result);
});

test("dated package alongside the default client", async t => {
  const dir = mkdtempSync(join(tmpdir(), "flint-php-date-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  buildPhp(api, dir, true);
  const name = "Flint\\V" + api.version.replaceAll("-", "");
  assert.deepEqual(JSON.parse(readFileSync(join(dir, "composer.json"))).autoload["psr-4"][name + "\\"], ["src/", "generated/"]);
  assert.equal(await php("dated", { dir, name }), api.version);
});
