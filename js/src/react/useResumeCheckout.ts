// useResumeCheckout, for @flintpay/js/react.
import { useEffect, useRef, useState } from "react";
import { resumeCheckout, type Checkout, type CheckoutEvents, type ResumeCheckoutOptions } from "../browser/checkout.js";

export interface UseResumeCheckoutOptions extends ResumeCheckoutOptions {
  onComplete?: (event: CheckoutEvents["complete"]) => void;
  onClose?: (event: CheckoutEvents["close"]) => void;
  onExpired?: (event: CheckoutEvents["expired"]) => void;
  onError?: (event: CheckoutEvents["error"]) => void;
}

// One instance per returned session for the life of the page, so development mode's
// second mount reuses the first instead of calling the route again.
const resumed = new Map<string, Checkout>();

function returnedSessionId(): string | null {
  try {
    return new URL(window.location.href).searchParams.get("checkout_session_id");
  } catch {
    return null;
  }
}

/**
 * Resumes the checkout this tab opened when the page's address carries its
 * `checkout_session_id`. Starts after hydration; does nothing during server rendering.
 */
export function useResumeCheckout(options: UseResumeCheckoutOptions): Checkout | null {
  const latest = useRef(options);
  latest.current = options;
  const [checkout, setCheckout] = useState<Checkout | null>(null);

  useEffect(() => {
    const id = returnedSessionId();
    let instance = id ? resumed.get(id) ?? null : null;
    if (!instance && id) {
      const { endpoint, headers, credentials } = latest.current;
      instance = resumeCheckout({ endpoint, ...(headers ? { headers } : {}), ...(credentials ? { credentials } : {}) });
      if (instance) resumed.set(id, instance);
    }
    setCheckout(instance);
    if (!instance) return undefined;
    // Callbacks go through the ref, so a re-render never resubscribes, and cleanup
    // never destroys the instance: sticky events reach the next subscription.
    const off = [
      instance.on("complete", (event) => latest.current.onComplete?.(event)),
      instance.on("close", (event) => latest.current.onClose?.(event)),
      instance.on("expired", (event) => latest.current.onExpired?.(event)),
      instance.on("error", (event) => latest.current.onError?.(event)),
    ];
    return () => {
      for (const unsubscribe of off) unsubscribe();
    };
  }, []);

  return checkout;
}

/** @internal Test hook. */
export function resetResumedForTests(): void {
  resumed.clear();
}
