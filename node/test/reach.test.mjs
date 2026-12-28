import { defaultSpec } from "../../generator/inputs.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import Flint, { API_VERSION } from "../dist/index.js";
import { operations } from "../dist/generated.js";

const spec = JSON.parse(await readFile(defaultSpec));
const expectedRoutes = new Map(Object.entries(spec.paths).flatMap(([path, item]) =>
  Object.entries(item).map(([verb, op]) => [`${verb.toUpperCase()} ${path}`, op])));

function deref(value) {
  return value?.$ref ? deref(value.$ref.slice(2).split("/").reduce((node, part) => node[part], spec)) : value;
}

function scalar(schema) {
  switch (schema.type) {
    case "boolean": return true;
    case "integer": return 123;
    case "number": return 1.25;
    default: return "a/+ &b";
  }
}

test("every OpenAPI operation uses its declared method, path, query, media, credential, date, and key", async () => {
  const pending = new Map(expectedRoutes);
  const baseUrl = "https://flint.invalid/prefix";
  let captured;
  let reply;
  const flint = new Flint({
    baseUrl, apiKey: "route-test-key", maxRetries: 0,
    fetch: async (url, init) => {
      assert.equal(captured, undefined, "Only one request per operation");
      captured = { url: new URL(url), init };
      return reply;
    },
  });
  for (const [resource, members] of Object.entries(operations)) {
    for (const [name, op] of Object.entries(members)) {
      const route = `${op.method} ${op.path}`;
      const entry = pending.get(route);
      assert.ok(entry, `Duplicate or undeclared operation ${resource}.${name} for ${route}`);
      pending.delete(route);
      captured = undefined;
      const params = {};
      const query = new URLSearchParams();
      const ids = [...op.path.matchAll(/\{\w+\}/g)].map((_, n) => `route/${n}? a+%`);
      let idIndex = 0;
      const encodedPath = op.path.replace(/\{\w+\}/g, () => encodeURIComponent(ids[idIndex++]));
      const parameters = (entry.parameters ?? []).map(deref);
      for (const param of parameters.filter(p => p.in === "query")) {
        const schema = deref(param.schema);
        if (schema.type === "array") {
          const part = scalar(deref(schema.items));
          params[param.name] = [part, part];
          if (param.explode === false) query.append(param.name, `${part},${part}`);
          else for (const value of params[param.name]) query.append(param.name, String(value));
        } else {
          params[param.name] = scalar(schema);
          query.append(param.name, String(params[param.name]));
        }
      }
      const search = query.size ? `?${query}` : "";
      const body = deref(entry.requestBody)?.content;
      if (body) params.sdk_fixture = "value +/é";
      const key = parameters.find(p => p.in === "header" && p.name === "Idempotency-Key");
      const options = key?.required ? { idempotencyKey: "reach-fixture" } : {};
      const [status, success] = Object.entries(entry.responses).find(([code]) => /^[23]/.test(code));
      const media = Object.keys(deref(success).content ?? {})[0];
      const fn = flint[resource][name];
      if (entry.operationId === "authorizePartnerInstall") {
        const url = fn(params);
        assert.equal(url, baseUrl + encodedPath + search);
        assert.equal(captured, undefined);
        continue;
      }
      reply = status === "307" ? new Response(null, { status: 307 })
        : media === "application/json" ? Response.json({ data: {} }, { status: Number(status) })
        : new Response(media ? "" : null, { status: Number(status), headers: media ? { "content-type": media } : {} });
      if (media === "text/event-stream") {
        for await (const event of fn(...ids, params, options)) assert.fail(`Unexpected event ${event}`);
      } else if (status === "307") {
        await assert.rejects(fn(...ids, params, options), { code: "invalid_redirect" });
      } else {
        await fn(...ids, params, options);
      }
      const { url, init } = captured;
      assert.equal(url.href, baseUrl + encodedPath + search, route);
      assert.equal(init.method, op.method, route);
      assert.equal(init.headers.get("Flint-Version"), API_VERSION, route);
      const secured = entry.security.some(requirement => Object.keys(requirement).length > 0);
      assert.equal(init.headers.get("Authorization"), secured ? "Bearer route-test-key" : null, route);
      const sentKey = init.headers.get("Idempotency-Key");
      if (key?.required) assert.equal(sentKey, options.idempotencyKey, route);
      else if (key) assert.match(sentKey, /^[a-f0-9-]{36}$/, route);
      else assert.equal(sentKey, null, route);
      const contentType = init.headers.get("Content-Type");
      if (body?.["application/json"]) {
        assert.equal(contentType, "application/json", route);
        assert.deepEqual(JSON.parse(init.body), { sdk_fixture: params.sdk_fixture }, route);
      } else if (body?.["application/x-www-form-urlencoded"]) {
        assert.equal(contentType, "application/x-www-form-urlencoded", route);
        assert.equal(init.body, "sdk_fixture=value+%2B%2F%C3%A9", route);
      } else {
        assert.equal(contentType, null, route);
        assert.equal(init.body, undefined, route);
      }
    }
  }
  assert.deepEqual([...pending.keys()], []);
  console.log(`${expectedRoutes.size} routes exercised at ${API_VERSION}`);
});

test("the shared reader retains outer sandbox fields and groups mutually recursive rule types", async () => {
  const { read } = await import("../../generator/openapi.ts");
  const { schemas, requestGroups, responseGroups } = read(spec);
  const sandbox = schemas.CreateSandboxRequest;
  assert.ok(sandbox.oneOf.length);
  assert.ok(sandbox.required.includes("name"));
  assert.ok(sandbox.properties.initial_onboarding);
  assert.ok(requestGroups.flat().includes("CreateSandboxRequest"));
  for (const [groups, suffix] of [[requestGroups, "Input"], [responseGroups, ""]]) {
    assert.equal(new Set(groups.flat()).size, groups.flat().length);
    for (const family of ["RiskPredicateNode", "DeliveryEligibilityExpression", "DeliveryZoneConfiguration"]) {
      const name = family + suffix;
      const group = groups.find(names => names.includes(name));
      const variants = schemas[name].oneOf.map(branch => branch.$ref.split("/").at(-1));
      const recursive = variants.filter(variant =>
        Object.values(schemas[variant].properties).some(field => (field.items ?? field).$ref === `#/components/schemas/${name}`));
      assert.ok(recursive.length >= 3);
      assert.deepEqual(new Set(group), new Set([name, ...recursive]));
    }
  }
});

test("wire changes that the reader cannot encode fail at the operation", async () => {
  const { read } = await import("../../generator/openapi.ts");
  const cases = [
    ["/v1/orders", "get", op => { op.parameters.find(param => param.in === "query").style = "deepObject"; }, /parameters\.query/],
    ["/v1/orders", "post", op => { op.security = [{ apiKeyAuth: [] }]; }, /security\.apiKeyAuth/],
    ["/v1/orders", "post", op => { op.parameters.find(param => param.name === "Idempotency-Key").schema.type = "integer"; }, /Idempotency-Key/],
    ["/v1/orders", "post", op => {
      op.requestBody.content["application/json"].schema = { type: "array", items: { type: "object" } };
    }, /requestBody\.content.*schema/],
    ["/v1/oauth/token", "post", op => {
      op.requestBody.content["application/x-www-form-urlencoded"].encoding = { scope: { allowReserved: true } };
    }, /requestBody\.content.*encoding/],
    ["/v1/oauth/token", "post", op => {
      op.requestBody.content["application/x-www-form-urlencoded"].schema = {
        type: "object", properties: { nested: { type: "object" } },
      };
    }, /schema\.properties\.nested/],
    ["/v1/orders", "get", op => { op.responses["200"].content = { "application/xml": {} }; }, /responses\.200\.content/],
  ];
  for (const [path, verb, edit, location] of cases) {
    const op = structuredClone(spec.paths[path][verb]);
    edit(op);
    assert.throws(() => read({ ...spec, paths: { [path]: { [verb]: op } } }), error => {
      assert.ok(error.message.startsWith(`${op.operationId} ${path} at `), error.message);
      assert.match(error.message, location);
      return true;
    });
  }
});
