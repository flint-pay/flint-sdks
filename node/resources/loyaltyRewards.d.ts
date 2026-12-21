import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { LoyaltyReward, LoyaltyRewardListResponse } from '../declarations/types-44.js';
import type {
    LoyaltyRewardResponse,
    LoyaltyRewardsCreateParams,
    LoyaltyRewardsDeleteParams,
    LoyaltyRewardsGetParams,
    LoyaltyRewardsListParams,
    LoyaltyRewardsUpdateParams
} from '../declarations/types-45.js';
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
    LoyaltyRewardsCreateParams,
    LoyaltyRewardResponse,
    LoyaltyRewardsDeleteParams,
    LoyaltyRewardsGetParams,
    LoyaltyRewardsListParams,
    LoyaltyRewardsUpdateParams
} from '../declarations/types-45.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type {
    LoyaltyReward,
    LoyaltyRewardListResponse,
    LoyaltyRewardDiscountRequestInput,
    LoyaltyRewardApplicationMethodRequestInput,
    LoyaltyRewardPercentOffMethodRequestInput,
    LoyaltyRewardAmountOffMethodRequestInput,
    LoyaltyRewardBuyXGetYMethodRequestInput,
    LoyaltyRewardDiscount,
    LoyaltyRewardApplicationMethod,
    LoyaltyRewardPercentOffMethod,
    LoyaltyRewardAmountOffMethod,
    LoyaltyRewardBuyXGetYMethod
} from '../declarations/types-44.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { CreateLoyaltyRewardRequestInput } from '../declarations/types-12.js';
export type {
    PromotionRuleGroupRequestInput,
    PromotionRuleRequestInput,
    PromotionRuleValueRequestInput,
    PromotionRuleGroup,
    PromotionRule,
    PromotionRuleValue
} from '../declarations/types-64.js';
export type { MoneyValueInput, MoneyValue, NextAction } from '../declarations/types-49.js';
export type { MetadataRequestInput, MetadataMap, MetadataPatchRequestInput, MetadataPatchRequest } from '../declarations/types-48.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning, ResourceReference } from '../declarations/types-68.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { UpdateLoyaltyRewardRequestInput } from '../declarations/types-83.js';
export type { LoyaltyAccountsDeleteParams } from '../declarations/types-43.js';
export type { DisputesAcceptParams } from '../declarations/types-28.js';
export { makeCreateLoyaltyRewardRequest } from '../declarations/types-90.js';
export {
    makeLoyaltyRewardAmountOffMethodRequest,
    makeLoyaltyRewardApplicationMethodRequest,
    makeLoyaltyRewardBuyXGetYMethodRequest,
    makeLoyaltyRewardDiscountRequest,
    makeLoyaltyRewardPercentOffMethodRequest,
    makeMetadataPatchRequest,
    makeMetadataRequest,
    makeMoneyValue
} from '../declarations/types-96.js';
export { makePromotionRuleGroupRequest, makePromotionRuleRequest, makePromotionRuleValueRequest } from '../declarations/types-99.js';
export { makeUpdateLoyaltyRewardRequest } from '../declarations/types-102.js';
export interface LoyaltyRewardsResource {
    /**
 * Adds a reward to an active or inactive program. A program can have up to 50 active or inactive
 * rewards.
 *
 * `POST /v1/loyalty-rewards`
 * @see https://developers.withflintpay.com/docs/api/loyalty-rewards#createLoyaltyReward
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.loyaltyRewards.create({loyalty_program_id: "lyp_01KEZF7C0083JRQXG1X4BTTXX3", name:
 * "example", points_cost: 1, type: "discount", discount: {application_method: {type:
 * "percent_off", percent_off: 1}}}, { idempotencyKey: idempotencyKey })
 */
    create(params: LoyaltyRewardsCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<LoyaltyReward, LoyaltyRewardResponse>>;
    /**
 * Permanently retires a reward from the catalog. Discounts already on orders keep the deal and
 * points cost recorded when the reward was applied.
 *
 * `DELETE /v1/loyalty-rewards/{loyalty_reward_id}`
 * @param loyalty_reward_id Flint loyalty resource ID. Must be a valid ID with prefix lyr_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/loyalty-rewards#deleteLoyaltyReward
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.loyaltyRewards.delete("lyr_01KEZF7C00GZKT1QDMQAHRE08N", {}, { idempotencyKey:
 * idempotencyKey })
 */
    delete(loyalty_reward_id: InputValue<string>, params?: LoyaltyRewardsDeleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<LoyaltyReward, LoyaltyRewardResponse>>;
    /**
 * Returns the current reward settings. Archived rewards remain readable by ID.
 *
 * `GET /v1/loyalty-rewards/{loyalty_reward_id}`
 * @param loyalty_reward_id Flint loyalty resource ID. Must be a valid ID with prefix lyr_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/loyalty-rewards#getLoyaltyReward
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.loyaltyRewards.get("lyr_01KEZF7C00GZKT1QDMQAHRE08N")
 */
    get(loyalty_reward_id: InputValue<string>, params?: LoyaltyRewardsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<LoyaltyReward, LoyaltyRewardResponse>>;
    /**
 * Lists rewards across programs. Filter by program ID or status. Archived rewards appear only when
 * status includes archived. Default order: created_at descending, then loyalty_reward_id
 * descending.
 *
 * `GET /v1/loyalty-rewards`
 * @see https://developers.withflintpay.com/docs/api/loyalty-rewards#listLoyaltyRewards
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.loyaltyRewards.list()
 */
    list(params?: LoyaltyRewardsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<LoyaltyRewardListResponse, LoyaltyRewardListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/loyalty-rewards#listLoyaltyRewards
     */
    listPages(params?: LoyaltyRewardsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<LoyaltyRewardListResponse, LoyaltyRewardListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/loyalty-rewards#listLoyaltyRewards
     */
    listItems(params?: LoyaltyRewardsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<LoyaltyReward>;
    /**
 * Edits an active or inactive reward on an unarchived program. Send expected_version when
 * replacing the whole discount. Changing a reward leaves discounts already on orders as they were
 * when applied.
 *
 * `PATCH /v1/loyalty-rewards/{loyalty_reward_id}`
 * @param loyalty_reward_id Flint loyalty resource ID. Must be a valid ID with prefix lyr_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/loyalty-rewards#updateLoyaltyReward
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.loyaltyRewards.update("lyr_01KEZF7C00GZKT1QDMQAHRE08N", {description: "example"}, {
 * idempotencyKey: idempotencyKey })
 */
    update(loyalty_reward_id: InputValue<string>, params: LoyaltyRewardsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<LoyaltyReward, LoyaltyRewardResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly loyaltyRewards: LoyaltyRewardsResource;
}
