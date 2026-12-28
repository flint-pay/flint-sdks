import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import Flint, { API_VERSION, FlintError, SDK_VERSION } from "@flintpay/sdk";
import { listen } from "../../scenarios/fault-server.mjs";

const scenarios = JSON.parse(await readFile(new URL("../../scenarios/http.json", import.meta.url)));
const bar = new TextEncoder();

export function response(step) {
  if (!step) throw new Error("Unexpected fixture request");
  if (step.action === "disconnect") throw new Error("Fixture connection was lost");
  if (step.action === "hang") return new Promise(() => {});
  const headers = new Headers(step.headers);
  for (const [name, value] of headers) {
    if (value === "$httpDateIn5Seconds") headers.set(name, new Date(Date.now() + 5000).toUTCString());
  }
  if (step.action === "cut_body") {
    return new Response(new ReadableStream({
      start(controller) { controller.error(new Error("Fixture response ended early")); },
    }), { status: step.status, headers });
  }
  if (step.chunks) {
    const body = new ReadableStream({
      start(controller) {
        for (const chunk of step.chunks) controller.enqueue(bar.encode(chunk));
        controller.close();
      },
    });
    return new Response(body, { status: step.status, headers });
  }
  if ("json" in step) return Response.json(step.json, { status: step.status, headers });
  return new Response(step.text ?? null, { status: step.status, headers });
}

for (const scenario of scenarios) {
  test(scenario.name, { concurrency: true }, async t => {
    const { call, server, requests, expect } = scenario;
    const controller = new AbortController();
    let cancelTimer;
    if (call.cancel?.before) controller.abort();
    const captures = [];
    const baseUrl = scenario.transport === "loopback" ? await listen(t, async (req, res) => {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      captures.push({
        method: req.method, path: req.url, origin: baseUrl, headers: new Headers(req.headers),
        body: chunks.length ? Buffer.concat(chunks).toString() : undefined, at: performance.now(),
      });
      const step = server[captures.length - 1];
      if (!step || step.action === "disconnect") return req.socket.destroy();
      res.writeHead(step.status, { "Content-Type": "application/json", ...step.headers }).end(JSON.stringify(step.json));
    }) : "http://flint.invalid";
    let credentialLoads = 0;
    const apiKey = call.credential ? () => {
      credentialLoads++;
      if (call.credential === "hang") return new Promise(() => {});
      return `test-fixture-${credentialLoads}`;
    } : "test-fixture";
    const client = new Flint({
      apiKey,
      baseUrl,
      fetch: scenario.transport === "loopback" ? globalThis.fetch : async (url, options) => {
        const requestUrl = new URL(url);
        const headers = new Headers(options.headers);
        captures.push({
          method: options.method, path: requestUrl.pathname + requestUrl.search, origin: requestUrl.origin,
          headers, body: options.body, at: performance.now(),
        });
        if (call.cancel?.afterRequest === captures.length) {
          cancelTimer = setTimeout(() => controller.abort(), call.cancel.ms);
        }
        return response(server[captures.length - 1]);
      },
    }).with(call.defaults ?? {});
    const options = { ...call.options, signal: controller.signal };
    const items = [];
    let value;
    let metadata;
    let failure;
    try {
      const [group, method] = call.method.split(".");
      const result = call.raw ? client.request(...call.raw, call.params, options)
        : method === "authorizeUrl" ? client[group][method](call.params)
        : client[group][method](...(call.ids ?? []), call.params, options);
      if (call.consume === "items") {
        for await (const item of result) {
          items.push(item);
          if (call.consumerMs) await new Promise(resolve => setTimeout(resolve, call.consumerMs));
        }
        value = items;
      } else if (call.consume === "metadata") {
        ({ data: value, response: metadata } = await result.withResponse());
      } else {
        value = await result;
        if (call.consume === "blob") {
          assert.ok(value instanceof Blob);
          value = await value.text();
        }
      }
    } catch (error) {
      failure = error;
    } finally {
      clearTimeout(cancelTimer);
    }
    const substitutions = {
      $date: API_VERSION, $generated: undefined,
      $agent: `flint-node/${SDK_VERSION}`, $customAgent: `store/1 flint-node/${SDK_VERSION}`,
    };
    assert.equal(captures.length, requests.length, failure?.stack);
    if (call.credential) assert.equal(credentialLoads, 1);
    for (const [i, expected] of requests.entries()) {
      const actual = captures[i];
      assert.equal(actual.method, expected.method);
      assert.equal(actual.path, expected.path);
      assert.equal(actual.origin, expected.origin ?? baseUrl);
      for (const [name, expectedValue] of Object.entries(expected.headers)) {
        const actualValue = actual.headers.get(name);
        if (expectedValue === "$generated" && !substitutions.$generated) {
          assert.match(actualValue, /^[0-9a-f-]{36}$/);
          substitutions.$generated = actualValue;
        }
        assert.equal(actualValue, substitutions[expectedValue] ?? expectedValue, name);
      }
      if ("json" in expected) {
        assert.deepEqual(JSON.parse(actual.body), expected.json);
        assert.equal(actual.headers.get("content-type"), "application/json");
      } else if ("text" in expected) {
        assert.equal(actual.body, expected.text);
        assert.equal(actual.headers.get("content-type"), "application/x-www-form-urlencoded");
      } else {
        assert.equal(actual.body, undefined);
      }
    }
    if (expect.minWaitMs !== undefined) assert.ok(captures[1].at - captures[0].at >= expect.minWaitMs);
    if (expect.items) assert.deepEqual(items, expect.items);
    if (expect.error) {
      assert.ok(failure instanceof FlintError, failure?.stack);
      for (const [field, expected] of Object.entries(expect.error)) {
        if (field === "headers" && expected !== null) {
          assert.ok(failure.headers instanceof Headers);
          for (const [name, value] of Object.entries(expected)) assert.equal(failure.headers.get(name), value, name);
          continue;
        }
        assert.equal(failure[field], substitutions[expected] ?? expected, field);
      }
    } else {
      assert.ifError(failure);
      const expected = typeof expect.value === "string" ? expect.value.replace("$baseUrl", baseUrl) : expect.value;
      assert.deepEqual(value, expect.undefined ? undefined : expected);
      if (expect.response) {
        for (const [field, expected] of Object.entries(expect.response)) {
          assert.deepEqual(metadata[field], substitutions[expected] ?? expected, field);
        }
        assert.ok(metadata.headers instanceof Headers);
      }
    }
  });
}
