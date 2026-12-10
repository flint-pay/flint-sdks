import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type {
    LoyaltyTransaction,
    LoyaltyTransactionListResponse,
    LoyaltyTransactionResponse,
    LoyaltyTransactionsCreateParams,
    LoyaltyTransactionsGetParams,
    LoyaltyTransactionsListParams
} from '../declarations/types-45.js';
import type { RequestOptions } from '../declarations/types-67.js';
import type { _SdkRequiredIdempotency, _SdkWithoutIdempotency } from '../declarations/types-86.js';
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
    LoyaltyTransactionsCreateParams,
    LoyaltyTransaction,
    LoyaltyTransactionResponse,
    LoyaltyTransactionsGetParams,
    LoyaltyTransactionsListParams,
    LoyaltyTransactionListResponse,
    LoyaltyTransactionEarning
} from '../declarations/types-45.js';
export type { _SdkRequiredIdempotency, _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { CreateLoyaltyTransactionRequestInput } from '../declarations/types-12.js';
export type { MetadataRequestInput, MetadataMap, MoneyValue } from '../declarations/types-48.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { DisputesAcceptParams } from '../declarations/types-27.js';
export { makeCreateLoyaltyTransactionRequest } from '../declarations/types-90.js';
export { makeMetadataRequest, makeMoneyValue } from '../declarations/types-96.js';
export interface LoyaltyTransactionsResource {
    /**
 * Posts a signed points change to an account. A redemption or a negative adjustment can use only
 * available points. An earn reversal can take the balance below zero. Reuse the same
 * Idempotency-Key when retrying this posting.
 *
 * `POST /v1/loyalty-transactions`
 * @see https://developers.withflintpay.com/docs/api/loyalty-transactions#createLoyaltyTransaction
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.loyaltyTransactions.create({loyalty_account_id: "lya_01KEZF7C00RBTT7GJAWBT2GDH2", points:
 * 42, transaction_type: "earn"}, { idempotencyKey: idempotencyKey })
 */
    create(params: LoyaltyTransactionsCreateParams, options: _SdkRequiredIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<LoyaltyTransaction, LoyaltyTransactionResponse>>;
    /**
 * Returns a posted points change by ID.
 *
 * `GET /v1/loyalty-transactions/{loyalty_transaction_id}`
 * @param loyalty_transaction_id Flint loyalty resource ID. Must be a valid ID with prefix lyt_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/loyalty-transactions#getLoyaltyTransaction
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.loyaltyTransactions.get("lyt_01KEZF7C00T5DD31YDX4MD4FSK")
 */
    get(loyalty_transaction_id: InputValue<string>, params?: LoyaltyTransactionsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<LoyaltyTransaction, LoyaltyTransactionResponse>>;
    /**
 * Lists the immutable ledger, newest first. Filter by account, customer, order, transaction type,
 * origin, or creation time. Default order: created_at descending, then loyalty_transaction_id
 * descending.
 *
 * `GET /v1/loyalty-transactions`
 * @see https://developers.withflintpay.com/docs/api/loyalty-transactions#listLoyaltyTransactions
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.loyaltyTransactions.list()
 */
    list(params?: LoyaltyTransactionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<LoyaltyTransactionListResponse, LoyaltyTransactionListResponse>>;
    /** Iterate pages lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/loyalty-transactions#listLoyaltyTransactions
     */
    listPages(params?: LoyaltyTransactionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<LoyaltyTransactionListResponse, LoyaltyTransactionListResponse>>;
    /** Iterate items lazily.
     * @see
     * https://developers.withflintpay.com/docs/api/loyalty-transactions#listLoyaltyTransactions
     */
    listItems(params?: LoyaltyTransactionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<LoyaltyTransaction>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly loyaltyTransactions: LoyaltyTransactionsResource;
}
