import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type {
    LoyaltyAccount,
    LoyaltyAccountListResponse,
    LoyaltyAccountResponse,
    LoyaltyAccountsCreateParams,
    LoyaltyAccountsDeleteParams,
    LoyaltyAccountsGetParams,
    LoyaltyAccountsListParams,
    LoyaltyAccountsUpdateParams
} from '../declarations/types-43.js';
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
    LoyaltyAccountsCreateParams,
    LoyaltyAccount,
    LoyaltyAccountResponse,
    LoyaltyAccountsDeleteParams,
    LoyaltyAccountsGetParams,
    LoyaltyAccountsListParams,
    LoyaltyAccountListResponse,
    LoyaltyAccountsUpdateParams
} from '../declarations/types-43.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { CreateLoyaltyAccountRequestInput } from '../declarations/types-12.js';
export type { MetadataRequestInput, MetadataMap, MoneyValue, MetadataPatchRequestInput, MetadataPatchRequest } from '../declarations/types-48.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { UpdateLoyaltyAccountRequestInput } from '../declarations/types-82.js';
export type { DisputesAcceptParams } from '../declarations/types-27.js';
export { makeCreateLoyaltyAccountRequest } from '../declarations/types-90.js';
export { makeMetadataPatchRequest, makeMetadataRequest, makeMoneyValue } from '../declarations/types-96.js';
export { makeUpdateLoyaltyAccountRequest } from '../declarations/types-101.js';
export interface LoyaltyAccountsResource {
    /**
 * Enrolls a customer in an active or inactive program. Eligible enrollment bonuses post only with
 * the customer's first account for the program.
 *
 * `POST /v1/loyalty-accounts`
 * @see https://developers.withflintpay.com/docs/api/loyalty-accounts#createLoyaltyAccount
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.loyaltyAccounts.create({customer_id: "cus_01KEZF7C006X9JK6NZNA2SM9XD",
 * loyalty_program_id: "lyp_01KEZF7C0083JRQXG1X4BTTXX3"}, { idempotencyKey: idempotencyKey })
 */
    create(params: LoyaltyAccountsCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<LoyaltyAccount, LoyaltyAccountResponse>>;
    /**
 * Permanently closes the account and forfeits its available points. Points held for a payment in
 * progress stay reserved until the payment resolves. The merchant can enroll the customer again
 * with a new account.
 *
 * `DELETE /v1/loyalty-accounts/{loyalty_account_id}`
 * @param loyalty_account_id Flint loyalty resource ID. Must be a valid ID with prefix lya_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/loyalty-accounts#deleteLoyaltyAccount
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.loyaltyAccounts.delete("lya_01KEZF7C00RBTT7GJAWBT2GDH2", {}, { idempotencyKey:
 * idempotencyKey })
 */
    delete(loyalty_account_id: InputValue<string>, params?: LoyaltyAccountsDeleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<LoyaltyAccount, LoyaltyAccountResponse>>;
    /**
 * Returns an account's balance, points reserved for payments in progress, and points available to
 * spend. Archived accounts remain readable by ID.
 *
 * `GET /v1/loyalty-accounts/{loyalty_account_id}`
 * @param loyalty_account_id Flint loyalty resource ID. Must be a valid ID with prefix lya_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/loyalty-accounts#getLoyaltyAccount
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.loyaltyAccounts.get("lya_01KEZF7C00RBTT7GJAWBT2GDH2")
 */
    get(loyalty_account_id: InputValue<string>, params?: LoyaltyAccountsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<LoyaltyAccount, LoyaltyAccountResponse>>;
    /**
 * Lists loyalty accounts, newest first. Use customer_id to find a customer's accounts. Archived
 * accounts appear only when status includes archived. Default order: created_at descending, then
 * loyalty_account_id descending.
 *
 * `GET /v1/loyalty-accounts`
 * @see https://developers.withflintpay.com/docs/api/loyalty-accounts#listLoyaltyAccounts
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.loyaltyAccounts.list()
 */
    list(params?: LoyaltyAccountsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<LoyaltyAccountListResponse, LoyaltyAccountListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/loyalty-accounts#listLoyaltyAccounts
     */
    listPages(params?: LoyaltyAccountsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<LoyaltyAccountListResponse, LoyaltyAccountListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/loyalty-accounts#listLoyaltyAccounts
     */
    listItems(params?: LoyaltyAccountsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<LoyaltyAccount>;
    /**
 * Pauses or resumes an account, or updates its metadata. An inactive account earns no points from
 * orders and cannot apply a new reward. Existing holds still resolve, and API postings are
 * accepted.
 *
 * `PATCH /v1/loyalty-accounts/{loyalty_account_id}`
 * @param loyalty_account_id Flint loyalty resource ID. Must be a valid ID with prefix lya_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/loyalty-accounts#updateLoyaltyAccount
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.loyaltyAccounts.update("lya_01KEZF7C00RBTT7GJAWBT2GDH2", {expected_version: 2, status:
 * "inactive"}, { idempotencyKey: idempotencyKey })
 */
    update(loyalty_account_id: InputValue<string>, params: LoyaltyAccountsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<LoyaltyAccount, LoyaltyAccountResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly loyaltyAccounts: LoyaltyAccountsResource;
}
