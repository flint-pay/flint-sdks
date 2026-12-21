import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type {
    GiftCardNotification,
    GiftCardNotificationListResponse,
    GiftCardNotificationResponse,
    GiftCardNotificationsCancelParams
} from '../declarations/types-31.js';
import type {
    GiftCardNotificationsCreateParams,
    GiftCardNotificationsGetParams,
    GiftCardNotificationsListParams
} from '../declarations/types-32.js';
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
    GiftCardNotificationsCancelParams,
    GiftCardNotification,
    GiftCardNotificationResponse,
    GiftCardNotificationListResponse,
    GiftCardNotificationDelivery,
    GiftCardNotificationDeliveryAttempt,
    GiftCardNotificationDeliveryEvent,
    GiftCardNotificationRecipient,
    GiftCardNotificationRecipientInput
} from '../declarations/types-31.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type {
    GiftCardNotificationsCreateParams,
    GiftCardNotificationsGetParams,
    GiftCardNotificationsListParams
} from '../declarations/types-32.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { CancelGiftCardNotificationRequestInput } from '../declarations/types-5.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { ResponseMeta, ResponseWarning, ResourceReference } from '../declarations/types-68.js';
export type { NextAction, MoneyValue } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession } from '../declarations/types-65.js';
export type { CreateGiftCardNotificationRequestInput } from '../declarations/types-11.js';
export type { DisputesAcceptParams } from '../declarations/types-28.js';
export { makeCancelGiftCardNotificationRequest } from '../declarations/types-88.js';
export { makeCreateGiftCardNotificationRequest } from '../declarations/types-90.js';
export { makeGiftCardNotificationRecipient } from '../declarations/types-94.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export interface GiftCardNotificationsResource {
    /**
 * Cancels a notification before sending starts or after confirmed failure. A sending or
 * unconfirmed notification cannot be canceled. Gift card value is preserved.
 *
 * `POST /v1/gift-card-notifications/{gift_card_notification_id}/cancel`
 * @param gift_card_notification_id Flint resource ID. Must be a valid ID with prefix gcn_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/gift-cards#cancelGiftCardNotification
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.giftCardNotifications.cancel("gcn_01KEZF7C0023FN0HF9GH34RZA1", undefined, {
 * idempotencyKey: idempotencyKey })
 */
    cancel(gift_card_notification_id: InputValue<string>, params?: GiftCardNotificationsCancelParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<GiftCardNotification, GiftCardNotificationResponse>>;
    /**
 * Creates a recipient email notification, immediately or up to 90 days from now. A resend creates
 * a new resource with resend_of_notification_id. An unconfirmed send must be resolved before
 * another send is requested. Sending does not change gift card value or order fulfillment. In live
 * mode, a notification due now fails with 409 MERCHANT_NOT_READY until the merchant's account can
 * accept payments. A scheduled notification that is still blocked when due is canceled with
 * status_reason merchant_not_ready.
 *
 * `POST /v1/gift-card-notifications`
 * @see https://developers.withflintpay.com/docs/api/gift-cards#createGiftCardNotification
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.giftCardNotifications.create({gift_card_id: "gc_01KEZF7C00Z8CQGX4BKKBJ3B5S", recipient:
 * {email: "alex@example.com", name: "Alex Morgan"}}, { idempotencyKey: idempotencyKey })
 */
    create(params: GiftCardNotificationsCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<GiftCardNotification, GiftCardNotificationResponse>>;
    /**
 * Retrieves a notification and its sending outcome. Sent means the sending provider accepted the
 * message; it does not mean the recipient read it.
 *
 * `GET /v1/gift-card-notifications/{gift_card_notification_id}`
 * @param gift_card_notification_id Flint resource ID. Must be a valid ID with prefix gcn_.
 * Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not
 * exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/gift-cards#getGiftCardNotification
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.giftCardNotifications.get("gcn_01KEZF7C0023FN0HF9GH34RZA1")
 */
    get(gift_card_notification_id: InputValue<string>, params?: GiftCardNotificationsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<GiftCardNotification, GiftCardNotificationResponse>>;
    /**
 * Lists recipient notification identities, schedules and delivery outcomes. No redemption codes or
 * recipient access tokens are returned. Default order: gift_card_notification_id descending; this
 * key uniquely orders the results.
 *
 * `GET /v1/gift-card-notifications`
 * @see https://developers.withflintpay.com/docs/api/gift-cards#listGiftCardNotifications
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.giftCardNotifications.list()
 */
    list(params?: GiftCardNotificationsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<GiftCardNotificationListResponse, GiftCardNotificationListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/gift-cards#listGiftCardNotifications
     */
    listPages(params?: GiftCardNotificationsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<GiftCardNotificationListResponse, GiftCardNotificationListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/gift-cards#listGiftCardNotifications
     */
    listItems(params?: GiftCardNotificationsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<GiftCardNotification>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly giftCardNotifications: GiftCardNotificationsResource;
}
