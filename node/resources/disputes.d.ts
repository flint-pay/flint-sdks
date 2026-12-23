import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type {
    Dispute,
    DisputeListResponse,
    DisputeResponse,
    DisputeResponseSession,
    DisputeResponseSessionResponse
} from '../declarations/types-27.js';
import type {
    DisputesAcceptParams,
    DisputesCreateResponseSessionParams,
    DisputesGetParams,
    DisputesListParams,
    DisputesSimulateParams
} from '../declarations/types-28.js';
import type { RequestOptions } from '../declarations/types-67.js';
import type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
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
    DisputesAcceptParams,
    DisputesCreateResponseSessionParams,
    DisputesGetParams,
    DisputesListParams,
    DisputesSimulateParams,
    ExpandedCustomerSummary,
    ExpandedOrderSummary,
    ExpandedPaymentIntentSummary
} from '../declarations/types-28.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type {
    Dispute,
    DisputeResponse,
    DisputeResponseSession,
    DisputeResponseSessionResponse,
    DisputeListResponse,
    DisputeResponseSessionClientSession,
    DisputeResponseSessionStripe,
    DisputeResponseSessionStripeAccountSession,
    DisputeResponseSessionStripeComponent
} from '../declarations/types-27.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { MoneyValue, NextAction } from '../declarations/types-49.js';
export type { CheckoutBuyerContact } from '../declarations/types-6.js';
export type { DeferredPromotion } from '../declarations/types-19.js';
export type { PricingAmounts } from '../declarations/types-62.js';
export type { OrderSettlementAmounts } from '../declarations/types-52.js';
export type { SettlementAmounts } from '../declarations/types-73.js';
export type {
    PaymentSourceSummary,
    PaymentSourceAchDebitSummary,
    PaymentSourceCardSummary,
    PaymentSourceCardPresentDetails
} from '../declarations/types-59.js';
export type { SplitReversalReference } from '../declarations/types-75.js';
export type { ResponseMeta, ResponseWarning, ResourceReference } from '../declarations/types-68.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { SimulateDisputeRequestInput } from '../declarations/types-74.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export { makeSimulateDisputeRequest } from '../declarations/types-100.js';
export interface DisputesResource {
    /**
 * Accepts a chargeback and leaves the disputed amount with the buyer. The dispute becomes `lost`,
 * and Flint sends `dispute.lost`. Use this operation when `supported_actions` contains `accept`.
 * For an inquiry, refund the payment or respond with evidence. Accepting can't be undone. Requires
 * `payments.disputes.write`. Send no body or `{}`. If you don't receive a response, retry with the
 * same idempotency key, or read the dispute. A `closed_reason` of `merchant_accepted` confirms
 * acceptance. When payments_account.owner is merchant, this operation returns 409
 * ACTION_NOT_ALLOWED with reason managed_externally. Manage it in the payment provider's
 * dashboard.
 *
 * `POST /v1/disputes/{dispute_id}/accept`
 * @param dispute_id Flint dispute ID. Must be a valid ID with prefix du_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/disputes#acceptDispute
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.disputes.accept("du_01KEZF7C00DEJSF1KTXRT4BBQD", {}, { idempotencyKey: idempotencyKey })
 */
    accept(dispute_id: InputValue<string>, params?: DisputesAcceptParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Dispute, DisputeResponse>>;
    /**
 * Creates a browser session for responding to or viewing a dispute with Stripe Connect. Requires
 * payments.disputes.write. Allowed for closed disputes; bank returns cannot be contested. Pass the
 * returned payment to setPayment or the React payment prop. Each completed retry creates a fresh
 * single-use client secret. Keep your API key on your server. When payments_account.owner is
 * merchant, this operation returns 409 ACTION_NOT_ALLOWED with reason managed_externally. Manage
 * it in the payment provider's dashboard.
 *
 * `POST /v1/disputes/{dispute_id}/response-sessions`
 * @param dispute_id Flint dispute ID. Must be a valid ID with prefix du_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/disputes#createDisputeResponseSession
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.disputes.createResponseSession("du_01KEZF7C00DEJSF1KTXRT4BBQD", {}, { idempotencyKey:
 * idempotencyKey })
 */
    createResponseSession(dispute_id: InputValue<string>, params?: DisputesCreateResponseSessionParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<DisputeResponseSession, DisputeResponseSessionResponse>>;
    /**
 * Returns one dispute by ID, with optional customer, order, and payment intent expansions.
 *
 * `GET /v1/disputes/{dispute_id}`
 * @param dispute_id Flint dispute ID. Must be a valid ID with prefix du_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/disputes#getDispute
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.disputes.get("du_01KEZF7C00DEJSF1KTXRT4BBQD")
 */
    get(dispute_id: InputValue<string>, params?: DisputesGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<Dispute, DisputeResponse>>;
    /**
 * Returns a paginated list of disputes for the authenticated merchant with optional payment,
 * customer, status, reason, case type, action required, and timing filters. Defaults to created_at
 * descending. The amount sort compares amount_money.amount in minor units. The evidence_due_at
 * sort places disputes without deadlines last in either direction. Default order: created_at
 * descending, then dispute_id descending.
 *
 * `GET /v1/disputes`
 * @see https://developers.withflintpay.com/docs/api/disputes#listDisputes
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.disputes.list()
 */
    list(params?: DisputesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<DisputeListResponse, DisputeListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/disputes#listDisputes
     */
    listPages(params?: DisputesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<DisputeListResponse, DisputeListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/disputes#listDisputes
     */
    listItems(params?: DisputesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<Dispute>;
    /**
 * Sandbox only. Simulates the card network's ruling on a dispute that needs a response. Flint
 * submits Stripe's test evidence for the `outcome`, and the ruling arrives through the dispute's
 * usual webhook events, as a real one would. Send `won` or `lost` for a chargeback in
 * `needs_response`, and `inquiry_closed` or `escalated` for an inquiry in
 * `inquiry_needs_response`. The response is the dispute after the evidence is submitted, usually
 * `under_review` or `inquiry_under_review`. Stripe decides shortly after, with no fixed timing.
 * Requires `payments.disputes.write`. If you don't receive a response, retry with the same
 * idempotency key, or read the dispute.
 *
 * `POST /v1/disputes/{dispute_id}/simulate`
 * @param dispute_id Flint dispute ID. Must be a valid ID with prefix du_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/disputes#simulateDispute
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.disputes.simulate("du_01KEZF7C00DEJSF1KTXRT4BBQD", {outcome: "won"}, { idempotencyKey:
 * idempotencyKey })
 */
    simulate(dispute_id: InputValue<string>, params: DisputesSimulateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Dispute, DisputeResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly disputes: DisputesResource;
}
