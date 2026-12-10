import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { LoyaltyProgram } from '../declarations/types-43.js';
import type {
    LoyaltyProgramListResponse,
    LoyaltyProgramResponse,
    LoyaltyProgramsCreateParams,
    LoyaltyProgramsDeleteParams,
    LoyaltyProgramsGetParams,
    LoyaltyProgramsListParams,
    LoyaltyProgramsUpdateParams
} from '../declarations/types-44.js';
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
    LoyaltyProgramsCreateParams,
    LoyaltyProgramResponse,
    LoyaltyProgramsDeleteParams,
    LoyaltyProgramsGetParams,
    LoyaltyProgramsListParams,
    LoyaltyProgramListResponse,
    LoyaltyProgramsUpdateParams,
    LoyaltySpendEarningRuleCreateRequestInput,
    LoyaltySpendEarningRule
} from '../declarations/types-44.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type {
    LoyaltyProgram,
    LoyaltyEarningRuleCreateRequestInput,
    LoyaltyEarningScheduleRequestInput,
    LoyaltyOrderEarningRuleCreateRequestInput,
    LoyaltyItemEarningRuleCreateRequestInput,
    LoyaltyEnrollmentEarningRuleCreateRequestInput,
    LoyaltyPointsNameRequestInput,
    LoyaltyEarningRule,
    LoyaltyOrderEarningRule,
    LoyaltyItemEarningRule,
    LoyaltyEnrollmentEarningRule,
    LoyaltyPointsName,
    LoyaltyEarningRuleUpdateRequestInput,
    LoyaltyOrderEarningRuleUpdateRequestInput,
    LoyaltyItemEarningRuleUpdateRequestInput,
    LoyaltyEnrollmentEarningRuleUpdateRequestInput,
    LoyaltyAccountsDeleteParams
} from '../declarations/types-43.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { CreateLoyaltyProgramRequestInput } from '../declarations/types-12.js';
export type {
    PromotionRuleGroupRequestInput,
    PromotionRuleRequestInput,
    PromotionRuleValueRequestInput,
    PromotionRuleGroup,
    PromotionRule,
    PromotionRuleValue,
    PromotionSchedule
} from '../declarations/types-64.js';
export type {
    MoneyValueInput,
    MetadataRequestInput,
    MoneyValue,
    MetadataMap,
    MetadataPatchRequestInput,
    MetadataPatchRequest
} from '../declarations/types-48.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { UpdateLoyaltyProgramRequestInput } from '../declarations/types-82.js';
export type { LoyaltySpendEarningRuleUpdateRequestInput } from '../declarations/types-45.js';
export type { DisputesAcceptParams } from '../declarations/types-27.js';
export { makeCreateLoyaltyProgramRequest } from '../declarations/types-90.js';
export {
    makeLoyaltyEarningRuleCreateRequest,
    makeLoyaltyEarningRuleUpdateRequest,
    makeLoyaltyEarningScheduleRequest,
    makeLoyaltyEnrollmentEarningRuleCreateRequest,
    makeLoyaltyEnrollmentEarningRuleUpdateRequest,
    makeLoyaltyItemEarningRuleCreateRequest,
    makeLoyaltyItemEarningRuleUpdateRequest,
    makeLoyaltyOrderEarningRuleCreateRequest,
    makeLoyaltyOrderEarningRuleUpdateRequest,
    makeLoyaltyPointsNameRequest,
    makeLoyaltySpendEarningRuleCreateRequest,
    makeLoyaltySpendEarningRuleUpdateRequest
} from '../declarations/types-95.js';
export { makeMetadataPatchRequest, makeMetadataRequest, makeMoneyValue } from '../declarations/types-96.js';
export { makePromotionRuleGroupRequest, makePromotionRuleRequest, makePromotionRuleValueRequest } from '../declarations/types-98.js';
export { makeUpdateLoyaltyProgramRequest } from '../declarations/types-101.js';
export interface LoyaltyProgramsResource {
    /**
 * Creates the environment's loyalty program. A program starts active unless you send inactive.
 * Archive any existing program before creating another.
 *
 * `POST /v1/loyalty-programs`
 * @see https://developers.withflintpay.com/docs/api/loyalty-programs#createLoyaltyProgram
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.loyaltyPrograms.create({name: "example"}, { idempotencyKey: idempotencyKey })
 */
    create(params: LoyaltyProgramsCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<LoyaltyProgram, LoyaltyProgramResponse>>;
    /**
 * Permanently archives an inactive program and freezes its members' balances. Their accounts stay
 * readable. Existing holds still resolve. To pause an active program, set status to inactive
 * first. A replacement program starts with no accounts.
 *
 * `DELETE /v1/loyalty-programs/{loyalty_program_id}`
 * @param loyalty_program_id Flint loyalty resource ID. Must be a valid ID with prefix lyp_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/loyalty-programs#deleteLoyaltyProgram
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.loyaltyPrograms.delete("lyp_01KEZF7C0083JRQXG1X4BTTXX3", {}, { idempotencyKey:
 * idempotencyKey })
 */
    delete(loyalty_program_id: InputValue<string>, params?: LoyaltyProgramsDeleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<LoyaltyProgram, LoyaltyProgramResponse>>;
    /**
 * Returns a program and its earning rules. Archived programs remain readable by ID.
 *
 * `GET /v1/loyalty-programs/{loyalty_program_id}`
 * @param loyalty_program_id Flint loyalty resource ID. Must be a valid ID with prefix lyp_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/loyalty-programs#getLoyaltyProgram
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.loyaltyPrograms.get("lyp_01KEZF7C0083JRQXG1X4BTTXX3")
 */
    get(loyalty_program_id: InputValue<string>, params?: LoyaltyProgramsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<LoyaltyProgram, LoyaltyProgramResponse>>;
    /**
 * Lists loyalty programs. Archived programs appear only when status includes archived. Default
 * order: created_at descending, then loyalty_program_id descending.
 *
 * `GET /v1/loyalty-programs`
 * @see https://developers.withflintpay.com/docs/api/loyalty-programs#listLoyaltyPrograms
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.loyaltyPrograms.list()
 */
    list(params?: LoyaltyProgramsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<LoyaltyProgramListResponse, LoyaltyProgramListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/loyalty-programs#listLoyaltyPrograms
     */
    listPages(params?: LoyaltyProgramsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<LoyaltyProgramListResponse, LoyaltyProgramListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/loyalty-programs#listLoyaltyPrograms
     */
    listItems(params?: LoyaltyProgramsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<LoyaltyProgram>;
    /**
 * Edits settings, pauses or resumes the program, or replaces its earning rules. Send
 * expected_version when replacing earning_rules. Pausing stops new earning and reward
 * applications. Clawbacks and holds already taken still resolve.
 *
 * `PATCH /v1/loyalty-programs/{loyalty_program_id}`
 * @param loyalty_program_id Flint loyalty resource ID. Must be a valid ID with prefix lyp_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/loyalty-programs#updateLoyaltyProgram
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.loyaltyPrograms.update("lyp_01KEZF7C0083JRQXG1X4BTTXX3", {automatic_enrollment_enabled:
 * true}, { idempotencyKey: idempotencyKey })
 */
    update(loyalty_program_id: InputValue<string>, params: LoyaltyProgramsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<LoyaltyProgram, LoyaltyProgramResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly loyaltyPrograms: LoyaltyProgramsResource;
}
