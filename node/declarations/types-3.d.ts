import type {
    BuyerGiftCard,
    BuyerAction,
    BuyerFulfillment,
    BuyerErrorRemediation,
    BuyerExpandedPaymentIntentSummary,
    BuyerExpandedPaymentIntentSummaryPreviousAttributes
} from './types-2.js';
import type { ResponseMeta } from './types-68.js';
import type { MoneyValue, MoneyValuePreviousAttributes } from './types-49.js';
import type { Address } from './types-0.js';
import type { CheckoutMerchantSupport } from './types-7.js';
import type { CheckoutTheme } from './types-8.js';
import type { Image } from './types-33.js';
import type { InvoiceDocumentRow, InvoiceDiscount } from './types-37.js';
import type { InvoicePaymentOptionCostComparison, InvoicePaymentTermsSnapshot } from './types-39.js';
import type { InvoiceScheduleEntry, InvoiceSettlementAmounts, InvoiceTip } from './types-40.js';
import type { PricingAmounts } from './types-62.js';
import type { InvoiceLateFeePolicy, InvoiceLineItem } from './types-38.js';
import type {
    OrderCharge,
    OrderAuthorizationAmounts,
    OrderDeliveryDestination,
    OrderDeliverySummary,
    OrderDiscount,
    OrderCalculatedChargeTax,
    OrderCalculatedLineItemTax
} from './types-50.js';
import type { TaxBreakdown } from './types-79.js';
import type { TaxCurrencyConversion, TaxIdentity } from './types-80.js';
import type { TaxReverseCharge, TicketedEvent, TextModifierRequest } from './types-81.js';
import type { LoyaltyEnrollmentEarningRule } from './types-43.js';
import type { PromotionRuleGroup, PromotionSchedule } from './types-64.js';
import type { LoyaltyPointsName, LoyaltyRewardDiscount } from './types-44.js';
import type { LoyaltyTransactionEarning } from './types-45.js';
import type { BuyerSetupCollection, BuyerSelectableOrderPaymentIntent } from './types-4.js';
import type { BuyerTip } from './types-5.js';
import type { CheckoutBuyerContact, CategoryReference, CardDetails } from './types-6.js';
import type { DeferredPromotion } from './types-19.js';
import type {
    OrderGiftCardEstimate,
    OrderGiftCardSelection,
    OrderGiftCardSettlement,
    OrderLineItemFulfillmentQuantities,
    OrderLineItemFulfillmentRequirements
} from './types-51.js';
import type {
    OrderLoyalty,
    OrderReturnCreditSettlement,
    OrderSettlementDetails,
    OrderLineSubscriptionOfferSummary,
    OrderPaymentAttemptPaymentMethodSave
} from './types-52.js';
import type { BundleComponent } from './types-1.js';
import type { Dimensions } from './types-27.js';
import type { GiftCardPurchaseSnapshot } from './types-32.js';
import type { LineItemInventorySnapshot } from './types-42.js';
import type { PurchasedGiftCard } from './types-65.js';
import type { SelectedProductOption } from './types-73.js';
import type { SubscribedLine, StripeClientSetup } from './types-75.js';
import type { Weight } from './types-86.js';
import type {
    PaymentAttemptGiftCardRedemption,
    PaymentDisputeOutcome,
    PaymentErrorSummary,
    PaymentFulfillmentHold
} from './types-56.js';
import type { PendingPaymentAction } from './types-60.js';
import type { DeliveryChargeTaxCalculationRequest } from './types-20.js';
import type { CustomerTaxExemptionCoverage } from './types-18.js';
import type { ReturnHandoffRequirementLineItem } from './types-69.js';
import type { PaymentSourceSummary } from './types-59.js';
import type { PaymentMethodConsent } from './types-58.js';
/** A page of `BuyerGiftCard` objects. */
export type BuyerGiftCardListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerGiftCard}. A prepaid balance a customer can spend with the merchant.
     */
    "data": Array<BuyerGiftCard>;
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
/** A response containing `BuyerGiftCard` data. */
export type BuyerGiftCardResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A prepaid balance a
     * customer can spend with the merchant.
     */
    "data": BuyerGiftCard;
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
/** A record of a change to a gift card's balance. */
export type BuyerGiftCardTransaction = {
    /**
     * Signed change to the card's balance: positive amounts add value and negative amounts remove
     * it. `funding_loss_accepted` records a decision and moves 0. Signed monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * The card's balance immediately after this transaction. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "balance_after_money": MoneyValue;
    /**
     * The card's balance immediately before this transaction. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "balance_before_money": MoneyValue;
    /**
     * ID of the gift card whose balance this transaction changed. Example:
     * "gc_01KEZF7C00RT1618WYBM1Y94CG".
     */
    "gift_card_id": string;
    /**
     * Unique identifier for this gift card transaction, prefixed `gct_`. Example:
     * "gct_01KEZF7C006Q1VC3M2DXJ6T936".
     */
    "gift_card_transaction_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "posted_at": string;
    /**
     * Position of this transaction in the card's history. It increases by one with each
     * transaction posted to the card. Format: int64.
     */
    "sequence": number;
    /**
     * Kind of movement, such as load, redeem, refund, adjustment, or cash_out. Value enum: "load",
     * "import", "redeem", "refund", "refund_transfer", "adjustment", "cash_out",
     * "purchase_reversal", "funding_loss_accepted", "purchase_refund_recovery",
     * "purchase_refund_recovery_transfer".
     */
    "transaction_type": "load"
        | "import"
        | "redeem"
        | "refund"
        | "refund_transfer"
        | "adjustment"
        | "cash_out"
        | "purchase_reversal"
        | "funding_loss_accepted"
        | "purchase_refund_recovery"
        | "purchase_refund_recovery_transfer"
        | (string & {});
};
/** A page of `BuyerGiftCardTransaction` objects. */
export type BuyerGiftCardTransactionListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerGiftCardTransaction}. A record of a change to a gift card's balance.
     */
    "data": Array<BuyerGiftCardTransaction>;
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
/**
 * Controls buyer instructions for a delivery option. Omit it from a method configuration to
 * disable instruction collection.
 */
export type BuyerInstructionsConfig = {
    /** Whether checkout collects buyer instructions. */
    "enabled": boolean;
    /**
     * Checkout field label, without leading or trailing whitespace. Clients use a delivery-type
     * default when omitted. minLength: 1. maxLength: 255.
     */
    "label"?: string;
    /**
     * Checkout field placeholder, without leading or trailing whitespace. Clients use a
     * delivery-type default when omitted. minLength: 1. maxLength: 500.
     */
    "placeholder"?: string;
    /**
     * Whether the buyer must enter instructions before selecting the option. Requires
     * enabled=true.
     */
    "required": boolean;
};
export type BuyerInstructionsConfigPreviousAttributes = {
    /**
     * Whether checkout collects buyer instructions. anyOf[1] (Value): boolean. Whether checkout
     * collects buyer instructions. anyOf[2] (Value): null.
     */
    "enabled"?: ((boolean) | (null));
    /**
     * Checkout field label, without leading or trailing whitespace. Clients use a delivery-type
     * default when omitted. anyOf[1] (Value): string. Checkout field label, without leading or
     * trailing whitespace. Clients use a delivery-type default when omitted. minLength: 1.
     * maxLength: 255. anyOf[2] (Value): null.
     */
    "label"?: ((string) | (null));
    /**
     * Checkout field placeholder, without leading or trailing whitespace. Clients use a
     * delivery-type default when omitted. anyOf[1] (Value): string. Checkout field placeholder,
     * without leading or trailing whitespace. Clients use a delivery-type default when omitted.
     * minLength: 1. maxLength: 500. anyOf[2] (Value): null.
     */
    "placeholder"?: ((string) | (null));
    /**
     * Whether the buyer must enter instructions before selecting the option. Requires
     * enabled=true. anyOf[1] (Value): boolean. Whether the buyer must enter instructions before
     * selecting the option. Requires enabled=true. anyOf[2] (Value): null.
     */
    "required"?: ((boolean) | (null));
};
/**
 * Controls buyer instructions for a delivery option. Omit it from a method configuration to
 * disable instruction collection.
 */
export type BuyerInstructionsConfigRequestInput = BuyerInstructionsConfig;
/** A bill issued to a customer. */
export type BuyerInvoice = {
    /**
     * The payment attempt in progress for this invoice, such as a bank debit still processing.
     * Omitted when none is open. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice
     * checkout session result; `GET /v1/me/invoices` omits it. An attempt to collect payment for
     * an invoice.
     */
    "active_payment_attempt"?: BuyerInvoicePaymentAttempt;
    /**
     * What changed after the invoice was issued, in display order, such as late fees, payments,
     * credit notes, and write-offs. When present, rows where `is_informational` is `false` sum to
     * `settlement_amounts.outstanding_money`. The opening `total` row contributes to the sum; the
     * closing `amount_due` row is informational and states it. `[]` when nothing changed or the
     * invoice is voided. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice
     * checkout session result; `GET /v1/me/invoices` omits it. [] (Value): {@link
     * InvoiceDocumentRow}. One row of an invoice document, such as a subtotal, discount, tax, late
     * fee, payment, or amount due, with its amount.
     */
    "balance_rows"?: Array<InvoiceDocumentRow>;
    /**
     * What the buyer can do with the invoice: pay. pay is available when a checkout session can
     * take a payment now, and then required. Its due_at deadline is the end of the invoice or
     * installment due_date in the invoice timezone (UTC when absent). [] (Value): {@link
     * BuyerAction}. One thing a buyer can do with an order, subscription, invoice or return they
     * read through /v1/me. Show the actions with is_required as what needs the buyer's attention,
     * and the first available action as the primary action on the resource's page in your account.
     */
    "buyer_actions": Array<BuyerAction>;
    /** Additional recipients copied on the invoice email and every reminder. [] (Value): string. */
    "cc_emails": Array<string>;
    /**
     * When the current closed interval began. Cleared when status returns to open or
     * partially_paid. A direct move between closed statuses preserves this timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "closed_at"?: string;
    /**
     * Whether collection is blocked. While it is inventory_blocked, collection attempts return 409
     * ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Value enum: "none",
     * "inventory_blocked", "resolved".
     */
    "collection_block_status": "none" | "inventory_blocked" | "resolved" | (string & {});
    /**
     * How the invoice is collected: buyer_initiated, automatic, or external. Returned by `GET
     * /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET
     * /v1/me/invoices` omits it. Value enum: "buyer_initiated", "automatic", "external".
     */
    "collection_mode"?: "buyer_initiated" | "automatic" | "external" | (string & {});
    /** When the invoice was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The schedule entry that the next online payment applies to. Omitted when there is no
     * schedule or no eligible entry due now. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
     */
    "currently_due_schedule_entry_id"?: string;
    /**
     * Customer billed by this invoice. Absent when the invoice has no customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The
     * outstanding balance becomes overdue only after this date ends. Automatic collection runs at
     * the later of issue and the start of this date. With payment terms, issue computes this date
     * from issued_at. Absent when there is no due date. Format: date. Example: "2026-08-02".
     */
    "due_date"?: string;
    /**
     * Fine print at the bottom of the invoice and PDF. It cannot change after issue. `null` when
     * unset.
     */
    "footer": string | null;
    /** Flint invoice ID. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
    "invoice_id": string;
    /**
     * Sequential document number assigned when the invoice is issued. Numbering is per merchant,
     * with test and live mode numbered independently.
     */
    "invoice_number"?: string;
    /**
     * Whether the invoice is open or partially_paid and past due with a balance remaining. Without
     * schedule_entries, the due_date has ended in timezone (UTC when absent) and outstanding_money
     * is above zero; with them, at least one entry is overdue. Computed when the invoice is read.
     */
    "is_overdue": boolean;
    /**
     * The rows of the invoice's totals as issued, in display order. Rows where `is_informational`
     * is `false` sum to `pricing_amounts.total_money`. A closing `total` row is informational and
     * states that sum. Show the rows in order without merging or summing them. Returned by `GET
     * /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET
     * /v1/me/invoices` omits it. [] (Value): {@link InvoiceDocumentRow}. One row of an invoice
     * document, such as a subtotal, discount, tax, late fee, payment, or amount due, with its
     * amount.
     */
    "issue_rows"?: Array<InvoiceDocumentRow>;
    /**
     * When the invoice was issued. Absent on a draft. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "issued_at"?: string;
    /**
     * Why the latest automatic card payment for the current invoice balance or installment failed,
     * in the same shape as a payment attempt's `last_payment_error`. Omitted while another payment
     * is resolving, when the payment is no longer due, or when a later attempt supersedes the
     * failure. Returned by `GET /v1/me/invoices/{invoice_id}`. Why a payment attempt failed: a
     * normalized `code`, a message, when it failed, and recovery guidance.
     */
    "last_payment_error"?: BuyerPaymentErrorSummary;
    /**
     * Late fees assessed on this invoice, each with its paid, waived, written-off, and outstanding
     * amounts. settlement_amounts.late_fee_money is their assessed total minus waivers. []
     * (Value): {@link BuyerInvoiceLateFee}. A charge assessed because an invoice payment is
     * overdue.
     */
    "late_fees": Array<BuyerInvoiceLateFee>;
    /**
     * Message to the customer, printed on the invoice and PDF. It cannot change after issue.
     * `null` when unset.
     */
    "memo": string | null;
    /**
     * The merchant's square icon, shown in browser tabs and compact headers. Returned by `GET
     * /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET
     * /v1/me/invoices` omits it. An image with its URL, size, and alt text.
     */
    "merchant_icon"?: Image;
    /** Merchant that owns this invoice. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * The merchant's logo. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice
     * checkout session result; `GET /v1/me/invoices` omits it. An image with its URL, size, and
     * alt text.
     */
    "merchant_logo"?: Image;
    /**
     * How the buyer can reach the merchant: the support email, phone, and URL the merchant set.
     * Omitted when the merchant set none. Returned by `GET /v1/me/invoices/{invoice_id}` and in
     * the invoice checkout session result; `GET /v1/me/invoices` omits it. The merchant's support
     * contact. Each field is omitted when the merchant has not set it.
     */
    "merchant_support"?: CheckoutMerchantSupport;
    /**
     * The order this invoice bills. Every invoice has one; quick pay creates it. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * When the invoice most recently became paid. Cleared when status leaves paid and set again on
     * a later paid transition. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "paid_at"?: string;
    /**
     * A payment option that costs the merchant less to accept for this invoice, with the estimated
     * savings. Present when the invoice's payment policy turns on `show_cost_comparison` and Flint
     * can compare the options. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice
     * checkout session result; `GET /v1/me/invoices` omits it. Compares two payment options on an
     * invoice and shows the estimated savings from the lower-cost option.
     */
    "payment_option_cost_comparison"?: InvoicePaymentOptionCostComparison;
    /**
     * Ways the buyer can pay this invoice online, including when the next scheduled payment
     * becomes due. Ineligible methods are omitted. Check buyer_actions to see whether the buyer
     * can pay now. Returned by `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout
     * session result; `GET /v1/me/invoices` omits it. [] enum: "card", "apple_pay", "google_pay",
     * "affirm", "ach_debit". [] (Value): string. Value enum: "card", "apple_pay", "google_pay",
     * "affirm", "ach_debit".
     */
    "payment_options"?: Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | (string & {})>;
    /**
     * The payment term captured on the draft, with its due date rule and late fee policy. Later
     * changes to the payment term don't affect this invoice. The payment terms saved on an
     * invoice: the term's name, version, due date calculation, and late fee policy.
     */
    "payment_terms_snapshot"?: InvoicePaymentTermsSnapshot;
    /**
     * The checkout session whose buyer placed this invoice's order on account. Null when you
     * created the invoice yourself. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "placing_checkout_session_id"?: string | null;
    /**
     * The buyer's purchase order number, printed on the invoice and PDF. It cannot change after
     * issue. `null` when unset.
     */
    "po_number": string | null;
    /**
     * The invoice pricing totals, frozen at issue. A draft previews the backing order. total_money
     * excludes late fees, which are in settlement_amounts.late_fee_money. The money totals for an
     * order or invoice: subtotal, discounts, charges, tax, requested tip, and total.
     */
    "pricing_amounts": PricingAmounts;
    /**
     * Where Flint emails the invoice and its reminders. Email delivery requires it at issue.
     * `null` when unset.
     */
    "recipient_email": string | null;
    /**
     * Your reference for the invoice, printed on the invoice and PDF. The buyer's purchase order
     * number goes in po_number. It cannot change after issue. `null` when unset.
     */
    "reference": string | null;
    /**
     * How much of the collected money has been refunded. It doesn't change status. Value enum:
     * "none", "partially_refunded", "refunded".
     */
    "refund_status": "none" | "partially_refunded" | "refunded" | (string & {});
    /**
     * Where the buyer sends offline payments, shown on the invoice. Defaults to the invoice
     * settings remit-to address. A postal address. Every address has country. Addresses Flint
     * checked as complete (customer and saved addresses, merchant, location, invoice, order
     * delivery destination, tax identity, fulfillment recipient and pickup addresses) always have
     * line1 and city, and US ones always have state and postal_code. Delivery quote destinations,
     * buyer locations and postal-code tax locations hold only what was provided, such as
     * postal_code and country.
     */
    "remit_to_address"?: Address;
    /**
     * The payment schedule, in schedule order. Always [] when the invoice has no schedule and is
     * collected in one balance. [] (Value): {@link InvoiceScheduleEntry}. One payment on an
     * invoice's payment schedule, such as a deposit, installment, or balance, with its due time,
     * amounts, and status.
     */
    "schedule_entries": Array<InvoiceScheduleEntry>;
    /**
     * When Flint will issue and deliver this draft. `null` when no issue is scheduled. Cleared
     * when the draft is issued or voided, or when you send null. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "scheduled_issue_at": string | null;
    /**
     * The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it
     * as written, without timezone conversion. `null` when unset. Format: date. Example:
     * "2026-08-02".
     */
    "service_date": string | null;
    /**
     * Payments, refunds, write-offs, allocated credit notes, late fees, and the remaining invoice
     * balance. The remaining balance equals pricing_amounts.total_money plus late_fee_money, minus
     * paid_money, credited_money, and written_off_money, floored at zero. It is 0 on paid,
     * credited, uncollectible, and voided invoices, and equals the invoice price on a draft.
     * Refunds and card chargebacks don't change it. Lost bank returns reopen the balance. The bill
     * settlement amounts plus credit notes, the amount due now, and late fees. Invoice paid_money
     * includes late-fee payments and excludes reversed payments. Refunds and card chargeback
     * losses do not reopen outstanding_money or reduce paid_money. net_collected_money is
     * paid_money minus refunded_money, never below zero. Money collected, returned, waived, and
     * still owed on a bill.
     */
    "settlement_amounts": InvoiceSettlementAmounts;
    /**
     * Whether Flint's hosted pages show the Powered by Flint mark for this merchant. `false` when
     * the merchant's agreement with Flint removes it. Returned by `GET
     * /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET
     * /v1/me/invoices` omits it.
     */
    "show_flint_mark"?: boolean;
    /**
     * The billing content of the invoice: line items, discounts, charges, tip, and tax, frozen at
     * issue. Invoice details captured at issue. Buyer views omit merchant exemption evidence
     * references.
     */
    "snapshot"?: BuyerInvoiceSnapshot;
    /**
     * Current invoice status. paid and credited close the current balance and can reopen to open
     * or partially_paid after a payment or credit allocation reversal; invoice.reopened reports
     * that change. An uncollectible invoice accepts manual recovery payments and becomes paid when
     * fully recovered; reversals restore the write-off. voided is final. Refunds change
     * refund_status without reopening the balance. An ACH bank return reverses paid_money and
     * reopens the balance. A lost card chargeback leaves paid_money, the balance, and status
     * unchanged; collecting it again requires a new invoice. Value enum: "open", "partially_paid",
     * "paid", "voided", "uncollectible", "credited".
     */
    "status": "open" | "partially_paid" | "paid" | "voided" | "uncollectible" | "credited" | (string & {});
    /**
     * The subscription the backing order belongs to, copied when the draft is created and never
     * changed. `null` when the order isn't part of a subscription. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id": string | null;
    /**
     * The theme Flint's hosted invoice page renders with, from your branding settings. Returned by
     * `GET /v1/me/invoices/{invoice_id}` and in the invoice checkout session result; `GET
     * /v1/me/invoices` omits it. Colors, corner radius, font family, and title that style a
     * checkout, taken from the session or link theme or the merchant's branding settings.
     */
    "theme"?: CheckoutTheme;
    /**
     * IANA time zone snapshot for invoice due dates, reminders, and late fee calendar days. Taken
     * from the merchant's timezone when the draft is written, or UTC when unset. Later merchant
     * changes do not alter this invoice's calendar.
     */
    "timezone"?: string;
    /** When the invoice last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current invoice version. Send this as expected_version when updating the draft. Format:
     * int64. minimum: 1.
     */
    "version": number;
    /**
     * When the buyer first opened the invoice through its hosted invoice link. Recorded on a
     * best-effort basis. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "viewed_at"?: string;
    /** When the invoice was voided. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "voided_at"?: string;
};
/** A charge assessed because an invoice payment is overdue. */
export type BuyerInvoiceLateFee = {
    /**
     * The assessed fee: the policy's fixed amount, or its percent of base_outstanding_money.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /** When the fee was assessed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "assessed_at": string;
    /**
     * The unpaid balance the fee was calculated from, excluding late fees, captured at assessment.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "base_outstanding_money": MoneyValue;
    /** Invoice that owns this late fee. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
    "invoice_id": string;
    /** Flint invoice late fee ID. Example: "inlf_01KEZF7C00NVR97MBH5AHR4W1X". */
    "invoice_late_fee_id": string;
    /**
     * The schedule entry this fee applies to. Absent on an invoice without a schedule, where the
     * fee applies to the whole invoice. Each invoice, or each entry, takes at most one fee, even
     * after a waiver. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
     */
    "invoice_schedule_entry_id"?: string;
    /**
     * The late fee policy from payment_terms_snapshot, copied when the fee was assessed. `null`
     * when no policy was captured. anyOf[1] (Value): {@link InvoiceLateFeePolicy}. A late fee for
     * overdue invoices: a fixed amount or a percentage, a grace period in days, and whether Flint
     * applies it automatically. anyOf[2] (Value): null.
     */
    "late_fee_policy": ((InvoiceLateFeePolicy) | (null) | (unknown));
    /**
     * What is still owed on this fee: amount_money - paid_money - waived_money -
     * written_off_money, never below zero. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "outstanding_money": MoneyValue;
    /**
     * Payments applied to this fee, minus reversed payments. Dispute losses don't reduce it.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "paid_money": MoneyValue;
    /**
     * When the fee was waived. Absent unless it was waived. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "waived_at"?: string;
    /**
     * The amount waived. A waiver removes the fee's whole outstanding amount at that time, so it
     * is less than amount_money when part of the fee was already paid. Monetary amount represented
     * as integer minor units plus an ISO 4217 currency code.
     */
    "waived_money": MoneyValue;
    /**
     * The part of this fee written off when the invoice was marked uncollectible. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "written_off_money": MoneyValue;
};
/** A page of `BuyerInvoice` objects. */
export type BuyerInvoiceListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerInvoice}. A bill issued to a customer.
     */
    "data": Array<BuyerInvoice>;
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
/** An attempt to collect payment for an invoice. */
export type BuyerInvoicePaymentAttempt = {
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
     * Why the payment failed. Present only when status is failed. Why a payment attempt failed: a
     * normalized `code`, a message, when it failed, and recovery guidance.
     */
    "last_payment_error"?: BuyerPaymentErrorSummary;
    /**
     * The payment intent behind this attempt. Absent until payment starts, such as a hosted
     * attempt the buyer hasn't paid yet. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * The payment option for this attempt, present when Flint can identify it. For older ACH debit
     * attempts, Flint uses the recorded rail. Value enum: "card", "apple_pay", "google_pay",
     * "affirm", "ach_debit".
     */
    "payment_option"?: "card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | (string & {});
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
     * When this attempt last changed. Duplicate payment notifications preserve this timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "updated_at": string;
};
/** A response containing `BuyerInvoice` data. */
export type BuyerInvoiceResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A bill issued to a
     * customer.
     */
    "data": BuyerInvoice;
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
/** Invoice details captured at issue. Buyer views omit merchant exemption evidence references. */
export type BuyerInvoiceSnapshot = {
    /**
     * Billing address captured on the invoice. Kept after the customer is deleted, because an
     * issued invoice must keep it. A postal address. Every address has country. Addresses Flint
     * checked as complete (customer and saved addresses, merchant, location, invoice, order
     * delivery destination, tax identity, fulfillment recipient and pickup addresses) always have
     * line1 and city, and US ones always have state and postal_code. Delivery quote destinations,
     * buyer locations and postal-code tax locations hold only what was provided, such as
     * postal_code and country.
     */
    "billing_address"?: Address;
    /** The backing order's buyer note, captured on the invoice. */
    "buyer_note"?: string;
    /**
     * Buyer tax identity captured on the invoice. Null when none was recorded. anyOf[1] (Value):
     * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit
     * notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for an EU,
     * GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other IDs do
     * not change tax treatment. Tax IDs are an owned collection in display order; replacing the
     * array requires the parent's expected_version. Existing entries retain their document_tax_id;
     * omit an entry to remove it, or omit its ID to add one. anyOf[2] (Value): null.
     */
    "buyer_tax_identity": ((TaxIdentity) | (null));
    /**
     * The backing order's service charges, frozen at issue. [] (Value): {@link OrderCharge}. An
     * additional charge applied to an order.
     */
    "charges"?: Array<OrderCharge>;
    /**
     * Buyer name captured on the invoice. Kept after the customer is deleted, because an issued
     * invoice must keep it.
     */
    "customer_display_name"?: string;
    /** Buyer email captured on the invoice. */
    "customer_email"?: string;
    /**
     * The discounts applied to the backing order, frozen at issue. [] (Value): {@link
     * InvoiceDiscount}. A discount applied to an invoice, with its source, the discount amount,
     * the amount actually applied, and any promotion.
     */
    "discounts"?: Array<InvoiceDiscount>;
    /**
     * The backing order's internal note, captured on the invoice. Merchant reads only; buyer reads
     * leave it out.
     */
    "internal_note"?: string;
    /**
     * The billed line items, frozen at issue. A draft previews the backing order's lines. []
     * (Value): {@link InvoiceLineItem}. A line item on an invoice.
     */
    "line_items"?: Array<InvoiceLineItem>;
    /**
     * Your business name as shown on the invoice. A draft shows your current name; issue freezes
     * it.
     */
    "merchant_display_name"?: string;
    /**
     * The tip requested on the backing order, frozen at issue. Absent when none was requested. A
     * tip requested on an invoice, set as a fixed amount or a percentage, with an optional name
     * and description.
     */
    "requested_tip"?: InvoiceTip;
    /**
     * Seller tax identity captured on the invoice. Null when none was recorded. anyOf[1] (Value):
     * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit
     * notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for an EU,
     * GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other IDs do
     * not change tax treatment. Tax IDs are an owned collection in display order; replacing the
     * array requires the parent's expected_version. Existing entries retain their document_tax_id;
     * omit an entry to remove it, or omit its ID to add one. anyOf[2] (Value): null.
     */
    "seller_tax_identity": ((TaxIdentity) | (null));
    /**
     * Tax jurisdiction rows for this invoice. A draft previews the backing order's current rows;
     * issue freezes them, and the API, hosted invoice, and PDF share the frozen rows. External tax
     * produces these rows, and so does automatic tax outside the US, one per national or
     * provincial tax. US automatic tax doesn't, so a US automatic-tax invoice reports its tax in
     * pricing_amounts and each line's tax_money. On a newly issued external-tax invoice, rows sum
     * to Invoice.pricing_amounts.tax_money, and rows with price_mode inclusive sum to
     * Invoice.pricing_amounts.inclusive_tax_money. A row's order_line_item_id matches the same
     * field on InvoiceLineItem; order_charge_id names a charge in charges. Always [] when no tax
     * rows apply. Some older external-tax invoices have no frozen rows. [] (Value): {@link
     * TaxBreakdown}. The tax calculated for one jurisdiction on an order, line item, or charge,
     * with the taxable amount, rate or flat amount, and tax.
     */
    "tax_breakdowns": Array<TaxBreakdown>;
    /**
     * VAT stated in the currency of the country that charges it, one entry per currency, frozen at
     * issue. EU member states require their national currency and the UK requires sterling. Each
     * entry gives the converted VAT, the converted taxable amount, and the rate with its source
     * and date. Present for VAT above zero charged by an EU member state or the UK; always []
     * otherwise, including reverse charge, invoices in that currency already, and invoices issued
     * before conversions were recorded. The invoice PDF prints the same figures. [] (Value):
     * {@link TaxCurrencyConversion}. VAT on an issued document converted into the currency of the
     * country whose VAT is charged.
     */
    "tax_currency_conversions": Array<TaxCurrencyConversion>;
    /**
     * Exemption assessment captured on this invoice, without the merchant's evidence reference.
     * Omitted when no assessment was recorded, including on older invoices. An exemption and a
     * reverse charge never apply to the same invoice: when an exemption applies, Flint calculates
     * no tax, so tax_reverse_charge is null. The recorded exemption assessment, without merchant
     * evidence references.
     */
    "tax_exemption"?: BuyerOrderTaxExemption;
    /**
     * The order's reverse charge, frozen when the invoice is issued: the buyer accounts for the
     * tax, and documents print "Reverse charge" with the buyer's tax ID. `null` when no reverse
     * charge applies, including when an exemption applies: Flint calculates no tax for an exempt
     * sale, so the two never appear on the same invoice. Drafts preview the order's current value.
     * anyOf[1] (Value): {@link TaxReverseCharge}. The buyer accounts for the tax under the reverse
     * charge. Rows that carry it have `taxability_reason` `reverse_charge` and no tax. anyOf[2]
     * (Value): null.
     */
    "tax_reverse_charge"?: ((TaxReverseCharge) | (null));
};
/** A license key issued to the current buyer. */
export type BuyerLicenseKey = {
    /** Maximum active installations. Null when activations are unlimited. Format: int32. */
    "activation_limit": number | null;
    /** Number of currently active installations. Format: int32. */
    "active_activation_count": number;
    /**
     * ID of the component in the order line's bundle_components that this key was issued for. Null
     * when the key belongs to a non-bundle order line or a subscription line. Example:
     * "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     */
    "bundle_component_id": string | null;
    /**
     * Whether the buyer can resend the license key email. The resend request checks cooldown and
     * deliverability. [] (Value): {@link BuyerAction}. One thing a buyer can do with an order,
     * subscription, invoice or return they read through /v1/me. Show the actions with is_required
     * as what needs the buyer's attention, and the first available action as the primary action on
     * the resource's page in your account.
     */
    "buyer_actions": Array<BuyerAction>;
    /** When the license key was issued. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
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
    /**
     * The full assigned key. Present only on list responses where Flint verified access to the
     * key.
     */
    "key"?: string;
    /** Last four characters of the assigned key. Null when the key is awaiting assignment. */
    "key_last4": string | null;
    /** Unique license key ID with the lk_ prefix. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
    "license_key_id": string;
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
/** A top-level child of a license key representing one of the buyer's installations. */
export type BuyerLicenseKeyActivation = {
    /**
     * Whether the buyer can release this activation. [] (Value): {@link BuyerAction}. One thing a
     * buyer can do with an order, subscription, invoice or return they read through /v1/me. Show
     * the actions with is_required as what needs the buyer's attention, and the first available
     * action as the primary action on the resource's page in your account.
     */
    "buyer_actions": Array<BuyerAction>;
    /** When the activation was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * When the activation was last checked, updated at most once an hour. Null when the activation
     * has never been checked. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "last_validated_at": string | null;
    /** The activation ID. Example: "lka_01KEZF7C00NZEZVCZW3SRDMHTZ". */
    "license_key_activation_id": string;
    /** The activated license key ID. Example: "lk_01KEZF7C000QD7VJ83G43V0NSN". */
    "license_key_id": string;
    /** The name supplied by the app. Null when erased. */
    "name": string | null;
    /** The product this installation can use. Example: "prod_01KEZF7C00BVSHCNWVH528HB66". */
    "product_id": string;
    /**
     * When the activation was released. Null when it is active. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "released_at": string | null;
    /** The activation state. Value enum: "active", "released". */
    "status": "active" | "released" | (string & {});
    /** The variant this installation can use. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX". */
    "variant_id": string;
};
/** A page of `BuyerLicenseKeyActivation` objects. */
export type BuyerLicenseKeyActivationListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerLicenseKeyActivation}. A top-level child of a license key representing one of the
     * buyer's installations.
     */
    "data": Array<BuyerLicenseKeyActivation>;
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
/** A response containing `BuyerLicenseKeyActivation` data. */
export type BuyerLicenseKeyActivationResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A top-level child of a
     * license key representing one of the buyer's installations.
     */
    "data": BuyerLicenseKeyActivation;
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
/** A page of `BuyerLicenseKey` objects. */
export type BuyerLicenseKeyListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerLicenseKey}. A license key issued to the current buyer.
     */
    "data": Array<BuyerLicenseKey>;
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
/** A response containing `BuyerLicenseKey` data. */
export type BuyerLicenseKeyResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A license key issued to
     * the current buyer.
     */
    "data": BuyerLicenseKey;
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
/** A customer's membership and points in a loyalty program. */
export type BuyerLoyaltyAccount = {
    /**
     * Why the account was archived. Null when the account is still open. Value enum: "merchant",
     * "customer_request", "customer_deleted", null.
     */
    "archived_reason": "merchant" | "customer_request" | "customer_deleted" | null | (string & {}) | null;
    /**
     * Spendable points. Subtract reserved_points from points_balance and use zero if the result is
     * negative. Format: int64. minimum: 0.
     */
    "available_points": number;
    /** When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /** When this account joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "enrolled_at": string;
    /**
     * When the latest earn or redemption posted. Null when neither has posted. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "last_activity_at": string | null;
    /**
     * The sum of earns and earn reversals, or zero if the sum is negative. Format: int64. minimum:
     * 0.
     */
    "lifetime_points": number;
    /**
     * The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
     */
    "loyalty_account_id": string;
    /**
     * The Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     */
    "loyalty_program_id": string;
    /**
     * The total points in the account, including reserved points. An earn reversal can leave a
     * negative balance. Format: int64.
     */
    "points_balance": number;
    /** Points held for payment in progress. Format: int64. minimum: 0. */
    "reserved_points": number;
    /** The account's enrollment status. Value enum: "active", "inactive", "archived". */
    "status": "active" | "inactive" | "archived" | (string & {});
    /** When the account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** A page of `BuyerLoyaltyAccount` objects. */
export type BuyerLoyaltyAccountListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerLoyaltyAccount}. A customer's membership and points in a loyalty program.
     */
    "data": Array<BuyerLoyaltyAccount>;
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
/** A response containing `BuyerLoyaltyAccount` data. */
export type BuyerLoyaltyAccountResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A customer's membership
     * and points in a loyalty program.
     */
    "data": BuyerLoyaltyAccount;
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
/** The earning rule details visible to buyers. */
export type BuyerLoyaltyEarningRule = ((BuyerLoyaltySpendEarningRule)
    | (BuyerLoyaltyOrderEarningRule)
    | (BuyerLoyaltyItemEarningRule)
    | (LoyaltyEnrollmentEarningRule)
    | (Record<string, unknown>));
/** The `item` variant of `BuyerLoyaltyEarningRule`. */
export type BuyerLoyaltyItemEarningRule = {
    /**
     * Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id,
     * or line_item.categories. A rule group is an object with exactly one nonempty all (AND) or
     * any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid.
     * Omit the field for no rules, or send null where the field is clearable. Responses list rules
     * before nested groups. Under any, a nested group containing only one rule reads back as that
     * rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal
     * scope. These deterministic normalizations stabilize after one round trip.
     * matched_items.subtotal sums the line items matched by the line_item.* rules in the same all
     * group, including its nested groups.
     */
    "item_rules": PromotionRuleGroup;
    /**
     * The owned rule ID. Omit on update to add a new rule. minLength: 1. pattern:
     * ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyer_01KEZF7C00DE33BV27G0AAT1KS".
     */
    "loyalty_earning_rule_id": string;
    /** Name shown to buyers. Null when the rule has no name. minLength: 1. maxLength: 255. */
    "name": string | null;
    /**
     * Number of points earned each time this rule awards points. Format: int64. minimum: 1.
     * maximum: 1000000.
     */
    "points": number;
    /**
     * When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@link
     * PromotionSchedule}. The time window in which an earning rule applies. anyOf[2] (Value):
     * null.
     */
    "schedule": ((PromotionSchedule) | (null));
    /** Selects how the rule earns points. Value enum: "item". */
    "type": "item" | (string & {});
};
/** The `order` variant of `BuyerLoyaltyEarningRule`. */
export type BuyerLoyaltyOrderEarningRule = {
    /**
     * The owned rule ID. Omit on update to add a new rule. minLength: 1. pattern:
     * ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyer_01KEZF7C00DE33BV27G0AAT1KS".
     */
    "loyalty_earning_rule_id": string;
    /** Name shown to buyers. Null when the rule has no name. minLength: 1. maxLength: 255. */
    "name": string | null;
    /**
     * Number of points earned each time this rule awards points. Format: int64. minimum: 1.
     * maximum: 1000000.
     */
    "points": number;
    /**
     * When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@link
     * PromotionSchedule}. The time window in which an earning rule applies. anyOf[2] (Value):
     * null.
     */
    "schedule": ((PromotionSchedule) | (null));
    /** Selects how the rule earns points. Value enum: "order". */
    "type": "order" | (string & {});
};
/** The merchant environment's rules and settings for earning and redeeming points. */
export type BuyerLoyaltyProgram = {
    /** When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Owned members of the program. The rules add together and are returned in ID order. The order
     * you send them in has no effect. maxItems: 20. [] (Value): {@link BuyerLoyaltyEarningRule}.
     * The earning rule details visible to buyers.
     */
    "earning_rules": Array<BuyerLoyaltyEarningRule>;
    /**
     * The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     */
    "loyalty_program_id": string;
    /** Name of the program shown to buyers. minLength: 1. maxLength: 255. */
    "name": string;
    /**
     * The singular and plural names of the program's points. The singular and plural names buyers
     * see for program points.
     */
    "points_name": LoyaltyPointsName;
    /**
     * Whether the program is active or paused. Paused programs have status inactive. Value enum:
     * "active", "inactive".
     */
    "status": "active" | "inactive" | (string & {});
    /** When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
};
/** A page of `BuyerLoyaltyProgram` objects. */
export type BuyerLoyaltyProgramListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerLoyaltyProgram}. The merchant environment's rules and settings for earning and
     * redeeming points.
     */
    "data": Array<BuyerLoyaltyProgram>;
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
/** A discount available in a program's catalog at a fixed points cost. */
export type BuyerLoyaltyReward = {
    /** When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Description shown to buyers. Null when no description is set. minLength: 1. maxLength: 500.
     */
    "description": string | null;
    /**
     * The deal. An order keeps a copy when it applies this reward. The discount buyers receive
     * when they redeem a reward.
     */
    "discount": LoyaltyRewardDiscount;
    /**
     * The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     */
    "loyalty_program_id": string;
    /**
     * The reward's Flint ID. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     */
    "loyalty_reward_id": string;
    /** Name shown in the catalog and on an order's discount line. minLength: 1. maxLength: 255. */
    "name": string;
    /** Number of points required for this reward. Format: int64. minimum: 1. maximum: 10000000. */
    "points_cost": number;
    /**
     * Whether the reward is active, paused, or archived. Value enum: "active", "inactive",
     * "archived".
     */
    "status": "active" | "inactive" | "archived" | (string & {});
    /** The reward's kind. Set on create. Value enum: "discount". */
    "type": "discount" | (string & {});
    /** When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** A page of `BuyerLoyaltyReward` objects. */
export type BuyerLoyaltyRewardListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerLoyaltyReward}. A discount available in a program's catalog at a fixed points cost.
     */
    "data": Array<BuyerLoyaltyReward>;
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
/** The `spend` variant of `BuyerLoyaltyEarningRule`. */
export type BuyerLoyaltySpendEarningRule = {
    /**
     * Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id,
     * or line_item.categories. Null when the rule has no additional conditions. anyOf[1] (Value):
     * {@link PromotionRuleGroup}. A rule group is an object with exactly one nonempty all (AND) or
     * any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid.
     * Omit the field for no rules, or send null where the field is clearable. Responses list rules
     * before nested groups. Under any, a nested group containing only one rule reads back as that
     * rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal
     * scope. These deterministic normalizations stabilize after one round trip.
     * matched_items.subtotal sums the line items matched by the line_item.* rules in the same all
     * group, including its nested groups. anyOf[2] (Value): null.
     */
    "item_rules": ((PromotionRuleGroup) | (null) | (unknown));
    /**
     * The owned rule ID. Omit on update to add a new rule. minLength: 1. pattern:
     * ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyer_01KEZF7C00DE33BV27G0AAT1KS".
     */
    "loyalty_earning_rule_id": string;
    /** Name shown to buyers. Null when the rule has no name. minLength: 1. maxLength: 255. */
    "name": string | null;
    /**
     * Number of points earned each time this rule awards points. Format: int64. minimum: 1.
     * maximum: 1000000.
     */
    "points": number;
    /**
     * When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@link
     * PromotionSchedule}. The time window in which an earning rule applies. anyOf[2] (Value):
     * null.
     */
    "schedule": ((PromotionSchedule) | (null));
    /**
     * Replaced as a whole: send the amount and currency. Each full unit of this spend earns the
     * rule's points. amount (Required): integer string. Amount in cents required to earn one
     * increment of points. Use an integer string (decimal digits), not a floating-point number.
     * Format: int64. minimum: 1. currency (Required): string. Uses ISO 4217 currency codes. Value
     * enum: "USD".
     */
    "spend_money": {
        /**
         * Amount in cents required to earn one increment of points. Use an integer string (decimal
         * digits), not a floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}`;
        /** Uses ISO 4217 currency codes. Value enum: "USD". */
        "currency": "USD" | (string & {});
    };
    /** Selects how the rule earns points. Value enum: "spend". */
    "type": "spend" | (string & {});
};
/** An immutable signed change to a loyalty account's points balance. */
export type BuyerLoyaltyTransaction = {
    /** When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /** Description shown to the buyer. Null when no description is recorded. maxLength: 255. */
    "description": string | null;
    /**
     * Points per earning rule for program earns and earn reversals. Null when no program earning
     * rules contributed to the posting. [] (Value): {@link LoyaltyTransactionEarning}. The points
     * contributed by one earning rule.
     */
    "earnings": Array<LoyaltyTransactionEarning> | null;
    /**
     * The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
     */
    "loyalty_account_id": string;
    /**
     * The Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     */
    "loyalty_program_id": string;
    /**
     * The related reward ID for a redemption or redemption reversal. Null when the posting has no
     * associated reward. The reward must belong to the account's program. pattern:
     * ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     */
    "loyalty_reward_id": string | null;
    /**
     * The Flint ID of the transaction. pattern: ^lyt_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lyt_01KEZF7C00T5DD31YDX4MD4FSK".
     */
    "loyalty_transaction_id": string;
    /**
     * The related order ID. Null when the posting has no associated order. On an API posting this
     * labels the transaction without affecting order earning. pattern:
     * ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string | null;
    /** Whether Flint or an API caller posted this entry. Value enum: "program", "api". */
    "origin": "program" | "api" | (string & {});
    /** The signed change to the account's balance. Always nonzero. Format: int64. */
    "points": number;
    /**
     * Why points were added or removed. Value enum: "earn", "earn_reversal", "redeem",
     * "redeem_reversal", "adjustment", "forfeiture".
     */
    "transaction_type": "earn"
        | "earn_reversal"
        | "redeem"
        | "redeem_reversal"
        | "adjustment"
        | "forfeiture"
        | (string & {});
};
/** A page of `BuyerLoyaltyTransaction` objects. */
export type BuyerLoyaltyTransactionListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerLoyaltyTransaction}. An immutable signed change to a loyalty account's points balance.
     */
    "data": Array<BuyerLoyaltyTransaction>;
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
/** A customer's purchase and its payment and fulfillment progress. */
export type BuyerOrder = {
    /**
     * The payment attempt currently collecting this order. Omitted when no attempt is active or
     * its collection surface belongs to another caller. An attempt to pay an order.
     */
    "active_payment_attempt"?: BuyerOrderPaymentAttempt;
    /**
     * The amounts authorized and still capturable on the order's payments. The amounts authorized
     * and still capturable on an order's payments, with the authorization expiry.
     */
    "authorization_amounts"?: OrderAuthorizationAmounts;
    /**
     * Spendable cards linked to the customer authorized to use store credit in this checkout.
     * Available with the headless checkout token for a merchant-named customer or a credential
     * issued by checkout email confirmation. Omitted when no credit is available. [] (Value):
     * {@link OrderGiftCardSelection}. A gift card available to pay an order, with its available
     * balance and the last four characters of its code.
     */
    "available_store_credit"?: Array<OrderGiftCardSelection>;
    /**
     * What the buyer can do with the order, in this order: start_return, then resend_receipt. A
     * buyer's read through a customer session on /v1/me, or Flint's buyer account, lists both
     * every time. Order and delivery selection responses omit this field, including for checkout
     * credentials. A list of orders leaves start_return out, since only a read of one order checks
     * return eligibility. start_return is due when the last open return window ends. Example: [].
     * [] (Value): {@link BuyerAction}. One thing a buyer can do with an order, subscription,
     * invoice or return they read through /v1/me. Show the actions with is_required as what needs
     * the buyer's attention, and the first available action as the primary action on the
     * resource's page in your account.
     */
    "buyer_actions": Array<BuyerAction>;
    /**
     * Email and phone saved when payment started, from the pay request or checkout session. After
     * payment, Flint can fill an empty phone field on the linked customer and can also fill an
     * empty email field for checkout sessions. Buyer contact supplied with payment or saved during
     * checkout.
     */
    "buyer_contact"?: CheckoutBuyerContact;
    /** A note to the buyer. */
    "buyer_note"?: string;
    /**
     * Charges added to the order, such as delivery or service fees, each with its applied amount,
     * tax, and refunded amount. [] (Value): {@link BuyerOrderCharge}. An additional charge applied
     * to an order.
     */
    "charges": Array<BuyerOrderCharge>;
    /**
     * IDs of the checkout sessions opened for this order. [] (Value): string. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "checkout_session_ids": Array<string>;
    /**
     * When the order last closed. Present exactly when status is closed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "closed_at"?: string;
    /**
     * Why the order closed. Present exactly when status is closed. Flint returns other for an
     * unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
     * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
     * "return_resolution_canceled", "other".
     */
    "closed_reason"?: "invoice_voided"
        | "paid"
        | "closed_by_merchant"
        | "checkout_expired"
        | "written_off"
        | "superseded"
        | "return_resolution_canceled"
        | "other"
        | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** ID of the customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id"?: string;
    /**
     * Promotions accepted at subscription signup. They attach when the subscription is provisioned
     * and first discount its first charged cycle. They do not discount this order and are separate
     * from discounts and order totals. Always present; empty when no promotions are deferred. []
     * (Value): {@link DeferredPromotion}. A promotion accepted at subscription signup for the
     * subscription's first charged cycle. It does not discount the signup order.
     */
    "deferred_promotions": Array<DeferredPromotion>;
    /**
     * Method, type and recipient of governing_delivery_selection_id. The address remains in
     * delivery_destination. Omitted when no shipment or local-delivery selection governs the
     * order. Method, type and recipient of governing_delivery_selection_id. delivery_destination
     * contains the resolved address. These values describe the same selection.
     */
    "delivery"?: OrderDeliverySummary;
    /**
     * The shipment or local-delivery destination committed for this order. Payment freezes this
     * value; fulfillment recipient changes do not replace it. Omitted for a checkout session
     * credential that doesn't act for the customer the buyer verified. Where an order is
     * delivered: the address, the recipient, and where the destination came from.
     */
    "delivery_destination"?: OrderDeliveryDestination;
    /**
     * Discounts applied to the order, each with its amount, status, and the line items and charges
     * it covers. [] (Value): {@link OrderDiscount}. A discount applied to an order, with its
     * amount, status, and the line items and charges it covers. It comes from a manual discount or
     * a promotion.
     */
    "discounts": Array<OrderDiscount>;
    /**
     * Aggregate progress across the order's fulfillment quantities. Units refunded before handoff
     * are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed".
     */
    "fulfillment_status"?: "not_fulfilled"
        | "partially_fulfilled"
        | "fulfilled"
        | "canceled"
        | "not_applicable"
        | "closed"
        | (string & {});
    /**
     * Fulfillments created for the order, each covering a set of its line items. [] (Value):
     * {@link BuyerFulfillment}. Work required to deliver an order's items.
     */
    "fulfillments": Array<BuyerFulfillment>;
    /**
     * An estimate of how the order balance splits between gift cards and the payment processor. An
     * estimate of how an order total splits between gift cards and the payment processor, and
     * whether gift cards can pay it.
     */
    "gift_card_estimate"?: OrderGiftCardEstimate;
    /**
     * The gift card redemptions applied to the order's payments. [] (Value): {@link
     * OrderGiftCardSettlement}. A gift card redemption applied to an order payment, with the
     * amount, tip, and gift card.
     */
    "gift_card_settlements": Array<OrderGiftCardSettlement>;
    /**
     * Whether gift cards can pay for this order now. Gift cards pay only USD orders that still
     * accept changes, are not subscription purchases, and whose merchant has at least one gift
     * card that is not closed in this environment. Gift cards cannot fund gift card purchases;
     * this is false when those purchases leave no amount eligible for gift card tender. Recomputed
     * on each read; a spent but open card still counts.
     */
    "gift_card_tender_enabled": boolean;
    /**
     * Gift cards available to pay the order, with each card's available balance. [] (Value):
     * {@link OrderGiftCardSelection}. A gift card available to pay an order, with its available
     * balance and the last four characters of its code.
     */
    "gift_cards": Array<OrderGiftCardSelection>;
    /**
     * ID of the delivery selection that governs this order, including pickup choices without a
     * delivery destination: the checkout's provisional selection before payment, and the selection
     * a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}.
     * Null when no selection governs the order. While set, change the destination through the
     * delivery selection. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     */
    "governing_delivery_selection_id": string | null;
    /**
     * Whether any quantity is still waiting for handoff. True when fulfillment_status is
     * not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment,
     * pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked,
     * packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups,
     * dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show
     * fulfillments count only through quantity they release. This field is computed at read time
     * and is independent of payment status.
     */
    "has_unshipped_quantity"?: boolean;
    /**
     * The invoice associated with this order. Null when the order has no linked invoice. A
     * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
     * subscription renewal resumes payment on its order after stock becomes available. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     */
    "invoice_id": string | null;
    /**
     * Whether the order is on payment terms: its invoice is issued, has a balance, and was due
     * after the day it was issued. Fulfillment does not wait for payment while this is true. It
     * follows the invoice, so it changes without advancing the order's `version`. `false` for an
     * order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice
     * that is paid, credited or written off.
     */
    "is_on_payment_terms": boolean;
    /**
     * Items the order sells, each with its pricing, tax, and fulfillment quantities. [] (Value):
     * {@link BuyerOrderLineItem}. An item purchased in an order.
     */
    "line_items": Array<BuyerOrderLineItem>;
    /**
     * Loyalty for an active program or a recorded earning decision. Null when there is neither an
     * active program nor a recorded decision, or when loyalty data is temporarily unavailable.
     * Points can change without advancing the order version. Order webhooks omit this field. Read
     * the order for current points, or use loyalty_transaction.created and loyalty_account.updated
     * to follow postings. anyOf[1] (Value): {@link OrderLoyalty}. Loyalty points earned or
     * estimated for this order. Example:
     * {"can_apply_reward":true,"earned_points":null,"estimated_points":42,"loyalty_program_id":"lyp_01KEZF7C0083JRQXG1X4BTTXX3","points_name":{"plural":"beans","singular":"bean"}}.
     * anyOf[2] (Value): null.
     */
    "loyalty"?: ((OrderLoyalty) | (null));
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Unique identifier for this order, prefixed `ord_`. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /** Human-readable order number for receipts and merchant reference. */
    "order_number"?: string;
    /**
     * How the order was created. invoice means a Quick Pay invoice created the order; attaching an
     * invoice to an existing order preserves its origin. Value enum: "virtual_terminal",
     * "payment_link", "shop", "checkout", "api", "subscription", "invoice".
     */
    "origin"?: "virtual_terminal"
        | "payment_link"
        | "shop"
        | "checkout"
        | "api"
        | "subscription"
        | "invoice"
        | (string & {});
    /**
     * When the current paid state began, including a final capture that releases the remaining
     * balance. A reversal that reopens the order clears this timestamp. `null` when
     * `payment_status` isn't `paid`, including an order whose balance was written off without
     * being paid. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "paid_at": string | null;
    /**
     * Payment options and collection instructions for the order's outstanding balance. Omitted
     * when collection is unavailable to this caller. What a client needs to collect payment for a
     * buyer's order. The `stripe` field holds the Stripe values.
     */
    "payment_collection"?: BuyerPaymentCollection;
    /**
     * IDs of the payment intents created to collect this order. [] (Value): string. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_ids": Array<string>;
    /**
     * Payment link that created this order or started the subscription it renews. Absent for other
     * orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example:
     * "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     */
    "payment_link_id"?: string;
    /**
     * Collection progress. Reversing a recorded invoice payment can move this back to unpaid or
     * partially_paid. An invoice write-off also completes collection without receiving the
     * written-off amount. Value enum: "unpaid", "partially_paid", "paid".
     */
    "payment_status": "unpaid" | "partially_paid" | "paid" | (string & {});
    /**
     * When the buyer placed this order on account at checkout. Null when it was not placed on
     * account. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "placed_on_account_at"?: string | null;
    /**
     * Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order.
     * Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "prepayment_order_id": string | null;
    /**
     * The order's money totals: subtotal, discounts, charges, tax, requested tip, and total. The
     * money totals for an order or invoice: subtotal, discounts, charges, tax, requested tip, and
     * total.
     */
    "pricing_amounts": PricingAmounts;
    /**
     * IDs of the refunds that name this order. This includes refunds Flint makes to return a
     * payment it couldn't accept (`reason` `payment_returned`), which never count toward
     * `refund_status` or the order's refunded amounts. [] (Value): string. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_ids": Array<string>;
    /**
     * Refund progress for collected money. Refunds with `reason` `payment_returned` return money
     * the order never received and don't count. Value enum: "none", "partially_refunded",
     * "refunded".
     */
    "refund_status": "none" | "partially_refunded" | "refunded" | (string & {});
    /**
     * Value applied to this order from items the buyer returned, such as an exchange's replacement
     * order. Included in settlement_amounts.paid_money. [] (Value): {@link
     * OrderReturnCreditSettlement}. A return credit applied to an order payment, with the amount
     * and the return and resolution it came from.
     */
    "return_credit_settlements": Array<OrderReturnCreditSettlement>;
    /**
     * ID of the return resolution that created this order as a replacement. Omitted for orders a
     * return did not create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "return_resolution_id"?: string;
    /**
     * How much of the order has been paid, refunded, credited, written off, and settled as tips,
     * and what is still outstanding. Order settlement amounts with the net dispute loss available
     * to eligible buyer credentials. The bill settlement amounts plus order overpayments, settled
     * tips, debt discharged by final capture, and value order edits removed. Money collected,
     * returned, waived, and still owed on a bill.
     */
    "settlement_amounts": OrderSettlementDetails;
    /**
     * Instructions for saving a payment method for a subscription order. Omitted when setup is
     * unavailable. Client guidance for saving a payment method on the merchant's connected
     * account.
     */
    "setup_collection"?: BuyerSetupCollection;
    /** ID of the shop that started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". */
    "shop_id"?: string;
    /**
     * Whether the order still accepts changes and new payments. An order closed as paid reopens if
     * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
     * fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value
     * enum: "open", "closed".
     */
    "status": "open" | "closed" | (string & {});
    /**
     * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and
     * skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
     */
    "subscription_cycle"?: number;
    /**
     * Time the subscriber changed delivery after this paid renewal was prepared. The order keeps
     * its committed destination until you correct it or refund and replace it. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "subscription_delivery_changed_at"?: string;
    /**
     * Position of this delivery among the deliveries one charge paid for, starting at 2. Null when
     * this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
     */
    "subscription_delivery_number": number | null;
    /**
     * ID of the subscription this order bills. Absent on an order that isn't from a subscription.
     * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id"?: string;
    /**
     * ID of the subscription plan this order bills. Absent on an order that isn't from a
     * subscription. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id"?: string;
    /**
     * The order's tax state: whether tax is enabled, its status, location, exemption, and
     * per-jurisdiction rows. Tax details on a buyer's order: whether tax is enabled, its mode and
     * status, location, exemption, and tax breakdowns.
     */
    "tax": BuyerOrderTax;
    /**
     * Event and tickets this order sold through an event payment link. Absent on other orders.
     * Event details for a ticketed order: name, location, start time, time zone, and the tickets
     * issued.
     */
    "ticketed_event"?: TicketedEvent;
    /**
     * Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared
     * before payment stays listed as canceled. [] (Value): {@link BuyerTip}. A tip on a buyer's
     * order, with its requested, effective, settled, and refunded amounts and how it was allocated
     * to payments.
     */
    "tips": Array<BuyerTip>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Order version for optimistic concurrency. Send this value as the expected version when
     * changing the order. Increases with every change to the order. Ignore an order webhook
     * snapshot whose version is lower than one you have already applied. Format: int64.
     */
    "version": number;
};
/** An additional charge applied to an order. */
export type BuyerOrderCharge = {
    /**
     * Fixed charge amount before charge discounts and tax. Percentage charges use percent instead.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money"?: MoneyValue;
    /**
     * Resolved charge amount after charge discounts and before additive tax. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "applied_money": MoneyValue;
    /**
     * The amount a percent charge is calculated from. Value enum: "subtotal_pre_discount",
     * "subtotal_post_discount".
     */
    "calculation_basis"?: "subtotal_pre_discount" | "subtotal_post_discount" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** Optional description of the charge. */
    "description"?: string;
    /**
     * ID of the fulfillment this charge belongs to, such as a shipping fee on its shipment.
     * Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T".
     */
    "fulfillment_id"?: string;
    /** What the buyer sees for this charge at checkout and on receipts. */
    "name": string;
    /**
     * Unique identifier for this order charge, prefixed `och_`. Example:
     * "och_01KEZF7C00XX8AKACP0GHKFWWT".
     */
    "order_charge_id": string;
    /**
     * Order that owns this charge, including the source order of an invoice snapshot. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * Percentage points of the base `calculation_basis` names, such as `3` for 3%. Fixed charges
     * use `amount_money` instead. multipleOf: 0.0001.
     */
    "percent"?: number;
    /**
     * Charge amount already refunded. Monetary amount represented as integer minor units plus an
     * ISO 4217 currency code.
     */
    "refunded_money": MoneyValue;
    /**
     * How tax applies to this charge. Tax settings for an order charge calculated by Flint or
     * supplied by you, including the charge's tax category and whether it is taxable.
     */
    "tax"?: OrderCalculatedChargeTax;
    /**
     * Tax calculated for the charge, including any tax already included in its price. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "tax_money": MoneyValue;
    /**
     * Applied charge amount plus tax that is not already included in the price. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "total_money": MoneyValue;
    /**
     * What the charge is for. It classifies the charge in reporting and sets its default tax
     * category. Value enum: "service_fee", "delivery_fee", "shipping_fee", "handling_fee",
     * "packaging_fee", "small_order_fee", "service_area_fee", "setup_fee", "installation_fee",
     * "cleaning_fee", "booking_fee", "reservation_fee", "ticket_fee", "fulfillment_fee",
     * "restocking_fee", "rush_fee", "other".
     */
    "type": "service_fee"
        | "delivery_fee"
        | "shipping_fee"
        | "handling_fee"
        | "packaging_fee"
        | "small_order_fee"
        | "service_area_fee"
        | "setup_fee"
        | "installation_fee"
        | "cleaning_fee"
        | "booking_fee"
        | "reservation_fee"
        | "ticket_fee"
        | "fulfillment_fee"
        | "restocking_fee"
        | "rush_fee"
        | "other"
        | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
};
/** An item purchased in an order. */
export type BuyerOrderLineItem = ({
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
     * Sum of the line item's modifier totals. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code.
     */
    "modifier_total_money": MoneyValue;
    /**
     * Modifiers selected on the line, with their prices. [] (Value): {@link
     * BuyerOrderLineItemModifier}. A modifier selected on an order line item.
     */
    "modifiers": Array<BuyerOrderLineItemModifier>;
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
/** A modifier selected on an order line item. */
export type BuyerOrderLineItemModifier = {
    /** Name of the modifier group recorded when this selection was added to the order line item. */
    "modifier_group_name": string;
    /**
     * Identifier of the selected catalog modifier. If its group is owned by a modifier set
     * (source: inline), read the group through GET /v1/modifier-sets/{modifier_set_id};
     * /v1/modifier-groups doesn't return it. Example: "mod_01KEZF7C00SAWDZBQJX5H0XW1S".
     */
    "modifier_id"?: string;
    /** Name of the selected modifier recorded on the order line item. */
    "name": string;
    /**
     * Stable identifier of the selected modifier on this order line item. Example:
     * "olim_01KEZF7C00YP0WSZGRAD25EB1Z".
     */
    "order_line_item_modifier_id": string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity": number;
    /** Whether this selection appears in fulfillment details, recorded when selected. */
    "show_on_fulfillment": boolean;
    /** Whether this selection appears on buyer receipts, recorded when selected. */
    "show_on_receipt": boolean;
    /**
     * Whether the selection is a catalog list modifier or buyer-entered text. Value enum:
     * "catalog_modifier", "text".
     */
    "source_type": "catalog_modifier" | "text" | (string & {});
    /**
     * Selected text group and buyer-entered value. Read an inline text group through its owning
     * modifier set. Text a buyer entered for a text modifier group on an order line item.
     */
    "text"?: TextModifierRequest;
    /** Buyer-entered text recorded for a text modifier selection. */
    "text_value"?: string;
    /**
     * Total price this selection adds to the line: `unit_price_delta_money` times the selection's
     * `quantity` times the line item's `quantity`. Always 0 for text selections. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "total_money": MoneyValue;
    /**
     * Amount added to the item's unit price for each unit of this selection, recorded when
     * selected. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "unit_price_delta_money": MoneyValue;
};
/** A page of `BuyerOrder` objects. */
export type BuyerOrderListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerOrder}. A customer's purchase and its payment and fulfillment progress.
     */
    "data": Array<BuyerOrder>;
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
/** An attempt to pay an order. */
export type BuyerOrderPaymentAttempt = {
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
    /** Null when read from a buyer route. */
    "idempotency_key": null;
    /**
     * Whether the attempt can continue through PayOrder with action: resume and this
     * order_payment_attempt_id after any pending client action is complete. If false, check status
     * before starting another payment; the attempt may still be in progress.
     */
    "is_resumable": boolean;
    /**
     * The concluded failure of a payment leg that failed this attempt. Absent for non-payment
     * failures. Why a payment attempt failed: a normalized `code`, a message, when it failed, and
     * recovery guidance.
     */
    "last_payment_error"?: BuyerPaymentErrorSummary;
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
     * BuyerPaymentAttemptPaymentIntent}. The payment intent behind an order payment attempt, with
     * its status, amounts, authorization expiry, and last payment error.
     */
    "payment_intents": Array<BuyerPaymentAttemptPaymentIntent>;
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
};
/** A response containing `BuyerOrder` data. */
export type BuyerOrderResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A customer's purchase
     * and its payment and fulfillment progress.
     */
    "data": BuyerOrder;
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
/**
 * Tax details on a buyer's order: whether tax is enabled, its mode and status, location,
 * exemption, and tax breakdowns.
 */
export type BuyerOrderTax = {
    /**
     * Identifies which automatic tax behavior applies to this order. connected means the account's
     * tax connection calculated it. standard marks an order calculated before automatic tax
     * required a tax connection. Value enum: "standard", "connected".
     */
    "automatic_profile"?: "standard" | "connected" | (string & {});
    /**
     * How you can give Flint a tax location while `status` is `requires_location`. `provided`
     * means send `tax.location`. [] (Value): string.
     */
    "available_location_inputs"?: Array<string>;
    /**
     * Where the order's external tax components come from: `provided` when you send them, or
     * `callback` when Flint asks your selected tax calculation callback. Returned only while tax
     * is enabled in external mode; absent for automatic tax and when tax is off. Value enum:
     * "provided", "callback".
     */
    "components_source"?: "provided" | "callback" | (string & {});
    /**
     * The percentage tax template for checkout-generated delivery charges, including paid pickup.
     * Returned only when tax is enabled in external mode with `components_source` `provided` and a
     * template is set. Existing charges retain their own tax.calculation. A percentage tax
     * template for the delivery charges checkout generates, including paid pickup: whether the
     * charge includes the tax, and the tax components. Allowed only on orders that use external
     * tax.
     */
    "delivery_charge_calculation"?: DeliveryChargeTaxCalculationRequest;
    /** Whether Flint calculates tax for the order. When `false`, `status` is `not_required`. */
    "enabled": boolean;
    /**
     * The exemption assessment recorded for this sale, when one exists. Frozen when tax commits;
     * older snapshots omit details that were never recorded. The recorded exemption assessment,
     * without merchant evidence references.
     */
    "exemption"?: BuyerOrderTaxExemption;
    /**
     * The order's tax location, once one is established. Flint taxes items and charges without a
     * fulfillment destination of their own there. Omitted when every taxable item and charge is
     * taxed at its own fulfillment destination and those destinations differ, unless you provided
     * one. The location used to calculate tax on a buyer's order, and where its address came from.
     */
    "location"?: BuyerOrderTaxLocation;
    /**
     * Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`). Value enum:
     * "automatic", "external".
     */
    "mode": "automatic" | "external" | (string & {});
    /**
     * Whether the order's prices include tax (`inclusive`) or tax is added to them (`additive`).
     * Present on every order Flint renders after 2026-10-20; a response replayed for an idempotent
     * retry of an earlier request omits it. Each line item and charge also states its own mode in
     * `tax.calculation.price_mode`, which decides that item's tax. Value enum: "additive",
     * "inclusive".
     */
    "price_mode"?: "additive" | "inclusive" | (string & {});
    /**
     * Set when the buyer accounts for the tax: automatic tax got a reverse-charge result for the
     * customer's tax ID, or an external component sent `taxability_reason` `reverse_charge`. Its
     * rows carry no tax. Invoices freeze it. `null` when no reverse charge applies. anyOf[1]
     * (Value): {@link TaxReverseCharge}. The buyer accounts for the tax under the reverse charge.
     * Rows that carry it have `taxability_reason` `reverse_charge` and no tax. anyOf[2] (Value):
     * null.
     */
    "reverse_charge"?: ((TaxReverseCharge) | (null));
    /**
     * Whether the order's tax is ready. Payment requires `calculated`, `exempt`, or
     * `not_required`. Value enum: "not_required", "requires_location", "calculated", "exempt",
     * "incomplete".
     */
    "status": "not_required" | "requires_location" | "calculated" | "exempt" | "incomplete" | (string & {});
    /**
     * Read-only. Present only when automatic tax limits the countries this order can be taxed in.
     * Lists the sorted ISO 3166-1 alpha-2 countries it accepts. Empty when automatic tax can't
     * calculate the order anywhere until its setup is fixed. Omitted when automatic tax accepts
     * every country. [] (Value): string.
     */
    "supported_countries"?: Array<string>;
    /**
     * One row per jurisdiction for each line item and charge, plus any flat order taxes. External
     * tax always produces rows. Automatic tax produces rows outside the US, one per national or
     * provincial tax; US automatic tax doesn't produce rows. [] (Value): {@link TaxBreakdown}. The
     * tax calculated for one jurisdiction on an order, line item, or charge, with the taxable
     * amount, rate or flat amount, and tax.
     */
    "tax_breakdowns"?: Array<TaxBreakdown>;
};
/** The recorded exemption assessment, without merchant evidence references. */
export type BuyerOrderTaxExemption = {
    /** Certificate number recorded at assessment. Omitted when none was recorded. */
    "certificate_number"?: string;
    /**
     * Jurisdictions covered by the exemption at assessment. Omitted when no coverage was recorded.
     * Replaced as a whole: send every field you want to keep. Covers all US states or an explicit
     * list of US states and DC.
     */
    "coverage"?: CustomerTaxExemptionCoverage;
    /**
     * ID of the customer the exemption was assessed from, when one was linked. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Customer exemption record used for this assessment. Omitted for blanket flags, order
     * declarations, and older snapshots. Example: "ctex_01KEZF7C009N0YTK0NMWP1XZPW".
     */
    "customer_tax_exemption_id"?: string;
    /**
     * Last day of the selected record's exemption, inclusive. Omitted when no end date was
     * recorded. Format: date. Example: "2026-08-02".
     */
    "end_date"?: string;
    /**
     * Exemption reason recorded at assessment. Omitted when no reason was recorded. Value enum:
     * "federal_government", "state_or_local_government", "tribal_government", "foreign_diplomat",
     * "charitable_organization", "religious_organization", "educational_organization", "resale",
     * "agricultural_production", "industrial_production", "direct_pay_permit", "direct_mail",
     * "other".
     */
    "reason"?: "federal_government"
        | "state_or_local_government"
        | "tribal_government"
        | "foreign_diplomat"
        | "charitable_organization"
        | "religious_organization"
        | "educational_organization"
        | "resale"
        | "agricultural_production"
        | "industrial_production"
        | "direct_pay_permit"
        | "direct_mail"
        | "other"
        | (string & {});
    /**
     * The source of the tax exemption assessment. Omitted when the source has not been
     * established. Value enum: "none", "customer", "order".
     */
    "source"?: "none" | "customer" | "order" | (string & {});
    /**
     * First day of the selected record's exemption, inclusive. Omitted when no date was recorded.
     * Format: date. Example: "2026-08-02".
     */
    "start_date"?: string;
    /**
     * Whether an exemption applied to this sale. An exempt sale has zero tax and taxability_reason
     * customer_exempt.
     */
    "tax_exempt": boolean;
};
/** The location used to calculate tax on a buyer's order, and where its address came from. */
export type BuyerOrderTaxLocation = {
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified. A postal address. Every address has country. Addresses Flint checked as complete
     * (customer and saved addresses, merchant, location, invoice, order delivery destination, tax
     * identity, fulfillment recipient and pickup addresses) always have line1 and city, and US
     * ones always have state and postal_code. Delivery quote destinations, buyer locations and
     * postal-code tax locations hold only what was provided, such as postal_code and country.
     */
    "address"?: Address;
    /**
     * Where the tax address came from. Value enum: "provided", "fulfillment", "customer",
     * "location", "merchant".
     */
    "address_source": "provided" | "fulfillment" | "customer" | "location" | "merchant" | (string & {});
    /**
     * The kind of address Flint used to calculate tax. Value enum: "postal_code", "tax_address",
     * "billing_address", "shipping_address", "business_address".
     */
    "address_type": "postal_code"
        | "tax_address"
        | "billing_address"
        | "shipping_address"
        | "business_address"
        | (string & {});
    /**
     * ID of the customer whose saved address Flint used, when `address_source` is `customer`.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * ID of the fulfillment whose shipping address Flint used. Absent when the address is the
     * order's `delivery_destination`. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T".
     */
    "fulfillment_id"?: string;
};
/** A package within a shipment. */
export type BuyerPackage = {
    /** Carrier transporting the package. */
    "carrier"?: string;
    /** Creation timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** Package delivery timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "delivered_at"?: string;
    /**
     * Physical length, width, and height of the package. Package or item dimensions as `length`,
     * `width`, and `height` in the given `unit`.
     */
    "dimensions"?: Dimensions;
    /**
     * When the carrier or merchant expects this package to arrive. Null when no estimate is set.
     * Retained after delivery as history. This estimate is separate from the fulfillment's
     * promised shipment window. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | null;
    /** Fulfillment whose items are in the package. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T". */
    "fulfillment_id": string;
    /**
     * Order line quantities allocated to this outbound package. Present when the package has
     * items. [] (Value): {@link BuyerPackageItem}. An order line quantity allocated to this
     * package.
     */
    "items"?: Array<BuyerPackageItem>;
    /**
     * Return-label URL supplied by the merchant's integration. Included for return packages;
     * omitted for outbound packages. Omitted for a checkout session credential that doesn't act
     * for the customer the buyer verified.
     */
    "label_url"?: string;
    /** Order whose items are in the package. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /** Stable identifier of the package. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". */
    "package_id": string;
    /**
     * Return this package belongs to. Present only on packages of return shipments. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id"?: string;
    /**
     * Return line quantities allocated to this parcel. Present only on packages of return
     * shipments. [] (Value): {@link ReturnHandoffRequirementLineItem}. A return line and the
     * quantity placed in a return shipment or package.
     */
    "return_line_items"?: Array<ReturnHandoffRequirementLineItem>;
    /** Carrier service used for the package. */
    "service_code"?: string;
    /** Shipment carrying this package. Example: "shp_01KEZF7C00Q2AFXWXHMCDR3F68". */
    "shipment_id": string;
    /** Package handoff timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "shipped_at"?: string;
    /**
     * Current package lifecycle state. Package states are the source used to derive shipment
     * status. - `created`: The package record exists but has not been packed or handed off. -
     * `packed`: The package is packed and awaiting carrier handoff. - `shipped`: The package was
     * handed to the carrier. - `in_transit`: The carrier is moving the package through its
     * network. - `out_for_delivery`: The package is on its final delivery route. - `delivered`:
     * The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted
     * delivery but did not complete it. Follow the carrier instructions before retrying delivery.
     * - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported
     * issue. - `returned`: The package was returned toward or to its origin. - `voided`: The
     * package was voided and will not continue through delivery. Value enum: "created", "packed",
     * "shipped", "in_transit", "out_for_delivery", "delivered", "delivery_attempted", "exception",
     * "returned", "voided".
     */
    "status": "created"
        | "packed"
        | "shipped"
        | "in_transit"
        | "out_for_delivery"
        | "delivered"
        | "delivery_attempted"
        | "exception"
        | "returned"
        | "voided"
        | (string & {});
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified.
     */
    "tracking_number"?: string;
    /**
     * Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a
     * checkout session credential that doesn't act for the customer the buyer verified.
     */
    "tracking_url"?: string;
    /** Last update timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /** Monotonic package version for expected_version checks. Format: uint64. minimum: 1. */
    "version": number;
    /**
     * Physical weight of the package. A weight value in grams, kilograms, ounces, or pounds, used
     * in delivery profile configuration.
     */
    "weight"?: Weight;
};
/** An order line quantity allocated to this package. */
export type BuyerPackageItem = {
    /**
     * Bundle component packed in this package. Look it up in the order line's bundle_components.
     * Example: "bunc_01KEZF7C00CQASEZGAPEANTGD1".
     */
    "bundle_component_id"?: string;
    /** Order containing the allocated line item. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /** Order line packed in this package. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
    "order_line_item_id": string;
    /** Package containing this item. Example: "pkg_01KEZF7C00ZZA16BJCEJBWKJ5R". */
    "package_id": string;
    /** Flint ID for this package allocation. Example: "pki_01KEZF7C00CEFTYV5RD7XVYQ7B". */
    "package_item_id": string;
    /**
     * Quantity in order line units, or in component units when bundle_component_id is present;
     * fractional quantities are not supported. Format: int64.
     */
    "quantity": number;
};
/** A page of `BuyerPackage` objects. */
export type BuyerPackageListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerPackage}. A package within a shipment.
     */
    "data": Array<BuyerPackage>;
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
/** A response containing `BuyerPackage` data. */
export type BuyerPackageResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A package within a
     * shipment.
     */
    "data": BuyerPackage;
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
/** The pause lengths this subscription accepts from its buyer. */
export type BuyerPauseActionOptions = {
    /**
     * When present, pause_duration_cycles is required and must be between 1 and this value. When
     * absent, omit pause_duration_cycles to pause until the buyer resumes. Format: int32. minimum:
     * 1. maximum: 12.
     */
    "max_pause_duration_cycles"?: number;
};
/** Whether buyers may pause their own subscriptions. Send at least one field. minProperties: 1. */
export type BuyerPauseCapability = {
    /**
     * Whether buyers may pause. When false, a buyer's pause returns 409 ACTION_NOT_ALLOWED with
     * reason not_offered. Default: true.
     */
    "enabled"?: boolean;
    /**
     * The longest pause a buyer may choose, in billing periods. When set, a buyer's pause must
     * send pause_duration_cycles from 1 to this value. Omit it for no limit, which also lets a
     * buyer pause until they resume. Format: int32. minimum: 1. maximum: 12.
     */
    "max_cycles"?: number;
};
/** Whether buyers may pause their own subscriptions. Send at least one field. minProperties: 1. */
export type BuyerPauseCapabilityInput = BuyerPauseCapability;
/** The return resolutions the buyer can pay now. */
export type BuyerPayBalanceActionOptions = {
    /**
     * Payable resolutions in creation order. Read each amount with GET
     * /v1/me/return-resolutions/{return_resolution_id}, then create its checkout session with POST
     * /v1/me/checkout-sessions and type return_resolution. minItems: 1. [] (Value): string.
     * Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "return_resolution_ids": Array<string>;
};
/**
 * The payment intent behind an order payment attempt, with its status, amounts, authorization
 * expiry, and last payment error.
 */
export type BuyerPaymentAttemptPaymentIntent = {
    /**
     * The amount requested from the buyer, including any tip_money. Capturing doesn't change it:
     * after a partial capture it still shows the requested amount, and captured_money shows what
     * was collected. On a standalone payment intent, PATCH can change it only before the first
     * confirmation attempt. An amount_money or tip_money change that leaves too little for stored
     * splits returns LIMIT_EXCEEDED at the changed field with minimum_money. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * Effective Flint capture deadline, equal to the earlier of the provider capture deadline and
     * this attempt's sealed resource guarantee. Capture is refused at or after this time, even
     * while status is requires_capture. Omitted until a hold is placed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "authorization_expires_at"?: string;
    /**
     * Payment intent's stored capturable amount. A positive amount does not override
     * authorization_expires_at or the payment status. Monetary amount represented as integer minor
     * units plus an ISO 4217 currency code.
     */
    "capturable_money"?: MoneyValue;
    /**
     * Money collected through this payment, once nothing more can be collected. Positive when
     * money was collected, including a payment Flint couldn't accept and is refunding (the payment
     * intent's cancellation_reason is payment_returned). Zero when nothing was collected, for
     * example after a decline or a released authorization. Absent while the outcome can still
     * change, such as an ACH debit that hasn't settled or an open hold. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "captured_money"?: MoneyValue;
    /**
     * The most recent payment error recorded on this payment, when it has a public error code.
     * Absent when none is recorded. Why a payment attempt failed: a normalized `code`, a message,
     * when it failed, and recovery guidance.
     */
    "last_payment_error"?: BuyerPaymentErrorSummary;
    /** Flint payment intent ID. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
    "payment_intent_id": string;
    /**
     * Payment option used by this leg, using the same values as
     * PaymentIntent.selected_payment_option. Fixed when the attempt becomes terminal. Omitted when
     * no payment option has been selected. Value enum: "card", "apple_pay", "google_pay",
     * "affirm", "ach_debit", "card_present".
     */
    "selected_payment_option"?: "card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | "card_present" | (string & {});
    /**
     * Lifecycle status. requires_payment_method covers both a new payment intent and one whose
     * last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired
     * are final. Refunds and disputes never change status. Value enum: "requires_payment_method",
     * "requires_confirmation", "requires_action", "processing", "requires_capture", "canceled",
     * "succeeded", "expired".
     */
    "status": "requires_payment_method"
        | "requires_confirmation"
        | "requires_action"
        | "processing"
        | "requires_capture"
        | "canceled"
        | "succeeded"
        | "expired"
        | (string & {});
    /**
     * The part of `amount_money` that is a tip. Zero when the payment carries no tip. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "tip_money": MoneyValue;
};
/**
 * What a client needs to collect payment for a buyer's order. The `stripe` field holds the Stripe
 * values.
 */
export type BuyerPaymentCollection = {
    /**
     * Client configuration for collecting the payment through Stripe. Stripe values for collecting
     * payment on a buyer's order: the account ID, publishable key, return URL, and Elements
     * settings.
     */
    "stripe"?: BuyerPaymentCollectionStripe;
};
/**
 * Stripe values for collecting payment on a buyer's order: the account ID, publishable key, return
 * URL, and Elements settings.
 */
export type BuyerPaymentCollectionStripe = {
    /**
     * Stripe connected account ID to pass as stripeAccount when initializing Stripe.js. Null when
     * the payment has splits. When null, omit stripeAccount when initializing Stripe.js. Example:
     * "acct_1234567890".
     */
    "account_id": string | null;
    /**
     * Stripe Elements configuration for the available payment methods and amounts. Stripe Elements
     * collection guidance. Follow next_step in the browser, then submit the result to submit_to
     * through Flint.
     */
    "elements"?: BuyerPaymentCollectionStripeElements;
    /**
     * Stripe account ID of the collecting merchant. Present when this payment uses Stripe
     * on_behalf_of, currently payments with splits. Pass it as onBehalfOf when creating Stripe
     * Elements.
     */
    "on_behalf_of"?: string;
    /** Publishable Stripe key for initializing the payment client. */
    "publishable_key"?: string;
    /** URL the buyer returns to after a redirect payment step. */
    "return_url"?: string;
};
/**
 * Stripe Elements collection guidance. Follow next_step in the browser, then submit the result to
 * submit_to through Flint.
 */
export type BuyerPaymentCollectionStripeElements = {
    /**
     * Amount and currency used to initialize the payment form. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "amount_money"?: MoneyValue;
    /**
     * Present on payments that use manual capture. Pass this value as captureMethod when you
     * create Stripe Elements. Value enum: "manual".
     */
    "capture_method"?: "manual" | (string & {});
    /**
     * Deprecated: use payment_options. Digital wallets that the payment form can offer. Removed in
     * a later release. [] (Value): string.
     */
    "digital_wallets"?: Array<string>;
    /**
     * Whether Elements is collecting a payment source for an immediate payment or a setup source
     * for future use. Value enum: "payment", "setup".
     */
    "mode": "payment" | "setup" | (string & {});
    /**
     * Browser collection operation to perform before calling submit_to. Value enum:
     * "collect_setup_payment_source", "create_confirmation_token".
     */
    "next_step": "collect_setup_payment_source" | "create_confirmation_token" | (string & {});
    /**
     * Stripe Elements payment method creation mode. Follow next_step: payment collection creates a
     * ConfirmationToken, and setup collection creates a PaymentMethod. Value enum: "manual".
     */
    "payment_method_creation": "manual" | (string & {});
    /** Payment method settings passed to the payment form. */
    "payment_method_options"?: {
        [key: string]: unknown;
    };
    /**
     * Deprecated: use payment_options. Processor payment method types that the payment form can
     * offer. Removed in a later release. [] (Value): string.
     */
    "payment_method_types": Array<string>;
    /**
     * Payment options the payment form can offer, in display order. Skip values you don't
     * recognize. Stripe Elements takes processor payment method types: pass card for card,
     * apple_pay, and google_pay; us_bank_account for ach_debit; and affirm for affirm. Set the
     * Payment Element's wallets option so it shows only the wallets listed. [] enum: "card",
     * "apple_pay", "google_pay", "affirm", "ach_debit". [] (Value): string. Value enum: "card",
     * "apple_pay", "google_pay", "affirm", "ach_debit".
     */
    "payment_options": Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | (string & {})>;
    /**
     * Order payment intents that the buyer can select for collection. [] (Value): {@link
     * BuyerSelectableOrderPaymentIntent}. A payment intent a buyer can pay on an order, with its
     * status, amounts, payment collection details, and last payment error.
     */
    "selectable_payment_intents"?: Array<BuyerSelectableOrderPaymentIntent>;
    /**
     * Flint operation that accepts the result of next_step. Value enum: "pay_order",
     * "confirm_payment_intent".
     */
    "submit_to": "pay_order" | "confirm_payment_intent" | (string & {});
};
/**
 * Why a payment attempt failed: a normalized `code`, a message, when it failed, and recovery
 * guidance.
 */
export type BuyerPaymentErrorSummary = {
    /**
     * Flint-normalized payment failure code. Unknown provider values are returned as
     * payment_failed. Value enum: "card_declined", "card_details_outdated", "insufficient_funds",
     * "bank_account_closed", "bank_account_not_found", "bank_debit_not_authorized",
     * "bank_account_restricted", "bank_debit_limit_exceeded", "authentication_required",
     * "payment_blocked", "expired_card", "incorrect_cvc", "processing_error",
     * "payment_method_unavailable", "payment_method_declined", "payment_not_completed",
     * "payment_action_expired", "payment_method_temporarily_unavailable", "incorrect_pin",
     * "pin_try_exceeded", "pin_required", "confirmation_token_account_mismatch",
     * "confirmation_token_options_mismatch", "merchant_not_accepting_payments", "payment_failed".
     */
    "code": "card_declined"
        | "card_details_outdated"
        | "insufficient_funds"
        | "bank_account_closed"
        | "bank_account_not_found"
        | "bank_debit_not_authorized"
        | "bank_account_restricted"
        | "bank_debit_limit_exceeded"
        | "authentication_required"
        | "payment_blocked"
        | "expired_card"
        | "incorrect_cvc"
        | "processing_error"
        | "payment_method_unavailable"
        | "payment_method_declined"
        | "payment_not_completed"
        | "payment_action_expired"
        | "payment_method_temporarily_unavailable"
        | "incorrect_pin"
        | "pin_try_exceeded"
        | "pin_required"
        | "confirmation_token_account_mismatch"
        | "confirmation_token_options_mismatch"
        | "merchant_not_accepting_payments"
        | "payment_failed"
        | (string & {});
    /**
     * Time the payment attempt concluded in failure. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "failed_at": string;
    /**
     * Flint-authored payment failure message written for the buyer. This is stable explanatory
     * text, not raw provider copy.
     */
    "message": string;
    /**
     * Guidance for resolving the payment failure before trying to collect again. Guidance for
     * recovering from a payment error: whether and how to retry (`retry`), and optional next
     * steps.
     */
    "remediation": BuyerErrorRemediation;
};
/**
 * A payment as the buyer sees it, including outcomes of disputes and bank returns on the payment.
 */
export type BuyerPaymentIntent = {
    /**
     * The amount requested from the buyer, including any tip_money. Capturing doesn't change it:
     * after a partial capture it still shows the requested amount, and captured_money shows what
     * was collected. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "amount_money": MoneyValue;
    /**
     * When the hold lapses if it hasn't been collected: the earlier of the payment provider's
     * deadline and any guarantee for reserved resources. Omitted until a hold is placed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "authorization_expires_at"?: string;
    /**
     * When the processor authorized the payment. Absent until then. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "authorized_at"?: string;
    /**
     * The amount the processor authorized. It always equals amount_money and doesn't change once
     * set, even when a capture collects more. On a payment intent canceled with
     * cancellation_reason payment_returned, it equals the authorization Flint released instead.
     * Absent until the payment is authorized, and on payments canceled before authorization.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "authorized_money"?: MoneyValue;
    /**
     * Flint-normalized reason the payment intent was canceled. Present only while status is
     * canceled. A cancellation without a specific reason returns payment_canceled. Absent while
     * last_payment_error.code is payment_blocked and Flint has not identified money to return.
     * Unknown processor values are returned as payment_canceled. Value enum:
     * "requested_by_customer", "duplicate", "fraudulent", "abandoned", "invoice_payment_failed",
     * "invoice_voided", "order_closed", "payment_canceled", "payment_returned".
     */
    "cancellation_reason"?: "requested_by_customer"
        | "duplicate"
        | "fraudulent"
        | "abandoned"
        | "invoice_payment_failed"
        | "invoice_voided"
        | "order_closed"
        | "payment_canceled"
        | "payment_returned"
        | (string & {});
    /**
     * The part of the authorization that can still be collected. Positive only while status is
     * requires_capture, and zero after it is collected, released, or expires. Absent until the
     * payment is authorized. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "capturable_money"?: MoneyValue;
    /** When money is collected. Defaults to automatic. Value enum: "automatic", "manual". */
    "capture_method"?: "automatic" | "manual" | (string & {});
    /**
     * When money was captured. For automatic capture, this is when the payment succeeded. Absent
     * until capture. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "captured_at"?: string;
    /**
     * The amount collected from the buyer. Zero while a hold is open, and positive whenever status
     * is succeeded. Absent until the payment is authorized. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "captured_money"?: MoneyValue;
    /**
     * The part of captured_money that is a tip. Absent until the payment is collected. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "captured_tip_money"?: MoneyValue;
    /**
     * Flint checkout session ID associated with this payment, when present. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "checkout_session_id"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at"?: string;
    /** Customer linked to this payment intent. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id"?: string;
    /**
     * Whether you took part in the latest charge. absent means the store charged your saved card
     * while you weren't there, such as for a renewal or a fee. Each payment attempt sets it again.
     * Value enum: "present", "absent".
     */
    "customer_presence": "present" | "absent" | (string & {});
    /**
     * Disputes and bank returns recorded for this payment, oldest first. Empty when there are
     * none. Read each entry's reversed_money for the confirmed net amount the bank finally
     * reversed. A missing amount means it is not yet known. Treat refunds separately. The outcomes
     * show the latest recorded state when you read the payment. They can change independently of
     * the payment intent's version and updated_at. Payment intent event payloads omit this field.
     * [] (Value): {@link PaymentDisputeOutcome}. A buyer-visible dispute or bank return on a
     * payment.
     */
    "dispute_outcomes"?: Array<PaymentDisputeOutcome>;
    /**
     * Present when a payment provider asked Flint to pause fulfillment for this payment. While its
     * status is active, open fulfillments are on hold. A hold on fulfillment tied to a payment,
     * with the reason, the action required, and whether the hold is active or released.
     */
    "fulfillment_hold"?: PaymentFulfillmentHold;
    /**
     * Bill this payment collects, when it pays a bill. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     */
    "invoice_id"?: string;
    /** The bill installment this payment collects. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R". */
    "invoice_schedule_entry_id"?: string;
    /**
     * Most recent payment error. Null when no payment error is recorded. anyOf[1] (Value): {@link
     * PaymentErrorSummary}. A summary of why a payment attempt failed, with a normalized error
     * code, a message, the failure time, and remediation. anyOf[2] (Value): null.
     */
    "last_payment_error": ((PaymentErrorSummary) | (null));
    /** Merchant that owns this payment intent. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id"?: string;
    /**
     * The edit whose added balance this payment collects. Omitted when this payment doesn't
     * collect an edit's balance. Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A".
     */
    "order_edit_id"?: string;
    /** Order this payment belongs to. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id"?: string;
    /**
     * Always `flint`. Flint created this payment intent, even if the payment was later captured
     * outside Flint. Value enum: "flint", "provider_dashboard", "imported".
     */
    "origin": "flint" | "provider_dashboard" | "imported" | (string & {});
    /**
     * How the payment was started. Fixed when the payment is created. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api".
     */
    "payment_flow": "checkout"
        | "payment_link"
        | "shop"
        | "invoice"
        | "subscription_initial"
        | "subscription_renewal"
        | "virtual_terminal"
        | "api"
        | (string & {});
    /** Flint payment intent ID. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
    "payment_intent_id": string;
    /**
     * Payment options the buyer can use for this payment. [] enum: "card", "apple_pay",
     * "google_pay", "affirm", "ach_debit", "card_present". [] (Value): string. Value enum: "card",
     * "apple_pay", "google_pay", "affirm", "ach_debit", "card_present".
     */
    "payment_options": Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | "card_present" | (string & {})>;
    /**
     * Summary of the card or bank account used for the payment. Absent until a payment source is
     * attached. A summary of the payment source used for a payment, by funding-method family, with
     * card or bank account display details.
     */
    "payment_source"?: PaymentSourceSummary;
    /**
     * Email address for this payment's receipt. When it isn't set, Flint uses the buyer's email.
     * `null` when no receipt email has been set on the payment. Format: email. maxLength: 255.
     * Example: "buyer@example.com".
     */
    "receipt_email"?: string | null;
    /**
     * How much of captured_money has been refunded to the original payment method, based on
     * refunded_money. Value enum: "none", "partially_refunded", "refunded".
     */
    "refund_status"?: "none" | "partially_refunded" | "refunded" | (string & {});
    /**
     * Total refunded to the original payment method against captured_money, including processor
     * refunds still pending. Failed and canceled refunds aren't counted. Zero when nothing has
     * been refunded. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "refunded_money"?: MoneyValue;
    /**
     * The part of the authorization returned to the buyer without being charged: the uncollected
     * remainder after a partial capture, or the whole authorization after a cancellation or
     * expiry. It was never collected, so it needs no refund. Absent until the payment is
     * authorized. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "released_money"?: MoneyValue;
    /**
     * Flint return ID associated with this payment, when present. Example:
     * "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id"?: string;
    /**
     * The return resolution whose balance this payment collects. Set for exchange balances and
     * corrections. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "return_resolution_id"?: string;
    /**
     * The payment option the most recent confirmation used. Absent until the payment intent is
     * first confirmed. Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit",
     * "card_present".
     */
    "selected_payment_option"?: "card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | "card_present" | (string & {});
    /**
     * The text shown on the buyer's card or bank statement for this payment. `null` until the
     * charge is created. `null` when the provider supplies no descriptor. Frozen when the charge
     * is created.
     */
    "statement_descriptor": string | null;
    /**
     * Lifecycle status. requires_payment_method covers both a new payment and one whose last
     * attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are
     * final. Refunds never change status. Value enum: "requires_payment_method",
     * "requires_confirmation", "requires_action", "processing", "requires_capture", "canceled",
     * "succeeded", "expired".
     */
    "status": "requires_payment_method"
        | "requires_confirmation"
        | "requires_action"
        | "processing"
        | "requires_capture"
        | "canceled"
        | "succeeded"
        | "expired"
        | (string & {});
    /**
     * The subscription whose billing charged this payment: its first charge, a renewal, a retry or
     * a setup fee. Not set for the checkout payment that created a subscription. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id"?: string;
    /** Opaque payment reference to share with merchant support. Do not parse its format. */
    "support_reference": string;
    /**
     * Portion of amount_money that is a tip. Uses amount_money's currency and is at most
     * amount_money. `null` when no tip is set, and for a payment that is part of a purchase until
     * its payment attempt has moved past requires_payment_method and requires_confirmation. A
     * payment that is part of a purchase without a tip can return an amount of 0 instead. anyOf[1]
     * (Value): {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. anyOf[2] (Value): null.
     */
    "tip_money"?: ((MoneyValue) | (null));
    /**
     * Why a bank debit is taken. Set only when payment_options includes ach_debit, and fixed once
     * the payment intent exists. Value enum: "goods", "services", "other".
     */
    "transaction_purpose"?: "goods" | "services" | "other" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at"?: string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** A page of `BuyerPaymentIntent` objects. */
export type BuyerPaymentIntentListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerPaymentIntent}. A payment as the buyer sees it, including outcomes of disputes and bank
     * returns on the payment.
     */
    "data": Array<BuyerPaymentIntent>;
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
/** A response containing `BuyerPaymentIntent` data. */
export type BuyerPaymentIntentResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A payment as the buyer
     * sees it, including outcomes of disputes and bank returns on the payment.
     */
    "data": BuyerPaymentIntent;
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
/** A customer's saved payment details. */
export type BuyerPaymentMethod = {
    /**
     * Brand, expiry and last four digits. Present when `type` is `card`. Card details on a payment
     * method: brand, expiration month and year, last four digits, and the wallet when one was
     * used.
     */
    "card"?: CardDetails;
    /**
     * Recorded consent for the card save. Null when Flint has no recorded wording for this card.
     * anyOf[1] (Value): {@link PaymentMethodConsent}. The wording and acceptance time recorded
     * when the buyer agreed to save this card. anyOf[2] (Value): null.
     */
    "consent": ((PaymentMethodConsent) | (null));
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** Customer this payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id": string;
    /**
     * Whether this is the customer's default payment method, the one
     * BuyerCustomer.default_payment_method_id names. Change it with default_payment_method_id on
     * PATCH /v1/me. Existing subscriptions keep their payment_method_id.
     */
    "is_default": boolean;
    /**
     * Removal is in progress. Show this card as Removing and offer retry with DELETE
     * /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     */
    "is_removing": boolean;
    /**
     * The reason a card setup failed, when Flint has recorded it. Why a payment attempt failed: a
     * normalized `code`, a message, when it failed, and recovery guidance.
     */
    "last_payment_error"?: BuyerPaymentErrorSummary;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Unique identifier for this payment method, prefixed `pm_`. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "payment_method_id": string;
    /**
     * Where the buyer saved this payment method. Returned on /v1/me/payment-methods responses when
     * Flint wallet support is enabled. Accept future values. Value enum: "flint", "store".
     */
    "saved_with"?: "flint" | "store" | (string & {});
    /**
     * The saved card lifecycle. Offer the card for a new payment only when status is active and
     * is_removing is false. Treat any other status as not chargeable, including values added
     * later. Value enum: "pending", "active", "expired", "archived", "failed", "locked".
     */
    "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
    /** Kind of payment method. Value enum: "card". */
    "type": "card" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * When Flint may charge the payment method. off_session payment methods can pay subscriptions,
     * automatic invoices, and other charges without the buyer, and can be a customer's default.
     * on_session payment methods were saved by the buyer in checkout for faster checkout at this
     * merchant; Flint charges them only in checkouts the buyer completes and refuses them for any
     * charge without the buyer and as a default. Payment methods saved before usage existed are
     * off_session. Value enum: "on_session", "off_session".
     */
    "usage": "on_session" | "off_session" | (string & {});
};
/** A page of `BuyerPaymentMethod` objects. */
export type BuyerPaymentMethodListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * BuyerPaymentMethod}. A customer's saved payment details.
     */
    "data": Array<BuyerPaymentMethod>;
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
/** A response containing `BuyerPaymentMethod` data. */
export type BuyerPaymentMethodResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A customer's saved
     * payment details.
     */
    "data": BuyerPaymentMethod;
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
/**
 * The payment method setup result, with `client_setup` for Stripe.js collection or issuer
 * authentication. A declined setup has status `failed` and returns `last_payment_error`. A
 * customer's saved payment details.
 */
export type BuyerPaymentMethodWithSetup = (Exclude<BuyerPaymentMethod & object, readonly unknown[]>)
    & ({
    /**
     * Stripe.js collection configuration or an issuer authentication action. Stripe.js setup
     * authority returned while saving a payment method. Follow its stripe_js_call now.
     * setup_collection is guidance instead and never carries a secret.
     */
    "client_setup"?: StripeClientSetup;
    /**
     * Wording to show the buyer before they submit this card setup. Present when Flint supplies
     * the wording. After the card becomes active, consent records the wording and when the buyer
     * submitted it.
     */
    "setup_consent_text"?: string;
});
/**
 * The part of a refund returned through one payment, with the amount, tip, status, and any failure
 * reason.
 */
export type BuyerPaymentRefund = {
    /**
     * Amount refunded through this payment, including `refunded_tip_money`. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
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
     * The payment summary for `payment_intent_id`. Buyer refund endpoints take no `expand`
     * parameter, so it is never expanded here. `null` when the refund is not expanded. anyOf[1]
     * (Value): {@link BuyerExpandedPaymentIntentSummary}. A payment intent summary in a buyer
     * response, with its amount, status, payment source, and capture method. anyOf[2] (Value):
     * null.
     */
    "payment_intent"?: ((BuyerExpandedPaymentIntentSummary) | (null));
    /**
     * The payment this part of the refund returned money through. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_id"?: string;
    /**
     * The platform fee this payment refund returns to you, present when the payment carries a
     * collected platform fee: its share when the refund was created with refund_platform_fee true,
     * 0 when the partner app keeps the fee. Flint returns it once this payment refund succeeds. If
     * this payment refund then fails, Flint doesn't take the returned fee back. See [Platform
     * fees](/docs/guides/platform-fees). Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "refunded_platform_fee_money"?: MoneyValue;
    /**
     * Share of `amount_money` that refunds tips. Monetary amount represented as integer minor
     * units plus an ISO 4217 currency code.
     */
    "refunded_tip_money": MoneyValue;
    /**
     * Status of this payment refund or tender allocation. A succeeded refund can still fail after
     * a bank rejection. Parent status transitions send refund.succeeded,
     * refund.partially_succeeded, or refund.failed; other public changes send refund.updated.
     * Value enum: "pending", "requires_action", "succeeded", "failed", "canceled".
     */
    "status": "pending" | "requires_action" | "succeeded" | "failed" | "canceled" | (string & {});
    /**
     * When this payment refund's `status` first became `succeeded`, as Flint recorded the
     * processor's outcome. It keeps that time if the part fails and later succeeds again. The
     * refund's `tender_allocations` entry for the same payment has the same value. Present only
     * while `status` is `succeeded`. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "succeeded_at"?: string;
};
export type BuyerPaymentRefundPreviousAttributes = {
    /**
     * Amount refunded through this payment, including `refunded_tip_money`. anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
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
     * "payment_refund_failed", "payment_refund_not_attempted", "refund_failed". anyOf[1] (Value):
     * string. Why a refund failed or a payment refund was canceled. Check the remaining refundable
     * amount before retrying a failed or canceled refund. An active dispute blocks refunds on its
     * payment. If the buyer won, their bank returned the disputed money. A payment_returned refund
     * that failed with refund_abandoned can't be retried through Flint: the money is in your
     * balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix
     * the cause, then create a new refund with a new idempotency key. Unknown provider values are
     * returned as refund_failed. Value enum: "expired_or_canceled_card", "lost_or_stolen_card",
     * "insufficient_funds", "insufficient_available_balance", "declined", "merchant_request",
     * "payment_disputed", "already_refunded", "amount_exceeds_refundable", "refund_abandoned",
     * "payment_refund_failed", "payment_refund_not_attempted", "refund_failed". anyOf[2] (Value):
     * null.
     */
    "failure_reason"?: (("expired_or_canceled_card"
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
        | (string & {}))
        | (null));
    /**
     * The payment summary for `payment_intent_id`. Buyer refund endpoints take no `expand`
     * parameter, so it is never expanded here. `null` when the refund is not expanded. anyOf[1]
     * (Value): {@link BuyerExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "payment_intent"?: ((BuyerExpandedPaymentIntentSummaryPreviousAttributes) | (null));
    /**
     * The payment this part of the refund returned money through. anyOf[1] (Value): string. The
     * payment this part of the refund returned money through. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
     */
    "payment_intent_id"?: ((string) | (null));
    /**
     * The platform fee this payment refund returns to you, present when the payment carries a
     * collected platform fee: its share when the refund was created with refund_platform_fee true,
     * 0 when the partner app keeps the fee. Flint returns it once this payment refund succeeds. If
     * this payment refund then fails, Flint doesn't take the returned fee back. See [Platform
     * fees](/docs/guides/platform-fees). anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "refunded_platform_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Share of `amount_money` that refunds tips. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "refunded_tip_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Status of this payment refund or tender allocation. A succeeded refund can still fail after
     * a bank rejection. Parent status transitions send refund.succeeded,
     * refund.partially_succeeded, or refund.failed; other public changes send refund.updated.
     * Value enum: "pending", "requires_action", "succeeded", "failed", "canceled". anyOf[1]
     * (Value): string. Status of this payment refund or tender allocation. A succeeded refund can
     * still fail after a bank rejection. Parent status transitions send refund.succeeded,
     * refund.partially_succeeded, or refund.failed; other public changes send refund.updated.
     * Value enum: "pending", "requires_action", "succeeded", "failed", "canceled". anyOf[2]
     * (Value): null.
     */
    "status"?: (("pending" | "requires_action" | "succeeded" | "failed" | "canceled" | (string & {})) | (null));
    /**
     * When this payment refund's `status` first became `succeeded`, as Flint recorded the
     * processor's outcome. It keeps that time if the part fails and later succeeds again. The
     * refund's `tender_allocations` entry for the same payment has the same value. Present only
     * while `status` is `succeeded`. anyOf[1] (Value): string. When this payment refund's `status`
     * first became `succeeded`, as Flint recorded the processor's outcome. It keeps that time if
     * the part fails and later succeeds again. The refund's `tender_allocations` entry for the
     * same payment has the same value. Present only while `status` is `succeeded`. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "succeeded_at"?: ((string) | (null));
};
