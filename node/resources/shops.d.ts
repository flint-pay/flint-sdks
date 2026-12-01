import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { PublicShopListing } from '../declarations/types-61.js';
import type { PublicShopListingResponse, PublicShopResponse, PublicShopResult } from '../declarations/types-62.js';
import type { RequestOptions, ResolveShopResponse, ResolvedShopCheckout } from '../declarations/types-64.js';
import type {
    Shop,
    ShopListResponse,
    ShopListing,
    ShopListingListResponse,
    ShopResponse,
    ShopsCreateParams,
    ShopsDeleteParams,
    ShopsGetListingPublicParams,
    ShopsGetParams,
    ShopsGetPublicParams,
    ShopsListListingsParams,
    ShopsListParams,
    ShopsResolveParams,
    ShopsUpdateParams
} from '../declarations/types-71.js';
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
    ShopsCreateParams,
    Shop,
    ShopResponse,
    ShopsDeleteParams,
    ShopsGetParams,
    ShopsGetListingPublicParams,
    ShopsGetPublicParams,
    ShopsListListingsParams,
    ShopListingListResponse,
    ShopListing,
    ShopsListParams,
    ShopListResponse,
    ShopsResolveParams,
    ShopsUpdateParams,
    ShopListingRequestInput,
    ShopListingInputProductInput,
    ShopListingInputBundleInput,
    ShopListingPatchRequestInput,
    ShopListingPatchInputProductInput,
    ShopListingPatchInputBundleInput,
    ShopPaymentPatchRequestInput
} from '../declarations/types-71.js';
export type {
    RequestOptions,
    ResolvedShopCheckout,
    ResolveShopResponse,
    ResourceReference,
    ResolveShopRequestInput,
    ResolveShopLineItemRequestInput
} from '../declarations/types-64.js';
export type { _SdkWithoutIdempotency, Weight } from '../declarations/types-83.js';
export type {
    PublicShopListing,
    PublicResolvedModifierGroup,
    PublicResolvedModifierOption,
    PublicCatalogVariant,
    PublicResolvedBundleComponent,
    PublicCatalogOption,
    PublicCatalogOptionValue,
    PublicShopCategory,
    PublicShop,
    PublicCatalogModifierRequestInput,
    PublicCatalogTextModifierRequestInput,
    PublicCatalogModifierInputCatalogInput,
    PublicCatalogModifierInputTextInput
} from '../declarations/types-61.js';
export type {
    PublicShopListingResponse,
    PublicShopResult,
    PublicShopResponse,
    ReadinessMerchantAccountSession,
    QuantityPriceBreak,
    PublicShopListingSummary,
    PurchasedGiftCard,
    RefundAdjustmentReason
} from '../declarations/types-62.js';
export type { ClientOptions, CheckoutTipConfigRequestInput } from '../declarations/types-8.js';
export type { CreateShopRequestInput } from '../declarations/types-14.js';
export type {
    CheckoutBuyerFieldsRequestInput,
    CheckoutMarketingOptInInput,
    CheckoutCustomTextWriteConfigInput,
    CheckoutLegalConfigRequestInput,
    CheckoutPaymentConfigRequestInput,
    CheckoutPromotionConfigRequestInput,
    CheckoutRedirectsRequestInput,
    CheckoutBuyerFields,
    CheckoutMarketingOptIn,
    CheckoutCustomTextConfig,
    CheckoutPaymentConfig,
    CheckoutPromotionConfig,
    CheckoutRedirects,
    CheckoutMerchantSupport,
    CheckoutBuyerContact,
    CheckoutCustomerPrefill,
    CheckoutDerivedDeliveryResource,
    CheckoutGiftCardChallenge,
    CheckoutOnAccountTerms,
    CheckoutPaymentMethodSave,
    CheckoutPrefill,
    CheckoutBuyerFieldsPatchRequestInput,
    CheckoutMarketingOptInPatchRequestInput,
    CheckoutMarketingOptInPatchRequest
} from '../declarations/types-6.js';
export type { ImageRequestInput, ImageInputSourceURLInput, ImageInputFileInput, ImageAttachment, Image } from '../declarations/types-32.js';
export type {
    InventoryRoutingSourceRequestInput,
    InventoryRoutingSourceInputFixedLocationInput,
    InventoryRoutingSourceInputPolicyInput,
    InventoryRoutingSourceInputPolicyRevisionInput,
    InventoryRoutingSource
} from '../declarations/types-35.js';
export type { MetadataRequestInput, MetadataMap, MetadataPatchRequestInput, MetadataPatchRequest } from '../declarations/types-45.js';
export type {
    CheckoutTaxConfigRequestInput,
    CheckoutTaxCalculationRequestInput,
    CheckoutTaxConfig,
    CheckoutTaxCalculation,
    CheckoutTipConfig,
    CheckoutTheme,
    CheckoutSubscriptionTerms,
    CheckoutSubscriptionPricePhase,
    CheckoutSubscriptionRecurringShipping,
    CheckoutSessionTax
} from '../declarations/types-7.js';
export type { MoneyValueInput, MoneyValue, NextAction } from '../declarations/types-46.js';
export type {
    AuthMode,
    BundleComponentVariantSummary,
    BuyerAction,
    BuyerCancelActionOptions,
    BuyerCancelRetentionOffer,
    BundleComponent,
    BuyerCheckoutProblemResource
} from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-15.js';
export type { LegalSettings } from '../declarations/types-40.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-65.js';
export type {
    TextModifierConfigRequest,
    TextModifierRequest,
    TicketedEvent,
    TipPaymentIntentAllocation,
    TipValueSettlementAllocation
} from '../declarations/types-78.js';
export type { InventoryAvailability } from '../declarations/types-33.js';
export type { CatalogSalePrice, CategoryReference } from '../declarations/types-5.js';
export type { SelectedProductOption, ServiceFulfillmentDetails, ShipmentFulfillmentDetails, SettlementAmounts } from '../declarations/types-70.js';
export type { ProductPriceRange, PricingAmounts } from '../declarations/types-59.js';
export type { PaymentLinkResolvePrefillRequestInput, PaymentLinksGetPublicParams } from '../declarations/types-55.js';
export type {
    BuyerOrderPaymentAttempt,
    BuyerPaymentErrorSummary,
    BuyerPaymentAttemptPaymentIntent,
    BuyerOrder,
    BuyerPauseActionOptions,
    BuyerPayBalanceActionOptions,
    BuyerRetryPaymentActionOptions,
    BuyerOrderCharge,
    BuyerOrderLineItemModifier,
    BuyerOrderLineItem,
    BuyerPaymentCollection,
    BuyerPaymentCollectionStripe,
    BuyerPaymentCollectionStripeElements,
    BuyerOrderTax,
    BuyerOrderTaxExemption,
    BuyerOrderTaxLocation,
    BuyerRefund,
    BuyerPaymentRefund
} from '../declarations/types-3.js';
export type {
    PaymentAttemptGiftCardRedemption,
    PaymentClientAction,
    PaymentClientActionURL,
    PaymentClientActionStripe
} from '../declarations/types-53.js';
export type {
    BuyerErrorRemediation,
    BuyerFulfillment,
    BuyerDigitalFulfillmentDetails,
    BuyerFulfillmentLineItem,
    BuyerDeliveryFulfillmentDetails,
    BuyerFulfillmentOutcome,
    BuyerExpandedPackageSummary,
    BuyerExpandedShipmentSummary,
    BuyerInstructionsConfig,
    BuyerExpandedOrderSummary,
    BuyerExpandedPaymentIntentSummary
} from '../declarations/types-2.js';
export type {
    OrderPaymentAttemptPaymentMethodSave,
    OrderLineSubscriptionOfferSummary,
    OrderLineSubscriptionOfferDiscount,
    OrderReturnCreditSettlement,
    OrderSettlementAmounts
} from '../declarations/types-49.js';
export type {
    PendingPaymentAction,
    PendingPaymentActionSubject,
    PendingPaymentActionPaymentIntentSubject,
    PendingPaymentActionSetupPaymentSourceSubject,
    PickupFulfillmentDetails
} from '../declarations/types-57.js';
export type {
    StripePaymentClientAction,
    StripeSetupIntentClientAction,
    StripeTerminalPaymentIntentClientAction,
    SubscribedLine
} from '../declarations/types-72.js';
export type {
    OrderAuthorizationAmounts,
    OrderCalculatedChargeTax,
    OrderDeliverySummary,
    OrderDeliveryDestination,
    OrderDeliveryDestinationRecipient,
    OrderDiscount,
    OrderCalculatedLineItemTax
} from '../declarations/types-47.js';
export type {
    OrderGiftCardSelection,
    OrderGiftCardEstimate,
    OrderGiftCardAllocation,
    OrderGiftCardSettlement,
    OrderLineItemFulfillmentQuantities,
    OrderLineItemFulfillmentRequirements,
    OrderLineItemFulfillmentComponent,
    OrderLineItemFulfillmentProfile,
    OrderLineItemRefundable
} from '../declarations/types-48.js';
export type {
    DeferredPromotion,
    CustomerTaxExemptionCoverage,
    CustomerTaxExemptionCoverageAllStates,
    CustomerTaxExemptionCoverageStates,
    CustomerTaxID,
    DeliveryAddressAdvisoryResource,
    CustomersListAddressesParams
} from '../declarations/types-18.js';
export type { DeliveryRecipientResource, DeliveryRecipientRequirement } from '../declarations/types-24.js';
export type { Address } from '../declarations/types-0.js';
export type { FulfillmentChargeLink } from '../declarations/types-28.js';
export type { FulfillmentRecipient, GiftCardCustomAmountBounds } from '../declarations/types-29.js';
export type { GiftCardPurchaseSnapshot, GiftCardProductConfiguration, GiftCardPurchaseRecipient } from '../declarations/types-31.js';
export type { LineItemInventorySnapshot, LineItemInventoryDemand } from '../declarations/types-42.js';
export type { SubscriptionIntervalOption } from '../declarations/types-74.js';
export type { TaxCalculationRequest, TaxComponentRequest, TaxJurisdiction, TaxReverseCharge } from '../declarations/types-77.js';
export type { Dimensions } from '../declarations/types-26.js';
export type { BuyerSelectableOrderPaymentIntent, BuyerSetupCollection, BuyerSetupCollectionStripe, BuyerTip } from '../declarations/types-4.js';
export type {
    DeliveryChargeTaxCalculationRequest,
    DeliveryCandidateOutcomeResource,
    DeliveryArrivalEstimate,
    DeliveryCandidateOutcomeResourceAvailable,
    DeliveryCandidateOutcomeResourceUnavailable,
    DeliveryCandidateOutcomeResourceInputRequired,
    DeliveryCandidateOutcomeResourceCannotCalculate,
    DeliveryCandidateOutcomeResourceRequiresCheckoutContext
} from '../declarations/types-19.js';
export type { TaxBreakdown, TaxBreakdownPercentage, TaxBreakdownFlatAmount } from '../declarations/types-76.js';
export type { CustomField } from '../declarations/types-16.js';
export type {
    DeliveryQuoteChoiceGroupResource,
    DeliveryQuoteExecutionLegResource,
    DeliveryQuoteLineItemResource
} from '../declarations/types-23.js';
export type {
    DeliveryInputRequirement,
    DeliveryInputConstraint,
    DeliveryLocationSummaryResource,
    DeliveryMerchantDiagnostic,
    DeliveryEligibilityMismatch
} from '../declarations/types-20.js';
export type { DeliveryWindowRequest, DeliveryShipmentDetails } from '../declarations/types-25.js';
export type { DeliveryOptionProjection, DeliveryPlan, DeliveryPickupDetails } from '../declarations/types-21.js';
export type { LicenseKeyInventoryAvailability } from '../declarations/types-41.js';
export type { ExpandedCustomerSummary, DisputesAcceptParams } from '../declarations/types-27.js';
export type {
    RefundLineItemAllocation,
    RefundLineItemAdjustmentRefund,
    RefundLineItemAdjustment,
    RefundLineItemAutomaticRefund,
    RefundLineItemModifierAllocation,
    RefundTaxBreakdownRefund,
    RefundTenderAllocation
} from '../declarations/types-63.js';
export type {
    PaymentSourceSummary,
    PaymentSourceAchDebitSummary,
    PaymentSourceCardSummary,
    PaymentSourceCardPresentDetails
} from '../declarations/types-56.js';
export type { SubscriptionEndAfterCycles, SubscriptionGiftRecipient } from '../declarations/types-73.js';
export type { UpdateShopRequestInput } from '../declarations/types-81.js';
export {
    makeCheckoutBuyerFieldsPatchRequest,
    makeCheckoutBuyerFieldsRequest,
    makeCheckoutCustomTextWriteConfig,
    makeCheckoutLegalConfigRequest,
    makeCheckoutMarketingOptIn,
    makeCheckoutMarketingOptInPatchRequest,
    makeCheckoutPaymentConfigRequest,
    makeCheckoutPromotionConfigRequest,
    makeCheckoutRedirectsRequest
} from '../declarations/types-84.js';
export { makeCheckoutTaxCalculationRequest, makeCheckoutTaxConfigRequest, makeCheckoutTipConfigRequest } from '../declarations/types-85.js';
export { makeCreateShopRequest } from '../declarations/types-88.js';
export { makeDeliveryWindowRequest, makeImageInputFile, makeImageInputSourceURL } from '../declarations/types-90.js';
export {
    makeImageRequest,
    makeInventoryRoutingSourceInputFixedLocation,
    makeInventoryRoutingSourceInputPolicy,
    makeInventoryRoutingSourceInputPolicyRevision,
    makeInventoryRoutingSourceRequest
} from '../declarations/types-91.js';
export { makeMetadataPatchRequest, makeMetadataRequest, makeMoneyValue } from '../declarations/types-92.js';
export {
    makePaymentLinkResolvePrefillRequest,
    makePublicCatalogModifierInputCatalog,
    makePublicCatalogModifierInputText,
    makePublicCatalogModifierRequest,
    makePublicCatalogTextModifierRequest
} from '../declarations/types-94.js';
export { makeResolveShopLineItemRequest, makeResolveShopRequest } from '../declarations/types-95.js';
export {
    makeShopListingInputBundle,
    makeShopListingInputProduct,
    makeShopListingPatchInputBundle,
    makeShopListingPatchInputProduct,
    makeShopListingPatchRequest,
    makeShopListingRequest,
    makeShopPaymentPatchRequest
} from '../declarations/types-96.js';
export { makeTextModifierConfigRequest, makeTextModifierRequest } from '../declarations/types-97.js';
export { makeUpdateShopRequest } from '../declarations/types-98.js';
export interface ShopsResource {
    /**
 * Creates a shop for the selected environment.
 *
 * `POST /v1/shops`
 * @see https://developers.withflintpay.com/docs/api/shops#createShop
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.shops.create({name: "example"}, { idempotencyKey: idempotencyKey })
 */
    create(params: ShopsCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Shop, ShopResponse>>;
    /**
 * Archives the shop and leaves it readable. Archiving closes open, unpaid checkouts and their
 * eligible unpaid orders. Payments already in progress can finish.
 *
 * `DELETE /v1/shops/{shop_id}`
 * @param shop_id Flint shop ID. Must be a valid ID with prefix shop_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/shops#deleteShop
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.shops.delete("shop_01KEZF7C005VQBPV4FZHDZPAHE", {}, { idempotencyKey: idempotencyKey })
 */
    delete(shop_id: InputValue<string>, params?: ShopsDeleteParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Shop, ShopResponse>>;
    /**
 * Returns a shop by ID.
 *
 * `GET /v1/shops/{shop_id}`
 * @param shop_id Flint shop ID. Must be a valid ID with prefix shop_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/shops#getShop
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.shops.get("shop_01KEZF7C005VQBPV4FZHDZPAHE")
 */
    get(shop_id: InputValue<string>, params?: ShopsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<Shop, ShopResponse>>;
    /**
 * Get public shop listing without an API key.
 *
 * `GET /v1/shops/{shop_id}/listings/{shop_listing_id}/public`
 * @param shop_id Flint shop ID. Must be a valid ID with prefix shop_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @param shop_listing_id Flint shop listing ID. Must be a valid ID with prefix shl_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/shops#getShopListingPublic
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.shops.getListingPublic("shop_01KEZF7C005VQBPV4FZHDZPAHE",
 * "shl_01KEZF7C005YZXRPWEH31ZXGKA")
 */
    getListingPublic(shop_id: InputValue<string>, shop_listing_id: InputValue<string>, params?: ShopsGetListingPublicParams, options?: _SdkWithoutIdempotency<RequestOptions<never>>): Promise<WithResponseInfo<PublicShopListing, PublicShopListingResponse>>;
    /**
 * Get public shop without an API key.
 *
 * `GET /v1/shops/{shop_id}/public`
 * @param shop_id Flint shop ID. Must be a valid ID with prefix shop_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/shops#getShopPublic
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.shops.getPublic("shop_01KEZF7C005VQBPV4FZHDZPAHE")
 */
    getPublic(shop_id: InputValue<string>, params?: ShopsGetPublicParams, options?: _SdkWithoutIdempotency<RequestOptions<never>>): Promise<WithResponseInfo<PublicShopResult, PublicShopResponse>>;
    /**
 * Returns the shop's owned listings in display order. Default order: display position (ascending);
 * this key uniquely orders the results.
 *
 * `GET /v1/shops/{shop_id}/listings`
 * @param shop_id Flint shop ID. Must be a valid ID with prefix shop_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/shops#listShopListings
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.shops.listListings("shop_01KEZF7C005VQBPV4FZHDZPAHE")
 */
    listListings(shop_id: InputValue<string>, params?: ShopsListListingsParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ShopListingListResponse, ShopListingListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/shops#listShopListings
     */
    listListingsPages(shop_id: InputValue<string>, params?: ShopsListListingsParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ShopListingListResponse, ShopListingListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/shops#listShopListings
     */
    listListingsItems(shop_id: InputValue<string>, params?: ShopsListListingsParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<ShopListing>;
    /**
 * Lists shops in the selected environment. Default order: created_at descending, then shop_id
 * descending.
 *
 * `GET /v1/shops`
 * @see https://developers.withflintpay.com/docs/api/shops#listShops
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.shops.list()
 */
    list(params?: ShopsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<ShopListResponse, ShopListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/shops#listShops
     */
    listPages(params?: ShopsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<ShopListResponse, ShopListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/shops#listShops
     */
    listItems(params?: ShopsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<Shop>;
    /**
 * Creates a hosted checkout session and its order from a cart. Reuse the same resolution context
 * and idempotency key to retry the same cart.
 *
 * `POST /v1/shops/{shop_id}/resolve`
 * @param shop_id Flint shop ID. Must be a valid ID with prefix shop_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/shops#resolveShop
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.shops.resolve("shop_01KEZF7C005VQBPV4FZHDZPAHE", {line_items: [{quantity: 2,
 * shop_listing_id: "shl_01ARZ3NDEKTSV4RRFFQ69G5FAV"}], resolution_context: "shrc_v1.example"}, {
 * idempotencyKey: idempotencyKey })
 */
    resolve(shop_id: InputValue<string>, params: ShopsResolveParams, options?: RequestOptions<never>): Promise<WithResponseInfo<ResolvedShopCheckout, ResolveShopResponse>>;
    /**
 * Updates a shop. Setting status to inactive closes open, unpaid checkouts and their eligible
 * unpaid orders. Payments already in progress can finish.
 *
 * `PATCH /v1/shops/{shop_id}`
 * @param shop_id Flint shop ID. Must be a valid ID with prefix shop_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/shops#updateShop
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.shops.update("shop_01ARZ3NDEKTSV4RRFFQ69G5FAV", {description: "Updated shop
 * description"}, { idempotencyKey: idempotencyKey })
 */
    update(shop_id: InputValue<string>, params: ShopsUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<Shop, ShopResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly shops: ShopsResource;
}
