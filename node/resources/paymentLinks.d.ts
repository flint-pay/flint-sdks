import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { PaymentLink, PaymentLinkListResponse } from '../declarations/types-57.js';
import type {
    PaymentLinkResponse,
    PaymentLinksCreateParams,
    PaymentLinksGetParams,
    PaymentLinksGetPublicParams,
    PaymentLinksListParams,
    PaymentLinksResolveParams,
    PaymentLinksUpdateParams
} from '../declarations/types-58.js';
import type { PublicPaymentLinkResponse, PublicPaymentLinkResult } from '../declarations/types-64.js';
import type { RequestOptions, ResolvePaymentLinkResponse, ResolvedPaymentLinkCheckout } from '../declarations/types-67.js';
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
    PaymentLinksCreateParams,
    PaymentLinkResponse,
    PaymentLinksGetParams,
    PaymentLinksGetPublicParams,
    PaymentLinksListParams,
    PaymentLinksResolveParams,
    PaymentLinksUpdateParams,
    PaymentLinkThemeConfigInput,
    PaymentLinkSalesSummary,
    PaymentLinkSubscriptionPreview,
    PaymentLinkThemePatchRequestInput,
    PaymentLinkThemePatchRequest
} from '../declarations/types-58.js';
export type {
    RequestOptions,
    ResolvedPaymentLinkCheckout,
    ResolvePaymentLinkResponse,
    ResourceReference,
    ResolvePaymentLinkRequestInput,
    ResolvePaymentLinkLineItemModifiersInput
} from '../declarations/types-67.js';
export type {
    PaymentLink,
    PaymentLinkListResponse,
    PaymentLinkCustomFieldRequestInput,
    PaymentLinkCustomTextConfigInput,
    PaymentLinkEventConfigRequestInput,
    PaymentLinkLegalConfigInput,
    PaymentLinkLineItemRequestInput,
    PaymentLinkLineItemInputVariantInput,
    PaymentLinkLineItemInputBundleInput,
    PaymentLinkLineItemInputCustomFixedInput,
    PaymentLinkLineItemInputCustomVariableInput,
    PaymentLinkPaymentConfigInput,
    PaymentLinkCustomField,
    PaymentLinkEventConfig,
    PaymentLinkLineItem,
    PaymentLinkLineItemVariant,
    PaymentLinkLineItemBundle,
    PaymentLinkLineItemCustomFixed,
    PaymentLinkLineItemCustomVariable,
    PaymentLinkResolvePrefillRequestInput,
    PaymentLinkCustomFieldPatchRequestInput,
    PaymentLinkCustomTextPatchRequestInput,
    PaymentLinkEventConfigPatchRequestInput,
    PaymentLinkLegalPatchRequestInput,
    PaymentLinkLineItemPatchRequestInput,
    PaymentLinkLineItemPatchInputVariantInput,
    PaymentLinkLineItemPatchInputBundleInput,
    PaymentLinkLineItemPatchInputCustomFixedInput,
    PaymentLinkLineItemPatchInputCustomVariableInput,
    PaymentLinkPaymentPatchRequestInput,
    PaymentLinkRedirectsPatchRequestInput,
    PaymentLinkCustomTextPatchRequest,
    PaymentLinkRedirectsPatchRequest
} from '../declarations/types-57.js';
export type { _SdkWithoutIdempotency, Weight } from '../declarations/types-86.js';
export type {
    PublicPaymentLinkResult,
    PublicPaymentLinkResponse,
    PublicPaymentLink,
    PublicResolvedLineItemInfo,
    PublicResolvedModifierGroup,
    PublicResolvedModifierOption,
    PublicCatalogVariant,
    PublicResolvedBundleComponent,
    PublicCatalogOption,
    PublicCatalogOptionValue,
    PublicCatalogModifierRequestInput,
    PublicCatalogTextModifierRequestInput,
    PublicCatalogModifierInputCatalogInput,
    PublicCatalogModifierInputTextInput,
    PurchasedGiftCard
} from '../declarations/types-64.js';
export type {
    ClientOptions,
    CheckoutTaxConfigRequestInput,
    CheckoutTaxCalculationRequestInput,
    CheckoutTipConfigRequestInput,
    CheckoutTaxConfig,
    CheckoutTaxCalculation,
    CheckoutTipConfig,
    CheckoutTheme,
    CheckoutSubscriptionTermsRequestInput,
    CheckoutSubscriptionTerms,
    CheckoutSubscriptionPricePhase,
    CheckoutSubscriptionRecurringShipping
} from '../declarations/types-8.js';
export type { CreatePaymentLinkRequestInput } from '../declarations/types-13.js';
export type {
    CheckoutBuyerFieldsRequestInput,
    CheckoutMarketingOptInInput,
    CheckoutBuyerFields,
    CheckoutMarketingOptIn,
    CheckoutCustomTextConfig,
    CategoryReference,
    CatalogSalePrice,
    CheckoutBuyerContact,
    CheckoutCustomerPrefill,
    CheckoutDerivedDeliveryResource,
    CheckoutGiftCardChallenge,
    CheckoutBuyerFieldsPatchRequestInput,
    CheckoutMarketingOptInPatchRequestInput,
    CheckoutMarketingOptInPatchRequest
} from '../declarations/types-6.js';
export type {
    MoneyValueInput,
    MetadataRequestInput,
    MoneyValue,
    MetadataMap,
    MetadataPatchRequestInput,
    MetadataPatchRequest
} from '../declarations/types-48.js';
export type { ImageRequestInput } from '../declarations/types-33.js';
export type { ImageInputSourceURLInput, ImageInputFileInput, ImageAttachment, Image, GiftCardPurchaseSnapshot } from '../declarations/types-32.js';
export type {
    InventoryRoutingSourceRequestInput,
    InventoryRoutingSourceInputFixedLocationInput,
    InventoryRoutingSourceInputPolicyInput,
    InventoryRoutingSourceInputPolicyRevisionInput,
    InventoryRoutingSource
} from '../declarations/types-36.js';
export type {
    OrderLineItemTaxRequestInput,
    OrderLineItemTax,
    OrderLineItemModifier,
    OrderGiftCardAllocation,
    OrderGiftCardSelection,
    OrderGiftCardEstimate,
    OrderGiftCardSettlement,
    OrderLineItemFulfillmentQuantities,
    OrderLineItemFulfillmentRequirements,
    OrderLineItemFulfillmentComponent,
    OrderLineItemFulfillmentProfile,
    OrderLineItemRefundable,
    OrderLineSubscriptionOfferSummary,
    OrderLineSubscriptionOfferDiscount,
    OrderLoyalty
} from '../declarations/types-51.js';
export type { PlatformFeeRuleRequestInput, PlatformFeeRule, PricingAmounts } from '../declarations/types-61.js';
export type {
    CheckoutPromotionConfigRequestInput,
    CheckoutRedirectsRequestInput,
    CheckoutPaymentConfig,
    CheckoutPromotionConfig,
    CheckoutRedirects,
    CheckoutMerchantSupport,
    CheckoutOnAccountTerms,
    CheckoutPaymentMethodSave,
    CheckoutPrefill,
    CheckoutSessionTax
} from '../declarations/types-7.js';
export type {
    AuthMode,
    BundleComponent,
    BundleComponentVariantSummary,
    BuyerAction,
    BuyerCancelActionOptions,
    BuyerCancelRetentionOffer
} from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type { LegalSettings, LicenseKeyInventoryAvailability } from '../declarations/types-41.js';
export type { InventoryAvailability } from '../declarations/types-34.js';
export type { ProductPriceRange } from '../declarations/types-62.js';
export type { ExpandedSubscriptionPlanSummary, ExpandedCustomerSummary } from '../declarations/types-28.js';
export type {
    SubscriptionIntervalOption,
    SubscriptionGiftRecipientRequestInput,
    SubscriptionEndAfterCycles,
    SubscriptionGiftRecipient,
    SubscriptionGiftRecipientRequest
} from '../declarations/types-76.js';
export type {
    SubscriptionPlanLineItem,
    SubscriptionPlanLineItemBundle,
    SubscriptionPlanLineItemCustom,
    SubscriptionPlanChangeLineItemRequestInput,
    SubscriptionPlanChangeLineItemRequest
} from '../declarations/types-77.js';
export type { SelectedProductOption, SettlementAmounts, ServiceFulfillmentDetails, ShipmentFulfillmentDetails } from '../declarations/types-73.js';
export type {
    TextModifierRequest,
    ThemeConfig,
    TextModifierConfigRequest,
    TicketedEvent,
    TipPaymentIntentAllocation,
    TipValueSettlementAllocation
} from '../declarations/types-81.js';
export type { SubscriptionPlanSwapVariant, SubscriptionPlanLineItemVariant } from '../declarations/types-78.js';
export type { ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
export type { NextAction, OrderAuthorizationAmounts, OrderCalculatedChargeTax } from '../declarations/types-49.js';
export type { ReadinessMerchantAccountSession, QuantityPriceBreak, RefundAdjustmentReason } from '../declarations/types-65.js';
export type {
    BuyerCheckoutSessionWithSecret,
    BuyerCheckoutSession,
    BuyerErrorRemediation,
    BuyerInstructionsConfig,
    BuyerCheckoutProblemResource,
    BuyerExpandedOrderSummary,
    BuyerExpandedPaymentIntentSummary,
    BuyerFulfillment,
    BuyerDigitalFulfillmentDetails,
    BuyerFulfillmentLineItem,
    BuyerDeliveryFulfillmentDetails,
    BuyerFulfillmentOutcome,
    BuyerExpandedPackageSummary,
    BuyerExpandedShipmentSummary
} from '../declarations/types-2.js';
export type {
    BuyerOrderPaymentAttempt,
    BuyerPaymentErrorSummary,
    BuyerPaymentAttemptPaymentIntent,
    BuyerPaymentCollection,
    BuyerPaymentCollectionStripe,
    BuyerPaymentCollectionStripeElements,
    BuyerRefund,
    BuyerPaymentRefund,
    BuyerOrder,
    BuyerPauseActionOptions,
    BuyerPayBalanceActionOptions,
    BuyerOrderCharge,
    BuyerOrderLineItemModifier,
    BuyerOrderLineItem,
    BuyerOrderTax,
    BuyerOrderTaxExemption,
    BuyerOrderTaxLocation
} from '../declarations/types-3.js';
export type {
    PaymentAttemptGiftCardRedemption,
    PaymentClientAction,
    PaymentClientActionURL,
    PaymentClientActionStripe
} from '../declarations/types-55.js';
export type { OrderPaymentAttemptPaymentMethodSave, OrderSettlementAmounts, OrderReturnCreditSettlement } from '../declarations/types-52.js';
export type {
    PendingPaymentAction,
    PendingPaymentActionSubject,
    PendingPaymentActionPaymentIntentSubject,
    PendingPaymentActionSetupPaymentSourceSubject,
    PickupFulfillmentDetails
} from '../declarations/types-60.js';
export type {
    StripePaymentClientAction,
    StripeSetupIntentClientAction,
    StripeTerminalPaymentIntentClientAction,
    SubscribedLine
} from '../declarations/types-75.js';
export type { CustomField } from '../declarations/types-17.js';
export type { Address } from '../declarations/types-0.js';
export type {
    DeliveryQuoteChoiceGroupResource,
    DeliveryQuoteExecutionLegResource,
    DeliveryQuoteLineItemResource
} from '../declarations/types-24.js';
export type { DeliveryAddressAdvisoryResource, DeliveryArrivalEstimate, DeferredPromotion } from '../declarations/types-19.js';
export type {
    DeliveryCandidateOutcomeResource,
    DeliveryInputRequirement,
    DeliveryInputConstraint,
    DeliveryCandidateOutcomeResourceAvailable,
    DeliveryCandidateOutcomeResourceUnavailable,
    DeliveryCandidateOutcomeResourceInputRequired,
    DeliveryCandidateOutcomeResourceCannotCalculate,
    DeliveryCandidateOutcomeResourceRequiresCheckoutContext,
    DeliveryEligibilityMismatch,
    DeliveryChargeTaxCalculationRequest
} from '../declarations/types-20.js';
export type { DeliveryWindowRequest, DeliveryShipmentDetails } from '../declarations/types-26.js';
export type { DeliveryOptionProjection, DeliveryPlan, DeliveryPickupDetails } from '../declarations/types-22.js';
export type { DeliveryLocationSummaryResource, DeliveryMerchantDiagnostic } from '../declarations/types-21.js';
export type { DeliveryRecipientRequirement, DeliveryRecipientResource } from '../declarations/types-25.js';
export type {
    BuyerSelectableOrderPaymentIntent,
    BuyerSetupCollection,
    BuyerSetupCollectionStripe,
    BuyerRetryPaymentActionOptions
} from '../declarations/types-4.js';
export type {
    RefundLineItemAllocation,
    RefundLineItemAdjustmentRefund,
    RefundLineItemAdjustment,
    RefundLineItemAutomaticRefund,
    RefundLineItemModifierAllocation,
    RefundTaxBreakdownRefund,
    RefundTenderAllocation
} from '../declarations/types-66.js';
export type {
    PaymentSourceSummary,
    PaymentSourceAchDebitSummary,
    PaymentSourceCardSummary,
    PaymentSourceCardPresentDetails
} from '../declarations/types-59.js';
export type {
    OrderDeliverySummary,
    OrderDeliveryDestination,
    OrderDeliveryDestinationRecipient,
    OrderDiscount,
    OrderCalculatedLineItemTax
} from '../declarations/types-50.js';
export type { FulfillmentChargeLink, FulfillmentRecipient } from '../declarations/types-29.js';
export type { GiftCardProductConfiguration, GiftCardPurchaseRecipient } from '../declarations/types-31.js';
export type { GiftCardCustomAmountBounds } from '../declarations/types-30.js';
export type { LineItemInventorySnapshot, LineItemInventoryDemand } from '../declarations/types-42.js';
export type { TaxCalculationRequest, TaxComponentRequest, TaxJurisdiction, TaxReverseCharge } from '../declarations/types-80.js';
export type { Dimensions } from '../declarations/types-27.js';
export type { LoyaltyPointsName } from '../declarations/types-43.js';
export type {
    CustomerTaxExemptionCoverage,
    CustomerTaxExemptionCoverageAllStates,
    CustomerTaxExemptionCoverageStates,
    CustomerTaxID
} from '../declarations/types-18.js';
export type { TaxBreakdown, TaxBreakdownPercentage, TaxBreakdownFlatAmount } from '../declarations/types-79.js';
export type { BuyerTip } from '../declarations/types-5.js';
export type { UpdatePaymentLinkRequestInput } from '../declarations/types-83.js';
export { makeCheckoutBuyerFieldsPatchRequest, makeCheckoutBuyerFieldsRequest } from '../declarations/types-87.js';
export {
    makeCheckoutMarketingOptIn,
    makeCheckoutMarketingOptInPatchRequest,
    makeCheckoutPromotionConfigRequest,
    makeCheckoutRedirectsRequest,
    makeCheckoutSubscriptionTermsRequest,
    makeCheckoutTaxCalculationRequest,
    makeCheckoutTaxConfigRequest,
    makeCheckoutTipConfigRequest
} from '../declarations/types-88.js';
export { makeCreatePaymentLinkRequest } from '../declarations/types-90.js';
export { makeDeliveryWindowRequest } from '../declarations/types-93.js';
export {
    makeImageInputFile,
    makeImageInputSourceURL,
    makeImageRequest,
    makeInventoryRoutingSourceInputFixedLocation,
    makeInventoryRoutingSourceInputPolicy,
    makeInventoryRoutingSourceInputPolicyRevision,
    makeInventoryRoutingSourceRequest
} from '../declarations/types-94.js';
export { makeMetadataPatchRequest, makeMetadataRequest, makeMoneyValue, makeOrderLineItemTaxRequest } from '../declarations/types-96.js';
export {
    makePaymentLinkCustomFieldPatchRequest,
    makePaymentLinkCustomFieldRequest,
    makePaymentLinkCustomTextConfig,
    makePaymentLinkCustomTextPatchRequest,
    makePaymentLinkEventConfigPatchRequest,
    makePaymentLinkEventConfigRequest,
    makePaymentLinkLegalConfig,
    makePaymentLinkLegalPatchRequest,
    makePaymentLinkLineItemInputBundle,
    makePaymentLinkLineItemInputCustomFixed,
    makePaymentLinkLineItemInputCustomVariable,
    makePaymentLinkLineItemInputVariant,
    makePaymentLinkLineItemPatchInputBundle,
    makePaymentLinkLineItemPatchInputCustomFixed,
    makePaymentLinkLineItemPatchInputCustomVariable,
    makePaymentLinkLineItemPatchInputVariant,
    makePaymentLinkLineItemPatchRequest,
    makePaymentLinkLineItemRequest,
    makePaymentLinkPaymentConfig,
    makePaymentLinkPaymentPatchRequest,
    makePaymentLinkRedirectsPatchRequest,
    makePaymentLinkResolvePrefillRequest,
    makePaymentLinkThemeConfig,
    makePaymentLinkThemePatchRequest
} from '../declarations/types-97.js';
export {
    makePlatformFeeRuleRequest,
    makePublicCatalogModifierInputCatalog,
    makePublicCatalogModifierInputText,
    makePublicCatalogModifierRequest,
    makePublicCatalogTextModifierRequest
} from '../declarations/types-98.js';
export { makeResolvePaymentLinkLineItemModifiers, makeResolvePaymentLinkRequest } from '../declarations/types-99.js';
export { makeSubscriptionGiftRecipientRequest, makeSubscriptionPlanChangeLineItemRequest } from '../declarations/types-100.js';
export { makeTextModifierConfigRequest, makeTextModifierRequest } from '../declarations/types-101.js';
export { makeUpdatePaymentLinkRequest } from '../declarations/types-102.js';
export interface PaymentLinksResource {
    /**
 * Creates a payment link for the authenticated merchant. Line items may use fixed prices,
 * buyer-adjustable amounts, and buyer-adjustable quantities.
 *
 * `POST /v1/payment-links`
 * @see https://developers.withflintpay.com/docs/api/payment-links#createPaymentLink
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentLinks.create({name: "example"}, { idempotencyKey: idempotencyKey })
 */
    create(params: PaymentLinksCreateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<PaymentLink, PaymentLinkResponse>>;
    /**
 * Returns a single payment link by ID. With expand=sales_summary, includes gross paid, refunded,
 * and lost dispute totals per currency.
 *
 * `GET /v1/payment-links/{payment_link_id}`
 * @param payment_link_id Flint payment link ID. Must be a valid ID with prefix pl_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payment-links#getPaymentLink
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.paymentLinks.get("pl_01KEZF7C007WDMA5P9BPZ8J2AM")
 */
    get(payment_link_id: InputValue<string>, params?: PaymentLinksGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<PaymentLink, PaymentLinkResponse>>;
    /**
 * Returns the sanitized buyer-facing payment-link snapshot and a private resolution context for
 * this browser operation.
 *
 * `GET /v1/payment-links/{payment_link_id}/public`
 * @param payment_link_id Flint payment link ID. Must be a valid ID with prefix pl_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payment-links#getPaymentLinkPublic
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.paymentLinks.getPublic("pl_01KEZF7C007WDMA5P9BPZ8J2AM")
 */
    getPublic(payment_link_id: InputValue<string>, params?: PaymentLinksGetPublicParams, options?: _SdkWithoutIdempotency<RequestOptions<never>>): Promise<WithResponseInfo<PublicPaymentLinkResult, PublicPaymentLinkResponse>>;
    /**
 * Returns a paginated list of payment links for the authenticated merchant. Default order:
 * created_at descending, then payment_link_id descending.
 *
 * `GET /v1/payment-links`
 * @see https://developers.withflintpay.com/docs/api/payment-links#listPaymentLinks
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.paymentLinks.list()
 */
    list(params?: PaymentLinksListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): Promise<WithResponseInfo<PaymentLinkListResponse, PaymentLinkListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/payment-links#listPaymentLinks
     */
    listPages(params?: PaymentLinksListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<WithResponseInfo<PaymentLinkListResponse, PaymentLinkListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/payment-links#listPaymentLinks
     */
    listItems(params?: PaymentLinksListParams, options?: _SdkWithoutIdempotency<RequestOptions<"merchant">>): AsyncGenerator<PaymentLink>;
    /**
 * Creates a buyer checkout session from an active payment link. Catalog-backed modifier
 * availability is frozen onto the checkout session and selected modifiers are resolved onto the
 * backing order. For a retry after an uncertain response, reuse the original idempotency key and
 * resolution_context.
 *
 * `POST /v1/payment-links/{payment_link_id}/resolve`
 * @param payment_link_id Flint payment link ID. Must be a valid ID with prefix pl_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payment-links#resolvePaymentLink
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentLinks.resolve("pl_01KEZF7C007WDMA5P9BPZ8J2AM", {custom_field_values:
 * {meal_preference: "Vegetarian"}, modifiers: {"general-admission": {modifiers: [{modifier_id:
 * "mod_01KEZF7C00HP1041X7TDG6WRV5", quantity: 1, type: "catalog"}, {text: {modifier_group_id:
 * "mg_01KEZF7C00VBHD29DTPF4QBB6V", value: "Extra hot"}, type: "text"}]}}, quantity_overrides:
 * {"general-admission": 2}, resolution_context: "plrc_v1.example_signed_resolution_context"}, {
 * idempotencyKey: idempotencyKey })
 */
    resolve(payment_link_id: InputValue<string>, params: PaymentLinksResolveParams, options?: RequestOptions<never>): Promise<WithResponseInfo<ResolvedPaymentLinkCheckout, ResolvePaymentLinkResponse>>;
    /**
 * Updates a payment link. Setting `status` to `inactive` closes its open, unpaid checkout
 * sessions. Payments already in progress can finish. To replace line items, custom fields, or
 * delivery methods, send the complete array with `expected_version`. To replace or remove a
 * platform fee rule, send `platform_fee_rule` with `expected_version`.
 *
 * `PATCH /v1/payment-links/{payment_link_id}`
 * @param payment_link_id Flint payment link ID. Must be a valid ID with prefix pl_. Malformed IDs
 * return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return
 * 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/payment-links#updatePaymentLink
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.paymentLinks.update("pl_01ARZ3NDEKTSV4RRFFQ69G5FAV", {description: "Updated
 * description"}, { idempotencyKey: idempotencyKey })
 */
    update(payment_link_id: InputValue<string>, params: PaymentLinksUpdateParams, options?: RequestOptions<"merchant">): Promise<WithResponseInfo<PaymentLink, PaymentLinkResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly paymentLinks: PaymentLinksResource;
}
