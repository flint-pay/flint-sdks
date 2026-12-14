// @vitest-environment jsdom
import { StrictMode, act } from "react";
import { createRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetRegistryForTests } from "../browser/checkout.js";
import { putRecord, resetStorageForTests } from "../browser/storage.js";
import { completeAnswer, fakeRoute, settle, type FakeRoute } from "../testing/fakes.js";
import { openCheckout, useResumeCheckout, type UseResumeCheckoutOptions } from "./index.js";
import { resetResumedForTests } from "./useResumeCheckout.js";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const ENDPOINT = "https://shop.example/api/checkout";
let route: FakeRoute;
let container: HTMLDivElement;

function Thanks(props: UseResumeCheckoutOptions & { seen: (id: string | null) => void }) {
  const checkout = useResumeCheckout(props);
  props.seen(checkout?.checkoutSessionId ?? null);
  return <p>{checkout ? "resumed" : "nothing"}</p>;
}

beforeEach(() => {
  sessionStorage.clear();
  resetStorageForTests();
  resetResumedForTests();
  route = fakeRoute();
  container = document.createElement("div");
  history.replaceState(null, "", "/thanks?checkout_session_id=cs_1");
});

afterEach(() => {
  resetRegistryForTests();
});

describe("useResumeCheckout", () => {
  it("reuses one instance across StrictMode's double mount and delivers complete once", async () => {
    putRecord({ key: "k", checkout_id: "id", created_at: Date.now(), checkout_session_id: "cs_1", mount_secret: "ckms_v1.s", left_for: "same_tab" });
    route.reply(() => completeAnswer());
    const onComplete = vi.fn();
    const seen = vi.fn();
    const root = createRoot(container);
    await act(async () => {
      root.render(<StrictMode><Thanks endpoint={ENDPOINT} onComplete={onComplete} seen={seen} /></StrictMode>);
    });
    await act(async () => {
      await settle();
    });
    expect(route.requests).toHaveLength(1);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith({ checkoutSessionId: "cs_1", orderId: "ord_1", outcome: "paid" });
    expect(seen).toHaveBeenLastCalledWith("cs_1");
    expect(container.textContent).toBe("resumed");
    await act(async () => {
      root.unmount();
    });
  });

  it("calls the latest callbacks, and a second mount before the answer reuses the instance", async () => {
    putRecord({ key: "k", checkout_id: "id", created_at: Date.now(), checkout_session_id: "cs_1", mount_secret: "ckms_v1.s" });
    let release: () => void = () => {};
    route.reply(() => new Promise((resolve) => {
      release = () => resolve(completeAnswer("processing"));
    }));
    const first = vi.fn();
    const latest = vi.fn();
    const other = vi.fn();
    const root = createRoot(container);
    const second = createRoot(document.createElement("div"));
    await act(async () => {
      root.render(<Thanks endpoint={ENDPOINT} onComplete={first} seen={() => {}} />);
    });
    await act(async () => {
      root.render(<Thanks endpoint={ENDPOINT} onComplete={latest} seen={() => {}} />);
      second.render(<Thanks endpoint={ENDPOINT} onComplete={other} seen={() => {}} />);
    });
    await act(async () => {
      release();
      await settle();
    });
    expect(route.requests).toHaveLength(1);
    expect(first).not.toHaveBeenCalled();
    expect(latest).toHaveBeenCalledTimes(1);
    expect(other).toHaveBeenCalledTimes(1);
    await act(async () => {
      root.unmount();
      second.unmount();
    });
  });

  it("returns null for a return link this tab did not open", async () => {
    const seen = vi.fn();
    const root = createRoot(container);
    await act(async () => {
      root.render(<Thanks endpoint={ENDPOINT} seen={seen} />);
    });
    expect(container.textContent).toBe("nothing");
    expect(route.requests).toEqual([]);
    expect(location.search).toBe("?checkout_session_id=cs_1");
    await act(async () => {
      root.unmount();
    });
  });

  it("does nothing during server rendering", () => {
    putRecord({ key: "k", checkout_id: "id", created_at: Date.now(), checkout_session_id: "cs_1", mount_secret: "ckms_v1.s" });
    expect(renderToString(<Thanks endpoint={ENDPOINT} seen={() => {}} />)).toBe("<p>nothing</p>");
    expect(route.requests).toEqual([]);
  });

  it("re-exports openCheckout", () => {
    expect(typeof openCheckout).toBe("function");
  });
});
