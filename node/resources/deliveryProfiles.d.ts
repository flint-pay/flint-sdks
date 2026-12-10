import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type {
    DeliveryProfile,
    DeliveryProfileAssignment,
    DeliveryProfileAssignmentResponse,
    DeliveryProfileListResponse,
    DeliveryProfileResponse,
    DeliveryProfilesAssignToUnconfiguredParams,
    DeliveryProfilesCreateParams
} from '../declarations/types-23.js';
import type {
    DeliveryProfilesDeleteParams,
    DeliveryProfilesGetParams,
    DeliveryProfilesListParams,
    DeliveryProfilesUpdateParams
} from '../declarations/types-24.js';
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
    DeliveryProfilesAssignToUnconfiguredParams,
    DeliveryProfileAssignment,
    DeliveryProfileAssignmentResponse,
    DeliveryProfilesCreateParams,
    DeliveryProfile,
    DeliveryProfileResponse,
    DeliveryProfileListResponse,
    DeliveryProfileUnconfiguredAssignment,
    DeliveryProfileConfigurationRequestInput,
    DeliveryProfileOriginPolicyRequestInput,
    DeliveryProfileOriginPolicyInputFixedLocationInput,
    DeliveryProfileOriginPolicyInputInventoryRoutingInput,
    DeliveryProfileOriginPolicyInputMethodOriginInput,
    DeliveryProfileConfigurationInputNoneInput,
    DeliveryProfileConfigurationInputRequiredInput,
    DeliveryProfileConfigurationInputQuoteInput,
    DeliveryProfileConfigurationInputManualInput,
    DeliveryProfileConfiguration,
    DeliveryProfileOriginPolicy,
    DeliveryProfileDiagnostics
} from '../declarations/types-23.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type {
    DeliveryProfilesDeleteParams,
    DeliveryProfilesGetParams,
    DeliveryProfilesListParams,
    DeliveryProfilesUpdateParams
} from '../declarations/types-24.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AssignToUnconfiguredDeliveryProfileRequestInput, AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { MoneyValue, MetadataRequestInput, MetadataMap, MetadataPatchRequestInput, MetadataPatchRequest } from '../declarations/types-48.js';
export type { CreateDeliveryProfileRequestInput } from '../declarations/types-10.js';
export type { UpdateDeliveryProfileRequestInput } from '../declarations/types-82.js';
export type { DeliveryLocationSetsDeleteParams } from '../declarations/types-21.js';
export { makeAssignToUnconfiguredDeliveryProfileRequest } from '../declarations/types-87.js';
export { makeCreateDeliveryProfileRequest } from '../declarations/types-89.js';
export {
    makeDeliveryProfileConfigurationInputManual,
    makeDeliveryProfileConfigurationInputNone,
    makeDeliveryProfileConfigurationInputQuote,
    makeDeliveryProfileConfigurationInputRequired,
    makeDeliveryProfileConfigurationRequest,
    makeDeliveryProfileOriginPolicyInputFixedLocation,
    makeDeliveryProfileOriginPolicyInputInventoryRouting,
    makeDeliveryProfileOriginPolicyInputMethodOrigin,
    makeDeliveryProfileOriginPolicyRequest
} from '../declarations/types-93.js';
export { makeMetadataPatchRequest, makeMetadataRequest, makeMoneyValue } from '../declarations/types-96.js';
export { makeUpdateDeliveryProfileRequest } from '../declarations/types-101.js';
export interface DeliveryProfilesResource {
    /**
 * Assigns this active delivery profile to physical product variants and bundle components that
 * don't have one. Flint accepts the request with `202`, then assigns the profile in batches after
 * responding. To know when it's done, poll `client.deliveryProfiles.get`, waiting at least
 * `Retry-After` seconds between reads, until `unconfigured_assignment.status` is `completed`,
 * `canceled`, or `failed`. Each item keeps `delivery_configuration_status` `action_required` until
 * its batch commits, and each batch sends the `updated` events of the variants, products, and
 * bundles it changes. An item that gets a profile from another write first keeps it. A newer
 * assignment takes over from one still running, and the earlier one becomes `canceled` with
 * `cancellation_reason` `superseded`. If the profile is archived before the assignment finishes,
 * it becomes `canceled` with `cancellation_reason` `delivery_profile_archived` and the remaining
 * items stay unconfigured.
 *
 * `POST /v1/delivery-profiles/{delivery_profile_id}/assign-to-unconfigured`
 * @param delivery_profile_id Flint delivery profile ID. Must be a valid ID with prefix dprof_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/delivery-configuration#assignToUnconfiguredDeliveryProfile
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.deliveryProfiles.assignToUnconfigured("dprof_01KEZF7C0020J13FQYNY9854R0", undefined, {
 * idempotencyKey: idempotencyKey })
 */
    assignToUnconfigured(delivery_profile_id: InputValue<string>, params?: DeliveryProfilesAssignToUnconfiguredParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<DeliveryProfileAssignment, DeliveryProfileAssignmentResponse>>;
    /**
 * Delivery profiles define reusable delivery rules assigned to catalog obligations. Creation
 * publishes immutable revision 1. It starts active.
 *
 * `POST /v1/delivery-profiles`
 * @see https://developers.withflintpay.com/docs/api/delivery-configuration#createDeliveryProfile
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.deliveryProfiles.create({configuration: {requirement: "none"}, name: "Standard
 * delivery"}, { idempotencyKey: idempotencyKey })
 */
    create(params: DeliveryProfilesCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<DeliveryProfile, DeliveryProfileResponse>>;
    /**
 * Retires the delivery profile. Product variants, bundle components, or a catalog default that
 * still use the profile block deletion: the request returns 409 RESOURCE_IN_USE with the blocking
 * references. Assign those items to another delivery profile first. The retired resource remains
 * available by ID for historical records. Deleting an already archived resource returns it without
 * changing its version or repeating effects.
 *
 * `DELETE /v1/delivery-profiles/{delivery_profile_id}`
 * @param delivery_profile_id Flint delivery profile ID. Must be a valid ID with prefix dprof_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/delivery-configuration#deleteDeliveryProfile
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.deliveryProfiles.delete("dprof_01KEZF7C0020J13FQYNY9854R0", {}, { idempotencyKey:
 * idempotencyKey })
 */
    delete(delivery_profile_id: InputValue<string>, params?: DeliveryProfilesDeleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<DeliveryProfile, DeliveryProfileResponse>>;
    /**
 * Returns the current revision and lifecycle state for one delivery profile.
 *
 * `GET /v1/delivery-profiles/{delivery_profile_id}`
 * @param delivery_profile_id Flint delivery profile ID. Must be a valid ID with prefix dprof_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/delivery-configuration#getDeliveryProfile
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.deliveryProfiles.get("dprof_01KEZF7C0020J13FQYNY9854R0")
 */
    get(delivery_profile_id: InputValue<string>, params?: DeliveryProfilesGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<DeliveryProfile, DeliveryProfileResponse>>;
    /**
 * Returns delivery profiles in a stable, cursor-paginated order. Archived resources are excluded
 * by default. Default order: created_at ascending, then delivery_profile_id ascending.
 *
 * `GET /v1/delivery-profiles`
 * @see https://developers.withflintpay.com/docs/api/delivery-configuration#listDeliveryProfiles
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.deliveryProfiles.list()
 */
    list(params?: DeliveryProfilesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<DeliveryProfileListResponse, DeliveryProfileListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/delivery-configuration#listDeliveryProfiles
     */
    listPages(params?: DeliveryProfilesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<DeliveryProfileListResponse, DeliveryProfileListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/delivery-configuration#listDeliveryProfiles
     */
    listItems(params?: DeliveryProfilesListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<DeliveryProfile>;
    /**
 * Sparsely updates mutable fields. Send is_default true to make this active profile the physical
 * catalog default, together with any other mutable fields in one atomic update. Sending only
 * is_default true for the current default leaves its version unchanged and emits no events. A
 * request that carries configuration publishes a new immutable revision, even when its values are
 * unchanged, and requires expected_version. Other fields advance version and keep the current
 * revision. Archived resources can't be changed; create a new resource instead.
 *
 * `PATCH /v1/delivery-profiles/{delivery_profile_id}`
 * @param delivery_profile_id Flint delivery profile ID. Must be a valid ID with prefix dprof_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/delivery-configuration#updateDeliveryProfile
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.deliveryProfiles.update("dprof_01ARZ3NDEKTSV4RRFFQ69G5FAV", {name: "Standard delivery"},
 * { idempotencyKey: idempotencyKey })
 */
    update(delivery_profile_id: InputValue<string>, params: DeliveryProfilesUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<DeliveryProfile, DeliveryProfileResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly deliveryProfiles: DeliveryProfilesResource;
}
