import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type {
    NotificationContact,
    NotificationContactListResponse,
    NotificationContactResponse,
    NotificationContactsCreateParams,
    NotificationContactsDeleteParams,
    NotificationContactsGetParams,
    NotificationContactsListParams,
    NotificationContactsSendConfirmationParams,
    NotificationContactsUpdateParams
} from '../declarations/types-49.js';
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
    NotificationContactsCreateParams,
    NotificationContact,
    NotificationContactResponse,
    NotificationContactsDeleteParams,
    NotificationContactsGetParams,
    NotificationContactsListParams,
    NotificationContactListResponse,
    NotificationContactsSendConfirmationParams,
    NotificationContactsUpdateParams,
    NextAction
} from '../declarations/types-49.js';
export type { RequestOptions, ResourceReference } from '../declarations/types-67.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-86.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { CreateNotificationContactRequestInput } from '../declarations/types-12.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { MoneyValue } from '../declarations/types-48.js';
export type { SendNotificationContactConfirmationRequestInput } from '../declarations/types-73.js';
export type { UpdateNotificationContactRequestInput } from '../declarations/types-83.js';
export type { DisputesAcceptParams } from '../declarations/types-27.js';
export { makeCreateNotificationContactRequest } from '../declarations/types-90.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export { makeSendNotificationContactConfirmationRequest } from '../declarations/types-100.js';
export { makeUpdateNotificationContactRequest } from '../declarations/types-102.js';
export interface NotificationContactsResource {
    /**
 * Adds a pending contact and queues its confirmation email together. The confirmation link works
 * for seven days. An address already on the list returns ALREADY_EXISTS with the existing contact
 * and sends no email. A retry with the same Idempotency-Key returns the original contact without
 * sending another email. Notification contacts are shared across live and all sandboxes. Changing
 * them requires a live-mode credential or a Dashboard session in any selected environment. Test
 * credentials fail with FORBIDDEN and reason live_mode_required.
 *
 * `POST /v1/notification-contacts`
 * @see https://developers.withflintpay.com/docs/api/notification-contacts#createNotificationContact
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.notificationContacts.create({email: "orders@tidewateryoga.example", order_emails:
 * "daily_summary"}, { idempotencyKey: idempotencyKey })
 */
    create(params: NotificationContactsCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<NotificationContact, NotificationContactResponse>>;
    /**
 * Permanently deletes the contact and returns its final snapshot with status deleted. Flint stops
 * emailing the address and invalidates any pending confirmation link. When no confirmed contact is
 * left, Flint sends contact alerts, including disputes, failed payouts, and verification
 * deadlines, to the merchant's owners and sends no new-order emails. Notification contacts are
 * shared across live and all sandboxes. Changing them requires a live-mode credential or a
 * Dashboard session in any selected environment. Test credentials fail with FORBIDDEN and reason
 * live_mode_required.
 *
 * `DELETE /v1/notification-contacts/{notification_contact_id}`
 * @param notification_contact_id Flint notification contact ID. Must be a valid ID with prefix
 * ntc_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/notification-contacts#deleteNotificationContact
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.notificationContacts.delete("ntc_01KEZF7C005MC9B0Y6NM7HZDYE", {}, { idempotencyKey:
 * idempotencyKey })
 */
    delete(notification_contact_id: InputValue<string>, params?: NotificationContactsDeleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<NotificationContact, NotificationContactResponse>>;
    /**
 * Returns a notification contact. Expired pending contacts and deleted contacts return
 * RESOURCE_NOT_FOUND. Notification contacts are shared across live and all sandboxes.
 *
 * `GET /v1/notification-contacts/{notification_contact_id}`
 * @param notification_contact_id Flint notification contact ID. Must be a valid ID with prefix
 * ntc_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/notification-contacts#getNotificationContact
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.notificationContacts.get("ntc_01KEZF7C005MC9B0Y6NM7HZDYE")
 */
    get(notification_contact_id: InputValue<string>, params?: NotificationContactsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<NotificationContact, NotificationContactResponse>>;
    /**
 * Returns every notification contact. There are at most 20 contacts. Send no query parameters.
 * Notification contacts are shared across live and all sandboxes. Default order: created_at
 * ascending, then notification_contact_id ascending.
 *
 * `GET /v1/notification-contacts`
 * @see https://developers.withflintpay.com/docs/api/notification-contacts#listNotificationContacts
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.notificationContacts.list()
 */
    list(params?: NotificationContactsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<NotificationContactListResponse, NotificationContactListResponse>>;
    /**
 * Emails a new confirmation link for a pending contact. The previous link stops working and
 * expires_at moves to seven days from now. Send no body or an empty object. A confirmed contact
 * returns ACTION_NOT_ALLOWED. Each contact can receive one confirmation email every 60 seconds.
 * Notification contacts are shared across live and all sandboxes. Changing them requires a
 * live-mode credential or a Dashboard session in any selected environment. Test credentials fail
 * with FORBIDDEN and reason live_mode_required.
 *
 * `POST /v1/notification-contacts/{notification_contact_id}/send-confirmation`
 * @param notification_contact_id Flint notification contact ID. Must be a valid ID with prefix
 * ntc_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see
 * https://developers.withflintpay.com/docs/api/notification-contacts#sendNotificationContactConfirmation
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.notificationContacts.sendConfirmation("ntc_01KEZF7C005MC9B0Y6NM7HZDYE", undefined, {
 * idempotencyKey: idempotencyKey })
 */
    sendConfirmation(notification_contact_id: InputValue<string>, params?: NotificationContactsSendConfirmationParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<NotificationContact, NotificationContactResponse>>;
    /**
 * Changes how often a contact receives new-order emails. A pending contact uses the setting after
 * confirmation. Changes apply to new-order emails Flint has yet to send, including queued emails.
 * Notification contacts are shared across live and all sandboxes. Changing them requires a
 * live-mode credential or a Dashboard session in any selected environment. Test credentials fail
 * with FORBIDDEN and reason live_mode_required.
 *
 * `PATCH /v1/notification-contacts/{notification_contact_id}`
 * @param notification_contact_id Flint notification contact ID. Must be a valid ID with prefix
 * ntc_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that
 * do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/notification-contacts#updateNotificationContact
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.notificationContacts.update("ntc_01KEZF7C005MC9B0Y6NM7HZDYE", {order_emails: "off"}, {
 * idempotencyKey: idempotencyKey })
 */
    update(notification_contact_id: InputValue<string>, params: NotificationContactsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<NotificationContact, NotificationContactResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly notificationContacts: NotificationContactsResource;
}
