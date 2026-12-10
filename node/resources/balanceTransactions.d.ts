import type { WithResponseInfo, InputValue } from '../runtime.js';
import type {
    BalanceTransaction,
    BalanceTransactionListResponse,
    BalanceTransactionResponse,
    BalanceTransactionsGetParams,
    BalanceTransactionsListParams
} from '../declarations/types-1.js';
import type { ClientOptions } from '../declarations/types-8.js';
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
    BalanceTransactionsGetParams,
    BalanceTransaction,
    BalanceTransactionResponse,
    BalanceTransactionsListParams,
    BalanceTransactionListResponse,
    AuthMode,
    BalanceTransactionFeeDetail
} from '../declarations/types-1.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { Credentials } from '../declarations/types-16.js';
export type { MoneyValue, MoneyMovementListMeta, MoneyMovementHistoryMeta } from '../declarations/types-48.js';
export type { ExpandedOrderSummary } from '../declarations/types-28.js';
export type { CheckoutBuyerContact } from '../declarations/types-6.js';
export type { DeferredPromotion } from '../declarations/types-19.js';
export type { PricingAmounts } from '../declarations/types-61.js';
export type { OrderSettlementAmounts } from '../declarations/types-52.js';
export type { SettlementAmounts } from '../declarations/types-73.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export interface BalanceTransactionsResource {
    /**
 * Returns one balance transaction by ID, with optional related order expansion. For a
 * merchant-owned payments account, this ledger covers only Flint payments, refunds, and disputes,
 * with gross, the payment provider's fee, Flint's fee, and net. Payouts and activity from the
 * merchant's other integrations are excluded.
 *
 * `GET /v1/balance-transactions/{balance_transaction_id}`
 * @param balance_transaction_id Flint balance transaction ID. Must be a valid ID with prefix
 * btxn_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/money-movement#getBalanceTransaction
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.balanceTransactions.get("btxn_01KEZF7C00H1Z82CMFWWXMZGHZ")
 */
    get(balance_transaction_id: InputValue<string>, params?: BalanceTransactionsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<BalanceTransaction, BalanceTransactionResponse>>;
    /**
 * Returns a paginated ledger of balance-affecting transactions, including availability timing and
 * related public resources. For a merchant-owned payments account, the ledger covers only Flint
 * payments, refunds, and disputes, with gross, the payment provider's fee, Flint's fee, and net.
 * Payouts and activity from the merchant's other integrations are excluded. Default order:
 * occurred_at descending, then balance_transaction_id descending.
 *
 * `GET /v1/balance-transactions`
 * @see https://developers.withflintpay.com/docs/api/money-movement#listBalanceTransactions
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.balanceTransactions.list()
 */
    list(params?: BalanceTransactionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<BalanceTransactionListResponse, BalanceTransactionListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/money-movement#listBalanceTransactions
     */
    listPages(params?: BalanceTransactionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<BalanceTransactionListResponse, BalanceTransactionListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/money-movement#listBalanceTransactions
     */
    listItems(params?: BalanceTransactionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<BalanceTransaction>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly balanceTransactions: BalanceTransactionsResource;
}
