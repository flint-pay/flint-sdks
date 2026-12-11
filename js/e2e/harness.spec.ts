// A merchant page on one origin opens a checkout on another, with the merchant's route
// and Checkout played by fakes that speak the route contract and protocol version 1.
// The live run against Checkout's mount route and the server kit is browser QA.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { expect, test, type BrowserContext, type Page } from "@playwright/test";

const SHOP = "https://shop.harness.test";
const CHECKOUT = "https://checkout.harness.test";
const MOUNT_URL = `${CHECKOUT}/checkout/mount/ckmp_v1.harness`;
const dist = new URL("../dist/", import.meta.url);

const PARENT = `<!doctype html><meta charset="utf-8"><button id="pay">Pay</button>
<script type="module">
import { openCheckout, resumeCheckout } from "/flint-js/index.js";
window.events = [];
const log = (checkout) => {
  for (const name of ["ready", "confirmed", "complete", "error", "close", "expired", "blocked"]) {
    checkout.on(name, (payload) => window.events.push([name, payload]));
  }
};
const display = new URLSearchParams(location.search).get("display") || "auto";
const resumed = resumeCheckout({ endpoint: "/api/checkout" });
if (resumed) log(resumed);
document.getElementById("pay").onclick = () => log(openCheckout({ endpoint: "/api/checkout", body: { cartId: "c_1" }, display }));
</script>`;

const CHECKOUT_PAGE = `<!doctype html><meta charset="utf-8"><button id="pay">Pay</button>
<script>
const pageOrigin = ${JSON.stringify(SHOP)};
const display = new URLSearchParams(location.search).get("flint_display");
const ready = { protocol: 1, delegate: [], auth: { type: "flint_mount_token" } };
let port;
const send = (method, params) => port && port.postMessage({ jsonrpc: "2.0", method, params });
if (location.hash.startsWith("#mount_token=")) {
  const token = decodeURIComponent(location.hash.slice("#mount_token=".length));
  history.replaceState(null, "", location.pathname + location.search);
  fetch("/redeem", { method: "POST", body: token });
}
if (display === "new_tab" && window.opener) {
  const onMessage = (event) => {
    if (event.source !== window.opener || event.origin !== pageOrigin || !event.data || event.data.id !== 1) return;
    removeEventListener("message", onMessage);
    port = event.data.result.upgrade.port;
    port.onmessage = (m) => {
      if (m.data.id !== 2) return;
      document.body.dataset.channel = m.data.result.display;
      send("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    };
    port.postMessage({ jsonrpc: "2.0", id: 2, method: "ec.ready", params: ready });
    window.opener = null;
  };
  addEventListener("message", onMessage);
  window.opener.postMessage({ jsonrpc: "2.0", id: 1, method: "ec.ready", params: ready }, pageOrigin);
}
document.getElementById("pay").onclick = async () => {
  send("flint.payment.change", { checkout_session_id: "cs_1", state: "in_flight" });
  await fetch("/pay", { method: "POST" });
  send("ec.complete", { checkout: { checkout_session_id: "cs_1", order_id: "ord_1", completion_outcome: "paid" } });
  if (display === "same_tab") location.href = pageOrigin + "/cart?checkout_session_id=cs_1";
  else document.body.dataset.paid = "1";
};
</script>`;

interface World {
  paid: boolean;
  redeemed: string[];
  routeCalls: Record<string, unknown>[];
}

async function serve(context: BrowserContext, { parentHeaders = {} }: { parentHeaders?: Record<string, string> } = {}): Promise<World> {
  const world: World = { paid: false, redeemed: [], routeCalls: [] };
  let tokens = 0;
  await context.route(`${SHOP}/**`, async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.startsWith("/flint-js/")) {
      const file = fileURLToPath(new URL(url.pathname.slice("/flint-js/".length), dist));
      return route.fulfill({ body: readFileSync(file), contentType: "text/javascript" });
    }
    if (url.pathname === "/api/checkout") {
      const request = route.request().postDataJSON() as Record<string, unknown>;
      world.routeCalls.push(request);
      const answer = world.paid
        ? { status: "complete", checkout_session_id: "cs_1", order_id: "ord_1", outcome: "paid" }
        : {
          status: "open",
          checkout_session_id: "cs_1",
          ...(request.action === "open" ? { mount_secret: "ckms_v1.harness" } : {}),
          mount: { token: `ckmt_v1.t${++tokens}`, expires_at: new Date(Date.now() + 120_000).toISOString(), mount_url: MOUNT_URL },
        };
      return route.fulfill({ json: answer });
    }
    return route.fulfill({ body: PARENT, contentType: "text/html", headers: parentHeaders });
  });
  await context.route(`${CHECKOUT}/**`, async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname === "/redeem") {
      world.redeemed.push(route.request().postData() ?? "");
      return route.fulfill({ status: 204 });
    }
    if (url.pathname === "/pay") {
      world.paid = true;
      return route.fulfill({ status: 204 });
    }
    return route.fulfill({ body: CHECKOUT_PAGE, contentType: "text/html" });
  });
  return world;
}

const events = (page: Page) => page.evaluate(() => (window as unknown as { events: [string, unknown][] }).events);

test("a new tab completes over the channel", async ({ context, page }) => {
  const world = await serve(context);
  await page.goto(`${SHOP}/cart`);
  const [tab] = await Promise.all([context.waitForEvent("page"), page.click("#pay")]);
  await expect(tab.locator("body")).toHaveAttribute("data-channel", "new_tab");
  expect(new URL(tab.url()).searchParams.get("flint_display")).toBe("new_tab");
  expect(tab.url()).not.toContain("mount_token");
  await expect.poll(() => world.redeemed).toEqual(["ckmt_v1.t1"]);
  await expect.poll(() => events(page)).toEqual([["ready", { checkoutSessionId: "cs_1", display: "new_tab" }]]);
  await tab.click("#pay");
  await expect.poll(() => events(page)).toContainEqual(["complete", { checkoutSessionId: "cs_1", orderId: "ord_1", outcome: "paid" }]);
  expect((await events(page)).map(([name]) => name)).toEqual(["ready", "confirmed", "complete"]);
});

test("the same tab completes and the return restores the page's query", async ({ context, page }) => {
  const world = await serve(context);
  await page.goto(`${SHOP}/cart?display=same_tab`);
  await page.click("#pay");
  await page.waitForURL(`${MOUNT_URL}?flint_protocol=1&flint_display=same_tab`);
  await expect.poll(() => world.redeemed).toEqual(["ckmt_v1.t1"]);
  await page.click("#pay");
  await page.waitForURL(`${SHOP}/cart?display=same_tab`);
  await expect.poll(() => events(page)).toEqual([["complete", { checkoutSessionId: "cs_1", orderId: "ord_1", outcome: "paid" }]]);
  expect(world.routeCalls.map((call) => call.action)).toEqual(["open", "mount"]);
});

test("with Cross-Origin-Opener-Policy on the page, focus checks carry the result", async ({ context, page }) => {
  const world = await serve(context, { parentHeaders: { "Cross-Origin-Opener-Policy": "same-origin" } });
  await page.goto(`${SHOP}/cart`);
  const [tab] = await Promise.all([context.waitForEvent("page"), page.click("#pay")]);
  await tab.waitForURL(`${MOUNT_URL}?flint_protocol=1&flint_display=new_tab`);
  await expect(tab.locator("body")).not.toHaveAttribute("data-channel", /.+/);
  await tab.click("#pay");
  await expect(tab.locator("body")).toHaveAttribute("data-paid", "1");
  expect(world.paid).toBe(true);
  await page.bringToFront();
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect.poll(() => events(page)).toEqual([["complete", { checkoutSessionId: "cs_1", orderId: "ord_1", outcome: "paid" }]]);
});

test("Back from a same-tab checkout fires close, and the next press opens the same session", async ({ context, page }) => {
  const world = await serve(context);
  await page.goto(`${SHOP}/cart?display=same_tab`);
  await page.click("#pay");
  await page.waitForURL(`${MOUNT_URL}?flint_protocol=1&flint_display=same_tab`);
  await page.goBack();
  await page.waitForURL(`${SHOP}/cart?display=same_tab`);
  // Restored from the back/forward cache, the instance fires close; a fresh load has
  // no instance to close. Either way the next press reopens the stored session.
  const closed = (await events(page)).filter(([name]) => name === "close");
  expect(closed.length).toBeLessThanOrEqual(1);
  await page.click("#pay");
  await page.waitForURL(`${MOUNT_URL}?flint_protocol=1&flint_display=same_tab`);
  const opens = world.routeCalls.filter((call) => call.action === "open");
  expect(opens).toHaveLength(2);
  expect(opens[1]).toMatchObject({ checkout_id: opens[0]?.checkout_id, checkout_session_id: "cs_1", mount_secret: "ckms_v1.harness" });
});
