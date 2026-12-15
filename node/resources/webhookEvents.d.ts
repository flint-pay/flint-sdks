import type { Result, WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { RequestOptions } from '../declarations/types-67.js';
import type {
    WebhookEvent,
    WebhookEventListResponse,
    WebhookEventResponse,
    WebhookEventsGetParams,
    WebhookEventsListParams,
    WebhookEventsStreamParams
} from '../declarations/types-85.js';
import type { WebhookEventsStreamResponse } from '../declarations/types-86.js';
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
    WebhookEventsGetParams,
    WebhookEvent,
    WebhookEventResponse,
    WebhookEventsListParams,
    WebhookEventListResponse,
    WebhookEventsStreamParams,
    WebhookEventSource
} from '../declarations/types-85.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type { WebhookEventsStreamResponse } from '../declarations/types-86.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning, ResourceReference } from '../declarations/types-68.js';
export type { NextAction, MoneyValue } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { DisputesAcceptParams } from '../declarations/types-27.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export interface WebhookEventsResource {
    /**
 * Returns a specific webhook event for the authenticated merchant. Global partner-source records
 * are invisible in sandbox mode; a direct reference returns 404 RESOURCE_NOT_FOUND.
 *
 * `GET /v1/webhook-events/{webhook_event_id}`
 * @param webhook_event_id Flint webhook event ID. Must be a valid ID with prefix whev_. Malformed
 * IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist
 * return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/webhooks#getWebhookEvent
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.webhookEvents.get("whev_01KEZF7C00362MS3HV970TRZGS")
 */
    get(webhook_event_id: InputValue<string>, params?: WebhookEventsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<WebhookEvent, WebhookEventResponse>>;
    /**
 * Returns recent canonical webhook events for the authenticated merchant. Sandbox reads omit
 * global partner-source records. Filters selecting only partner_app or installed_merchants return
 * an empty collection. Direct resource reads of partner-source records return 404
 * RESOURCE_NOT_FOUND in sandbox mode; exact-ID list filters return an empty collection when no
 * visible records match. Default order: created_at descending, then webhook_event_id descending.
 *
 * `GET /v1/webhook-events`
 * @see https://developers.withflintpay.com/docs/api/webhooks#listWebhookEvents
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.webhookEvents.list()
 */
    list(params?: WebhookEventsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<WebhookEventListResponse, WebhookEventListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/webhooks#listWebhookEvents
     */
    listPages(params?: WebhookEventsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<WebhookEventListResponse, WebhookEventListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/webhooks#listWebhookEvents
     */
    listItems(params?: WebhookEventsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WebhookEvent>;
    /**
 * Streams canonical merchant webhook events created after the connection opens or after the
 * supplied event ID. SSE event IDs are resumable webhook event IDs. Control records include ready,
 * gap, withheld, and disconnect. Gap records indicate cursor_unavailable or payload_expired;
 * withheld records identify payloads the caller cannot read or snapshots superseded by a higher
 * resource version in an earlier retained record. Backpressure emits disconnect with reason
 * backpressure and resume_cursor identifying the last sent event, so clients can reconnect without
 * losing events. A partner app token streams the installed merchant's events in the environment
 * its grant covers, and sees a payload only for an event Flint forwards to installed-merchant
 * endpoints whose read scope the grant holds; every other event is a withheld record.
 *
 * `GET /v1/webhook-events/stream`
 * @see https://developers.withflintpay.com/docs/api/webhooks#streamWebhookEvents
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.webhookEvents.stream()
 */
    stream(params?: WebhookEventsStreamParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<Result<WebhookEventsStreamResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly webhookEvents: WebhookEventsResource;
}
