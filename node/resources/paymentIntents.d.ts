import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { BlockFailedAttemptSignalsResponse, BlockFailedAttemptSignalsResult } from '../declarations/types-1.js';
import type { ClientOptions, ConfirmPaymentIntentResponse } from '../declarations/types-8.js';
import type {
    PaymentIntent,
    PaymentIntentActivity,
    PaymentIntentActivityListResponse,
    PaymentIntentListResponse,
    PaymentIntentResponse,
    PaymentIntentWithAction,
    PaymentIntentWithCollection,
    PaymentIntentWithCollectionResponse,
    PaymentIntentsBlockAttemptSignalsParams,
    PaymentIntentsCancelParams,
    PaymentIntentsCaptureParams
} from '../declarations/types-53.js';
import type {
    PaymentIntentsConfirmParams,
    PaymentIntentsCreateParams,
    PaymentIntentsCreateResponse,
    PaymentIntentsGetParams,
    PaymentIntentsListActivitiesParams,
    PaymentIntentsListParams,
    PaymentIntentsSendReceiptParams,
    PaymentIntentsUpdateParams
} from '../declarations/types-54.js';
import type { RequestOptions } from '../declarations/types-64.js';
import type { _SdkRequiredIdempotency, _SdkWithoutIdempotency } from '../declarations/types-83.js';
export { SdkError, errors, Model, EventStream, ExactNumber, serialize, parseExact, redact } from '../runtime.js';
export type {
    Result,
    ResponseInfo,
    WithResponseInfo,
    DiagnosticEvent,
    InputValue,
    CredentialProvider,
    ServerSentEvent,
    SdkErrorCode,
    SdkErrorDetails,
    WorkloadIdentityOptions,
    WorkloadIdentitySource
} from '../runtime.js';
export type {
    PaymentIntentsBlockAttemptSignalsParams,
    PaymentIntentsCancelParams,
    PaymentIntent,
    PaymentIntentResponse,
    PaymentIntentsCaptureParams,
    PaymentIntentWithAction,
    PaymentIntentWithCollection,
    PaymentIntentWithCollectionResponse,
    PaymentIntentActivityListResponse,
    PaymentIntentActivity,
    PaymentIntentListResponse,
    PaymentFulfillmentHold,
    PaymentErrorSummary,
    PaymentIntentOvercapture,
    PaymentIntentPlatformFee,
    PaymentClientAction,
    PaymentClientActionURL,
    PaymentClientActionStripe,
    PaymentCollection,
    PaymentCollectionStripe,
    PaymentCollectionStripeElements
} from '../declarations/types-53.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-64.js';
export type { BlockFailedAttemptSignalsResult, BlockFailedAttemptSignalsResponse, AuthMode } from '../declarations/types-1.js';
export type {
    PaymentIntentsConfirmParams,
    PaymentIntentsCreateParams,
    PaymentIntentsCreateResponse,
    PaymentIntentsGetParams,
    PaymentIntentsListActivitiesParams,
    PaymentIntentsListParams,
    PaymentIntentsSendReceiptParams,
    PaymentIntentsUpdateParams
} from '../declarations/types-54.js';
export type { ConfirmPaymentIntentResponse, ClientOptions, ConfirmPaymentIntentRequestInput } from '../declarations/types-8.js';
export type { _SdkRequiredIdempotency, _SdkWithoutIdempotency } from '../declarations/types-83.js';
export type { Credentials } from '../declarations/types-15.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-65.js';
export type { NextAction, MoneyValue, MoneyValueInput } from '../declarations/types-46.js';
export type { ReadinessMerchantAccountSession, ReaderPaymentSourceTipInput, ReaderPaymentSourceTip } from '../declarations/types-62.js';
export type {
    CancelPaymentIntentRequestInput,
    CapturePaymentIntentRequestInput,
    CapturePaymentSplitRequestInput
} from '../declarations/types-5.js';
export type { PaymentAddOnFee, PaymentActivityActor } from '../declarations/types-52.js';
export type {
    ExpandedCustomerSummary,
    FailedPaymentAttempt,
    ExpandedInvoiceSummary,
    ErrorRemediation,
    ExpandedOrderSummary,
    DisputesAcceptParams
} from '../declarations/types-27.js';
export type { PricingAmounts } from '../declarations/types-59.js';
export type { InvoiceSettlementAmounts } from '../declarations/types-39.js';
export type { SettlementAmounts, SelectableOrderPaymentIntent, SendPaymentIntentReceiptRequestInput } from '../declarations/types-70.js';
export type { MetadataMap, MetadataRequestInput, MetadataPatchRequestInput, MetadataPatchRequest } from '../declarations/types-45.js';
export type { CheckoutBuyerContact } from '../declarations/types-6.js';
export type { DeferredPromotion } from '../declarations/types-18.js';
export type {
    OrderSettlementAmounts,
    OrderPaymentSourceSelectionInput,
    OrderPaymentSourceCardSelectionInput,
    OrderPaymentSourceCardSelection
} from '../declarations/types-49.js';
export type {
    PaymentSourceSummary,
    PaymentSourceAchDebitSummary,
    PaymentSourceCardSummary,
    PaymentSourceCardPresentDetails,
    PaymentRisk,
    PaymentSplit,
    PaymentSplitReversal,
    PaymentSourceCredentialInput,
    PaymentSourceCredentialPaymentMethodInput,
    PaymentSourceCredentialStripeConfirmationTokenInput,
    PaymentSourceCredentialStripePaymentMethodInput,
    PaymentSourceCredentialReaderInput,
    PaymentSplitRequestInput
} from '../declarations/types-56.js';
export type { PaymentProcessingFeeDetail } from '../declarations/types-55.js';
export type { PlatformFeeRequestInput, PlatformFeeMoneyInput } from '../declarations/types-58.js';
export type {
    PendingPaymentAction,
    PendingPaymentActionSubject,
    PendingPaymentActionPaymentIntentSubject,
    PendingPaymentActionSetupPaymentSourceSubject
} from '../declarations/types-57.js';
export type { StripePaymentClientAction, StripeSetupIntentClientAction } from '../declarations/types-71.js';
export type { StripeTerminalPaymentIntentClientAction } from '../declarations/types-72.js';
export type { CreatePaymentIntentRequestInput } from '../declarations/types-13.js';
export type { UpdatePaymentIntentRequestInput } from '../declarations/types-80.js';
export { makeCancelPaymentIntentRequest, makeCapturePaymentIntentRequest, makeCapturePaymentSplitRequest } from '../declarations/types-84.js';
export { makeConfirmPaymentIntentRequest } from '../declarations/types-85.js';
export { makeCreatePaymentIntentRequest } from '../declarations/types-87.js';
export { makeMetadataPatchRequest, makeMetadataRequest, makeMoneyValue } from '../declarations/types-92.js';
export { makeOrderPaymentSourceCardSelection, makeOrderPaymentSourceSelection } from '../declarations/types-93.js';
export {
    makePaymentSourceCredential,
    makePaymentSourceCredentialPaymentMethod,
    makePaymentSourceCredentialReader,
    makePaymentSourceCredentialStripeConfirmationToken,
    makePaymentSourceCredentialStripePaymentMethod,
    makePaymentSplitRequest,
    makePlatformFeeMoney,
    makePlatformFeeRequest,
    makeReaderPaymentSourceTip
} from '../declarations/types-94.js';
export { makeSendPaymentIntentReceiptRequest } from '../declarations/types-96.js';
export { makeUpdatePaymentIntentRequest } from '../declarations/types-98.js';
export interface PaymentIntentsResource {
    /**
 * Adds the retained card fingerprint, email, and IP address from a failed or blocked attempt to
 * the default block lists in one transaction. The result names the list item types present after
 * the call. Existing entries are kept. Flint skips missing or unlistable signals and omits IP
 * addresses for virtual-terminal payments. Future payments are checked when the default block rule
 * is active.
 *
 * `POST /v1/payment-intents/{payment_intent_id}/attempts/{payment_attempt_id}/block-signals`
 * @param payment_intent_id Flint payment intent ID. Must be a valid ID with prefix pi_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @param payment_attempt_id Flint attempt ID from the payment intent's failed attempts. Must be a
 * valid ID with prefix pia_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE;
 * well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/risk-controls#blockPaymentIntentAttemptSignals
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentIntents.blockAttemptSignals("pi_01KEZF7C00G8H9D509YEV22P7R",
 * "pia_01KEZF7C00CGGHWWR7KPCGNJRM", {}, { idempotencyKey: idempotencyKey })
 */
    blockAttemptSignals(payment_intent_id: InputValue<string>, payment_attempt_id: InputValue<string>, params?: PaymentIntentsBlockAttemptSignalsParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<BlockFailedAttemptSignalsResult, BlockFailedAttemptSignalsResponse>>;
    /**
 * Cancels a standalone or order-owned payment intent. Read supported_actions for the actions its
 * stored state accepts. Canceling a hold moves all of capturable_money to released_money, and
 * nothing is charged. A processing payment intent fails with `ACTION_NOT_ALLOWED` and reason
 * `in_progress`; refund a succeeded one instead. Flint derives the owning order payment attempt. A
 * leg held by an active order payment attempt may be refused. Omitting cancellation_reason returns
 * payment_canceled as the public reason. A fresh request for a canceled or expired payment returns
 * ACTION_NOT_ALLOWED with reason already_applied; a same-key retry replays or recovers its
 * original result. After a subscription is canceled, a merchant credential can cancel an
 * unconfirmed first-period intent that remains open. A checkout credential can cancel only its own
 * order leg, with requested_by_customer or abandoned when a reason is supplied.
 *
 * `POST /v1/payment-intents/{payment_intent_id}/cancel`
 * @param payment_intent_id Flint payment intent ID. Must be a valid ID with prefix pi_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payments#cancelPaymentIntent
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentIntents.cancel("pi_01KEZF7C00G8H9D509YEV22P7R", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    cancel(payment_intent_id: InputValue<string>, params?: PaymentIntentsCancelParams, options?: RequestOptions<"checkout" | "merchant">): Promise<WithResponseInfo<PaymentIntent, PaymentIntentResponse>>;
    /**
 * Captures a standalone or order-owned payment intent in requires_capture. Omit amount_money to
 * capture all of capturable_money, or send a smaller amount for a partial capture. Send
 * final_amount_money and tip_money instead to collect the final bill plus a tip in one charge;
 * with request_overcapture and overcapture.status available, that total can exceed the
 * authorization up to overcapture.maximum_capturable_money. On an order's payment, the bill is at
 * most the payment's share of the order (its authorization minus its tip), the order releases the
 * difference, and the tip becomes the payment's part of the order's tip. Flint releases the
 * uncaptured remainder in the same request, and a payment intent can be captured only once.
 * amount_money on the payment intent keeps the requested amount; captured_money and released_money
 * record the result. Affirm payments can only be captured in full. Flint derives the owning order
 * payment attempt; order_payment_attempt_id is not accepted. An expired authorization is refreshed
 * before capture and refused with ACTION_NOT_ALLOWED and reason terminal_status or
 * authorization_expired. A fresh request for an already captured payment returns
 * ACTION_NOT_ALLOWED with reason already_applied; a same-key retry replays or recovers its
 * original result.
 *
 * `POST /v1/payment-intents/{payment_intent_id}/capture`
 * @param payment_intent_id Flint payment intent ID. Must be a valid ID with prefix pi_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payments#capturePaymentIntent
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentIntents.capture("pi_01KEZF7C00G8H9D509YEV22P7R", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    capture(payment_intent_id: InputValue<string>, params?: PaymentIntentsCaptureParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<PaymentIntent, PaymentIntentResponse>>;
    /**
 * Confirms a standalone payment intent or an order leg, including checkout-session and
 * exchange-balance legs, with the same scope and request. For the first confirmation, send
 * payment_source with credential_type stripe_confirmation_token, stripe_payment_method,
 * payment_method, or reader and its matching credential; a missing credential returns
 * INVALID_REQUEST. After the buyer completes current_payment_action, call this route again without
 * payment_source to continue the same payment attempt. While the confirmation is unfinished, Flint
 * confirms again only if the processor still requires it, and otherwise returns the current
 * payment intent. If the action page or a webhook already finished a standalone payment, a fresh
 * confirm returns 409 ACTION_NOT_ALLOWED with current_status; reason already_applied with
 * current_status succeeded means the payment is paid. Read `client.paymentIntents.get` or use the
 * payment webhook for the recorded outcome. Unverified fee fields are omitted. On a Tap to Pay
 * reader, requires_action returns current_payment_action with action_type card_presentment and
 * stripe.terminal_payment_intent. Retrieve, collect, and confirm that payment with the Stripe
 * Terminal SDK, then confirm without payment_source to read the outcome. A decline leaves the
 * payment requires_action with last_payment_error so the app can collect another card; cancel to
 * give up. current_payment_action is null when no buyer action is needed. It can also be null
 * while status is requires_action if Flint cannot produce the action yet; call confirm again
 * without payment_source. For an order leg, Flint applies the order payment effects and continues
 * its holding attempt without creating another. Starts that need several legs or gift cards return
 * managed_by_owner naming pay_order. Merchant credentials cannot confirm invoice-owned payments;
 * use collect_invoice. The invoice checkout credential confirms its own session's legs through the
 * invoice collection steps. Subscription-owned payments refuse both start and continuation with
 * managed_by_owner naming create_subscription_payment_retry. Checkout recovery credentials can
 * only continue the legs held by their recovery payment attempt, without payment_source; other
 * attempts' legs return 404 RESOURCE_NOT_FOUND. Checkout credentials can start and continue their
 * own session's payment intents. For an order-level leg such as an exchange balance, they can
 * continue an open payment attempt owned by their session by omitting payment_source. Other
 * sessions' intents and standalone intents return 404 RESOURCE_NOT_FOUND. Checkout credentials
 * cannot send save_payment_method; save a card through order pay. save_payment_method saves for
 * the order customer for off-session reuse; an order without a customer returns
 * configuration_required. When payments_account.owner is merchant, reader payments return 409
 * ACTION_NOT_ALLOWED with reason managed_externally.
 *
 * `POST /v1/payment-intents/{payment_intent_id}/confirm`
 * @param payment_intent_id Flint payment intent ID. Must be a valid ID with prefix pi_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payments#confirmPaymentIntent
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentIntents.confirm("pi_01KEZF7C00G8H9D509YEV22P7R", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    confirm(payment_intent_id: InputValue<string>, params?: PaymentIntentsConfirmParams, options?: RequestOptions<"checkout" | "merchant">): Promise<WithResponseInfo<PaymentIntentWithAction, ConfirmPaymentIntentResponse>>;
    /**
 * Creates a standalone payment intent, or an immutable payment leg when order_id is sent. Order
 * legs use the order currency, amount, capture and tax rules; omit amount_money to use the
 * remaining balance. Collect each leg through `client.orders.pay`. Returns the payment intent flat
 * in data beside payment_collection for online payments. Both owner branches require
 * payments.payment_intents.write. Checkout credentials can create only on their own order. When
 * payments_account.owner is merchant, creating a payment intent with card_present returns 409
 * ACTION_NOT_ALLOWED with reason managed_externally.
 *
 * `POST /v1/payment-intents`
 * @see https://developers.withflintpay.com/docs/api/payments#createPaymentIntent
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentIntents.create({amount_money: {amount: "5000", currency: "USD"}, payment_options:
 * ["card"]}, { idempotencyKey: idempotencyKey })
 */
    create(params: PaymentIntentsCreateParams | undefined, options: _SdkRequiredIdempotency<RequestOptions<"checkout" | "merchant">>): Promise<WithResponseInfo<({}) & (Exclude<PaymentIntentWithCollection & object, readonly unknown[]>), PaymentIntentsCreateResponse>>;
    /**
 * Returns a single payment intent by ID. Unverified fee fields are omitted; read the intent again
 * later for verified fees. For a standalone payment intent in requires_action, call confirm
 * without payment_source to retrieve current_payment_action.
 *
 * `GET /v1/payment-intents/{payment_intent_id}`
 * @param payment_intent_id Flint payment intent ID. Must be a valid ID with prefix pi_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payments#getPaymentIntent
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.paymentIntents.get("pi_01KEZF7C00G8H9D509YEV22P7R")
 */
    get(payment_intent_id: InputValue<string>, params?: PaymentIntentsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"checkout" | "merchant">>): Promise<WithResponseInfo<PaymentIntentWithCollection, PaymentIntentWithCollectionResponse>>;
    /**
 * Returns a read-only, human-readable history for a payment intent. Read the payment intent or
 * referenced resource for authoritative state; this log does not replace webhooks or a ledger. Use
 * sort_direction=asc for a chronological timeline. Page tokens are bound to the payment intent,
 * merchant, environment, activity_type filter, and sort direction. Default order: created_at
 * descending, then payment_intent_activity_id descending.
 *
 * `GET /v1/payment-intents/{payment_intent_id}/activities`
 * @param payment_intent_id Flint payment intent ID. Must be a valid ID with prefix pi_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payments#listPaymentIntentActivities
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.paymentIntents.listActivities("pi_01KEZF7C00G8H9D509YEV22P7R")
 */
    listActivities(payment_intent_id: InputValue<string>, params?: PaymentIntentsListActivitiesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<PaymentIntentActivityListResponse, PaymentIntentActivityListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/payments#listPaymentIntentActivities
     */
    listActivitiesPages(payment_intent_id: InputValue<string>, params?: PaymentIntentsListActivitiesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<PaymentIntentActivityListResponse, PaymentIntentActivityListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/payments#listPaymentIntentActivities
     */
    listActivitiesItems(payment_intent_id: InputValue<string>, params?: PaymentIntentsListActivitiesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<PaymentIntentActivity>;
    /**
 * Returns a paginated list of payment intents for the authenticated merchant. Use email to match
 * the complete receipt_email or linked customer email, ignoring case, with accents preserved.
 * Default order: created_at descending, then payment_intent_id descending.
 *
 * `GET /v1/payment-intents`
 * @see https://developers.withflintpay.com/docs/api/payments#listPaymentIntents
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.paymentIntents.list()
 */
    list(params?: PaymentIntentsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<PaymentIntentListResponse, PaymentIntentListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/payments#listPaymentIntents
     */
    listPages(params?: PaymentIntentsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<PaymentIntentListResponse, PaymentIntentListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/payments#listPaymentIntents
     */
    listItems(params?: PaymentIntentsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<PaymentIntent>;
    /**
 * Queues a receipt for a succeeded payment intent and returns the payment intent unchanged. For an
 * order-owned payment intent, the receipt shows that payment and its order context. The request
 * records a receipt_queued activity. Provider acceptance records receipt_sent; suppression,
 * failure, or an unconfirmed delivery records receipt_delivery_failed with an explanation. Send
 * email to choose a recipient. Omit email to use receipt_email, then the order's receipt address
 * for an order-owned intent or the customer's email for a standalone intent. If no receipt email
 * is available, email is required. The saved receipt email stays unchanged. Requires Flint-managed
 * receipt delivery. Standalone sending is limited to once every five minutes per payment intent;
 * sending for an order-owned intent is limited to once every five minutes per payment intent and
 * normalized recipient. Retry with the same idempotency key to replay the result without sending
 * again.
 *
 * `POST /v1/payment-intents/{payment_intent_id}/send-receipt`
 * @param payment_intent_id Flint payment intent ID. Must be a valid ID with prefix pi_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payments#sendPaymentIntentReceipt
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentIntents.sendReceipt("pi_01KEZF7C00G8H9D509YEV22P7R", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    sendReceipt(payment_intent_id: InputValue<string>, params?: PaymentIntentsSendReceiptParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<PaymentIntent, PaymentIntentResponse>>;
    /**
 * Applies a sparse update while status is requires_payment_method, requires_confirmation,
 * requires_action, or requires_capture. In processing, succeeded, canceled, or expired it fails
 * with `ACTION_NOT_ALLOWED` and reason `in_progress` or `terminal_status`, with the status in
 * `error.details[].current_status`. amount_money can change only while status is
 * requires_payment_method and before the first confirmation attempt; after that, create a new
 * payment intent. customer_id can change only while status is requires_payment_method, and
 * receipt_email only while it is requires_payment_method or requires_confirmation. Send null to
 * clear tip_money, external_reference_id, receipt_email, or all metadata; amount_money and
 * customer_id cannot be cleared. Order-owned intents accept only metadata and
 * external_reference_id; amount_money, tip_money, customer_id, and receipt_email return
 * INVALID_REQUEST with one NOT_ALLOWED detail per field. This route doesn't attach a payment
 * source: send the buyer's credential to the confirm route.
 *
 * `PATCH /v1/payment-intents/{payment_intent_id}`
 * @param payment_intent_id Flint payment intent ID. Must be a valid ID with prefix pi_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payments#updatePaymentIntent
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentIntents.update("pi_01ARZ3NDEKTSV4RRFFQ69G5FAV", {receipt_email:
 * "buyer@example.com"}, { idempotencyKey: idempotencyKey })
 */
    update(payment_intent_id: InputValue<string>, params: PaymentIntentsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<PaymentIntent, PaymentIntentResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly paymentIntents: PaymentIntentsResource;
}
