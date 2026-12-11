import type { CreditNoteLineItem, CreditNoteTaxBreakdown, CreateWorkloadIdentityRequestInput } from './types-16.js';
import type {
    ExpandedInvoiceSummary,
    ExpandedPaymentMethodSummary,
    ExpandedCustomerSummary,
    ExpandedOrderSummary,
    ExpandedPaymentIntentSummary,
    FraudWarningPaymentSummary,
    ExpandedPackageSummary,
    ExpandedShipmentSummary,
    ExpandedSubscriptionPlanSummary,
    ExpandedPayoutDestinationSummary,
    ExpandedPayoutSummary
} from './types-28.js';
import type {
    MoneyValue,
    MetadataMap,
    MoneyValuePreviousAttributes,
    ModifierSet,
    ModifierSetPreviousAttributes
} from './types-48.js';
import type { TaxCurrencyConversion, TaxIdentity } from './types-80.js';
import type {
    Address,
    AcceptFulfillmentRequestInput,
    AcceptPartnerAppPlatformTermsRequestInput,
    AddLineItemsRequestInput,
    AddOrderChargeRequestInput,
    AddReturnLineItemRequestInput,
    AddRiskListItemsRequestInput
} from './types-0.js';
import type { CustomerOnAccount, CustomerPurchases, CustomerReceivables } from './types-18.js';
import type { MarketingConsent } from './types-45.js';
import type { SplitReversalReference } from './types-74.js';
import type { DeliveryFulfillmentDetails } from './types-20.js';
import type { DigitalFulfillmentDetails, Dimensions, DimensionsPreviousAttributes } from './types-27.js';
import type { FulfillmentChargeLink, FulfillmentHold, FulfillmentOutcome, FulfillmentRecipient } from './types-29.js';
import type {
    PickupFulfillmentDetails,
    PendingPaymentAction,
    PendingPaymentActionPreviousAttributes,
    PayoutTraceID
} from './types-60.js';
import type {
    ServiceFulfillmentDetails,
    ShipmentFulfillmentDetails,
    SelectedProductOption,
    SelectedProductOptionPreviousAttributes
} from './types-73.js';
import type {
    OrderLineItemModifier,
    OrderLineItemFulfillmentQuantities,
    OrderLineItemFulfillmentRequirements,
    OrderLineItemRefundable,
    OrderLineSubscriptionOfferSummary,
    OrderLineItemFulfillmentQuantitiesPreviousAttributes,
    OrderLineItemFulfillmentRequirementsPreviousAttributes,
    OrderLineItemModifierPreviousAttributes,
    OrderLineItemRefundablePreviousAttributes,
    OrderLineSubscriptionOfferSummaryPreviousAttributes
} from './types-51.js';
import type {
    GiftCardRestriction,
    GiftCardPurchaseSnapshot,
    Image,
    GiftCardPurchaseSnapshotPreviousAttributes,
    ImageAttachment,
    ImageAttachmentPreviousAttributes
} from './types-32.js';
import type {
    InventoryCountLine,
    InventoryCountObservationProvenance,
    InventoryAvailability,
    InventoryAvailabilityPreviousAttributes
} from './types-34.js';
import type { InventoryReceiptLine, InventoryReservationLine, InventoryReservationOwner } from './types-35.js';
import type { InventorySourceSystem, InventoryRoutingSource, InventoryTransferLine } from './types-36.js';
import type { InventoryActionRequired, ImagePreviousAttributes } from './types-33.js';
import type { PaymentErrorSummary, PaymentErrorSummaryPreviousAttributes } from './types-56.js';
import type { LicenseKeyRestriction, LineItemInventorySnapshot, LineItemInventorySnapshotPreviousAttributes } from './types-42.js';
import type { BundleComponent, BundleComponentPreviousAttributes } from './types-1.js';
import type { CatalogPricing } from './types-5.js';
import type {
    CategoryReference,
    CatalogPricingPreviousAttributes,
    CategoryReferencePreviousAttributes,
    CheckoutBuyerFields,
    CheckoutCustomTextConfig
} from './types-6.js';
import type { OrderCalculatedLineItemTax, OrderCalculatedLineItemTaxPreviousAttributes } from './types-50.js';
import type { PurchasedGiftCard } from './types-64.js';
import type {
    SubscribedLine,
    SubscribedLinePreviousAttributes,
    SubscriptionBillingHold,
    SubscriptionCancellationDetails,
    SubscriptionDelivery
} from './types-75.js';
import type {
    PurchasedGiftCardPreviousAttributes,
    QuantityPriceBreak,
    QuantityPriceBreakPreviousAttributes,
    RefundChargeAllocation
} from './types-65.js';
import type { OrderPaymentAttemptPaymentMethodSave, OrderPaymentAttemptPaymentMethodSavePreviousAttributes } from './types-52.js';
import type {
    PaymentAttemptGiftCardRedemption,
    PaymentAttemptPaymentIntent,
    PaymentAttemptGiftCardRedemptionPreviousAttributes,
    PaymentAttemptPaymentIntentPreviousAttributes
} from './types-55.js';
import type { CheckoutPaymentConfig, CheckoutPromotionConfig, CheckoutRedirects } from './types-7.js';
import type { CheckoutTaxConfig, CheckoutTipConfig } from './types-8.js';
import type { LegalSettings, LicenseKeyConfiguration, LicenseKeyConfigurationPreviousAttributes } from './types-41.js';
import type { PaymentLinkCustomField, PaymentLinkEventConfig, PaymentLinkLineItem } from './types-57.js';
import type { PlatformFeeRule } from './types-61.js';
import type { ThemeConfig } from './types-81.js';
import type { ResourceReference } from './types-67.js';
import type { GiftCardProductConfiguration, GiftCardProductConfigurationPreviousAttributes } from './types-31.js';
import type { PaymentRefund } from './types-58.js';
import type {
    RefundLineItemAllocation,
    RefundTaxBreakdownRefund,
    RefundTenderAllocation,
    RefundUnissuedGiftCardRecovery
} from './types-66.js';
import type {
    ReturnActor,
    ReturnCompletionBlocker,
    ReturnFinancialSummary,
    ReturnHandoffRequirement,
    ResponseMeta
} from './types-68.js';
import type { ReturnPolicyEvaluation, ReturnInspectionLineItem, ReturnLineItemEligibility, ReturnLineItemValue } from './types-69.js';
import type {
    ReturnSourceSystem,
    ReturnResolutionAdjustment,
    ReturnResolutionExecutionBlocker,
    ReturnResolutionLineItem
} from './types-71.js';
import type { ReturnReason, ReturnReceiptLineItem, ReturnReplacementLineItem } from './types-70.js';
import type {
    SubscriptionDeliveryHold,
    SubscriptionEndAfter,
    SubscriptionGiftRecipient,
    SubscriptionIntervalOption,
    SubscriptionInventoryWait,
    SubscriptionLineItem
} from './types-76.js';
import type { SubscriptionPausedDeliveryHold } from './types-77.js';
import type {
    SubscriptionPromotion,
    SubscriptionScheduledPlanChange,
    SubscriptionServiceLocation,
    SubscriptionTax
} from './types-78.js';
import type { SubscriptionUpcomingDeliveryHold } from './types-79.js';
import type { WebhookDeliveryAction } from './types-85.js';
import type {
    WebhookVerificationOptions as _SdkWebhookVerificationOptions,
    InputValue,
    CredentialProvider,
    Model
} from '../runtime.js';
import type { UpdateWorkloadIdentityRequestInput } from './types-84.js';
/**
 * A correction against an issued invoice. Credit notes reduce what is owed; refunds return what
 * was already collected.
 */
export type WebhookSnapshotCreditNote = {
    /**
     * Credit applied to the invoice, net of reversed allocations. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "allocated_money": MoneyValue;
    /**
     * Credit available to allocate or refund. Zero on draft and voided notes. On issued notes,
     * total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "available_money": MoneyValue;
    /**
     * Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no buyer tax identity was captured on the source invoice. Customer
     * deletion preserves identities captured on issued invoices and credit notes. anyOf[1]
     * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
     * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for
     * an EU, GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other
     * IDs do not change tax treatment. Tax IDs are an owned collection in display order; replacing
     * the array requires the parent's expected_version. Existing entries retain their
     * document_tax_id; omit an entry to remove it, or omit its ID to add one. anyOf[2] (Value):
     * null.
     */
    "buyer_tax_identity": ((TaxIdentity) | (null));
    /** When the credit note was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** Unique identifier of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". */
    "credit_note_id": string;
    /** Assigned at issue and stable from then on. Absent while the credit note is a draft. */
    "credit_note_number"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. `null` when unset.
     * minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string | null;
    /**
     * Summary of the source invoice. Returned only with expand=invoice. An invoice's summary
     * fields, including status, due date, and paid, outstanding, and refunded amounts, returned
     * when the invoice is expanded.
     */
    "invoice"?: ExpandedInvoiceSummary;
    /** The invoice this credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
    "invoice_id": string;
    /**
     * When the credit note was issued. Absent on a draft. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "issued_at"?: string;
    /**
     * Status of the latest refund requested through this credit note. Absent when the note has no
     * requested refund. Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     */
    "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
    /**
     * Itemized corrections against frozen invoice lines. Amount and quantity corrections share
     * each source line's remaining value, discount, and tax across issued credit notes that have
     * not been voided. Drafts reserve no credit. [] (Value): {@link CreditNoteLineItem}. One
     * correction calculated from the frozen invoice line's remaining billed value, discount, and
     * tax. The source line's inclusive or additive tax mode is preserved. Current catalog prices
     * and tax settings do not affect the correction. Stored issued values are never recalculated
     * by a read.
     */
    "line_items": Array<CreditNoteLineItem>;
    /** Free text shown on the credit note, up to 4096 characters. `null` when unset. */
    "memo": string | null;
    /** The merchant that owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Credit reserved by linked refunds that have not resolved yet. Released if a refund fails or
     * is canceled. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "pending_refund_money": MoneyValue;
    /**
     * Why the invoice is being corrected. Shown on the credit note document. Value enum:
     * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other".
     */
    "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
    /**
     * Credit consumed by linked refunds that succeeded. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "refunded_money": MoneyValue;
    /**
     * Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no seller tax identity was captured. anyOf[1] (Value): {@link
     * TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit notes. Flint
     * does not verify IDs. On a customer, automatic tax sends the tax ID for an EU, GB, AU or NZ
     * destination to its tax provider, which can apply a reverse charge; other IDs do not change
     * tax treatment. Tax IDs are an owned collection in display order; replacing the array
     * requires the parent's expected_version. Existing entries retain their document_tax_id; omit
     * an entry to remove it, or omit its ID to add one. anyOf[2] (Value): null.
     */
    "seller_tax_identity": ((TaxIdentity) | (null));
    /**
     * draft while the credit note is editable, issued once it is numbered and frozen, voided once
     * withdrawn. Value enum: "draft", "issued", "voided".
     */
    "status": "draft" | "issued" | "voided" | (string & {});
    /**
     * Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of
     * the caller's permissions; each action still requires its route's scope. Always [] when no
     * action is available. [] enum: "issue", "void". [] (Value): string. Value enum: "issue",
     * "void".
     */
    "supported_actions": Array<"issue" | "void" | (string & {})>;
    /**
     * Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns.
     * Empty when no frozen tax rows match the corrections. [] (Value): {@link
     * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
     * line.
     */
    "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
    /**
     * The credit note's VAT stated in the currency of the country that charges it, frozen at
     * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source
     * from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
     * converted the same way. Always [] on drafts and when the invoice froze no conversion. The
     * credit note PDF prints the same figures. [] (Value): {@link TaxCurrencyConversion}. VAT on
     * an issued document converted into the currency of the country whose VAT is charged.
     */
    "tax_currency_conversions": Array<TaxCurrencyConversion>;
    /**
     * The face value of the credit note, the sum of its lines. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "total_money": MoneyValue;
    /** When the credit note last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current credit note version. Send this as expected_version when updating the draft. Format:
     * int64. minimum: 1.
     */
    "version": number;
    /**
     * When the credit note was voided. Absent unless its status is voided. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "voided_at"?: string;
};
/** A merchant's customer profile. */
export type WebhookSnapshotCustomer = {
    /**
     * The customer's default billing address: a copy of the address of the saved address marked
     * is_default_billing. Read-only; change it through /v1/customers/{customer_id}/addresses.
     * Flint taxes orders with no other tax location at this address. `null` when no saved address
     * is the billing default. anyOf[1] (Value): {@link Address}. A postal address. Every address
     * has country. Addresses Flint checked as complete (customer and saved addresses, merchant,
     * location, invoice, order delivery destination, tax identity, fulfillment recipient and
     * pickup addresses) always have line1 and city, and US ones always have state and postal_code.
     * Delivery quote destinations, buyer locations and postal-code tax locations hold only what
     * was provided, such as postal_code and country. anyOf[2] (Value): null.
     */
    "billing_address": ((Address) | (null));
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Unique identifier for this customer, prefixed `cus_`. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * When this person became your customer. Null when unset. Available on merchant responses.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "customer_since_at"?: string | null;
    /**
     * ID of the invoice payment term that applies to this customer's invoices created with
     * `payment_due.type` set to `customer_default`. Absent when none is set. Example:
     * "ipt_01KEZF7C0064N1V301BBMQ37R4".
     */
    "default_invoice_payment_term_id"?: string;
    /**
     * Present only when `expand` includes `default_payment_method`; `null` when expanded and there
     * is no related payment method. anyOf[1] (Value): {@link ExpandedPaymentMethodSummary}. A
     * payment method's summary fields, including type, status, and card details, returned when the
     * payment method is expanded. anyOf[2] (Value): null.
     */
    "default_payment_method"?: ((ExpandedPaymentMethodSummary) | (null));
    /**
     * ID of the customer's default off-session payment method. Existing subscriptions keep their
     * own payment_method_id when the default changes. `null` when none is set. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "default_payment_method_id": string | null;
    /**
     * Customer email. `null` when the customer has none. Unique among the environment's customers.
     */
    "email": string | null;
    /**
     * Caller-owned identifier for this customer in an external system. `null` when none is set.
     * Not returned to customer sessions. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string | null;
    /**
     * Internal note about this customer. `null` when none is set. Not returned to customer
     * sessions.
     */
    "internal_note": string | null;
    /**
     * Flag you set on the customer, for example after checking ID in store. Promotion and delivery
     * rules can match it. Flint does not set it; it is unrelated to customer verifications, which
     * prove a buyer controls an email address.
     */
    "is_merchant_verified"?: boolean;
    /**
     * Current consent to receive the merchant’s marketing email. Absent until a grant is recorded.
     * A withdrawal retains the grant evidence. The buyer's recorded consent to receive marketing
     * email at a specific address.
     */
    "marketing_consent"?: MarketingConsent;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /** Customer name. `null` when none is set. */
    "name": string | null;
    /**
     * The customer’s approval and credit limit for orders placed on account. The customer's
     * on-account approval and credit limit.
     */
    "on_account"?: CustomerOnAccount;
    /**
     * `flint` for a customer created in Flint, or `imported` for a customer imported from your
     * payment provider account. Value enum: "flint", "provider_dashboard", "imported".
     */
    "origin"?: "flint" | "provider_dashboard" | "imported" | (string & {});
    /** Customer phone number. `null` when none is set. */
    "phone": string | null;
    /**
     * ID of the customer's direct wholesale price list. `null` when none is set. An inactive list
     * can be assigned but does not apply. Not returned to customer sessions. pattern:
     * ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q".
     */
    "price_list_id": string | null;
    /**
     * Paid order counts, most recent purchase, and settlement totals computed when read. Present
     * when expand includes purchases. A customer’s paid order activity and settlement totals,
     * computed when read.
     */
    "purchases"?: CustomerPurchases;
    /**
     * What this customer owes you on invoices: the outstanding and overdue amounts, one balance
     * per currency. Present only when `expand` includes `receivables`. A customer's receivable
     * balances by currency and when they were observed.
     */
    "receivables"?: CustomerReceivables;
    /**
     * Free-form label you assign, such as wholesale, so promotion and delivery rules can match
     * groups of customers. It is not an ID; Flint does not check it against any resource. `null`
     * when none is set. Not returned to customer sessions.
     */
    "segment": string | null;
    /**
     * The customer's default shipping address: a copy of the address of the saved address marked
     * is_default_shipping. Read-only; change it through /v1/customers/{customer_id}/addresses.
     * Checkout prefills it. `null` when no saved address is the shipping default. anyOf[1]
     * (Value): {@link Address}. A postal address. Every address has country. Addresses Flint
     * checked as complete (customer and saved addresses, merchant, location, invoice, order
     * delivery destination, tax identity, fulfillment recipient and pickup addresses) always have
     * line1 and city, and US ones always have state and postal_code. Delivery quote destinations,
     * buyer locations and postal-code tax locations hold only what was provided, such as
     * postal_code and country. anyOf[2] (Value): null.
     */
    "shipping_address": ((Address) | (null));
    /**
     * Where the customer is in the deletion lifecycle. Value enum: "active",
     * "deletion_processing", "deleted".
     */
    "status": "active" | "deletion_processing" | "deleted" | (string & {});
    /**
     * Whether Flint treats this customer as exempt from tax on their orders, so it skips tax
     * calculation for them. Not returned to customer sessions.
     */
    "tax_exempt"?: boolean;
    /**
     * Legal name, registered address and tax IDs printed on this customer's invoices and credit
     * notes. `null` when none is set. Always `null` for customer sessions. anyOf[1] (Value):
     * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit
     * notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for an EU,
     * GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other IDs do
     * not change tax treatment. Tax IDs are an owned collection in display order; replacing the
     * array requires the parent's expected_version. Existing entries retain their document_tax_id;
     * omit an entry to remove it, or omit its ID to add one. anyOf[2] (Value): null.
     */
    "tax_identity": ((TaxIdentity) | (null));
    /**
     * ID of the test clock the customer was created on. The customer and its subscriptions read
     * the clock's `frozen_at` as the current time. Present only for customers created on a test
     * clock. Not returned to customer sessions. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     */
    "test_clock_id"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** A challenge to a collected payment. */
export type WebhookSnapshotDispute = {
    /**
     * Amount in dispute. For a chargeback, this amount left your balance when the case opened; an
     * inquiry moves no money. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "amount_money": MoneyValue;
    /**
     * Whether Flint supports submitting evidence for this open dispute. It turns false when the
     * dispute closes. Use is_action_required to know whether a response is needed now.
     */
    "can_respond_with_evidence": boolean;
    /**
     * Kind of case the card network or bank opened. `status` and `is_action_required` say whether
     * a response is needed. Value enum: "inquiry", "chargeback", "compliance", "resolution",
     * "block", "other", "bank_return".
     */
    "case_type": "inquiry"
        | "chargeback"
        | "compliance"
        | "resolution"
        | "block"
        | "other"
        | "bank_return"
        | (string & {});
    /**
     * Why the dispute closed, when Flint recorded the cause. Absent when Flint has no confirmed
     * closure reason. Value enum: "merchant_accepted".
     */
    "closed_reason"?: "merchant_accepted" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Present only when `expand` includes `customer`; `null` when expanded and there is no related
     * customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary fields,
     * returned in place of a customer ID when the customer is expanded. anyOf[2] (Value): null.
     */
    "customer"?: ((ExpandedCustomerSummary) | (null));
    /**
     * The customer on the disputed payment. Absent when the payment has none. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /** Stable identifier of the dispute. Example: "du_01KEZF7C00DEJSF1KTXRT4BBQD". */
    "dispute_id": string;
    /**
     * Deadline for submitting evidence. Respond before it when is_action_required is true. `null`
     * when the dispute has no response window, such as a bank return or a case your processor gave
     * no deadline for. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "evidence_due_at": string | null;
    /**
     * How many times evidence was submitted for this dispute. 0 until you submit. Format: int32.
     */
    "evidence_submission_count": number;
    /**
     * The fraud warning the card network sent for this payment before the dispute. Absent when
     * there was none. Example: "frw_01KEZF7C00WD6W4TAFS0FH851W".
     */
    "fraud_warning_id"?: string;
    /**
     * Whether evidence is saved for this dispute, submitted or not. In test mode this includes an
     * unsubmitted draft Flint saves when the dispute first needs a response, so it doesn't mean
     * someone started a response. evidence_submission_count says whether evidence was submitted.
     */
    "has_evidence": boolean;
    /**
     * True when status is needs_response or inquiry_needs_response and the response window is
     * open. When response_unavailable_reason is managed_externally, the merchant responds in the
     * payment provider's dashboard before evidence_due_at. Evaluated when the dispute is read; in
     * a webhook payload, as of when Flint recorded the change. It turns false once evidence_due_at
     * has passed, with no event.
     */
    "is_action_required": boolean;
    /**
     * Whether evidence_due_at has passed on a dispute that had a response window, including after
     * the dispute closes. False when the dispute never had one (no deadline, or a bank return).
     * Evaluated when the dispute is read; in a webhook payload, as of when Flint recorded the
     * change. It turns true once evidence_due_at has passed, with no event.
     */
    "is_evidence_deadline_passed": boolean;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Opaque reason code assigned by the card network. Read it with the disputed payment's card
     * brand; codes differ by network. `null` when the network supplied no code or the supplied
     * code has an unsupported shape. pattern: ^[A-Z0-9.]{1,8}$.
     */
    "network_reason_code": string | null;
    /**
     * Present only when `expand` includes `order`; `null` when expanded and there is no related
     * order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields, including
     * status, payment and refund status, and pricing and settlement amounts, returned when the
     * order is expanded. anyOf[2] (Value): null.
     */
    "order"?: ((ExpandedOrderSummary) | (null));
    /**
     * ID of the order the disputed payment was for. Absent when Flint can't link the dispute to an
     * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * Always `flint`. Flint recorded this dispute on a payment it created. Value enum: "flint",
     * "provider_dashboard", "imported".
     */
    "origin"?: "flint" | "provider_dashboard" | "imported" | (string & {});
    /**
     * Present only when `expand` includes `payment_intent`; `null` when expanded and there is no
     * related payment intent. anyOf[1] (Value): {@link ExpandedPaymentIntentSummary}. A payment
     * intent's summary fields, including amount, status, and capture method, returned when the
     * payment intent is expanded. anyOf[2] (Value): null.
     */
    "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
    /**
     * ID of the payment intent that took the disputed payment. Absent when Flint can't link the
     * dispute to a payment intent. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * How the buyer paid for the disputed payment. `null` when Flint hasn't linked the dispute to
     * a payment intent that records a payment option. Value enum: "card", "apple_pay",
     * "google_pay", "affirm", "ach_debit", null.
     */
    "payment_option": "card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | null | (string & {}) | null;
    /**
     * Why the payment was disputed. A reason Flint doesn't recognize is `other`. Value enum:
     * "fraudulent", "unrecognized", "duplicate", "product_not_received",
     * "product_not_as_described", "refund_not_processed", "subscription_canceled", "noncompliant",
     * "insufficient_funds", "debit_not_authorized", "bank_account_not_found", "other".
     */
    "reason": "fraudulent"
        | "unrecognized"
        | "duplicate"
        | "product_not_received"
        | "product_not_as_described"
        | "refund_not_processed"
        | "subscription_canceled"
        | "noncompliant"
        | "insufficient_funds"
        | "debit_not_authorized"
        | "bank_account_not_found"
        | "other"
        | (string & {});
    /**
     * Evidence types that usually answer this reason, chosen by Flint, most useful first. Use the
     * ones that fit what you sold. Empty when Flint has no recommendation, including bank returns.
     * Chosen from the stored reason and case_type; in a webhook, frozen when Flint records the
     * change. [] enum: "customer_details", "customer_communication", "customer_signature",
     * "receipt", "shipping_documentation", "service_documentation", "access_activity_log",
     * "product_description", "refund_policy", "duplicate_charge_documentation",
     * "cancellation_policy". [] (Value): string. Value enum: "customer_details",
     * "customer_communication", "customer_signature", "receipt", "shipping_documentation",
     * "service_documentation", "access_activity_log", "product_description", "refund_policy",
     * "duplicate_charge_documentation", "cancellation_policy".
     */
    "recommended_evidence_types": Array<"customer_details"
        | "customer_communication"
        | "customer_signature"
        | "receipt"
        | "shipping_documentation"
        | "service_documentation"
        | "access_activity_log"
        | "product_description"
        | "refund_policy"
        | "duplicate_charge_documentation"
        | "cancellation_policy"
        | (string & {})>;
    /**
     * Why a response is unavailable when can_respond_with_evidence is false. Absent when no reason
     * is reported. response_window_unavailable means no evidence deadline was supplied.
     * managed_externally means the merchant responds in the payment provider's dashboard. Value
     * enum: "bank_return_not_contestable", "response_window_unavailable", "managed_externally".
     */
    "response_unavailable_reason"?: "bank_return_not_contestable" | "response_window_unavailable" | "managed_externally" | (string & {});
    /**
     * Fixed seller allocations on the payment, each naming its payment split and reversal. Present
     * only when the payment has splits; an empty array means no seller share was allocated. Read
     * PaymentSplit.reversals for status, shortfall, and reinstated amounts. [] (Value): {@link
     * SplitReversalReference}. A fixed allocation referencing a read-only reversal nested in a
     * payment split. This reference has no independent lifecycle or write routes.
     */
    "split_reversals"?: Array<SplitReversalReference>;
    /**
     * Where the dispute stands. `needs_response` and `inquiry_needs_response` ask you to respond;
     * `inquiry_closed`, `won`, `lost`, and `prevented` are final. Value enum:
     * "inquiry_needs_response", "inquiry_under_review", "inquiry_closed", "needs_response",
     * "under_review", "won", "lost", "prevented", "other".
     */
    "status": "inquiry_needs_response"
        | "inquiry_under_review"
        | "inquiry_closed"
        | "needs_response"
        | "under_review"
        | "won"
        | "lost"
        | "prevented"
        | "other"
        | (string & {});
    /**
     * Recorded time of the current status. On first observation this is the dispute creation time.
     * Later status changes use the provider event time when available, or the time Flint observed
     * the change. This may not be the exact decision or submission time. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "status_changed_at"?: string;
    /**
     * Lifecycle actions Flint accepts now. Evaluated when the dispute is read; in a webhook
     * payload, as of when Flint recorded the change. It turns empty once evidence_due_at has
     * passed, with no event. [] enum: "accept". [] (Value): string. Value enum: "accept".
     */
    "supported_actions": Array<"accept" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
};
/** A notice that a payment may be fraudulent. */
export type WebhookSnapshotFraudWarning = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Present only when `expand` includes `dispute`; `null` when expanded and there is no related
     * dispute. anyOf[1] (Value): {@link WebhookSnapshotDispute}. A challenge to a collected
     * payment. anyOf[2] (Value): null.
     */
    "dispute"?: ((WebhookSnapshotDispute) | (null));
    /**
     * The dispute that opened on this payment after the warning. `null` when no dispute has
     * opened. Example: "du_01KEZF7C00DEJSF1KTXRT4BBQD".
     */
    "dispute_id": string | null;
    /**
     * The kind of fraud the card network reported. Value enum: "card_never_received",
     * "fraudulent_card_application", "made_with_counterfeit_card", "made_with_lost_card",
     * "made_with_stolen_card", "unauthorized_use_of_card", "other".
     */
    "fraud_type": "card_never_received"
        | "fraudulent_card_application"
        | "made_with_counterfeit_card"
        | "made_with_lost_card"
        | "made_with_stolen_card"
        | "unauthorized_use_of_card"
        | "other"
        | (string & {});
    /**
     * Unique identifier for this fraud warning, prefixed `frw_`. Example:
     * "frw_01KEZF7C00WD6W4TAFS0FH851W".
     */
    "fraud_warning_id": string;
    /**
     * true until the payment is refunded in full, a dispute opens on it, or the card network marks
     * the warning resolved; after that it stays false. A partial refund doesn't change it.
     */
    "is_actionable": boolean;
    /**
     * Present only when `expand` includes `payment_intent`; `null` when expanded and there is no
     * related payment intent. anyOf[1] (Value): {@link ExpandedPaymentIntentSummary}. A payment
     * intent's summary fields, including amount, status, and capture method, returned when the
     * payment intent is expanded. anyOf[2] (Value): null.
     */
    "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
    /** ID of the payment the warning is about. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
    "payment_intent_id": string;
    /**
     * The payment's amount, buyer email, and card, for recognizing it. Payment details shown on a
     * public fraud warning: amount, buyer email, card brand, and last four digits.
     */
    "payment_summary": FraudWarningPaymentSummary;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "reported_at": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
};
/** Work required to deliver an order's items. */
export type WebhookSnapshotFulfillment = {
    /**
     * Current hold details. Present exactly when status is on_hold. A hold on a fulfillment, with
     * its reason, who placed it, and when it became active.
     */
    "active_hold"?: FulfillmentHold;
    /**
     * Earliest time Flint can complete this shipment fulfillment automatically. Null when
     * automatic completion does not apply. A timestamp in the past means the shipment is due for
     * the next hourly run. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "automatic_completion_at"?: string | null;
    /**
     * Order charges associated with this fulfillment. [] (Value): {@link FulfillmentChargeLink}.
     * Links a fulfillment to an order charge by `order_charge_id`.
     */
    "charges"?: Array<FulfillmentChargeLink>;
    /**
     * When the fulfillment was completed. Mirrors the completion time for its type: delivered_at
     * for shipment, local delivery, and digital fulfillments, picked_up_at for pickup,
     * service_details.completed_at for service fulfillments, and the order's paid_at for handovers
     * completed at payment. Omitted until a completion time is recorded. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "completed_at"?: string;
    /**
     * When the fulfillment was created, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "created_at": string;
    /**
     * Customer receiving this fulfillment, when one is set. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Delivery choice group that created this fulfillment. `null` when the merchant created the
     * fulfillment or checkout created it without a delivery quote. Always present with merchant
     * credentials. Example: "dcgrp_01KEZF7C00KYKJQ897HWM86AT8".
     */
    "delivery_choice_group_id"?: string | null;
    /**
     * Execution leg of the selected delivery option that created this fulfillment. `null` when the
     * merchant created the fulfillment or checkout created it without a delivery quote. Always
     * present with merchant credentials. Example: "dleg_01KEZF7C00VB59BKTRC8W4KR4M".
     */
    "delivery_execution_leg_id"?: string | null;
    /**
     * Delivery method chosen for this fulfillment. `null` when the merchant created the
     * fulfillment or checkout created it without a delivery quote. Also `null` when it was created
     * before this field was added. Always present with merchant credentials. Example:
     * "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
     */
    "delivery_method_id"?: string | null;
    /**
     * Delivery selection that created this fulfillment. `null` when the merchant created the
     * fulfillment or checkout created it without a delivery quote. Always present with merchant
     * credentials. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     */
    "delivery_selection_id"?: string | null;
    /**
     * Device associated with the fulfillment, when one is recorded. Example:
     * "dev_01KEZF7C0051ZP8MZSGHP989F6".
     */
    "device_id"?: string;
    /**
     * Delivery URL and completion time for a digital fulfillment. Details of a digital
     * fulfillment: when it was delivered (`delivered_at`) and its `delivery_url`.
     */
    "digital_details"?: DigitalFulfillmentDetails;
    /**
     * First time this fulfillment reached dispatched. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "dispatched_at"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /** Stable identifier of the fulfillment. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". */
    "fulfillment_id": string;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     */
    "idempotency_key"?: string | null;
    /**
     * Order lines and quantities allocated to this fulfillment. [] (Value): {@link
     * WebhookSnapshotFulfillmentLineItem}. An order line item and quantity included in a
     * fulfillment, with the modifiers applied to it.
     */
    "line_items": Array<WebhookSnapshotFulfillmentLineItem>;
    /**
     * Courier, delivery window, and handoff details for a local delivery fulfillment. Details of a
     * local delivery fulfillment: courier, timing window, instructions, and tracking. Some fields
     * are omitted for credentials that don't act for the verified customer.
     */
    "local_delivery_details"?: DeliveryFulfillmentDetails;
    /**
     * Merchant location responsible for this fulfillment. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id"?: string;
    /**
     * Caller-owned key-value metadata associated with the fulfillment. Caller-owned key-value data
     * stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned.
     * Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those
     * limits may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /**
     * Order summary returned when the order relationship is expanded. Present only when `expand`
     * includes `order`; `null` when expanded and there is no related order. anyOf[1] (Value):
     * {@link ExpandedOrderSummary}. An order's summary fields, including status, payment and
     * refund status, and pricing and settlement amounts, returned when the order is expanded.
     * anyOf[2] (Value): null.
     */
    "order"?: ((ExpandedOrderSummary) | (null));
    /** Order whose items this fulfillment delivers. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /**
     * Human-readable number of the order this fulfillment belongs to. Omitted when the order has
     * no number.
     */
    "order_number"?: string;
    /**
     * Terminal outcome details. Present exactly when status is no_show. The terminal outcome
     * recorded for a fulfillment, such as a no-show, with its reason, notes, and when it occurred.
     */
    "outcome"?: FulfillmentOutcome;
    /**
     * Packages associated with this fulfillment. [] (Value): {@link ExpandedPackageSummary}. A
     * package's summary fields, including carrier, tracking, status, and supported actions,
     * returned when the package is expanded.
     */
    "packages"?: Array<ExpandedPackageSummary>;
    /**
     * First time this fulfillment reached packed. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "packed_at"?: string;
    /**
     * First time this fulfillment reached picked. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "picked_at"?: string;
    /**
     * Pickup window, pickup mode, and handoff times for a pickup fulfillment. Pickup details. For
     * a pickup that checkout creates, location_name, address, and instructions name the store the
     * buyer chose and the delivery method's pickup instructions. The note the buyer left for the
     * store is in recipient.instructions.
     */
    "pickup_details"?: PickupFulfillmentDetails;
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified. The recipient of a fulfillment, with name, email, phone, address, and handling
     * instructions.
     */
    "recipient"?: FulfillmentRecipient;
    /**
     * Derived start of the service schedule or pickup, local delivery, or shipment window. Null
     * when no schedule is booked, including digital fulfillments. Details remain the authoritative
     * schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last
     * descending. Sorting by due_at compares this same value with nulls last ascending and first
     * descending. Ties use fulfillment_id in the same direction. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "scheduled_start_at": string | null;
    /**
     * Schedule and completion details for a service fulfillment. Details of a service fulfillment:
     * the scheduled start and end, timezone, completion time, and notes.
     */
    "service_details"?: ServiceFulfillmentDetails;
    /**
     * Shipping schedule and ship time for a shipment fulfillment. Present only on shipment
     * fulfillments with at least one value. Details of a shipment fulfillment: the shipping
     * window, timezone, and when the shipment was handed to the carrier.
     */
    "shipment_details"?: ShipmentFulfillmentDetails;
    /**
     * Shipments associated with this fulfillment. [] (Value): {@link ExpandedShipmentSummary}. A
     * shipment's summary fields, including direction, status, and package count, returned when the
     * shipment is expanded.
     */
    "shipments"?: Array<ExpandedShipmentSummary>;
    /**
     * Current fulfillment lifecycle status. Read supported_actions for available transitions. -
     * `pending`: Work has not started and has not been accepted. Approval may be required before
     * work can begin. - `accepted`: The provider accepted the fulfillment; work has not started. -
     * `on_hold`: Work is paused. Release the hold to restore active_hold.previous_status, or use a
     * supported forward action. - `in_progress`: Work has started and is not yet ready or
     * complete. - `ready`: The fulfillment is ready for pickup, handoff, or completion. -
     * `completed`: All fulfillment work completed successfully. - `canceled`: The fulfillment was
     * intentionally canceled and will not continue. - `failed`: The fulfillment could not be
     * completed. Resolve the recorded reason before creating replacement work. - `scheduled`: The
     * fulfillment is scheduled for its recorded service or pickup window. - `preparing`: Warehouse
     * or provider preparation is underway. - `picked`: The assigned items have been picked. -
     * `packed`: The assigned items have been packed. - `dispatched`: The fulfillment left its
     * origin for delivery or handoff. - `no_show`: A service appointment was missed. Read outcome
     * for the recorded reason. Value enum: "pending", "accepted", "on_hold", "in_progress",
     * "ready", "completed", "canceled", "failed", "scheduled", "preparing", "picked", "packed",
     * "dispatched", "no_show".
     */
    "status": "pending"
        | "accepted"
        | "on_hold"
        | "in_progress"
        | "ready"
        | "completed"
        | "canceled"
        | "failed"
        | "scheduled"
        | "preparing"
        | "picked"
        | "packed"
        | "dispatched"
        | "no_show"
        | (string & {});
    /**
     * Read-only lifecycle actions accepted now, based on the fulfillment, its order payment
     * status, holds, and shipment progress. Empty when none are available. Values name the verb
     * route with hyphens replaced by underscores. Always present with merchant credentials. []
     * enum: "accept", "cancel", "complete", "dispatch", "fail", "hold", "mark_no_show",
     * "mark_packed", "mark_picked", "mark_preparing", "mark_ready", "release_hold", "schedule",
     * "start". [] (Value): string. Value enum: "accept", "cancel", "complete", "dispatch", "fail",
     * "hold", "mark_no_show", "mark_packed", "mark_picked", "mark_preparing", "mark_ready",
     * "release_hold", "schedule", "start".
     */
    "supported_actions"?: Array<"accept"
        | "cancel"
        | "complete"
        | "dispatch"
        | "fail"
        | "hold"
        | "mark_no_show"
        | "mark_packed"
        | "mark_picked"
        | "mark_preparing"
        | "mark_ready"
        | "release_hold"
        | "schedule"
        | "start"
        | (string & {})>;
    /**
     * When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This
     * records the state transition; completed_at records completion evidence supplied for the
     * fulfillment. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "terminal_at"?: string;
    /**
     * How the items are delivered: shipment, pickup, local delivery, digital delivery, or service.
     * Value enum: "shipment", "pickup", "local_delivery", "digital", "service", "handover".
     */
    "type": "shipment" | "pickup" | "local_delivery" | "digital" | "service" | "handover" | (string & {});
    /**
     * When the fulfillment was last updated, in RFC3339 format. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at": string;
    /** Monotonic fulfillment version for expected_version checks. Format: uint64. minimum: 1. */
    "version": number;
};
/** An order line item and quantity included in a fulfillment, with the modifiers applied to it. */
export type WebhookSnapshotFulfillmentLineItem = {
    /**
     * Bundle component this row counts, in component units. `null` when the line isn't a bundle
     * component. Look it up in the order line's bundle_components. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     */
    "bundle_component_id": string | null;
    /**
     * Modifier selections snapshotted from the order line for fulfillment. [] (Value): {@link
     * OrderLineItemModifier}. A modifier selected on an order line item.
     */
    "modifiers"?: Array<OrderLineItemModifier>;
    /** Order that owns the referenced line item. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /**
     * Order line whose quantity is allocated to the fulfillment. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id": string;
    /**
     * Whole-number quantity in component units for a bundle component, or line units otherwise;
     * fractional quantities are not supported. Format: int64.
     */
    "quantity": number;
    /**
     * Units on this fulfillment line that the buyer no longer paid for after a refund or order
     * edit. Flint assigns these units to unsent fulfillments in creation order. Zero for sent or
     * ended fulfillments, or when no units on this line were refunded. The count uses component
     * units for bundle components, and fractional quantities are not supported. Format: int64.
     * minimum: 0.
     */
    "refunded_quantity"?: number;
};
/**
 * Merchant-issued purchased gift card. Posted balance includes reserved value; available value is
 * balance minus reservations. Frozen value remains part of outstanding liability. Gift cards are
 * independent resources and cannot be transferred across merchants or currencies.
 */
export type WebhookSnapshotGiftCard = {
    /**
     * The balance minus reserved value: what can be spent now. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "available_money": MoneyValue;
    /**
     * The posted balance, including value reserved for redemptions in progress. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "balance_money": MoneyValue;
    /**
     * Origin of the current code: generated means Flint issued a random code; imported means the
     * merchant supplied an existing code during import. Rotating the code resets this to
     * generated. Value enum: "generated", "imported".
     */
    "code_source": "generated" | "imported" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     * Value enum: "USD".
     */
    "currency": "USD" | (string & {});
    /**
     * ID of the customer associated with the card. `null` when no customer is associated. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string | null;
    /**
     * Caller-owned identifier for this resource in an external system. `null` when none is set.
     * minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string | null;
    /**
     * Unique identifier for this gift card, prefixed `gc_`. Example:
     * "gc_01KEZF7C00RT1618WYBM1Y94CG".
     */
    "gift_card_id": string;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key"?: string | null;
    /**
     * RFC3339 timestamp. `null` when no value has been loaded onto the card. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "last_loaded_at": string | null;
    /**
     * RFC3339 timestamp. `null` when the card has never been redeemed. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "last_redeemed_at": string | null;
    /**
     * Last four characters of the card's current code. Letters are uppercase. minLength: 4.
     * maxLength: 4.
     */
    "last4": string;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Value held for redemptions in progress. It isn't available to other payments until the
     * redemption succeeds or is released. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "reserved_money": MoneyValue;
    /**
     * The restrictions that keep the card frozen. unfreeze is supported only when every
     * restriction is merchant_freeze. A funding_dispute with dispute_status lost needs a gift card
     * funding disposition. [] (Value): {@link GiftCardRestriction}. A restriction on a gift card,
     * either a merchant freeze or a funding dispute, with its reason or dispute details.
     */
    "restrictions": Array<GiftCardRestriction>;
    /**
     * Where the card is in its lifecycle. Only an `active` card can be spent. Value enum:
     * "pending", "active", "frozen", "closed".
     */
    "status": "pending" | "active" | "frozen" | "closed" | (string & {});
    /**
     * Lifecycle actions accepted for the stored card state, independent of the caller's
     * credentials. Empty when no action is available. [] enum: "adjust_balance", "cash_out",
     * "close", "freeze", "unfreeze". [] (Value): string. Value enum: "adjust_balance", "cash_out",
     * "close", "freeze", "unfreeze".
     */
    "supported_actions": Array<"adjust_balance" | "cash_out" | "close" | "freeze" | "unfreeze" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64.
     */
    "version": number;
};
/** A physical count used to reconcile stock. */
export type WebhookSnapshotInventoryCount = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "applied_at"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key"?: string | null;
    /**
     * Unique identifier for this inventory count, prefixed `invc_`. Example:
     * "invc_01KEZF7C00B47NXRE3ET37QQ59".
     */
    "inventory_count_id": string;
    /**
     * Count lines, one for each inventory item being counted. [] (Value): {@link
     * InventoryCountLine}. One item's line in an inventory count, with the quantities Flint
     * expected, the quantities counted, and the variance applied.
     */
    "lines": Array<InventoryCountLine>;
    /** ID of the Location whose stock is counted. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". */
    "location_id": string;
    /**
     * Source system, actor, and time reported with the count's observations. Where an inventory
     * count came from: the source system, an external actor ID, and when the event occurred.
     */
    "observation_provenance"?: InventoryCountObservationProvenance;
    /**
     * Whether the count is still open. Applying or canceling a `draft` count ends it. Value enum:
     * "draft", "applied", "canceled".
     */
    "status": "draft" | "applied" | "canceled" | (string & {});
    /**
     * Actions that can change this count now. A draft can be canceled, and applied once every line
     * has an observation. Empty after the count is applied or canceled. [] enum: "apply",
     * "cancel". [] (Value): string. Value enum: "apply", "cancel".
     */
    "supported_actions": Array<"apply" | "cancel" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: uint64. minimum: 1.
     */
    "version": number;
};
/**
 * Returned units received into Inventory, from a Return disposition or against the reservation
 * line that consumed them. For supplier deliveries, use POST /v1/inventory-adjustments with
 * reason: received.
 */
export type WebhookSnapshotInventoryReceipt = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_actor_id"?: string;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key"?: string | null;
    /**
     * Unique identifier for this inventory receipt, prefixed `invrec_`. Example:
     * "invrec_01KEZF7C00JXXCYA06SH8RCM2N".
     */
    "inventory_receipt_id": string;
    /**
     * Received lines, each with the item, receiving Location, quantity, and disposition. []
     * (Value): {@link InventoryReceiptLine}. One line of an inventory receipt: a quantity of an
     * item received at a Location with its disposition.
     */
    "lines": Array<InventoryReceiptLine>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /**
     * ID of the Return disposition this receipt records. Absent when the receipt isn't linked to a
     * Return. Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW".
     */
    "return_disposition_id"?: string;
    /**
     * ID of the Return these units came back on. Absent when the receipt isn't linked to a Return.
     * Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id"?: string;
    /**
     * System the change came from, such as a point-of-sale or warehouse system. `null` when the
     * request named no source system. anyOf[1] (Value): {@link InventorySourceSystem}. The system
     * an inventory event came from, such as manual entry, a point of sale, a warehouse system, or
     * Flint, with your source identifier when it applies. anyOf[2] (Value): null.
     */
    "source_system": ((InventorySourceSystem) | (null));
};
/**
 * A claim on stock. Quantity moves from held to committed to consumed, and can be released or
 * reallocated.
 */
export type WebhookSnapshotInventoryReservation = {
    /**
     * How the reservation ended. adopted when its remaining held stock moved to a delivery
     * selection. mixed when more than one terminal outcome applied. `null` when the reservation
     * isn't closed. Value enum: "consumed", "released", "expired", "reallocated", "adopted",
     * "mixed", null.
     */
    "closed_reason"?: "consumed"
        | "released"
        | "expired"
        | "reallocated"
        | "adopted"
        | "mixed"
        | null
        | (string & {})
        | null;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Deadline for held or unconfirmed backordered quantity. While an order payment waits for a
     * buyer action, this is the earlier of the stock hold deadline and the payment attempt
     * deadline. Flint can keep stock held while the payment outcome is uncertain. `null` when no
     * line holds quantity or has unconfirmed backordered quantity. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string | null;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key"?: string | null;
    /**
     * Present when the claim needs a merchant action before commerce can continue. Says that an
     * inventory reservation needs action, with the `reason` and the reservation lines affected.
     */
    "inventory_action_required"?: InventoryActionRequired;
    /**
     * Unique identifier for this inventory reservation, prefixed `invr_`. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12".
     */
    "inventory_reservation_id": string;
    /**
     * How Flint chooses the Locations that serve the reservation: one fixed Location, an
     * allocation policy, or a specific policy revision. Where an order, payment link, or
     * reservation routes inventory from: a fixed Location, an inventory allocation policy, or one
     * policy revision.
     */
    "inventory_routing_source": InventoryRoutingSource;
    /**
     * Allocations of the reserved stock, one for each item and Location. [] (Value): {@link
     * InventoryReservationLine}. One item's location allocation within a reservation.
     */
    "lines": Array<InventoryReservationLine>;
    /**
     * Who holds the reservation: a `key` you choose, or an order Flint holds the stock for. Who
     * holds an inventory reservation: either a merchant claim identified by your `key`, or an
     * order.
     */
    "owner": InventoryReservationOwner;
    /**
     * Set on a reservation whose claim Flint moved when it rerouted an order: the replacement
     * reservation that now holds the quantity named in this reservation's reallocated_quantity.
     * Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     */
    "replacement_inventory_reservation_id"?: string;
    /**
     * Set on a replacement reservation: the reservation whose claim Flint moved here when it
     * rerouted an order. This reservation holds the quantity that reservation reports as
     * reallocated_quantity. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     */
    "source_inventory_reservation_id"?: string;
    /**
     * active while any held, committed, or backordered quantity remains; closed once none does.
     * Value enum: "active", "closed".
     */
    "status": "active" | "closed" | (string & {});
    /**
     * Actions that can change this reservation now. Empty for a closed reservation and for one
     * Flint holds for an order. Resending targets already applied succeeds in any status. Computed
     * when Flint produced this response or event, so replays and webhooks keep their original
     * value. [] enum: "commit", "consume", "release". [] (Value): string. Value enum: "commit",
     * "consume", "release".
     */
    "supported_actions": Array<"commit" | "consume" | "release" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * The reservation version. Send it as expected_version to reject a write if the reservation
     * changed. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** Stock moving between locations. */
export type WebhookSnapshotInventoryTransfer = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "closed_at"?: string;
    /**
     * How the transfer ended. `null` when the transfer isn't closed. Value enum: "received",
     * "canceled", "received_with_cancellation", "returned", "lost", "mixed", null.
     */
    "closed_reason"?: "received"
        | "canceled"
        | "received_with_cancellation"
        | "returned"
        | "lost"
        | "mixed"
        | null
        | (string & {})
        | null;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "departed_at"?: string;
    /** ID of the Location the stock goes to. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". */
    "destination_location_id": string;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key"?: string | null;
    /**
     * Unique identifier for this inventory transfer, prefixed `invtr_`. Example:
     * "invtr_01KEZF7C00HKPTX1QRZ8Y1M6BP".
     */
    "inventory_transfer_id": string;
    /**
     * Owned collection of transfer lines. Lines have no lifecycle outside this transfer; PATCH
     * replaces the full collection. [] (Value): {@link InventoryTransferLine}. One line of an
     * inventory transfer, with its quantities.
     */
    "lines": Array<InventoryTransferLine>;
    /** Free-text note about the transfer. */
    "note"?: string;
    /** ID of the Location the stock leaves. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". */
    "origin_location_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "received_at"?: string;
    /**
     * Where the transfer stands, worked out from the quantities that have left the origin and have
     * since been received, returned, or reported lost. Value enum: "draft", "in_transit",
     * "partially_resolved", "closed".
     */
    "status": "draft" | "in_transit" | "partially_resolved" | "closed" | (string & {});
    /**
     * Actions that can change this transfer now. `depart` and `cancel` need units that haven't
     * left the origin. `receive`, `return_to_origin`, and `report_loss` need units in transit.
     * Empty once the transfer is closed. [] enum: "depart", "receive", "return_to_origin",
     * "report_loss", "cancel". [] (Value): string. Value enum: "depart", "receive",
     * "return_to_origin", "report_loss", "cancel".
     */
    "supported_actions": Array<"depart" | "receive" | "return_to_origin" | "report_loss" | "cancel" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: uint64. minimum: 1.
     */
    "version": number;
};
/**
 * A recorded offline payment against an invoice. Its amount contributes to invoice paid_money
 * while recorded. Reversing it restores outstanding_money, or written_off_money if the invoice was
 * written off. A payment can cover principal and late fees. Manual payments are separate from
 * online payment attempts.
 */
export type WebhookSnapshotInvoiceManualPayment = {
    /**
     * Full amount received, including any principal and late fees covered. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key"?: string | null;
    /** The invoice this payment was recorded against. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
    "invoice_id": string;
    /**
     * Stable payment ID. IDs begin with omp_. Gift card loads funded by this payment expose this
     * value as source.order_manual_payment_id. Example: "omp_01KEZF7C007J18203RBJKB9TYE".
     */
    "invoice_manual_payment_id": string;
    /** Note about the offline payment, up to 4096 characters. minLength: 1. maxLength: 4096. */
    "note"?: string;
    /**
     * Caller-owned check, wire, or bank reference, stored unmodified. minLength: 1. maxLength:
     * 255.
     */
    "payment_reference"?: string;
    /** When the payment was received. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "received_at": string;
    /**
     * Note supplied when reversing the payment. Present only when reversed and a note was
     * supplied. minLength: 1. maxLength: 4096.
     */
    "reversal_note"?: string;
    /**
     * When the payment was reversed. Present only when reversed. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "reversed_at"?: string;
    /**
     * Whether the payment is recorded or has been reversed in full. Value enum: "recorded",
     * "reversed".
     */
    "status": "recorded" | "reversed" | (string & {});
    /**
     * Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of
     * the caller's permissions; each action still requires its route's scope. Always [] when no
     * action is available. [] enum: "reverse". [] (Value): string. Value enum: "reverse".
     */
    "supported_actions": Array<"reverse" | (string & {})>;
};
/** An attempt to collect payment for an invoice. */
export type WebhookSnapshotInvoicePaymentAttempt = {
    /**
     * When the attempt was canceled. An attempt canceled with its checkout session before payment
     * started may not have it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "canceled_at"?: string;
    /**
     * When cancellation of this attempt was last requested. It stays set when the payment
     * processor refuses the cancellation or the payment settles first, so read status and
     * canceled_at for the outcome. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "cancellation_requested_at"?: string;
    /**
     * The hosted or headless checkout session the buyer pays through. Absent for automatic
     * charges. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "checkout_session_id"?: string;
    /**
     * The amount this attempt collects: the outstanding balance, or the targeted schedule entry's
     * outstanding amount. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "expected_amount_money": MoneyValue;
    /**
     * When a checkout attempt expires, matching its checkout session. Absent for automatic
     * charges. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "expires_at"?: string;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     */
    "idempotency_key"?: string | null;
    /** The invoice this attempt collects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
    "invoice_id": string;
    /** Flint invoice payment attempt ID. Example: "invpa_01KEZF7C00PMWEDPAYYEKDTPBX". */
    "invoice_payment_attempt_id": string;
    /**
     * The schedule entry this attempt collects. Absent when the attempt collects the invoice
     * balance. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
     */
    "invoice_schedule_entry_id"?: string;
    /**
     * Why the payment failed. Present only when status is failed. A summary of why a payment
     * attempt failed, with a normalized error code, a message, the failure time, and remediation.
     */
    "last_payment_error"?: PaymentErrorSummary;
    /**
     * The payment intent behind this attempt. Absent until payment starts, such as a hosted
     * attempt the buyer hasn't paid yet. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * How the attempt collects: card, including Apple Pay, Google Pay, and Affirm, or ACH debit.
     * Value enum: "card", "ach_debit", "gift_card".
     */
    "rail": "card" | "ach_debit" | "gift_card" | (string & {});
    /**
     * When this attempt first settled successfully. Duplicate payment notifications preserve this
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "settled_at"?: string;
    /** When the attempt was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "started_at"?: string;
    /**
     * Current payment attempt status. succeeded means this attempt completed successfully, even if
     * the invoice still has an outstanding balance. invoice_payment_attempt.succeeded reports that
     * completion. Value enum: "open", "succeeded", "failed", "canceled", "expired", "processing".
     */
    "status": "open" | "succeeded" | "failed" | "canceled" | "expired" | "processing" | (string & {});
    /**
     * Lifecycle actions accepted now. An open or processing attempt can be canceled; the payment
     * processor can still refuse cancellation. [] enum: "cancel". [] (Value): string. Value enum:
     * "cancel".
     */
    "supported_actions": Array<"cancel" | (string & {})>;
    /**
     * When this attempt last changed. Duplicate payment notifications preserve this timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "updated_at": string;
};
/** A license key issued to a buyer, with its display suffix. */
export type WebhookSnapshotLicenseKey = {
    /** Maximum active installations. Null when activations are unlimited. Format: int32. */
    "activation_limit": number | null;
    /** Number of currently active installations. Format: int32. */
    "active_activation_count": number;
    /**
     * ID of the component in the order line's bundle_components that this key was issued for. Null
     * when the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     */
    "bundle_component_id"?: string | null;
    /** When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The linked customer. Present only when `expand` includes `customer`; `null` when expanded
     * and there is no related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A
     * customer's summary fields, returned in place of a customer ID when the customer is expanded.
     * anyOf[2] (Value): null.
     */
    "customer"?: ((ExpandedCustomerSummary) | (null));
    /**
     * The current customer of the owning order or subscription. Null when the order has no linked
     * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string | null;
    /**
     * When the key expires. Null when no expiry is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string | null;
    /** Last four characters of the assigned key. Null when the key is awaiting assignment. */
    "key_last4": string | null;
    /** Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
    "license_key_id": string;
    /**
     * The source pool ID. Null when the key is generated. Example:
     * "lkp_01KEZF7C00AQV1X2DPWG2NXS7H".
     */
    "license_key_pool_id": string | null;
    /**
     * Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys
     * starting with flint_ are reserved for Flint and are not returned. Writes follow the limits
     * on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy
     * them.
     */
    "metadata": MetadataMap;
    /**
     * The linked order. Present only when `expand` includes `order`; `null` when expanded and
     * there is no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's
     * summary fields, including status, payment and refund status, and pricing and settlement
     * amounts, returned when the order is expanded. anyOf[2] (Value): null.
     */
    "order"?: ((ExpandedOrderSummary) | (null));
    /**
     * The owning order or the order that started the subscription. Null when a subscription has no
     * starting order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string | null;
    /**
     * The owning order line. Null when the key belongs to a subscription line. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id": string | null;
    /**
     * The product ID. For a bundle key, this identifies the component's product. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id": string;
    /**
     * Restrictions currently in force. [] (Value): {@link LicenseKeyRestriction}. One occurrence
     * of a cause keeping the key disabled.
     */
    "restrictions": Array<LicenseKeyRestriction>;
    /** How the key was supplied. Value enum: "generated", "pool". */
    "source": "generated" | "pool" | (string & {});
    /**
     * Whether the key is usable. Expiry takes effect at expires_at. Value enum: "pending",
     * "active", "disabled", "expired".
     */
    "status": "pending" | "active" | "disabled" | "expired" | (string & {});
    /**
     * The owning subscription. Null when the key belongs to an order line. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id": string | null;
    /**
     * The owning subscription line. Null when the key belongs to an order line. Example:
     * "sli_01KEZF7C00PPWVJ2N321V84ASA".
     */
    "subscription_line_item_id": string | null;
    /**
     * Lifecycle actions currently available for this key. [] enum: "disable", "reinstate". []
     * (Value): string. Value enum: "disable", "reinstate".
     */
    "supported_actions": Array<"disable" | "reinstate" | (string & {})>;
    /**
     * The key's position on the owning line, starting at 1. For a bundle line, keys are numbered
     * in bundle_components order. Use bundle_component_id to identify the component. Format:
     * int32.
     */
    "unit_ordinal": number;
    /**
     * When the license key version last changed. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at": string;
    /**
     * The product variant ID. For a bundle key, this identifies the component's variant. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/**
 * A discount applied to an order, with its amount, status, and the line items and charges it
 * covers. It comes from a manual discount or a promotion.
 */
export type WebhookSnapshotOrderDiscount = {
    /**
     * Discount amount before limits apply, such as 20% of $100 resolving to $20. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * Amount the discount took off. It is less than `amount_money` when a limit applies, such as a
     * discount that would take the order below zero. Monetary amount represented as integer minor
     * units plus an ISO 4217 currency code.
     */
    "applied_money": MoneyValue;
    /** Name the buyer sees for the discount. */
    "customer_facing_name"?: string;
    /**
     * Which part of the order the discount reduces. Value enum: "order", "line_item",
     * "service_charge".
     */
    "discount_class"?: "order" | "line_item" | "service_charge" | (string & {});
    /**
     * The loyalty account charged for the reward. Null when another discount source was used.
     * Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
     */
    "loyalty_account_id"?: string | null;
    /**
     * The reward's points cost when it was applied. Null when another discount source was used.
     * Format: int64.
     */
    "loyalty_points"?: number | null;
    /**
     * The applied reward. Null when another discount source was used. Example:
     * "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     */
    "loyalty_reward_id"?: string | null;
    /**
     * IDs of the charges this discount reduces. [] (Value): string. Example:
     * "och_01KEZF7C00XX8AKACP0GHKFWWT".
     */
    "order_charge_ids": Array<string>;
    /**
     * Order discount ID. It starts with ad_. Pass it to POST
     * /v1/orders/{order_id}/discounts/remove to remove the discount. Example:
     * "ad_01KEZF7C00T30DH97GR0A9BF31".
     */
    "order_discount_id": string;
    /** ID of the order the discount applies to. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /**
     * IDs of the order line items this discount applies to. [] (Value): string. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_ids": Array<string>;
    /**
     * Promotion code used to create this discount. Present only when source is promotion and a
     * code was used.
     */
    "promotion_code"?: string;
    /**
     * Promotion that created this discount. Present only when source is promotion. Example:
     * "promo_01KEZF7C00QQ8EZ74BDYSZ315V".
     */
    "promotion_id"?: string;
    /**
     * Where the discount came from. Value enum: "manual", "promotion", "plan_change_credit",
     * "proration", "prepaid_delivery", "loyalty_reward".
     */
    "source"?: "manual"
        | "promotion"
        | "plan_change_credit"
        | "proration"
        | "prepaid_delivery"
        | "loyalty_reward"
        | (string & {});
    /** Redemption state of the discount. Value enum: "pending", "redeemed", "canceled". */
    "status": "pending" | "redeemed" | "canceled" | (string & {});
};
export type WebhookSnapshotOrderDiscountPreviousAttributes = {
    /**
     * Discount amount before limits apply, such as 20% of $100 resolving to $20. anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Amount the discount took off. It is less than `amount_money` when a limit applies, such as a
     * discount that would take the order below zero. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "applied_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Name the buyer sees for the discount. anyOf[1] (Value): string. Name the buyer sees for the
     * discount. anyOf[2] (Value): null.
     */
    "customer_facing_name"?: ((string) | (null));
    /**
     * Which part of the order the discount reduces. Value enum: "order", "line_item",
     * "service_charge". anyOf[1] (Value): string. Which part of the order the discount reduces.
     * Value enum: "order", "line_item", "service_charge". anyOf[2] (Value): null.
     */
    "discount_class"?: (("order" | "line_item" | "service_charge" | (string & {})) | (null));
    /**
     * The loyalty account charged for the reward. Null when another discount source was used.
     * anyOf[1] (Value): string. The loyalty account charged for the reward. Null when another
     * discount source was used. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2". anyOf[2] (Value): null.
     */
    "loyalty_account_id"?: ((string) | (null));
    /**
     * The reward's points cost when it was applied. Null when another discount source was used.
     * anyOf[1] (Value): integer. The reward's points cost when it was applied. Null when another
     * discount source was used. Format: int64. anyOf[2] (Value): null.
     */
    "loyalty_points"?: ((number) | (null));
    /**
     * The applied reward. Null when another discount source was used. anyOf[1] (Value): string.
     * The applied reward. Null when another discount source was used. Example:
     * "lyr_01KEZF7C00GZKT1QDMQAHRE08N". anyOf[2] (Value): null.
     */
    "loyalty_reward_id"?: ((string) | (null));
    /**
     * IDs of the charges this discount reduces. anyOf[1] (Value): Array of string. IDs of the
     * charges this discount reduces. anyOf[1][] (Value): string. Example:
     * "och_01KEZF7C00XX8AKACP0GHKFWWT". anyOf[2] (Value): null.
     */
    "order_charge_ids"?: ((Array<string>) | (null));
    /**
     * Order discount ID. It starts with ad_. Pass it to POST
     * /v1/orders/{order_id}/discounts/remove to remove the discount. anyOf[1] (Value): string.
     * Order discount ID. It starts with ad_. Pass it to POST
     * /v1/orders/{order_id}/discounts/remove to remove the discount. Example:
     * "ad_01KEZF7C00T30DH97GR0A9BF31". anyOf[2] (Value): null.
     */
    "order_discount_id"?: ((string) | (null));
    /**
     * ID of the order the discount applies to. anyOf[1] (Value): string. ID of the order the
     * discount applies to. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * IDs of the order line items this discount applies to. anyOf[1] (Value): Array of string. IDs
     * of the order line items this discount applies to. anyOf[1][] (Value): string. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
     */
    "order_line_item_ids"?: ((Array<string>) | (null));
    /**
     * Promotion code used to create this discount. Present only when source is promotion and a
     * code was used. anyOf[1] (Value): string. Promotion code used to create this discount.
     * Present only when source is promotion and a code was used. anyOf[2] (Value): null.
     */
    "promotion_code"?: ((string) | (null));
    /**
     * Promotion that created this discount. Present only when source is promotion. anyOf[1]
     * (Value): string. Promotion that created this discount. Present only when source is
     * promotion. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V". anyOf[2] (Value): null.
     */
    "promotion_id"?: ((string) | (null));
    /**
     * Where the discount came from. Value enum: "manual", "promotion", "plan_change_credit",
     * "proration", "prepaid_delivery", "loyalty_reward". anyOf[1] (Value): string. Where the
     * discount came from. Value enum: "manual", "promotion", "plan_change_credit", "proration",
     * "prepaid_delivery", "loyalty_reward". anyOf[2] (Value): null.
     */
    "source"?: (("manual"
        | "promotion"
        | "plan_change_credit"
        | "proration"
        | "prepaid_delivery"
        | "loyalty_reward"
        | (string & {}))
        | (null));
    /**
     * Redemption state of the discount. Value enum: "pending", "redeemed", "canceled". anyOf[1]
     * (Value): string. Redemption state of the discount. Value enum: "pending", "redeemed",
     * "canceled". anyOf[2] (Value): null.
     */
    "status"?: (("pending" | "redeemed" | "canceled" | (string & {})) | (null));
};
/** An item purchased in an order. */
export type WebhookSnapshotOrderLineItem = ({
    /**
     * Tracked line units waiting for stock. Always 0 when none are backordered. Whole-number
     * quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "backordered_quantity": number;
    /**
     * Unit price multiplied by quantity, before modifiers, discounts, and tax. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "base_subtotal_money": MoneyValue;
    /**
     * Components fixed when the bundle line was added. The line takes their shared taxability and
     * tax category; all component variants must share both stored values. An unset category equals
     * only another unset category. [] (Value): {@link BundleComponent}. An item included in a
     * bundle.
     */
    "bundle_components": Array<BundleComponent>;
    /** ID of the bundle the line was sold from. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". */
    "bundle_id"?: string;
    /**
     * Price source and applied quantity break frozen for a catalog variant line. Omitted for older
     * lines, custom lines, and bundles. The source of a catalog variant line's selected net unit
     * price.
     */
    "catalog_pricing"?: CatalogPricing;
    /**
     * Catalog categories of the item. [] (Value): {@link CategoryReference}. A reference to a
     * product category by ID, handle, and name.
     */
    "categories": Array<CategoryReference>;
    /** Description of the item as sold. */
    "description"?: string;
    /**
     * The variant's digital delivery link when this line was created. Merchant credentials always
     * receive it. Checkout and Account order reads receive it once the order is paid in full. It
     * is null before then, after the line or order is fully refunded, or if a lost dispute leaves
     * the order underpaid. Buyer mutation replays return null. Null when the line was sold without
     * a link. Format: uri. maxLength: 2048. Example: "https://downloads.example.com/guide.pdf".
     */
    "digital_delivery_url"?: string | null;
    /**
     * Discount value allocated to this line item. Monetary amount represented as integer minor
     * units plus an ISO 4217 currency code.
     */
    "discount_money": MoneyValue;
    /**
     * Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold
     * exists. Null when no hold exists yet, or when neither a future copied release_date nor the
     * inventory item supplies an applicable date. A future copied release_date takes precedence
     * even when physical stock covers every unit; otherwise the inventory item's expected ship
     * date applies only to backordered units when it is today or later in the merchant's timezone.
     * Past item dates are omitted and never frozen. The estimate may change before payment and
     * freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation
     * preserves it. Null or past dates add no delay. Earlier fulfillment is permitted. Format:
     * date. Example: "2026-08-02".
     */
    "expected_ship_date": string | null;
    /**
     * Current quantities for each required fulfillment obligation: one entry for a single item or
     * one per bundle component that requires fulfillment. Quantities use line units for single
     * items and component units for bundles. required_quantity equals unassigned_quantity +
     * assigned_quantity + fulfilled_quantity + canceled_quantity + failed_quantity +
     * removed_quantity. Omitted when the line needs no fulfillment or the order's obligations
     * cannot be computed, including older lines without recorded requirements. [] (Value): {@link
     * OrderLineItemFulfillmentQuantities}. Counts of how much of an order line item is assigned,
     * fulfilled, failed, canceled, removed, or still unassigned for fulfillment.
     */
    "fulfillment_quantities"?: Array<OrderLineItemFulfillmentQuantities>;
    /**
     * Fulfillment requirements fixed when the line item was created. direct describes a single
     * item; components describes each bundle component. Omitted for older line items without
     * recorded requirements. Fulfillment requirements for an order line item, given for a single
     * item or for each component of a bundle.
     */
    "fulfillment_requirements"?: OrderLineItemFulfillmentRequirements;
    /**
     * Gift card details for a gift card purchase line. The gift card purchase details saved on an
     * order line item: configuration, face value, price paid, and recipient.
     */
    "gift_card_purchase"?: GiftCardPurchaseSnapshot;
    /** Image of the item as sold. An image with its URL, size, and alt text. */
    "image"?: Image;
    /**
     * Whether the line tracks inventory, and the inventory demands fixed when the line was added.
     * `null` when no inventory snapshot was recorded for the line. anyOf[1] (Value): {@link
     * LineItemInventorySnapshot}. Whether an order line item tracks inventory, and the inventory
     * item quantities each unit demands. anyOf[2] (Value): null.
     */
    "inventory_snapshot": ((LineItemInventorySnapshot) | (null));
    /**
     * Number of license keys promised by this line. The count is a whole number because fractional
     * quantities are not supported. A variant that issues keys contributes one key per unit. For a
     * bundle line, multiply the line quantity by each key-issuing component's quantity and add the
     * results. Includes keys for a subscription started by this line. Renewal lines report 0.
     * Refunds do not reduce this count. Keys arrive asynchronously after payment, so they may not
     * exist yet when order.paid arrives. Format: int64. minimum: 0.
     */
    "license_key_quantity": number;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /**
     * Sum of the line item's modifier totals. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code.
     */
    "modifier_total_money": MoneyValue;
    /**
     * Modifiers selected on the line, with their prices. [] (Value): {@link
     * OrderLineItemModifier}. A modifier selected on an order line item.
     */
    "modifiers": Array<OrderLineItemModifier>;
    /** Name of the item as sold. */
    "name": string;
    /**
     * The edit that added this line. Null when the line was not added by an order edit. Example:
     * "oed_01KEZF7C00A6BQ4TBGWFDJ944A".
     */
    "order_edit_id": string | null;
    /**
     * Order that owns this record or its referenced line item and charge. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * Unique identifier for this order line item, prefixed `li_`. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id": string;
    /**
     * The `key` of the payment link line item this line was created from. Match order lines to the
     * link's line items with it instead of by name. Flint sets it when checkout starts and it
     * never changes; metadata updates don't affect it. `null` when the line didn't come from a
     * payment link line item: the order didn't come from a payment link, the line was added to the
     * order later, or the line came from a subscription plan through a subscription signup link.
     * minLength: 1. maxLength: 100.
     */
    "payment_link_line_item_key": string | null;
    /**
     * ID of the catalog product the item was sold from. Required whenever variant_id is present.
     * Absent on bundle and custom lines, which have no parent product. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id"?: string;
    /**
     * Product classification frozen on this line. Null when the line is unclassified. Custom lines
     * accept physical, digital, service, or fee; catalog lines use the product's type when added.
     * Unclassified non-goods lines keep ACH debit unavailable. Issued invoices retain their frozen
     * classification; void and reissue to change it. Value enum: "physical", "service", "fee",
     * "digital", "gift_card", null.
     */
    "product_type": "physical" | "service" | "fee" | "digital" | "gift_card" | null | (string & {}) | null;
    /**
     * Masked card identities for fully funded units of this purchase line. Partial consideration
     * does not issue a card. [] (Value): {@link PurchasedGiftCard}. A gift card issued for one
     * unit of a purchased order line item, with its last four code characters and any card it
     * replaced.
     */
    "purchased_gift_cards": Array<PurchasedGiftCard>;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity": number;
    /**
     * Remaining quantity and components for an ID-only line refund target. Accounts for
     * original-tender capacity, reversals, accepted refunds, and whole-value edit reservations,
     * including credit transferred to added lines and pending or retryable failed edit refunds.
     * All values are zero when exhausted. Refund eligibility is checked again on submission.
     * Remaining refundable quantity and value of an order line, after prior refunds and order edit
     * reservations.
     */
    "refundable": OrderLineItemRefundable;
    /**
     * Amount of this line already refunded. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code.
     */
    "refunded_money": MoneyValue;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "refunded_quantity": number;
    /**
     * Future release date copied when the line was created, in YYYY-MM-DD format. Null when the
     * line is not a pre-order. Earlier fulfillment is permitted. Format: date. Example:
     * "2026-08-02".
     */
    "release_date": string | null;
    /**
     * Whole-number quantity; fractional quantities are not supported. Whole line units removed by
     * paid-order edits. For bundles, each removed line unit removes all of its component units.
     * The original quantity and pricing remain the sale record; refunds are tracked separately.
     * Format: int64.
     */
    "removed_quantity": number;
    /**
     * Variant options selected for the item, such as size and color. [] (Value): {@link
     * SelectedProductOption}. An option and value chosen for a product variant, such as size
     * Large.
     */
    "selected_options": Array<SelectedProductOption>;
    /** SKU of the item as sold. */
    "sku"?: string;
    /**
     * Recurring offer and cadence frozen for this line at signup. The subscription offer and
     * billing interval an order line was bought under, with the recurring amount.
     */
    "subscription"?: SubscribedLine;
    /**
     * Subscription created for this line after the order is paid. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id"?: string;
    /**
     * Applicable active offer for a one-time line, or the offer terms frozen for a subscribed
     * line. A subscription offer attached to an order line item, with its name, discount, and
     * billing interval options.
     */
    "subscription_offer"?: OrderLineSubscriptionOfferSummary;
    /**
     * Base subtotal plus modifier total, before discounts and tax. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "subtotal_money": MoneyValue;
    /**
     * How tax was calculated for this line item. Tax settings for an order line item calculated by
     * Flint or supplied by you, including the line item tax category and whether it is taxable.
     */
    "tax"?: OrderCalculatedLineItemTax;
    /**
     * Tax calculated for this line item, including any tax already included in its price. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "tax_money": MoneyValue;
    /**
     * Subtotal minus discounts, plus tax that is not already included in the price. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "total_money": MoneyValue;
    /**
     * Whether the line was sold from a catalog variant, a bundle, or a custom item. Value enum:
     * "variant", "bundle", "custom".
     */
    "type": "variant" | "bundle" | "custom" | (string & {});
    /**
     * Dimensions of one unit fixed when the line was created. Omitted when unknown and for bundle
     * lines. Package or item dimensions as `length`, `width`, and `height` in the given `unit`.
     */
    "unit_dimensions"?: Dimensions;
    /**
     * Price of one unit before modifiers, discounts, and tax. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "unit_price_money": MoneyValue;
    /**
     * Weight of one unit fixed when the line was created. Omitted when unknown and for bundle
     * lines. A weight value in grams, kilograms, ounces, or pounds, used in delivery profile
     * configuration.
     */
    "unit_weight"?: Weight;
    /**
     * ID of the catalog variant the item was sold from. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id"?: string;
});
export type WebhookSnapshotOrderLineItemPreviousAttributes = ({
    /**
     * Tracked line units waiting for stock. Always 0 when none are backordered. Whole-number
     * quantity; fractional quantities are not supported. anyOf[1] (Value): integer. Tracked line
     * units waiting for stock. Always 0 when none are backordered. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0. anyOf[2] (Value): null.
     */
    "backordered_quantity"?: ((number) | (null));
    /**
     * Unit price multiplied by quantity, before modifiers, discounts, and tax. anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "base_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Components fixed when the bundle line was added. The line takes their shared taxability and
     * tax category; all component variants must share both stored values. An unset category equals
     * only another unset category. anyOf[1] (Value): Array of {@link
     * BundleComponentPreviousAttributes}. Components fixed when the bundle line was added. The
     * line takes their shared taxability and tax category; all component variants must share both
     * stored values. An unset category equals only another unset category. anyOf[1][] (Value):
     * {@link BundleComponentPreviousAttributes}. anyOf[2] (Value): null.
     */
    "bundle_components"?: ((Array<BundleComponentPreviousAttributes>) | (null));
    /**
     * ID of the bundle the line was sold from. anyOf[1] (Value): string. ID of the bundle the line
     * was sold from. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". anyOf[2] (Value): null.
     */
    "bundle_id"?: ((string) | (null));
    /**
     * Price source and applied quantity break frozen for a catalog variant line. Omitted for older
     * lines, custom lines, and bundles. anyOf[1] (Value): {@link
     * CatalogPricingPreviousAttributes}. anyOf[2] (Value): null.
     */
    "catalog_pricing"?: ((CatalogPricingPreviousAttributes) | (null));
    /**
     * Catalog categories of the item. anyOf[1] (Value): Array of {@link
     * CategoryReferencePreviousAttributes}. Catalog categories of the item. anyOf[1][] (Value):
     * {@link CategoryReferencePreviousAttributes}. anyOf[2] (Value): null.
     */
    "categories"?: ((Array<CategoryReferencePreviousAttributes>) | (null));
    /**
     * Description of the item as sold. anyOf[1] (Value): string. Description of the item as sold.
     * anyOf[2] (Value): null.
     */
    "description"?: ((string) | (null));
    /**
     * The variant's digital delivery link when this line was created. Merchant credentials always
     * receive it. Checkout and Account order reads receive it once the order is paid in full. It
     * is null before then, after the line or order is fully refunded, or if a lost dispute leaves
     * the order underpaid. Buyer mutation replays return null. Null when the line was sold without
     * a link. anyOf[1] (Value): string. The variant's digital delivery link when this line was
     * created. Merchant credentials always receive it. Checkout and Account order reads receive it
     * once the order is paid in full. It is null before then, after the line or order is fully
     * refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return
     * null. Null when the line was sold without a link. Format: uri. maxLength: 2048. Example:
     * "https://downloads.example.com/guide.pdf". anyOf[2] (Value): null.
     */
    "digital_delivery_url"?: ((string) | (null));
    /**
     * Discount value allocated to this line item. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "discount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold
     * exists. Null when no hold exists yet, or when neither a future copied release_date nor the
     * inventory item supplies an applicable date. A future copied release_date takes precedence
     * even when physical stock covers every unit; otherwise the inventory item's expected ship
     * date applies only to backordered units when it is today or later in the merchant's timezone.
     * Past item dates are omitted and never frozen. The estimate may change before payment and
     * freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation
     * preserves it. Null or past dates add no delay. Earlier fulfillment is permitted. anyOf[1]
     * (Value): string. Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or
     * payment hold exists. Null when no hold exists yet, or when neither a future copied
     * release_date nor the inventory item supplies an applicable date. A future copied
     * release_date takes precedence even when physical stock covers every unit; otherwise the
     * inventory item's expected ship date applies only to backordered units when it is today or
     * later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate
     * may change before payment and freezes at settlement. Thereafter only a paid-line PATCH
     * changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier
     * fulfillment is permitted. Format: date. Example: "2026-08-02". anyOf[2] (Value): null.
     */
    "expected_ship_date"?: ((string) | (null));
    /**
     * Current quantities for each required fulfillment obligation: one entry for a single item or
     * one per bundle component that requires fulfillment. Quantities use line units for single
     * items and component units for bundles. required_quantity equals unassigned_quantity +
     * assigned_quantity + fulfilled_quantity + canceled_quantity + failed_quantity +
     * removed_quantity. Omitted when the line needs no fulfillment or the order's obligations
     * cannot be computed, including older lines without recorded requirements. anyOf[1] (Value):
     * Array of {@link OrderLineItemFulfillmentQuantitiesPreviousAttributes}. Current quantities
     * for each required fulfillment obligation: one entry for a single item or one per bundle
     * component that requires fulfillment. Quantities use line units for single items and
     * component units for bundles. required_quantity equals unassigned_quantity +
     * assigned_quantity + fulfilled_quantity + canceled_quantity + failed_quantity +
     * removed_quantity. Omitted when the line needs no fulfillment or the order's obligations
     * cannot be computed, including older lines without recorded requirements. anyOf[1][] (Value):
     * {@link OrderLineItemFulfillmentQuantitiesPreviousAttributes}. anyOf[2] (Value): null.
     */
    "fulfillment_quantities"?: ((Array<OrderLineItemFulfillmentQuantitiesPreviousAttributes>) | (null));
    /**
     * Fulfillment requirements fixed when the line item was created. direct describes a single
     * item; components describes each bundle component. Omitted for older line items without
     * recorded requirements. anyOf[1] (Value): {@link
     * OrderLineItemFulfillmentRequirementsPreviousAttributes}. anyOf[2] (Value): null.
     */
    "fulfillment_requirements"?: ((OrderLineItemFulfillmentRequirementsPreviousAttributes) | (null));
    /**
     * Gift card details for a gift card purchase line. anyOf[1] (Value): {@link
     * GiftCardPurchaseSnapshotPreviousAttributes}. anyOf[2] (Value): null.
     */
    "gift_card_purchase"?: ((GiftCardPurchaseSnapshotPreviousAttributes) | (null));
    /**
     * Image of the item as sold. anyOf[1] (Value): {@link ImagePreviousAttributes}. anyOf[2]
     * (Value): null.
     */
    "image"?: ((ImagePreviousAttributes) | (null));
    /**
     * Whether the line tracks inventory, and the inventory demands fixed when the line was added.
     * `null` when no inventory snapshot was recorded for the line. anyOf[1] (Value): {@link
     * LineItemInventorySnapshotPreviousAttributes}. anyOf[2] (Value): null.
     */
    "inventory_snapshot"?: ((LineItemInventorySnapshotPreviousAttributes) | (null));
    /**
     * Number of license keys promised by this line. The count is a whole number because fractional
     * quantities are not supported. A variant that issues keys contributes one key per unit. For a
     * bundle line, multiply the line quantity by each key-issuing component's quantity and add the
     * results. Includes keys for a subscription started by this line. Renewal lines report 0.
     * Refunds do not reduce this count. Keys arrive asynchronously after payment, so they may not
     * exist yet when order.paid arrives. anyOf[1] (Value): integer. Number of license keys
     * promised by this line. The count is a whole number because fractional quantities are not
     * supported. A variant that issues keys contributes one key per unit. For a bundle line,
     * multiply the line quantity by each key-issuing component's quantity and add the results.
     * Includes keys for a subscription started by this line. Renewal lines report 0. Refunds do
     * not reduce this count. Keys arrive asynchronously after payment, so they may not exist yet
     * when order.paid arrives. Format: int64. minimum: 0. anyOf[2] (Value): null.
     */
    "license_key_quantity"?: ((number) | (null));
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
     */
    "metadata"?: ((MetadataMap) | (null));
    /**
     * Sum of the line item's modifier totals. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "modifier_total_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Modifiers selected on the line, with their prices. anyOf[1] (Value): Array of {@link
     * OrderLineItemModifierPreviousAttributes}. Modifiers selected on the line, with their prices.
     * anyOf[1][] (Value): {@link OrderLineItemModifierPreviousAttributes}. anyOf[2] (Value): null.
     */
    "modifiers"?: ((Array<OrderLineItemModifierPreviousAttributes>) | (null));
    /**
     * Name of the item as sold. anyOf[1] (Value): string. Name of the item as sold. anyOf[2]
     * (Value): null.
     */
    "name"?: ((string) | (null));
    /**
     * The edit that added this line. Null when the line was not added by an order edit. anyOf[1]
     * (Value): string. The edit that added this line. Null when the line was not added by an order
     * edit. Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A". anyOf[2] (Value): null.
     */
    "order_edit_id"?: ((string) | (null));
    /**
     * Order that owns this record or its referenced line item and charge. anyOf[1] (Value):
     * string. Order that owns this record or its referenced line item and charge. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * Unique identifier for this order line item, prefixed `li_`. anyOf[1] (Value): string. Unique
     * identifier for this order line item, prefixed `li_`. Example:
     * "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value): null.
     */
    "order_line_item_id"?: ((string) | (null));
    /**
     * The `key` of the payment link line item this line was created from. Match order lines to the
     * link's line items with it instead of by name. Flint sets it when checkout starts and it
     * never changes; metadata updates don't affect it. `null` when the line didn't come from a
     * payment link line item: the order didn't come from a payment link, the line was added to the
     * order later, or the line came from a subscription plan through a subscription signup link.
     * anyOf[1] (Value): string. The `key` of the payment link line item this line was created
     * from. Match order lines to the link's line items with it instead of by name. Flint sets it
     * when checkout starts and it never changes; metadata updates don't affect it. `null` when the
     * line didn't come from a payment link line item: the order didn't come from a payment link,
     * the line was added to the order later, or the line came from a subscription plan through a
     * subscription signup link. minLength: 1. maxLength: 100. anyOf[2] (Value): null.
     */
    "payment_link_line_item_key"?: ((string) | (null));
    /**
     * ID of the catalog product the item was sold from. Required whenever variant_id is present.
     * Absent on bundle and custom lines, which have no parent product. anyOf[1] (Value): string.
     * ID of the catalog product the item was sold from. Required whenever variant_id is present.
     * Absent on bundle and custom lines, which have no parent product. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2] (Value): null.
     */
    "product_id"?: ((string) | (null));
    /**
     * Product classification frozen on this line. Null when the line is unclassified. Custom lines
     * accept physical, digital, service, or fee; catalog lines use the product's type when added.
     * Unclassified non-goods lines keep ACH debit unavailable. Issued invoices retain their frozen
     * classification; void and reissue to change it. Value enum: "physical", "service", "fee",
     * "digital", "gift_card", null. anyOf[1] (Value): string. Product classification frozen on
     * this line. Null when the line is unclassified. Custom lines accept physical, digital,
     * service, or fee; catalog lines use the product's type when added. Unclassified non-goods
     * lines keep ACH debit unavailable. Issued invoices retain their frozen classification; void
     * and reissue to change it. Value enum: "physical", "service", "fee", "digital", "gift_card",
     * null. anyOf[2] (Value): null.
     */
    "product_type"?: (("physical" | "service" | "fee" | "digital" | "gift_card" | null | (string & {})) | (null));
    /**
     * Masked card identities for fully funded units of this purchase line. Partial consideration
     * does not issue a card. anyOf[1] (Value): Array of {@link
     * PurchasedGiftCardPreviousAttributes}. Masked card identities for fully funded units of this
     * purchase line. Partial consideration does not issue a card. anyOf[1][] (Value): {@link
     * PurchasedGiftCardPreviousAttributes}. anyOf[2] (Value): null.
     */
    "purchased_gift_cards"?: ((Array<PurchasedGiftCardPreviousAttributes>) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "quantity"?: ((number) | (null));
    /**
     * Remaining quantity and components for an ID-only line refund target. Accounts for
     * original-tender capacity, reversals, accepted refunds, and whole-value edit reservations,
     * including credit transferred to added lines and pending or retryable failed edit refunds.
     * All values are zero when exhausted. Refund eligibility is checked again on submission.
     * anyOf[1] (Value): {@link OrderLineItemRefundablePreviousAttributes}. anyOf[2] (Value): null.
     */
    "refundable"?: ((OrderLineItemRefundablePreviousAttributes) | (null));
    /**
     * Amount of this line already refunded. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value): integer.
     * Whole-number quantity; fractional quantities are not supported. Format: int64. anyOf[2]
     * (Value): null.
     */
    "refunded_quantity"?: ((number) | (null));
    /**
     * Future release date copied when the line was created, in YYYY-MM-DD format. Null when the
     * line is not a pre-order. Earlier fulfillment is permitted. anyOf[1] (Value): string. Future
     * release date copied when the line was created, in YYYY-MM-DD format. Null when the line is
     * not a pre-order. Earlier fulfillment is permitted. Format: date. Example: "2026-08-02".
     * anyOf[2] (Value): null.
     */
    "release_date"?: ((string) | (null));
    /**
     * Whole-number quantity; fractional quantities are not supported. Whole line units removed by
     * paid-order edits. For bundles, each removed line unit removes all of its component units.
     * The original quantity and pricing remain the sale record; refunds are tracked separately.
     * anyOf[1] (Value): integer. Whole-number quantity; fractional quantities are not supported.
     * Whole line units removed by paid-order edits. For bundles, each removed line unit removes
     * all of its component units. The original quantity and pricing remain the sale record;
     * refunds are tracked separately. Format: int64. anyOf[2] (Value): null.
     */
    "removed_quantity"?: ((number) | (null));
    /**
     * Variant options selected for the item, such as size and color. anyOf[1] (Value): Array of
     * {@link SelectedProductOptionPreviousAttributes}. Variant options selected for the item, such
     * as size and color. anyOf[1][] (Value): {@link SelectedProductOptionPreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "selected_options"?: ((Array<SelectedProductOptionPreviousAttributes>) | (null));
    /**
     * SKU of the item as sold. anyOf[1] (Value): string. SKU of the item as sold. anyOf[2]
     * (Value): null.
     */
    "sku"?: ((string) | (null));
    /**
     * Recurring offer and cadence frozen for this line at signup. anyOf[1] (Value): {@link
     * SubscribedLinePreviousAttributes}. anyOf[2] (Value): null.
     */
    "subscription"?: ((SubscribedLinePreviousAttributes) | (null));
    /**
     * Subscription created for this line after the order is paid. anyOf[1] (Value): string.
     * Subscription created for this line after the order is paid. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
     */
    "subscription_id"?: ((string) | (null));
    /**
     * Applicable active offer for a one-time line, or the offer terms frozen for a subscribed
     * line. anyOf[1] (Value): {@link OrderLineSubscriptionOfferSummaryPreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "subscription_offer"?: ((OrderLineSubscriptionOfferSummaryPreviousAttributes) | (null));
    /**
     * Base subtotal plus modifier total, before discounts and tax. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * How tax was calculated for this line item. anyOf[1] (Value): {@link
     * OrderCalculatedLineItemTaxPreviousAttributes}. anyOf[2] (Value): null.
     */
    "tax"?: ((OrderCalculatedLineItemTaxPreviousAttributes) | (null));
    /**
     * Tax calculated for this line item, including any tax already included in its price. anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "tax_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Subtotal minus discounts, plus tax that is not already included in the price. anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "total_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Whether the line was sold from a catalog variant, a bundle, or a custom item. Value enum:
     * "variant", "bundle", "custom". anyOf[1] (Value): string. Whether the line was sold from a
     * catalog variant, a bundle, or a custom item. Value enum: "variant", "bundle", "custom".
     * anyOf[2] (Value): null.
     */
    "type"?: (("variant" | "bundle" | "custom" | (string & {})) | (null));
    /**
     * Dimensions of one unit fixed when the line was created. Omitted when unknown and for bundle
     * lines. anyOf[1] (Value): {@link DimensionsPreviousAttributes}. anyOf[2] (Value): null.
     */
    "unit_dimensions"?: ((DimensionsPreviousAttributes) | (null));
    /**
     * Price of one unit before modifiers, discounts, and tax. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Weight of one unit fixed when the line was created. Omitted when unknown and for bundle
     * lines. anyOf[1] (Value): {@link WeightPreviousAttributes}. anyOf[2] (Value): null.
     */
    "unit_weight"?: ((WeightPreviousAttributes) | (null));
    /**
     * ID of the catalog variant the item was sold from. anyOf[1] (Value): string. ID of the
     * catalog variant the item was sold from. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2]
     * (Value): null.
     */
    "variant_id"?: ((string) | (null));
});
/** An attempt to pay an order. */
export type WebhookSnapshotOrderPaymentAttempt = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "completed_at"?: string;
    /**
     * The outstanding balance this attempt was started to collect, fixed when it started. For an
     * order that gift cards partly cover, it includes the gift card part. Later changes to the
     * order's balance don't change it, and a resume request that sends
     * `expected_outstanding_money` is compared with this amount. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "expected_outstanding_money": MoneyValue;
    /**
     * Gift cards this attempt holds or has redeemed, one entry per card. Each amount is reserved
     * while the attempt is open and is taken from the card when the attempt succeeds. A failed or
     * canceled attempt releases it. Empty when no gift card is used. [] (Value): {@link
     * PaymentAttemptGiftCardRedemption}. A gift card redemption made as part of an order payment
     * attempt, with the amount, tip, and gift card.
     */
    "gift_card_redemptions": Array<PaymentAttemptGiftCardRedemption>;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     */
    "idempotency_key"?: string | null;
    /**
     * Whether the attempt can continue through PayOrder with action: resume and this
     * order_payment_attempt_id after any pending client action is complete. If false, check status
     * before starting another payment; the attempt may still be in progress.
     */
    "is_resumable": boolean;
    /**
     * The concluded failure of a payment leg that failed this attempt. Absent for non-payment
     * failures. A summary of why a payment attempt failed, with a normalized error code, a
     * message, the failure time, and remediation.
     */
    "last_payment_error"?: PaymentErrorSummary;
    /**
     * Whether the attempt collects the order's balance, saves a payment method without charging
     * it, or settles the order without a processor payment. Value enum: "payment", "setup",
     * "settlement".
     */
    "mode": "payment" | "setup" | "settlement" | (string & {});
    /**
     * The order this payment attempt collects money for or saves a payment method for. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * Unique identifier for this order payment attempt, prefixed `opat_`. Example:
     * "opat_01KEZF7C00B5PW9F2R8A4YSH5D".
     */
    "order_payment_attempt_id": string;
    /**
     * The payment intents this attempt collects through, each with its amount, status, tip, and
     * latest error. Empty for an attempt that collects no processor payment, such as a setup, or
     * an order that gift cards or return credit settle alone. [] (Value): {@link
     * PaymentAttemptPaymentIntent}. A payment intent used as one leg of an order payment attempt,
     * with its amount, status, tip, and latest error.
     */
    "payment_intents": Array<PaymentAttemptPaymentIntent>;
    /**
     * Reports only a checkout buyer's skipped save when the pay request sent save_payment_method:
     * true and the attempt paid without saving the payment method. A merchant save has no entry
     * here; read payment_source.card.payment_method_id on the payment intent. A card typed into
     * checkout and saved has no entry here; read payment_method_save on the checkout session for a
     * card waiting for confirmation. What became of the buyer's save_payment_method. The payment
     * does not depend on it.
     */
    "payment_method_save"?: OrderPaymentAttemptPaymentMethodSave;
    /**
     * Current return outcome from Get order payment attempt. Absent when no return is known. Value
     * enum: "pending", "refunded", "authorization_released", "needs_attention", "not_charged".
     */
    "payment_return_status"?: "pending"
        | "refunded"
        | "authorization_released"
        | "needs_attention"
        | "not_charged"
        | (string & {});
    /**
     * Steps the buyer must finish in your client before the attempt can continue, such as
     * authentication. Empty when none is pending. Complete them, then resume the attempt. A step
     * that can't open as a URL isn't listed until you resume with `required_client_action_type`.
     * [] (Value): {@link PendingPaymentAction}. Client-side action required before continuing a
     * payment. Resume an order through PayOrder with order_payment_attempt_id, or continue a
     * standalone PaymentIntent through its confirm endpoint without a replacement credential.
     */
    "pending_actions": Array<PendingPaymentAction>;
    /**
     * The `client_action_type` to resume this attempt with. Present while a pending step can't
     * open as a Flint URL. Finish any steps in `pending_actions`, then resume with this type to
     * receive the step. Omitted when no step needs a different type. Value enum: "stripe".
     */
    "required_client_action_type"?: "stripe" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "started_at"?: string;
    /**
     * Where the attempt is in collecting payment or saving a payment method.
     * `partially_succeeded`, `succeeded`, `failed`, `canceled`, and `expired` are final. Value
     * enum: "processing", "requires_action", "requires_capture", "partially_succeeded",
     * "succeeded", "failed", "expired", "canceled".
     */
    "status": "processing"
        | "requires_action"
        | "requires_capture"
        | "partially_succeeded"
        | "succeeded"
        | "failed"
        | "expired"
        | "canceled"
        | (string & {});
    /**
     * Non-payment reason an attempt failed, was canceled, or expired. Failed attempts with an
     * unmapped non-payment reason report other. Canceled and expired attempts include a reason
     * only when it adds information beyond status. New values may be added. Value enum:
     * "authorization_canceled", "canceled_on_reader", "reader_unavailable",
     * "coupon_reservation_failed", "gift_card_hold_acquisition_failed", "invalid_payment_source",
     * "inventory_unavailable", "order_changed_before_payment", "order_payment_customer_mismatch",
     * "other", "payment_authorization_canceled", "payment_authorization_expired",
     * "payment_confirmation_rejected", "payment_link_capacity_claim_failed",
     * "payment_link_capacity_validation_failed", "payment_method_activation_pending",
     * "payment_method_required", "payment_option_not_allowed", "payment_option_unavailable",
     * "payment_returned", "payment_source_binding_failed", "payment_source_conflict",
     * "payment_source_not_updatable", "payment_source_ownership_mismatch", "rate_limit_exceeded",
     * "resource_guarantee_failed", "setup_action_unavailable", "setup_hold_acquisition_failed",
     * "setup_result_incomplete", "tip_allocation_sync_failed",
     * "zero_balance_hold_acquisition_failed".
     */
    "status_reason"?: "authorization_canceled"
        | "canceled_on_reader"
        | "reader_unavailable"
        | "coupon_reservation_failed"
        | "gift_card_hold_acquisition_failed"
        | "invalid_payment_source"
        | "inventory_unavailable"
        | "order_changed_before_payment"
        | "order_payment_customer_mismatch"
        | "other"
        | "payment_authorization_canceled"
        | "payment_authorization_expired"
        | "payment_confirmation_rejected"
        | "payment_link_capacity_claim_failed"
        | "payment_link_capacity_validation_failed"
        | "payment_method_activation_pending"
        | "payment_method_required"
        | "payment_option_not_allowed"
        | "payment_option_unavailable"
        | "payment_returned"
        | "payment_source_binding_failed"
        | "payment_source_conflict"
        | "payment_source_not_updatable"
        | "payment_source_ownership_mismatch"
        | "rate_limit_exceeded"
        | "resource_guarantee_failed"
        | "setup_action_unavailable"
        | "setup_hold_acquisition_failed"
        | "setup_result_incomplete"
        | "tip_allocation_sync_failed"
        | "zero_balance_hold_acquisition_failed"
        | (string & {});
    /**
     * Lifecycle actions accepted now. Cancel can be available during collection until a payment
     * leg succeeds. A checkout credential sees only cancel when available. Attempts applying their
     * outcome to the order and terminal attempts list no actions. [] enum: "cancel". [] (Value):
     * string. Value enum: "cancel".
     */
    "supported_actions": Array<"cancel" | (string & {})>;
};
export type WebhookSnapshotOrderPaymentAttemptPreviousAttributes = {
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "completed_at"?: ((string) | (null));
    /**
     * The outstanding balance this attempt was started to collect, fixed when it started. For an
     * order that gift cards partly cover, it includes the gift card part. Later changes to the
     * order's balance don't change it, and a resume request that sends
     * `expected_outstanding_money` is compared with this amount. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "expected_outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Gift cards this attempt holds or has redeemed, one entry per card. Each amount is reserved
     * while the attempt is open and is taken from the card when the attempt succeeds. A failed or
     * canceled attempt releases it. Empty when no gift card is used. anyOf[1] (Value): Array of
     * {@link PaymentAttemptGiftCardRedemptionPreviousAttributes}. Gift cards this attempt holds or
     * has redeemed, one entry per card. Each amount is reserved while the attempt is open and is
     * taken from the card when the attempt succeeds. A failed or canceled attempt releases it.
     * Empty when no gift card is used. anyOf[1][] (Value): {@link
     * PaymentAttemptGiftCardRedemptionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "gift_card_redemptions"?: ((Array<PaymentAttemptGiftCardRedemptionPreviousAttributes>) | (null));
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field. anyOf[1]
     * (Value): string. The Idempotency-Key of the request that created this resource. `null` when
     * that request sent no key, Flint created the resource, the reader isn't the caller that
     * created it (another app install, a buyer, or the merchant reading an app's or buyer's
     * record), or the caller that created an older record is unknown. Filter its list with
     * `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook
     * events, can return `null`. To find a key that a replay returns as `null`, read the resource.
     * Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include
     * this field. anyOf[2] (Value): null.
     */
    "idempotency_key"?: ((string) | (null));
    /**
     * Whether the attempt can continue through PayOrder with action: resume and this
     * order_payment_attempt_id after any pending client action is complete. If false, check status
     * before starting another payment; the attempt may still be in progress. anyOf[1] (Value):
     * boolean. Whether the attempt can continue through PayOrder with action: resume and this
     * order_payment_attempt_id after any pending client action is complete. If false, check status
     * before starting another payment; the attempt may still be in progress. anyOf[2] (Value):
     * null.
     */
    "is_resumable"?: ((boolean) | (null));
    /**
     * The concluded failure of a payment leg that failed this attempt. Absent for non-payment
     * failures. anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
    /**
     * Whether the attempt collects the order's balance, saves a payment method without charging
     * it, or settles the order without a processor payment. Value enum: "payment", "setup",
     * "settlement". anyOf[1] (Value): string. Whether the attempt collects the order's balance,
     * saves a payment method without charging it, or settles the order without a processor
     * payment. Value enum: "payment", "setup", "settlement". anyOf[2] (Value): null.
     */
    "mode"?: (("payment" | "setup" | "settlement" | (string & {})) | (null));
    /**
     * The order this payment attempt collects money for or saves a payment method for. anyOf[1]
     * (Value): string. The order this payment attempt collects money for or saves a payment method
     * for. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * Unique identifier for this order payment attempt, prefixed `opat_`. anyOf[1] (Value):
     * string. Unique identifier for this order payment attempt, prefixed `opat_`. Example:
     * "opat_01KEZF7C00B5PW9F2R8A4YSH5D". anyOf[2] (Value): null.
     */
    "order_payment_attempt_id"?: ((string) | (null));
    /**
     * The payment intents this attempt collects through, each with its amount, status, tip, and
     * latest error. Empty for an attempt that collects no processor payment, such as a setup, or
     * an order that gift cards or return credit settle alone. anyOf[1] (Value): Array of {@link
     * PaymentAttemptPaymentIntentPreviousAttributes}. The payment intents this attempt collects
     * through, each with its amount, status, tip, and latest error. Empty for an attempt that
     * collects no processor payment, such as a setup, or an order that gift cards or return credit
     * settle alone. anyOf[1][] (Value): {@link PaymentAttemptPaymentIntentPreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "payment_intents"?: ((Array<PaymentAttemptPaymentIntentPreviousAttributes>) | (null));
    /**
     * Reports only a checkout buyer's skipped save when the pay request sent save_payment_method:
     * true and the attempt paid without saving the payment method. A merchant save has no entry
     * here; read payment_source.card.payment_method_id on the payment intent. A card typed into
     * checkout and saved has no entry here; read payment_method_save on the checkout session for a
     * card waiting for confirmation. anyOf[1] (Value): {@link
     * OrderPaymentAttemptPaymentMethodSavePreviousAttributes}. anyOf[2] (Value): null.
     */
    "payment_method_save"?: ((OrderPaymentAttemptPaymentMethodSavePreviousAttributes) | (null));
    /**
     * Current return outcome from Get order payment attempt. Absent when no return is known. Value
     * enum: "pending", "refunded", "authorization_released", "needs_attention", "not_charged".
     * anyOf[1] (Value): string. Current return outcome from Get order payment attempt. Absent when
     * no return is known. Value enum: "pending", "refunded", "authorization_released",
     * "needs_attention", "not_charged". anyOf[2] (Value): null.
     */
    "payment_return_status"?: (("pending"
        | "refunded"
        | "authorization_released"
        | "needs_attention"
        | "not_charged"
        | (string & {}))
        | (null));
    /**
     * Steps the buyer must finish in your client before the attempt can continue, such as
     * authentication. Empty when none is pending. Complete them, then resume the attempt. A step
     * that can't open as a URL isn't listed until you resume with `required_client_action_type`.
     * anyOf[1] (Value): Array of {@link PendingPaymentActionPreviousAttributes}. Steps the buyer
     * must finish in your client before the attempt can continue, such as authentication. Empty
     * when none is pending. Complete them, then resume the attempt. A step that can't open as a
     * URL isn't listed until you resume with `required_client_action_type`. anyOf[1][] (Value):
     * {@link PendingPaymentActionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "pending_actions"?: ((Array<PendingPaymentActionPreviousAttributes>) | (null));
    /**
     * The `client_action_type` to resume this attempt with. Present while a pending step can't
     * open as a Flint URL. Finish any steps in `pending_actions`, then resume with this type to
     * receive the step. Omitted when no step needs a different type. Value enum: "stripe".
     * anyOf[1] (Value): string. The `client_action_type` to resume this attempt with. Present
     * while a pending step can't open as a Flint URL. Finish any steps in `pending_actions`, then
     * resume with this type to receive the step. Omitted when no step needs a different type.
     * Value enum: "stripe". anyOf[2] (Value): null.
     */
    "required_client_action_type"?: (("stripe" | (string & {})) | (null));
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "started_at"?: ((string) | (null));
    /**
     * Where the attempt is in collecting payment or saving a payment method.
     * `partially_succeeded`, `succeeded`, `failed`, `canceled`, and `expired` are final. Value
     * enum: "processing", "requires_action", "requires_capture", "partially_succeeded",
     * "succeeded", "failed", "expired", "canceled". anyOf[1] (Value): string. Where the attempt is
     * in collecting payment or saving a payment method. `partially_succeeded`, `succeeded`,
     * `failed`, `canceled`, and `expired` are final. Value enum: "processing", "requires_action",
     * "requires_capture", "partially_succeeded", "succeeded", "failed", "expired", "canceled".
     * anyOf[2] (Value): null.
     */
    "status"?: (("processing"
        | "requires_action"
        | "requires_capture"
        | "partially_succeeded"
        | "succeeded"
        | "failed"
        | "expired"
        | "canceled"
        | (string & {}))
        | (null));
    /**
     * Non-payment reason an attempt failed, was canceled, or expired. Failed attempts with an
     * unmapped non-payment reason report other. Canceled and expired attempts include a reason
     * only when it adds information beyond status. New values may be added. Value enum:
     * "authorization_canceled", "canceled_on_reader", "reader_unavailable",
     * "coupon_reservation_failed", "gift_card_hold_acquisition_failed", "invalid_payment_source",
     * "inventory_unavailable", "order_changed_before_payment", "order_payment_customer_mismatch",
     * "other", "payment_authorization_canceled", "payment_authorization_expired",
     * "payment_confirmation_rejected", "payment_link_capacity_claim_failed",
     * "payment_link_capacity_validation_failed", "payment_method_activation_pending",
     * "payment_method_required", "payment_option_not_allowed", "payment_option_unavailable",
     * "payment_returned", "payment_source_binding_failed", "payment_source_conflict",
     * "payment_source_not_updatable", "payment_source_ownership_mismatch", "rate_limit_exceeded",
     * "resource_guarantee_failed", "setup_action_unavailable", "setup_hold_acquisition_failed",
     * "setup_result_incomplete", "tip_allocation_sync_failed",
     * "zero_balance_hold_acquisition_failed". anyOf[1] (Value): string. Non-payment reason an
     * attempt failed, was canceled, or expired. Failed attempts with an unmapped non-payment
     * reason report other. Canceled and expired attempts include a reason only when it adds
     * information beyond status. New values may be added. Value enum: "authorization_canceled",
     * "canceled_on_reader", "reader_unavailable", "coupon_reservation_failed",
     * "gift_card_hold_acquisition_failed", "invalid_payment_source", "inventory_unavailable",
     * "order_changed_before_payment", "order_payment_customer_mismatch", "other",
     * "payment_authorization_canceled", "payment_authorization_expired",
     * "payment_confirmation_rejected", "payment_link_capacity_claim_failed",
     * "payment_link_capacity_validation_failed", "payment_method_activation_pending",
     * "payment_method_required", "payment_option_not_allowed", "payment_option_unavailable",
     * "payment_returned", "payment_source_binding_failed", "payment_source_conflict",
     * "payment_source_not_updatable", "payment_source_ownership_mismatch", "rate_limit_exceeded",
     * "resource_guarantee_failed", "setup_action_unavailable", "setup_hold_acquisition_failed",
     * "setup_result_incomplete", "tip_allocation_sync_failed",
     * "zero_balance_hold_acquisition_failed". anyOf[2] (Value): null.
     */
    "status_reason"?: (("authorization_canceled"
        | "canceled_on_reader"
        | "reader_unavailable"
        | "coupon_reservation_failed"
        | "gift_card_hold_acquisition_failed"
        | "invalid_payment_source"
        | "inventory_unavailable"
        | "order_changed_before_payment"
        | "order_payment_customer_mismatch"
        | "other"
        | "payment_authorization_canceled"
        | "payment_authorization_expired"
        | "payment_confirmation_rejected"
        | "payment_link_capacity_claim_failed"
        | "payment_link_capacity_validation_failed"
        | "payment_method_activation_pending"
        | "payment_method_required"
        | "payment_option_not_allowed"
        | "payment_option_unavailable"
        | "payment_returned"
        | "payment_source_binding_failed"
        | "payment_source_conflict"
        | "payment_source_not_updatable"
        | "payment_source_ownership_mismatch"
        | "rate_limit_exceeded"
        | "resource_guarantee_failed"
        | "setup_action_unavailable"
        | "setup_hold_acquisition_failed"
        | "setup_result_incomplete"
        | "tip_allocation_sync_failed"
        | "zero_balance_hold_acquisition_failed"
        | (string & {}))
        | (null));
    /**
     * Lifecycle actions accepted now. Cancel can be available during collection until a payment
     * leg succeeds. A checkout credential sees only cancel when available. Attempts applying their
     * outcome to the order and terminal attempts list no actions. [] enum: "cancel". anyOf[1]
     * (Value): Array of string. Lifecycle actions accepted now. Cancel can be available during
     * collection until a payment leg succeeds. A checkout credential sees only cancel when
     * available. Attempts applying their outcome to the order and terminal attempts list no
     * actions. [] enum: "cancel". anyOf[1][] (Value): string. Value enum: "cancel". anyOf[2]
     * (Value): null.
     */
    "supported_actions"?: ((Array<"cancel" | (string & {})>) | (null));
};
/** A reusable link that opens checkout. */
export type WebhookSnapshotPaymentLink = {
    /**
     * What checkout asks the buyer for. Address and contact requirements use your checkout
     * settings when omitted. Company name collection and marketing opt-in are off unless
     * configured here.
     */
    "buyer_fields"?: CheckoutBuyerFields;
    /**
     * Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use
     * your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that.
     * Format: int64. minimum: 60. maximum: 86400.
     */
    "checkout_session_expires_in_seconds"?: number;
    /** Number of paid checkout sessions started from this link. Format: int32. */
    "completed_count": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Questions buyers answer before paying. Answers are recorded on the order and checkout
     * session in `custom_field_answers`. [] (Value): {@link PaymentLinkCustomField}. A custom
     * field on a payment link that collects an answer from the buyer.
     */
    "custom_fields"?: Array<PaymentLinkCustomField>;
    /**
     * Custom text for checkouts started from this link. Custom text shown in checkout: an order
     * summary message and a shipping address label.
     */
    "custom_text"?: CheckoutCustomTextConfig;
    /**
     * Delivery methods the link offers. Empty when the link has none, and then its checkouts offer
     * settings.checkout.default_delivery_methods when the order has items to deliver. [] (Value):
     * string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
     */
    "delivery_method_ids": Array<string>;
    /** Text about what the link sells, returned to buyers when they open it. */
    "description"?: string;
    /**
     * Largest amount a buyer can give on a donation link. Must be greater than zero and greater
     * than or equal to donation_min_amount_money. Omit on create for no maximum. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "donation_max_amount_money"?: MoneyValue;
    /**
     * Smallest amount a buyer can give on a donation link. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "donation_min_amount_money"?: MoneyValue;
    /**
     * Amounts a donation link offers as one-tap choices. Use the same currency for all suggested
     * amounts and both bounds. [] (Value): {@link MoneyValue}. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "donation_suggested_amount_money_options"?: Array<MoneyValue>;
    /**
     * Event details for an `event` link: when and where it takes place and how many tickets it
     * sells. Event settings on an event payment link, such as its date, venue, ticket limit, and
     * ticket emails.
     */
    "event_config"?: PaymentLinkEventConfig;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Image shown to buyers with the link. An image attached to a resource, with its display
     * properties and attachment metadata.
     */
    "image"?: ImageAttachment;
    /** Message to show the buyer when the link is inactive. */
    "inactive_message"?: string;
    /**
     * The inventory location or routing policy that supplies stock for the link's catalog lines.
     * Absent when using the implicit single-Location fallback, which is evaluated again on use.
     * Where an order, payment link, or reservation routes inventory from: a fixed Location, an
     * inventory allocation policy, or one policy revision.
     */
    "inventory_routing_source"?: InventoryRoutingSource;
    /**
     * True when event capacity is exhausted, every event tier is sold out, or a required catalog
     * line cannot be bought at its minimum. A choice line is sold out when every offered variant
     * is sold out. Evaluated independently of status and the sales window on reads and when Flint
     * renders a webhook. Omitted when stock could not be read and on write responses.
     */
    "is_sold_out"?: boolean;
    /**
     * The terms and policy links checkouts started from this link show the buyer. Legal settings
     * for a checkout: whether buyers must accept terms, and links to the terms, refund policy,
     * shipping policy, and contract.
     */
    "legal"?: LegalSettings;
    /**
     * What the link sells. [] (Value): {@link PaymentLinkLineItem}. A line item on a payment link.
     */
    "line_items"?: Array<PaymentLinkLineItem>;
    /**
     * Most payments the link accepts, counted by `completed_count`. Absent means no limit. Once
     * the limit is reached, resolving the link fails with a request error. It can't be set below
     * `completed_count`. Format: int32.
     */
    "max_completions"?: number;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /** Name of the payment link. */
    "name": string;
    /**
     * Unique identifier for this payment link, prefixed `pl_`. Example:
     * "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     */
    "payment_link_id": string;
    /** What kind of link this is. Value enum: "standard", "donation", "event". */
    "payment_link_type"?: "standard" | "donation" | "event" | (string & {});
    /**
     * Payment options for checkouts started from this link. Payment settings for a checkout: the
     * enabled payment options and a note shown with payment.
     */
    "payments"?: CheckoutPaymentConfig;
    /**
     * The platform fee rule copied to checkouts started from this link. The rule that sets the
     * platform fee for each payment.
     */
    "platform_fee_rule"?: PlatformFeeRule;
    /**
     * Whether automatic promotions apply to checkouts started from this link and whether buyers
     * can enter promotion codes. Promotion settings for a checkout: whether automatic promotions
     * apply and whether the buyer can apply promotion codes.
     */
    "promotion_config"?: CheckoutPromotionConfig;
    /**
     * Where checkout sessions started from this payment link send the buyer after payment,
     * cancellation, or expiration. Where hosted checkout sends the buyer. Not allowed when surface
     * is headless; use payment_return_url.
     */
    "redirects"?: CheckoutRedirects;
    /**
     * RFC3339 timestamp after which the link stops starting checkouts and resolve fails with
     * `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own,
     * except that an event link without sales_end_at stops selling at event_config.event_at. A
     * checkout opened before the end can still start payment for up to 15 minutes after it.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "sales_end_at"?: string;
    /**
     * RFC3339 timestamp when buyers can first start a checkout from this link. Stored to
     * nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason
     * sales_not_started. Must be earlier than the link’s sales end, including the event start when
     * no explicit end is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "sales_start_at"?: string;
    /**
     * Present only with expand=sales_summary on GET /v1/payment-links or GET
     * /v1/payment-links/{payment_link_id}. Available to merchant callers, including dashboard
     * sessions and API keys with checkouts.payment_links.read. Uses the same paid-order definition
     * as the merchant sales summary. Paid-order sales totals for a payment link, computed on
     * request. Paid means the order's collection has completed. Fully and partially refunded
     * orders still count, and paid_totals reports the amount collected before refunds. Each order
     * counts once even if it has multiple checkout sessions.
     */
    "sales_summary"?: WebhookSnapshotPaymentLinkSalesSummary;
    /** Whether the link can start new checkouts. Value enum: "active", "inactive". */
    "status": "active" | "inactive" | (string & {});
    /**
     * Present only when `expand` includes `subscription_plan`; `null` when expanded and there is
     * no related subscription plan. anyOf[1] (Value): {@link ExpandedSubscriptionPlanSummary}. A
     * subscription plan's summary fields, including name, billing interval, currency, and status,
     * returned when the plan is expanded. anyOf[2] (Value): null.
     */
    "subscription_plan"?: ((ExpandedSubscriptionPlanSummary) | (null));
    /**
     * ID of the subscription plan the link sells. Absent for a link that doesn't sell a
     * subscription. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id"?: string;
    /**
     * Tax settings for checkouts started from this link. Whether tax is collected for a checkout
     * session or payment link.
     */
    "tax"?: CheckoutTaxConfig;
    /**
     * The title and colors for checkouts started from this link, over your branding settings.
     * Colors and title applied to a payment link's checkout page.
     */
    "theme"?: ThemeConfig;
    /**
     * Tip options for checkouts started from this link. Tip settings for a checkout: whether tips
     * are enabled, the percent or fixed amount options, the default tip, and custom tips.
     */
    "tip"?: CheckoutTipConfig;
    /** Whole-number quantity; fractional quantities are not supported. Format: int32. */
    "total_quantity_sold": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /** URL buyers open to use the link. */
    "url": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64.
     */
    "version": number;
};
/**
 * Paid-order sales totals for a payment link, computed on request. Paid means the order's
 * collection has completed. Fully and partially refunded orders still count, and paid_totals
 * reports the amount collected before refunds. Each order counts once even if it has multiple
 * checkout sessions.
 */
export type WebhookSnapshotPaymentLinkSalesSummary = {
    /**
     * All recorded card attempts from this link, including pending attempts and retries. Format:
     * int64.
     */
    "attempted_payment_count": number;
    /**
     * Tickets for this payment link that are checked in now, counted when the summary is read.
     * Undoing a check-in or voiding a ticket lowers it. 0 for links that have issued no tickets.
     * Format: int32. minimum: 0.
     */
    "checked_in_ticket_count": number;
    /**
     * UTC time at which the summary was computed, at second precision. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "computed_at": string;
    /**
     * Principal lost to disputes in integer minor units on the same paid orders as paid_totals.
     * One Money object per currency with paid orders, sorted by currency, including zero when
     * there are no losses. Empty array when there are no paid orders. [] (Value): {@link
     * MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "dispute_lost_totals"?: Array<MoneyValue>;
    /**
     * Recorded failed card attempts from this link. A successful retry does not erase previous
     * failures. Format: int64.
     */
    "failed_payment_count": number;
    /**
     * Number of orders whose collection has completed, across all currencies, including fully and
     * partially refunded orders. Format: int64.
     */
    "paid_order_count": number;
    /**
     * Gross paid totals in integer minor units, one Money object per currency with paid orders,
     * sorted by currency. Refunds are not subtracted. Empty array when there are no paid orders.
     * [] (Value): {@link MoneyValue}. Monetary amount represented as integer minor units plus an
     * ISO 4217 currency code.
     */
    "paid_totals": Array<MoneyValue>;
    /**
     * Refunded totals in integer minor units on the same paid orders as paid_totals. One Money
     * object per currency with paid orders, sorted by currency, including zero when nothing was
     * refunded. Empty array when there are no paid orders. [] (Value): {@link MoneyValue}.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "refunded_totals": Array<MoneyValue>;
};
/** Funds sent from a merchant balance to a payout destination. */
export type WebhookSnapshotPayout = {
    /**
     * Amount moved between your bank and Flint. Always positive. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * Expected settlement date of the transfer, in YYYY-MM-DD format using the UTC date of the
     * expected arrival. Format: date. Example: "2026-08-02".
     */
    "arrival_date"?: string;
    /**
     * Balance source this payout draws from. Flint chooses the source when balance_source_type is
     * omitted at create. Clients must accept source types added in future releases. Value enum:
     * "card", "bank_account".
     */
    "balance_source_type": "card" | "bank_account" | (string & {});
    /** When the payout was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The user, API key, partner app, or other credential that created this payout through Flint.
     * Absent for scheduled and platform-initiated payouts, payouts created outside Flint, and
     * payouts created before Flint recorded creators. A reference to another resource by
     * `resource_type` and `resource_id`.
     */
    "created_by"?: ResourceReference;
    /** ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD". */
    "currency": string;
    /** Description sent when the payout was created. Absent when there is none. */
    "description"?: string;
    /**
     * Direction of the money movement. Outbound payouts deposit funds in your bank; inbound
     * payouts withdraw funds to cover a negative Flint balance. Value enum: "outbound", "inbound".
     */
    "direction": "outbound" | "inbound" | (string & {});
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Flint-normalized payout failure code. Unknown provider values are returned as payout_failed.
     * Value enum: "account_closed", "account_frozen", "bank_account_restricted",
     * "bank_ownership_changed", "could_not_process", "debit_not_authorized", "declined",
     * "insufficient_funds", "invalid_account_number", "incorrect_account_holder_name",
     * "incorrect_account_holder_address", "incorrect_account_holder_tax_id", "invalid_currency",
     * "no_account", "unsupported_card", "payout_failed".
     */
    "failure_code"?: "account_closed"
        | "account_frozen"
        | "bank_account_restricted"
        | "bank_ownership_changed"
        | "could_not_process"
        | "debit_not_authorized"
        | "declined"
        | "insufficient_funds"
        | "invalid_account_number"
        | "incorrect_account_holder_name"
        | "incorrect_account_holder_address"
        | "incorrect_account_holder_tax_id"
        | "invalid_currency"
        | "no_account"
        | "unsupported_card"
        | "payout_failed"
        | (string & {});
    /**
     * Flint-authored payout failure message. This is stable explanatory text, not a raw provider
     * message.
     */
    "failure_message"?: string;
    /**
     * Whether the payout fee is estimated or final. not_applicable means no applicable fee status
     * is known, including unmapped fee states. Value enum: "estimated", "final", "not_applicable".
     */
    "fee_amount_status": "estimated" | "final" | "not_applicable" | (string & {});
    /**
     * Fee for this payout, never negative. Payouts carry no fee, so this is 0 once your processor
     * records the payout. `null` when your processor hasn't recorded the payout yet. anyOf[1]
     * (Value): {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. anyOf[2] (Value): null.
     */
    "fee_money": ((MoneyValue) | (null));
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key"?: string | null;
    /**
     * What started the payout. Inbound payouts are always platform initiated. An outbound payout
     * imported from your processor follows the processor: scheduled when it sent the payout
     * automatically, otherwise manual. Only scheduled outbound payouts list their balance
     * transactions through GET /v1/balance-transactions?payout_id=; other payouts return 409 with
     * reason not_itemized. Unmapped sources are returned as other. Value enum: "manual",
     * "scheduled", "platform", "other".
     */
    "initiated_by": "manual" | "scheduled" | "platform" | "other" | (string & {});
    /** Merchant whose balance the payout changes. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and
     * are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps
     * written before those limits may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /**
     * Payouts Flint sends, by API, Dashboard or schedule, are always `standard`. `instant` appears
     * only on a payout Flint recorded from the processor that was sent outside Flint. `other` is a
     * method Flint doesn't map. Value enum: "standard", "instant", "other".
     */
    "method": "standard" | "instant" | "other" | (string & {});
    /**
     * Signed effect of this payout on your Flint balance. Negative for outbound payouts and
     * positive for inbound payouts. `null` when your processor hasn't recorded the payout yet.
     * anyOf[1] (Value): {@link MoneyValue}. Signed monetary amount represented as integer minor
     * units plus an ISO 4217 currency code. anyOf[2] (Value): null.
     */
    "net_money": ((MoneyValue) | (null));
    /**
     * The payout this one reverses, inlined when you request expand=original_payout. null when
     * expanded and original_payout_id is absent. Present only when `expand` includes
     * `original_payout`; `null` when expanded and there is no related payout. anyOf[1] (Value):
     * {@link ExpandedPayoutSummary}. A payout's summary fields, including amount, method, status,
     * and arrival date, returned when the payout is expanded. anyOf[2] (Value): null.
     */
    "original_payout"?: ((ExpandedPayoutSummary) | (null));
    /**
     * On a payout that reverses another payout, the payout it reverses. Present only when Flint
     * has the matching original payout. A payout has at most one of original_payout_id and
     * reversed_by_payout_id. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV".
     */
    "original_payout_id"?: string;
    /**
     * The payout destination, inlined when you request expand=payout_destination. null when
     * expanded and payout_destination_id is absent. Present only when `expand` includes
     * `payout_destination`; `null` when expanded and there is no related payout destination.
     * anyOf[1] (Value): {@link ExpandedPayoutDestinationSummary}. A payout destination's summary
     * fields, such as type, bank name, last four digits, and status, returned when the destination
     * is expanded. anyOf[2] (Value): null.
     */
    "payout_destination"?: ((ExpandedPayoutDestinationSummary) | (null));
    /**
     * Bank account or debit card used for the payout. Absent when Flint can't match your
     * processor's destination to a payout destination. Example:
     * "pdest_01KEZF7C00M55HZDZXZP6YVE6B".
     */
    "payout_destination_id"?: string;
    /** Stable identifier of the payout. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV". */
    "payout_id": string;
    /**
     * Whether Flint has pulled a paid payout back from your bank: none until the reversal
     * completes, then reversed. A payout_reversal balance transaction returns the money, and
     * status stays succeeded. Value enum: "none", "reversed".
     */
    "reversal_status": "none" | "reversed" | (string & {});
    /**
     * The payout reversing this one, inlined when you request expand=reversed_by_payout. null when
     * expanded and reversed_by_payout_id is absent. Present only when `expand` includes
     * `reversed_by_payout`; `null` when expanded and there is no related payout. anyOf[1] (Value):
     * {@link ExpandedPayoutSummary}. A payout's summary fields, including amount, method, status,
     * and arrival date, returned when the payout is expanded. anyOf[2] (Value): null.
     */
    "reversed_by_payout"?: ((ExpandedPayoutSummary) | (null));
    /**
     * The separate payout reversing this one, when Flint has the matching payout. Its presence
     * does not mean the reversal has completed; read reversal_status. A payout has at most one of
     * original_payout_id and reversed_by_payout_id. Example: "po_01KEZF7C00PXK8XREWJA6K4FGV".
     */
    "reversed_by_payout_id"?: string;
    /** Text shown on your bank statement for the transfer, when one was set. */
    "statement_descriptor"?: string;
    /**
     * Where the payout is: pending until it is sent, in_transit moving between Flint and your
     * bank, then succeeded or failed. A succeeded payout can still become failed if the bank
     * returns the transfer, and canceled means a manual payout was canceled while pending. Value
     * enum: "pending", "in_transit", "succeeded", "failed", "canceled".
     */
    "status": "pending" | "in_transit" | "succeeded" | "failed" | "canceled" | (string & {});
    /**
     * Lifecycle actions Flint accepts now. cancel is offered while an outbound payout is pending
     * unless it was scheduled automatically. Inbound payouts offer no actions. [] enum: "cancel".
     * [] (Value): string. Value enum: "cancel".
     */
    "supported_actions": Array<"cancel" | (string & {})>;
    /**
     * The bank's trace number for the transfer, which your bank can use to locate it. Its status
     * says whether the number is pending, available, or unsupported, and value holds the number
     * when Flint has it. Absent when Flint has no trace information. A payout's bank trace ID,
     * with whether it is pending, available, or unsupported.
     */
    "trace_id"?: PayoutTraceID;
    /** When the payout last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
};
/** A specific purchasable version of a product. */
export type WebhookSnapshotProductVariant = {
    /** Barcode assigned to this sellable item. */
    "barcode"?: string;
    /**
     * Reference unit price for sale display, in the same currency and strictly greater than
     * unit_price_money. Null when no compare-at price is set. Does not affect charges or quantity
     * price breaks. anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. anyOf[2] (Value): null.
     */
    "compare_at_price_money": ((MoneyValue) | (null));
    /**
     * When this resource was created, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "created_at"?: string;
    /**
     * Reason the variant's delivery configuration needs attention. Value enum:
     * "delivery_profile_missing", "delivery_profile_inactive".
     */
    "delivery_configuration_reason"?: "delivery_profile_missing" | "delivery_profile_inactive" | (string & {});
    /**
     * Whether the variant's delivery configuration is ready, needs attention, or does not apply.
     * Value enum: "configured", "action_required", "not_applicable".
     */
    "delivery_configuration_status": "configured" | "action_required" | "not_applicable" | (string & {});
    /**
     * Identifier of the assigned delivery profile. Digital and service variants opt in to manual
     * delivery with a required manual profile whose allowed_types is exactly [digital] or
     * [service], matching the product type. Without a profile, delivery does not apply. Example:
     * "dprof_01KEZF7C0020J13FQYNY9854R0".
     */
    "delivery_profile_id"?: string;
    /**
     * Link buyers receive once their order is paid, for example to a file on Google Drive,
     * Dropbox, or your own site. Flint shows it on the hosted confirmation page, in the receipt
     * email, and on the buyer’s order page. Flint does not host or check the file. Flint copies
     * the link when it creates each order line. Changes affect new lines only. Null when no link
     * is set. Format: uri. maxLength: 2048. Example: "https://downloads.example.com/guide.pdf".
     */
    "digital_delivery_url"?: string | null;
    /**
     * Images shown for the variant: its own gallery when nonempty, otherwise the product's
     * gallery. [] (Value): {@link ImageAttachment}. An image attached to a resource, with its
     * display properties and attachment metadata.
     */
    "effective_images": Array<ImageAttachment>;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Gift card issuance terms. face_value_money is the reference denomination; unit_price_money
     * is its price. Custom amounts use that price-to-value ratio, rounded to the nearest cent with
     * ties up. Gift card settings on a product variant: its `face_value_money`, price mode (face
     * value or discounted), and bounds for custom amounts.
     */
    "gift_card_configuration"?: GiftCardProductConfiguration;
    /**
     * The variant's own images in display order. An empty gallery inherits the product's images.
     * [] (Value): {@link ImageAttachment}. An image attached to a resource, with its display
     * properties and attachment metadata.
     */
    "images": Array<ImageAttachment>;
    /**
     * Whether one order line can buy this variant now. Imported license keys draw from the pool's
     * available keys. Generated keys have no stock limit of their own. For tracked inventory,
     * Flint uses `settings.inventory.default_routing_source` when set or the active Location in
     * the current environment that has had inventory allocation enabled the longest. Returned by
     * `GET /v1/products/{product_id}/variants/{variant_id}`, `GET
     * /v1/products/{product_id}/variants`, and variants included by `expand=variants` on product
     * reads. Write responses and webhooks omit it. The check holds no stock, so pay can still find
     * the stock gone. Variants that share an inventory item or pool are each evaluated alone.
     * Check `is_available_for_sale` for the variant's sale status. Availability has no effect on
     * `version`. Routed inventory and license key stock for one order line, computed at read time.
     * Reads hold no stock.
     */
    "inventory_availability"?: InventoryAvailability;
    /**
     * The inventory item this variant consumes. Present exactly when inventory_tracking is
     * tracked. Several variants may share one inventory item. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id"?: string;
    /**
     * Whether sales of this variant consume an inventory item. Value enum: "not_tracked",
     * "tracked".
     */
    "inventory_tracking": "not_tracked" | "tracked" | (string & {});
    /**
     * Whether the variant and its product are both active. Stock isn't considered;
     * `inventory_availability` reports it on reads.
     */
    "is_available_for_sale": boolean;
    /**
     * Whether effective_images comes from the product's gallery because this variant's gallery is
     * empty.
     */
    "is_inheriting_product_images": boolean;
    /**
     * License key terms. Null when the variant has no license key setting. Replaced as a whole.
     * Send every field you want to keep. Supported on physical, digital, and service products.
     * Payment triggers issuance for one-time orders, independent of delivery. Subscription plans
     * accept generated keys. A pool variant can also track an inventory item. Both sources must
     * have stock for checkout. Send null to clear the setting. Omission preserves it on update.
     * anyOf[1] (Value): {@link LicenseKeyConfiguration}. License key terms. Null limits mean
     * unlimited activations or no expiry. A null generated key prefix means no prefix. anyOf[2]
     * (Value): null.
     */
    "license_key_configuration": ((LicenseKeyConfiguration) | (null) | (unknown));
    /**
     * Stored Flint line-item tax category. New digital-product variants default to digital_goods
     * when omitted. The stored value remains editable. Unset uses the merchant default. Value
     * enum: "general", "physical_goods", "digital_goods", "software", "saas", "services",
     * "professional_services", "food", "prepared_food", "clothing", "medical_goods", "admission".
     */
    "line_item_tax_category"?: "general"
        | "physical_goods"
        | "digital_goods"
        | "software"
        | "saas"
        | "services"
        | "professional_services"
        | "food"
        | "prepared_food"
        | "clothing"
        | "medical_goods"
        | "admission"
        | (string & {});
    /**
     * Identifier of the merchant that owns this resource. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     */
    "merchant_id"?: string;
    /**
     * Caller-owned metadata stored on this resource. Caller-owned key-value data stored on a
     * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /**
     * Attached modifier set, included when expand=modifier_set is requested. Requires
     * commerce.catalog.read in addition to the resource's read scope. Present only when `expand`
     * includes `modifier_set`; `null` when expanded and there is no related modifier set. Also
     * included when `expand` includes `variants.modifier_set`. anyOf[1] (Value): {@link
     * ModifierSet}. A reusable collection of customization groups. anyOf[2] (Value): null.
     */
    "modifier_set"?: ((ModifierSet) | (null));
    /**
     * ID of the modifier set attached to the variant. `null` when no modifier set is attached.
     * Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR".
     */
    "modifier_set_id": string | null;
    /** Variant name that distinguishes it from the product's other variants. */
    "name"?: string;
    /** Display order among the product's variants, starting at zero. Format: int32. */
    "position": number;
    /**
     * Identifier of the product this variant belongs to. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id": string;
    /**
     * Net unit prices in ascending minimum_quantity order. The largest minimum not above the line
     * quantity applies; otherwise the base unit price applies. Empty when no breaks are
     * configured. Gift card variants have no breaks. maxItems: 10. [] (Value): {@link
     * QuantityPriceBreak}. A net unit price that applies when one catalog line reaches
     * minimum_quantity.
     */
    "quantity_price_breaks": Array<QuantityPriceBreak>;
    /**
     * Calendar release date in YYYY-MM-DD format. Null when no release date is set. Lines created
     * while this date is after today in the merchant timezone are pre-orders. Existing order lines
     * keep their release date. Format: date. Example: "2026-08-02".
     */
    "release_date": string | null;
    /**
     * Always present. Empty collections are returned as []. [] (Value): {@link
     * SelectedProductOption}. An option and value chosen for a product variant, such as size
     * Large.
     */
    "selected_options": Array<SelectedProductOption>;
    /** Stock keeping unit assigned to this sellable item. */
    "sku"?: string;
    /**
     * Variant lifecycle status. Archived variants remain readable and cannot be edited. Value
     * enum: "active", "inactive", "archived".
     */
    "status": "active" | "inactive" | "archived" | (string & {});
    /** Whether this item is subject to tax. */
    "taxable"?: boolean;
    /**
     * Per-unit measurement. Omitted when unknown. Package or item dimensions as `length`, `width`,
     * and `height` in the given `unit`.
     */
    "unit_dimensions"?: Dimensions;
    /**
     * Base unit price before quantity price breaks, in the currency's smallest unit. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "unit_price_money": MoneyValue;
    /**
     * Per-unit measurement. Omitted when unknown. A weight value in grams, kilograms, ounces, or
     * pounds, used in delivery profile configuration.
     */
    "unit_weight"?: Weight;
    /**
     * When this resource last changed, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "updated_at"?: string;
    /** Stable identifier of the product variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". */
    "variant_id": string;
    /**
     * Current resource version. Send it as expected_version to reject a write if the resource has
     * changed. Format: uint64. minimum: 0.
     */
    "version": number;
};
export type WebhookSnapshotProductVariantPreviousAttributes = {
    /**
     * Barcode assigned to this sellable item. anyOf[1] (Value): string. Barcode assigned to this
     * sellable item. anyOf[2] (Value): null.
     */
    "barcode"?: ((string) | (null));
    /**
     * Reference unit price for sale display, in the same currency and strictly greater than
     * unit_price_money. Null when no compare-at price is set. Does not affect charges or quantity
     * price breaks. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "compare_at_price_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * When this resource was created, as an RFC3339 timestamp. anyOf[1] (Value): string. When this
     * resource was created, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "created_at"?: ((string) | (null));
    /**
     * Reason the variant's delivery configuration needs attention. Value enum:
     * "delivery_profile_missing", "delivery_profile_inactive". anyOf[1] (Value): string. Reason
     * the variant's delivery configuration needs attention. Value enum:
     * "delivery_profile_missing", "delivery_profile_inactive". anyOf[2] (Value): null.
     */
    "delivery_configuration_reason"?: (("delivery_profile_missing" | "delivery_profile_inactive" | (string & {})) | (null));
    /**
     * Whether the variant's delivery configuration is ready, needs attention, or does not apply.
     * Value enum: "configured", "action_required", "not_applicable". anyOf[1] (Value): string.
     * Whether the variant's delivery configuration is ready, needs attention, or does not apply.
     * Value enum: "configured", "action_required", "not_applicable". anyOf[2] (Value): null.
     */
    "delivery_configuration_status"?: (("configured" | "action_required" | "not_applicable" | (string & {})) | (null));
    /**
     * Identifier of the assigned delivery profile. Digital and service variants opt in to manual
     * delivery with a required manual profile whose allowed_types is exactly [digital] or
     * [service], matching the product type. Without a profile, delivery does not apply. anyOf[1]
     * (Value): string. Identifier of the assigned delivery profile. Digital and service variants
     * opt in to manual delivery with a required manual profile whose allowed_types is exactly
     * [digital] or [service], matching the product type. Without a profile, delivery does not
     * apply. Example: "dprof_01KEZF7C0020J13FQYNY9854R0". anyOf[2] (Value): null.
     */
    "delivery_profile_id"?: ((string) | (null));
    /**
     * Link buyers receive once their order is paid, for example to a file on Google Drive,
     * Dropbox, or your own site. Flint shows it on the hosted confirmation page, in the receipt
     * email, and on the buyer’s order page. Flint does not host or check the file. Flint copies
     * the link when it creates each order line. Changes affect new lines only. Null when no link
     * is set. anyOf[1] (Value): string. Link buyers receive once their order is paid, for example
     * to a file on Google Drive, Dropbox, or your own site. Flint shows it on the hosted
     * confirmation page, in the receipt email, and on the buyer’s order page. Flint does not host
     * or check the file. Flint copies the link when it creates each order line. Changes affect new
     * lines only. Null when no link is set. Format: uri. maxLength: 2048. Example:
     * "https://downloads.example.com/guide.pdf". anyOf[2] (Value): null.
     */
    "digital_delivery_url"?: ((string) | (null));
    /**
     * Images shown for the variant: its own gallery when nonempty, otherwise the product's
     * gallery. anyOf[1] (Value): Array of {@link ImageAttachmentPreviousAttributes}. Images shown
     * for the variant: its own gallery when nonempty, otherwise the product's gallery. anyOf[1][]
     * (Value): {@link ImageAttachmentPreviousAttributes}. anyOf[2] (Value): null.
     */
    "effective_images"?: ((Array<ImageAttachmentPreviousAttributes>) | (null));
    /**
     * Caller-owned identifier for this resource in an external system. anyOf[1] (Value): string.
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842". anyOf[2] (Value): null.
     */
    "external_reference_id"?: ((string) | (null));
    /**
     * Gift card issuance terms. face_value_money is the reference denomination; unit_price_money
     * is its price. Custom amounts use that price-to-value ratio, rounded to the nearest cent with
     * ties up. anyOf[1] (Value): {@link GiftCardProductConfigurationPreviousAttributes}. anyOf[2]
     * (Value): null.
     */
    "gift_card_configuration"?: ((GiftCardProductConfigurationPreviousAttributes) | (null));
    /**
     * The variant's own images in display order. An empty gallery inherits the product's images.
     * anyOf[1] (Value): Array of {@link ImageAttachmentPreviousAttributes}. The variant's own
     * images in display order. An empty gallery inherits the product's images. anyOf[1][] (Value):
     * {@link ImageAttachmentPreviousAttributes}. anyOf[2] (Value): null.
     */
    "images"?: ((Array<ImageAttachmentPreviousAttributes>) | (null));
    /**
     * Whether one order line can buy this variant now. Imported license keys draw from the pool's
     * available keys. Generated keys have no stock limit of their own. For tracked inventory,
     * Flint uses `settings.inventory.default_routing_source` when set or the active Location in
     * the current environment that has had inventory allocation enabled the longest. Returned by
     * `GET /v1/products/{product_id}/variants/{variant_id}`, `GET
     * /v1/products/{product_id}/variants`, and variants included by `expand=variants` on product
     * reads. Write responses and webhooks omit it. The check holds no stock, so pay can still find
     * the stock gone. Variants that share an inventory item or pool are each evaluated alone.
     * Check `is_available_for_sale` for the variant's sale status. Availability has no effect on
     * `version`. anyOf[1] (Value): {@link InventoryAvailabilityPreviousAttributes}. anyOf[2]
     * (Value): null.
     */
    "inventory_availability"?: ((InventoryAvailabilityPreviousAttributes) | (null));
    /**
     * The inventory item this variant consumes. Present exactly when inventory_tracking is
     * tracked. Several variants may share one inventory item. anyOf[1] (Value): string. The
     * inventory item this variant consumes. Present exactly when inventory_tracking is tracked.
     * Several variants may share one inventory item. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     * anyOf[2] (Value): null.
     */
    "inventory_item_id"?: ((string) | (null));
    /**
     * Whether sales of this variant consume an inventory item. Value enum: "not_tracked",
     * "tracked". anyOf[1] (Value): string. Whether sales of this variant consume an inventory
     * item. Value enum: "not_tracked", "tracked". anyOf[2] (Value): null.
     */
    "inventory_tracking"?: (("not_tracked" | "tracked" | (string & {})) | (null));
    /**
     * Whether the variant and its product are both active. Stock isn't considered;
     * `inventory_availability` reports it on reads. anyOf[1] (Value): boolean. Whether the variant
     * and its product are both active. Stock isn't considered; `inventory_availability` reports it
     * on reads. anyOf[2] (Value): null.
     */
    "is_available_for_sale"?: ((boolean) | (null));
    /**
     * Whether effective_images comes from the product's gallery because this variant's gallery is
     * empty. anyOf[1] (Value): boolean. Whether effective_images comes from the product's gallery
     * because this variant's gallery is empty. anyOf[2] (Value): null.
     */
    "is_inheriting_product_images"?: ((boolean) | (null));
    /**
     * License key terms. Null when the variant has no license key setting. Replaced as a whole.
     * Send every field you want to keep. Supported on physical, digital, and service products.
     * Payment triggers issuance for one-time orders, independent of delivery. Subscription plans
     * accept generated keys. A pool variant can also track an inventory item. Both sources must
     * have stock for checkout. Send null to clear the setting. Omission preserves it on update.
     * anyOf[1] (Value): ({@link LicenseKeyConfigurationPreviousAttributes} or null). License key
     * terms. Null when the variant has no license key setting. Replaced as a whole. Send every
     * field you want to keep. Supported on physical, digital, and service products. Payment
     * triggers issuance for one-time orders, independent of delivery. Subscription plans accept
     * generated keys. A pool variant can also track an inventory item. Both sources must have
     * stock for checkout. Send null to clear the setting. Omission preserves it on update.
     * anyOf[1].anyOf[1] (Value): {@link LicenseKeyConfigurationPreviousAttributes}.
     * anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
     */
    "license_key_configuration"?: (((((LicenseKeyConfigurationPreviousAttributes) | (null)))) | (null) | (unknown));
    /**
     * Stored Flint line-item tax category. New digital-product variants default to digital_goods
     * when omitted. The stored value remains editable. Unset uses the merchant default. Value
     * enum: "general", "physical_goods", "digital_goods", "software", "saas", "services",
     * "professional_services", "food", "prepared_food", "clothing", "medical_goods", "admission".
     * anyOf[1] (Value): string. Stored Flint line-item tax category. New digital-product variants
     * default to digital_goods when omitted. The stored value remains editable. Unset uses the
     * merchant default. Value enum: "general", "physical_goods", "digital_goods", "software",
     * "saas", "services", "professional_services", "food", "prepared_food", "clothing",
     * "medical_goods", "admission". anyOf[2] (Value): null.
     */
    "line_item_tax_category"?: (("general"
        | "physical_goods"
        | "digital_goods"
        | "software"
        | "saas"
        | "services"
        | "professional_services"
        | "food"
        | "prepared_food"
        | "clothing"
        | "medical_goods"
        | "admission"
        | (string & {}))
        | (null));
    /**
     * Identifier of the merchant that owns this resource. anyOf[1] (Value): string. Identifier of
     * the merchant that owns this resource. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2]
     * (Value): null.
     */
    "merchant_id"?: ((string) | (null));
    /**
     * Caller-owned metadata stored on this resource. anyOf[1] (Value): {@link MetadataMap}.
     * anyOf[2] (Value): null.
     */
    "metadata"?: ((MetadataMap) | (null));
    /**
     * Attached modifier set, included when expand=modifier_set is requested. Requires
     * commerce.catalog.read in addition to the resource's read scope. Present only when `expand`
     * includes `modifier_set`; `null` when expanded and there is no related modifier set. Also
     * included when `expand` includes `variants.modifier_set`. anyOf[1] (Value): {@link
     * ModifierSetPreviousAttributes}. anyOf[2] (Value): null.
     */
    "modifier_set"?: ((ModifierSetPreviousAttributes) | (null));
    /**
     * ID of the modifier set attached to the variant. `null` when no modifier set is attached.
     * anyOf[1] (Value): string. ID of the modifier set attached to the variant. `null` when no
     * modifier set is attached. Example: "ms_01KEZF7C007EWZVVFAWVJJM8NR". anyOf[2] (Value): null.
     */
    "modifier_set_id"?: ((string) | (null));
    /**
     * Variant name that distinguishes it from the product's other variants. anyOf[1] (Value):
     * string. Variant name that distinguishes it from the product's other variants. anyOf[2]
     * (Value): null.
     */
    "name"?: ((string) | (null));
    /**
     * Display order among the product's variants, starting at zero. anyOf[1] (Value): integer.
     * Display order among the product's variants, starting at zero. Format: int32. anyOf[2]
     * (Value): null.
     */
    "position"?: ((number) | (null));
    /**
     * Identifier of the product this variant belongs to. anyOf[1] (Value): string. Identifier of
     * the product this variant belongs to. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". anyOf[2]
     * (Value): null.
     */
    "product_id"?: ((string) | (null));
    /**
     * Net unit prices in ascending minimum_quantity order. The largest minimum not above the line
     * quantity applies; otherwise the base unit price applies. Empty when no breaks are
     * configured. Gift card variants have no breaks. anyOf[1] (Value): Array of {@link
     * QuantityPriceBreakPreviousAttributes}. Net unit prices in ascending minimum_quantity order.
     * The largest minimum not above the line quantity applies; otherwise the base unit price
     * applies. Empty when no breaks are configured. Gift card variants have no breaks. maxItems:
     * 10. anyOf[1][] (Value): {@link QuantityPriceBreakPreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "quantity_price_breaks"?: ((Array<QuantityPriceBreakPreviousAttributes>) | (null));
    /**
     * Calendar release date in YYYY-MM-DD format. Null when no release date is set. Lines created
     * while this date is after today in the merchant timezone are pre-orders. Existing order lines
     * keep their release date. anyOf[1] (Value): string. Calendar release date in YYYY-MM-DD
     * format. Null when no release date is set. Lines created while this date is after today in
     * the merchant timezone are pre-orders. Existing order lines keep their release date. Format:
     * date. Example: "2026-08-02". anyOf[2] (Value): null.
     */
    "release_date"?: ((string) | (null));
    /**
     * Always present. Empty collections are returned as []. anyOf[1] (Value): Array of {@link
     * SelectedProductOptionPreviousAttributes}. Always present. Empty collections are returned as
     * []. anyOf[1][] (Value): {@link SelectedProductOptionPreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "selected_options"?: ((Array<SelectedProductOptionPreviousAttributes>) | (null));
    /**
     * Stock keeping unit assigned to this sellable item. anyOf[1] (Value): string. Stock keeping
     * unit assigned to this sellable item. anyOf[2] (Value): null.
     */
    "sku"?: ((string) | (null));
    /**
     * Variant lifecycle status. Archived variants remain readable and cannot be edited. Value
     * enum: "active", "inactive", "archived". anyOf[1] (Value): string. Variant lifecycle status.
     * Archived variants remain readable and cannot be edited. Value enum: "active", "inactive",
     * "archived". anyOf[2] (Value): null.
     */
    "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
    /**
     * Whether this item is subject to tax. anyOf[1] (Value): boolean. Whether this item is subject
     * to tax. anyOf[2] (Value): null.
     */
    "taxable"?: ((boolean) | (null));
    /**
     * Per-unit measurement. Omitted when unknown. anyOf[1] (Value): {@link
     * DimensionsPreviousAttributes}. anyOf[2] (Value): null.
     */
    "unit_dimensions"?: ((DimensionsPreviousAttributes) | (null));
    /**
     * Base unit price before quantity price breaks, in the currency's smallest unit. anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Per-unit measurement. Omitted when unknown. anyOf[1] (Value): {@link
     * WeightPreviousAttributes}. anyOf[2] (Value): null.
     */
    "unit_weight"?: ((WeightPreviousAttributes) | (null));
    /**
     * When this resource last changed, as an RFC3339 timestamp. anyOf[1] (Value): string. When
     * this resource last changed, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "updated_at"?: ((string) | (null));
    /**
     * Stable identifier of the product variant. anyOf[1] (Value): string. Stable identifier of the
     * product variant. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". anyOf[2] (Value): null.
     */
    "variant_id"?: ((string) | (null));
    /**
     * Current resource version. Send it as expected_version to reject a write if the resource has
     * changed. anyOf[1] (Value): integer. Current resource version. Send it as expected_version to
     * reject a write if the resource has changed. Format: uint64. minimum: 0. anyOf[2] (Value):
     * null.
     */
    "version"?: ((number) | (null));
};
/** Money returned against a collected payment. */
export type WebhookSnapshotRefund = {
    /**
     * Total refunded across all tenders, including `refunded_tip_money`. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * Money returned for each order charge, including subtotal, discount, and tax, combined across
     * payment refunds. [] (Value): {@link RefundChargeAllocation}. Money returned for one order
     * charge, including subtotal, discount, and tax.
     */
    "charge_allocations"?: Array<RefundChargeAllocation>;
    /**
     * Credit notes whose balances the direct refund claimed. Omitted when the refund was issued
     * through a credit note. [] (Value): string. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
     */
    "claimed_credit_note_ids"?: Array<string>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Money paid for Return resolution credits, included in amount_money. It carries no
     * merchandise, shipping, tax, or tip allocation. Zero for refunds without credits. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "credit_adjustment_money": MoneyValue;
    /**
     * The credit note that requested the refund or whose balance the direct refund claimed.
     * Omitted if a direct refund claimed more than one note. Example:
     * "cn_01KEZF7C00N1TRRCVDNY8S471H".
     */
    "credit_note_id"?: string;
    /**
     * Present only when `expand` includes `customer`; `null` when expanded and there is no related
     * customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary fields,
     * returned in place of a customer ID when the customer is expanded. anyOf[2] (Value): null.
     */
    "customer"?: ((ExpandedCustomerSummary) | (null));
    /**
     * ID of the customer on the refunded order or payment. Absent when neither has one. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Why a refund failed or a payment refund was canceled. Check the remaining refundable amount
     * before retrying a failed or canceled refund. An active dispute blocks refunds on its
     * payment. If the buyer won, their bank returned the disputed money. A payment_returned refund
     * that failed with refund_abandoned can't be retried through Flint: the money is in your
     * balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix
     * the cause, then create a new refund with a new idempotency key. Unknown provider values are
     * returned as refund_failed. Value enum: "expired_or_canceled_card", "lost_or_stolen_card",
     * "insufficient_funds", "insufficient_available_balance", "declined", "merchant_request",
     * "payment_disputed", "already_refunded", "amount_exceeds_refundable", "refund_abandoned",
     * "payment_refund_failed", "payment_refund_not_attempted", "refund_failed".
     */
    "failure_reason"?: "expired_or_canceled_card"
        | "lost_or_stolen_card"
        | "insufficient_funds"
        | "insufficient_available_balance"
        | "declined"
        | "merchant_request"
        | "payment_disputed"
        | "already_refunded"
        | "amount_exceeds_refundable"
        | "refund_abandoned"
        | "payment_refund_failed"
        | "payment_refund_not_attempted"
        | "refund_failed"
        | (string & {});
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key"?: string | null;
    /**
     * Who decided to make this refund: `merchant` for you or your integration, `flint` for a
     * refund Flint made on its own to return a payment it couldn't accept. Unlike a Return's
     * `initiated_by`, it doesn't say which credential asked. Read-only. Value enum: "merchant",
     * "flint".
     */
    "initiated_by": "merchant" | "flint" | (string & {});
    /**
     * The invoice for a refund issued through a credit note or a direct refund that claimed credit
     * from a note. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     */
    "invoice_id"?: string;
    /**
     * How the refund applied to each order line item it covered, with quantity, tax, and
     * adjustments. [] (Value): {@link RefundLineItemAllocation}. How a refund applied to one order
     * line item: quantity, refunded amount, tax, adjustments, and modifier allocations.
     */
    "line_item_allocations"?: Array<RefundLineItemAllocation>;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /**
     * Present only when `expand` includes `order`; `null` when expanded and there is no related
     * order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields, including
     * status, payment and refund status, and pricing and settlement amounts, returned when the
     * order is expanded. anyOf[2] (Value): null.
     */
    "order"?: ((ExpandedOrderSummary) | (null));
    /**
     * ID of the paid-order edit that created this refund. Present only on refunds issued through
     * an order edit. Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A".
     */
    "order_edit_id"?: string;
    /**
     * ID of the order the refund was issued against. For a refund with `reason`
     * `payment_returned`, the order the returned payment was for; the order never received this
     * money. Absent for a refund of a payment that has no order, and for a standalone gift card
     * refund. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: string;
    /**
     * `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside
     * Flint on a payment Flint created. Value enum: "flint", "provider_dashboard", "imported".
     */
    "origin"?: "flint" | "provider_dashboard" | "imported" | (string & {});
    /**
     * Present only when `expand` includes `payment_intent`; `null` when expanded and there is no
     * related payment intent. anyOf[1] (Value): {@link ExpandedPaymentIntentSummary}. A payment
     * intent's summary fields, including amount, status, and capture method, returned when the
     * payment intent is expanded. anyOf[2] (Value): null.
     */
    "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
    /**
     * ID of the payment the refund was issued against, when it targeted one payment.
     * `payment_refunds` lists every payment it returned money through. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * The part of the refund returned through each payment, with its own status. Absent when the
     * refund was all gift card credit or store credit. [] (Value): {@link PaymentRefund}. The part
     * of a refund returned through one payment, with the amount, tip, status, and any failure
     * reason.
     */
    "payment_refunds"?: Array<PaymentRefund>;
    /**
     * ID of the payment review whose decline created this refund. Present only on refunds issued
     * for a declined review. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     */
    "payment_review_id"?: string;
    /**
     * Why a pending refund is waiting. `null` when the refund has no reported hold or its status
     * is no longer `pending`. Value enum: "manual_review", "awaiting_split_recovery", null.
     */
    "pending_reason": "manual_review" | "awaiting_split_recovery" | null | (string & {}) | null;
    /**
     * Who moved or is moving the money for this refund. Flint processes refunds through a
     * processor or a gift card; merchant means the merchant returned the money outside Flint and
     * recorded it here. Existing refunds are processed by Flint. Value enum: "flint", "merchant".
     */
    "processed_by": "flint" | "merchant" | (string & {});
    /**
     * Why the refund was issued. It never changes how the money moves. The buyer's refund receipt
     * shows it only for `requested_by_customer`, `duplicate`, `defective_product`,
     * `wrong_item_shipped`, `never_received`, `not_as_described`, `arrived_too_late`,
     * `accidental_order`, and `out_of_stock`. Only Flint sets `payment_returned`, and it can't be
     * sent in requests. `null` when no reason was recorded. Value enum: "duplicate", "fraudulent",
     * "requested_by_customer", "defective_product", "wrong_item_shipped", "never_received",
     * "not_as_described", "arrived_too_late", "customer_changed_mind", "better_price_found",
     * "accidental_order", "other", "out_of_stock", "payment_returned", null.
     */
    "reason": "duplicate"
        | "fraudulent"
        | "requested_by_customer"
        | "defective_product"
        | "wrong_item_shipped"
        | "never_received"
        | "not_as_described"
        | "arrived_too_late"
        | "customer_changed_mind"
        | "better_price_found"
        | "accidental_order"
        | "other"
        | "out_of_stock"
        | "payment_returned"
        | null
        | (string & {})
        | null;
    /** Note explaining the refund, up to 1,024 characters. */
    "reason_message"?: string;
    /**
     * Unique identifier for this refund, prefixed `ref_`. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id": string;
    /**
     * Whether the request asked to return the platform fee on the payments this refund refunds
     * (refund_platform_fee). Each payment refund's refunded_platform_fee_money is what it returns.
     */
    "refund_platform_fee": boolean;
    /**
     * The merchant's opaque check, wire, or other reference for money returned outside Flint,
     * preserved exactly. Present only when processed_by is merchant and a reference was supplied.
     * external_reference_id is the merchant's own refund ID. minLength: 1. maxLength: 255.
     */
    "refund_reference"?: string;
    /**
     * When the merchant reports that the money was returned outside Flint. Present only when
     * processed_by is merchant. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "refunded_at"?: string;
    /**
     * Share of `amount_money` that refunds tips. Monetary amount represented as integer minor
     * units plus an ISO 4217 currency code.
     */
    "refunded_tip_money": MoneyValue;
    /**
     * ID of the return this refund paid out. Present only on refunds issued by a return. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id"?: string;
    /**
     * ID of the return resolution that issued this refund. Present only on refunds issued by a
     * return. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "return_resolution_id"?: string;
    /**
     * Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and
     * partially_succeeded can still change when a bank rejects a refund after accepting it. A
     * refund Flint made to return a payment it couldn't accept goes from succeeded back to
     * pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created
     * when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its
     * outcome changes, and refund.updated for other changes. Value enum: "pending", "succeeded",
     * "partially_succeeded", "failed".
     */
    "status": "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
    /**
     * When `status` first became `succeeded`. For a refund with `payment_refunds` or
     * `tender_allocations`, it's when the last of them first succeeded, so it equals the latest
     * `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the
     * outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while
     * `status` is `succeeded`; absent for every other status, including `partially_succeeded` and
     * a refund that failed after it succeeded. A refund that succeeds again shows its first
     * success time. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "succeeded_at"?: string;
    /**
     * Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax
     * reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`. [] (Value):
     * {@link RefundTaxBreakdownRefund}. The tax refunded for one tax breakdown on an order.
     */
    "tax_breakdown_refunds"?: Array<RefundTaxBreakdownRefund>;
    /**
     * Every tender the refund drew from, payment or gift card, with its amount, tip share, status,
     * and destination. [] (Value): {@link RefundTenderAllocation}. One tender's share of a refund,
     * listed in the refund's tender allocations.
     */
    "tender_allocations"?: Array<RefundTenderAllocation>;
    /**
     * Cash returned after an unissued gift card purchase refund failed. Return it through a new
     * refund against payment_intent_id and order_line_item_id. It does not issue another card.
     * Source remaining and pending amounts describe the entire original settlement allocation;
     * repeated entries for that source are not additive. [] (Value): {@link
     * RefundUnissuedGiftCardRecovery}. Details of a gift card purchase refunded before the card
     * was issued, including the amounts recovered.
     */
    "unissued_gift_card_recoveries"?: Array<RefundUnissuedGiftCardRecovery>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** A request to send purchased items back. */
export type WebhookSnapshotReturn = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "canceled_at"?: string;
    /**
     * Who canceled the Return. Who performed a return action: a buyer, merchant, integration, or
     * the system, with an optional ID.
     */
    "canceled_by"?: ReturnActor;
    /**
     * Why the Return was canceled. Value enum: "buyer_request", "merchant_request", "duplicate",
     * "expired", "created_in_error", "other".
     */
    "cancellation_reason"?: "buyer_request"
        | "merchant_request"
        | "duplicate"
        | "expired"
        | "created_in_error"
        | "other"
        | (string & {});
    /** Detail sent with the cancellation. Merchant reads only. */
    "cancellation_reason_message"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "completed_at"?: string;
    /**
     * Who completed the Return. `system` when Flint completed it automatically. Who performed a
     * return action: a buyer, merchant, integration, or the system, with an optional ID.
     */
    "completed_by"?: ReturnActor;
    /**
     * What is still owed before the Return can complete. Empty when nothing is. [] (Value): {@link
     * ReturnCompletionBlocker}. Something still owed before a return can complete, with the return
     * line or record it concerns.
     */
    "completion_blockers": Array<ReturnCompletionBlocker>;
    /**
     * automatic completes the Return when the last completion blocker clears; manual waits for
     * POST /v1/returns/{return_id}/complete. Reopening a Return sets it to manual. Value enum:
     * "manual", "automatic".
     */
    "completion_mode"?: "manual" | "automatic" | (string & {});
    /**
     * Why the Return was completed by hand. Absent when Flint completed it automatically. Value
     * enum: "manual_completion", "exception_waived", "other".
     */
    "completion_reason"?: "manual_completion" | "exception_waived" | "other" | (string & {});
    /** Detail sent when the Return was completed by hand. */
    "completion_reason_message"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Present only when `expand` includes `customer`; `null` when expanded and there is no related
     * customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary fields,
     * returned in place of a customer ID when the customer is expanded. anyOf[2] (Value): null.
     */
    "customer"?: ((ExpandedCustomerSummary) | (null));
    /** The customer the Return belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "decision_at"?: string;
    /**
     * Whether the requested units were approved. `pending` until one decision covers every line.
     * Value enum: "pending", "approved", "partially_approved", "declined".
     */
    "decision_status": "pending" | "approved" | "partially_approved" | "declined" | (string & {});
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * The Return's money in one place: the value of the returned lines, deductions and credits,
     * and what has been refunded or collected. The money for a return: returned value, deductions,
     * credits, replacement total, and amounts due to or from the buyer.
     */
    "financial_summary": ReturnFinancialSummary;
    /**
     * What the buyer still has to send back and where. Each entry leaves the list once it is
     * satisfied, so an empty list means nothing is waiting on the buyer. [] (Value): {@link
     * ReturnHandoffRequirement}. What the buyer must do to hand merchandise back: the destination,
     * instructions, line items, and expiry.
     */
    "handoff_requirements": Array<ReturnHandoffRequirement>;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer routes return only keys
     * from the buyer's namespace.
     */
    "idempotency_key"?: string | null;
    /**
     * Who created the Return: buyer for a customer session on /v1/me or Flint's hosted account,
     * merchant for a Dashboard user, integration for an API key or partner app, or system for
     * Flint automation. It cannot be sent. Value enum: "buyer", "merchant", "integration",
     * "system".
     */
    "initiated_by": "buyer" | "merchant" | "integration" | "system" | (string & {});
    /**
     * The lines being returned. [] (Value): {@link WebhookSnapshotReturnLineItem}. An item
     * included in a return request.
     */
    "line_items": Array<WebhookSnapshotReturnLineItem>;
    /**
     * On the Return, the least-finished line's value. Value enum: "not_required",
     * "awaiting_handoff", "in_transit", "partially_received", "inspection_required",
     * "partially_inspected", "inspection_review_required", "disposition_required", "resolved",
     * "exception".
     */
    "merchandise_status": "not_required"
        | "awaiting_handoff"
        | "in_transit"
        | "partially_received"
        | "inspection_required"
        | "partially_inspected"
        | "inspection_review_required"
        | "disposition_required"
        | "resolved"
        | "exception"
        | (string & {});
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata": MetadataMap;
    /**
     * Present only when `expand` includes `order`; `null` when expanded and there is no related
     * order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields, including
     * status, payment and refund status, and pricing and settlement amounts, returned when the
     * order is expanded. anyOf[2] (Value): null.
     */
    "order"?: ((ExpandedOrderSummary) | (null));
    /** ID of the Order the Return is against. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /**
     * How your return policies judged the request when the Return was created. How a return policy
     * evaluated a return request: overall status and reason, the policy revision used, and
     * per-line results.
     */
    "policy_evaluation"?: ReturnPolicyEvaluation;
    /**
     * Whether the buyer has received the value they are owed. Combines the Return's resolutions
     * and its unsettled corrections. Value enum: "not_selected", "pending", "partially_completed",
     * "requires_action", "completed", "failed".
     */
    "resolution_status": "not_selected"
        | "pending"
        | "partially_completed"
        | "requires_action"
        | "completed"
        | "failed"
        | (string & {});
    /**
     * IDs of every disposition recorded for this Return, oldest first, including failed and
     * canceled dispositions. Expand `return_dispositions` on `GET /v1/returns/{return_id}` to read
     * them inline. [] (Value): string. Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW".
     */
    "return_disposition_ids": Array<string>;
    /**
     * Present only when `expand` includes `return_dispositions`. The dispositions in
     * `return_disposition_ids`, in the same order. [] (Value): {@link
     * WebhookSnapshotReturnDisposition}. A decision about how returned merchandise will be
     * handled.
     */
    "return_dispositions"?: Array<WebhookSnapshotReturnDisposition>;
    /**
     * Unique identifier for this return, prefixed `ret_`. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id": string;
    /**
     * IDs of every inspection recorded for this Return, oldest first, including superseded
     * inspections. Expand `return_inspections` on `GET /v1/returns/{return_id}` to read them
     * inline. [] (Value): string. Example: "retins_01KEZF7C00WPB0BR4WTT7CMSB8".
     */
    "return_inspection_ids": Array<string>;
    /**
     * Present only when `expand` includes `return_inspections`. The inspections in
     * `return_inspection_ids`, in the same order. [] (Value): {@link
     * WebhookSnapshotReturnInspection}. An assessment of the condition of returned items.
     */
    "return_inspections"?: Array<WebhookSnapshotReturnInspection>;
    /** Human-readable number for the Return. */
    "return_number": string;
    /**
     * IDs of every receipt recorded for this Return, oldest first, including superseded receipts.
     * Expand `return_receipts` on `GET /v1/returns/{return_id}` to read them inline. [] (Value):
     * string. Example: "retrc_01KEZF7C0052GWDW41D9AJAVJZ".
     */
    "return_receipt_ids": Array<string>;
    /**
     * Present only when `expand` includes `return_receipts`. The receipts in `return_receipt_ids`,
     * in the same order. [] (Value): {@link WebhookSnapshotReturnReceipt}. A record of returned
     * items arriving at a location.
     */
    "return_receipts"?: Array<WebhookSnapshotReturnReceipt>;
    /**
     * IDs of every resolution created for this Return, oldest first, including failed and canceled
     * resolutions. Expand `return_resolutions` on `GET /v1/returns/{return_id}` to read them
     * inline. [] (Value): string. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "return_resolution_ids": Array<string>;
    /**
     * Present only when `expand` includes `return_resolutions`. The resolutions in
     * `return_resolution_ids`, in the same order. [] (Value): {@link
     * WebhookSnapshotReturnResolution}. The refund, exchange, or other outcome of a return.
     */
    "return_resolutions"?: Array<WebhookSnapshotReturnResolution>;
    /**
     * IDs of every shipment raised to send this Return's items back, oldest first, including
     * voided shipments. Expand `shipments` on `GET /v1/returns/{return_id}` to read them inline.
     * [] (Value): string. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68".
     */
    "shipment_ids": Array<string>;
    /**
     * Present only when `expand` includes `shipments`. Summaries of the shipments in
     * `shipment_ids`, in the same order. [] (Value): {@link ExpandedShipmentSummary}. A shipment's
     * summary fields, including direction, status, and package count, returned when the shipment
     * is expanded.
     */
    "shipments"?: Array<ExpandedShipmentSummary>;
    /**
     * Where the whole Return stands. Read `decision_status`, `merchandise_status`, and
     * `resolution_status` for the part you need. Value enum: "requested", "open", "completed",
     * "declined", "canceled".
     */
    "status": "requested" | "open" | "completed" | "declined" | "canceled" | (string & {});
    /**
     * Actions that can succeed now. Actions the API key or token doesn't have the scope for are
     * left out. A Return waiting for a decision lists `decide` and `cancel`. An open Return lists
     * `cancel` only while no units have been received, inspected, dispositioned, or resolved, and
     * it has no current receipts or inspections, non-canceled dispositions or resolutions, or
     * non-voided return shipments. It lists `complete` when `completion_mode` is `manual` and
     * `completion_blockers` is empty. A completed Return lists `reopen`. A declined or canceled
     * Return lists none. [] enum: "cancel", "complete", "decide", "process", "reopen". [] (Value):
     * string. Value enum: "cancel", "complete", "decide", "process", "reopen".
     */
    "supported_actions": Array<"cancel" | "complete" | "decide" | "process" | "reopen" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Goes up with every change to the Return. Each activity's `return_version` is the version
     * that activity produced. A write that takes `expected_version` or `expected_return_version`
     * for this Return compares it with this value. Format: int64. minimum: 0.
     */
    "version": number;
};
/** A decision about how returned merchandise will be handled. */
export type WebhookSnapshotReturnDisposition = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "canceled_at"?: string;
    /**
     * Who canceled the disposition. Merchant reads only. Who performed a return action: a buyer,
     * merchant, integration, or the system, with an optional ID.
     */
    "canceled_by"?: ReturnActor;
    /**
     * Why the disposition was canceled. Value enum: "created_in_error", "changed_disposition",
     * "duplicate", "other".
     */
    "cancellation_reason"?: "created_in_error" | "changed_disposition" | "duplicate" | "other" | (string & {});
    /** Detail sent with the cancellation. Merchant reads only. */
    "cancellation_reason_message"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Who created the disposition. Who performed a return action: a buyer, merchant, integration,
     * or the system, with an optional ID.
     */
    "created_by": ReturnActor;
    /**
     * What happens to the received units. Value enum: "sellable", "quality_control", "damaged",
     * "quarantined", "repair", "refurbish", "liquidate", "donate", "discard", "return_to_buyer",
     * "lost".
     */
    "disposition_type": "sellable"
        | "quality_control"
        | "damaged"
        | "quarantined"
        | "repair"
        | "refurbish"
        | "liquidate"
        | "donate"
        | "discard"
        | "return_to_buyer"
        | "lost"
        | (string & {});
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Reason code for a failed merchandise disposition, when available. Value enum:
     * "inventory_effect_failed", "inventory_item_unmapped".
     */
    "failure_code"?: "inventory_effect_failed" | "inventory_item_unmapped" | (string & {});
    /** Explanation of a failed merchandise disposition, when available. */
    "failure_message"?: string;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key"?: string | null;
    /**
     * ID of the Location whose stock the disposition changes. Required for `sellable`,
     * `quality_control`, `damaged`, `quarantined`, and `lost`; rejected for the other types.
     * Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "inventory_location_id"?: string;
    /**
     * IDs of the inventory movements the disposition wrote. Empty when it moved no stock. []
     * (Value): string. Example: "invm_01KEZF7C00DYPFT9PS0NZY805Z".
     */
    "inventory_movement_ids": Array<string>;
    /**
     * ID of the inventory receipt the disposition recorded. Absent when it recorded none. Example:
     * "invrec_01KEZF7C00JXXCYA06SH8RCM2N".
     */
    "inventory_receipt_id"?: string;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata": MetadataMap;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity": number;
    /**
     * Why the disposition was made. Value enum: "inspection_result", "return_policy",
     * "warehouse_override", "safety_requirement", "other".
     */
    "reason": "inspection_result"
        | "return_policy"
        | "warehouse_override"
        | "safety_requirement"
        | "other"
        | (string & {});
    /** Optional detail about `reason`, kept with the record. */
    "reason_message"?: string;
    /**
     * ID of the disposition that took over this one. Present when a replacement canceled it.
     * Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW".
     */
    "replaced_by_return_disposition_id"?: string;
    /**
     * ID of the `failed` or `canceled` disposition this one replaces. It takes over that
     * disposition's unused capacity. Example: "retdsp_01KEZF7C007H87J66PH2EEK1VW".
     */
    "replaces_return_disposition_id"?: string;
    /**
     * Unique identifier for this return disposition, prefixed `retdsp_`. Example:
     * "retdsp_01KEZF7C007H87J66PH2EEK1VW".
     */
    "return_disposition_id": string;
    /** ID of the Return the disposition belongs to. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". */
    "return_id": string;
    /**
     * Inspection that owns return_inspection_line_item_id. `null` when
     * return_inspection_line_item_id is null. Example: "retins_01KEZF7C00WPB0BR4WTT7CMSB8".
     */
    "return_inspection_id": string | null;
    /**
     * ID of the inspection line the disposition covers. Absent when it covers a receipt line.
     * Example: "retinli_01KEZF7C0039VC3XNJ3ZTX8PV4".
     */
    "return_inspection_line_item_id"?: string;
    /** ID of the Return line the units belong to. Example: "retli_01KEZF7C00R813VR7ECXS062QG". */
    "return_line_item_id"?: string;
    /**
     * Receipt that owns return_receipt_line_item_id. `null` when return_receipt_line_item_id is
     * null. Example: "retrc_01KEZF7C0052GWDW41D9AJAVJZ".
     */
    "return_receipt_id": string | null;
    /**
     * ID of the receipt line the disposition covers. Absent when it covers an inspection line.
     * Example: "retrcli_01KEZF7C00BCEA2ZKN4H8WYWXE".
     */
    "return_receipt_line_item_id"?: string;
    /**
     * Whether inventory has applied the disposition. Value enum: "pending", "succeeded", "failed",
     * "canceled".
     */
    "status": "pending" | "succeeded" | "failed" | "canceled" | (string & {});
    /**
     * Actions that can succeed now. Empty unless the parent Return is open. cancel is listed only
     * before the inventory effect starts. [] enum: "cancel", "retry". [] (Value): string. Value
     * enum: "cancel", "retry".
     */
    "supported_actions": Array<"cancel" | "retry" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64. minimum: 0.
     */
    "version": number;
};
/** An assessment of the condition of returned items. */
export type WebhookSnapshotReturnInspection = {
    /**
     * Why this observation replaces an earlier one. Send with `supersedes_return_receipt_id` or
     * `supersedes_return_inspection_id`. Value enum: "entry_error", "duplicate_observation",
     * "source_correction", "reconciliation_correction", "other".
     */
    "correction_reason"?: "entry_error"
        | "duplicate_observation"
        | "source_correction"
        | "reconciliation_correction"
        | "other"
        | (string & {});
    /** Detail about `correction_reason`. */
    "correction_reason_message"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_actor_id"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Dispositions Flint created when it recorded this observation. Empty unless the policy's
     * `receipt_disposition_mode` is `automatic`. [] (Value): {@link
     * WebhookSnapshotReturnDisposition}. A decision about how returned merchandise will be
     * handled.
     */
    "generated_dispositions": Array<WebhookSnapshotReturnDisposition>;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key"?: string | null;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "inspected_at": string;
    /**
     * Location where the returned merchandise was inspected. Must match the receipt
     * receiving_location_id. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "inspection_location_id": string;
    /**
     * The lines recorded. [] (Value): {@link ReturnInspectionLineItem}. The inspection result for
     * a returned item.
     */
    "line_items": Array<ReturnInspectionLineItem>;
    /** ID of the Return the goods belong to. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". */
    "return_id": string;
    /**
     * Unique identifier for this return inspection, prefixed `retins_`. Example:
     * "retins_01KEZF7C00WPB0BR4WTT7CMSB8".
     */
    "return_inspection_id": string;
    /** ID of the receipt being inspected. Example: "retrc_01KEZF7C0052GWDW41D9AJAVJZ". */
    "return_receipt_id": string;
    /**
     * System that recorded the observation. `null` when no source system was recorded. anyOf[1]
     * (Value): {@link ReturnSourceSystem}. The system a return event came from, such as a point of
     * sale or warehouse system, with its own identifier. anyOf[2] (Value): null.
     */
    "source_system": ((ReturnSourceSystem) | (null));
    /**
     * Whether this is the current observation of these units or a correction replaced it. Value
     * enum: "current", "superseded".
     */
    "status": "current" | "superseded" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "superseded_at"?: string;
    /**
     * ID of the inspection that corrected this one. Absent while it is current. Example:
     * "retins_01KEZF7C00WPB0BR4WTT7CMSB8".
     */
    "superseded_by_return_inspection_id"?: string;
    /** ID of the inspection this one corrects. Example: "retins_01KEZF7C00WPB0BR4WTT7CMSB8". */
    "supersedes_return_inspection_id"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64. minimum: 1.
     */
    "version": number;
};
/** An item included in a return request. */
export type WebhookSnapshotReturnLineItem = {
    /**
     * Inspected units that were accepted. Whole-number quantity; fractional quantities are not
     * supported. Format: int64.
     */
    "accepted_quantity": number;
    /**
     * Resolution types that can settle this line's approved quantity. [] enum: "refund",
     * "exchange", "replacement", "no_monetary_action", "store_credit". [] (Value): string. Value
     * enum: "refund", "exchange", "replacement", "no_monetary_action", "store_credit".
     */
    "allowed_resolution_types": Array<"refund" | "exchange" | "replacement" | "no_monetary_action" | "store_credit" | (string & {})>;
    /**
     * Units the decision approved. Whole-number quantity; fractional quantities are not supported.
     * Format: int64.
     */
    "approved_quantity": number;
    /**
     * The refund, store_credit, or no_monetary_action resolution Flint creates and confirms
     * automatically. Absent when the merchant resolves manually. Example: "refund". Value enum:
     * "refund", "store_credit", "no_monetary_action".
     */
    "automatic_resolution_type"?: "refund" | "store_credit" | "no_monetary_action" | (string & {});
    /**
     * Approved quantity that can still be assigned to a new resolution. Every non-canceled
     * resolution reserves its line quantity, including proposed, pending, action-required, failed,
     * and completed resolutions. Whole-number quantity; fractional quantities are not supported.
     * Format: int64.
     */
    "available_resolution_quantity": number;
    /**
     * Components of the bundle the line was sold from. [] (Value): {@link BundleComponent}. An
     * item included in a bundle.
     */
    "bundle_components": Array<BundleComponent>;
    /** ID of the bundle the line was sold from. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN". */
    "bundle_id"?: string;
    /** Note the buyer gave about this line. Some return reasons require one. */
    "buyer_note"?: string;
    /**
     * Approved units canceled later. Whole-number quantity; fractional quantities are not
     * supported. Format: int64.
     */
    "canceled_quantity": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Who recorded the decision on this line. Who performed a return action: a buyer, merchant,
     * integration, or the system, with an optional ID.
     */
    "decided_by"?: ReturnActor;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "decision_at"?: string;
    /**
     * Why the line's declined quantity was declined. Value enum: "not_eligible",
     * "quantity_unavailable", "evidence_missing", "suspected_abuse", "merchant_discretion",
     * "other".
     */
    "decline_reason"?: "not_eligible"
        | "quantity_unavailable"
        | "evidence_missing"
        | "suspected_abuse"
        | "merchant_discretion"
        | "other"
        | (string & {});
    /** Detail sent with the decline. */
    "decline_reason_message"?: string;
    /**
     * Units the decision declined. Whole-number quantity; fractional quantities are not supported.
     * Format: int64.
     */
    "declined_quantity": number;
    /** Description of the item as sold. */
    "description"?: string;
    /**
     * Units with a successful disposition. Whole-number quantity; fractional quantities are not
     * supported. Format: int64.
     */
    "dispositioned_quantity": number;
    /**
     * How the pinned return policy judged this line when the Return was created, with the policy
     * revision it used. Whether a return line is eligible under policy, with the eligible
     * quantity, allowed resolution types, and any policy adjustments.
     */
    "eligibility": ReturnLineItemEligibility;
    /**
     * Present only when `expand` includes `line_items.fulfillment`; `null` when expanded and there
     * is no related fulfillment. anyOf[1] (Value): {@link WebhookSnapshotFulfillment}. Work
     * required to deliver an order's items. anyOf[2] (Value): null.
     */
    "fulfillment"?: ((WebhookSnapshotFulfillment) | (null));
    /**
     * ID of the fulfillment the units were delivered in. Example:
     * "ful_01KEZF7C00F24WVSTTWR1FQX5T".
     */
    "fulfillment_id": string;
    /**
     * Units the buyer handed off for the trip back. Whole-number quantity; fractional quantities
     * are not supported. Format: int64.
     */
    "handed_off_quantity": number;
    /** Image of the item as sold. An image with its URL, size, and alt text. */
    "image"?: Image;
    /**
     * Units that have been inspected. Whole-number quantity; fractional quantities are not
     * supported. Format: int64.
     */
    "inspected_quantity": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "inspection_waived_at"?: string;
    /**
     * Who waived inspection for this line. Who performed a return action: a buyer, merchant,
     * integration, or the system, with an optional ID.
     */
    "inspection_waived_by"?: ReturnActor;
    /**
     * Why inspection was waived for this line. Value enum: "policy_override",
     * "trusted_in_store_handoff", "merchant_review", "other".
     */
    "inspection_waiver_reason"?: "policy_override" | "trusted_in_store_handoff" | "merchant_review" | "other" | (string & {});
    /** Detail sent when inspection was waived. */
    "inspection_waiver_reason_message"?: string;
    /** Whether returned units of this line must be inspected. */
    "is_inspection_required"?: boolean;
    /**
     * Whether the decision overrode the pinned return policy's proposal. `override_reason` says
     * why.
     */
    "is_policy_overridden": boolean;
    /**
     * Where this line's merchandise stands, from handoff through disposition. Value enum:
     * "not_required", "awaiting_handoff", "in_transit", "partially_received",
     * "inspection_required", "partially_inspected", "inspection_review_required",
     * "disposition_required", "resolved".
     */
    "merchandise_status": "not_required"
        | "awaiting_handoff"
        | "in_transit"
        | "partially_received"
        | "inspection_required"
        | "partially_inspected"
        | "inspection_review_required"
        | "disposition_required"
        | "resolved"
        | (string & {});
    /**
     * Modifiers selected on the order line, with their prices. [] (Value): {@link
     * OrderLineItemModifier}. A modifier selected on an order line item.
     */
    "modifiers": Array<OrderLineItemModifier>;
    /** Name of the item as sold. */
    "name": string;
    /** Order that owns order_line_item_id. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /** ID of the order line item the units come from. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
    "order_line_item_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "overridden_at"?: string;
    /**
     * Who recorded the override. Who performed a return action: a buyer, merchant, integration, or
     * the system, with an optional ID.
     */
    "overridden_by"?: ReturnActor;
    /**
     * Why the decision overrode the pinned return policy's proposal. Value enum:
     * "customer_service_exception", "policy_correction", "risk_review", "merchant_discretion",
     * "other".
     */
    "override_reason"?: "customer_service_exception"
        | "policy_correction"
        | "risk_review"
        | "merchant_discretion"
        | "other"
        | (string & {});
    /** Detail sent with the override. */
    "override_reason_message"?: string;
    /**
     * ID of the catalog product the item was sold from. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id"?: string;
    /**
     * Units that arrived. Whole-number quantity; fractional quantities are not supported. Format:
     * int64.
     */
    "received_quantity": number;
    /**
     * ID of the Location the buyer sends the merchandise to. Absent when none has to come back.
     * Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "receiving_location_id"?: string;
    /**
     * Inspected units that were rejected. Whole-number quantity; fractional quantities are not
     * supported. Format: int64.
     */
    "rejected_quantity": number;
    /**
     * Committed resolution execution gate, filled for every approved line: after_inspection when
     * merchandise and inspection are required, after_receipt when merchandise is required without
     * inspection, or after_approval when merchandise is not required, unless the policy or
     * decision sets a timing explicitly. Applies to every resolution type, including exchanges and
     * replacements. manual is held until a merchant calls POST
     * /v1/return-resolutions/{id}/release. Value enum: "after_approval", "after_handoff",
     * "after_receipt", "after_inspection", "manual".
     */
    "release_timing"?: "after_approval" | "after_handoff" | "after_receipt" | "after_inspection" | "manual" | (string & {});
    /**
     * Units the request asked to return. Whole-number quantity; fractional quantities are not
     * supported. Format: int64.
     */
    "requested_quantity": number;
    /**
     * Outcome requested for this line when it was created. Absent when none was requested. Value
     * enum: "refund", "exchange", "replacement", "no_monetary_action", "store_credit".
     */
    "requested_resolution_type"?: "refund" | "exchange" | "replacement" | "no_monetary_action" | "store_credit" | (string & {});
    /**
     * ID of the variant requested for this exchange. The merchant chooses the replacement and
     * confirms its price during resolution.
     */
    "requested_variant"?: string;
    /**
     * Catalog name of the variant requested for this exchange, when available on a return detail
     * read.
     */
    "requested_variant_name"?: string;
    /**
     * Whether the value for this line's approved quantity has been delivered. Value enum:
     * "not_selected", "pending", "requires_action", "completed", "failed".
     */
    "resolution_status": "not_selected" | "pending" | "requires_action" | "completed" | "failed" | (string & {});
    /**
     * Units whose resolution has finished. Whole-number quantity; fractional quantities are not
     * supported. Format: int64.
     */
    "resolved_quantity": number;
    /** ID of the Return this line belongs to. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". */
    "return_id": string;
    /**
     * Unique identifier for this return line item, prefixed `retli_`. Example:
     * "retli_01KEZF7C00R813VR7ECXS062QG".
     */
    "return_line_item_id": string;
    /**
     * Present only when `expand` includes `line_items.return_reason`; `null` when expanded and
     * there is no related return reason. anyOf[1] (Value): {@link ReturnReason}. A reason
     * customers can select when requesting a return. anyOf[2] (Value): null.
     */
    "return_reason"?: ((ReturnReason) | (null));
    /**
     * Handle of the chosen reason, captured when the line is created or its reason changes. Later
     * renames, deactivation or archiving don't change it.
     */
    "return_reason_handle": string;
    /** ID of the reason chosen for this line. Example: "rrsn_01KEZF7C00SEE2T4EYP1NXAH3E". */
    "return_reason_id": string;
    /**
     * Name of the chosen reason, captured when the line is created or its reason changes. Later
     * renames, deactivation or archiving don't change it.
     */
    "return_reason_name": string;
    /**
     * How much of the approved quantity the buyer must physically send back; fractional quantities
     * are not supported. Set 0 for a returnless refund, where the buyer keeps the merchandise and
     * the Return still settles the money. Format: int64.
     */
    "return_required_quantity": number;
    /**
     * IDs of the resolutions that include this line, oldest first, including failed and canceled
     * resolutions. [] (Value): string. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "return_resolution_ids": Array<string>;
    /**
     * Value of the line's units, fixed when the line was created: what the buyer paid for them,
     * less what was already refunded or returned. The value of a return line: unit price,
     * subtotal, discount, tax, and total.
     */
    "return_value": ReturnLineItemValue;
    /**
     * Inspected units still waiting for an acceptance decision. Whole-number quantity; fractional
     * quantities are not supported. Format: int64.
     */
    "review_required_quantity": number;
    /**
     * Variant options selected for the item, such as size and color. [] (Value): {@link
     * SelectedProductOption}. An option and value chosen for a product variant, such as size
     * Large.
     */
    "selected_options": Array<SelectedProductOption>;
    /** SKU of the item as sold. */
    "sku"?: string;
    /**
     * Where this line stands. Same values and meanings as the Return's `status`, applied to the
     * line. Value enum: "requested", "open", "completed", "declined", "canceled".
     */
    "status": "requested" | "open" | "completed" | "declined" | "canceled" | (string & {});
    /**
     * Actions that can succeed now. Actions the API key or token doesn't have the scope for are
     * left out. For an open line with uncanceled approved quantity, `cancel` is listed while
     * approved quantity remains after accounting for handoff, receipt, inspection, disposition,
     * non-canceled resolutions, and non-voided return shipment allocations. `waive_inspection` is
     * listed while inspection is required and no unit has been inspected. [] enum: "cancel",
     * "waive_inspection". [] (Value): string. Value enum: "cancel", "waive_inspection".
     */
    "supported_actions": Array<"cancel" | "waive_inspection" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * ID of the catalog variant the item was sold from. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id"?: string;
};
/** A record of returned items arriving at a location. */
export type WebhookSnapshotReturnReceipt = {
    /**
     * Why this observation replaces an earlier one. Send with `supersedes_return_receipt_id` or
     * `supersedes_return_inspection_id`. Value enum: "entry_error", "duplicate_observation",
     * "source_correction", "reconciliation_correction", "other".
     */
    "correction_reason"?: "entry_error"
        | "duplicate_observation"
        | "source_correction"
        | "reconciliation_correction"
        | "other"
        | (string & {});
    /** Detail about `correction_reason`. */
    "correction_reason_message"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_actor_id"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Dispositions Flint created when it recorded this observation. Empty unless the policy's
     * `receipt_disposition_mode` is `automatic`. [] (Value): {@link
     * WebhookSnapshotReturnDisposition}. A decision about how returned merchandise will be
     * handled.
     */
    "generated_dispositions": Array<WebhookSnapshotReturnDisposition>;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key"?: string | null;
    /**
     * The lines recorded. [] (Value): {@link ReturnReceiptLineItem}. A returned item recorded as
     * received.
     */
    "line_items": Array<ReturnReceiptLineItem>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "received_at": string;
    /** ID of the Location that received the goods. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". */
    "receiving_location_id": string;
    /** ID of the Return the goods belong to. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". */
    "return_id": string;
    /**
     * Unique identifier for this return receipt, prefixed `retrc_`. Example:
     * "retrc_01KEZF7C0052GWDW41D9AJAVJZ".
     */
    "return_receipt_id": string;
    /**
     * ID of the return shipment the goods arrived in. Absent when the receipt isn't tied to a
     * shipment. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68".
     */
    "shipment_id"?: string;
    /**
     * System that recorded the observation. `null` when no source system was recorded. anyOf[1]
     * (Value): {@link ReturnSourceSystem}. The system a return event came from, such as a point of
     * sale or warehouse system, with its own identifier. anyOf[2] (Value): null.
     */
    "source_system": ((ReturnSourceSystem) | (null));
    /**
     * Whether this is the current observation of these units or a correction replaced it. Value
     * enum: "current", "superseded".
     */
    "status": "current" | "superseded" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "superseded_at"?: string;
    /**
     * ID of the receipt that corrected this one. Absent while it is current. Example:
     * "retrc_01KEZF7C0052GWDW41D9AJAVJZ".
     */
    "superseded_by_return_receipt_id"?: string;
    /** ID of the receipt this one corrects. Example: "retrc_01KEZF7C0052GWDW41D9AJAVJZ". */
    "supersedes_return_receipt_id"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64. minimum: 1.
     */
    "version": number;
};
/** The refund, exchange, or other outcome of a return. */
export type WebhookSnapshotReturnResolution = {
    /**
     * Why a requires_action resolution is waiting. buyer_payment means the buyer must pay the
     * exchange balance; manual_release means the merchant must release the resolution. Value enum:
     * "buyer_payment", "manual_release".
     */
    "action_reason"?: "buyer_payment" | "manual_release" | (string & {});
    /**
     * Who has to act while the resolution's status is `requires_action`. Value enum: "buyer",
     * "merchant".
     */
    "action_required_by"?: "buyer" | "merchant" | (string & {});
    /**
     * Fees and credits applied to the resolution's amounts. [] (Value): {@link
     * ReturnResolutionAdjustment}. A fee or credit applied to a return resolution, such as a
     * restocking fee, with the assessed and applied amounts and any waiver.
     */
    "adjustments": Array<ReturnResolutionAdjustment>;
    /**
     * Amount the buyer owes when deduction_money and replacement_total_money exceed
     * returned_total_money plus credit_adjustment_money. Zero when the buyer is owed a refund and
     * for no_monetary_action. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "buyer_payment_amount_money": MoneyValue;
    /**
     * Value returned to the buyer: returned_total_money plus credit_adjustment_money, minus
     * deduction_money and replacement_total_money, when that balance is zero or more. For
     * store_credit, the value issued on new gift cards. Zero for no_monetary_action. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "buyer_refund_amount_money": MoneyValue;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "canceled_at"?: string;
    /**
     * Who canceled the resolution. Merchant reads only. Who performed a return action: a buyer,
     * merchant, integration, or the system, with an optional ID.
     */
    "canceled_by"?: ReturnActor;
    /**
     * Why the resolution was canceled. Value enum: "buyer_request", "merchant_request",
     * "duplicate", "expired", "created_in_error", "other".
     */
    "cancellation_reason"?: "buyer_request"
        | "merchant_request"
        | "duplicate"
        | "expired"
        | "created_in_error"
        | "other"
        | (string & {});
    /** Detail sent with the cancellation. Merchant reads only. */
    "cancellation_reason_message"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "confirmed_at"?: string;
    /**
     * Who confirmed the resolution. Who performed a return action: a buyer, merchant, integration,
     * or the system, with an optional ID.
     */
    "confirmed_by"?: ReturnActor;
    /**
     * ID of the settled resolution this correction adjusts. Present only when `resolution_type` is
     * `correction`. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "corrects_return_resolution_id"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Who created the resolution. Who performed a return action: a buyer, merchant, integration,
     * or the system, with an optional ID.
     */
    "created_by": ReturnActor;
    /**
     * Credits added by the resolution's adjustments. Monetary amount represented as integer minor
     * units plus an ISO 4217 currency code.
     */
    "credit_adjustment_money": MoneyValue;
    /**
     * Deductions taken by the resolution's adjustments, such as a restocking fee. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "deduction_money": MoneyValue;
    /**
     * What a confirmed resolution is still waiting for. Empty when nothing is. [] (Value): {@link
     * ReturnResolutionExecutionBlocker}. Work that must complete before a Return resolution can
     * finish.
     */
    "execution_blockers": Array<ReturnResolutionExecutionBlocker>;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Reason code for a failed Return resolution, when available.
     * refund_payment_balance_unavailable means the original payments cannot fund the resolution;
     * check for disputes and previous refunds before adjusting the resolution.
     * refund_payment_disputed means a dispute blocked the refund. Retry after the dispute closes
     * in your favor. refund_line_value_unavailable means another refund already returned part of
     * an order line, so retrying cannot succeed; cancel the resolution and resolve the line for
     * fewer units or without a refund. replacement_fulfillment_canceled means the replacement
     * Order's fulfillment was canceled, so it won't be sent. gift_card_refund_destination_required
     * means the original gift card cannot accept the refund; retry with
     * gift_card_refund_destination set to new_gift_card. store_credit_unavailable means the
     * original payment cannot fund store credit; cancel the resolution and create a refund
     * resolution. Value enum: "refund_payment_balance_unavailable", "refund_payment_disputed",
     * "gift_card_refund_destination_required", "store_credit_unavailable",
     * "refund_creation_failed", "refund_failed", "refund_line_value_unavailable",
     * "payment_intent_creation_failed", "payment_failed", "replacement_order_creation_failed",
     * "replacement_fulfillment_canceled", "resolution_effect_failed".
     */
    "failure_code"?: "refund_payment_balance_unavailable"
        | "refund_payment_disputed"
        | "gift_card_refund_destination_required"
        | "store_credit_unavailable"
        | "refund_creation_failed"
        | "refund_failed"
        | "refund_line_value_unavailable"
        | "payment_intent_creation_failed"
        | "payment_failed"
        | "replacement_order_creation_failed"
        | "replacement_fulfillment_canceled"
        | "resolution_effect_failed"
        | (string & {});
    /** Explanation of a failed Return resolution, when available. */
    "failure_message"?: string;
    /** When the resolution completed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "fulfilled_at"?: string;
    /**
     * Where the gift-card-paid portion is refunded. original credits the original gift card;
     * new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a
     * correction of store_credit. Omit for store_credit, replacement, and no_monetary_action;
     * sending it returns INVALID_REQUEST with a NOT_ALLOWED detail at gift_card_refund_destination
     * and conflicting_fields naming resolution_type. Store credit and its corrections always issue
     * new gift cards. PATCH can change it only while proposed. Retry persists the chosen
     * destination before starting the new attempt. Default: "original". Value enum: "original",
     * "new_gift_card".
     */
    "gift_card_refund_destination"?: "original" | "new_gift_card" | (string & {});
    /**
     * Return lines and quantities the resolution covers. Absent on a correction. [] (Value):
     * {@link ReturnResolutionLineItem}. A return line included in a resolution, with its quantity
     * and returned total.
     */
    "line_items": Array<ReturnResolutionLineItem>;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata": MetadataMap;
    /**
     * IDs of the payment intents that collect the buyer's balance for this resolution, in the
     * order Flint linked them. Empty until a payment exists. [] (Value): string. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_ids": Array<string>;
    /**
     * Present only when `expand` includes `payment_intents`. Summaries of the payment intents in
     * `payment_intent_ids`, in the same order. [] (Value): {@link ExpandedPaymentIntentSummary}. A
     * payment intent's summary fields, including amount, status, and capture method, returned when
     * the payment intent is expanded.
     */
    "payment_intents"?: Array<ExpandedPaymentIntentSummary>;
    /**
     * How replacement lines are priced. Present on exchanges and replacements. Value enum:
     * "original_price", "current_price", "merchant_agreed_price".
     */
    "pricing_basis"?: "original_price" | "current_price" | "merchant_agreed_price" | (string & {});
    /**
     * IDs of the Refunds that pay the buyer for this resolution, in the order Flint linked them.
     * Empty until a Refund exists. [] (Value): string. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_ids": Array<string>;
    /**
     * Present only when `expand` includes `refunds`. The refunds in `refund_ids`, in the same
     * order. [] (Value): {@link WebhookSnapshotRefund}. Money returned against a collected
     * payment.
     */
    "refunds"?: Array<WebhookSnapshotRefund>;
    /**
     * Merchandise the buyer receives instead, for an exchange or replacement. [] (Value): {@link
     * ReturnReplacementLineItem}. A replacement item added to a return resolution, with its
     * quantity and price totals.
     */
    "replacement_line_items": Array<ReturnReplacementLineItem>;
    /**
     * Present only when `expand` includes `replacement_order`; `null` when expanded and there is
     * no related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
     * including status, payment and refund status, and pricing and settlement amounts, returned
     * when the order is expanded. anyOf[2] (Value): null.
     */
    "replacement_order"?: ((ExpandedOrderSummary) | (null));
    /**
     * ID of the replacement Order Flint created for an exchange or replacement. Absent until it
     * exists. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "replacement_order_id"?: string;
    /**
     * Total of the replacement items the buyer receives. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "replacement_total_money": MoneyValue;
    /**
     * What the buyer gets for the approved quantity. Value enum: "refund", "exchange",
     * "replacement", "store_credit", "no_monetary_action", "correction".
     */
    "resolution_type": "refund"
        | "exchange"
        | "replacement"
        | "store_credit"
        | "no_monetary_action"
        | "correction"
        | (string & {});
    /** ID of the Return the resolution belongs to. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". */
    "return_id": string;
    /**
     * Policy that owns return_policy_revision_id. `null` when return_policy_revision_id is null.
     * Example: "rpol_01KEZF7C00H8C042BEK6HBRANX".
     */
    "return_policy_id": string | null;
    /**
     * ID of the return policy revision that judged the lines. Set only when Flint created the
     * resolution itself and no merchant decision overrode the policy. Absent otherwise, including
     * on resolutions you create and on corrections. Example: "rpolv_01KEZF7C007AWH6P4QC14Q25TC".
     */
    "return_policy_revision_id"?: string;
    /**
     * Unique identifier for this return resolution, prefixed `retres_`. Example:
     * "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "return_resolution_id": string;
    /**
     * Value of the returned units this resolution covers. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "returned_total_money": MoneyValue;
    /**
     * completed means the buyer has the value: every linked Refund succeeded, any balance was
     * collected, and any replacement Order's fulfillment_status is fulfilled or not_applicable.
     * Value enum: "proposed", "pending", "requires_action", "completed", "failed", "canceled".
     */
    "status": "proposed" | "pending" | "requires_action" | "completed" | "failed" | "canceled" | (string & {});
    /**
     * Actions that can succeed now. checkout_session is listed while a replacement Order needs a
     * buyer payment, including when the parent Return is not open. Other actions require an open
     * Return. A failed resolution lists retry while it has a failed effect and its failure code
     * permits retry. It lists cancel when it never created a Refund, PaymentIntent, or Order. []
     * enum: "cancel", "checkout_session", "confirm", "release", "retry". [] (Value): string. Value
     * enum: "cancel", "checkout_session", "confirm", "release", "retry".
     */
    "supported_actions": Array<"cancel" | "checkout_session" | "confirm" | "release" | "retry" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64. minimum: 0.
     */
    "version": number;
};
/** A customer's recurring purchase. */
export type WebhookSnapshotSubscription = {
    /**
     * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
     * schedules. Format: int32. minimum: 1. maximum: 31.
     */
    "billing_anchor_day"?: number;
    /**
     * Why billing is delayed, with the first detection time. Flint retries automatically without
     * starting payment recovery. Cleared when billing succeeds, the schedule is replaced, the
     * subscription is paused or canceled, or a card decline starts payment recovery.
     * Customer-session responses use a separate billing_hold shape with a buyer-safe reason. Why
     * subscription billing is delayed, with the time Flint first detected it. A billing hold does
     * not mean the card was declined.
     */
    "billing_hold"?: SubscriptionBillingHold;
    /**
     * How often the subscription bills now. Read with billing_interval_count: monthly with a count
     * of 3 bills quarterly. A change applies from the next renewal that has not been paid;
     * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
     */
    "billing_interval": "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /**
     * Number of billing_interval units between charges. Changes with billing_interval. Format:
     * int32.
     */
    "billing_interval_count": number;
    /**
     * Billing interval and count pairs the subscription can switch to. For a subscription on a
     * plan, they follow the plan's current billing_interval_options. A subscription that came from
     * an offer keeps the pairs the offer had at signup. Prices of lines that ship are per
     * delivery. Each option charges for all deliveries in its period. Changing the interval does
     * not change the per-delivery price. maxItems: 12. uniqueItems: true. [] (Value): {@link
     * SubscriptionIntervalOption}. A billing interval, such as every 2 months, that a plan, offer,
     * or subscription lets buyers choose. Prices of lines that ship are per delivery, and each
     * option charges for all deliveries in its period. Without a delivery cadence there is one
     * delivery per period, so every option bills the same line prices once per period. With a
     * delivery cadence, a longer period bills more deliveries of the lines that ship; other lines
     * bill once per period. For a different price per interval with no delivery cadence, create
     * separate plans.
     */
    "billing_interval_options"?: Array<SubscriptionIntervalOption>;
    /**
     * Who supplies billing dates: flint advances the schedule after each paid renewal; external
     * uses dates you supply. Change it with billing_schedule on PATCH
     * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
     */
    "billing_schedule_owner": "flint" | "external" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "billing_schedule_waiting_started_at"?: string;
    /**
     * True when the subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     */
    "cancel_at_period_end": boolean;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "canceled_at"?: string;
    /**
     * Who asked to cancel, when, and why. Present once a cancellation is requested, whether it
     * takes effect at the end of the billing period or right away. Omitted when no one asked, and
     * removed when a scheduled cancellation is undone. See cancellation_reason for voluntary and
     * payment-related cancellations. The cancellation request behind a scheduled or completed
     * cancellation.
     */
    "cancellation_details"?: SubscriptionCancellationDetails;
    /**
     * Why the subscription is canceled or scheduled to cancel. Uses signup_order_refunded when an
     * automatic inventory refund fully refunds the signup order, end_after_reached when the
     * automatic ending agreement is reached, cancellation_details.requested_by when recorded,
     * payment_failed for other canceled subscriptions without a requester, and other for a
     * scheduled cancellation without a requester. Omitted otherwise. Value enum: "buyer",
     * "merchant", "integration", "payment_failed", "other", "end_after_reached",
     * "signup_order_refunded".
     */
    "cancellation_reason"?: "buyer"
        | "merchant"
        | "integration"
        | "payment_failed"
        | "other"
        | "end_after_reached"
        | "signup_order_refunded"
        | (string & {});
    /**
     * Billing cycles charged so far, including cycles imported with
     * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is this
     * number plus one. Format: uint64. minimum: 0.
     */
    "completed_cycles": number;
    /**
     * When the recorded contract term ends. Does not move when the subscription pauses or changes
     * plan. Flint does not stop the buyer from canceling earlier. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "contract_end_at"?: string;
    /**
     * When the recorded contract term started. Does not move when the subscription pauses or
     * changes plan. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "contract_start_at"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "current_period_end_at"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "current_period_start_at"?: string;
    /**
     * Present only when `expand` includes `customer`; `null` when expanded and there is no related
     * customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary fields,
     * returned in place of a customer ID when the customer is expanded. anyOf[2] (Value): null.
     */
    "customer"?: ((ExpandedCustomerSummary) | (null));
    /** The customer this subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id": string;
    /**
     * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
     * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
     * maximum: 24.
     */
    "deliveries_per_period": number;
    /**
     * Saved delivery preference with the current delivery method display. Write responses use the
     * same display as GET: fixed shipping reflects the current method configuration, and quoted
     * shipping shows the last paid shipping amount when available. A subscription's saved delivery
     * preference: method, destination, recipient, shipping cost, and who last changed it.
     */
    "delivery"?: SubscriptionDelivery;
    /**
     * Current delivery issue that blocks collection. Mutually exclusive with
     * upcoming_delivery_hold. A hold on a subscription's deliveries because its delivery method or
     * destination no longer works, and who can fix it.
     */
    "delivery_hold"?: SubscriptionDeliveryHold;
    /**
     * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one
     * delivery is made per billing period. Value enum: "daily", "weekly", "monthly", "yearly",
     * null.
     */
    "delivery_interval": "daily" | "weekly" | "monthly" | "yearly" | null | (string & {}) | null;
    /**
     * Number of delivery intervals between deliveries. Null when no separate delivery cadence is
     * set. Format: int32. minimum: 1.
     */
    "delivery_interval_count": number | null;
    /**
     * The fee in the recorded contract terms. Present whenever those terms include a fee. It
     * applies only to a cancellation before contract_end_at. Flint never charges it. Later plan
     * changes do not change this fee. Monetary amount represented as integer minor units plus an
     * ISO 4217 currency code.
     */
    "early_termination_fee_money"?: MoneyValue;
    /**
     * Recorded automatic end condition. Null when no automatic end is set. Cycles count charged
     * billing periods, including imported completed_cycles. Pauses and skips do not use cycles.
     * Already-paid prepaid deliveries continue on their shifted dates, even beyond the end date,
     * and cancellation waits for the last remaining delivery. Skipping defers a delivery without
     * consuming its entitlement. Ending never refunds. anyOf[1] (Value): {@link
     * SubscriptionEndAfter}. The subscription's automatic end condition, measured by charged
     * billing cycles or a saved local calendar date. anyOf[2] (Value): null.
     */
    "end_after": ((SubscriptionEndAfter) | (null) | (unknown));
    /**
     * Projected end under the current schedule and committed plan changes, including an earlier
     * scheduled cancellation. A date limit preserves already-paid entitlement without requiring a
     * future charge schedule. A reached cycle limit uses the last paid period end, or
     * current_period_end_at when no paid history exists; that fallback includes any skip or pause
     * extension. A cycle limit with cycles left needs a future charge schedule unless a known
     * scheduled cancellation determines the end. Paid deliveries extend the end to the last paid
     * delivery when it is later. An indefinite pause with paid deliveries owed makes the end
     * unknown. Null when the end cannot be determined or the subscription is canceled. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "expires_at": string | null;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Who receives the gift, when this is a gift subscription. customer_id stays the purchaser.
     * Flint clears it when the subscription ends and when the purchaser's data is erased. Null
     * when the subscription isn't a gift. anyOf[1] (Value): {@link SubscriptionGiftRecipient}. Who
     * receives a gift subscription. The customer stays the purchaser, who pays, gets receipts and
     * reminders, and manages the subscription. delivery.recipient stays the ship-to address.
     * anyOf[2] (Value): null.
     */
    "gift_recipient": ((SubscriptionGiftRecipient) | (null));
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     */
    "idempotency_key"?: string | null;
    /**
     * Renewal or prepaid delivery waiting for stock. Buyers receive only started_at. A
     * subscription renewal or prepaid delivery waiting for stock.
     */
    "inventory_wait"?: SubscriptionInventoryWait;
    /**
     * True while an active or trialing subscription on an external billing schedule has no next
     * billing date.
     */
    "is_awaiting_billing_schedule"?: boolean;
    /**
     * Latest renewal payment failure, present only while status is past_due and the latest payment
     * failed. Buyer responses omit merchant remediation and sensitive decline signals. A summary
     * of why a payment attempt failed, with a normalized error code, a message, the failure time,
     * and remediation.
     */
    "last_payment_error"?: PaymentErrorSummary;
    /**
     * What each renewal bills. Plan edits do not change it. Adding, changing or swapping a line
     * takes that variant's current catalog price, which then stays until the line changes again.
     * [] (Value): {@link SubscriptionLineItem}. An item included in a customer's recurring
     * purchase.
     */
    "line_items": Array<SubscriptionLineItem>;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /**
     * The billing date whose payment failed, as an RFC3339 timestamp. Present only while status is
     * past_due. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "missed_billing_at"?: string;
    /**
     * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only
     * while a trialing or active subscription has a billing date and isn't set to cancel at the
     * end of its period. Absent when no renewal is scheduled: a subscription in its final billing
     * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due
     * one reports the failed billing date in missed_billing_at and retries at next_retry_at, an
     * incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to
     * cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "next_billing_at"?: string;
    /**
     * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
     * subscription has an indefinite pause, no delivery is scheduled, or the subscription is
     * canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "next_delivery_at": string | null;
    /**
     * Recorded automatic payment retry time. Null when no retry time is available. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "next_retry_at": string | null;
    /**
     * ID of the latest paid subscription order whose shipment has not been dispatched, including a
     * signup order created by subscription billing. The order keeps its committed delivery
     * destination after preference changes and cancellation. Absent when no such order exists.
     * Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "open_renewal_order_id"?: string;
    /**
     * Unpaid balance of the failed renewal order, including tax, shipping and discounts, after
     * payments and credits. Present only while status is past_due and a positive balance remains.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "outstanding_money"?: MoneyValue;
    /**
     * Why the subscription is paused: merchant for a pause made with your API key or dashboard,
     * buyer for the buyer's own pause, delivery_action_required for a pause during or after a
     * delivery hold, and payment_failed when renewal payment retries ran out and your dunning
     * settings pause the subscription. Omitted when the subscription is not paused. Value enum:
     * "buyer", "delivery_action_required", "merchant", "payment_failed".
     */
    "pause_reason"?: "buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "paused_at"?: string;
    /**
     * The delivery hold that expired and paused the subscription. Null when no stored expiry
     * reason exists, including a manual pause during an active hold, or the subscription is no
     * longer paused for delivery action. anyOf[1] (Value): {@link SubscriptionPausedDeliveryHold}.
     * The delivery hold that expired and paused this subscription. A manual pause during an active
     * hold is not an expiry. This field does not imply a refund. anyOf[2] (Value): null.
     */
    "paused_delivery_hold": ((SubscriptionPausedDeliveryHold) | (null));
    /**
     * The payment link that started this subscription, when there was one. Example:
     * "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     */
    "payment_link_id"?: string;
    /**
     * Present only when `expand` includes `payment_method`; `null` when expanded and there is no
     * related payment method. anyOf[1] (Value): {@link ExpandedPaymentMethodSummary}. A payment
     * method's summary fields, including type, status, and card details, returned when the payment
     * method is expanded. anyOf[2] (Value): null.
     */
    "payment_method"?: ((ExpandedPaymentMethodSummary) | (null));
    /**
     * First charge boundary while no card is bound: the later of trial_end_at and next_billing_at
     * during a trial, or the next billing date for an imported period, even when that cycle's
     * charge is zero. Recomputed when the schedule changes. A trial still without a card at its
     * boundary cancels without an order or payment attempt. At that boundary, an imported
     * subscription with a positive charge that still has no card enters its normal dunning
     * schedule without a payment attempt. For an imported subscription, a zero charge completes
     * the renewal without a card and the deadline advances to the following boundary. Null when a
     * card is bound, collection is not scheduled (paused, canceled, or set to cancel at period
     * end), an active or trialing subscription is in its final end_after cycle, or an external
     * schedule has no known boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "payment_method_due_at": string | null;
    /**
     * Saved payment method used for renewal charges. Null when no card is bound. Bind a card to
     * this subscription with PATCH; changing the customer's default alone does not bind it.
     * Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "payment_method_id": string | null;
    /**
     * The active platform fee rule for the subscription. The rule that sets the platform fee for
     * each payment.
     */
    "platform_fee_rule"?: PlatformFeeRule;
    /**
     * Recurring promotions applying to the next charged cycle. Scheduled attachments are listed in
     * scheduled_promotions. Empty when none apply; signup-only and exhausted promotions are
     * excluded. [] (Value): {@link SubscriptionPromotion}. A recurring promotion applied to a
     * subscription, including its recurrence and remaining discounted cycles.
     */
    "promotions": Array<SubscriptionPromotion>;
    /**
     * Whether this subscription was created to prorate its first anchored paid period. Set at
     * creation and never changes; starting on the anchor day still bills a normal full period.
     */
    "prorate_first_period": boolean;
    /**
     * What one billing period's items cost before discounts, shipping, and tax: each line's price
     * with modifiers, times quantity. It changes when items, quantity, or the plan change; editing
     * the plan doesn't change it. For the next charge, use a subscription preview in next_renewal
     * mode. `null` when a cancellation succeeds but Flint couldn't load the billing snapshot
     * afterward, so the cancel response returns it as null. Retrieve the subscription again to get
     * it. anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. anyOf[2] (Value): null.
     */
    "recurring_subtotal_money": ((MoneyValue) | (null));
    /**
     * Charges left for a cycle limit, bounded by an earlier scheduled cancellation. Null when
     * there is no cycle limit or the subscription is canceled. Format: uint64. minimum: 0.
     */
    "remaining_cycles": number | null;
    /**
     * Paid deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation for manual refunds. Format: int32. minimum: 0. maximum:
     * 23.
     */
    "remaining_prepaid_deliveries": number;
    /**
     * When Flint accepted a pending resume request. Set only while paused with a resume Flint has
     * not applied yet. Clears when Flint resumes the subscription or refuses the request. `null`
     * when the subscription isn't paused or no resume request is pending. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "resume_requested_at": string | null;
    /**
     * When the scheduled cancellation takes effect: trial_end_at while trialing,
     * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries extend
     * it to the last paid delivery when it is later. Null when cancel_at_period_end is false or no
     * cancellation time is available. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "scheduled_cancel_at": string | null;
    /**
     * Frozen target terms for the next charged renewal. Null when no plan change is scheduled.
     * Cancel with scheduled_plan_change: null on PATCH; replace through change-plan. anyOf[1]
     * (Value): {@link SubscriptionScheduledPlanChange}. Frozen target terms that apply at the next
     * charged renewal. anyOf[2] (Value): null.
     */
    "scheduled_plan_change": ((SubscriptionScheduledPlanChange) | (null));
    /**
     * Attached promotions whose first_cycle is after the next charged cycle, completed_cycles + 1.
     * Always present; empty when no promotions are scheduled. [] (Value): {@link
     * SubscriptionPromotion}. A recurring promotion applied to a subscription, including its
     * recurrence and remaining discounted cycles.
     */
    "scheduled_promotions": Array<SubscriptionPromotion>;
    /**
     * When a pause with a length (pause_duration_cycles) resumes on its own: that many delivery
     * intervals after paused_at on a prepaid subscription, or billing intervals otherwise. Null
     * when the subscription is not paused or the pause has no length, such as a pause until you
     * resume it or the pause Flint starts when a delivery hold runs out. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "scheduled_resume_at": string | null;
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified. The address where a subscription's service is delivered, with the saved customer
     * address it came from.
     */
    "service_location"?: SubscriptionServiceLocation;
    /**
     * When a scheduled start's first billing period begins. Present only until that first payment
     * succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "starts_at"?: string;
    /**
     * Where the subscription is in its lifecycle. Each value says what it means. Value enum:
     * "trialing", "active", "paused", "past_due", "canceled", "incomplete", "scheduled".
     */
    "status": "trialing"
        | "active"
        | "paused"
        | "past_due"
        | "canceled"
        | "incomplete"
        | "scheduled"
        | (string & {});
    /** Stable identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". */
    "subscription_id": string;
    /**
     * Present only when `expand` includes `subscription_plan`; `null` when expanded and there is
     * no related subscription plan. anyOf[1] (Value): {@link ExpandedSubscriptionPlanSummary}. A
     * subscription plan's summary fields, including name, billing interval, currency, and status,
     * returned when the plan is expanded. anyOf[2] (Value): null.
     */
    "subscription_plan"?: ((ExpandedSubscriptionPlanSummary) | (null));
    /**
     * Subscription plan ID. Omitted when terms_type is subscription_offer. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id"?: string;
    /**
     * Merchant actions allowed by the subscription's state. A route can still refuse a listed
     * action for a transient reason, such as a renewal already in progress, with its own error.
     * Always present with merchant credentials. [] enum: "cancel", "pause", "resume",
     * "skip_cycle", "renew", "change_plan", "change_quantity". [] (Value): string. Value enum:
     * "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     */
    "supported_actions"?: Array<"cancel"
        | "pause"
        | "resume"
        | "skip_cycle"
        | "renew"
        | "change_plan"
        | "change_quantity"
        | (string & {})>;
    /**
     * The tax the subscription's renewal, setup fee and plan change orders use. `null` when they
     * follow `tax.default_enabled` and `tax.default_calculation` from your settings. Returned only
     * to merchant credentials; omitted for buyer credentials. Always present with merchant
     * credentials. anyOf[1] (Value): {@link SubscriptionTax}. The tax the subscription's renewal,
     * setup fee and plan change orders use. Returned only to merchant credentials; omitted for
     * buyer credentials. anyOf[2] (Value): null.
     */
    "tax"?: ((SubscriptionTax) | (null));
    /**
     * Terms come from the subscription plan in subscription_plan_id, or from subscription offers
     * identified on each offer line by subscription_offer_id. Value enum: "subscription_plan",
     * "subscription_offer".
     */
    "terms_type": "subscription_plan" | "subscription_offer" | (string & {});
    /**
     * ID of the test clock the subscription's customer was created on. The subscription bills at
     * the clock's time. Present only when the customer is on a test clock. Included only in
     * merchant responses and omitted from buyer responses. Example:
     * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     */
    "test_clock_id"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "trial_end_at"?: string;
    /**
     * Delivery issue forecast for the next renewal at renewal_at. Mutually exclusive with
     * delivery_hold. A delivery problem detected for an upcoming renewal that will hold the
     * subscription's delivery, and who can fix it.
     */
    "upcoming_delivery_hold"?: SubscriptionUpcomingDeliveryHold;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Goes up with every change to the subscription, including renewals and other changes Flint
     * makes. Send it as `expected_version` to apply an update only if nothing changed. Format:
     * uint64. minimum: 0.
     */
    "version": number;
};
/**
 * Sent on the webhook event stream before the server closes it, with the `reason`. After a
 * backpressure disconnect, resume from `resume_cursor`.
 */
export type WebhookStreamDisconnect = {
    /**
     * Why Flint is closing the stream. Value enum: "ttl", "authorization_changed", "server_error",
     * "backpressure", "sandbox_reset".
     */
    "reason": "ttl" | "authorization_changed" | "server_error" | "backpressure" | "sandbox_reset" | (string & {});
    /**
     * Last event sent before a backpressure disconnect. Reconnect using this value as
     * Last-Event-ID or after.
     */
    "resume_cursor"?: string;
};
/**
 * Sent on the webhook event stream when events could not be replayed from the requested cursor,
 * with a `resume_cursor` to continue from.
 */
export type WebhookStreamGap = {
    /**
     * Why events could not be replayed from the requested position. Value enum:
     * "cursor_unavailable", "payload_expired".
     */
    "reason": "cursor_unavailable" | "payload_expired" | (string & {});
    /**
     * Event ID from which replay was requested. Omitted when the requested position has no event
     * ID.
     */
    "requested_cursor"?: string;
    /**
     * Event ID after which streaming continues following this gap. Omitted when the resume
     * position has no event ID.
     */
    "resume_cursor"?: string;
};
/** Sent when a webhook event stream connects, with the current `cursor`. */
export type WebhookStreamReady = {
    /**
     * Event ID after which this connection begins streaming. Omitted when the starting position
     * has no event ID.
     */
    "cursor"?: string;
};
/**
 * A synthetic event published to the webhook event stream for flint listen. Publication confirms
 * the event was recorded, without confirming receipt by a running listener.
 */
export type WebhookStreamTestEvent = {
    /** This event is available through the webhook event stream. Value enum: "listener_stream". */
    "delivery_method": "listener_stream" | (string & {});
    /** ID of the synthetic webhook event. Example: "whev_01KEZF7C00362MS3HV970TRZGS". */
    "webhook_event_id": string;
};
/**
 * Sent on the webhook event stream in place of an event that was withheld, such as when the caller
 * lacks a required scope, with the `reason`.
 */
export type WebhookStreamWithheld = {
    /**
     * Type of the event whose payload was withheld. Value enum: "api_key.created",
     * "api_key.revoked", "api_key.updated", "balance.updated", "balance_transaction.created",
     * "balance_transaction.updated", "bundle.archived", "bundle.created", "bundle.updated",
     * "category.created", "category.deleted", "category.updated", "checkout_session.closed",
     * "checkout_session.created", "checkout_session.expired", "checkout_session.invalidated",
     * "checkout_session.paid", "checkout_session.partially_paid", "checkout_session.placed",
     * "checkout_session.updated", "credit_note.balance_updated", "credit_note.created",
     * "credit_note.issued", "credit_note.updated", "credit_note.voided",
     * "credit_note_allocation.created", "credit_note_allocation.reversed",
     * "custom_domain.archived", "custom_domain.updated", "customer.created", "customer.deleted",
     * "customer.updated", "customer_deletion_request.completed",
     * "customer_deletion_request.created", "customer_deletion_request.failed",
     * "customer_deletion_request.processing", "customer_deletion_request.rejected",
     * "customer_email_preferences.updated", "delivery_location_set.archived",
     * "delivery_location_set.created", "delivery_location_set.updated",
     * "delivery_method.activated", "delivery_method.archived", "delivery_method.created",
     * "delivery_method.deactivated", "delivery_method.updated", "delivery_profile.archived",
     * "delivery_profile.created", "delivery_profile.updated", "delivery_rate_callback.activated",
     * "delivery_rate_callback.archived", "delivery_rate_callback.created",
     * "delivery_rate_callback.deactivated", "delivery_rate_callback.updated",
     * "delivery_revocation.created", "delivery_selection.committed", "delivery_zone.archived",
     * "delivery_zone.created", "delivery_zone.updated", "dispute.created",
     * "dispute.inquiry_closed", "dispute.lost", "dispute.needs_response", "dispute.prevented",
     * "dispute.updated", "dispute.won", "environment_grant.created", "environment_grant.revoked",
     * "environment_grant.updated", "fraud_warning.created", "fraud_warning.updated",
     * "fulfillment.canceled", "fulfillment.completed", "fulfillment.created",
     * "fulfillment.failed", "fulfillment.updated", "fulfillment_event.created",
     * "gift_card.created", "gift_card.updated", "gift_card_import_allowance.canceled",
     * "gift_card_import_allowance.created", "gift_card_import_allowance.expired",
     * "gift_card_import_allowance.used_up", "gift_card_load.created", "gift_card_load.updated",
     * "gift_card_notification.created", "gift_card_notification.updated",
     * "gift_card_redemption.created", "gift_card_redemption.updated",
     * "gift_card_transaction.created", "import.canceled", "import.completed",
     * "inventory_count.applied", "inventory_count.updated", "inventory_level.shortage_detected",
     * "inventory_level.updated", "inventory_receipt.created",
     * "inventory_reservation.action_required", "inventory_reservation.at_risk",
     * "inventory_reservation.closed", "inventory_reservation.committed",
     * "inventory_reservation.consumed", "inventory_reservation.created",
     * "inventory_reservation.hold_expired", "inventory_reservation.released",
     * "inventory_reservation.updated", "inventory_transfer.closed", "inventory_transfer.departed",
     * "inventory_transfer.lost", "inventory_transfer.received", "inventory_transfer.returned",
     * "inventory_transfer.updated", "invoice.collection_block_resolved",
     * "invoice.collection_blocked", "invoice.created", "invoice.credited", "invoice.issue_failed",
     * "invoice.issued", "invoice.late_fee_assessed", "invoice.late_fee_due",
     * "invoice.late_fee_waived", "invoice.marked_uncollectible", "invoice.overdue",
     * "invoice.paid", "invoice.partially_paid", "invoice.partially_refunded", "invoice.refunded",
     * "invoice.reminder_due", "invoice.reopened", "invoice.sent", "invoice.updated",
     * "invoice.voided", "invoice_delivery_attempt.failed", "invoice_delivery_attempt.sent",
     * "invoice_delivery_attempt.suppressed", "invoice_manual_payment.created",
     * "invoice_manual_payment.reversed", "invoice_payment_attempt.canceled",
     * "invoice_payment_attempt.expired", "invoice_payment_attempt.failed",
     * "invoice_payment_attempt.processing", "invoice_payment_attempt.succeeded",
     * "license_key.created", "license_key.disabled", "license_key.expired", "license_key.updated",
     * "license_key_activation.created", "license_key_activation.released",
     * "license_key_pool.archived", "license_key_pool.created", "license_key_pool.low_stock",
     * "license_key_pool.out_of_stock", "license_key_pool.updated", "loyalty_account.archived",
     * "loyalty_account.created", "loyalty_account.updated", "loyalty_program.archived",
     * "loyalty_program.created", "loyalty_program.updated", "loyalty_reward.archived",
     * "loyalty_reward.created", "loyalty_reward.updated", "loyalty_transaction.created",
     * "merchant.readiness_updated", "merchant.updated", "merchant_billing_balance.updated",
     * "merchant_billing_invoice.issued", "merchant_billing_invoice.updated",
     * "modifier_group.archived", "modifier_group.created", "modifier_group.updated",
     * "modifier_set.archived", "modifier_set.created", "modifier_set.updated", "order.closed",
     * "order.created", "order.inventory_exception_created", "order.inventory_exception_resolved",
     * "order.paid", "order.partially_paid", "order.partially_refunded", "order.placed_on_account",
     * "order.refunded", "order.updated", "order_edit.canceled", "order_edit.completed",
     * "order_edit.created", "order_edit.updated", "package.created", "package.updated",
     * "partner_app.platform_approved", "partner_app.platform_limited",
     * "partner_app.platform_rejected", "partner_app.updated", "partner_app_install.created",
     * "partner_app_install.permissions_updated", "partner_app_install.revoked",
     * "partner_app_install.updated", "payment_intent.authorization_expiring",
     * "payment_intent.canceled", "payment_intent.created", "payment_intent.expired",
     * "payment_intent.fulfillment_hold_updated", "payment_intent.payment_failed",
     * "payment_intent.processing", "payment_intent.requires_action",
     * "payment_intent.requires_capture", "payment_intent.succeeded", "payment_intent.updated",
     * "payment_link.created", "payment_link.updated", "payment_method.activated",
     * "payment_method.archived", "payment_method.failed", "payment_method.updated",
     * "payment_review.closed", "payment_review.opened", "payment_review.reopened",
     * "payment_split.canceled", "payment_split.created", "payment_split.failed",
     * "payment_split.succeeded", "payment_split.updated", "payout.canceled", "payout.created",
     * "payout.failed", "payout.reversed", "payout.succeeded", "payout.updated",
     * "payout_destination.archived", "payout_destination.created", "payout_destination.disabled",
     * "payout_destination.updated", "payout_settings.updated", "platform_fee.canceled",
     * "platform_fee.created", "platform_fee.succeeded", "platform_fee.updated",
     * "platform_fee_payout.created", "platform_fee_payout.failed",
     * "platform_fee_payout.succeeded", "price_list.archived", "price_list.created",
     * "price_list.updated", "product.archived", "product.created", "product.updated",
     * "product_variant.archived", "product_variant.created", "product_variant.updated",
     * "promotion.archived", "promotion.created", "promotion.updated", "promotion_code.archived",
     * "promotion_code.created", "promotion_code.updated", "reader.archived", "reader.created",
     * "reader.updated", "refund.created", "refund.failed", "refund.partially_succeeded",
     * "refund.succeeded", "refund.updated", "report.failed", "report.succeeded",
     * "return.canceled", "return.completed", "return.created", "return.decision_recorded",
     * "return.reopened", "return.updated", "return_disposition.created",
     * "return_disposition.updated", "return_inspection.acceptance_decided",
     * "return_inspection.created", "return_inspection.superseded", "return_receipt.created",
     * "return_receipt.superseded", "return_receipt.verified", "return_resolution.created",
     * "return_resolution.updated", "shipment.created", "shipment.updated", "shop.archived",
     * "shop.created", "shop.updated", "subscription.activated", "subscription.canceled",
     * "subscription.cancellation_scheduled", "subscription.created", "subscription.cycle_skipped",
     * "subscription.delivery_action_required", "subscription.delivery_pause_upcoming",
     * "subscription.delivery_updated", "subscription.dunning_exhausted",
     * "subscription.end_upcoming", "subscription.past_due", "subscription.paused",
     * "subscription.payment_succeeded", "subscription.plan_change_canceled",
     * "subscription.plan_change_scheduled", "subscription.plan_changed",
     * "subscription.reactivated", "subscription.renewal_upcoming", "subscription.resumed",
     * "subscription.trial_ending", "subscription.updated",
     * "subscription_delivery_migration.completed", "subscription_payment_retry.created",
     * "subscription_payment_retry.failed", "subscription_payment_retry.succeeded",
     * "tax_calculation_callback.activated", "tax_calculation_callback.archived",
     * "tax_calculation_callback.created", "tax_calculation_callback.deactivated",
     * "tax_calculation_callback.updated", "tax_connection.updated", "test_clock.advancing",
     * "test_clock.archived", "test_clock.created", "test_clock.failed", "test_clock.ready",
     * "ticket.checked_in", "ticket.created", "ticket.updated", "ticket.voided".
     */
    "event_type": "api_key.created"
        | "api_key.revoked"
        | "api_key.updated"
        | "balance.updated"
        | "balance_transaction.created"
        | "balance_transaction.updated"
        | "bundle.archived"
        | "bundle.created"
        | "bundle.updated"
        | "category.created"
        | "category.deleted"
        | "category.updated"
        | "checkout_session.closed"
        | "checkout_session.created"
        | "checkout_session.expired"
        | "checkout_session.invalidated"
        | "checkout_session.paid"
        | "checkout_session.partially_paid"
        | "checkout_session.placed"
        | "checkout_session.updated"
        | "credit_note.balance_updated"
        | "credit_note.created"
        | "credit_note.issued"
        | "credit_note.updated"
        | "credit_note.voided"
        | "credit_note_allocation.created"
        | "credit_note_allocation.reversed"
        | "custom_domain.archived"
        | "custom_domain.updated"
        | "customer.created"
        | "customer.deleted"
        | "customer.updated"
        | "customer_deletion_request.completed"
        | "customer_deletion_request.created"
        | "customer_deletion_request.failed"
        | "customer_deletion_request.processing"
        | "customer_deletion_request.rejected"
        | "customer_email_preferences.updated"
        | "delivery_location_set.archived"
        | "delivery_location_set.created"
        | "delivery_location_set.updated"
        | "delivery_method.activated"
        | "delivery_method.archived"
        | "delivery_method.created"
        | "delivery_method.deactivated"
        | "delivery_method.updated"
        | "delivery_profile.archived"
        | "delivery_profile.created"
        | "delivery_profile.updated"
        | "delivery_rate_callback.activated"
        | "delivery_rate_callback.archived"
        | "delivery_rate_callback.created"
        | "delivery_rate_callback.deactivated"
        | "delivery_rate_callback.updated"
        | "delivery_revocation.created"
        | "delivery_selection.committed"
        | "delivery_zone.archived"
        | "delivery_zone.created"
        | "delivery_zone.updated"
        | "dispute.created"
        | "dispute.inquiry_closed"
        | "dispute.lost"
        | "dispute.needs_response"
        | "dispute.prevented"
        | "dispute.updated"
        | "dispute.won"
        | "environment_grant.created"
        | "environment_grant.revoked"
        | "environment_grant.updated"
        | "fraud_warning.created"
        | "fraud_warning.updated"
        | "fulfillment.canceled"
        | "fulfillment.completed"
        | "fulfillment.created"
        | "fulfillment.failed"
        | "fulfillment.updated"
        | "fulfillment_event.created"
        | "gift_card.created"
        | "gift_card.updated"
        | "gift_card_import_allowance.canceled"
        | "gift_card_import_allowance.created"
        | "gift_card_import_allowance.expired"
        | "gift_card_import_allowance.used_up"
        | "gift_card_load.created"
        | "gift_card_load.updated"
        | "gift_card_notification.created"
        | "gift_card_notification.updated"
        | "gift_card_redemption.created"
        | "gift_card_redemption.updated"
        | "gift_card_transaction.created"
        | "import.canceled"
        | "import.completed"
        | "inventory_count.applied"
        | "inventory_count.updated"
        | "inventory_level.shortage_detected"
        | "inventory_level.updated"
        | "inventory_receipt.created"
        | "inventory_reservation.action_required"
        | "inventory_reservation.at_risk"
        | "inventory_reservation.closed"
        | "inventory_reservation.committed"
        | "inventory_reservation.consumed"
        | "inventory_reservation.created"
        | "inventory_reservation.hold_expired"
        | "inventory_reservation.released"
        | "inventory_reservation.updated"
        | "inventory_transfer.closed"
        | "inventory_transfer.departed"
        | "inventory_transfer.lost"
        | "inventory_transfer.received"
        | "inventory_transfer.returned"
        | "inventory_transfer.updated"
        | "invoice.collection_block_resolved"
        | "invoice.collection_blocked"
        | "invoice.created"
        | "invoice.credited"
        | "invoice.issue_failed"
        | "invoice.issued"
        | "invoice.late_fee_assessed"
        | "invoice.late_fee_due"
        | "invoice.late_fee_waived"
        | "invoice.marked_uncollectible"
        | "invoice.overdue"
        | "invoice.paid"
        | "invoice.partially_paid"
        | "invoice.partially_refunded"
        | "invoice.refunded"
        | "invoice.reminder_due"
        | "invoice.reopened"
        | "invoice.sent"
        | "invoice.updated"
        | "invoice.voided"
        | "invoice_delivery_attempt.failed"
        | "invoice_delivery_attempt.sent"
        | "invoice_delivery_attempt.suppressed"
        | "invoice_manual_payment.created"
        | "invoice_manual_payment.reversed"
        | "invoice_payment_attempt.canceled"
        | "invoice_payment_attempt.expired"
        | "invoice_payment_attempt.failed"
        | "invoice_payment_attempt.processing"
        | "invoice_payment_attempt.succeeded"
        | "license_key.created"
        | "license_key.disabled"
        | "license_key.expired"
        | "license_key.updated"
        | "license_key_activation.created"
        | "license_key_activation.released"
        | "license_key_pool.archived"
        | "license_key_pool.created"
        | "license_key_pool.low_stock"
        | "license_key_pool.out_of_stock"
        | "license_key_pool.updated"
        | "loyalty_account.archived"
        | "loyalty_account.created"
        | "loyalty_account.updated"
        | "loyalty_program.archived"
        | "loyalty_program.created"
        | "loyalty_program.updated"
        | "loyalty_reward.archived"
        | "loyalty_reward.created"
        | "loyalty_reward.updated"
        | "loyalty_transaction.created"
        | "merchant.readiness_updated"
        | "merchant.updated"
        | "merchant_billing_balance.updated"
        | "merchant_billing_invoice.issued"
        | "merchant_billing_invoice.updated"
        | "modifier_group.archived"
        | "modifier_group.created"
        | "modifier_group.updated"
        | "modifier_set.archived"
        | "modifier_set.created"
        | "modifier_set.updated"
        | "order.closed"
        | "order.created"
        | "order.inventory_exception_created"
        | "order.inventory_exception_resolved"
        | "order.paid"
        | "order.partially_paid"
        | "order.partially_refunded"
        | "order.placed_on_account"
        | "order.refunded"
        | "order.updated"
        | "order_edit.canceled"
        | "order_edit.completed"
        | "order_edit.created"
        | "order_edit.updated"
        | "package.created"
        | "package.updated"
        | "partner_app.platform_approved"
        | "partner_app.platform_limited"
        | "partner_app.platform_rejected"
        | "partner_app.updated"
        | "partner_app_install.created"
        | "partner_app_install.permissions_updated"
        | "partner_app_install.revoked"
        | "partner_app_install.updated"
        | "payment_intent.authorization_expiring"
        | "payment_intent.canceled"
        | "payment_intent.created"
        | "payment_intent.expired"
        | "payment_intent.fulfillment_hold_updated"
        | "payment_intent.payment_failed"
        | "payment_intent.processing"
        | "payment_intent.requires_action"
        | "payment_intent.requires_capture"
        | "payment_intent.succeeded"
        | "payment_intent.updated"
        | "payment_link.created"
        | "payment_link.updated"
        | "payment_method.activated"
        | "payment_method.archived"
        | "payment_method.failed"
        | "payment_method.updated"
        | "payment_review.closed"
        | "payment_review.opened"
        | "payment_review.reopened"
        | "payment_split.canceled"
        | "payment_split.created"
        | "payment_split.failed"
        | "payment_split.succeeded"
        | "payment_split.updated"
        | "payout.canceled"
        | "payout.created"
        | "payout.failed"
        | "payout.reversed"
        | "payout.succeeded"
        | "payout.updated"
        | "payout_destination.archived"
        | "payout_destination.created"
        | "payout_destination.disabled"
        | "payout_destination.updated"
        | "payout_settings.updated"
        | "platform_fee.canceled"
        | "platform_fee.created"
        | "platform_fee.succeeded"
        | "platform_fee.updated"
        | "platform_fee_payout.created"
        | "platform_fee_payout.failed"
        | "platform_fee_payout.succeeded"
        | "price_list.archived"
        | "price_list.created"
        | "price_list.updated"
        | "product.archived"
        | "product.created"
        | "product.updated"
        | "product_variant.archived"
        | "product_variant.created"
        | "product_variant.updated"
        | "promotion.archived"
        | "promotion.created"
        | "promotion.updated"
        | "promotion_code.archived"
        | "promotion_code.created"
        | "promotion_code.updated"
        | "reader.archived"
        | "reader.created"
        | "reader.updated"
        | "refund.created"
        | "refund.failed"
        | "refund.partially_succeeded"
        | "refund.succeeded"
        | "refund.updated"
        | "report.failed"
        | "report.succeeded"
        | "return.canceled"
        | "return.completed"
        | "return.created"
        | "return.decision_recorded"
        | "return.reopened"
        | "return.updated"
        | "return_disposition.created"
        | "return_disposition.updated"
        | "return_inspection.acceptance_decided"
        | "return_inspection.created"
        | "return_inspection.superseded"
        | "return_receipt.created"
        | "return_receipt.superseded"
        | "return_receipt.verified"
        | "return_resolution.created"
        | "return_resolution.updated"
        | "shipment.created"
        | "shipment.updated"
        | "shop.archived"
        | "shop.created"
        | "shop.updated"
        | "subscription.activated"
        | "subscription.canceled"
        | "subscription.cancellation_scheduled"
        | "subscription.created"
        | "subscription.cycle_skipped"
        | "subscription.delivery_action_required"
        | "subscription.delivery_pause_upcoming"
        | "subscription.delivery_updated"
        | "subscription.dunning_exhausted"
        | "subscription.end_upcoming"
        | "subscription.past_due"
        | "subscription.paused"
        | "subscription.payment_succeeded"
        | "subscription.plan_change_canceled"
        | "subscription.plan_change_scheduled"
        | "subscription.plan_changed"
        | "subscription.reactivated"
        | "subscription.renewal_upcoming"
        | "subscription.resumed"
        | "subscription.trial_ending"
        | "subscription.updated"
        | "subscription_delivery_migration.completed"
        | "subscription_payment_retry.created"
        | "subscription_payment_retry.failed"
        | "subscription_payment_retry.succeeded"
        | "tax_calculation_callback.activated"
        | "tax_calculation_callback.archived"
        | "tax_calculation_callback.created"
        | "tax_calculation_callback.deactivated"
        | "tax_calculation_callback.updated"
        | "tax_connection.updated"
        | "test_clock.advancing"
        | "test_clock.archived"
        | "test_clock.created"
        | "test_clock.failed"
        | "test_clock.ready"
        | "ticket.checked_in"
        | "ticket.created"
        | "ticket.updated"
        | "ticket.voided"
        | (string & {});
    /**
     * Why Flint withheld the event payload. superseded_snapshot means an earlier retained record
     * has a higher version of the resource. Value enum: "missing_resource_scope",
     * "resource_unattributed", "partner_read_unsupported", "superseded_snapshot".
     */
    "reason": "missing_resource_scope"
        | "resource_unattributed"
        | "partner_read_unsupported"
        | "superseded_snapshot"
        | (string & {});
    /**
     * Read scopes for the affected resource. Omitted when no public resource read scope is known.
     * [] (Value): string.
     */
    "required_scopes"?: Array<string>;
    /**
     * ID of the affected resource. Omitted when Flint cannot form a public resource reference.
     * Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "resource_id"?: string;
    /**
     * Public resource type affected by the event. Omitted when no public resource type is
     * attributed. Example: "order". Value enum: "api_key", "api_request_log", "balance",
     * "balance_transaction", "bundle", "bundle_component", "category", "checkout_session",
     * "checkout_session_customer_verification", "credit_note", "credit_note_allocation",
     * "custom_domain", "customer", "customer_address", "customer_deletion_request",
     * "customer_email_preferences", "customer_session", "customer_tax_exemption",
     * "customer_verification", "delivery_choice_group", "delivery_location_set",
     * "delivery_method", "delivery_profile", "delivery_quote", "delivery_rate",
     * "delivery_rate_callback", "delivery_revocation", "delivery_selection", "delivery_zone",
     * "demo_session", "device", "discount", "dispute", "email_change_request",
     * "environment_grant", "file", "flint_wallet", "flint_wallet_card", "fraud_warning",
     * "fulfillment", "fulfillment_event", "fulfillment_notification", "gift_card",
     * "gift_card_funding_disposition", "gift_card_import_allowance", "gift_card_load",
     * "gift_card_notification", "gift_card_redemption", "gift_card_transaction", "image",
     * "import", "import_entry", "inventory_adjustment", "inventory_allocation_policy",
     * "inventory_allocation_policy_revision", "inventory_count", "inventory_item",
     * "inventory_level", "inventory_movement", "inventory_receipt", "inventory_reservation",
     * "inventory_reservation_line", "inventory_transfer", "inventory_transfer_line", "invoice",
     * "invoice_delivery_attempt", "invoice_late_fee", "invoice_line_item",
     * "invoice_manual_payment", "invoice_payment_attempt", "invoice_payment_term", "license_key",
     * "license_key_activation", "license_key_pool", "license_key_pool_key", "location",
     * "loyalty_account", "loyalty_earning_rule", "loyalty_program", "loyalty_reward",
     * "loyalty_transaction", "merchant", "merchant_billing_balance", "merchant_billing_entry",
     * "merchant_billing_invoice", "merchant_signup", "modifier", "modifier_group", "modifier_set",
     * "notification_contact", "order", "order_charge", "order_edit", "order_line_item",
     * "order_line_item_modifier", "order_payment_attempt", "package", "package_item",
     * "partner_app", "partner_app_credential", "partner_app_install", "payment_attempt",
     * "payment_intent", "payment_link", "payment_link_custom_field", "payment_link_line_item",
     * "payment_method", "payment_method_domain", "payment_review", "payment_split", "payout",
     * "payout_destination", "payout_settings", "platform_fee", "platform_fee_balance_transaction",
     * "platform_fee_payout", "price_list", "price_list_price", "product", "product_option",
     * "product_option_value", "product_variant", "promotion", "promotion_code",
     * "purchase_refund_allocation", "reader", "refund", "refund_allocation",
     * "refund_line_item_adjustment", "remembered_buyer", "report", "report_download", "return",
     * "return_activity", "return_disposition", "return_inspection", "return_inspection_line_item",
     * "return_line_item", "return_policy", "return_policy_revision", "return_reason",
     * "return_receipt", "return_receipt_line_item", "return_resolution", "risk_list",
     * "risk_list_item", "risk_rule", "sandbox", "settings", "shipment", "shop", "shop_listing",
     * "subscription", "subscription_delivery_migration", "subscription_line_item",
     * "subscription_offer", "subscription_payment_retry", "subscription_plan",
     * "subscription_plan_line_item", "tax_calculation_callback", "tax_connection",
     * "tax_registration", "test_clock", "ticket", "user", "webhook_delivery", "webhook_endpoint",
     * "webhook_event", "workload_identity".
     */
    "resource_type"?: "api_key"
        | "api_request_log"
        | "balance"
        | "balance_transaction"
        | "bundle"
        | "bundle_component"
        | "category"
        | "checkout_session"
        | "checkout_session_customer_verification"
        | "credit_note"
        | "credit_note_allocation"
        | "custom_domain"
        | "customer"
        | "customer_address"
        | "customer_deletion_request"
        | "customer_email_preferences"
        | "customer_session"
        | "customer_tax_exemption"
        | "customer_verification"
        | "delivery_choice_group"
        | "delivery_location_set"
        | "delivery_method"
        | "delivery_profile"
        | "delivery_quote"
        | "delivery_rate"
        | "delivery_rate_callback"
        | "delivery_revocation"
        | "delivery_selection"
        | "delivery_zone"
        | "demo_session"
        | "device"
        | "discount"
        | "dispute"
        | "email_change_request"
        | "environment_grant"
        | "file"
        | "flint_wallet"
        | "flint_wallet_card"
        | "fraud_warning"
        | "fulfillment"
        | "fulfillment_event"
        | "fulfillment_notification"
        | "gift_card"
        | "gift_card_funding_disposition"
        | "gift_card_import_allowance"
        | "gift_card_load"
        | "gift_card_notification"
        | "gift_card_redemption"
        | "gift_card_transaction"
        | "image"
        | "import"
        | "import_entry"
        | "inventory_adjustment"
        | "inventory_allocation_policy"
        | "inventory_allocation_policy_revision"
        | "inventory_count"
        | "inventory_item"
        | "inventory_level"
        | "inventory_movement"
        | "inventory_receipt"
        | "inventory_reservation"
        | "inventory_reservation_line"
        | "inventory_transfer"
        | "inventory_transfer_line"
        | "invoice"
        | "invoice_delivery_attempt"
        | "invoice_late_fee"
        | "invoice_line_item"
        | "invoice_manual_payment"
        | "invoice_payment_attempt"
        | "invoice_payment_term"
        | "license_key"
        | "license_key_activation"
        | "license_key_pool"
        | "license_key_pool_key"
        | "location"
        | "loyalty_account"
        | "loyalty_earning_rule"
        | "loyalty_program"
        | "loyalty_reward"
        | "loyalty_transaction"
        | "merchant"
        | "merchant_billing_balance"
        | "merchant_billing_entry"
        | "merchant_billing_invoice"
        | "merchant_signup"
        | "modifier"
        | "modifier_group"
        | "modifier_set"
        | "notification_contact"
        | "order"
        | "order_charge"
        | "order_edit"
        | "order_line_item"
        | "order_line_item_modifier"
        | "order_payment_attempt"
        | "package"
        | "package_item"
        | "partner_app"
        | "partner_app_credential"
        | "partner_app_install"
        | "payment_attempt"
        | "payment_intent"
        | "payment_link"
        | "payment_link_custom_field"
        | "payment_link_line_item"
        | "payment_method"
        | "payment_method_domain"
        | "payment_review"
        | "payment_split"
        | "payout"
        | "payout_destination"
        | "payout_settings"
        | "platform_fee"
        | "platform_fee_balance_transaction"
        | "platform_fee_payout"
        | "price_list"
        | "price_list_price"
        | "product"
        | "product_option"
        | "product_option_value"
        | "product_variant"
        | "promotion"
        | "promotion_code"
        | "purchase_refund_allocation"
        | "reader"
        | "refund"
        | "refund_allocation"
        | "refund_line_item_adjustment"
        | "remembered_buyer"
        | "report"
        | "report_download"
        | "return"
        | "return_activity"
        | "return_disposition"
        | "return_inspection"
        | "return_inspection_line_item"
        | "return_line_item"
        | "return_policy"
        | "return_policy_revision"
        | "return_reason"
        | "return_receipt"
        | "return_receipt_line_item"
        | "return_resolution"
        | "risk_list"
        | "risk_list_item"
        | "risk_rule"
        | "sandbox"
        | "settings"
        | "shipment"
        | "shop"
        | "shop_listing"
        | "subscription"
        | "subscription_delivery_migration"
        | "subscription_line_item"
        | "subscription_offer"
        | "subscription_payment_retry"
        | "subscription_plan"
        | "subscription_plan_line_item"
        | "tax_calculation_callback"
        | "tax_connection"
        | "tax_registration"
        | "test_clock"
        | "ticket"
        | "user"
        | "webhook_delivery"
        | "webhook_endpoint"
        | "webhook_event"
        | "workload_identity"
        | (string & {});
    /**
     * ID of the event whose payload was withheld. Use it as a resume cursor. Example:
     * "whev_01KEZF7C00362MS3HV970TRZGS".
     */
    "webhook_event_id": string;
};
/** The response for: Create webhook test event. */
export type WebhookTestEventResponse = {
    /**
     * Resource, collection, or operation result returned by this request. oneOf[1] (Value): {@link
     * WebhookDeliveryAction}. The result of a webhook delivery action, such as a resend: the
     * delivery, attempt, status, and any error details. oneOf[2] (Value): {@link
     * WebhookStreamTestEvent}. A synthetic event published to the webhook event stream for flint
     * listen. Publication confirms the event was recorded, without confirming receipt by a running
     * listener.
     */
    "data": ((WebhookDeliveryAction) | (WebhookStreamTestEvent) | (Record<string, unknown>));
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
export type WebhookVerificationOptions = _SdkWebhookVerificationOptions;
/**
 * A weight value in grams, kilograms, ounces, or pounds, used in delivery profile configuration.
 */
export type Weight = {
    /**
     * Weight unit. Use gram, kilogram, ounce, or pound. Value enum: "gram", "kilogram", "ounce",
     * "pound".
     */
    "unit": "gram" | "kilogram" | "ounce" | "pound" | (string & {});
    /**
     * Weight measured in the specified unit. maximum: 1000000. exclusiveMinimum: 0. multipleOf:
     * 0.001.
     */
    "value": number;
};
export type WeightPreviousAttributes = {
    /**
     * Weight unit. Use gram, kilogram, ounce, or pound. Value enum: "gram", "kilogram", "ounce",
     * "pound". anyOf[1] (Value): string. Weight unit. Use gram, kilogram, ounce, or pound. Value
     * enum: "gram", "kilogram", "ounce", "pound". anyOf[2] (Value): null.
     */
    "unit"?: (("gram" | "kilogram" | "ounce" | "pound" | (string & {})) | (null));
    /**
     * Weight measured in the specified unit. anyOf[1] (Value): number. Weight measured in the
     * specified unit. maximum: 1000000. exclusiveMinimum: 0. multipleOf: 0.001. anyOf[2] (Value):
     * null.
     */
    "value"?: ((number) | (null));
};
/**
 * A weight value in grams, kilograms, ounces, or pounds, used in delivery profile configuration.
 */
export type WeightRequestInput = {
    /**
     * Weight unit. Use gram, kilogram, ounce, or pound. Value enum: "gram", "kilogram", "ounce",
     * "pound".
     */
    "unit": "gram" | "kilogram" | "ounce" | "pound";
    /**
     * Weight measured in the specified unit. maximum: 1000000. exclusiveMinimum: 0. multipleOf:
     * 0.001.
     */
    "value": number;
};
export type WorkloadIdentitiesCreateParams = (InputValue<CreateWorkloadIdentityRequestInput>);
export type WorkloadIdentitiesDeleteParams = {
    /**
     * Optional version most recently read. Format: int64. minimum: 1. maximum: 9007199254740991.
     */
    "expected_version"?: InputValue<number>;
};
export type WorkloadIdentitiesGetParams = {};
export type WorkloadIdentitiesListParams = {
    /**
     * Filter by status. Omitted, the list leaves out archived rows; name archived to include them.
     * Values are trimmed and deduplicated in first-seen order; empty or unknown entries are
     * rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "active",
     * "inactive", "archived". Value enum: "active", "inactive", "archived". anyOf[1] (Value):
     * Array of string. minItems: 1. [] enum: "active", "inactive", "archived". anyOf[1][] (Value):
     * string. Value enum: "active", "inactive", "archived". anyOf[2] (Value): string. Value enum:
     * "active", "inactive", "archived".
     */
    "status"?: InputValue<("active" | "inactive" | "archived") | readonly ("active" | "inactive" | "archived")[]>;
    /**
     * Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: 1. maximum:
     * 100. Default: 20.
     */
    "page_size"?: InputValue<number>;
    /**
     * Opaque, signed next_page_token from the previous response, bound to the list and caller.
     * Omit on the first request. You may change `page_size` between pages. Reuse it with the same
     * endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered,
     * invalid, expired, or mismatched token returns a validation error.
     */
    "page_token"?: InputValue<string>;
    /**
     * Field to sort by. Defaults to created_at; ties are broken by workload_identity_id. Default:
     * "created_at". Value enum: "created_at", "last_used_at", "name".
     */
    "sort_by"?: InputValue<"created_at" | "last_used_at" | "name">;
    /** Sort direction. Defaults to desc. Default: "desc". Value enum: "asc", "desc". */
    "sort_direction"?: InputValue<"asc" | "desc">;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /** Inclusive lower bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_before"?: InputValue<string | globalThis.Date>;
};
export type WorkloadIdentitiesUpdateParams = (InputValue<UpdateWorkloadIdentityRequestInput>);
/** A policy that grants API access to a workload authenticated by an external identity provider. */
export type WorkloadIdentity = {
    /**
     * Time the identity was archived. Omitted before archival. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "archived_at"?: string;
    /**
     * Audience (`aud`) a token must carry to match this identity. Set at creation and never
     * changes.
     */
    "audience": string;
    /**
     * Bounded value array of top-level scalar claim conditions. Replaced as a whole on PATCH; []
     * clears it when the remaining policy is valid. [] (Value): {@link
     * WorkloadIdentityClaimCondition}. A condition matching one top-level scalar claim in the
     * workload's identity token.
     */
    "claim_conditions": Array<WorkloadIdentityClaimCondition>;
    /** Time the identity was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The user, API key, or workload identity whose request created this identity. The user or
     * credential that created a workload identity, identified by resource type and ID.
     */
    "created_by": ResourceReference;
    /**
     * Issuer (`iss`) of the external identity provider whose tokens this identity accepts. Set at
     * creation and never changes.
     */
    "issuer": string;
    /**
     * Most recent use. Omitted before the first use. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "last_used_at"?: string;
    /** Environment used for this resource or request. Value enum: "test", "live". */
    "mode": "test" | "live" | (string & {});
    /** A label that helps you tell workload identities apart, 1 to 100 characters. */
    "name": string;
    /**
     * Computed from the issuer. New platform values may be added. Value enum: "generic",
     * "github_actions", "gitlab_ci", "google_cloud", "aws", "azure", "kubernetes", "circleci",
     * "buildkite", "vercel", "fly_io".
     */
    "platform": "generic"
        | "github_actions"
        | "gitlab_ci"
        | "google_cloud"
        | "aws"
        | "azure"
        | "kubernetes"
        | "circleci"
        | "buildkite"
        | "vercel"
        | "fly_io"
        | (string & {});
    /**
     * The sandbox containing this identity. Present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "sandbox_id"?: string;
    /**
     * Complete scope set granted to this identity. Replaced as a whole on PATCH. [] (Value):
     * string.
     */
    "scopes": Array<string>;
    /**
     * Whether the identity currently accepts token exchanges. Only active identities do. Value
     * enum: "active", "inactive", "archived".
     */
    "status": "active" | "inactive" | "archived" | (string & {});
    /** Subject (`sub`) a token must carry, compared as subject_match says. */
    "subject": string;
    /** How `subject` is compared with a token's `sub` claim. Value enum: "exact", "glob". */
    "subject_match": "exact" | "glob" | (string & {});
    /** Time the identity last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Positive concurrency version. Increases on policy and lifecycle changes. Format: int64.
     * minimum: 1.
     */
    "version": number;
    /**
     * Unique identifier for this workload identity, prefixed `wid_`. Example:
     * "wid_01KEZF7C00GKCN7Y1482VY8TWP".
     */
    "workload_identity_id": string;
};
/** Non-secret metadata for the calling credential, selected by auth_type. */
export type WorkloadIdentityAuthContext = ({
    /**
     * Access level; scoped tokens always have restricted access. Value enum: "full", "read_only",
     * "restricted".
     */
    "access": "full" | "read_only" | "restricted" | (string & {});
    /** Credential type that selects this object's fields. Value enum: "workload_identity". */
    "auth_type": "workload_identity" | (string & {});
    /**
     * Time the credential expires; absent for keys without an expiry. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "expires_at": string;
    /** Merchant the credential acts for. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /** Whether the credential acts in test or live mode. Value enum: "test", "live". */
    "mode": "test" | "live" | (string & {});
    /** Name of the key, CLI context, or workload identity. */
    "name": string;
    /**
     * Sandbox the credential is bound to, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "sandbox_id"?: string;
    /**
     * Current granted API scopes, resolved at request time for full and read_only keys. []
     * (Value): string.
     */
    "scopes": Array<string>;
    /** ID of the workload identity. Example: "wid_01KEZF7C00GKCN7Y1482VY8TWP". */
    "workload_identity_id": string;
})
    & ({
    /** Value enum: "restricted". */
    "access"?: unknown;
});
/** A condition matching one top-level scalar claim in the workload's identity token. */
export type WorkloadIdentityClaimCondition = {
    /** Literal top-level scalar claim name. Registered JWT claims are reserved. */
    "claim": string;
    /**
     * How `value` is compared with the claim. Defaults to exact. Default: "exact". Value enum:
     * "exact", "glob".
     */
    "match": "exact" | "glob" | (string & {});
    /**
     * The value the claim must have, not empty. Strings compare as sent, booleans as `true` or
     * `false`, and numbers as canonical decimal text. A claim that is missing, `null`, an array,
     * or an object never matches.
     */
    "value": string;
};
/**
 * A condition to match one top-level scalar claim in the workload's identity token. Omitted match
 * defaults to exact.
 */
export type WorkloadIdentityClaimConditionRequest = {
    /** Literal top-level scalar claim name. Registered JWT claims are reserved. minLength: 1. */
    "claim": string;
    /**
     * How `value` is compared with the claim. Defaults to exact. Default: "exact". Value enum:
     * "exact", "glob".
     */
    "match"?: "exact" | "glob" | (string & {});
    /**
     * The value the claim must have, not empty. Strings compare as sent, booleans as `true` or
     * `false`, and numbers as canonical decimal text. A claim that is missing, `null`, an array,
     * or an object never matches. minLength: 1.
     */
    "value": string;
};
/**
 * A condition to match one top-level scalar claim in the workload's identity token. Omitted match
 * defaults to exact.
 */
export type WorkloadIdentityClaimConditionRequestInput = {
    /** Literal top-level scalar claim name. Registered JWT claims are reserved. minLength: 1. */
    "claim": string;
    /**
     * How `value` is compared with the claim. Defaults to exact. Default: "exact". Value enum:
     * "exact", "glob".
     */
    "match"?: "exact" | "glob";
    /**
     * The value the claim must have, not empty. Strings compare as sent, booleans as `true` or
     * `false`, and numbers as canonical decimal text. A claim that is missing, `null`, an array,
     * or an object never matches. minLength: 1.
     */
    "value": string;
};
/** A page of `WorkloadIdentity` objects. */
export type WorkloadIdentityListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * WorkloadIdentity}. A policy that grants API access to a workload authenticated by an
     * external identity provider.
     */
    "data": Array<WorkloadIdentity>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A response containing `WorkloadIdentity` data. */
export type WorkloadIdentityResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A policy that grants API
     * access to a workload authenticated by an external identity provider.
     */
    "data": WorkloadIdentity;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
export type _SdkRequiredIdempotency<T> = T extends unknown ? Omit<T, 'idempotencyKey'> & {
    idempotencyKey: string;
} : never;
export type _SdkWithoutIdempotency<T> = T extends unknown ? Omit<T, 'idempotencyKey'> & {
    idempotencyKey?: never;
} : never;
export declare function defaultCredentials(): CredentialProvider;
export declare function makeAcceptFulfillmentRequest(value: InputValue<AcceptFulfillmentRequestInput>): Model<AcceptFulfillmentRequestInput>;
export declare function makeAcceptPartnerAppPlatformTermsRequest(value: InputValue<AcceptPartnerAppPlatformTermsRequestInput>): Model<AcceptPartnerAppPlatformTermsRequestInput>;
export declare function makeAddLineItemsRequest(value: InputValue<AddLineItemsRequestInput>): Model<AddLineItemsRequestInput>;
export declare function makeAddOrderChargeRequest(value: InputValue<AddOrderChargeRequestInput>): Model<AddOrderChargeRequestInput>;
export declare function makeAddReturnLineItemRequest(value: InputValue<AddReturnLineItemRequestInput>): Model<AddReturnLineItemRequestInput>;
export declare function makeAddRiskListItemsRequest(value: InputValue<AddRiskListItemsRequestInput>): Model<AddRiskListItemsRequestInput>;
