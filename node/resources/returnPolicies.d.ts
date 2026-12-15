import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { CreateReturnPolicyResponse } from '../declarations/types-14.js';
import type { DeleteReturnPolicyResponse } from '../declarations/types-19.js';
import type { GetReturnPolicyResponse, GetReturnPolicyRevisionResponse } from '../declarations/types-30.js';
import type { ListReturnPoliciesResponse } from '../declarations/types-42.js';
import type { ListReturnPolicyRevisionsResponse } from '../declarations/types-43.js';
import type { PublishReturnPolicyRevisionResponse } from '../declarations/types-65.js';
import type { RequestOptions } from '../declarations/types-67.js';
import type {
    ReturnPoliciesCreateParams,
    ReturnPoliciesCreateRevisionParams,
    ReturnPoliciesDeleteParams,
    ReturnPoliciesGetParams,
    ReturnPoliciesGetRevisionParams,
    ReturnPoliciesListParams,
    ReturnPoliciesListRevisionsParams,
    ReturnPoliciesUpdateParams,
    ReturnPolicy
} from '../declarations/types-69.js';
import type { ReturnPolicyRevision } from '../declarations/types-70.js';
import type { UpdateReturnPolicyResponse } from '../declarations/types-84.js';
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
    ReturnPoliciesCreateParams,
    ReturnPolicy,
    ReturnPoliciesCreateRevisionParams,
    ReturnPoliciesDeleteParams,
    ReturnPoliciesGetParams,
    ReturnPoliciesGetRevisionParams,
    ReturnPoliciesListParams,
    ReturnPoliciesListRevisionsParams,
    ReturnPoliciesUpdateParams
} from '../declarations/types-69.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type { CreateReturnPolicyResponse, CreateReturnPolicyRequestInput } from '../declarations/types-14.js';
export type {
    PublishReturnPolicyRevisionResponse,
    PublishReturnPolicyRevisionRequestInput,
    ReadinessMerchantAccountSession
} from '../declarations/types-65.js';
export type { DeleteReturnPolicyResponse } from '../declarations/types-19.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { GetReturnPolicyResponse, GetReturnPolicyRevisionResponse } from '../declarations/types-30.js';
export type {
    ReturnPolicyRevision,
    ReturnPolicyRevisionRequestInput,
    ReturnPolicyScopeRequestInput,
    ReturnPolicyScopeAllRequestInput,
    ReturnPolicyScopeIncludeRequestInput,
    ReturnPolicyRevisionInputIneligibleInput,
    ReturnPolicyRevisionInputReturnableInput,
    ReturnPolicyScope,
    ReturnPolicyScopeAll,
    ReturnPolicyScopeInclude
} from '../declarations/types-70.js';
export type { ListReturnPoliciesResponse } from '../declarations/types-42.js';
export type { ListReturnPolicyRevisionsResponse } from '../declarations/types-43.js';
export type { UpdateReturnPolicyResponse, UpdateReturnPolicyRequestInput } from '../declarations/types-84.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { MetadataRequestInput, MetadataMap, MetadataPatchRequestInput, MetadataPatchRequest } from '../declarations/types-48.js';
export type {
    ReturnRestockingFeePolicyRequestInput,
    ReturnShippingPolicyRequestInput,
    ReturnWindowRequestInput,
    ReturnRestockingFeePolicy,
    ReturnShippingPolicy,
    ReturnWindow
} from '../declarations/types-71.js';
export type { MoneyValueInput, NextAction, MoneyValue } from '../declarations/types-49.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning, ResourceReference } from '../declarations/types-68.js';
export type { DisputesAcceptParams } from '../declarations/types-27.js';
export { makeCreateReturnPolicyRequest } from '../declarations/types-91.js';
export { makeMetadataPatchRequest, makeMetadataRequest, makeMoneyValue } from '../declarations/types-96.js';
export { makePublishReturnPolicyRevisionRequest } from '../declarations/types-98.js';
export {
    makeReturnPolicyRevisionInputIneligible,
    makeReturnPolicyRevisionInputReturnable,
    makeReturnPolicyRevisionRequest,
    makeReturnPolicyScopeAllRequest,
    makeReturnPolicyScopeIncludeRequest,
    makeReturnPolicyScopeRequest
} from '../declarations/types-99.js';
export { makeReturnRestockingFeePolicyRequest, makeReturnShippingPolicyRequest, makeReturnWindowRequest } from '../declarations/types-100.js';
export { makeUpdateReturnPolicyRequest } from '../declarations/types-102.js';
export interface ReturnPoliciesResource {
    /**
 * Create a Return policy with its first revision. The policy ID is stable across revisions, and
 * each published revision is immutable. Creating a policy requires commerce.refunds.write if the
 * merchant has or would gain an active policy with an automatic refund or store-credit outcome, or
 * the first revision itself can automatically approve and pay out a return.
 *
 * `POST /v1/return-policies`
 * @see https://developers.withflintpay.com/docs/api/return-policies#createReturnPolicy
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returnPolicies.create({name: "example", revision: {eligibility_result: "ineligible",
 * priority: 0, scope: {match_type: "all"}, ineligibility_reason: "final_sale"}}, { idempotencyKey:
 * idempotencyKey })
 */
    create(params: ReturnPoliciesCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnPolicy, CreateReturnPolicyResponse>>;
    /**
 * Publish a new immutable Return policy revision while preserving the stable policy identity. Send
 * the policy's current version as expected_version to reject a concurrent policy edit or publish.
 * Publishing a revision requires commerce.refunds.write if the merchant has or would gain an
 * active policy with an automatic refund or store-credit outcome, or the revision itself can
 * automatically approve and pay out a return.
 *
 * `POST /v1/return-policies/{return_policy_id}/revisions`
 * @param return_policy_id Flint return policy id. Must be a valid ID with prefix rpol_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-policies#createReturnPolicyRevision
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returnPolicies.createRevision("rpol_01KEZF7C00H8C042BEK6HBRANX",
 * {expected_return_policy_version: 1, revision: {eligibility_result: "ineligible", priority: 0,
 * scope: {match_type: "all"}, ineligibility_reason: "final_sale"}}, { idempotencyKey:
 * idempotencyKey })
 */
    createRevision(return_policy_id: InputValue<string>, params: ReturnPoliciesCreateRevisionParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnPolicy, PublishReturnPolicyRevisionResponse>>;
    /**
 * Archive a Return policy so it is no longer evaluated or offered. Archiving is permanent.
 * Archiving a policy requires commerce.refunds.write if the merchant has an active policy with an
 * automatic refund or store-credit outcome.
 *
 * `DELETE /v1/return-policies/{return_policy_id}`
 * @param return_policy_id Flint return policy id. Must be a valid ID with prefix rpol_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-policies#deleteReturnPolicy
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returnPolicies.delete("rpol_01KEZF7C00H8C042BEK6HBRANX", {}, { idempotencyKey:
 * idempotencyKey })
 */
    delete(return_policy_id: InputValue<string>, params?: ReturnPoliciesDeleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnPolicy, DeleteReturnPolicyResponse>>;
    /**
 * Retrieve one Return policy. Supports expand for current_revision.
 *
 * `GET /v1/return-policies/{return_policy_id}`
 * @param return_policy_id Flint return policy id. Must be a valid ID with prefix rpol_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-policies#getReturnPolicy
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.returnPolicies.get("rpol_01KEZF7C00H8C042BEK6HBRANX")
 */
    get(return_policy_id: InputValue<string>, params?: ReturnPoliciesGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ReturnPolicy, GetReturnPolicyResponse>>;
    /**
 * Retrieve one immutable policy revision, including the exact rules a Return was evaluated against.
 *
 * `GET /v1/return-policies/{return_policy_id}/revisions/{return_policy_revision_id}`
 * @param return_policy_id Flint return policy id. Must be a valid ID with prefix rpol_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @param return_policy_revision_id Flint return policy revision id. Must be a valid ID with prefix
 * rpolv_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-policies#getReturnPolicyRevision
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.returnPolicies.getRevision("rpol_01KEZF7C00H8C042BEK6HBRANX",
 * "rpolv_01KEZF7C007AWH6P4QC14Q25TC")
 */
    getRevision(return_policy_id: InputValue<string>, return_policy_revision_id: InputValue<string>, params?: ReturnPoliciesGetRevisionParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ReturnPolicyRevision, GetReturnPolicyRevisionResponse>>;
    /**
 * List Return policies with their status. Include the current revision with
 * expand=current_revision. Default order: created_at descending, then return_policy_id descending.
 *
 * `GET /v1/return-policies`
 * @see https://developers.withflintpay.com/docs/api/return-policies#listReturnPolicies
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.returnPolicies.list()
 */
    list(params?: ReturnPoliciesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ListReturnPoliciesResponse, ListReturnPoliciesResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/return-policies#listReturnPolicies
     */
    listPages(params?: ReturnPoliciesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ListReturnPoliciesResponse, ListReturnPoliciesResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/return-policies#listReturnPolicies
     */
    listItems(params?: ReturnPoliciesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<ReturnPolicy>;
    /**
 * List every published revision of a Return policy. Default order: created_at descending, then
 * return_policy_revision_id descending.
 *
 * `GET /v1/return-policies/{return_policy_id}/revisions`
 * @param return_policy_id Flint return policy id. Must be a valid ID with prefix rpol_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-policies#listReturnPolicyRevisions
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.returnPolicies.listRevisions("rpol_01KEZF7C00H8C042BEK6HBRANX")
 */
    listRevisions(return_policy_id: InputValue<string>, params?: ReturnPoliciesListRevisionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ListReturnPolicyRevisionsResponse, ListReturnPolicyRevisionsResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/return-policies#listReturnPolicyRevisions
     */
    listRevisionsPages(return_policy_id: InputValue<string>, params?: ReturnPoliciesListRevisionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ListReturnPolicyRevisionsResponse, ListReturnPolicyRevisionsResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/return-policies#listReturnPolicyRevisions
     */
    listRevisionsItems(return_policy_id: InputValue<string>, params?: ReturnPoliciesListRevisionsParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<ReturnPolicyRevision>;
    /**
 * Update policy identity fields or set status to active or inactive. Rules live on revisions, so
 * changing a window, fee, or scope means publishing a new revision. Changing policy status
 * requires commerce.refunds.write if the merchant has or would gain an active policy with an
 * automatic refund or store-credit outcome.
 *
 * `PATCH /v1/return-policies/{return_policy_id}`
 * @param return_policy_id Flint return policy id. Must be a valid ID with prefix rpol_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/return-policies#updateReturnPolicy
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.returnPolicies.update("rpol_01ARZ3NDEKTSV4RRFFQ69G5FAV", {name: "Standard returns"}, {
 * idempotencyKey: idempotencyKey })
 */
    update(return_policy_id: InputValue<string>, params: ReturnPoliciesUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<ReturnPolicy, UpdateReturnPolicyResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly returnPolicies: ReturnPoliciesResource;
}
