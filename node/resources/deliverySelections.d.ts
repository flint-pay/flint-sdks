import type { WithResponseInfo, InputValue } from '../runtime.js';
import type { ClientOptions } from '../declarations/types-8.js';
import type { DeliverySelection, DeliverySelectionListResponse } from '../declarations/types-25.js';
import type {
    DeliverySelectionResponse,
    DeliverySelectionResult,
    DeliverySelectionResultResponse,
    DeliverySelectionsCreateParams,
    DeliverySelectionsGetParams,
    DeliverySelectionsListParams,
    DeliverySelectionsReleaseParams
} from '../declarations/types-26.js';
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
    DeliverySelectionsCreateParams,
    DeliverySelectionResult,
    DeliverySelectionResultResponse,
    DeliverySelectionsGetParams,
    DeliverySelectionResponse,
    DeliverySelectionsListParams,
    DeliverySelectionsReleaseParams,
    DeliverySelectionRecipientRequestInput,
    DeliveryWindowRequest,
    DeliveryShipmentDetails
} from '../declarations/types-26.js';
export type { RequestOptions } from '../declarations/types-67.js';
export type { _SdkWithoutIdempotency } from '../declarations/types-87.js';
export type {
    DeliverySelection,
    DeliverySelectionListResponse,
    DeliverySelectionInstructionsRequestInput,
    DeliveryRecipientRequirement,
    DeliverySelectionOrder,
    DeliveryRecipientResource,
    DeliverySelectionChoiceResource,
    DeliverySelectionInstructionsRequest,
    DeliverySelectionLifecycleEventResource,
    DeliverySelectionRecipientRequest
} from '../declarations/types-25.js';
export type {
    ClientOptions,
    CheckoutSubscriptionTerms,
    CheckoutSubscriptionPricePhase,
    CheckoutSubscriptionRecurringShipping,
    CheckoutTaxCalculation,
    CheckoutTheme,
    CheckoutTipConfig
} from '../declarations/types-8.js';
export type { CreateDeliverySelectionRequestInput, CreateDeliverySelectionChoiceRequestInput } from '../declarations/types-10.js';
export type { AddressRequestInput, Address, AddressRequest } from '../declarations/types-0.js';
export type {
    AuthMode,
    BuyerAction,
    BuyerCancelActionOptions,
    BuyerCancelRetentionOffer,
    BundleComponent,
    BundleComponentVariantSummary
} from '../declarations/types-1.js';
export type { Credentials } from '../declarations/types-16.js';
export type {
    CheckoutSession,
    CheckoutMerchantSupport,
    CheckoutOnAccountTerms,
    CheckoutPaymentMethodSave,
    CheckoutPaymentConfig,
    CheckoutSessionPlatformFee,
    CheckoutPrefill,
    CheckoutProblemResource,
    CheckoutPromotionConfig,
    CheckoutRedirects,
    CheckoutSessionTax
} from '../declarations/types-7.js';
export type {
    OrderPaymentAttempt,
    OrderPaymentAttemptPaymentMethodSave,
    OrderSettlementAmounts,
    OrderLoyalty,
    OrderReturnCreditSettlement,
    OrderTax,
    OrderTaxAttention,
    OrderTaxCallbackEvaluation,
    OrderTaxExemption
} from '../declarations/types-52.js';
export type { MoneyValue, NextAction } from '../declarations/types-49.js';
export type { PaymentAttemptGiftCardRedemption } from '../declarations/types-55.js';
export type {
    PaymentErrorSummary,
    PaymentAttemptPaymentIntent,
    PaymentClientAction,
    PaymentClientActionURL,
    PaymentClientActionStripe,
    PaymentCollection,
    PaymentCollectionStripe,
    PaymentCollectionStripeElements
} from '../declarations/types-56.js';
export type {
    ErrorRemediation,
    ExpandedCustomerSummary,
    ExpandedInvoiceSummary,
    ExpandedOrderSummary,
    ExpandedPaymentIntentSummary,
    ExpandedPaymentLinkSummary,
    ExpandedPackageSummary,
    ExpandedShipmentSummary,
    ExpandedSubscriptionSummary,
    ExpandedSubscriptionPlanSummary
} from '../declarations/types-28.js';
export type { ReadinessMerchantAccountSession, PurchasedGiftCard } from '../declarations/types-65.js';
export type { ResourceReference, ResponseMeta, ResponseWarning } from '../declarations/types-68.js';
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
export type {
    CheckoutBuyerContact,
    CheckoutBuyerFields,
    CheckoutMarketingOptIn,
    CheckoutCustomTextConfig,
    CheckoutCustomerPrefill,
    CheckoutDerivedDeliveryResource,
    CheckoutGiftCardChallenge,
    CategoryReference,
    CheckoutBillingContact
} from '../declarations/types-6.js';
export type {
    CustomFieldAnswer,
    CustomFieldAnswerText,
    CustomFieldAnswerTextarea,
    CustomFieldAnswerDropdown,
    CustomFieldAnswerCheckbox,
    CustomField
} from '../declarations/types-17.js';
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
    DeliveryFulfillmentDetails,
    DeliveryChargeTaxCalculationRequest,
    DeliveryBuyerLocationResource,
    DeliveryBuyerLocationResourceAddress,
    DeliveryBuyerLocationResourceCoordinate
} from '../declarations/types-20.js';
export type { DeliveryOptionProjection, DeliveryPlan, DeliveryPickupDetails } from '../declarations/types-22.js';
export type { BuyerInstructionsConfig, BuyerExpandedOrderSummary, BuyerExpandedPaymentIntentSummary } from '../declarations/types-2.js';
export type { DeliveryLocationSummaryResource, DeliveryMerchantDiagnostic, DeliveryInventoryReservationSummary } from '../declarations/types-21.js';
export type { LicenseKeyInventoryAvailability, LegalSettings } from '../declarations/types-41.js';
export type { InventoryRoutingSource } from '../declarations/types-36.js';
export type { PricingAmounts } from '../declarations/types-62.js';
export type { InvoiceSettlementAmounts } from '../declarations/types-40.js';
export type {
    SettlementAmounts,
    SelectableOrderPaymentIntent,
    SelectedProductOption,
    SetupCollection,
    SetupCollectionStripe,
    ServiceFulfillmentDetails
} from '../declarations/types-73.js';
export type { Image, GiftCardPurchaseSnapshot } from '../declarations/types-32.js';
export type { MetadataMap } from '../declarations/types-48.js';
export type {
    PaymentSourceSummary,
    PaymentSourceAchDebitSummary,
    PaymentSourceCardSummary,
    PaymentSourceCardPresentDetails
} from '../declarations/types-59.js';
export type { PlatformFeeRule } from '../declarations/types-61.js';
export type { BuyerRefund, BuyerPaymentRefund, BuyerPauseActionOptions, BuyerPayBalanceActionOptions } from '../declarations/types-3.js';
export type {
    RefundLineItemAllocation,
    RefundLineItemAdjustmentRefund,
    RefundLineItemAdjustment,
    RefundAdjustmentReason,
    RefundLineItemAutomaticRefund,
    RefundLineItemModifierAllocation,
    RefundTaxBreakdownRefund,
    RefundTenderAllocation
} from '../declarations/types-66.js';
export type {
    OrderGiftCardAllocation,
    OrderGiftCardSelection,
    OrderLineItemModifier,
    OrderGiftCardEstimate,
    OrderGiftCardSettlement,
    OrderHandover,
    OrderHandoverCarryOut,
    OrderHandoverPickup,
    OrderLineItem,
    OrderLineItemFulfillmentQuantities,
    OrderLineItemFulfillmentRequirements,
    OrderLineItemFulfillmentComponent,
    OrderLineItemFulfillmentProfile,
    OrderLineItemRefundable,
    OrderLineSubscriptionOfferSummary,
    OrderLineSubscriptionOfferDiscount,
    OrderLineItemTax
} from '../declarations/types-51.js';
export type { SubscriptionIntervalOption, SubscriptionGiftRecipient } from '../declarations/types-77.js';
export type { SubscriptionEndAfterCycles } from '../declarations/types-76.js';
export type {
    OrderAuthorizationAmounts,
    OrderCharge,
    OrderCalculatedChargeTax,
    OrderDeliverySummary,
    OrderDeliveryDestination,
    OrderDeliveryDestinationRecipient,
    OrderDiscount,
    OrderCalculatedLineItemTax
} from '../declarations/types-50.js';
export type { BuyerRetryPaymentActionOptions } from '../declarations/types-4.js';
export type {
    Fulfillment,
    FulfillmentHold,
    FulfillmentChargeLink,
    FulfillmentLineItem,
    FulfillmentOutcome,
    FulfillmentRecipient
} from '../declarations/types-29.js';
export type { DigitalFulfillmentDetails, Dimensions, DisputesAcceptParams } from '../declarations/types-27.js';
export type { TextModifierRequest, TaxReverseCharge, TicketedEvent, Tip, TipPaymentIntentAllocation } from '../declarations/types-81.js';
export type { ShipmentFulfillmentDetails } from '../declarations/types-74.js';
export type { CatalogPricing } from '../declarations/types-5.js';
export type { GiftCardProductConfiguration, GiftCardPurchaseRecipient } from '../declarations/types-31.js';
export type { GiftCardCustomAmountBounds } from '../declarations/types-30.js';
export type { LineItemInventorySnapshot, LineItemInventoryDemand } from '../declarations/types-42.js';
export type { TaxCalculationRequest, TaxComponentRequest, TaxJurisdiction } from '../declarations/types-80.js';
export type { Weight } from '../declarations/types-86.js';
export type { LoyaltyPointsName } from '../declarations/types-44.js';
export type {
    SubscriptionPlanLineItem,
    SubscriptionPlanSwapVariant,
    SubscriptionPlanLineItemVariant,
    SubscriptionPlanLineItemBundle,
    SubscriptionPlanLineItemCustom
} from '../declarations/types-78.js';
export type {
    CustomerTaxExemptionCoverage,
    CustomerTaxExemptionCoverageAllStates,
    CustomerTaxExemptionCoverageStates,
    CustomerTaxID
} from '../declarations/types-18.js';
export type { OrderTaxLocation } from '../declarations/types-53.js';
export type { TaxBreakdown, TaxBreakdownPercentage, TaxBreakdownFlatAmount } from '../declarations/types-79.js';
export type { TipValueSettlementAllocation } from '../declarations/types-82.js';
export type { LocationCoordinate } from '../declarations/types-43.js';
export { makeAddressRequest } from '../declarations/types-87.js';
export { makeCheckoutMarketingOptIn } from '../declarations/types-88.js';
export { makeCreateDeliverySelectionChoiceRequest, makeCreateDeliverySelectionRequest } from '../declarations/types-89.js';
export {
    makeDeliverySelectionInstructionsRequest,
    makeDeliverySelectionRecipientRequest,
    makeDeliveryWindowRequest
} from '../declarations/types-93.js';
export { makeMoneyValue } from '../declarations/types-96.js';
export { makeTextModifierRequest } from '../declarations/types-101.js';
export interface DeliverySelectionsResource {
    /**
 * Selects one unexpired option per required choice group of delivery_quote_id. Replaces the
 * checkout's provisional selection and stock hold, applies delivery charges, and returns the
 * repriced order. Shipment and local delivery choices can keep a partial quote address when
 * destination_address is omitted. Missing destination members and recipient fields appear in
 * input_requirements and must be supplied by replacing the selection before payment. The selection
 * acts on the quote's checkout session. A checkout credential can select only from quotes of its
 * own checkout session; any other quote is refused as not found.
 *
 * `POST /v1/delivery-selections`
 * @see https://developers.withflintpay.com/docs/api/delivery-selections#createDeliverySelection
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.deliverySelections.create({choices: [{delivery_choice_group_id:
 * "dcgrp_01K1P6G4M7H2N8Q9R3S5T6V7WX", delivery_option_id: "dopt_01K1P6G4M7H2N8Q9R3S5T6V7WX"}],
 * delivery_quote_id: "dqt_01K1P6G4M7H2N8Q9R3S5T6V7WX", expected_delivery_selection_id: null}, {
 * idempotencyKey: idempotencyKey })
 */
    create(params: DeliverySelectionsCreateParams, options?: RequestOptions<"checkout" | "merchant">): Promise<WithResponseInfo<DeliverySelectionResult, DeliverySelectionResultResponse>>;
    /**
 * Returns one delivery selection, current or earlier, with its economics, lifecycle events, and
 * retention-aware private data. While the selection is selected, the tax on its delivery charges
 * follows the order's tax. A checkout credential receives the buyer view of its own session's
 * selections. For an issued invoice, it can also retrieve the selection named by the order's
 * governing_delivery_selection_id, whether the merchant set it or the checkout that placed the
 * order on account chose it, without the recipient's email. Other selections return 404.
 *
 * `GET /v1/delivery-selections/{delivery_selection_id}`
 * @param delivery_selection_id ID of the delivery selection to retrieve, whether current or
 * historical. Must be a valid ID with prefix dsel_. Malformed IDs return 400 INVALID_REQUEST with
 * detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/delivery-selections#getDeliverySelection
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.deliverySelections.get("dsel_01KEZF7C00QC35XBXVXQSCEB2D")
 */
    get(delivery_selection_id: InputValue<string>, params?: DeliverySelectionsGetParams, options?: _SdkWithoutIdempotency<RequestOptions<"checkout" | "merchant">>): Promise<WithResponseInfo<DeliverySelection, DeliverySelectionResponse>>;
    /**
 * Returns a checkout session's or an order's delivery selections, current and earlier, newest
 * first by created_at and delivery_selection_id, with economics, lifecycle events, and
 * retention-aware private data. Send checkout_session_id or order_id. A checkout credential must
 * send its own checkout_session_id. With a status filter, each page examines at most 500
 * selections and may hold fewer than page_size while next_page_token is present. Default order:
 * created_at descending, then delivery_selection_id descending.
 *
 * `GET /v1/delivery-selections`
 * @see https://developers.withflintpay.com/docs/api/delivery-selections#listDeliverySelections
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * client.deliverySelections.list()
 */
    list(params?: DeliverySelectionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"checkout" | "merchant">>): Promise<WithResponseInfo<DeliverySelectionListResponse, DeliverySelectionListResponse>>;
    /** Iterate pages lazily.
     * @see https://developers.withflintpay.com/docs/api/delivery-selections#listDeliverySelections
     */
    listPages(params?: DeliverySelectionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"checkout" | "merchant">>): AsyncGenerator<WithResponseInfo<DeliverySelectionListResponse, DeliverySelectionListResponse>>;
    /** Iterate items lazily.
     * @see https://developers.withflintpay.com/docs/api/delivery-selections#listDeliverySelections
     */
    listItems(params?: DeliverySelectionsListParams, options?: _SdkWithoutIdempotency<RequestOptions<"checkout" | "merchant">>): AsyncGenerator<DeliverySelection>;
    /**
 * Clears the checkout's provisional selection: releases its stock hold, removes its delivery
 * charges, and recalculates the order. Available while supported_actions lists release. A checkout
 * credential can release only its own session's selection; any other is refused as not found.
 *
 * `POST /v1/delivery-selections/{delivery_selection_id}/release`
 * @param delivery_selection_id ID of the provisional selection to withdraw. Its supported_actions
 * must include release. Must be a valid ID with prefix dsel_. Malformed IDs return 400
 * INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404
 * RESOURCE_NOT_FOUND.
 * @see https://developers.withflintpay.com/docs/api/delivery-selections#releaseDeliverySelection
 * @throws {SdkError} When the request fails; inspect `kind`, `code` and `outcome`.
 * @example
 * // Persist this key with the action before sending; reuse it for every resubmission.
 * const idempotencyKey = crypto.randomUUID();
 * client.deliverySelections.release("dsel_01KEZF7C00QC35XBXVXQSCEB2D", {}, { idempotencyKey:
 * idempotencyKey })
 */
    release(delivery_selection_id: InputValue<string>, params?: DeliverySelectionsReleaseParams, options?: RequestOptions<"checkout" | "merchant">): Promise<WithResponseInfo<DeliverySelectionResult, DeliverySelectionResultResponse>>;
}
/** API client; see README.md and RUNTIME.md#clientoptions. */
export declare class Client {
    constructor(options?: ClientOptions);
    close(): Promise<void>;
    readonly deliverySelections: DeliverySelectionsResource;
}
