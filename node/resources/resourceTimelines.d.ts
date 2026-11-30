import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { RequestOptions, ResourceTimeline, ResourceTimelineResponse } from '../declarations/types-64.js';
import type { ResourceTimelinesGetParams } from '../declarations/types-65.js';
import type { _SdkWithoutIdempotency } from '../declarations/types-83.js';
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
    ResourceTimelinesGetParams,
    ResourceTimelineWebhookEventEntry,
    ReturnActor,
    ResponseMeta,
    ResponseWarning
} from '../declarations/types-65.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-83.js';
export type {
    RequestOptions,
    ResourceTimeline,
    ResourceTimelineResponse,
    ResourceTimelineEntry,
    ResourceTimelineAPIRequestEntry,
    ResourceReference,
    ResourceTimelineFieldChange,
    ResourceTimelineWebhookDeliveryAttemptEntry,
    ResourceTimelineImageMutationEntry,
    ResourceTimelinePoolAttestationEntry,
    ResourceTimelineLicenseKeyRestrictionChangeEntry
} from '../declarations/types-64.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-15.js';
export type { MoneyValue, NextAction } from '../declarations/types-46.js';
export type { PaymentActivityActor } from '../declarations/types-52.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-62.js';
export { makeMoneyValue } from '../declarations/types-92.js';
export interface ResourceTimelinesResource {
    /**
 * Returns summary-only API request, webhook event, webhook delivery attempt, image mutation,
 * license key restriction change, and license key pool authorization entries for a single public
 * API resource. The caller must have developer.resource_timelines.read and the matching read scope
 * for the requested resource type. Flint includes only entry types the caller can read. Request
 * entries require request log access. Webhook events and delivery attempts require webhooks.read.
 * Reveal and rotation entries also require commerce.license_keys.secrets.write. If none of the
 * requested entry types are readable, the route returns 403. License key timelines can include
 * entries for the key and its device activations. Default order: occurred_at descending, then
 * resource_timeline_entry_id descending.
 *
 * `GET /v1/resource-timelines/{resource_id}`
 * @param resource_id Flint public API resource ID.
 * @see https://developers.withflintpay.com/docs/api/api-request-logs#getResourceTimeline
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.resourceTimelines.get("ord_01KEZF7C0054GQKJ142A8X367A")
 */
    get(resource_id: InputValue<string>, params?: ResourceTimelinesGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ResourceTimeline, ResourceTimelineResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly resourceTimelines: ResourceTimelinesResource;
}
