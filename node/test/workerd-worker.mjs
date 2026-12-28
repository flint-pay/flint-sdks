import Flint, { API_VERSION, SDK_VERSION } from "@flintpay/sdk";
import { checkMissingKey } from "./credential-cases.mjs";
import { checkKeyCases } from "./key-cases.mjs";

function check(condition, message) {
  if (!condition) throw new Error(message);
}

export const api = {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/.well-known/jwks.json") {
      check(request.headers.get("user-agent") === `flint-node/${SDK_VERSION}`, "Wrong JWKS user agent");
      check(!request.headers.has("authorization"), "Credential sent to JWKS");
      return Response.json({ keys: [jwtFixture.jwk] });
    }
    check(url.pathname === "/v1/orders", "Unexpected API path");
    check(request.headers.get("authorization") === "Bearer fixture", "Missing credential");
    check(request.headers.get("flint-version") === API_VERSION, "Wrong API date");
    const prefix = request.method === "POST" ? "store/1 " : "";
    check(request.headers.get("user-agent") === `${prefix}flint-node/${SDK_VERSION}`, "Wrong user agent");
    if (request.method === "POST") {
      check(request.headers.has("idempotency-key"), "Missing generated key");
      check((await request.json()).line_items.length === 0, "Wrong create body");
      return Response.json({ data: { order_id: "ord_created" } });
    }
    check(request.method === "GET", "Wrong list method");
    check(url.searchParams.get("page_size") === "1", "Wrong page size");
    if (url.searchParams.get("page_token") === "opaque") {
      return Response.json({ data: [{ order_id: "ord_second" }] });
    }
    return Response.json({ data: [{ order_id: "ord_first" }], next_page_token: "opaque" });
  },
};

export default {
  async test(_controller, env) {
    check(typeof process === "undefined", "Expected the Worker to have no process global");
    await checkMissingKey(credentialFixtures);
    const wire = new Flint({
      apiKey: "fixture", baseUrl: "https://flint.invalid", maxRetries: 0, fetch: env.wire.fetch.bind(env.wire),
    });
    await checkKeyCases(wire);
    const flint = new Flint({ apiKey: "fixture", baseUrl: "https://flint.invalid", webhookIssuer: "https://flint.invalid" });
    const created = await flint.orders.create({ line_items: [] }, { headers: { "User-Agent": "store/1" } });
    check(created.order_id === "ord_created", "Create failed");
    const orders = [];
    for await (const order of flint.orders.list({ page_size: 1 })) orders.push(order.order_id);
    check(orders.join(",") === "ord_first,ord_second", "List failed");

    const body = JSON.stringify({
      webhook_event_id: "whev_worker", event_type: "order.paid", api_version: API_VERSION,
      data: { object: { order_id: created.order_id } },
    });
    const secret = "whsec_ZmxpbnRfd29ya2VyX2ZpeHR1cmU=";
    const timestamp = String(Math.floor(Date.now() / 1000));
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode("flint_worker_fixture"),
      { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`whev_worker.${timestamp}.${body}`));
    const request = new Request("https://merchant.invalid/webhook", {
      method: "POST", body, headers: {
        "webhook-id": "whev_worker",
        "webhook-timestamp": timestamp,
        "webhook-signature": `v1,${btoa(String.fromCharCode(...new Uint8Array(signature)))}`,
      },
    });
    const event = await flint.webhooks.verify(request, { secret });
    check(event.data.object.order_id === "ord_created", "Webhook verification failed");
    const jwt = await flint.webhooks.verify(jwtFixture.body, jwtFixture.headers, { endpointId: "whep_fixture" });
    check(jwt.webhook_event_id === jwtFixture.event.webhook_event_id, "JWT verification failed");
  },
};
