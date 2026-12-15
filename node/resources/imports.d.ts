import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { CreateImportEntriesResponse, CreateImportEntriesResult } from '../declarations/types-11.js';
import type {
    Import,
    ImportEntry,
    ImportEntryListResponse,
    ImportListResponse,
    ImportResponse,
    ImportsCancelParams,
    ImportsCreateEntriesParams,
    ImportsCreateParams,
    ImportsGetParams,
    ImportsListEntriesParams,
    ImportsListParams,
    ImportsRemoveRecordsParams,
    ImportsStartParams
} from '../declarations/types-33.js';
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
    ImportsCancelParams,
    Import,
    ImportResponse,
    ImportsCreateParams,
    ImportsCreateEntriesParams,
    ImportsGetParams,
    ImportsListEntriesParams,
    ImportEntryListResponse,
    ImportEntry,
    ImportsListParams,
    ImportListResponse,
    ImportsRemoveRecordsParams,
    ImportsStartParams,
    ImportEntryRejectionInput,
    ImportProductRequestInput,
    ImportProductVariantRequestInput,
    ImageRequestInput,
    ImageInputSourceURLInput,
    ImageInputFileInput,
    ImportOpeningStockRequestInput,
    ImportProductInputSimpleInput,
    ImportProductInputOptionedInput,
    ImportGiftCardRequestInput,
    ImportGiftCardFundingInput,
    ImportEntryError,
    ImportEntryRejectionDetail,
    ImportEntryRemoval,
    ImportEntryRejection,
    ImportOpeningStockRequest
} from '../declarations/types-33.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type {
    CreateImportEntriesResult,
    CreateImportEntriesResponse,
    CreateImportRequestInput,
    CreateImportEntriesRequestInput,
    CreateGiftCardImportEntriesRequestInput
} from '../declarations/types-11.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type { ClientOptions } from '../declarations/types-8.js';
export type { AuthMode } from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { MoneyValue, NextAction, MoneyValueInput } from '../declarations/types-49.js';
export type { ResponseMeta, ResponseWarning, ResourceReference } from '../declarations/types-68.js';
export type { ReadinessMerchantAccountSession, QuantityPriceBreakRequestInput, QuotaDetails } from '../declarations/types-65.js';
export type { CreateCustomerImportEntriesRequestInput, CreateCustomerRequestInput } from '../declarations/types-10.js';
export type { CustomerImportEntryRequestInput, CustomerOnAccountRequestInput } from '../declarations/types-18.js';
export type { CreateCustomerAddressRequestInput } from '../declarations/types-9.js';
export type { AddressRequestInput, Address, AddressRequest } from '../declarations/types-0.js';
export type { MetadataRequestInput, MetadataMap } from '../declarations/types-48.js';
export type { TaxIdentityRequestInput, TaxIdentityPatchInput } from '../declarations/types-80.js';
export type {
    DocumentTaxIDRequestInput,
    ErrorDetail,
    ErrorResourceReference,
    ErrorDetailCode,
    ExpandedOrderSummary,
    ExpandedPackageSummary,
    ExpandedShipmentSummary,
    ErrorRemediation,
    DocumentTaxID
} from '../declarations/types-28.js';
export type {
    CreateProductImportEntriesRequestInput,
    CreateProductOptionRequestInput,
    CreateProductOptionValueRequestInput
} from '../declarations/types-14.js';
export type {
    ProductImportEntryRequestInput,
    ProductVariantSelectedOptionRequestInput,
    PricingAmounts,
    ProductVariantSelectedOptionRequest
} from '../declarations/types-62.js';
export type {
    GiftCardProductConfigurationRequestInput,
    GiftCardImportEntryRequestInput,
    GiftCardFundingSourceRequestInput,
    GiftCardFundingSourceImportRequestInput,
    GiftCardFundingSourceGiftCardRefundRequestInput,
    GiftCardFundingSourceGiftCardPurchaseRefundRecoveryRequestInput,
    GiftCardFundingSourceStoreCreditRequestInput,
    GiftCardNotificationRecipientInput
} from '../declarations/types-31.js';
export type {
    GiftCardCustomAmountBoundsRequestInput,
    GeneratedLicenseKeyConfigurationRequestInput,
    GiftCardFundingSourceExternalPaymentRequestInput,
    GiftCardFundingSourceFlintPaymentRequestInput,
    GiftCardFundingSourceFlintManualPaymentRequestInput,
    GiftCardFundingSourceAdjustmentRequestInput
} from '../declarations/types-30.js';
export type { InventoryItemCreateRequestInput } from '../declarations/types-34.js';
export type { LicenseKeyConfigurationRequestInput } from '../declarations/types-41.js';
export type { PoolLicenseKeyConfigurationRequestInput } from '../declarations/types-61.js';
export type { DimensionsRequestInput, DigitalFulfillmentDetails, Dimensions, DisputesAcceptParams } from '../declarations/types-27.js';
export type { WeightRequestInput, Weight } from '../declarations/types-86.js';
export type {
    Fulfillment,
    FulfillmentHold,
    FulfillmentChargeLink,
    FulfillmentLineItem,
    FulfillmentOutcome,
    FulfillmentRecipient
} from '../declarations/types-29.js';
export type { OrderLineItemModifier } from '../declarations/types-51.js';
export type { TextModifierRequest } from '../declarations/types-81.js';
export type { DeliveryFulfillmentDetails } from '../declarations/types-20.js';
export type { CheckoutBuyerContact } from '../declarations/types-6.js';
export type { DeferredPromotion } from '../declarations/types-19.js';
export type { OrderSettlementAmounts } from '../declarations/types-52.js';
export type {
    SettlementAmounts,
    ServiceFulfillmentDetails,
    Shipment,
    ScopeRequirement,
    SelectableErrorResource,
    SelectableOrderPaymentIntent
} from '../declarations/types-73.js';
export type { PickupFulfillmentDetails } from '../declarations/types-60.js';
export type { ShipmentFulfillmentDetails } from '../declarations/types-74.js';
export type { ReturnHandoffRequirementLineItem } from '../declarations/types-69.js';
export type { Package } from '../declarations/types-53.js';
export type { CustomDomain, CustomDomainDNSRecord } from '../declarations/types-17.js';
export type {
    DeliveryRevocation,
    DeliveryRevocationImpact,
    DeliveryRevocationTarget,
    DeliveryRevocationTargetLocationGeography,
    DeliveryRevocationTargetDeliveryRateCallbackSigningKey,
    DeliveryRevocationTargetDeliveryRateCallbackRevision,
    DeliveryRevocationTargetDeliveryMethodRevision
} from '../declarations/types-25.js';
export type { GiftCardRestriction } from '../declarations/types-32.js';
export type { PaymentErrorSummary, PaymentCollection, PaymentCollectionStripe, PaymentCollectionStripeElements } from '../declarations/types-56.js';
export { makeAddressRequest } from '../declarations/types-87.js';
export {
    makeCreateCustomerAddressRequest,
    makeCreateCustomerImportEntriesRequest,
    makeCreateCustomerRequest,
    makeCreateGiftCardImportEntriesRequest,
    makeCreateImportEntriesRequest
} from '../declarations/types-89.js';
export { makeCreateImportRequest } from '../declarations/types-90.js';
export {
    makeCreateProductImportEntriesRequest,
    makeCreateProductOptionRequest,
    makeCreateProductOptionValueRequest
} from '../declarations/types-91.js';
export { makeCustomerImportEntryRequest, makeCustomerOnAccountRequest } from '../declarations/types-92.js';
export {
    makeDimensionsRequest,
    makeDocumentTaxIDRequest,
    makeGeneratedLicenseKeyConfigurationRequest,
    makeGiftCardCustomAmountBoundsRequest,
    makeGiftCardFundingSourceAdjustmentRequest,
    makeGiftCardFundingSourceExternalPaymentRequest,
    makeGiftCardFundingSourceFlintManualPaymentRequest,
    makeGiftCardFundingSourceFlintPaymentRequest,
    makeGiftCardFundingSourceGiftCardPurchaseRefundRecoveryRequest,
    makeGiftCardFundingSourceGiftCardRefundRequest,
    makeGiftCardFundingSourceImportRequest,
    makeGiftCardFundingSourceRequest,
    makeGiftCardFundingSourceStoreCreditRequest,
    makeGiftCardImportEntryRequest,
    makeGiftCardNotificationRecipient,
    makeGiftCardProductConfigurationRequest,
    makeImageInputFile,
    makeImageInputSourceURL,
    makeImageRequest,
    makeImportEntryRejection,
    makeImportGiftCardFunding,
    makeImportGiftCardRequest,
    makeImportOpeningStockRequest,
    makeImportProductInputOptioned,
    makeImportProductInputSimple,
    makeImportProductRequest,
    makeImportProductVariantRequest,
    makeInventoryItemCreateRequest
} from '../declarations/types-94.js';
export { makeLicenseKeyConfigurationRequest } from '../declarations/types-95.js';
export { makeMetadataRequest, makeMoneyValue } from '../declarations/types-96.js';
export {
    makePoolLicenseKeyConfigurationRequest,
    makeProductImportEntryRequest,
    makeProductVariantSelectedOptionRequest,
    makeQuantityPriceBreakRequest
} from '../declarations/types-98.js';
export { makeTaxIdentityPatch, makeTaxIdentityRequest, makeTextModifierRequest } from '../declarations/types-101.js';
export { makeWeightRequest } from '../declarations/types-103.js';
export interface ImportsResource {
    /**
 * Stops a draft, pending, or processing import. Writes already in progress can finish before
 * cancellation takes effect. The import can remain processing while the current entry records
 * opening stock. Created records stay. Pending entries become canceled.
 *
 * `POST /v1/imports/{import_id}/cancel`
 * @param import_id Flint import ID. Must be a valid ID with prefix imp_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/imports#cancelImport
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.imports.cancel("imp_01KEZF7C001SNC628JC5FXZ3KT", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    cancel(import_id: InputValue<string>, params?: ImportsCancelParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Import, ImportResponse>>;
    /**
 * Creates a draft import for the authenticated environment. Add entries to the draft, then start
 * it. An environment can have up to five unfinished imports.
 *
 * `POST /v1/imports`
 * @see https://developers.withflintpay.com/docs/api/imports#createImport
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.imports.create({import_type: "customers", name: "customers.csv", send_webhook_events:
 * true}, { idempotencyKey: idempotencyKey })
 */
    create(params: ImportsCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Import, ImportResponse>>;
    /**
 * Adds up to 1,000 entries to a draft, with a 2 MiB request limit and 512 KiB per entry. A key for
 * an existing record returns existing. Gift card keys still match closed cards. Send the record to
 * validate, or send rejection to record a client-rejected row as failed immediately. Each import
 * can keep up to 50,000 client-rejected rows in addition to its regular entry limit. Read the
 * returned status and error for each entry before starting.
 *
 * `POST /v1/imports/{import_id}/entries`
 * @param import_id Flint import ID. Must be a valid ID with prefix imp_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/imports#createImportEntries
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.imports.createEntries("imp_01KEZF7C001SNC628JC5FXZ3KT", {entries: [{key: "example",
 * customer: {}}], import_type: "customers"}, { idempotencyKey: idempotencyKey })
 */
    createEntries(import_id: InputValue<string>, params: ImportsCreateEntriesParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<CreateImportEntriesResult, CreateImportEntriesResponse>>;
    /**
 * Returns the current status and counts. Queued imports, processing imports, and imports with
 * removal in progress include Retry-After with a value of 2.
 *
 * `GET /v1/imports/{import_id}`
 * @param import_id Flint import ID. Must be a valid ID with prefix imp_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/imports#getImport
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.imports.get("imp_01KEZF7C001SNC628JC5FXZ3KT")
 */
    get(import_id: InputValue<string>, params?: ImportsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<Import, ImportResponse>>;
    /**
 * Lists an import's entries in submission order. Each entry contains its current result and omits
 * the submitted object. Default order: position ascending, then import_entry_id ascending.
 *
 * `GET /v1/imports/{import_id}/entries`
 * @param import_id Flint import ID. Must be a valid ID with prefix imp_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/imports#listImportEntries
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.imports.listEntries("imp_01KEZF7C001SNC628JC5FXZ3KT")
 */
    listEntries(import_id: InputValue<string>, params?: ImportsListEntriesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ImportEntryListResponse, ImportEntryListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/imports#listImportEntries
     */
    listEntriesPages(import_id: InputValue<string>, params?: ImportsListEntriesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ImportEntryListResponse, ImportEntryListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/imports#listImportEntries
     */
    listEntriesItems(import_id: InputValue<string>, params?: ImportsListEntriesParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<ImportEntry>;
    /**
 * Lists imports by creation time, newest first. For Dashboard sessions, an unfiltered request
 * returns only the types the merchant role can read. API keys and OAuth credentials must have read
 * access to every supported type for an unfiltered request. Use idempotency_key for an exact
 * recovery read in the creating namespace. Default order: created_at descending, then import_id
 * descending.
 *
 * `GET /v1/imports`
 * @see https://developers.withflintpay.com/docs/api/imports#listImports
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.imports.list()
 */
    list(params?: ImportsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ImportListResponse, ImportListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/imports#listImports
     */
    listPages(params?: ImportsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ImportListResponse, ImportListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/imports#listImports
     */
    listItems(params?: ImportsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<Import>;
    /**
 * Starts removal from a completed or canceled product or customer import. Flint archives eligible
 * products and approves eligible customers for erasure without emailing buyers. Customers with
 * payment profiles and records with commerce history or other blockers stay. Poll
 * `client.imports.get` until removal_status is completed, then filter the entries by
 * removal_status to inspect the results. Calling during removal returns the current progress. Call
 * again after it completes to recheck kept records.
 *
 * `POST /v1/imports/{import_id}/remove-records`
 * @param import_id Flint import ID. Must be a valid ID with prefix imp_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/imports#removeImportRecords
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.imports.removeRecords("imp_01KEZF7C001SNC628JC5FXZ3KT", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    removeRecords(import_id: InputValue<string>, params?: ImportsRemoveRecordsParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Import, ImportResponse>>;
    /**
 * Starts a draft with at least one entry. A gift card import waits for approval when its pending
 * value exceeds the available capacity. Queued imports include Retry-After with a value of 2.
 *
 * `POST /v1/imports/{import_id}/start`
 * @param import_id Flint import ID. Must be a valid ID with prefix imp_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/imports#startImport
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.imports.start("imp_01KEZF7C001SNC628JC5FXZ3KT", undefined, { idempotencyKey:
 * idempotencyKey })
 */
    start(import_id: InputValue<string>, params?: ImportsStartParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Import, ImportResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly imports: ImportsResource;
}
