import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { PayoutDestination } from '../declarations/types-59.js';
import type {
    PayoutDestinationListResponse,
    PayoutDestinationResponse,
    PayoutDestinationsDeleteParams,
    PayoutDestinationsGetParams,
    PayoutDestinationsListParams,
    PayoutDestinationsUpdateParams
} from '../declarations/types-60.js';
import type { RequestOptions } from '../declarations/types-67.js';
import type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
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
    PayoutDestinationsDeleteParams,
    PayoutDestinationResponse,
    PayoutDestinationsGetParams,
    PayoutDestinationsListParams,
    PayoutDestinationListResponse,
    PayoutDestinationsUpdateParams
} from '../declarations/types-60.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type { PayoutDestination } from '../declarations/types-59.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type {
    MetadataMap,
    MoneyValue,
    MoneyMovementListMeta,
    MoneyMovementHistoryMeta,
    MetadataPatchRequestInput,
    MetadataPatchRequest
} from '../declarations/types-48.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { UpdatePayoutDestinationRequestInput } from '../declarations/types-83.js';
export type { DisputesAcceptParams } from '../declarations/types-27.js';
export { makeMetadataPatchRequest, makeMoneyValue } from '../declarations/types-96.js';
export { makeUpdatePayoutDestinationRequest } from '../declarations/types-102.js';
export interface PayoutDestinationsResource {
    /**
 * Archives the payout destination and returns it with `status: archived`. It stays readable by ID.
 * You can't delete the active default destination; make another destination the default with
 * `client.payoutSettings.update` first. Safe to retry with the same idempotency key. When
 * payments_account.owner is merchant, this operation returns 409 ACTION_NOT_ALLOWED with reason
 * managed_externally. Manage it in the payment provider's dashboard.
 *
 * `DELETE /v1/payout-destinations/{payout_destination_id}`
 * @param payout_destination_id Flint payout destination ID. Must be a valid ID with prefix pdest_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/money-movement#deletePayoutDestination
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.payoutDestinations.delete("pdest_01KEZF7C00M55HZDZXZP6YVE6B", {}, { idempotencyKey:
 * idempotencyKey })
 */
    delete(payout_destination_id: InputValue<string>, params?: PayoutDestinationsDeleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<PayoutDestination, PayoutDestinationResponse>>;
    /**
 * Returns one payout destination by ID. When payments_account.owner is merchant, this operation
 * returns 409 ACTION_NOT_ALLOWED with reason managed_externally. Manage it in the payment
 * provider's dashboard.
 *
 * `GET /v1/payout-destinations/{payout_destination_id}`
 * @param payout_destination_id Flint payout destination ID. Must be a valid ID with prefix pdest_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/money-movement#getPayoutDestination
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.payoutDestinations.get("pdest_01KEZF7C00M55HZDZXZP6YVE6B")
 */
    get(payout_destination_id: InputValue<string>, params?: PayoutDestinationsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<PayoutDestination, PayoutDestinationResponse>>;
    /**
 * Returns a paginated list of payout destinations available to the authenticated merchant. To add
 * or change a bank account after onboarding, the business owner verifies their identity in the
 * Dashboard and opens Balances, Payout methods. Enter bank details in the embedded form. When
 * payments_account.owner is merchant, this operation returns 409 ACTION_NOT_ALLOWED with reason
 * managed_externally. Manage it in the payment provider's dashboard. Default order: created_at
 * descending, then payout_destination_id descending.
 *
 * `GET /v1/payout-destinations`
 * @see https://developers.withflintpay.com/docs/api/money-movement#listPayoutDestinations
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.payoutDestinations.list()
 */
    list(params?: PayoutDestinationsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<PayoutDestinationListResponse, PayoutDestinationListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/money-movement#listPayoutDestinations
     */
    listPages(params?: PayoutDestinationsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<PayoutDestinationListResponse, PayoutDestinationListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/money-movement#listPayoutDestinations
     */
    listItems(params?: PayoutDestinationsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<PayoutDestination>;
    /**
 * Updates mutable metadata and settings for a payout destination. Safe to retry with the same
 * idempotency key. When payments_account.owner is merchant, this operation returns 409
 * ACTION_NOT_ALLOWED with reason managed_externally. Manage it in the payment provider's
 * dashboard.
 *
 * `PATCH /v1/payout-destinations/{payout_destination_id}`
 * @param payout_destination_id Flint payout destination ID. Must be a valid ID with prefix pdest_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/money-movement#updatePayoutDestination
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.payoutDestinations.update("pdest_01ARZ3NDEKTSV4RRFFQ69G5FAV", {metadata:
 * {accounting_reference: "settlement-001"}}, { idempotencyKey: idempotencyKey })
 */
    update(payout_destination_id: InputValue<string>, params: PayoutDestinationsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<PayoutDestination, PayoutDestinationResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly payoutDestinations: PayoutDestinationsResource;
}
