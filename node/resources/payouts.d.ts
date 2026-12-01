import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { Payout } from '../declarations/types-56.js';
import type {
    PayoutListResponse,
    PayoutResponse,
    PayoutsCancelParams,
    PayoutsCreateParams,
    PayoutsGetParams,
    PayoutsListParams
} from '../declarations/types-57.js';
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
    PayoutsCancelParams,
    PayoutResponse,
    PayoutsCreateParams,
    PayoutsGetParams,
    PayoutsListParams,
    PayoutListResponse,
    PayoutTraceID
} from '../declarations/types-57.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-64.js';
export type { Payout } from '../declarations/types-56.js';
export type { _SdkRequiredIdempotency, _SdkWithoutIdempotency } from '../declarations/types-83.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { CancelPayoutRequestInput } from '../declarations/types-5.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-15.js';
export type { MoneyValue, NextAction, MoneyValueInput, MoneyMovementListMeta, MoneyMovementHistoryMeta } from '../declarations/types-46.js';
export type { MetadataMap, MetadataRequestInput } from '../declarations/types-45.js';
export type { ExpandedPayoutSummary, ExpandedPayoutDestinationSummary } from '../declarations/types-27.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-65.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-62.js';
export type { CreatePayoutRequestInput } from '../declarations/types-13.js';
export { makeCancelPayoutRequest } from '../declarations/types-84.js';
export { makeCreatePayoutRequest } from '../declarations/types-87.js';
export { makeMetadataRequest, makeMoneyValue } from '../declarations/types-92.js';
export interface PayoutsResource {
    /**
 * Cancels an eligible payout before it leaves Flint-controlled processing and returns the
 * resulting payout. When payments_account.owner is merchant, this operation returns 409
 * ACTION_NOT_ALLOWED with reason managed_externally. Manage it in the payment provider's
 * dashboard.
 *
 * `POST /v1/payouts/{payout_id}/cancel`
 * @param payout_id Flint payout ID. Must be a valid ID with prefix po_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/money-movement#cancelPayout
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.payouts.cancel("po_01KEZF7C00PXK8XREWJA6K4FGV", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    cancel(payout_id: InputValue<string>, params?: PayoutsCancelParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Payout, PayoutResponse>>;
    /**
 * Creates a payout from an available balance to an eligible payout destination. Safe to retry with
 * the same idempotency key. When payments_account.owner is merchant, this operation returns 409
 * ACTION_NOT_ALLOWED with reason managed_externally. Manage it in the payment provider's
 * dashboard.
 *
 * `POST /v1/payouts`
 * @see https://developers.withflintpay.com/docs/api/money-movement#createPayout
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.payouts.create({amount_money: {amount: "100", currency: "USD"}}, { idempotencyKey:
 * idempotencyKey })
 */
    create(params: PayoutsCreateParams, options: _SdkRequiredIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<Payout, PayoutResponse>>;
    /**
 * Returns one payout by ID, with optional related payout and payout destination expansions. When
 * payments_account.owner is merchant, this operation returns 409 ACTION_NOT_ALLOWED with reason
 * managed_externally. Manage it in the payment provider's dashboard.
 *
 * `GET /v1/payouts/{payout_id}`
 * @param payout_id Flint payout ID. Must be a valid ID with prefix po_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/money-movement#getPayout
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.payouts.get("po_01KEZF7C00PXK8XREWJA6K4FGV")
 */
    get(payout_id: InputValue<string>, params?: PayoutsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<Payout, PayoutResponse>>;
    /**
 * Returns a paginated list of payouts with optional filters for status, currency, destination,
 * method, and timing. When payments_account.owner is merchant, this operation returns 409
 * ACTION_NOT_ALLOWED with reason managed_externally. Manage it in the payment provider's
 * dashboard. Default order: created_at descending, then payout_id descending.
 *
 * `GET /v1/payouts`
 * @see https://developers.withflintpay.com/docs/api/money-movement#listPayouts
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.payouts.list()
 */
    list(params?: PayoutsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<PayoutListResponse, PayoutListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/money-movement#listPayouts
     */
    listPages(params?: PayoutsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<PayoutListResponse, PayoutListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/money-movement#listPayouts
     */
    listItems(params?: PayoutsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<Payout>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly payouts: PayoutsResource;
}
