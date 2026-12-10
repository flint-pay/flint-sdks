import type { WithResponseInfo } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { GiftCardImportAllowance, GiftCardImportAllowanceListResponse, GiftCardImportAllowancesListParams } from '../declarations/types-31.js';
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
export type { GiftCardImportAllowancesListParams, GiftCardImportAllowanceListResponse, GiftCardImportAllowance } from '../declarations/types-31.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { MoneyValue } from '../declarations/types-48.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export interface GiftCardImportAllowancesResource {
    /**
 * Lists approvals in the authenticated environment. Use the list to audit past approvals and check
 * how much import capacity an active allowance adds. Default order: created_at descending, then
 * gift_card_import_allowance_id descending.
 *
 * `GET /v1/gift-card-import-allowances`
 * @see https://developers.withflintpay.com/docs/api/gift-cards#listGiftCardImportAllowances
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.giftCardImportAllowances.list()
 */
    list(params?: GiftCardImportAllowancesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<GiftCardImportAllowanceListResponse, GiftCardImportAllowanceListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/gift-cards#listGiftCardImportAllowances
     */
    listPages(params?: GiftCardImportAllowancesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<GiftCardImportAllowanceListResponse, GiftCardImportAllowanceListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/gift-cards#listGiftCardImportAllowances
     */
    listItems(params?: GiftCardImportAllowancesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<GiftCardImportAllowance>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly giftCardImportAllowances: GiftCardImportAllowancesResource;
}
