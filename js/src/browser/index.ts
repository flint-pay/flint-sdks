// @flintpay/js: open Flint Checkout from your page and learn how it ended.
// Nothing runs on import.
export { openCheckout, resumeCheckout } from "./checkout.js";
export type {
  Checkout,
  CheckoutEventName,
  CheckoutEvents,
  Display,
  FlintError,
  OpenCheckoutOptions,
  Presentation,
  ResumeCheckoutOptions,
} from "./checkout.js";
export type { CheckoutError, CredentialsOption, HeadersOption } from "./route.js";
export type { CheckoutErrorCode, CompletionOutcome, EndedReason, Json } from "../contract.js";
