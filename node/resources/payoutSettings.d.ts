import type { WithResponseInfo } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type {
    PayoutSettings,
    PayoutSettingsAutomaticIntervalChange,
    PayoutSettingsGetParams,
    PayoutSettingsResponse,
    PayoutSettingsUpdateParams,
    PayoutSettingsUpdatedInstalledMerchantsEvent,
    PayoutSettingsUpdatedMerchantEvent
} from '../declarations/types-60.js';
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
    PayoutSettingsGetParams,
    PayoutSettings,
    PayoutSettingsResponse,
    PayoutSettingsUpdateParams,
    PayoutSettingsAutomaticIntervalChange,
    PayoutSettingsUpdatedInstalledMerchantsEvent,
    PayoutSettingsUpdatedMerchantEvent
} from '../declarations/types-60.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type {
    MoneyMovementBlockedReason,
    MoneyMovementBlockedReasonPreviousAttributes,
    MerchantWebhookEnvelope
} from '../declarations/types-48.js';
export type {
    MoneyValue,
    NextAction,
    MoneyValueInput,
    MoneyValuePreviousAttributes,
    NextActionPreviousAttributes
} from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession, ReadinessMerchantAccountSessionPreviousAttributes } from '../declarations/types-65.js';
export type {
    ResourceReference,
    ResponseMeta,
    ResponseWarning,
    ReturnActor,
    ResourceReferencePreviousAttributes
} from '../declarations/types-68.js';
export type { UpdatePayoutSettingsRequestInput } from '../declarations/types-83.js';
export type { PartnerWebhookEnvelope } from '../declarations/types-55.js';
export type { WebhookEventSource } from '../declarations/types-85.js';
export type { WebhookPayoutSettings } from '../declarations/types-86.js';
export type { DisputesAcceptParams } from '../declarations/types-27.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export { makeUpdatePayoutSettingsRequest } from '../declarations/types-102.js';
export interface PayoutSettingsResource {
    /**
 * Returns payout settings that control default payout behavior for the authenticated merchant.
 * When payments_account.owner is merchant, this operation returns 409 ACTION_NOT_ALLOWED with
 * reason managed_externally. Manage it in the payment provider's dashboard.
 *
 * `GET /v1/payout-settings`
 * @see https://developers.withflintpay.com/docs/api/money-movement#getPayoutSettings
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.payoutSettings.get()
 */
    get(params?: PayoutSettingsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<PayoutSettings, PayoutSettingsResponse>>;
    /**
 * Updates mutable payout settings for the authenticated merchant, including the default payout
 * destination for each currency. Changing defaults requires expected_version, and each new default
 * must be an active destination in its currency. Safe to retry with the same idempotency key. New
 * live accounts created by Flint start with weekly payouts and move to daily automatically after
 * $2,000 USD in payments over 30 days. If you set the schedule yourself, Flint keeps it as you set
 * it. When payments_account.owner is merchant, this operation returns 409 ACTION_NOT_ALLOWED with
 * reason managed_externally. Manage it in the payment provider's dashboard.
 *
 * `PATCH /v1/payout-settings`
 * @see https://developers.withflintpay.com/docs/api/money-movement#updatePayoutSettings
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.payoutSettings.update({interval: "manual"}, { idempotencyKey: idempotencyKey })
 */
    update(params: PayoutSettingsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<PayoutSettings, PayoutSettingsResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly payoutSettings: PayoutSettingsResource;
}
