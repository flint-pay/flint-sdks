import type { WithResponseInfo } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type {
    Merchant,
    MerchantAccountSession,
    MerchantAccountSessionClientSession,
    MerchantAccountSessionCreateRequest,
    MerchantAccountSessionCreateRequestInput,
    MerchantAccountSessionEffectivePolicy,
    MerchantAccountSessionRefreshRequest,
    MerchantAccountSessionRefreshRequestInput,
    MerchantAccountSessionResponse,
    MerchantAccountSessionStripe,
    MerchantAccountSessionStripeCollectionOptions,
    MerchantAccountSessionStripeComponent,
    MerchantAccountSessionStripeRequirements,
    MerchantAccountSessionsCreateParams,
    MerchantAccountSessionsRefreshParams,
    MerchantBillingBalance,
    MerchantBillingBalanceListResponse,
    MerchantBillingBalanceResponse,
    MerchantBillingBalancesGetParams,
    MerchantBillingBalancesListParams,
    MerchantBillingEntriesListParams,
    MerchantBillingEntry,
    MerchantBillingEntryListResponse,
    MerchantBillingInvoice,
    MerchantBillingInvoiceLineItem,
    MerchantBillingInvoiceLineItemPreviousAttributes,
    MerchantBillingInvoiceListResponse,
    MerchantBillingInvoiceResponse,
    MerchantBillingInvoicesGetParams,
    MerchantBillingInvoicesListParams,
    MerchantGetParams,
    MerchantReadiness,
    MerchantReadinessPreviousAttributes,
    MerchantReadinessUpdatedInstalledMerchantsEvent,
    MerchantReadinessUpdatedMerchantEvent,
    MerchantResponse,
    MerchantSignup,
    MerchantSignupListResponse,
    MerchantSignupOwner,
    MerchantSignupOwnerRequestInput,
    MerchantSignupPermission,
    MerchantSignupResponse,
    MerchantSignupTerms,
    MerchantSignupTermsAcceptance,
    MerchantSignupTermsAcceptanceRequest
} from '../declarations/types-47.js';
import type {
    MerchantSignupTermsAcceptanceRequestInput,
    MerchantSignupVersionRequestInput,
    MerchantSignupWithAuthorizationCodes,
    MerchantSignupWithAuthorizationCodesResponse,
    MerchantSignupsCancelParams,
    MerchantSignupsCreateParams,
    MerchantSignupsGetParams,
    MerchantSignupsListParams,
    MerchantSignupsResendCodeParams,
    MerchantSignupsRotateAuthorizationCodesParams,
    MerchantSignupsVerifyParams,
    MerchantSimulateParams,
    MerchantUpdateParams,
    MerchantUpdatedInstalledMerchantsEvent,
    MerchantUpdatedMerchantEvent,
    MerchantWebhookEnvelope
} from '../declarations/types-48.js';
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
    MerchantGetParams,
    Merchant,
    MerchantResponse,
    MerchantAccountSession,
    MerchantAccountSessionClientSession,
    MerchantAccountSessionCreateRequest,
    MerchantAccountSessionCreateRequestInput,
    MerchantAccountSessionEffectivePolicy,
    MerchantAccountSessionRefreshRequest,
    MerchantAccountSessionRefreshRequestInput,
    MerchantAccountSessionResponse,
    MerchantAccountSessionStripe,
    MerchantAccountSessionStripeCollectionOptions,
    MerchantAccountSessionStripeComponent,
    MerchantAccountSessionStripeRequirements,
    MerchantBillingBalance,
    MerchantBillingBalanceListResponse,
    MerchantBillingBalanceResponse,
    MerchantBillingEntry,
    MerchantBillingEntryListResponse,
    MerchantBillingInvoice,
    MerchantBillingInvoiceLineItem,
    MerchantBillingInvoiceLineItemPreviousAttributes,
    MerchantBillingInvoiceListResponse,
    MerchantBillingInvoiceResponse,
    MerchantReadiness,
    MerchantReadinessPreviousAttributes,
    MerchantReadinessUpdatedInstalledMerchantsEvent,
    MerchantReadinessUpdatedMerchantEvent,
    MerchantSignup,
    MerchantSignupListResponse,
    MerchantSignupOwner,
    MerchantSignupOwnerRequestInput,
    MerchantSignupPermission,
    MerchantSignupResponse,
    MerchantSignupTerms,
    MerchantSignupTermsAcceptance,
    MerchantSignupTermsAcceptanceRequest,
    MerchantAccountSessionsCreateParams,
    MerchantBillingBalancesGetParams,
    MerchantBillingInvoicesGetParams,
    MerchantBillingBalancesListParams,
    MerchantBillingEntriesListParams,
    MerchantBillingInvoicesListParams,
    MerchantAccountSessionsRefreshParams
} from '../declarations/types-47.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type {
    MerchantSimulateParams,
    MerchantUpdateParams,
    MerchantSignupTermsAcceptanceRequestInput,
    MerchantSignupVersionRequestInput,
    MerchantSignupWithAuthorizationCodes,
    MerchantSignupWithAuthorizationCodesResponse,
    MerchantUpdatedInstalledMerchantsEvent,
    MerchantUpdatedMerchantEvent,
    MerchantWebhookEnvelope,
    MerchantSignupsCancelParams,
    MerchantSignupsCreateParams,
    MerchantSignupsGetParams,
    MerchantSignupsListParams,
    MerchantSignupsResendCodeParams,
    MerchantSignupsRotateAuthorizationCodesParams,
    MerchantSignupsVerifyParams,
    MetadataMap,
    MetadataPatchRequestInput,
    MetadataPatchRequest
} from '../declarations/types-48.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { Address, AddressRequestInput, AddressPreviousAttributes, AddressRequest } from '../declarations/types-0.js';
export type {
    ImageAttachment,
    ImageRequestInput,
    ImageInputSourceURLInput,
    ImageInputFileInput,
    ImageAttachmentPreviousAttributes
} from '../declarations/types-33.js';
export type { PaymentsAccount, PaymentsAccountPreviousAttributes } from '../declarations/types-60.js';
export type { ResponseMeta, ResponseWarning, ResourceReference, ReturnActor } from '../declarations/types-68.js';
export type { NextAction, MoneyValue, MoneyValuePreviousAttributes } from '../declarations/types-49.js';
export type {
    ReadinessMerchantAccountSession,
    ReadinessAction,
    ReadinessAxis,
    ReadinessRecommendation,
    ReadinessActionPreviousAttributes,
    ReadinessMerchantAccountSessionPreviousAttributes,
    ReadinessAxisPreviousAttributes
} from '../declarations/types-65.js';
export type { SimulateMerchantRequestInput } from '../declarations/types-75.js';
export type { UpdateMerchantRequestInput } from '../declarations/types-83.js';
export type { DisputeResponseSessionStripeAccountSession } from '../declarations/types-27.js';
export type { CapabilityReadiness, CapabilityReadinessPreviousAttributes } from '../declarations/types-6.js';
export type {
    ReadinessRequirements,
    ReadinessRequirementError,
    ReadinessRequirementsPreviousAttributes,
    ReadinessRequirementErrorPreviousAttributes,
    ReadinessRecommendationPreviousAttributes
} from '../declarations/types-66.js';
export type { PartnerWebhookEnvelope } from '../declarations/types-55.js';
export type { WebhookEventSource, WebhookMerchant } from '../declarations/types-86.js';
export type { PlatformFeeCap } from '../declarations/types-61.js';
export type { CreateMerchantSignupRequestInput } from '../declarations/types-12.js';
export type { VerifyMerchantSignupRequestInput } from '../declarations/types-85.js';
export type { DisputesAcceptParams } from '../declarations/types-28.js';
export type { LicenseKeyVersionRequestInput } from '../declarations/types-42.js';
export { makeAddressRequest } from '../declarations/types-87.js';
export { makeCreateMerchantSignupRequest } from '../declarations/types-90.js';
export { makeImageInputFile, makeImageInputSourceURL, makeImageRequest } from '../declarations/types-94.js';
export { makeLicenseKeyVersionRequest } from '../declarations/types-95.js';
export {
    makeMerchantAccountSessionCreateRequest,
    makeMerchantAccountSessionRefreshRequest,
    makeMerchantSignupOwnerRequest,
    makeMerchantSignupTermsAcceptanceRequest,
    makeMerchantSignupVersionRequest,
    makeMetadataPatchRequest,
    makeMoneyValue
} from '../declarations/types-96.js';
export { makeSimulateMerchantRequest } from '../declarations/types-100.js';
export { makeUpdateMerchantRequest } from '../declarations/types-102.js';
export { makeVerifyMerchantSignupRequest } from '../declarations/types-103.js';
export interface MerchantResource {
    /**
 * Returns the authenticated merchant.
 *
 * `GET /v1/merchant`
 * @see https://developers.withflintpay.com/docs/api/merchants#getMerchant
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.merchant.get()
 */
    get(params?: MerchantGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant" | "onboarding">>): Promise<WithResponseInfo<Merchant, MerchantResponse>>;
    /**
 * Sandbox only. Use `payment_account_disconnected` to test how your integration handles
 * unavailable payments and held subscription collections. Use `payment_account_reconnected` to
 * restore payment account readiness and resume held collections. A change sends
 * `merchant.readiness_updated`. Repeating the current outcome returns the merchant without another
 * transition. The sandbox payment account remains Flint-owned.
 *
 * `POST /v1/merchant/simulate`
 * @see https://developers.withflintpay.com/docs/api/merchants#simulateMerchant
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.merchant.simulate({outcome: "payment_account_reconnected"}, { idempotencyKey:
 * idempotencyKey })
 */
    simulate(params: MerchantSimulateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Merchant, MerchantResponse>>;
    /**
 * Applies a sparse update to the authenticated merchant's profile, shared across live and all
 * sandboxes. Every mutable field requires a live-mode credential or a Dashboard session in any
 * selected environment. Test credentials fail with `FORBIDDEN` and reason `live_mode_required`,
 * with one detail per supplied shared field, including nulls and metadata changes. Nothing is
 * saved on refusal. A partner app install token can change only `business_name`, `icon`, and
 * `logo`; another field returns `400 INVALID_REQUEST` with a `NOT_ALLOWED` detail whose `param`
 * names it.
 *
 * `PATCH /v1/merchant`
 * @see https://developers.withflintpay.com/docs/api/merchants#updateMerchant
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.merchant.update({business_name: "Example Shop"}, { idempotencyKey: idempotencyKey })
 */
    update(params: MerchantUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Merchant, MerchantResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly merchant: MerchantResource;
}
