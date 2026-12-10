import type {
    PaymentLink,
    PaymentLinkCustomField,
    PaymentLinkCustomFieldPreviousAttributes,
    PaymentLinkEventConfig,
    PaymentLinkEventConfigPreviousAttributes,
    PaymentLinkLineItem,
    PaymentLinkLineItemPreviousAttributes
} from './types-57.js';
import type { ResponseMeta } from './types-68.js';
import type { MoneyValue, MoneyValuePreviousAttributes, MerchantWebhookEnvelope, MetadataMap } from './types-48.js';
import type { Image, ImageAttachment, ImageAttachmentPreviousAttributes } from './types-32.js';
import type { SubscriptionIntervalOption } from './types-76.js';
import type {
    CheckoutBuyerFields,
    CheckoutBuyerFieldsPreviousAttributes,
    CheckoutCustomTextConfig,
    CheckoutCustomTextConfigPreviousAttributes,
    CheckoutLegalConfigPreviousAttributes
} from './types-6.js';
import type {
    CheckoutPaymentConfig,
    CheckoutPaymentConfigPreviousAttributes,
    CheckoutPromotionConfig,
    CheckoutPromotionConfigPreviousAttributes,
    CheckoutRedirects,
    CheckoutRedirectsPreviousAttributes
} from './types-7.js';
import type { CheckoutTaxConfig, CheckoutTipConfig, CheckoutTipConfigPreviousAttributes } from './types-8.js';
import type {
    ExpandedSubscriptionPlanSummary,
    ExpandedSubscriptionPlanSummaryPreviousAttributes,
    ExpandedCustomerSummary,
    ExpandedCustomerSummaryPreviousAttributes,
    ExpandedPaymentIntentSummary,
    ExpandedPaymentIntentSummaryPreviousAttributes,
    ExpandedOrderSummary,
    ExpandedOrderSummaryPreviousAttributes
} from './types-28.js';
import type { InventoryRoutingSource, InventoryRoutingSourcePreviousAttributes } from './types-36.js';
import type { LegalSettings } from './types-41.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type { PlatformFeeRule, PlatformFeeRulePreviousAttributes } from './types-61.js';
import type { SubscriptionTaxPreviousAttributes } from './types-79.js';
import type { ThemeConfig, ThemeConfigPreviousAttributes } from './types-81.js';
import type { WebhookSnapshotPaymentLinkSalesSummary } from './types-86.js';
import type { InputValue } from '../runtime.js';
import type { CreatePaymentLinkRequestInput, CreatePaymentMethodDomainRequestInput } from './types-13.js';
import type { ResolvePaymentLinkRequestInput, ResourceReference, ResourceReferencePreviousAttributes } from './types-67.js';
import type { UpdatePaymentLinkRequestInput, UpdatePaymentMethodDomainRequestInput } from './types-83.js';
import type { CardDetails, CardDetailsPreviousAttributes } from './types-5.js';
import type { PaymentErrorSummary, PaymentErrorSummaryPreviousAttributes } from './types-56.js';
import type { StripeClientSetup } from './types-75.js';
import type { SavePaymentMethodRequestInput } from './types-73.js';
import type { DisputesAcceptParams } from './types-27.js';
import type {
    SimulatePaymentMethodRequestInput,
    SplitReversalReference,
    SplitReversalReferencePreviousAttributes
} from './types-74.js';
import type {
    PaymentReviewRisk,
    PaymentReviewResolutionFailurePreviousAttributes,
    PaymentReviewRiskPreviousAttributes
} from './types-59.js';
/** A response containing `PaymentLink` data. */
export type PaymentLinkResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A reusable link that
     * opens checkout.
     */
    "data": PaymentLink;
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
 * Paid-order sales totals for a payment link, computed on request. Paid means the order's
 * collection has completed. Fully and partially refunded orders still count, and paid_totals
 * reports the amount collected before refunds. Each order counts once even if it has multiple
 * checkout sessions.
 */
export type PaymentLinkSalesSummary = {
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
    "dispute_lost_totals": Array<MoneyValue>;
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
export type PaymentLinkSalesSummaryPreviousAttributes = {
    /**
     * All recorded card attempts from this link, including pending attempts and retries. anyOf[1]
     * (Value): integer. All recorded card attempts from this link, including pending attempts and
     * retries. Format: int64. anyOf[2] (Value): null.
     */
    "attempted_payment_count"?: ((number) | (null));
    /**
     * Tickets for this payment link that are checked in now, counted when the summary is read.
     * Undoing a check-in or voiding a ticket lowers it. 0 for links that have issued no tickets.
     * anyOf[1] (Value): integer. Tickets for this payment link that are checked in now, counted
     * when the summary is read. Undoing a check-in or voiding a ticket lowers it. 0 for links that
     * have issued no tickets. Format: int32. minimum: 0. anyOf[2] (Value): null.
     */
    "checked_in_ticket_count"?: ((number) | (null));
    /**
     * UTC time at which the summary was computed, at second precision. anyOf[1] (Value): string.
     * UTC time at which the summary was computed, at second precision. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "computed_at"?: ((string) | (null));
    /**
     * Principal lost to disputes in integer minor units on the same paid orders as paid_totals.
     * One Money object per currency with paid orders, sorted by currency, including zero when
     * there are no losses. Empty array when there are no paid orders. anyOf[1] (Value): Array of
     * {@link MoneyValuePreviousAttributes}. Principal lost to disputes in integer minor units on
     * the same paid orders as paid_totals. One Money object per currency with paid orders, sorted
     * by currency, including zero when there are no losses. Empty array when there are no paid
     * orders. anyOf[1][] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "dispute_lost_totals"?: ((Array<MoneyValuePreviousAttributes>) | (null));
    /**
     * Recorded failed card attempts from this link. A successful retry does not erase previous
     * failures. anyOf[1] (Value): integer. Recorded failed card attempts from this link. A
     * successful retry does not erase previous failures. Format: int64. anyOf[2] (Value): null.
     */
    "failed_payment_count"?: ((number) | (null));
    /**
     * Number of orders whose collection has completed, across all currencies, including fully and
     * partially refunded orders. anyOf[1] (Value): integer. Number of orders whose collection has
     * completed, across all currencies, including fully and partially refunded orders. Format:
     * int64. anyOf[2] (Value): null.
     */
    "paid_order_count"?: ((number) | (null));
    /**
     * Gross paid totals in integer minor units, one Money object per currency with paid orders,
     * sorted by currency. Refunds are not subtracted. Empty array when there are no paid orders.
     * anyOf[1] (Value): Array of {@link MoneyValuePreviousAttributes}. Gross paid totals in
     * integer minor units, one Money object per currency with paid orders, sorted by currency.
     * Refunds are not subtracted. Empty array when there are no paid orders. anyOf[1][] (Value):
     * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "paid_totals"?: ((Array<MoneyValuePreviousAttributes>) | (null));
    /**
     * Refunded totals in integer minor units on the same paid orders as paid_totals. One Money
     * object per currency with paid orders, sorted by currency, including zero when nothing was
     * refunded. Empty array when there are no paid orders. anyOf[1] (Value): Array of {@link
     * MoneyValuePreviousAttributes}. Refunded totals in integer minor units on the same paid
     * orders as paid_totals. One Money object per currency with paid orders, sorted by currency,
     * including zero when nothing was refunded. Empty array when there are no paid orders.
     * anyOf[1][] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "refunded_totals"?: ((Array<MoneyValuePreviousAttributes>) | (null));
};
/**
 * Subscription terms shown before an active plan-backed payment link creates a checkout session.
 */
export type PaymentLinkSubscriptionPreview = {
    /**
     * Unit of the billing period the plan charges on by default. Read with
     * `billing_interval_count`. Value enum: "daily", "weekly", "monthly", "yearly".
     */
    "billing_interval": "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /** Number of billing intervals between recurring charges. Format: int32. */
    "billing_interval_count": number;
    /**
     * Billing intervals the plan offers, which the buyer chooses among on the checkout this link
     * opens. The same values as the subscription plan's `billing_interval_options`. maxItems: 12.
     * uniqueItems: true. [] (Value): {@link SubscriptionIntervalOption}. A billing interval, such
     * as every 2 months, that a plan, offer, or subscription lets buyers choose. Prices of lines
     * that ship are per delivery, and each option charges for all deliveries in its period.
     * Without a delivery cadence there is one delivery per period, so every option bills the same
     * line prices once per period. With a delivery cadence, a longer period bills more deliveries
     * of the lines that ship; other lines bill once per period. For a different price per interval
     * with no delivery cadence, create separate plans.
     */
    "billing_interval_options": Array<SubscriptionIntervalOption>;
    /**
     * The term agreed with the buyer, in months, when configured. Flint records it on the
     * subscription and does not stop the buyer from canceling earlier. Format: int32.
     */
    "contract_term_months"?: number;
    /**
     * True when the plan has a line that ships or is delivered, so each renewal adds a shipping or
     * delivery charge chosen at checkout. The amount is not known until the buyer enters an
     * address and chooses a method.
     */
    "delivery_required": boolean;
    /**
     * The fee agreed for canceling before the recorded term ends, when configured. Flint records
     * it on the subscription but never charges it. Monetary amount represented as integer minor
     * units plus an ISO 4217 currency code.
     */
    "early_termination_fee_money"?: MoneyValue;
    /**
     * Identified plan lines with buyer quantity permissions and bounds. The checkout freezes the
     * terms when it is created. [] (Value): object. [].allow_quantity_adjustment (Required):
     * boolean. Whether the buyer may adjust this line quantity. [].max_quantity (Required):
     * integer. Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional
     * quantities are not supported. Format: int32. minimum: 1. maximum: 9999. [].min_quantity
     * (Required): integer. Minimum buyer quantity, defaulting to 1. Whole-number quantity;
     * fractional quantities are not supported. Format: int32. minimum: 1. maximum: 9999. [].name
     * (Required): string. The captured line name. [].quantity (Required): integer. The line
     * quantity is the seat count. Nothing multiplies it. Whole-number quantity; fractional
     * quantities are not supported. Format: int32. minimum: 1. maximum: 9999.
     * [].subscription_plan_line_item_id (Optional): string. The plan line whose terms were
     * captured. Absent when an older snapshot did not record its plan line ID. pattern:
     * ^spli_[0-9A-HJKMNP-TV-Z]{26}$. Example: "spli_01KEZF7C00H9FGC2KBRF82H87N".
     * [].unit_price_money (Required): {@link MoneyValue}. The captured unit price. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "line_items": Array<{
        /** Whether the buyer may adjust this line quantity. */
        "allow_quantity_adjustment": boolean;
        /**
         * Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional quantities
         * are not supported. Format: int32. minimum: 1. maximum: 9999.
         */
        "max_quantity": number;
        /**
         * Minimum buyer quantity, defaulting to 1. Whole-number quantity; fractional quantities
         * are not supported. Format: int32. minimum: 1. maximum: 9999.
         */
        "min_quantity": number;
        /** The captured line name. */
        "name": string;
        /**
         * The line quantity is the seat count. Nothing multiplies it. Whole-number quantity;
         * fractional quantities are not supported. Format: int32. minimum: 1. maximum: 9999.
         */
        "quantity": number;
        /**
         * The plan line whose terms were captured. Absent when an older snapshot did not record
         * its plan line ID. pattern: ^spli_[0-9A-HJKMNP-TV-Z]{26}$. Example:
         * "spli_01KEZF7C00H9FGC2KBRF82H87N".
         */
        "subscription_plan_line_item_id"?: string;
        /**
         * The captured unit price. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code.
         */
        "unit_price_money": MoneyValue;
    }>;
    /**
     * Plan image shown to the buyer, when configured. An image with its URL, size, and alt text.
     */
    "plan_image"?: Image;
    /** Plan name shown to the buyer. */
    "plan_name": string;
    /**
     * Recurring total for one billing interval, including line quantities and resolved modifiers.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "recurring_total_money": MoneyValue;
    /**
     * Setup fee added to the first amount due, when configured. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "setup_fee_money"?: MoneyValue;
    /** Number of trial days before the first recurring charge, when configured. Format: int32. */
    "trial_period_days"?: number;
};
/** Theme settings for a payment link's checkout: accent color, primary color, and title. */
export type PaymentLinkThemeConfigInput = {
    /** Accent color of the checkout, such as #1A73E8. minLength: 1. maxLength: 50. */
    "accent_color"?: string;
    /** Primary color of the checkout, such as #1A73E8. minLength: 1. maxLength: 50. */
    "primary_color"?: string;
    /**
     * Title shown in place of the merchant’s business name. Use one line without line breaks,
     * tabs, invisible control characters, links, phone numbers, email addresses, an @ sign, or
     * angle brackets. Choose a name distinct from Flint Pay and its teams, including look-alike
     * spellings. minLength: 1. maxLength: 255.
     */
    "title"?: string;
};
/** Changes to a payment link's checkout theme. Send null on a field to clear it. */
export type PaymentLinkThemePatchRequest = {
    /** Send null to clear it. minLength: 1. maxLength: 50. */
    "accent_color"?: string | null;
    /** Send null to clear it. minLength: 1. maxLength: 50. */
    "primary_color"?: string | null;
    /**
     * Title shown in place of the merchant’s business name. Use one line without line breaks,
     * tabs, invisible control characters, links, phone numbers, email addresses, an @ sign, or
     * angle brackets. Choose a name distinct from Flint Pay and its teams, including look-alike
     * spellings. Send null to clear it. minLength: 1. maxLength: 255.
     */
    "title"?: string | null;
};
/** Changes to a payment link's checkout theme. Send null on a field to clear it. */
export type PaymentLinkThemePatchRequestInput = PaymentLinkThemePatchRequest;
export type PaymentLinkUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "buyer_fields"?: CheckoutBuyerFields;
            "checkout_session_expires_in_seconds"?: number;
            "completed_count": number;
            "created_at": string;
            "custom_fields"?: Array<PaymentLinkCustomField>;
            "custom_text"?: CheckoutCustomTextConfig;
            "delivery_method_ids": Array<string>;
            "description"?: string;
            "donation_max_amount_money"?: MoneyValue;
            "donation_min_amount_money"?: MoneyValue;
            "donation_suggested_amount_money_options"?: Array<MoneyValue>;
            "event_config"?: PaymentLinkEventConfig;
            "external_reference_id"?: string;
            "image"?: ImageAttachment;
            "inactive_message"?: string;
            "inventory_routing_source"?: InventoryRoutingSource;
            "is_sold_out"?: boolean;
            "legal"?: LegalSettings;
            "line_items"?: Array<PaymentLinkLineItem>;
            "max_completions"?: number;
            "merchant_id": string;
            "metadata"?: MetadataMap;
            "name": string;
            "payment_link_id": string;
            "payment_link_type"?: "standard" | "donation" | "event" | (string & {});
            "payments"?: CheckoutPaymentConfig;
            "platform_fee_rule"?: PlatformFeeRule;
            "promotion_config"?: CheckoutPromotionConfig;
            "redirects"?: CheckoutRedirects;
            "sales_end_at"?: string;
            "sales_start_at"?: string;
            "sales_summary"?: WebhookSnapshotPaymentLinkSalesSummary;
            "status": "active" | "inactive" | (string & {});
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummary) | (null));
            "subscription_plan_id"?: string;
            "tax"?: CheckoutTaxConfig;
            "theme"?: ThemeConfig;
            "tip"?: CheckoutTipConfig;
            "total_quantity_sold": number;
            "updated_at": string;
            "url": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "buyer_fields"?: ((CheckoutBuyerFieldsPreviousAttributes) | (null));
            "checkout_session_expires_in_seconds"?: ((number) | (null));
            "completed_count"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "custom_fields"?: ((Array<PaymentLinkCustomFieldPreviousAttributes>) | (null));
            "custom_text"?: ((CheckoutCustomTextConfigPreviousAttributes) | (null));
            "delivery_method_ids"?: ((Array<string>) | (null));
            "description"?: ((string) | (null));
            "donation_max_amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            "donation_min_amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            "donation_suggested_amount_money_options"?: ((Array<MoneyValuePreviousAttributes>) | (null));
            "event_config"?: ((PaymentLinkEventConfigPreviousAttributes) | (null));
            "external_reference_id"?: ((string) | (null));
            "image"?: ((ImageAttachmentPreviousAttributes) | (null));
            "inactive_message"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "is_sold_out"?: ((boolean) | (null));
            "legal"?: ((CheckoutLegalConfigPreviousAttributes) | (null));
            "line_items"?: ((Array<PaymentLinkLineItemPreviousAttributes>) | (null));
            "max_completions"?: ((number) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_link_type"?: (("standard" | "donation" | "event" | (string & {})) | (null));
            "payments"?: ((CheckoutPaymentConfigPreviousAttributes) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "promotion_config"?: ((CheckoutPromotionConfigPreviousAttributes) | (null));
            "redirects"?: ((CheckoutRedirectsPreviousAttributes) | (null));
            "sales_end_at"?: ((string) | (null));
            "sales_start_at"?: ((string) | (null));
            "sales_summary"?: ((PaymentLinkSalesSummaryPreviousAttributes) | (null));
            "status"?: (("active" | "inactive" | (string & {})) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            "theme"?: ((ThemeConfigPreviousAttributes) | (null));
            "tip"?: ((CheckoutTipConfigPreviousAttributes) | (null));
            "total_quantity_sold"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "url"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "payment_link.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "buyer_fields"?: CheckoutBuyerFields;
            "checkout_session_expires_in_seconds"?: number;
            "completed_count": number;
            "created_at": string;
            "custom_fields"?: Array<PaymentLinkCustomField>;
            "custom_text"?: CheckoutCustomTextConfig;
            "delivery_method_ids": Array<string>;
            "description"?: string;
            "donation_max_amount_money"?: MoneyValue;
            "donation_min_amount_money"?: MoneyValue;
            "donation_suggested_amount_money_options"?: Array<MoneyValue>;
            "event_config"?: PaymentLinkEventConfig;
            "external_reference_id"?: string;
            "image"?: ImageAttachment;
            "inactive_message"?: string;
            "inventory_routing_source"?: InventoryRoutingSource;
            "is_sold_out"?: boolean;
            "legal"?: LegalSettings;
            "line_items"?: Array<PaymentLinkLineItem>;
            "max_completions"?: number;
            "merchant_id": string;
            "metadata"?: MetadataMap;
            "name": string;
            "payment_link_id": string;
            "payment_link_type"?: "standard" | "donation" | "event" | (string & {});
            "payments"?: CheckoutPaymentConfig;
            "platform_fee_rule"?: PlatformFeeRule;
            "promotion_config"?: CheckoutPromotionConfig;
            "redirects"?: CheckoutRedirects;
            "sales_end_at"?: string;
            "sales_start_at"?: string;
            "sales_summary"?: WebhookSnapshotPaymentLinkSalesSummary;
            "status": "active" | "inactive" | (string & {});
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummary) | (null));
            "subscription_plan_id"?: string;
            "tax"?: CheckoutTaxConfig;
            "theme"?: ThemeConfig;
            "tip"?: CheckoutTipConfig;
            "total_quantity_sold": number;
            "updated_at": string;
            "url": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "buyer_fields"?: ((CheckoutBuyerFieldsPreviousAttributes) | (null));
            "checkout_session_expires_in_seconds"?: ((number) | (null));
            "completed_count"?: ((number) | (null));
            "created_at"?: ((string) | (null));
            "custom_fields"?: ((Array<PaymentLinkCustomFieldPreviousAttributes>) | (null));
            "custom_text"?: ((CheckoutCustomTextConfigPreviousAttributes) | (null));
            "delivery_method_ids"?: ((Array<string>) | (null));
            "description"?: ((string) | (null));
            "donation_max_amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            "donation_min_amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            "donation_suggested_amount_money_options"?: ((Array<MoneyValuePreviousAttributes>) | (null));
            "event_config"?: ((PaymentLinkEventConfigPreviousAttributes) | (null));
            "external_reference_id"?: ((string) | (null));
            "image"?: ((ImageAttachmentPreviousAttributes) | (null));
            "inactive_message"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "is_sold_out"?: ((boolean) | (null));
            "legal"?: ((CheckoutLegalConfigPreviousAttributes) | (null));
            "line_items"?: ((Array<PaymentLinkLineItemPreviousAttributes>) | (null));
            "max_completions"?: ((number) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_link_type"?: (("standard" | "donation" | "event" | (string & {})) | (null));
            "payments"?: ((CheckoutPaymentConfigPreviousAttributes) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "promotion_config"?: ((CheckoutPromotionConfigPreviousAttributes) | (null));
            "redirects"?: ((CheckoutRedirectsPreviousAttributes) | (null));
            "sales_end_at"?: ((string) | (null));
            "sales_start_at"?: ((string) | (null));
            "sales_summary"?: ((PaymentLinkSalesSummaryPreviousAttributes) | (null));
            "status"?: (("active" | "inactive" | (string & {})) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            "theme"?: ((ThemeConfigPreviousAttributes) | (null));
            "tip"?: ((CheckoutTipConfigPreviousAttributes) | (null));
            "total_quantity_sold"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
            "url"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "payment_link.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "payment_link.updated";
});
/**
 * The `payment_link.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type PaymentLinkUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.buyer_fields (Optional): {@link CheckoutBuyerFields}. What
     * checkout asks the buyer for. Address and contact requirements use your checkout settings
     * when omitted. Company name collection and marketing opt-in are off unless configured here.
     * object.checkout_session_expires_in_seconds (Optional): integer. Seconds each checkout
     * session the link starts stays open, from 60 to 86,400. Omit it to use your checkout
     * settings, or 24 hours. It doesn't end the link; use sales_end_at for that. Format: int64.
     * minimum: 60. maximum: 86400. object.completed_count (Required): integer. Number of paid
     * checkout sessions started from this link. Format: int32. object.created_at (Required):
     * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.custom_fields (Optional): Array of {@link PaymentLinkCustomField}. Questions buyers
     * answer before paying. Answers are recorded on the order and checkout session in
     * `custom_field_answers`. object.custom_fields[] (Value): {@link PaymentLinkCustomField}. A
     * custom field on a payment link that collects an answer from the buyer. object.custom_text
     * (Optional): {@link CheckoutCustomTextConfig}. Custom text for checkouts started from this
     * link. Custom text shown in checkout: an order summary message and a shipping address label.
     * object.delivery_method_ids (Required): Array of string. Delivery methods the link offers.
     * Empty when the link has none, and then its checkouts offer
     * settings.checkout.default_delivery_methods when the order has items to deliver.
     * object.delivery_method_ids[] (Value): string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
     * object.description (Optional): string. Text about what the link sells, returned to buyers
     * when they open it. object.donation_max_amount_money (Optional): {@link MoneyValue}. Largest
     * amount a buyer can give on a donation link. Must be greater than zero and greater than or
     * equal to donation_min_amount_money. Omit on create for no maximum. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     * object.donation_min_amount_money (Optional): {@link MoneyValue}. Smallest amount a buyer can
     * give on a donation link. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code. object.donation_suggested_amount_money_options (Optional): Array of {@link
     * MoneyValue}. Amounts a donation link offers as one-tap choices. Use the same currency for
     * all suggested amounts and both bounds. object.donation_suggested_amount_money_options[]
     * (Value): {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.event_config (Optional): {@link PaymentLinkEventConfig}. Event
     * details for an `event` link: when and where it takes place and how many tickets it sells.
     * Event settings on an event payment link, such as its date, venue, ticket limit, and ticket
     * emails. object.external_reference_id (Optional): string. Caller-owned identifier for this
     * resource in an external system. maxLength: 255. Example: "warehouse-1842". object.image
     * (Optional): {@link ImageAttachment}. Image shown to buyers with the link. An image attached
     * to a resource, with its display properties and attachment metadata. object.inactive_message
     * (Optional): string. Message to show the buyer when the link is inactive.
     * object.inventory_routing_source (Optional): {@link InventoryRoutingSource}. The inventory
     * location or routing policy that supplies stock for the link's catalog lines. Absent when
     * using the implicit single-Location fallback, which is evaluated again on use. Where an
     * order, payment link, or reservation routes inventory from: a fixed Location, an inventory
     * allocation policy, or one policy revision. object.is_sold_out (Optional): boolean. True when
     * event capacity is exhausted, every event tier is sold out, or a required catalog line cannot
     * be bought at its minimum. A choice line is sold out when every offered variant is sold out.
     * Evaluated independently of status and the sales window on reads and when Flint renders a
     * webhook. Omitted when stock could not be read and on write responses. object.legal
     * (Optional): {@link LegalSettings}. The terms and policy links checkouts started from this
     * link show the buyer. Legal settings for a checkout: whether buyers must accept terms, and
     * links to the terms, refund policy, shipping policy, and contract. object.line_items
     * (Optional): Array of {@link PaymentLinkLineItem}. What the link sells. object.line_items[]
     * (Value): {@link PaymentLinkLineItem}. A line item on a payment link. object.max_completions
     * (Optional): integer. Most payments the link accepts, counted by `completed_count`. Absent
     * means no limit. Once the limit is reached, resolving the link fails with a request error. It
     * can't be set below `completed_count`. Format: int32. object.merchant_id (Required): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * object.metadata (Optional): {@link MetadataMap}. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a
     * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Name of the payment link.
     * object.payment_link_id (Required): string. Unique identifier for this payment link, prefixed
     * `pl_`. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". object.payment_link_type (Optional):
     * string. What kind of link this is. Value enum: "standard", "donation", "event".
     * object.payments (Optional): {@link CheckoutPaymentConfig}. Payment options for checkouts
     * started from this link. Payment settings for a checkout: the enabled payment options and a
     * note shown with payment. object.platform_fee_rule (Optional): {@link PlatformFeeRule}. The
     * platform fee rule copied to checkouts started from this link. The rule that sets the
     * platform fee for each payment. object.promotion_config (Optional): {@link
     * CheckoutPromotionConfig}. Whether automatic promotions apply to checkouts started from this
     * link and whether buyers can enter promotion codes. Promotion settings for a checkout:
     * whether automatic promotions apply and whether the buyer can apply promotion codes.
     * object.redirects (Optional): {@link CheckoutRedirects}. Where checkout sessions started from
     * this payment link send the buyer after payment, cancellation, or expiration. Where hosted
     * checkout sends the buyer. Not allowed when surface is headless; use payment_return_url.
     * object.sales_end_at (Optional): string. RFC3339 timestamp after which the link stops
     * starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`.
     * Unset means sales do not end on their own, except that an event link without sales_end_at
     * stops selling at event_config.event_at. A checkout opened before the end can still start
     * payment for up to 15 minutes after it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.sales_start_at (Optional): string. RFC3339 timestamp when buyers can first start a
     * checkout from this link. Stored to nanosecond precision. Before it, resolve fails with
     * ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end,
     * including the event start when no explicit end is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.sales_summary (Optional): {@link
     * WebhookSnapshotPaymentLinkSalesSummary}. Present only with expand=sales_summary on GET
     * /v1/payment-links or GET /v1/payment-links/{payment_link_id}. Available to merchant callers,
     * including dashboard sessions and API keys with checkouts.payment_links.read. Uses the same
     * paid-order definition as the merchant sales summary. Paid-order sales totals for a payment
     * link, computed on request. Paid means the order's collection has completed. Fully and
     * partially refunded orders still count, and paid_totals reports the amount collected before
     * refunds. Each order counts once even if it has multiple checkout sessions. object.status
     * (Required): string. Whether the link can start new checkouts. Value enum: "active",
     * "inactive". object.subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummary} or
     * null. Present only when `expand` includes `subscription_plan`; `null` when expanded and
     * there is no related subscription plan. object.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummary}. A subscription plan's summary fields, including name,
     * billing interval, currency, and status, returned when the plan is expanded.
     * object.subscription_plan.anyOf[2] (Value): null. object.subscription_plan_id (Optional):
     * string. ID of the subscription plan the link sells. Absent for a link that doesn't sell a
     * subscription. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". object.tax (Optional): {@link
     * CheckoutTaxConfig}. Tax settings for checkouts started from this link. Whether tax is
     * collected for a checkout session or payment link. object.theme (Optional): {@link
     * ThemeConfig}. The title and colors for checkouts started from this link, over your branding
     * settings. Colors and title applied to a payment link's checkout page. object.tip (Optional):
     * {@link CheckoutTipConfig}. Tip options for checkouts started from this link. Tip settings
     * for a checkout: whether tips are enabled, the percent or fixed amount options, the default
     * tip, and custom tips. object.total_quantity_sold (Required): integer. Whole-number quantity;
     * fractional quantities are not supported. Format: int32. object.updated_at (Required):
     * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.url
     * (Required): string. URL buyers open to use the link. object.version (Required): integer.
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.buyer_fields (Optional): {@link
     * CheckoutBuyerFieldsPreviousAttributes} or null. What checkout asks the buyer for. Address
     * and contact requirements use your checkout settings when omitted. Company name collection
     * and marketing opt-in are off unless configured here.
     * previous_attributes.buyer_fields.anyOf[1] (Value): {@link
     * CheckoutBuyerFieldsPreviousAttributes}. previous_attributes.buyer_fields.anyOf[2] (Value):
     * null. previous_attributes.checkout_session_expires_in_seconds (Optional): integer or null.
     * Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use
     * your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that.
     * previous_attributes.checkout_session_expires_in_seconds.anyOf[1] (Value): integer. Seconds
     * each checkout session the link starts stays open, from 60 to 86,400. Omit it to use your
     * checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that. Format:
     * int64. minimum: 60. maximum: 86400.
     * previous_attributes.checkout_session_expires_in_seconds.anyOf[2] (Value): null.
     * previous_attributes.completed_count (Optional): integer or null. Number of paid checkout
     * sessions started from this link. previous_attributes.completed_count.anyOf[1] (Value):
     * integer. Number of paid checkout sessions started from this link. Format: int32.
     * previous_attributes.completed_count.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.custom_fields
     * (Optional): Array of {@link PaymentLinkCustomFieldPreviousAttributes} or null. Questions
     * buyers answer before paying. Answers are recorded on the order and checkout session in
     * `custom_field_answers`. previous_attributes.custom_fields.anyOf[1] (Value): Array of {@link
     * PaymentLinkCustomFieldPreviousAttributes}. Questions buyers answer before paying. Answers
     * are recorded on the order and checkout session in `custom_field_answers`.
     * previous_attributes.custom_fields.anyOf[1][] (Value): {@link
     * PaymentLinkCustomFieldPreviousAttributes}. previous_attributes.custom_fields.anyOf[2]
     * (Value): null. previous_attributes.custom_text (Optional): {@link
     * CheckoutCustomTextConfigPreviousAttributes} or null. Custom text for checkouts started from
     * this link. previous_attributes.custom_text.anyOf[1] (Value): {@link
     * CheckoutCustomTextConfigPreviousAttributes}. previous_attributes.custom_text.anyOf[2]
     * (Value): null. previous_attributes.delivery_method_ids (Optional): Array of string or null.
     * Delivery methods the link offers. Empty when the link has none, and then its checkouts offer
     * settings.checkout.default_delivery_methods when the order has items to deliver.
     * previous_attributes.delivery_method_ids.anyOf[1] (Value): Array of string. Delivery methods
     * the link offers. Empty when the link has none, and then its checkouts offer
     * settings.checkout.default_delivery_methods when the order has items to deliver.
     * previous_attributes.delivery_method_ids.anyOf[1][] (Value): string. Example:
     * "dmet_01KEZF7C00YSG3X2D1TZJ36TM0". previous_attributes.delivery_method_ids.anyOf[2] (Value):
     * null. previous_attributes.description (Optional): string or null. Text about what the link
     * sells, returned to buyers when they open it. previous_attributes.description.anyOf[1]
     * (Value): string. Text about what the link sells, returned to buyers when they open it.
     * previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.donation_max_amount_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Largest amount a buyer can give on a donation link.
     * Must be greater than zero and greater than or equal to donation_min_amount_money. Omit on
     * create for no maximum. previous_attributes.donation_max_amount_money.anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. previous_attributes.donation_max_amount_money.anyOf[2]
     * (Value): null. previous_attributes.donation_min_amount_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Smallest amount a buyer can give on a donation link.
     * previous_attributes.donation_min_amount_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.donation_min_amount_money.anyOf[2]
     * (Value): null. previous_attributes.donation_suggested_amount_money_options (Optional): Array
     * of {@link MoneyValuePreviousAttributes} or null. Amounts a donation link offers as one-tap
     * choices. Use the same currency for all suggested amounts and both bounds.
     * previous_attributes.donation_suggested_amount_money_options.anyOf[1] (Value): Array of
     * {@link MoneyValuePreviousAttributes}. Amounts a donation link offers as one-tap choices. Use
     * the same currency for all suggested amounts and both bounds.
     * previous_attributes.donation_suggested_amount_money_options.anyOf[1][] (Value): {@link
     * MoneyValuePreviousAttributes}.
     * previous_attributes.donation_suggested_amount_money_options.anyOf[2] (Value): null.
     * previous_attributes.event_config (Optional): {@link
     * PaymentLinkEventConfigPreviousAttributes} or null. Event details for an `event` link: when
     * and where it takes place and how many tickets it sells.
     * previous_attributes.event_config.anyOf[1] (Value): {@link
     * PaymentLinkEventConfigPreviousAttributes}. previous_attributes.event_config.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.image
     * (Optional): {@link ImageAttachmentPreviousAttributes} or null. Image shown to buyers with
     * the link. previous_attributes.image.anyOf[1] (Value): {@link
     * ImageAttachmentPreviousAttributes}. previous_attributes.image.anyOf[2] (Value): null.
     * previous_attributes.inactive_message (Optional): string or null. Message to show the buyer
     * when the link is inactive. previous_attributes.inactive_message.anyOf[1] (Value): string.
     * Message to show the buyer when the link is inactive.
     * previous_attributes.inactive_message.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. The inventory location or routing policy
     * that supplies stock for the link's catalog lines. Absent when using the implicit
     * single-Location fallback, which is evaluated again on use.
     * previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.is_sold_out (Optional): boolean or null. True when event capacity is
     * exhausted, every event tier is sold out, or a required catalog line cannot be bought at its
     * minimum. A choice line is sold out when every offered variant is sold out. Evaluated
     * independently of status and the sales window on reads and when Flint renders a webhook.
     * Omitted when stock could not be read and on write responses.
     * previous_attributes.is_sold_out.anyOf[1] (Value): boolean. True when event capacity is
     * exhausted, every event tier is sold out, or a required catalog line cannot be bought at its
     * minimum. A choice line is sold out when every offered variant is sold out. Evaluated
     * independently of status and the sales window on reads and when Flint renders a webhook.
     * Omitted when stock could not be read and on write responses.
     * previous_attributes.is_sold_out.anyOf[2] (Value): null. previous_attributes.legal
     * (Optional): {@link CheckoutLegalConfigPreviousAttributes} or null. The terms and policy
     * links checkouts started from this link show the buyer. previous_attributes.legal.anyOf[1]
     * (Value): {@link CheckoutLegalConfigPreviousAttributes}. previous_attributes.legal.anyOf[2]
     * (Value): null. previous_attributes.line_items (Optional): Array of {@link
     * PaymentLinkLineItemPreviousAttributes} or null. What the link sells.
     * previous_attributes.line_items.anyOf[1] (Value): Array of {@link
     * PaymentLinkLineItemPreviousAttributes}. What the link sells.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * PaymentLinkLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.max_completions (Optional): integer or null. Most payments the
     * link accepts, counted by `completed_count`. Absent means no limit. Once the limit is
     * reached, resolving the link fails with a request error. It can't be set below
     * `completed_count`. previous_attributes.max_completions.anyOf[1] (Value): integer. Most
     * payments the link accepts, counted by `completed_count`. Absent means no limit. Once the
     * limit is reached, resolving the link fails with a request error. It can't be set below
     * `completed_count`. Format: int32. previous_attributes.max_completions.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.name (Optional): string or null. Name of the payment link.
     * previous_attributes.name.anyOf[1] (Value): string. Name of the payment link.
     * previous_attributes.name.anyOf[2] (Value): null. previous_attributes.payment_link_id
     * (Optional): string or null. Unique identifier for this payment link, prefixed `pl_`.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. Unique identifier for this
     * payment link, prefixed `pl_`. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_link_type (Optional): string or null. What kind of link this is.
     * Value enum: "standard", "donation", "event". previous_attributes.payment_link_type.anyOf[1]
     * (Value): string. What kind of link this is. Value enum: "standard", "donation", "event".
     * previous_attributes.payment_link_type.anyOf[2] (Value): null. previous_attributes.payments
     * (Optional): {@link CheckoutPaymentConfigPreviousAttributes} or null. Payment options for
     * checkouts started from this link. previous_attributes.payments.anyOf[1] (Value): {@link
     * CheckoutPaymentConfigPreviousAttributes}. previous_attributes.payments.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The platform fee rule copied to checkouts
     * started from this link. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.promotion_config (Optional): {@link
     * CheckoutPromotionConfigPreviousAttributes} or null. Whether automatic promotions apply to
     * checkouts started from this link and whether buyers can enter promotion codes.
     * previous_attributes.promotion_config.anyOf[1] (Value): {@link
     * CheckoutPromotionConfigPreviousAttributes}. previous_attributes.promotion_config.anyOf[2]
     * (Value): null. previous_attributes.redirects (Optional): {@link
     * CheckoutRedirectsPreviousAttributes} or null. Where checkout sessions started from this
     * payment link send the buyer after payment, cancellation, or expiration.
     * previous_attributes.redirects.anyOf[1] (Value): {@link CheckoutRedirectsPreviousAttributes}.
     * previous_attributes.redirects.anyOf[2] (Value): null. previous_attributes.sales_end_at
     * (Optional): string or null. RFC3339 timestamp after which the link stops starting checkouts
     * and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do
     * not end on their own, except that an event link without sales_end_at stops selling at
     * event_config.event_at. A checkout opened before the end can still start payment for up to 15
     * minutes after it. previous_attributes.sales_end_at.anyOf[1] (Value): string. RFC3339
     * timestamp after which the link stops starting checkouts and resolve fails with
     * `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own,
     * except that an event link without sales_end_at stops selling at event_config.event_at. A
     * checkout opened before the end can still start payment for up to 15 minutes after it.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.sales_end_at.anyOf[2] (Value): null. previous_attributes.sales_start_at
     * (Optional): string or null. RFC3339 timestamp when buyers can first start a checkout from
     * this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED
     * and reason sales_not_started. Must be earlier than the link’s sales end, including the event
     * start when no explicit end is set. previous_attributes.sales_start_at.anyOf[1] (Value):
     * string. RFC3339 timestamp when buyers can first start a checkout from this link. Stored to
     * nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason
     * sales_not_started. Must be earlier than the link’s sales end, including the event start when
     * no explicit end is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.sales_start_at.anyOf[2] (Value): null. previous_attributes.sales_summary
     * (Optional): {@link PaymentLinkSalesSummaryPreviousAttributes} or null. Present only with
     * expand=sales_summary on GET /v1/payment-links or GET /v1/payment-links/{payment_link_id}.
     * Available to merchant callers, including dashboard sessions and API keys with
     * checkouts.payment_links.read. Uses the same paid-order definition as the merchant sales
     * summary. previous_attributes.sales_summary.anyOf[1] (Value): {@link
     * PaymentLinkSalesSummaryPreviousAttributes}. previous_attributes.sales_summary.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. Whether the link can
     * start new checkouts. Value enum: "active", "inactive". previous_attributes.status.anyOf[1]
     * (Value): string. Whether the link can start new checkouts. Value enum: "active", "inactive".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_plan
     * (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only
     * when `expand` includes `subscription_plan`; `null` when expanded and there is no related
     * subscription plan. previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. ID of the subscription
     * plan the link sells. Absent for a link that doesn't sell a subscription.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the subscription
     * plan the link sells. Absent for a link that doesn't sell a subscription. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV". previous_attributes.subscription_plan_id.anyOf[2]
     * (Value): null. previous_attributes.tax (Optional): {@link SubscriptionTaxPreviousAttributes}
     * or null. Tax settings for checkouts started from this link. previous_attributes.tax.anyOf[1]
     * (Value): {@link SubscriptionTaxPreviousAttributes}. previous_attributes.tax.anyOf[2]
     * (Value): null. previous_attributes.theme (Optional): {@link ThemeConfigPreviousAttributes}
     * or null. The title and colors for checkouts started from this link, over your branding
     * settings. previous_attributes.theme.anyOf[1] (Value): {@link ThemeConfigPreviousAttributes}.
     * previous_attributes.theme.anyOf[2] (Value): null. previous_attributes.tip (Optional): {@link
     * CheckoutTipConfigPreviousAttributes} or null. Tip options for checkouts started from this
     * link. previous_attributes.tip.anyOf[1] (Value): {@link CheckoutTipConfigPreviousAttributes}.
     * previous_attributes.tip.anyOf[2] (Value): null. previous_attributes.total_quantity_sold
     * (Optional): integer or null. Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.total_quantity_sold.anyOf[1] (Value): integer. Whole-number quantity;
     * fractional quantities are not supported. Format: int32.
     * previous_attributes.total_quantity_sold.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.url (Optional): string or null. URL buyers open to use the link.
     * previous_attributes.url.anyOf[1] (Value): string. URL buyers open to use the link.
     * previous_attributes.url.anyOf[2] (Value): null. previous_attributes.version (Optional):
     * integer or null. Current version of this resource's owned state. Send it as
     * `expected_version` when changing the resource to reject a stale write.
     * previous_attributes.version.anyOf[1] (Value): integer. Current version of this resource's
     * owned state. Send it as `expected_version` when changing the resource to reject a stale
     * write. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * buyer_fields (Optional): {@link CheckoutBuyerFields}. What checkout asks the buyer for.
         * Address and contact requirements use your checkout settings when omitted. Company name
         * collection and marketing opt-in are off unless configured here.
         * checkout_session_expires_in_seconds (Optional): integer. Seconds each checkout session
         * the link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or
         * 24 hours. It doesn't end the link; use sales_end_at for that. Format: int64. minimum:
         * 60. maximum: 86400. completed_count (Required): integer. Number of paid checkout
         * sessions started from this link. Format: int32. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". custom_fields (Optional):
         * Array of {@link PaymentLinkCustomField}. Questions buyers answer before paying. Answers
         * are recorded on the order and checkout session in `custom_field_answers`.
         * custom_fields[] (Value): {@link PaymentLinkCustomField}. A custom field on a payment
         * link that collects an answer from the buyer. custom_text (Optional): {@link
         * CheckoutCustomTextConfig}. Custom text for checkouts started from this link. Custom text
         * shown in checkout: an order summary message and a shipping address label.
         * delivery_method_ids (Required): Array of string. Delivery methods the link offers. Empty
         * when the link has none, and then its checkouts offer
         * settings.checkout.default_delivery_methods when the order has items to deliver.
         * delivery_method_ids[] (Value): string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
         * description (Optional): string. Text about what the link sells, returned to buyers when
         * they open it. donation_max_amount_money (Optional): {@link MoneyValue}. Largest amount a
         * buyer can give on a donation link. Must be greater than zero and greater than or equal
         * to donation_min_amount_money. Omit on create for no maximum. Monetary amount represented
         * as integer minor units plus an ISO 4217 currency code. donation_min_amount_money
         * (Optional): {@link MoneyValue}. Smallest amount a buyer can give on a donation link.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * donation_suggested_amount_money_options (Optional): Array of {@link MoneyValue}. Amounts
         * a donation link offers as one-tap choices. Use the same currency for all suggested
         * amounts and both bounds. donation_suggested_amount_money_options[] (Value): {@link
         * MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217
         * currency code. event_config (Optional): {@link PaymentLinkEventConfig}. Event details
         * for an `event` link: when and where it takes place and how many tickets it sells. Event
         * settings on an event payment link, such as its date, venue, ticket limit, and ticket
         * emails. external_reference_id (Optional): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842". image
         * (Optional): {@link ImageAttachment}. Image shown to buyers with the link. An image
         * attached to a resource, with its display properties and attachment metadata.
         * inactive_message (Optional): string. Message to show the buyer when the link is
         * inactive. inventory_routing_source (Optional): {@link InventoryRoutingSource}. The
         * inventory location or routing policy that supplies stock for the link's catalog lines.
         * Absent when using the implicit single-Location fallback, which is evaluated again on
         * use. Where an order, payment link, or reservation routes inventory from: a fixed
         * Location, an inventory allocation policy, or one policy revision. is_sold_out
         * (Optional): boolean. True when event capacity is exhausted, every event tier is sold
         * out, or a required catalog line cannot be bought at its minimum. A choice line is sold
         * out when every offered variant is sold out. Evaluated independently of status and the
         * sales window on reads and when Flint renders a webhook. Omitted when stock could not be
         * read and on write responses. legal (Optional): {@link LegalSettings}. The terms and
         * policy links checkouts started from this link show the buyer. Legal settings for a
         * checkout: whether buyers must accept terms, and links to the terms, refund policy,
         * shipping policy, and contract. line_items (Optional): Array of {@link
         * PaymentLinkLineItem}. What the link sells. line_items[] (Value): {@link
         * PaymentLinkLineItem}. A line item on a payment link. max_completions (Optional):
         * integer. Most payments the link accepts, counted by `completed_count`. Absent means no
         * limit. Once the limit is reached, resolving the link fails with a request error. It
         * can't be set below `completed_count`. Format: int32. merchant_id (Required): string. ID
         * of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
         * metadata (Optional): {@link MetadataMap}. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a
         * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
         * follow the limits on MetadataInput and MetadataPatchInput; maps written before those
         * limits may not satisfy them. name (Required): string. Name of the payment link.
         * payment_link_id (Required): string. Unique identifier for this payment link, prefixed
         * `pl_`. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_type (Optional): string.
         * What kind of link this is. Value enum: "standard", "donation", "event". payments
         * (Optional): {@link CheckoutPaymentConfig}. Payment options for checkouts started from
         * this link. Payment settings for a checkout: the enabled payment options and a note shown
         * with payment. platform_fee_rule (Optional): {@link PlatformFeeRule}. The platform fee
         * rule copied to checkouts started from this link. The rule that sets the platform fee for
         * each payment. promotion_config (Optional): {@link CheckoutPromotionConfig}. Whether
         * automatic promotions apply to checkouts started from this link and whether buyers can
         * enter promotion codes. Promotion settings for a checkout: whether automatic promotions
         * apply and whether the buyer can apply promotion codes. redirects (Optional): {@link
         * CheckoutRedirects}. Where checkout sessions started from this payment link send the
         * buyer after payment, cancellation, or expiration. Where hosted checkout sends the buyer.
         * Not allowed when surface is headless; use payment_return_url. sales_end_at (Optional):
         * string. RFC3339 timestamp after which the link stops starting checkouts and resolve
         * fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end
         * on their own, except that an event link without sales_end_at stops selling at
         * event_config.event_at. A checkout opened before the end can still start payment for up
         * to 15 minutes after it. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * sales_start_at (Optional): string. RFC3339 timestamp when buyers can first start a
         * checkout from this link. Stored to nanosecond precision. Before it, resolve fails with
         * ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales
         * end, including the event start when no explicit end is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". sales_summary (Optional): {@link
         * WebhookSnapshotPaymentLinkSalesSummary}. Present only with expand=sales_summary on GET
         * /v1/payment-links or GET /v1/payment-links/{payment_link_id}. Available to merchant
         * callers, including dashboard sessions and API keys with checkouts.payment_links.read.
         * Uses the same paid-order definition as the merchant sales summary. Paid-order sales
         * totals for a payment link, computed on request. Paid means the order's collection has
         * completed. Fully and partially refunded orders still count, and paid_totals reports the
         * amount collected before refunds. Each order counts once even if it has multiple checkout
         * sessions. status (Required): string. Whether the link can start new checkouts. Value
         * enum: "active", "inactive". subscription_plan (Optional): {@link
         * ExpandedSubscriptionPlanSummary} or null. Present only when `expand` includes
         * `subscription_plan`; `null` when expanded and there is no related subscription plan.
         * subscription_plan.anyOf[1] (Value): {@link ExpandedSubscriptionPlanSummary}. A
         * subscription plan's summary fields, including name, billing interval, currency, and
         * status, returned when the plan is expanded. subscription_plan.anyOf[2] (Value): null.
         * subscription_plan_id (Optional): string. ID of the subscription plan the link sells.
         * Absent for a link that doesn't sell a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". tax (Optional): {@link CheckoutTaxConfig}. Tax
         * settings for checkouts started from this link. Whether tax is collected for a checkout
         * session or payment link. theme (Optional): {@link ThemeConfig}. The title and colors for
         * checkouts started from this link, over your branding settings. Colors and title applied
         * to a payment link's checkout page. tip (Optional): {@link CheckoutTipConfig}. Tip
         * options for checkouts started from this link. Tip settings for a checkout: whether tips
         * are enabled, the percent or fixed amount options, the default tip, and custom tips.
         * total_quantity_sold (Required): integer. Whole-number quantity; fractional quantities
         * are not supported. Format: int32. updated_at (Required): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". url (Required): string. URL buyers
         * open to use the link. version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: int64.
         */
        "object": {
            /**
             * What checkout asks the buyer for. Address and contact requirements use your checkout
             * settings when omitted. Company name collection and marketing opt-in are off unless
             * configured here.
             */
            "buyer_fields"?: CheckoutBuyerFields;
            /**
             * Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it
             * to use your checkout settings, or 24 hours. It doesn't end the link; use
             * sales_end_at for that. Format: int64. minimum: 60. maximum: 86400.
             */
            "checkout_session_expires_in_seconds"?: number;
            /** Number of paid checkout sessions started from this link. Format: int32. */
            "completed_count": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Questions buyers answer before paying. Answers are recorded on the order and
             * checkout session in `custom_field_answers`. [] (Value): {@link
             * PaymentLinkCustomField}. A custom field on a payment link that collects an answer
             * from the buyer.
             */
            "custom_fields"?: Array<PaymentLinkCustomField>;
            /**
             * Custom text for checkouts started from this link. Custom text shown in checkout: an
             * order summary message and a shipping address label.
             */
            "custom_text"?: CheckoutCustomTextConfig;
            /**
             * Delivery methods the link offers. Empty when the link has none, and then its
             * checkouts offer settings.checkout.default_delivery_methods when the order has items
             * to deliver. [] (Value): string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
             */
            "delivery_method_ids": Array<string>;
            /** Text about what the link sells, returned to buyers when they open it. */
            "description"?: string;
            /**
             * Largest amount a buyer can give on a donation link. Must be greater than zero and
             * greater than or equal to donation_min_amount_money. Omit on create for no maximum.
             * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "donation_max_amount_money"?: MoneyValue;
            /**
             * Smallest amount a buyer can give on a donation link. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "donation_min_amount_money"?: MoneyValue;
            /**
             * Amounts a donation link offers as one-tap choices. Use the same currency for all
             * suggested amounts and both bounds. [] (Value): {@link MoneyValue}. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "donation_suggested_amount_money_options"?: Array<MoneyValue>;
            /**
             * Event details for an `event` link: when and where it takes place and how many
             * tickets it sells. Event settings on an event payment link, such as its date, venue,
             * ticket limit, and ticket emails.
             */
            "event_config"?: PaymentLinkEventConfig;
            /**
             * Caller-owned identifier for this resource in an external system. maxLength: 255.
             * Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Image shown to buyers with the link. An image attached to a resource, with its
             * display properties and attachment metadata.
             */
            "image"?: ImageAttachment;
            /** Message to show the buyer when the link is inactive. */
            "inactive_message"?: string;
            /**
             * The inventory location or routing policy that supplies stock for the link's catalog
             * lines. Absent when using the implicit single-Location fallback, which is evaluated
             * again on use. Where an order, payment link, or reservation routes inventory from: a
             * fixed Location, an inventory allocation policy, or one policy revision.
             */
            "inventory_routing_source"?: InventoryRoutingSource;
            /**
             * True when event capacity is exhausted, every event tier is sold out, or a required
             * catalog line cannot be bought at its minimum. A choice line is sold out when every
             * offered variant is sold out. Evaluated independently of status and the sales window
             * on reads and when Flint renders a webhook. Omitted when stock could not be read and
             * on write responses.
             */
            "is_sold_out"?: boolean;
            /**
             * The terms and policy links checkouts started from this link show the buyer. Legal
             * settings for a checkout: whether buyers must accept terms, and links to the terms,
             * refund policy, shipping policy, and contract.
             */
            "legal"?: LegalSettings;
            /**
             * What the link sells. [] (Value): {@link PaymentLinkLineItem}. A line item on a
             * payment link.
             */
            "line_items"?: Array<PaymentLinkLineItem>;
            /**
             * Most payments the link accepts, counted by `completed_count`. Absent means no limit.
             * Once the limit is reached, resolving the link fails with a request error. It can't
             * be set below `completed_count`. Format: int32.
             */
            "max_completions"?: number;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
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
             * Payment options for checkouts started from this link. Payment settings for a
             * checkout: the enabled payment options and a note shown with payment.
             */
            "payments"?: CheckoutPaymentConfig;
            /**
             * The platform fee rule copied to checkouts started from this link. The rule that sets
             * the platform fee for each payment.
             */
            "platform_fee_rule"?: PlatformFeeRule;
            /**
             * Whether automatic promotions apply to checkouts started from this link and whether
             * buyers can enter promotion codes. Promotion settings for a checkout: whether
             * automatic promotions apply and whether the buyer can apply promotion codes.
             */
            "promotion_config"?: CheckoutPromotionConfig;
            /**
             * Where checkout sessions started from this payment link send the buyer after payment,
             * cancellation, or expiration. Where hosted checkout sends the buyer. Not allowed when
             * surface is headless; use payment_return_url.
             */
            "redirects"?: CheckoutRedirects;
            /**
             * RFC3339 timestamp after which the link stops starting checkouts and resolve fails
             * with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on
             * their own, except that an event link without sales_end_at stops selling at
             * event_config.event_at. A checkout opened before the end can still start payment for
             * up to 15 minutes after it. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "sales_end_at"?: string;
            /**
             * RFC3339 timestamp when buyers can first start a checkout from this link. Stored to
             * nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason
             * sales_not_started. Must be earlier than the link’s sales end, including the event
             * start when no explicit end is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "sales_start_at"?: string;
            /**
             * Present only with expand=sales_summary on GET /v1/payment-links or GET
             * /v1/payment-links/{payment_link_id}. Available to merchant callers, including
             * dashboard sessions and API keys with checkouts.payment_links.read. Uses the same
             * paid-order definition as the merchant sales summary. Paid-order sales totals for a
             * payment link, computed on request. Paid means the order's collection has completed.
             * Fully and partially refunded orders still count, and paid_totals reports the amount
             * collected before refunds. Each order counts once even if it has multiple checkout
             * sessions.
             */
            "sales_summary"?: WebhookSnapshotPaymentLinkSalesSummary;
            /** Whether the link can start new checkouts. Value enum: "active", "inactive". */
            "status": "active" | "inactive" | (string & {});
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummary}. A subscription plan's summary fields, including
             * name, billing interval, currency, and status, returned when the plan is expanded.
             * anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummary) | (null));
            /**
             * ID of the subscription plan the link sells. Absent for a link that doesn't sell a
             * subscription. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
             */
            "subscription_plan_id"?: string;
            /**
             * Tax settings for checkouts started from this link. Whether tax is collected for a
             * checkout session or payment link.
             */
            "tax"?: CheckoutTaxConfig;
            /**
             * The title and colors for checkouts started from this link, over your branding
             * settings. Colors and title applied to a payment link's checkout page.
             */
            "theme"?: ThemeConfig;
            /**
             * Tip options for checkouts started from this link. Tip settings for a checkout:
             * whether tips are enabled, the percent or fixed amount options, the default tip, and
             * custom tips.
             */
            "tip"?: CheckoutTipConfig;
            /** Whole-number quantity; fractional quantities are not supported. Format: int32. */
            "total_quantity_sold": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /** URL buyers open to use the link. */
            "url": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: int64.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. buyer_fields (Optional): {@link
         * CheckoutBuyerFieldsPreviousAttributes} or null. What checkout asks the buyer for.
         * Address and contact requirements use your checkout settings when omitted. Company name
         * collection and marketing opt-in are off unless configured here. buyer_fields.anyOf[1]
         * (Value): {@link CheckoutBuyerFieldsPreviousAttributes}. buyer_fields.anyOf[2] (Value):
         * null. checkout_session_expires_in_seconds (Optional): integer or null. Seconds each
         * checkout session the link starts stays open, from 60 to 86,400. Omit it to use your
         * checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that.
         * checkout_session_expires_in_seconds.anyOf[1] (Value): integer. Seconds each checkout
         * session the link starts stays open, from 60 to 86,400. Omit it to use your checkout
         * settings, or 24 hours. It doesn't end the link; use sales_end_at for that. Format:
         * int64. minimum: 60. maximum: 86400. checkout_session_expires_in_seconds.anyOf[2]
         * (Value): null. completed_count (Optional): integer or null. Number of paid checkout
         * sessions started from this link. completed_count.anyOf[1] (Value): integer. Number of
         * paid checkout sessions started from this link. Format: int32. completed_count.anyOf[2]
         * (Value): null. created_at (Optional): string or null. RFC3339 timestamp.
         * created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. custom_fields (Optional):
         * Array of {@link PaymentLinkCustomFieldPreviousAttributes} or null. Questions buyers
         * answer before paying. Answers are recorded on the order and checkout session in
         * `custom_field_answers`. custom_fields.anyOf[1] (Value): Array of {@link
         * PaymentLinkCustomFieldPreviousAttributes}. Questions buyers answer before paying.
         * Answers are recorded on the order and checkout session in `custom_field_answers`.
         * custom_fields.anyOf[1][] (Value): {@link PaymentLinkCustomFieldPreviousAttributes}.
         * custom_fields.anyOf[2] (Value): null. custom_text (Optional): {@link
         * CheckoutCustomTextConfigPreviousAttributes} or null. Custom text for checkouts started
         * from this link. custom_text.anyOf[1] (Value): {@link
         * CheckoutCustomTextConfigPreviousAttributes}. custom_text.anyOf[2] (Value): null.
         * delivery_method_ids (Optional): Array of string or null. Delivery methods the link
         * offers. Empty when the link has none, and then its checkouts offer
         * settings.checkout.default_delivery_methods when the order has items to deliver.
         * delivery_method_ids.anyOf[1] (Value): Array of string. Delivery methods the link offers.
         * Empty when the link has none, and then its checkouts offer
         * settings.checkout.default_delivery_methods when the order has items to deliver.
         * delivery_method_ids.anyOf[1][] (Value): string. Example:
         * "dmet_01KEZF7C00YSG3X2D1TZJ36TM0". delivery_method_ids.anyOf[2] (Value): null.
         * description (Optional): string or null. Text about what the link sells, returned to
         * buyers when they open it. description.anyOf[1] (Value): string. Text about what the link
         * sells, returned to buyers when they open it. description.anyOf[2] (Value): null.
         * donation_max_amount_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * Largest amount a buyer can give on a donation link. Must be greater than zero and
         * greater than or equal to donation_min_amount_money. Omit on create for no maximum.
         * donation_max_amount_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * donation_max_amount_money.anyOf[2] (Value): null. donation_min_amount_money (Optional):
         * {@link MoneyValuePreviousAttributes} or null. Smallest amount a buyer can give on a
         * donation link. donation_min_amount_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. donation_min_amount_money.anyOf[2] (Value): null.
         * donation_suggested_amount_money_options (Optional): Array of {@link
         * MoneyValuePreviousAttributes} or null. Amounts a donation link offers as one-tap
         * choices. Use the same currency for all suggested amounts and both bounds.
         * donation_suggested_amount_money_options.anyOf[1] (Value): Array of {@link
         * MoneyValuePreviousAttributes}. Amounts a donation link offers as one-tap choices. Use
         * the same currency for all suggested amounts and both bounds.
         * donation_suggested_amount_money_options.anyOf[1][] (Value): {@link
         * MoneyValuePreviousAttributes}. donation_suggested_amount_money_options.anyOf[2] (Value):
         * null. event_config (Optional): {@link PaymentLinkEventConfigPreviousAttributes} or null.
         * Event details for an `event` link: when and where it takes place and how many tickets it
         * sells. event_config.anyOf[1] (Value): {@link PaymentLinkEventConfigPreviousAttributes}.
         * event_config.anyOf[2] (Value): null. external_reference_id (Optional): string or null.
         * Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. image (Optional): {@link
         * ImageAttachmentPreviousAttributes} or null. Image shown to buyers with the link.
         * image.anyOf[1] (Value): {@link ImageAttachmentPreviousAttributes}. image.anyOf[2]
         * (Value): null. inactive_message (Optional): string or null. Message to show the buyer
         * when the link is inactive. inactive_message.anyOf[1] (Value): string. Message to show
         * the buyer when the link is inactive. inactive_message.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. The inventory location or routing policy that supplies stock for the link's
         * catalog lines. Absent when using the implicit single-Location fallback, which is
         * evaluated again on use. inventory_routing_source.anyOf[1] (Value): {@link
         * InventoryRoutingSourcePreviousAttributes}. inventory_routing_source.anyOf[2] (Value):
         * null. is_sold_out (Optional): boolean or null. True when event capacity is exhausted,
         * every event tier is sold out, or a required catalog line cannot be bought at its
         * minimum. A choice line is sold out when every offered variant is sold out. Evaluated
         * independently of status and the sales window on reads and when Flint renders a webhook.
         * Omitted when stock could not be read and on write responses. is_sold_out.anyOf[1]
         * (Value): boolean. True when event capacity is exhausted, every event tier is sold out,
         * or a required catalog line cannot be bought at its minimum. A choice line is sold out
         * when every offered variant is sold out. Evaluated independently of status and the sales
         * window on reads and when Flint renders a webhook. Omitted when stock could not be read
         * and on write responses. is_sold_out.anyOf[2] (Value): null. legal (Optional): {@link
         * CheckoutLegalConfigPreviousAttributes} or null. The terms and policy links checkouts
         * started from this link show the buyer. legal.anyOf[1] (Value): {@link
         * CheckoutLegalConfigPreviousAttributes}. legal.anyOf[2] (Value): null. line_items
         * (Optional): Array of {@link PaymentLinkLineItemPreviousAttributes} or null. What the
         * link sells. line_items.anyOf[1] (Value): Array of {@link
         * PaymentLinkLineItemPreviousAttributes}. What the link sells. line_items.anyOf[1][]
         * (Value): {@link PaymentLinkLineItemPreviousAttributes}. line_items.anyOf[2] (Value):
         * null. max_completions (Optional): integer or null. Most payments the link accepts,
         * counted by `completed_count`. Absent means no limit. Once the limit is reached,
         * resolving the link fails with a request error. It can't be set below `completed_count`.
         * max_completions.anyOf[1] (Value): integer. Most payments the link accepts, counted by
         * `completed_count`. Absent means no limit. Once the limit is reached, resolving the link
         * fails with a request error. It can't be set below `completed_count`. Format: int32.
         * max_completions.anyOf[2] (Value): null. merchant_id (Optional): string or null. ID of
         * the merchant this resource belongs to. merchant_id.anyOf[1] (Value): string. ID of the
         * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
         * merchant_id.anyOf[2] (Value): null. metadata (Optional): {@link MetadataMap} or null.
         * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. name
         * (Optional): string or null. Name of the payment link. name.anyOf[1] (Value): string.
         * Name of the payment link. name.anyOf[2] (Value): null. payment_link_id (Optional):
         * string or null. Unique identifier for this payment link, prefixed `pl_`.
         * payment_link_id.anyOf[1] (Value): string. Unique identifier for this payment link,
         * prefixed `pl_`. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2]
         * (Value): null. payment_link_type (Optional): string or null. What kind of link this is.
         * Value enum: "standard", "donation", "event". payment_link_type.anyOf[1] (Value): string.
         * What kind of link this is. Value enum: "standard", "donation", "event".
         * payment_link_type.anyOf[2] (Value): null. payments (Optional): {@link
         * CheckoutPaymentConfigPreviousAttributes} or null. Payment options for checkouts started
         * from this link. payments.anyOf[1] (Value): {@link
         * CheckoutPaymentConfigPreviousAttributes}. payments.anyOf[2] (Value): null.
         * platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes} or null. The
         * platform fee rule copied to checkouts started from this link. platform_fee_rule.anyOf[1]
         * (Value): {@link PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value):
         * null. promotion_config (Optional): {@link CheckoutPromotionConfigPreviousAttributes} or
         * null. Whether automatic promotions apply to checkouts started from this link and whether
         * buyers can enter promotion codes. promotion_config.anyOf[1] (Value): {@link
         * CheckoutPromotionConfigPreviousAttributes}. promotion_config.anyOf[2] (Value): null.
         * redirects (Optional): {@link CheckoutRedirectsPreviousAttributes} or null. Where
         * checkout sessions started from this payment link send the buyer after payment,
         * cancellation, or expiration. redirects.anyOf[1] (Value): {@link
         * CheckoutRedirectsPreviousAttributes}. redirects.anyOf[2] (Value): null. sales_end_at
         * (Optional): string or null. RFC3339 timestamp after which the link stops starting
         * checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset
         * means sales do not end on their own, except that an event link without sales_end_at
         * stops selling at event_config.event_at. A checkout opened before the end can still start
         * payment for up to 15 minutes after it. sales_end_at.anyOf[1] (Value): string. RFC3339
         * timestamp after which the link stops starting checkouts and resolve fails with
         * `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their
         * own, except that an event link without sales_end_at stops selling at
         * event_config.event_at. A checkout opened before the end can still start payment for up
         * to 15 minutes after it. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * sales_end_at.anyOf[2] (Value): null. sales_start_at (Optional): string or null. RFC3339
         * timestamp when buyers can first start a checkout from this link. Stored to nanosecond
         * precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason
         * sales_not_started. Must be earlier than the link’s sales end, including the event start
         * when no explicit end is set. sales_start_at.anyOf[1] (Value): string. RFC3339 timestamp
         * when buyers can first start a checkout from this link. Stored to nanosecond precision.
         * Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be
         * earlier than the link’s sales end, including the event start when no explicit end is
         * set. Format: date-time. Example: "2026-08-02T16:00:00Z". sales_start_at.anyOf[2]
         * (Value): null. sales_summary (Optional): {@link
         * PaymentLinkSalesSummaryPreviousAttributes} or null. Present only with
         * expand=sales_summary on GET /v1/payment-links or GET
         * /v1/payment-links/{payment_link_id}. Available to merchant callers, including dashboard
         * sessions and API keys with checkouts.payment_links.read. Uses the same paid-order
         * definition as the merchant sales summary. sales_summary.anyOf[1] (Value): {@link
         * PaymentLinkSalesSummaryPreviousAttributes}. sales_summary.anyOf[2] (Value): null. status
         * (Optional): string or null. Whether the link can start new checkouts. Value enum:
         * "active", "inactive". status.anyOf[1] (Value): string. Whether the link can start new
         * checkouts. Value enum: "active", "inactive". status.anyOf[2] (Value): null.
         * subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes}
         * or null. Present only when `expand` includes `subscription_plan`; `null` when expanded
         * and there is no related subscription plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. ID of the subscription plan the
         * link sells. Absent for a link that doesn't sell a subscription.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan the link
         * sells. Absent for a link that doesn't sell a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null. tax
         * (Optional): {@link SubscriptionTaxPreviousAttributes} or null. Tax settings for
         * checkouts started from this link. tax.anyOf[1] (Value): {@link
         * SubscriptionTaxPreviousAttributes}. tax.anyOf[2] (Value): null. theme (Optional): {@link
         * ThemeConfigPreviousAttributes} or null. The title and colors for checkouts started from
         * this link, over your branding settings. theme.anyOf[1] (Value): {@link
         * ThemeConfigPreviousAttributes}. theme.anyOf[2] (Value): null. tip (Optional): {@link
         * CheckoutTipConfigPreviousAttributes} or null. Tip options for checkouts started from
         * this link. tip.anyOf[1] (Value): {@link CheckoutTipConfigPreviousAttributes}.
         * tip.anyOf[2] (Value): null. total_quantity_sold (Optional): integer or null.
         * Whole-number quantity; fractional quantities are not supported.
         * total_quantity_sold.anyOf[1] (Value): integer. Whole-number quantity; fractional
         * quantities are not supported. Format: int32. total_quantity_sold.anyOf[2] (Value): null.
         * updated_at (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. url (Optional): string or null. URL buyers open to
         * use the link. url.anyOf[1] (Value): string. URL buyers open to use the link.
         * url.anyOf[2] (Value): null. version (Optional): integer or null. Current version of this
         * resource's owned state. Send it as `expected_version` when changing the resource to
         * reject a stale write. version.anyOf[1] (Value): integer. Current version of this
         * resource's owned state. Send it as `expected_version` when changing the resource to
         * reject a stale write. Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * What checkout asks the buyer for. Address and contact requirements use your checkout
             * settings when omitted. Company name collection and marketing opt-in are off unless
             * configured here. anyOf[1] (Value): {@link CheckoutBuyerFieldsPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "buyer_fields"?: ((CheckoutBuyerFieldsPreviousAttributes) | (null));
            /**
             * Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it
             * to use your checkout settings, or 24 hours. It doesn't end the link; use
             * sales_end_at for that. anyOf[1] (Value): integer. Seconds each checkout session the
             * link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or
             * 24 hours. It doesn't end the link; use sales_end_at for that. Format: int64.
             * minimum: 60. maximum: 86400. anyOf[2] (Value): null.
             */
            "checkout_session_expires_in_seconds"?: ((number) | (null));
            /**
             * Number of paid checkout sessions started from this link. anyOf[1] (Value): integer.
             * Number of paid checkout sessions started from this link. Format: int32. anyOf[2]
             * (Value): null.
             */
            "completed_count"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Questions buyers answer before paying. Answers are recorded on the order and
             * checkout session in `custom_field_answers`. anyOf[1] (Value): Array of {@link
             * PaymentLinkCustomFieldPreviousAttributes}. Questions buyers answer before paying.
             * Answers are recorded on the order and checkout session in `custom_field_answers`.
             * anyOf[1][] (Value): {@link PaymentLinkCustomFieldPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "custom_fields"?: ((Array<PaymentLinkCustomFieldPreviousAttributes>) | (null));
            /**
             * Custom text for checkouts started from this link. anyOf[1] (Value): {@link
             * CheckoutCustomTextConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_text"?: ((CheckoutCustomTextConfigPreviousAttributes) | (null));
            /**
             * Delivery methods the link offers. Empty when the link has none, and then its
             * checkouts offer settings.checkout.default_delivery_methods when the order has items
             * to deliver. anyOf[1] (Value): Array of string. Delivery methods the link offers.
             * Empty when the link has none, and then its checkouts offer
             * settings.checkout.default_delivery_methods when the order has items to deliver.
             * anyOf[1][] (Value): string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0". anyOf[2]
             * (Value): null.
             */
            "delivery_method_ids"?: ((Array<string>) | (null));
            /**
             * Text about what the link sells, returned to buyers when they open it. anyOf[1]
             * (Value): string. Text about what the link sells, returned to buyers when they open
             * it. anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Largest amount a buyer can give on a donation link. Must be greater than zero and
             * greater than or equal to donation_min_amount_money. Omit on create for no maximum.
             * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "donation_max_amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Smallest amount a buyer can give on a donation link. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "donation_min_amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Amounts a donation link offers as one-tap choices. Use the same currency for all
             * suggested amounts and both bounds. anyOf[1] (Value): Array of {@link
             * MoneyValuePreviousAttributes}. Amounts a donation link offers as one-tap choices.
             * Use the same currency for all suggested amounts and both bounds. anyOf[1][] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "donation_suggested_amount_money_options"?: ((Array<MoneyValuePreviousAttributes>) | (null));
            /**
             * Event details for an `event` link: when and where it takes place and how many
             * tickets it sells. anyOf[1] (Value): {@link
             * PaymentLinkEventConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "event_config"?: ((PaymentLinkEventConfigPreviousAttributes) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Image shown to buyers with the link. anyOf[1] (Value): {@link
             * ImageAttachmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "image"?: ((ImageAttachmentPreviousAttributes) | (null));
            /**
             * Message to show the buyer when the link is inactive. anyOf[1] (Value): string.
             * Message to show the buyer when the link is inactive. anyOf[2] (Value): null.
             */
            "inactive_message"?: ((string) | (null));
            /**
             * The inventory location or routing policy that supplies stock for the link's catalog
             * lines. Absent when using the implicit single-Location fallback, which is evaluated
             * again on use. anyOf[1] (Value): {@link InventoryRoutingSourcePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * True when event capacity is exhausted, every event tier is sold out, or a required
             * catalog line cannot be bought at its minimum. A choice line is sold out when every
             * offered variant is sold out. Evaluated independently of status and the sales window
             * on reads and when Flint renders a webhook. Omitted when stock could not be read and
             * on write responses. anyOf[1] (Value): boolean. True when event capacity is
             * exhausted, every event tier is sold out, or a required catalog line cannot be bought
             * at its minimum. A choice line is sold out when every offered variant is sold out.
             * Evaluated independently of status and the sales window on reads and when Flint
             * renders a webhook. Omitted when stock could not be read and on write responses.
             * anyOf[2] (Value): null.
             */
            "is_sold_out"?: ((boolean) | (null));
            /**
             * The terms and policy links checkouts started from this link show the buyer. anyOf[1]
             * (Value): {@link CheckoutLegalConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "legal"?: ((CheckoutLegalConfigPreviousAttributes) | (null));
            /**
             * What the link sells. anyOf[1] (Value): Array of {@link
             * PaymentLinkLineItemPreviousAttributes}. What the link sells. anyOf[1][] (Value):
             * {@link PaymentLinkLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<PaymentLinkLineItemPreviousAttributes>) | (null));
            /**
             * Most payments the link accepts, counted by `completed_count`. Absent means no limit.
             * Once the limit is reached, resolving the link fails with a request error. It can't
             * be set below `completed_count`. anyOf[1] (Value): integer. Most payments the link
             * accepts, counted by `completed_count`. Absent means no limit. Once the limit is
             * reached, resolving the link fails with a request error. It can't be set below
             * `completed_count`. Format: int32. anyOf[2] (Value): null.
             */
            "max_completions"?: ((number) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Name of the payment link. anyOf[1] (Value): string. Name of the payment link.
             * anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Unique identifier for this payment link, prefixed `pl_`. anyOf[1] (Value): string.
             * Unique identifier for this payment link, prefixed `pl_`. Example:
             * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * What kind of link this is. Value enum: "standard", "donation", "event". anyOf[1]
             * (Value): string. What kind of link this is. Value enum: "standard", "donation",
             * "event". anyOf[2] (Value): null.
             */
            "payment_link_type"?: (("standard" | "donation" | "event" | (string & {})) | (null));
            /**
             * Payment options for checkouts started from this link. anyOf[1] (Value): {@link
             * CheckoutPaymentConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payments"?: ((CheckoutPaymentConfigPreviousAttributes) | (null));
            /**
             * The platform fee rule copied to checkouts started from this link. anyOf[1] (Value):
             * {@link PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Whether automatic promotions apply to checkouts started from this link and whether
             * buyers can enter promotion codes. anyOf[1] (Value): {@link
             * CheckoutPromotionConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotion_config"?: ((CheckoutPromotionConfigPreviousAttributes) | (null));
            /**
             * Where checkout sessions started from this payment link send the buyer after payment,
             * cancellation, or expiration. anyOf[1] (Value): {@link
             * CheckoutRedirectsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "redirects"?: ((CheckoutRedirectsPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp after which the link stops starting checkouts and resolve fails
             * with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on
             * their own, except that an event link without sales_end_at stops selling at
             * event_config.event_at. A checkout opened before the end can still start payment for
             * up to 15 minutes after it. anyOf[1] (Value): string. RFC3339 timestamp after which
             * the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and
             * reason `not_offered`. Unset means sales do not end on their own, except that an
             * event link without sales_end_at stops selling at event_config.event_at. A checkout
             * opened before the end can still start payment for up to 15 minutes after it. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "sales_end_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp when buyers can first start a checkout from this link. Stored to
             * nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason
             * sales_not_started. Must be earlier than the link’s sales end, including the event
             * start when no explicit end is set. anyOf[1] (Value): string. RFC3339 timestamp when
             * buyers can first start a checkout from this link. Stored to nanosecond precision.
             * Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must
             * be earlier than the link’s sales end, including the event start when no explicit end
             * is set. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "sales_start_at"?: ((string) | (null));
            /**
             * Present only with expand=sales_summary on GET /v1/payment-links or GET
             * /v1/payment-links/{payment_link_id}. Available to merchant callers, including
             * dashboard sessions and API keys with checkouts.payment_links.read. Uses the same
             * paid-order definition as the merchant sales summary. anyOf[1] (Value): {@link
             * PaymentLinkSalesSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "sales_summary"?: ((PaymentLinkSalesSummaryPreviousAttributes) | (null));
            /**
             * Whether the link can start new checkouts. Value enum: "active", "inactive". anyOf[1]
             * (Value): string. Whether the link can start new checkouts. Value enum: "active",
             * "inactive". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | (string & {})) | (null));
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * ID of the subscription plan the link sells. Absent for a link that doesn't sell a
             * subscription. anyOf[1] (Value): string. ID of the subscription plan the link sells.
             * Absent for a link that doesn't sell a subscription. Example:
             * "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Tax settings for checkouts started from this link. anyOf[1] (Value): {@link
             * SubscriptionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            /**
             * The title and colors for checkouts started from this link, over your branding
             * settings. anyOf[1] (Value): {@link ThemeConfigPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "theme"?: ((ThemeConfigPreviousAttributes) | (null));
            /**
             * Tip options for checkouts started from this link. anyOf[1] (Value): {@link
             * CheckoutTipConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tip"?: ((CheckoutTipConfigPreviousAttributes) | (null));
            /**
             * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value):
             * integer. Whole-number quantity; fractional quantities are not supported. Format:
             * int32. anyOf[2] (Value): null.
             */
            "total_quantity_sold"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * URL buyers open to use the link. anyOf[1] (Value): string. URL buyers open to use
             * the link. anyOf[2] (Value): null.
             */
            "url"?: ((string) | (null));
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. anyOf[1] (Value): integer. Current
             * version of this resource's owned state. Send it as `expected_version` when changing
             * the resource to reject a stale write. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "payment_link.updated". */
    "event_type"?: "payment_link.updated";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `payment_link.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type PaymentLinkUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.buyer_fields (Optional): {@link CheckoutBuyerFields}. What
     * checkout asks the buyer for. Address and contact requirements use your checkout settings
     * when omitted. Company name collection and marketing opt-in are off unless configured here.
     * object.checkout_session_expires_in_seconds (Optional): integer. Seconds each checkout
     * session the link starts stays open, from 60 to 86,400. Omit it to use your checkout
     * settings, or 24 hours. It doesn't end the link; use sales_end_at for that. Format: int64.
     * minimum: 60. maximum: 86400. object.completed_count (Required): integer. Number of paid
     * checkout sessions started from this link. Format: int32. object.created_at (Required):
     * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.custom_fields (Optional): Array of {@link PaymentLinkCustomField}. Questions buyers
     * answer before paying. Answers are recorded on the order and checkout session in
     * `custom_field_answers`. object.custom_fields[] (Value): {@link PaymentLinkCustomField}. A
     * custom field on a payment link that collects an answer from the buyer. object.custom_text
     * (Optional): {@link CheckoutCustomTextConfig}. Custom text for checkouts started from this
     * link. Custom text shown in checkout: an order summary message and a shipping address label.
     * object.delivery_method_ids (Required): Array of string. Delivery methods the link offers.
     * Empty when the link has none, and then its checkouts offer
     * settings.checkout.default_delivery_methods when the order has items to deliver.
     * object.delivery_method_ids[] (Value): string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
     * object.description (Optional): string. Text about what the link sells, returned to buyers
     * when they open it. object.donation_max_amount_money (Optional): {@link MoneyValue}. Largest
     * amount a buyer can give on a donation link. Must be greater than zero and greater than or
     * equal to donation_min_amount_money. Omit on create for no maximum. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     * object.donation_min_amount_money (Optional): {@link MoneyValue}. Smallest amount a buyer can
     * give on a donation link. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code. object.donation_suggested_amount_money_options (Optional): Array of {@link
     * MoneyValue}. Amounts a donation link offers as one-tap choices. Use the same currency for
     * all suggested amounts and both bounds. object.donation_suggested_amount_money_options[]
     * (Value): {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.event_config (Optional): {@link PaymentLinkEventConfig}. Event
     * details for an `event` link: when and where it takes place and how many tickets it sells.
     * Event settings on an event payment link, such as its date, venue, ticket limit, and ticket
     * emails. object.external_reference_id (Optional): string. Caller-owned identifier for this
     * resource in an external system. maxLength: 255. Example: "warehouse-1842". object.image
     * (Optional): {@link ImageAttachment}. Image shown to buyers with the link. An image attached
     * to a resource, with its display properties and attachment metadata. object.inactive_message
     * (Optional): string. Message to show the buyer when the link is inactive.
     * object.inventory_routing_source (Optional): {@link InventoryRoutingSource}. The inventory
     * location or routing policy that supplies stock for the link's catalog lines. Absent when
     * using the implicit single-Location fallback, which is evaluated again on use. Where an
     * order, payment link, or reservation routes inventory from: a fixed Location, an inventory
     * allocation policy, or one policy revision. object.is_sold_out (Optional): boolean. True when
     * event capacity is exhausted, every event tier is sold out, or a required catalog line cannot
     * be bought at its minimum. A choice line is sold out when every offered variant is sold out.
     * Evaluated independently of status and the sales window on reads and when Flint renders a
     * webhook. Omitted when stock could not be read and on write responses. object.legal
     * (Optional): {@link LegalSettings}. The terms and policy links checkouts started from this
     * link show the buyer. Legal settings for a checkout: whether buyers must accept terms, and
     * links to the terms, refund policy, shipping policy, and contract. object.line_items
     * (Optional): Array of {@link PaymentLinkLineItem}. What the link sells. object.line_items[]
     * (Value): {@link PaymentLinkLineItem}. A line item on a payment link. object.max_completions
     * (Optional): integer. Most payments the link accepts, counted by `completed_count`. Absent
     * means no limit. Once the limit is reached, resolving the link fails with a request error. It
     * can't be set below `completed_count`. Format: int32. object.merchant_id (Required): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * object.metadata (Optional): {@link MetadataMap}. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a
     * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Name of the payment link.
     * object.payment_link_id (Required): string. Unique identifier for this payment link, prefixed
     * `pl_`. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". object.payment_link_type (Optional):
     * string. What kind of link this is. Value enum: "standard", "donation", "event".
     * object.payments (Optional): {@link CheckoutPaymentConfig}. Payment options for checkouts
     * started from this link. Payment settings for a checkout: the enabled payment options and a
     * note shown with payment. object.platform_fee_rule (Optional): {@link PlatformFeeRule}. The
     * platform fee rule copied to checkouts started from this link. The rule that sets the
     * platform fee for each payment. object.promotion_config (Optional): {@link
     * CheckoutPromotionConfig}. Whether automatic promotions apply to checkouts started from this
     * link and whether buyers can enter promotion codes. Promotion settings for a checkout:
     * whether automatic promotions apply and whether the buyer can apply promotion codes.
     * object.redirects (Optional): {@link CheckoutRedirects}. Where checkout sessions started from
     * this payment link send the buyer after payment, cancellation, or expiration. Where hosted
     * checkout sends the buyer. Not allowed when surface is headless; use payment_return_url.
     * object.sales_end_at (Optional): string. RFC3339 timestamp after which the link stops
     * starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`.
     * Unset means sales do not end on their own, except that an event link without sales_end_at
     * stops selling at event_config.event_at. A checkout opened before the end can still start
     * payment for up to 15 minutes after it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.sales_start_at (Optional): string. RFC3339 timestamp when buyers can first start a
     * checkout from this link. Stored to nanosecond precision. Before it, resolve fails with
     * ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end,
     * including the event start when no explicit end is set. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.sales_summary (Optional): {@link
     * WebhookSnapshotPaymentLinkSalesSummary}. Present only with expand=sales_summary on GET
     * /v1/payment-links or GET /v1/payment-links/{payment_link_id}. Available to merchant callers,
     * including dashboard sessions and API keys with checkouts.payment_links.read. Uses the same
     * paid-order definition as the merchant sales summary. Paid-order sales totals for a payment
     * link, computed on request. Paid means the order's collection has completed. Fully and
     * partially refunded orders still count, and paid_totals reports the amount collected before
     * refunds. Each order counts once even if it has multiple checkout sessions. object.status
     * (Required): string. Whether the link can start new checkouts. Value enum: "active",
     * "inactive". object.subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummary} or
     * null. Present only when `expand` includes `subscription_plan`; `null` when expanded and
     * there is no related subscription plan. object.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummary}. A subscription plan's summary fields, including name,
     * billing interval, currency, and status, returned when the plan is expanded.
     * object.subscription_plan.anyOf[2] (Value): null. object.subscription_plan_id (Optional):
     * string. ID of the subscription plan the link sells. Absent for a link that doesn't sell a
     * subscription. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". object.tax (Optional): {@link
     * CheckoutTaxConfig}. Tax settings for checkouts started from this link. Whether tax is
     * collected for a checkout session or payment link. object.theme (Optional): {@link
     * ThemeConfig}. The title and colors for checkouts started from this link, over your branding
     * settings. Colors and title applied to a payment link's checkout page. object.tip (Optional):
     * {@link CheckoutTipConfig}. Tip options for checkouts started from this link. Tip settings
     * for a checkout: whether tips are enabled, the percent or fixed amount options, the default
     * tip, and custom tips. object.total_quantity_sold (Required): integer. Whole-number quantity;
     * fractional quantities are not supported. Format: int32. object.updated_at (Required):
     * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.url
     * (Required): string. URL buyers open to use the link. object.version (Required): integer.
     * Current version of this resource's owned state. Send it as `expected_version` when changing
     * the resource to reject a stale write. Format: int64. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.buyer_fields (Optional): {@link
     * CheckoutBuyerFieldsPreviousAttributes} or null. What checkout asks the buyer for. Address
     * and contact requirements use your checkout settings when omitted. Company name collection
     * and marketing opt-in are off unless configured here.
     * previous_attributes.buyer_fields.anyOf[1] (Value): {@link
     * CheckoutBuyerFieldsPreviousAttributes}. previous_attributes.buyer_fields.anyOf[2] (Value):
     * null. previous_attributes.checkout_session_expires_in_seconds (Optional): integer or null.
     * Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use
     * your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that.
     * previous_attributes.checkout_session_expires_in_seconds.anyOf[1] (Value): integer. Seconds
     * each checkout session the link starts stays open, from 60 to 86,400. Omit it to use your
     * checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that. Format:
     * int64. minimum: 60. maximum: 86400.
     * previous_attributes.checkout_session_expires_in_seconds.anyOf[2] (Value): null.
     * previous_attributes.completed_count (Optional): integer or null. Number of paid checkout
     * sessions started from this link. previous_attributes.completed_count.anyOf[1] (Value):
     * integer. Number of paid checkout sessions started from this link. Format: int32.
     * previous_attributes.completed_count.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.custom_fields
     * (Optional): Array of {@link PaymentLinkCustomFieldPreviousAttributes} or null. Questions
     * buyers answer before paying. Answers are recorded on the order and checkout session in
     * `custom_field_answers`. previous_attributes.custom_fields.anyOf[1] (Value): Array of {@link
     * PaymentLinkCustomFieldPreviousAttributes}. Questions buyers answer before paying. Answers
     * are recorded on the order and checkout session in `custom_field_answers`.
     * previous_attributes.custom_fields.anyOf[1][] (Value): {@link
     * PaymentLinkCustomFieldPreviousAttributes}. previous_attributes.custom_fields.anyOf[2]
     * (Value): null. previous_attributes.custom_text (Optional): {@link
     * CheckoutCustomTextConfigPreviousAttributes} or null. Custom text for checkouts started from
     * this link. previous_attributes.custom_text.anyOf[1] (Value): {@link
     * CheckoutCustomTextConfigPreviousAttributes}. previous_attributes.custom_text.anyOf[2]
     * (Value): null. previous_attributes.delivery_method_ids (Optional): Array of string or null.
     * Delivery methods the link offers. Empty when the link has none, and then its checkouts offer
     * settings.checkout.default_delivery_methods when the order has items to deliver.
     * previous_attributes.delivery_method_ids.anyOf[1] (Value): Array of string. Delivery methods
     * the link offers. Empty when the link has none, and then its checkouts offer
     * settings.checkout.default_delivery_methods when the order has items to deliver.
     * previous_attributes.delivery_method_ids.anyOf[1][] (Value): string. Example:
     * "dmet_01KEZF7C00YSG3X2D1TZJ36TM0". previous_attributes.delivery_method_ids.anyOf[2] (Value):
     * null. previous_attributes.description (Optional): string or null. Text about what the link
     * sells, returned to buyers when they open it. previous_attributes.description.anyOf[1]
     * (Value): string. Text about what the link sells, returned to buyers when they open it.
     * previous_attributes.description.anyOf[2] (Value): null.
     * previous_attributes.donation_max_amount_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Largest amount a buyer can give on a donation link.
     * Must be greater than zero and greater than or equal to donation_min_amount_money. Omit on
     * create for no maximum. previous_attributes.donation_max_amount_money.anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. previous_attributes.donation_max_amount_money.anyOf[2]
     * (Value): null. previous_attributes.donation_min_amount_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Smallest amount a buyer can give on a donation link.
     * previous_attributes.donation_min_amount_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.donation_min_amount_money.anyOf[2]
     * (Value): null. previous_attributes.donation_suggested_amount_money_options (Optional): Array
     * of {@link MoneyValuePreviousAttributes} or null. Amounts a donation link offers as one-tap
     * choices. Use the same currency for all suggested amounts and both bounds.
     * previous_attributes.donation_suggested_amount_money_options.anyOf[1] (Value): Array of
     * {@link MoneyValuePreviousAttributes}. Amounts a donation link offers as one-tap choices. Use
     * the same currency for all suggested amounts and both bounds.
     * previous_attributes.donation_suggested_amount_money_options.anyOf[1][] (Value): {@link
     * MoneyValuePreviousAttributes}.
     * previous_attributes.donation_suggested_amount_money_options.anyOf[2] (Value): null.
     * previous_attributes.event_config (Optional): {@link
     * PaymentLinkEventConfigPreviousAttributes} or null. Event details for an `event` link: when
     * and where it takes place and how many tickets it sells.
     * previous_attributes.event_config.anyOf[1] (Value): {@link
     * PaymentLinkEventConfigPreviousAttributes}. previous_attributes.event_config.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.image
     * (Optional): {@link ImageAttachmentPreviousAttributes} or null. Image shown to buyers with
     * the link. previous_attributes.image.anyOf[1] (Value): {@link
     * ImageAttachmentPreviousAttributes}. previous_attributes.image.anyOf[2] (Value): null.
     * previous_attributes.inactive_message (Optional): string or null. Message to show the buyer
     * when the link is inactive. previous_attributes.inactive_message.anyOf[1] (Value): string.
     * Message to show the buyer when the link is inactive.
     * previous_attributes.inactive_message.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. The inventory location or routing policy
     * that supplies stock for the link's catalog lines. Absent when using the implicit
     * single-Location fallback, which is evaluated again on use.
     * previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.is_sold_out (Optional): boolean or null. True when event capacity is
     * exhausted, every event tier is sold out, or a required catalog line cannot be bought at its
     * minimum. A choice line is sold out when every offered variant is sold out. Evaluated
     * independently of status and the sales window on reads and when Flint renders a webhook.
     * Omitted when stock could not be read and on write responses.
     * previous_attributes.is_sold_out.anyOf[1] (Value): boolean. True when event capacity is
     * exhausted, every event tier is sold out, or a required catalog line cannot be bought at its
     * minimum. A choice line is sold out when every offered variant is sold out. Evaluated
     * independently of status and the sales window on reads and when Flint renders a webhook.
     * Omitted when stock could not be read and on write responses.
     * previous_attributes.is_sold_out.anyOf[2] (Value): null. previous_attributes.legal
     * (Optional): {@link CheckoutLegalConfigPreviousAttributes} or null. The terms and policy
     * links checkouts started from this link show the buyer. previous_attributes.legal.anyOf[1]
     * (Value): {@link CheckoutLegalConfigPreviousAttributes}. previous_attributes.legal.anyOf[2]
     * (Value): null. previous_attributes.line_items (Optional): Array of {@link
     * PaymentLinkLineItemPreviousAttributes} or null. What the link sells.
     * previous_attributes.line_items.anyOf[1] (Value): Array of {@link
     * PaymentLinkLineItemPreviousAttributes}. What the link sells.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * PaymentLinkLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.max_completions (Optional): integer or null. Most payments the
     * link accepts, counted by `completed_count`. Absent means no limit. Once the limit is
     * reached, resolving the link fails with a request error. It can't be set below
     * `completed_count`. previous_attributes.max_completions.anyOf[1] (Value): integer. Most
     * payments the link accepts, counted by `completed_count`. Absent means no limit. Once the
     * limit is reached, resolving the link fails with a request error. It can't be set below
     * `completed_count`. Format: int32. previous_attributes.max_completions.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.name (Optional): string or null. Name of the payment link.
     * previous_attributes.name.anyOf[1] (Value): string. Name of the payment link.
     * previous_attributes.name.anyOf[2] (Value): null. previous_attributes.payment_link_id
     * (Optional): string or null. Unique identifier for this payment link, prefixed `pl_`.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. Unique identifier for this
     * payment link, prefixed `pl_`. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_link_type (Optional): string or null. What kind of link this is.
     * Value enum: "standard", "donation", "event". previous_attributes.payment_link_type.anyOf[1]
     * (Value): string. What kind of link this is. Value enum: "standard", "donation", "event".
     * previous_attributes.payment_link_type.anyOf[2] (Value): null. previous_attributes.payments
     * (Optional): {@link CheckoutPaymentConfigPreviousAttributes} or null. Payment options for
     * checkouts started from this link. previous_attributes.payments.anyOf[1] (Value): {@link
     * CheckoutPaymentConfigPreviousAttributes}. previous_attributes.payments.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The platform fee rule copied to checkouts
     * started from this link. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.promotion_config (Optional): {@link
     * CheckoutPromotionConfigPreviousAttributes} or null. Whether automatic promotions apply to
     * checkouts started from this link and whether buyers can enter promotion codes.
     * previous_attributes.promotion_config.anyOf[1] (Value): {@link
     * CheckoutPromotionConfigPreviousAttributes}. previous_attributes.promotion_config.anyOf[2]
     * (Value): null. previous_attributes.redirects (Optional): {@link
     * CheckoutRedirectsPreviousAttributes} or null. Where checkout sessions started from this
     * payment link send the buyer after payment, cancellation, or expiration.
     * previous_attributes.redirects.anyOf[1] (Value): {@link CheckoutRedirectsPreviousAttributes}.
     * previous_attributes.redirects.anyOf[2] (Value): null. previous_attributes.sales_end_at
     * (Optional): string or null. RFC3339 timestamp after which the link stops starting checkouts
     * and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do
     * not end on their own, except that an event link without sales_end_at stops selling at
     * event_config.event_at. A checkout opened before the end can still start payment for up to 15
     * minutes after it. previous_attributes.sales_end_at.anyOf[1] (Value): string. RFC3339
     * timestamp after which the link stops starting checkouts and resolve fails with
     * `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own,
     * except that an event link without sales_end_at stops selling at event_config.event_at. A
     * checkout opened before the end can still start payment for up to 15 minutes after it.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.sales_end_at.anyOf[2] (Value): null. previous_attributes.sales_start_at
     * (Optional): string or null. RFC3339 timestamp when buyers can first start a checkout from
     * this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED
     * and reason sales_not_started. Must be earlier than the link’s sales end, including the event
     * start when no explicit end is set. previous_attributes.sales_start_at.anyOf[1] (Value):
     * string. RFC3339 timestamp when buyers can first start a checkout from this link. Stored to
     * nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason
     * sales_not_started. Must be earlier than the link’s sales end, including the event start when
     * no explicit end is set. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.sales_start_at.anyOf[2] (Value): null. previous_attributes.sales_summary
     * (Optional): {@link PaymentLinkSalesSummaryPreviousAttributes} or null. Present only with
     * expand=sales_summary on GET /v1/payment-links or GET /v1/payment-links/{payment_link_id}.
     * Available to merchant callers, including dashboard sessions and API keys with
     * checkouts.payment_links.read. Uses the same paid-order definition as the merchant sales
     * summary. previous_attributes.sales_summary.anyOf[1] (Value): {@link
     * PaymentLinkSalesSummaryPreviousAttributes}. previous_attributes.sales_summary.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. Whether the link can
     * start new checkouts. Value enum: "active", "inactive". previous_attributes.status.anyOf[1]
     * (Value): string. Whether the link can start new checkouts. Value enum: "active", "inactive".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_plan
     * (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only
     * when `expand` includes `subscription_plan`; `null` when expanded and there is no related
     * subscription plan. previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. ID of the subscription
     * plan the link sells. Absent for a link that doesn't sell a subscription.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the subscription
     * plan the link sells. Absent for a link that doesn't sell a subscription. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV". previous_attributes.subscription_plan_id.anyOf[2]
     * (Value): null. previous_attributes.tax (Optional): {@link SubscriptionTaxPreviousAttributes}
     * or null. Tax settings for checkouts started from this link. previous_attributes.tax.anyOf[1]
     * (Value): {@link SubscriptionTaxPreviousAttributes}. previous_attributes.tax.anyOf[2]
     * (Value): null. previous_attributes.theme (Optional): {@link ThemeConfigPreviousAttributes}
     * or null. The title and colors for checkouts started from this link, over your branding
     * settings. previous_attributes.theme.anyOf[1] (Value): {@link ThemeConfigPreviousAttributes}.
     * previous_attributes.theme.anyOf[2] (Value): null. previous_attributes.tip (Optional): {@link
     * CheckoutTipConfigPreviousAttributes} or null. Tip options for checkouts started from this
     * link. previous_attributes.tip.anyOf[1] (Value): {@link CheckoutTipConfigPreviousAttributes}.
     * previous_attributes.tip.anyOf[2] (Value): null. previous_attributes.total_quantity_sold
     * (Optional): integer or null. Whole-number quantity; fractional quantities are not supported.
     * previous_attributes.total_quantity_sold.anyOf[1] (Value): integer. Whole-number quantity;
     * fractional quantities are not supported. Format: int32.
     * previous_attributes.total_quantity_sold.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.url (Optional): string or null. URL buyers open to use the link.
     * previous_attributes.url.anyOf[1] (Value): string. URL buyers open to use the link.
     * previous_attributes.url.anyOf[2] (Value): null. previous_attributes.version (Optional):
     * integer or null. Current version of this resource's owned state. Send it as
     * `expected_version` when changing the resource to reject a stale write.
     * previous_attributes.version.anyOf[1] (Value): integer. Current version of this resource's
     * owned state. Send it as `expected_version` when changing the resource to reject a stale
     * write. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * buyer_fields (Optional): {@link CheckoutBuyerFields}. What checkout asks the buyer for.
         * Address and contact requirements use your checkout settings when omitted. Company name
         * collection and marketing opt-in are off unless configured here.
         * checkout_session_expires_in_seconds (Optional): integer. Seconds each checkout session
         * the link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or
         * 24 hours. It doesn't end the link; use sales_end_at for that. Format: int64. minimum:
         * 60. maximum: 86400. completed_count (Required): integer. Number of paid checkout
         * sessions started from this link. Format: int32. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". custom_fields (Optional):
         * Array of {@link PaymentLinkCustomField}. Questions buyers answer before paying. Answers
         * are recorded on the order and checkout session in `custom_field_answers`.
         * custom_fields[] (Value): {@link PaymentLinkCustomField}. A custom field on a payment
         * link that collects an answer from the buyer. custom_text (Optional): {@link
         * CheckoutCustomTextConfig}. Custom text for checkouts started from this link. Custom text
         * shown in checkout: an order summary message and a shipping address label.
         * delivery_method_ids (Required): Array of string. Delivery methods the link offers. Empty
         * when the link has none, and then its checkouts offer
         * settings.checkout.default_delivery_methods when the order has items to deliver.
         * delivery_method_ids[] (Value): string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
         * description (Optional): string. Text about what the link sells, returned to buyers when
         * they open it. donation_max_amount_money (Optional): {@link MoneyValue}. Largest amount a
         * buyer can give on a donation link. Must be greater than zero and greater than or equal
         * to donation_min_amount_money. Omit on create for no maximum. Monetary amount represented
         * as integer minor units plus an ISO 4217 currency code. donation_min_amount_money
         * (Optional): {@link MoneyValue}. Smallest amount a buyer can give on a donation link.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * donation_suggested_amount_money_options (Optional): Array of {@link MoneyValue}. Amounts
         * a donation link offers as one-tap choices. Use the same currency for all suggested
         * amounts and both bounds. donation_suggested_amount_money_options[] (Value): {@link
         * MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217
         * currency code. event_config (Optional): {@link PaymentLinkEventConfig}. Event details
         * for an `event` link: when and where it takes place and how many tickets it sells. Event
         * settings on an event payment link, such as its date, venue, ticket limit, and ticket
         * emails. external_reference_id (Optional): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842". image
         * (Optional): {@link ImageAttachment}. Image shown to buyers with the link. An image
         * attached to a resource, with its display properties and attachment metadata.
         * inactive_message (Optional): string. Message to show the buyer when the link is
         * inactive. inventory_routing_source (Optional): {@link InventoryRoutingSource}. The
         * inventory location or routing policy that supplies stock for the link's catalog lines.
         * Absent when using the implicit single-Location fallback, which is evaluated again on
         * use. Where an order, payment link, or reservation routes inventory from: a fixed
         * Location, an inventory allocation policy, or one policy revision. is_sold_out
         * (Optional): boolean. True when event capacity is exhausted, every event tier is sold
         * out, or a required catalog line cannot be bought at its minimum. A choice line is sold
         * out when every offered variant is sold out. Evaluated independently of status and the
         * sales window on reads and when Flint renders a webhook. Omitted when stock could not be
         * read and on write responses. legal (Optional): {@link LegalSettings}. The terms and
         * policy links checkouts started from this link show the buyer. Legal settings for a
         * checkout: whether buyers must accept terms, and links to the terms, refund policy,
         * shipping policy, and contract. line_items (Optional): Array of {@link
         * PaymentLinkLineItem}. What the link sells. line_items[] (Value): {@link
         * PaymentLinkLineItem}. A line item on a payment link. max_completions (Optional):
         * integer. Most payments the link accepts, counted by `completed_count`. Absent means no
         * limit. Once the limit is reached, resolving the link fails with a request error. It
         * can't be set below `completed_count`. Format: int32. merchant_id (Required): string. ID
         * of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
         * metadata (Optional): {@link MetadataMap}. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a
         * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
         * follow the limits on MetadataInput and MetadataPatchInput; maps written before those
         * limits may not satisfy them. name (Required): string. Name of the payment link.
         * payment_link_id (Required): string. Unique identifier for this payment link, prefixed
         * `pl_`. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_type (Optional): string.
         * What kind of link this is. Value enum: "standard", "donation", "event". payments
         * (Optional): {@link CheckoutPaymentConfig}. Payment options for checkouts started from
         * this link. Payment settings for a checkout: the enabled payment options and a note shown
         * with payment. platform_fee_rule (Optional): {@link PlatformFeeRule}. The platform fee
         * rule copied to checkouts started from this link. The rule that sets the platform fee for
         * each payment. promotion_config (Optional): {@link CheckoutPromotionConfig}. Whether
         * automatic promotions apply to checkouts started from this link and whether buyers can
         * enter promotion codes. Promotion settings for a checkout: whether automatic promotions
         * apply and whether the buyer can apply promotion codes. redirects (Optional): {@link
         * CheckoutRedirects}. Where checkout sessions started from this payment link send the
         * buyer after payment, cancellation, or expiration. Where hosted checkout sends the buyer.
         * Not allowed when surface is headless; use payment_return_url. sales_end_at (Optional):
         * string. RFC3339 timestamp after which the link stops starting checkouts and resolve
         * fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end
         * on their own, except that an event link without sales_end_at stops selling at
         * event_config.event_at. A checkout opened before the end can still start payment for up
         * to 15 minutes after it. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * sales_start_at (Optional): string. RFC3339 timestamp when buyers can first start a
         * checkout from this link. Stored to nanosecond precision. Before it, resolve fails with
         * ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales
         * end, including the event start when no explicit end is set. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". sales_summary (Optional): {@link
         * WebhookSnapshotPaymentLinkSalesSummary}. Present only with expand=sales_summary on GET
         * /v1/payment-links or GET /v1/payment-links/{payment_link_id}. Available to merchant
         * callers, including dashboard sessions and API keys with checkouts.payment_links.read.
         * Uses the same paid-order definition as the merchant sales summary. Paid-order sales
         * totals for a payment link, computed on request. Paid means the order's collection has
         * completed. Fully and partially refunded orders still count, and paid_totals reports the
         * amount collected before refunds. Each order counts once even if it has multiple checkout
         * sessions. status (Required): string. Whether the link can start new checkouts. Value
         * enum: "active", "inactive". subscription_plan (Optional): {@link
         * ExpandedSubscriptionPlanSummary} or null. Present only when `expand` includes
         * `subscription_plan`; `null` when expanded and there is no related subscription plan.
         * subscription_plan.anyOf[1] (Value): {@link ExpandedSubscriptionPlanSummary}. A
         * subscription plan's summary fields, including name, billing interval, currency, and
         * status, returned when the plan is expanded. subscription_plan.anyOf[2] (Value): null.
         * subscription_plan_id (Optional): string. ID of the subscription plan the link sells.
         * Absent for a link that doesn't sell a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". tax (Optional): {@link CheckoutTaxConfig}. Tax
         * settings for checkouts started from this link. Whether tax is collected for a checkout
         * session or payment link. theme (Optional): {@link ThemeConfig}. The title and colors for
         * checkouts started from this link, over your branding settings. Colors and title applied
         * to a payment link's checkout page. tip (Optional): {@link CheckoutTipConfig}. Tip
         * options for checkouts started from this link. Tip settings for a checkout: whether tips
         * are enabled, the percent or fixed amount options, the default tip, and custom tips.
         * total_quantity_sold (Required): integer. Whole-number quantity; fractional quantities
         * are not supported. Format: int32. updated_at (Required): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". url (Required): string. URL buyers
         * open to use the link. version (Required): integer. Current version of this resource's
         * owned state. Send it as `expected_version` when changing the resource to reject a stale
         * write. Format: int64.
         */
        "object": {
            /**
             * What checkout asks the buyer for. Address and contact requirements use your checkout
             * settings when omitted. Company name collection and marketing opt-in are off unless
             * configured here.
             */
            "buyer_fields"?: CheckoutBuyerFields;
            /**
             * Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it
             * to use your checkout settings, or 24 hours. It doesn't end the link; use
             * sales_end_at for that. Format: int64. minimum: 60. maximum: 86400.
             */
            "checkout_session_expires_in_seconds"?: number;
            /** Number of paid checkout sessions started from this link. Format: int32. */
            "completed_count": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Questions buyers answer before paying. Answers are recorded on the order and
             * checkout session in `custom_field_answers`. [] (Value): {@link
             * PaymentLinkCustomField}. A custom field on a payment link that collects an answer
             * from the buyer.
             */
            "custom_fields"?: Array<PaymentLinkCustomField>;
            /**
             * Custom text for checkouts started from this link. Custom text shown in checkout: an
             * order summary message and a shipping address label.
             */
            "custom_text"?: CheckoutCustomTextConfig;
            /**
             * Delivery methods the link offers. Empty when the link has none, and then its
             * checkouts offer settings.checkout.default_delivery_methods when the order has items
             * to deliver. [] (Value): string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
             */
            "delivery_method_ids": Array<string>;
            /** Text about what the link sells, returned to buyers when they open it. */
            "description"?: string;
            /**
             * Largest amount a buyer can give on a donation link. Must be greater than zero and
             * greater than or equal to donation_min_amount_money. Omit on create for no maximum.
             * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
             */
            "donation_max_amount_money"?: MoneyValue;
            /**
             * Smallest amount a buyer can give on a donation link. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "donation_min_amount_money"?: MoneyValue;
            /**
             * Amounts a donation link offers as one-tap choices. Use the same currency for all
             * suggested amounts and both bounds. [] (Value): {@link MoneyValue}. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "donation_suggested_amount_money_options"?: Array<MoneyValue>;
            /**
             * Event details for an `event` link: when and where it takes place and how many
             * tickets it sells. Event settings on an event payment link, such as its date, venue,
             * ticket limit, and ticket emails.
             */
            "event_config"?: PaymentLinkEventConfig;
            /**
             * Caller-owned identifier for this resource in an external system. maxLength: 255.
             * Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Image shown to buyers with the link. An image attached to a resource, with its
             * display properties and attachment metadata.
             */
            "image"?: ImageAttachment;
            /** Message to show the buyer when the link is inactive. */
            "inactive_message"?: string;
            /**
             * The inventory location or routing policy that supplies stock for the link's catalog
             * lines. Absent when using the implicit single-Location fallback, which is evaluated
             * again on use. Where an order, payment link, or reservation routes inventory from: a
             * fixed Location, an inventory allocation policy, or one policy revision.
             */
            "inventory_routing_source"?: InventoryRoutingSource;
            /**
             * True when event capacity is exhausted, every event tier is sold out, or a required
             * catalog line cannot be bought at its minimum. A choice line is sold out when every
             * offered variant is sold out. Evaluated independently of status and the sales window
             * on reads and when Flint renders a webhook. Omitted when stock could not be read and
             * on write responses.
             */
            "is_sold_out"?: boolean;
            /**
             * The terms and policy links checkouts started from this link show the buyer. Legal
             * settings for a checkout: whether buyers must accept terms, and links to the terms,
             * refund policy, shipping policy, and contract.
             */
            "legal"?: LegalSettings;
            /**
             * What the link sells. [] (Value): {@link PaymentLinkLineItem}. A line item on a
             * payment link.
             */
            "line_items"?: Array<PaymentLinkLineItem>;
            /**
             * Most payments the link accepts, counted by `completed_count`. Absent means no limit.
             * Once the limit is reached, resolving the link fails with a request error. It can't
             * be set below `completed_count`. Format: int32.
             */
            "max_completions"?: number;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. Caller-owned key-value data stored on a resource. Keys starting with flint_
             * are reserved for Flint and are not returned. Writes follow the limits on
             * MetadataInput and MetadataPatchInput; maps written before those limits may not
             * satisfy them.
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
             * Payment options for checkouts started from this link. Payment settings for a
             * checkout: the enabled payment options and a note shown with payment.
             */
            "payments"?: CheckoutPaymentConfig;
            /**
             * The platform fee rule copied to checkouts started from this link. The rule that sets
             * the platform fee for each payment.
             */
            "platform_fee_rule"?: PlatformFeeRule;
            /**
             * Whether automatic promotions apply to checkouts started from this link and whether
             * buyers can enter promotion codes. Promotion settings for a checkout: whether
             * automatic promotions apply and whether the buyer can apply promotion codes.
             */
            "promotion_config"?: CheckoutPromotionConfig;
            /**
             * Where checkout sessions started from this payment link send the buyer after payment,
             * cancellation, or expiration. Where hosted checkout sends the buyer. Not allowed when
             * surface is headless; use payment_return_url.
             */
            "redirects"?: CheckoutRedirects;
            /**
             * RFC3339 timestamp after which the link stops starting checkouts and resolve fails
             * with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on
             * their own, except that an event link without sales_end_at stops selling at
             * event_config.event_at. A checkout opened before the end can still start payment for
             * up to 15 minutes after it. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "sales_end_at"?: string;
            /**
             * RFC3339 timestamp when buyers can first start a checkout from this link. Stored to
             * nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason
             * sales_not_started. Must be earlier than the link’s sales end, including the event
             * start when no explicit end is set. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "sales_start_at"?: string;
            /**
             * Present only with expand=sales_summary on GET /v1/payment-links or GET
             * /v1/payment-links/{payment_link_id}. Available to merchant callers, including
             * dashboard sessions and API keys with checkouts.payment_links.read. Uses the same
             * paid-order definition as the merchant sales summary. Paid-order sales totals for a
             * payment link, computed on request. Paid means the order's collection has completed.
             * Fully and partially refunded orders still count, and paid_totals reports the amount
             * collected before refunds. Each order counts once even if it has multiple checkout
             * sessions.
             */
            "sales_summary"?: WebhookSnapshotPaymentLinkSalesSummary;
            /** Whether the link can start new checkouts. Value enum: "active", "inactive". */
            "status": "active" | "inactive" | (string & {});
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummary}. A subscription plan's summary fields, including
             * name, billing interval, currency, and status, returned when the plan is expanded.
             * anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummary) | (null));
            /**
             * ID of the subscription plan the link sells. Absent for a link that doesn't sell a
             * subscription. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
             */
            "subscription_plan_id"?: string;
            /**
             * Tax settings for checkouts started from this link. Whether tax is collected for a
             * checkout session or payment link.
             */
            "tax"?: CheckoutTaxConfig;
            /**
             * The title and colors for checkouts started from this link, over your branding
             * settings. Colors and title applied to a payment link's checkout page.
             */
            "theme"?: ThemeConfig;
            /**
             * Tip options for checkouts started from this link. Tip settings for a checkout:
             * whether tips are enabled, the percent or fixed amount options, the default tip, and
             * custom tips.
             */
            "tip"?: CheckoutTipConfig;
            /** Whole-number quantity; fractional quantities are not supported. Format: int32. */
            "total_quantity_sold": number;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /** URL buyers open to use the link. */
            "url": string;
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. Format: int64.
             */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. buyer_fields (Optional): {@link
         * CheckoutBuyerFieldsPreviousAttributes} or null. What checkout asks the buyer for.
         * Address and contact requirements use your checkout settings when omitted. Company name
         * collection and marketing opt-in are off unless configured here. buyer_fields.anyOf[1]
         * (Value): {@link CheckoutBuyerFieldsPreviousAttributes}. buyer_fields.anyOf[2] (Value):
         * null. checkout_session_expires_in_seconds (Optional): integer or null. Seconds each
         * checkout session the link starts stays open, from 60 to 86,400. Omit it to use your
         * checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that.
         * checkout_session_expires_in_seconds.anyOf[1] (Value): integer. Seconds each checkout
         * session the link starts stays open, from 60 to 86,400. Omit it to use your checkout
         * settings, or 24 hours. It doesn't end the link; use sales_end_at for that. Format:
         * int64. minimum: 60. maximum: 86400. checkout_session_expires_in_seconds.anyOf[2]
         * (Value): null. completed_count (Optional): integer or null. Number of paid checkout
         * sessions started from this link. completed_count.anyOf[1] (Value): integer. Number of
         * paid checkout sessions started from this link. Format: int32. completed_count.anyOf[2]
         * (Value): null. created_at (Optional): string or null. RFC3339 timestamp.
         * created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null. custom_fields (Optional):
         * Array of {@link PaymentLinkCustomFieldPreviousAttributes} or null. Questions buyers
         * answer before paying. Answers are recorded on the order and checkout session in
         * `custom_field_answers`. custom_fields.anyOf[1] (Value): Array of {@link
         * PaymentLinkCustomFieldPreviousAttributes}. Questions buyers answer before paying.
         * Answers are recorded on the order and checkout session in `custom_field_answers`.
         * custom_fields.anyOf[1][] (Value): {@link PaymentLinkCustomFieldPreviousAttributes}.
         * custom_fields.anyOf[2] (Value): null. custom_text (Optional): {@link
         * CheckoutCustomTextConfigPreviousAttributes} or null. Custom text for checkouts started
         * from this link. custom_text.anyOf[1] (Value): {@link
         * CheckoutCustomTextConfigPreviousAttributes}. custom_text.anyOf[2] (Value): null.
         * delivery_method_ids (Optional): Array of string or null. Delivery methods the link
         * offers. Empty when the link has none, and then its checkouts offer
         * settings.checkout.default_delivery_methods when the order has items to deliver.
         * delivery_method_ids.anyOf[1] (Value): Array of string. Delivery methods the link offers.
         * Empty when the link has none, and then its checkouts offer
         * settings.checkout.default_delivery_methods when the order has items to deliver.
         * delivery_method_ids.anyOf[1][] (Value): string. Example:
         * "dmet_01KEZF7C00YSG3X2D1TZJ36TM0". delivery_method_ids.anyOf[2] (Value): null.
         * description (Optional): string or null. Text about what the link sells, returned to
         * buyers when they open it. description.anyOf[1] (Value): string. Text about what the link
         * sells, returned to buyers when they open it. description.anyOf[2] (Value): null.
         * donation_max_amount_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * Largest amount a buyer can give on a donation link. Must be greater than zero and
         * greater than or equal to donation_min_amount_money. Omit on create for no maximum.
         * donation_max_amount_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * donation_max_amount_money.anyOf[2] (Value): null. donation_min_amount_money (Optional):
         * {@link MoneyValuePreviousAttributes} or null. Smallest amount a buyer can give on a
         * donation link. donation_min_amount_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. donation_min_amount_money.anyOf[2] (Value): null.
         * donation_suggested_amount_money_options (Optional): Array of {@link
         * MoneyValuePreviousAttributes} or null. Amounts a donation link offers as one-tap
         * choices. Use the same currency for all suggested amounts and both bounds.
         * donation_suggested_amount_money_options.anyOf[1] (Value): Array of {@link
         * MoneyValuePreviousAttributes}. Amounts a donation link offers as one-tap choices. Use
         * the same currency for all suggested amounts and both bounds.
         * donation_suggested_amount_money_options.anyOf[1][] (Value): {@link
         * MoneyValuePreviousAttributes}. donation_suggested_amount_money_options.anyOf[2] (Value):
         * null. event_config (Optional): {@link PaymentLinkEventConfigPreviousAttributes} or null.
         * Event details for an `event` link: when and where it takes place and how many tickets it
         * sells. event_config.anyOf[1] (Value): {@link PaymentLinkEventConfigPreviousAttributes}.
         * event_config.anyOf[2] (Value): null. external_reference_id (Optional): string or null.
         * Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. image (Optional): {@link
         * ImageAttachmentPreviousAttributes} or null. Image shown to buyers with the link.
         * image.anyOf[1] (Value): {@link ImageAttachmentPreviousAttributes}. image.anyOf[2]
         * (Value): null. inactive_message (Optional): string or null. Message to show the buyer
         * when the link is inactive. inactive_message.anyOf[1] (Value): string. Message to show
         * the buyer when the link is inactive. inactive_message.anyOf[2] (Value): null.
         * inventory_routing_source (Optional): {@link InventoryRoutingSourcePreviousAttributes} or
         * null. The inventory location or routing policy that supplies stock for the link's
         * catalog lines. Absent when using the implicit single-Location fallback, which is
         * evaluated again on use. inventory_routing_source.anyOf[1] (Value): {@link
         * InventoryRoutingSourcePreviousAttributes}. inventory_routing_source.anyOf[2] (Value):
         * null. is_sold_out (Optional): boolean or null. True when event capacity is exhausted,
         * every event tier is sold out, or a required catalog line cannot be bought at its
         * minimum. A choice line is sold out when every offered variant is sold out. Evaluated
         * independently of status and the sales window on reads and when Flint renders a webhook.
         * Omitted when stock could not be read and on write responses. is_sold_out.anyOf[1]
         * (Value): boolean. True when event capacity is exhausted, every event tier is sold out,
         * or a required catalog line cannot be bought at its minimum. A choice line is sold out
         * when every offered variant is sold out. Evaluated independently of status and the sales
         * window on reads and when Flint renders a webhook. Omitted when stock could not be read
         * and on write responses. is_sold_out.anyOf[2] (Value): null. legal (Optional): {@link
         * CheckoutLegalConfigPreviousAttributes} or null. The terms and policy links checkouts
         * started from this link show the buyer. legal.anyOf[1] (Value): {@link
         * CheckoutLegalConfigPreviousAttributes}. legal.anyOf[2] (Value): null. line_items
         * (Optional): Array of {@link PaymentLinkLineItemPreviousAttributes} or null. What the
         * link sells. line_items.anyOf[1] (Value): Array of {@link
         * PaymentLinkLineItemPreviousAttributes}. What the link sells. line_items.anyOf[1][]
         * (Value): {@link PaymentLinkLineItemPreviousAttributes}. line_items.anyOf[2] (Value):
         * null. max_completions (Optional): integer or null. Most payments the link accepts,
         * counted by `completed_count`. Absent means no limit. Once the limit is reached,
         * resolving the link fails with a request error. It can't be set below `completed_count`.
         * max_completions.anyOf[1] (Value): integer. Most payments the link accepts, counted by
         * `completed_count`. Absent means no limit. Once the limit is reached, resolving the link
         * fails with a request error. It can't be set below `completed_count`. Format: int32.
         * max_completions.anyOf[2] (Value): null. merchant_id (Optional): string or null. ID of
         * the merchant this resource belongs to. merchant_id.anyOf[1] (Value): string. ID of the
         * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
         * merchant_id.anyOf[2] (Value): null. metadata (Optional): {@link MetadataMap} or null.
         * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
         * metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value): null. name
         * (Optional): string or null. Name of the payment link. name.anyOf[1] (Value): string.
         * Name of the payment link. name.anyOf[2] (Value): null. payment_link_id (Optional):
         * string or null. Unique identifier for this payment link, prefixed `pl_`.
         * payment_link_id.anyOf[1] (Value): string. Unique identifier for this payment link,
         * prefixed `pl_`. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2]
         * (Value): null. payment_link_type (Optional): string or null. What kind of link this is.
         * Value enum: "standard", "donation", "event". payment_link_type.anyOf[1] (Value): string.
         * What kind of link this is. Value enum: "standard", "donation", "event".
         * payment_link_type.anyOf[2] (Value): null. payments (Optional): {@link
         * CheckoutPaymentConfigPreviousAttributes} or null. Payment options for checkouts started
         * from this link. payments.anyOf[1] (Value): {@link
         * CheckoutPaymentConfigPreviousAttributes}. payments.anyOf[2] (Value): null.
         * platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes} or null. The
         * platform fee rule copied to checkouts started from this link. platform_fee_rule.anyOf[1]
         * (Value): {@link PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value):
         * null. promotion_config (Optional): {@link CheckoutPromotionConfigPreviousAttributes} or
         * null. Whether automatic promotions apply to checkouts started from this link and whether
         * buyers can enter promotion codes. promotion_config.anyOf[1] (Value): {@link
         * CheckoutPromotionConfigPreviousAttributes}. promotion_config.anyOf[2] (Value): null.
         * redirects (Optional): {@link CheckoutRedirectsPreviousAttributes} or null. Where
         * checkout sessions started from this payment link send the buyer after payment,
         * cancellation, or expiration. redirects.anyOf[1] (Value): {@link
         * CheckoutRedirectsPreviousAttributes}. redirects.anyOf[2] (Value): null. sales_end_at
         * (Optional): string or null. RFC3339 timestamp after which the link stops starting
         * checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset
         * means sales do not end on their own, except that an event link without sales_end_at
         * stops selling at event_config.event_at. A checkout opened before the end can still start
         * payment for up to 15 minutes after it. sales_end_at.anyOf[1] (Value): string. RFC3339
         * timestamp after which the link stops starting checkouts and resolve fails with
         * `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their
         * own, except that an event link without sales_end_at stops selling at
         * event_config.event_at. A checkout opened before the end can still start payment for up
         * to 15 minutes after it. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * sales_end_at.anyOf[2] (Value): null. sales_start_at (Optional): string or null. RFC3339
         * timestamp when buyers can first start a checkout from this link. Stored to nanosecond
         * precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason
         * sales_not_started. Must be earlier than the link’s sales end, including the event start
         * when no explicit end is set. sales_start_at.anyOf[1] (Value): string. RFC3339 timestamp
         * when buyers can first start a checkout from this link. Stored to nanosecond precision.
         * Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be
         * earlier than the link’s sales end, including the event start when no explicit end is
         * set. Format: date-time. Example: "2026-08-02T16:00:00Z". sales_start_at.anyOf[2]
         * (Value): null. sales_summary (Optional): {@link
         * PaymentLinkSalesSummaryPreviousAttributes} or null. Present only with
         * expand=sales_summary on GET /v1/payment-links or GET
         * /v1/payment-links/{payment_link_id}. Available to merchant callers, including dashboard
         * sessions and API keys with checkouts.payment_links.read. Uses the same paid-order
         * definition as the merchant sales summary. sales_summary.anyOf[1] (Value): {@link
         * PaymentLinkSalesSummaryPreviousAttributes}. sales_summary.anyOf[2] (Value): null. status
         * (Optional): string or null. Whether the link can start new checkouts. Value enum:
         * "active", "inactive". status.anyOf[1] (Value): string. Whether the link can start new
         * checkouts. Value enum: "active", "inactive". status.anyOf[2] (Value): null.
         * subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes}
         * or null. Present only when `expand` includes `subscription_plan`; `null` when expanded
         * and there is no related subscription plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. ID of the subscription plan the
         * link sells. Absent for a link that doesn't sell a subscription.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan the link
         * sells. Absent for a link that doesn't sell a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null. tax
         * (Optional): {@link SubscriptionTaxPreviousAttributes} or null. Tax settings for
         * checkouts started from this link. tax.anyOf[1] (Value): {@link
         * SubscriptionTaxPreviousAttributes}. tax.anyOf[2] (Value): null. theme (Optional): {@link
         * ThemeConfigPreviousAttributes} or null. The title and colors for checkouts started from
         * this link, over your branding settings. theme.anyOf[1] (Value): {@link
         * ThemeConfigPreviousAttributes}. theme.anyOf[2] (Value): null. tip (Optional): {@link
         * CheckoutTipConfigPreviousAttributes} or null. Tip options for checkouts started from
         * this link. tip.anyOf[1] (Value): {@link CheckoutTipConfigPreviousAttributes}.
         * tip.anyOf[2] (Value): null. total_quantity_sold (Optional): integer or null.
         * Whole-number quantity; fractional quantities are not supported.
         * total_quantity_sold.anyOf[1] (Value): integer. Whole-number quantity; fractional
         * quantities are not supported. Format: int32. total_quantity_sold.anyOf[2] (Value): null.
         * updated_at (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. url (Optional): string or null. URL buyers open to
         * use the link. url.anyOf[1] (Value): string. URL buyers open to use the link.
         * url.anyOf[2] (Value): null. version (Optional): integer or null. Current version of this
         * resource's owned state. Send it as `expected_version` when changing the resource to
         * reject a stale write. version.anyOf[1] (Value): integer. Current version of this
         * resource's owned state. Send it as `expected_version` when changing the resource to
         * reject a stale write. Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * What checkout asks the buyer for. Address and contact requirements use your checkout
             * settings when omitted. Company name collection and marketing opt-in are off unless
             * configured here. anyOf[1] (Value): {@link CheckoutBuyerFieldsPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "buyer_fields"?: ((CheckoutBuyerFieldsPreviousAttributes) | (null));
            /**
             * Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it
             * to use your checkout settings, or 24 hours. It doesn't end the link; use
             * sales_end_at for that. anyOf[1] (Value): integer. Seconds each checkout session the
             * link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or
             * 24 hours. It doesn't end the link; use sales_end_at for that. Format: int64.
             * minimum: 60. maximum: 86400. anyOf[2] (Value): null.
             */
            "checkout_session_expires_in_seconds"?: ((number) | (null));
            /**
             * Number of paid checkout sessions started from this link. anyOf[1] (Value): integer.
             * Number of paid checkout sessions started from this link. Format: int32. anyOf[2]
             * (Value): null.
             */
            "completed_count"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Questions buyers answer before paying. Answers are recorded on the order and
             * checkout session in `custom_field_answers`. anyOf[1] (Value): Array of {@link
             * PaymentLinkCustomFieldPreviousAttributes}. Questions buyers answer before paying.
             * Answers are recorded on the order and checkout session in `custom_field_answers`.
             * anyOf[1][] (Value): {@link PaymentLinkCustomFieldPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "custom_fields"?: ((Array<PaymentLinkCustomFieldPreviousAttributes>) | (null));
            /**
             * Custom text for checkouts started from this link. anyOf[1] (Value): {@link
             * CheckoutCustomTextConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_text"?: ((CheckoutCustomTextConfigPreviousAttributes) | (null));
            /**
             * Delivery methods the link offers. Empty when the link has none, and then its
             * checkouts offer settings.checkout.default_delivery_methods when the order has items
             * to deliver. anyOf[1] (Value): Array of string. Delivery methods the link offers.
             * Empty when the link has none, and then its checkouts offer
             * settings.checkout.default_delivery_methods when the order has items to deliver.
             * anyOf[1][] (Value): string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0". anyOf[2]
             * (Value): null.
             */
            "delivery_method_ids"?: ((Array<string>) | (null));
            /**
             * Text about what the link sells, returned to buyers when they open it. anyOf[1]
             * (Value): string. Text about what the link sells, returned to buyers when they open
             * it. anyOf[2] (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Largest amount a buyer can give on a donation link. Must be greater than zero and
             * greater than or equal to donation_min_amount_money. Omit on create for no maximum.
             * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "donation_max_amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Smallest amount a buyer can give on a donation link. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "donation_min_amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Amounts a donation link offers as one-tap choices. Use the same currency for all
             * suggested amounts and both bounds. anyOf[1] (Value): Array of {@link
             * MoneyValuePreviousAttributes}. Amounts a donation link offers as one-tap choices.
             * Use the same currency for all suggested amounts and both bounds. anyOf[1][] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "donation_suggested_amount_money_options"?: ((Array<MoneyValuePreviousAttributes>) | (null));
            /**
             * Event details for an `event` link: when and where it takes place and how many
             * tickets it sells. anyOf[1] (Value): {@link
             * PaymentLinkEventConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "event_config"?: ((PaymentLinkEventConfigPreviousAttributes) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Image shown to buyers with the link. anyOf[1] (Value): {@link
             * ImageAttachmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "image"?: ((ImageAttachmentPreviousAttributes) | (null));
            /**
             * Message to show the buyer when the link is inactive. anyOf[1] (Value): string.
             * Message to show the buyer when the link is inactive. anyOf[2] (Value): null.
             */
            "inactive_message"?: ((string) | (null));
            /**
             * The inventory location or routing policy that supplies stock for the link's catalog
             * lines. Absent when using the implicit single-Location fallback, which is evaluated
             * again on use. anyOf[1] (Value): {@link InventoryRoutingSourcePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * True when event capacity is exhausted, every event tier is sold out, or a required
             * catalog line cannot be bought at its minimum. A choice line is sold out when every
             * offered variant is sold out. Evaluated independently of status and the sales window
             * on reads and when Flint renders a webhook. Omitted when stock could not be read and
             * on write responses. anyOf[1] (Value): boolean. True when event capacity is
             * exhausted, every event tier is sold out, or a required catalog line cannot be bought
             * at its minimum. A choice line is sold out when every offered variant is sold out.
             * Evaluated independently of status and the sales window on reads and when Flint
             * renders a webhook. Omitted when stock could not be read and on write responses.
             * anyOf[2] (Value): null.
             */
            "is_sold_out"?: ((boolean) | (null));
            /**
             * The terms and policy links checkouts started from this link show the buyer. anyOf[1]
             * (Value): {@link CheckoutLegalConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "legal"?: ((CheckoutLegalConfigPreviousAttributes) | (null));
            /**
             * What the link sells. anyOf[1] (Value): Array of {@link
             * PaymentLinkLineItemPreviousAttributes}. What the link sells. anyOf[1][] (Value):
             * {@link PaymentLinkLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<PaymentLinkLineItemPreviousAttributes>) | (null));
            /**
             * Most payments the link accepts, counted by `completed_count`. Absent means no limit.
             * Once the limit is reached, resolving the link fails with a request error. It can't
             * be set below `completed_count`. anyOf[1] (Value): integer. Most payments the link
             * accepts, counted by `completed_count`. Absent means no limit. Once the limit is
             * reached, resolving the link fails with a request error. It can't be set below
             * `completed_count`. Format: int32. anyOf[2] (Value): null.
             */
            "max_completions"?: ((number) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Name of the payment link. anyOf[1] (Value): string. Name of the payment link.
             * anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Unique identifier for this payment link, prefixed `pl_`. anyOf[1] (Value): string.
             * Unique identifier for this payment link, prefixed `pl_`. Example:
             * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * What kind of link this is. Value enum: "standard", "donation", "event". anyOf[1]
             * (Value): string. What kind of link this is. Value enum: "standard", "donation",
             * "event". anyOf[2] (Value): null.
             */
            "payment_link_type"?: (("standard" | "donation" | "event" | (string & {})) | (null));
            /**
             * Payment options for checkouts started from this link. anyOf[1] (Value): {@link
             * CheckoutPaymentConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payments"?: ((CheckoutPaymentConfigPreviousAttributes) | (null));
            /**
             * The platform fee rule copied to checkouts started from this link. anyOf[1] (Value):
             * {@link PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Whether automatic promotions apply to checkouts started from this link and whether
             * buyers can enter promotion codes. anyOf[1] (Value): {@link
             * CheckoutPromotionConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotion_config"?: ((CheckoutPromotionConfigPreviousAttributes) | (null));
            /**
             * Where checkout sessions started from this payment link send the buyer after payment,
             * cancellation, or expiration. anyOf[1] (Value): {@link
             * CheckoutRedirectsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "redirects"?: ((CheckoutRedirectsPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp after which the link stops starting checkouts and resolve fails
             * with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on
             * their own, except that an event link without sales_end_at stops selling at
             * event_config.event_at. A checkout opened before the end can still start payment for
             * up to 15 minutes after it. anyOf[1] (Value): string. RFC3339 timestamp after which
             * the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and
             * reason `not_offered`. Unset means sales do not end on their own, except that an
             * event link without sales_end_at stops selling at event_config.event_at. A checkout
             * opened before the end can still start payment for up to 15 minutes after it. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "sales_end_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp when buyers can first start a checkout from this link. Stored to
             * nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason
             * sales_not_started. Must be earlier than the link’s sales end, including the event
             * start when no explicit end is set. anyOf[1] (Value): string. RFC3339 timestamp when
             * buyers can first start a checkout from this link. Stored to nanosecond precision.
             * Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must
             * be earlier than the link’s sales end, including the event start when no explicit end
             * is set. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "sales_start_at"?: ((string) | (null));
            /**
             * Present only with expand=sales_summary on GET /v1/payment-links or GET
             * /v1/payment-links/{payment_link_id}. Available to merchant callers, including
             * dashboard sessions and API keys with checkouts.payment_links.read. Uses the same
             * paid-order definition as the merchant sales summary. anyOf[1] (Value): {@link
             * PaymentLinkSalesSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "sales_summary"?: ((PaymentLinkSalesSummaryPreviousAttributes) | (null));
            /**
             * Whether the link can start new checkouts. Value enum: "active", "inactive". anyOf[1]
             * (Value): string. Whether the link can start new checkouts. Value enum: "active",
             * "inactive". anyOf[2] (Value): null.
             */
            "status"?: (("active" | "inactive" | (string & {})) | (null));
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * ID of the subscription plan the link sells. Absent for a link that doesn't sell a
             * subscription. anyOf[1] (Value): string. ID of the subscription plan the link sells.
             * Absent for a link that doesn't sell a subscription. Example:
             * "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Tax settings for checkouts started from this link. anyOf[1] (Value): {@link
             * SubscriptionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            /**
             * The title and colors for checkouts started from this link, over your branding
             * settings. anyOf[1] (Value): {@link ThemeConfigPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "theme"?: ((ThemeConfigPreviousAttributes) | (null));
            /**
             * Tip options for checkouts started from this link. anyOf[1] (Value): {@link
             * CheckoutTipConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tip"?: ((CheckoutTipConfigPreviousAttributes) | (null));
            /**
             * Whole-number quantity; fractional quantities are not supported. anyOf[1] (Value):
             * integer. Whole-number quantity; fractional quantities are not supported. Format:
             * int32. anyOf[2] (Value): null.
             */
            "total_quantity_sold"?: ((number) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * URL buyers open to use the link. anyOf[1] (Value): string. URL buyers open to use
             * the link. anyOf[2] (Value): null.
             */
            "url"?: ((string) | (null));
            /**
             * Current version of this resource's owned state. Send it as `expected_version` when
             * changing the resource to reject a stale write. anyOf[1] (Value): integer. Current
             * version of this resource's owned state. Send it as `expected_version` when changing
             * the resource to reject a stale write. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "payment_link.updated". */
    "event_type"?: "payment_link.updated";
});
export type PaymentLinksCreateParams = (InputValue<CreatePaymentLinkRequestInput>)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type PaymentLinksGetParams = {
    /**
     * Include related objects in the response. Supported expansions: sales_summary,
     * subscription_plan. sales_summary requires checkouts.payment_links.read and is also available
     * to dashboard sessions. subscription_plan additionally requires
     * commerce.subscription_plans.read. sales_summary is supported only on this get route. Limits:
     * at most 10 unique expand paths per request. [] enum: "sales_summary", "subscription_plan".
     * Value enum: "sales_summary", "subscription_plan". anyOf[1] (Value): Array of string. []
     * enum: "sales_summary", "subscription_plan". anyOf[1][] (Value): string. Value enum:
     * "sales_summary", "subscription_plan". anyOf[2] (Value): string. Value enum: "sales_summary",
     * "subscription_plan".
     */
    "expand"?: InputValue<("sales_summary" | "subscription_plan") | readonly ("sales_summary" | "subscription_plan")[]>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type PaymentLinksGetPublicParams = {
    /**
     * Quantity for an additional automatic sale price preview. Defaults to the listing or link
     * line's starting quantity. minimum: 1. maximum: 9999.
     */
    "sale_price_quantity"?: InputValue<number>;
};
export type PaymentLinksListParams = {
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
     * Filter by payment link status. Values are trimmed and deduplicated in first-seen order;
     * empty or unknown entries are rejected. Values within this filter are ORed; separate filters
     * are ANDed. [] enum: "active", "inactive". Value enum: "active", "inactive". anyOf[1]
     * (Value): Array of string. minItems: 1. [] enum: "active", "inactive". anyOf[1][] (Value):
     * string. Value enum: "active", "inactive". anyOf[2] (Value): string. Value enum: "active",
     * "inactive".
     */
    "status"?: InputValue<("active" | "inactive") | readonly ("active" | "inactive")[]>;
    /**
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /**
     * Search across payment link ID, external reference ID, name, and description. Text fields
     * match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs
     * match from the start and need the type prefix, such as pl_01.
     */
    "query"?: InputValue<string>;
    /**
     * Filter by payment link type. Values are trimmed and deduplicated in first-seen order; empty
     * or unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "standard", "donation", "event". Value enum: "standard", "donation",
     * "event". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "standard", "donation",
     * "event". anyOf[1][] (Value): string. Value enum: "standard", "donation", "event". anyOf[2]
     * (Value): string. Value enum: "standard", "donation", "event".
     */
    "payment_link_type"?: InputValue<("standard" | "donation" | "event") | readonly ("standard" | "donation" | "event")[]>;
    /** Filter by whether the payment link references a subscription plan. */
    "has_subscription_plan"?: InputValue<boolean>;
    /**
     * Field to sort by. Defaults to created_at; ties are broken by payment_link_id. Default:
     * "created_at". Value enum: "created_at", "updated_at".
     */
    "sort_by"?: InputValue<"created_at" | "updated_at">;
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
    /**
     * Include related objects in the response. Supported expansions: sales_summary,
     * subscription_plan. Include the requested related resources using scoped batch reads for this
     * page. Each relationship requires its existing target read scopes. Expansion changes the
     * representation without changing pagination tokens. Limits: at most 10 unique expand paths
     * per request. [] enum: "sales_summary", "subscription_plan". Value enum: "sales_summary",
     * "subscription_plan". anyOf[1] (Value): Array of string. [] enum: "sales_summary",
     * "subscription_plan". anyOf[1][] (Value): string. Value enum: "sales_summary",
     * "subscription_plan". anyOf[2] (Value): string. Value enum: "sales_summary",
     * "subscription_plan".
     */
    "expand"?: InputValue<("sales_summary" | "subscription_plan") | readonly ("sales_summary" | "subscription_plan")[]>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type PaymentLinksResolveParams = (InputValue<ResolvePaymentLinkRequestInput>)
    & {
    /**
     * Include the buyer checkout read fields when a new hosted session is created.
     * `can_identify_customer` and `can_apply_customer_prices` match a read with the issued
     * checkout credential. Replays return the launch fields.
     */
    "include_checkout"?: InputValue<boolean>;
};
export type PaymentLinksUpdateParams = (InputValue<UpdatePaymentLinkRequestInput>)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
/** A customer's saved payment details. */
export type PaymentMethod = {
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
    /**
     * Present only when `expand` includes `customer`; `null` when expanded and there is no related
     * customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary fields,
     * returned in place of a customer ID when the customer is expanded. anyOf[2] (Value): null.
     */
    "customer"?: ((ExpandedCustomerSummary) | (null));
    /** Customer this payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id": string;
    /**
     * A value that is the same for every saved copy of one card number at this merchant and
     * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card
     * added through Apple Pay or Google Pay can have a different fingerprint from the same card
     * typed in.
     */
    "fingerprint"?: string;
    /**
     * Whether this is the customer's default payment method, the one
     * Customer.default_payment_method_id names. Change the default with PATCH
     * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
     * Existing subscriptions keep their payment_method_id.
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
     * The reason a card setup failed, when Flint has recorded it. A summary of why a payment
     * attempt failed, with a normalized error code, a message, the failure time, and remediation.
     */
    "last_payment_error"?: PaymentErrorSummary;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * `imported` for a saved card migrated from another processor account or imported from your
     * own payment provider account. Omitted for other cards. Value enum: "imported".
     */
    "origin"?: "imported" | (string & {});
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
export type PaymentMethodActivatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "card"?: CardDetails;
            "consent": ((PaymentMethodConsent) | (null));
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string;
            "fingerprint"?: string;
            "is_default": boolean;
            "is_removing": boolean;
            "last_payment_error"?: PaymentErrorSummary;
            "merchant_id": string;
            "origin"?: "imported" | (string & {});
            "payment_method_id": string;
            "saved_with"?: "flint" | "store" | (string & {});
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            "type": "card" | (string & {});
            "updated_at": string;
            "usage": "on_session" | "off_session" | (string & {});
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "fingerprint"?: ((string) | (null));
            "is_default"?: ((boolean) | (null));
            "is_removing"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "origin"?: (("imported" | (string & {})) | (null));
            "payment_method_id"?: ((string) | (null));
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            "type"?: (("card" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "payment_method.activated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "card"?: CardDetails;
            "consent": ((PaymentMethodConsent) | (null));
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string;
            "fingerprint"?: string;
            "is_default": boolean;
            "is_removing": boolean;
            "last_payment_error"?: PaymentErrorSummary;
            "merchant_id": string;
            "origin"?: "imported" | (string & {});
            "payment_method_id": string;
            "saved_with"?: "flint" | "store" | (string & {});
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            "type": "card" | (string & {});
            "updated_at": string;
            "usage": "on_session" | "off_session" | (string & {});
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "fingerprint"?: ((string) | (null));
            "is_default"?: ((boolean) | (null));
            "is_removing"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "origin"?: (("imported" | (string & {})) | (null));
            "payment_method_id"?: ((string) | (null));
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            "type"?: (("card" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "payment_method.activated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "payment_method.activated";
});
/**
 * The `payment_method.activated` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type PaymentMethodActivatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.card (Optional): {@link CardDetails}. Brand, expiry and last four
     * digits. Present when `type` is `card`. Card details on a payment method: brand, expiration
     * month and year, last four digits, and the wallet when one was used. object.consent
     * (Required): {@link PaymentMethodConsent} or null. Recorded consent for the card save. Null
     * when Flint has no recorded wording for this card. object.consent.anyOf[1] (Value): {@link
     * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
     * save this card. object.consent.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string. Customer this payment method belongs to. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.fingerprint (Optional): string. A value that is the
     * same for every saved copy of one card number at this merchant and environment, so you can
     * spot duplicates. It doesn't identify the card anywhere else. A card added through Apple Pay
     * or Google Pay can have a different fingerprint from the same card typed in.
     * object.is_default (Required): boolean. Whether this is the customer's default payment
     * method, the one Customer.default_payment_method_id names. Change the default with PATCH
     * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
     * Existing subscriptions keep their payment_method_id. object.is_removing (Required): boolean.
     * Removal is in progress. Show this card as Removing and offer retry with DELETE
     * /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * object.last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
     * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
     * normalized error code, a message, the failure time, and remediation. object.merchant_id
     * (Required): string. ID of the merchant this resource belongs to. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.origin (Optional): string. `imported` for a saved
     * card migrated from another processor account or imported from your own payment provider
     * account. Omitted for other cards. Value enum: "imported". object.payment_method_id
     * (Required): string. Unique identifier for this payment method, prefixed `pm_`. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". object.saved_with (Optional): string. Where the buyer saved
     * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support
     * is enabled. Accept future values. Value enum: "flint", "store". object.status (Required):
     * string. The saved card lifecycle. Offer the card for a new payment only when status is
     * active and is_removing is false. Treat any other status as not chargeable, including values
     * added later. Value enum: "pending", "active", "expired", "archived", "failed", "locked".
     * object.type (Required): string. Kind of payment method. Value enum: "card".
     * object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.usage (Required): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.card (Optional): {@link CardDetailsPreviousAttributes} or null.
     * Brand, expiry and last four digits. Present when `type` is `card`.
     * previous_attributes.card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
     * previous_attributes.card.anyOf[2] (Value): null. previous_attributes.consent (Optional):
     * {@link PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
     * Null when Flint has no recorded wording for this card. previous_attributes.consent.anyOf[1]
     * (Value): {@link PaymentMethodConsentPreviousAttributes}.
     * previous_attributes.consent.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer this payment
     * method belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. Customer this
     * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null. previous_attributes.fingerprint
     * (Optional): string or null. A value that is the same for every saved copy of one card number
     * at this merchant and environment, so you can spot duplicates. It doesn't identify the card
     * anywhere else. A card added through Apple Pay or Google Pay can have a different fingerprint
     * from the same card typed in. previous_attributes.fingerprint.anyOf[1] (Value): string. A
     * value that is the same for every saved copy of one card number at this merchant and
     * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card
     * added through Apple Pay or Google Pay can have a different fingerprint from the same card
     * typed in. previous_attributes.fingerprint.anyOf[2] (Value): null.
     * previous_attributes.is_default (Optional): boolean or null. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[1] (Value): boolean. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[2] (Value): null. previous_attributes.is_removing
     * (Optional): boolean or null. Removal is in progress. Show this card as Removing and offer
     * retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this
     * card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or
     * DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
     * payment, subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when Flint
     * has recorded it. previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.origin
     * (Optional): string or null. `imported` for a saved card migrated from another processor
     * account or imported from your own payment provider account. Omitted for other cards. Value
     * enum: "imported". previous_attributes.origin.anyOf[1] (Value): string. `imported` for a
     * saved card migrated from another processor account or imported from your own payment
     * provider account. Omitted for other cards. Value enum: "imported".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.payment_method_id
     * (Optional): string or null. Unique identifier for this payment method, prefixed `pm_`.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Unique identifier for this
     * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * previous_attributes.payment_method_id.anyOf[2] (Value): null. previous_attributes.saved_with
     * (Optional): string or null. Where the buyer saved this payment method. Returned on
     * /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values.
     * Value enum: "flint", "store". previous_attributes.saved_with.anyOf[1] (Value): string. Where
     * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint
     * wallet support is enabled. Accept future values. Value enum: "flint", "store".
     * previous_attributes.saved_with.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment only
     * when status is active and is_removing is false. Treat any other status as not chargeable,
     * including values added later. Value enum: "pending", "active", "expired", "archived",
     * "failed", "locked". previous_attributes.status.anyOf[1] (Value): string. The saved card
     * lifecycle. Offer the card for a new payment only when status is active and is_removing is
     * false. Treat any other status as not chargeable, including values added later. Value enum:
     * "pending", "active", "expired", "archived", "failed", "locked".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.type (Optional):
     * string or null. Kind of payment method. Value enum: "card".
     * previous_attributes.type.anyOf[1] (Value): string. Kind of payment method. Value enum:
     * "card". previous_attributes.type.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.usage (Optional):
     * string or null. When Flint may charge the payment method. off_session payment methods can
     * pay subscriptions, automatic invoices, and other charges without the buyer, and can be a
     * customer's default. on_session payment methods were saved by the buyer in checkout for
     * faster checkout at this merchant; Flint charges them only in checkouts the buyer completes
     * and refuses them for any charge without the buyer and as a default. Payment methods saved
     * before usage existed are off_session. Value enum: "on_session", "off_session".
     * previous_attributes.usage.anyOf[1] (Value): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes.usage.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. card
         * (Optional): {@link CardDetails}. Brand, expiry and last four digits. Present when `type`
         * is `card`. Card details on a payment method: brand, expiration month and year, last four
         * digits, and the wallet when one was used. consent (Required): {@link
         * PaymentMethodConsent} or null. Recorded consent for the card save. Null when Flint has
         * no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
         * save this card. consent.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer (Optional):
         * {@link ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". fingerprint (Optional): string. A value that is the
         * same for every saved copy of one card number at this merchant and environment, so you
         * can spot duplicates. It doesn't identify the card anywhere else. A card added through
         * Apple Pay or Google Pay can have a different fingerprint from the same card typed in.
         * is_default (Required): boolean. Whether this is the customer's default payment method,
         * the one Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_removing (Required): boolean.
         * Removal is in progress. Show this card as Removing and offer retry with DELETE
         * /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
         * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
         * normalized error code, a message, the failure time, and remediation. merchant_id
         * (Required): string. ID of the merchant this resource belongs to. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". origin (Optional): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". payment_method_id (Required):
         * string. Unique identifier for this payment method, prefixed `pm_`. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". saved_with (Optional): string. Where the buyer saved
         * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet
         * support is enabled. Accept future values. Value enum: "flint", "store". status
         * (Required): string. The saved card lifecycle. Offer the card for a new payment only when
         * status is active and is_removing is false. Treat any other status as not chargeable,
         * including values added later. Value enum: "pending", "active", "expired", "archived",
         * "failed", "locked". type (Required): string. Kind of payment method. Value enum: "card".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". usage (Required): string. When Flint may charge the payment
         * method. off_session payment methods can pay subscriptions, automatic invoices, and other
         * charges without the buyer, and can be a customer's default. on_session payment methods
         * were saved by the buyer in checkout for faster checkout at this merchant; Flint charges
         * them only in checkouts the buyer completes and refuses them for any charge without the
         * buyer and as a default. Payment methods saved before usage existed are off_session.
         * Value enum: "on_session", "off_session".
         */
        "object": {
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. Card details on a
             * payment method: brand, expiration month and year, last four digits, and the wallet
             * when one was used.
             */
            "card"?: CardDetails;
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsent}. The wording and acceptance
             * time recorded when the buyer agreed to save this card. anyOf[2] (Value): null.
             */
            "consent": ((PaymentMethodConsent) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * Customer this payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in.
             */
            "fingerprint"?: string;
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id.
             */
            "is_default": boolean;
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             */
            "is_removing": boolean;
            /**
             * The reason a card setup failed, when Flint has recorded it. A summary of why a
             * payment attempt failed, with a normalized error code, a message, the failure time,
             * and remediation.
             */
            "last_payment_error"?: PaymentErrorSummary;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             */
            "origin"?: "imported" | (string & {});
            /**
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "payment_method_id": string;
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store".
             */
            "saved_with"?: "flint" | "store" | (string & {});
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked".
             */
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            /** Kind of payment method. Value enum: "card". */
            "type": "card" | (string & {});
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session".
             */
            "usage": "on_session" | "off_session" | (string & {});
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. card (Optional): {@link
         * CardDetailsPreviousAttributes} or null. Brand, expiry and last four digits. Present when
         * `type` is `card`. card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
         * card.anyOf[2] (Value): null. consent (Optional): {@link
         * PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
         * Null when Flint has no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsentPreviousAttributes}. consent.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Present only when `expand` includes
         * `customer`; `null` when expanded and there is no related customer. customer.anyOf[1]
         * (Value): {@link ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value):
         * null. customer_id (Optional): string or null. Customer this payment method belongs to.
         * customer_id.anyOf[1] (Value): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. fingerprint
         * (Optional): string or null. A value that is the same for every saved copy of one card
         * number at this merchant and environment, so you can spot duplicates. It doesn't identify
         * the card anywhere else. A card added through Apple Pay or Google Pay can have a
         * different fingerprint from the same card typed in. fingerprint.anyOf[1] (Value): string.
         * A value that is the same for every saved copy of one card number at this merchant and
         * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A
         * card added through Apple Pay or Google Pay can have a different fingerprint from the
         * same card typed in. fingerprint.anyOf[2] (Value): null. is_default (Optional): boolean
         * or null. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[1] (Value):
         * boolean. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[2] (Value): null.
         * is_removing (Optional): boolean or null. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[2] (Value): null. last_payment_error (Optional): {@link
         * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when
         * Flint has recorded it. last_payment_error.anyOf[1] (Value): {@link
         * PaymentErrorSummaryPreviousAttributes}. last_payment_error.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. origin
         * (Optional): string or null. `imported` for a saved card migrated from another processor
         * account or imported from your own payment provider account. Omitted for other cards.
         * Value enum: "imported". origin.anyOf[1] (Value): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". origin.anyOf[2] (Value): null.
         * payment_method_id (Optional): string or null. Unique identifier for this payment method,
         * prefixed `pm_`. payment_method_id.anyOf[1] (Value): string. Unique identifier for this
         * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * payment_method_id.anyOf[2] (Value): null. saved_with (Optional): string or null. Where
         * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when
         * Flint wallet support is enabled. Accept future values. Value enum: "flint", "store".
         * saved_with.anyOf[1] (Value): string. Where the buyer saved this payment method. Returned
         * on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future
         * values. Value enum: "flint", "store". saved_with.anyOf[2] (Value): null. status
         * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment
         * only when status is active and is_removing is false. Treat any other status as not
         * chargeable, including values added later. Value enum: "pending", "active", "expired",
         * "archived", "failed", "locked". status.anyOf[1] (Value): string. The saved card
         * lifecycle. Offer the card for a new payment only when status is active and is_removing
         * is false. Treat any other status as not chargeable, including values added later. Value
         * enum: "pending", "active", "expired", "archived", "failed", "locked". status.anyOf[2]
         * (Value): null. type (Optional): string or null. Kind of payment method. Value enum:
         * "card". type.anyOf[1] (Value): string. Kind of payment method. Value enum: "card".
         * type.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. usage (Optional): string or
         * null. When Flint may charge the payment method. off_session payment methods can pay
         * subscriptions, automatic invoices, and other charges without the buyer, and can be a
         * customer's default. on_session payment methods were saved by the buyer in checkout for
         * faster checkout at this merchant; Flint charges them only in checkouts the buyer
         * completes and refuses them for any charge without the buyer and as a default. Payment
         * methods saved before usage existed are off_session. Value enum: "on_session",
         * "off_session". usage.anyOf[1] (Value): string. When Flint may charge the payment method.
         * off_session payment methods can pay subscriptions, automatic invoices, and other charges
         * without the buyer, and can be a customer's default. on_session payment methods were
         * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them
         * only in checkouts the buyer completes and refuses them for any charge without the buyer
         * and as a default. Payment methods saved before usage existed are off_session. Value
         * enum: "on_session", "off_session". usage.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. anyOf[1] (Value):
             * {@link CardDetailsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer this payment method belongs to. anyOf[1] (Value): string. Customer this
             * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in. anyOf[1] (Value): string. A value that is the same for
             * every saved copy of one card number at this merchant and environment, so you can
             * spot duplicates. It doesn't identify the card anywhere else. A card added through
             * Apple Pay or Google Pay can have a different fingerprint from the same card typed
             * in. anyOf[2] (Value): null.
             */
            "fingerprint"?: ((string) | (null));
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[1] (Value):
             * boolean. Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[2] (Value): null.
             */
            "is_default"?: ((boolean) | (null));
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[1] (Value): boolean. Removal is in progress. Show this card as Removing and
             * offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[2] (Value): null.
             */
            "is_removing"?: ((boolean) | (null));
            /**
             * The reason a card setup failed, when Flint has recorded it. anyOf[1] (Value): {@link
             * PaymentErrorSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             * anyOf[1] (Value): string. `imported` for a saved card migrated from another
             * processor account or imported from your own payment provider account. Omitted for
             * other cards. Value enum: "imported". anyOf[2] (Value): null.
             */
            "origin"?: (("imported" | (string & {})) | (null));
            /**
             * Unique identifier for this payment method, prefixed `pm_`. anyOf[1] (Value): string.
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store". anyOf[1] (Value): string. Where the buyer saved this payment
             * method. Returned on /v1/me/payment-methods responses when Flint wallet support is
             * enabled. Accept future values. Value enum: "flint", "store". anyOf[2] (Value): null.
             */
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked". anyOf[1] (Value): string. The saved card lifecycle. Offer the
             * card for a new payment only when status is active and is_removing is false. Treat
             * any other status as not chargeable, including values added later. Value enum:
             * "pending", "active", "expired", "archived", "failed", "locked". anyOf[2] (Value):
             * null.
             */
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            /**
             * Kind of payment method. Value enum: "card". anyOf[1] (Value): string. Kind of
             * payment method. Value enum: "card". anyOf[2] (Value): null.
             */
            "type"?: (("card" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session". anyOf[1] (Value): string. When Flint may charge the
             * payment method. off_session payment methods can pay subscriptions, automatic
             * invoices, and other charges without the buyer, and can be a customer's default.
             * on_session payment methods were saved by the buyer in checkout for faster checkout
             * at this merchant; Flint charges them only in checkouts the buyer completes and
             * refuses them for any charge without the buyer and as a default. Payment methods
             * saved before usage existed are off_session. Value enum: "on_session", "off_session".
             * anyOf[2] (Value): null.
             */
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "payment_method.activated". */
    "event_type"?: "payment_method.activated";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `payment_method.activated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type PaymentMethodActivatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.card (Optional): {@link CardDetails}. Brand, expiry and last four
     * digits. Present when `type` is `card`. Card details on a payment method: brand, expiration
     * month and year, last four digits, and the wallet when one was used. object.consent
     * (Required): {@link PaymentMethodConsent} or null. Recorded consent for the card save. Null
     * when Flint has no recorded wording for this card. object.consent.anyOf[1] (Value): {@link
     * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
     * save this card. object.consent.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string. Customer this payment method belongs to. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.fingerprint (Optional): string. A value that is the
     * same for every saved copy of one card number at this merchant and environment, so you can
     * spot duplicates. It doesn't identify the card anywhere else. A card added through Apple Pay
     * or Google Pay can have a different fingerprint from the same card typed in.
     * object.is_default (Required): boolean. Whether this is the customer's default payment
     * method, the one Customer.default_payment_method_id names. Change the default with PATCH
     * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
     * Existing subscriptions keep their payment_method_id. object.is_removing (Required): boolean.
     * Removal is in progress. Show this card as Removing and offer retry with DELETE
     * /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * object.last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
     * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
     * normalized error code, a message, the failure time, and remediation. object.merchant_id
     * (Required): string. ID of the merchant this resource belongs to. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.origin (Optional): string. `imported` for a saved
     * card migrated from another processor account or imported from your own payment provider
     * account. Omitted for other cards. Value enum: "imported". object.payment_method_id
     * (Required): string. Unique identifier for this payment method, prefixed `pm_`. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". object.saved_with (Optional): string. Where the buyer saved
     * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support
     * is enabled. Accept future values. Value enum: "flint", "store". object.status (Required):
     * string. The saved card lifecycle. Offer the card for a new payment only when status is
     * active and is_removing is false. Treat any other status as not chargeable, including values
     * added later. Value enum: "pending", "active", "expired", "archived", "failed", "locked".
     * object.type (Required): string. Kind of payment method. Value enum: "card".
     * object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.usage (Required): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.card (Optional): {@link CardDetailsPreviousAttributes} or null.
     * Brand, expiry and last four digits. Present when `type` is `card`.
     * previous_attributes.card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
     * previous_attributes.card.anyOf[2] (Value): null. previous_attributes.consent (Optional):
     * {@link PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
     * Null when Flint has no recorded wording for this card. previous_attributes.consent.anyOf[1]
     * (Value): {@link PaymentMethodConsentPreviousAttributes}.
     * previous_attributes.consent.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer this payment
     * method belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. Customer this
     * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null. previous_attributes.fingerprint
     * (Optional): string or null. A value that is the same for every saved copy of one card number
     * at this merchant and environment, so you can spot duplicates. It doesn't identify the card
     * anywhere else. A card added through Apple Pay or Google Pay can have a different fingerprint
     * from the same card typed in. previous_attributes.fingerprint.anyOf[1] (Value): string. A
     * value that is the same for every saved copy of one card number at this merchant and
     * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card
     * added through Apple Pay or Google Pay can have a different fingerprint from the same card
     * typed in. previous_attributes.fingerprint.anyOf[2] (Value): null.
     * previous_attributes.is_default (Optional): boolean or null. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[1] (Value): boolean. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[2] (Value): null. previous_attributes.is_removing
     * (Optional): boolean or null. Removal is in progress. Show this card as Removing and offer
     * retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this
     * card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or
     * DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
     * payment, subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when Flint
     * has recorded it. previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.origin
     * (Optional): string or null. `imported` for a saved card migrated from another processor
     * account or imported from your own payment provider account. Omitted for other cards. Value
     * enum: "imported". previous_attributes.origin.anyOf[1] (Value): string. `imported` for a
     * saved card migrated from another processor account or imported from your own payment
     * provider account. Omitted for other cards. Value enum: "imported".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.payment_method_id
     * (Optional): string or null. Unique identifier for this payment method, prefixed `pm_`.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Unique identifier for this
     * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * previous_attributes.payment_method_id.anyOf[2] (Value): null. previous_attributes.saved_with
     * (Optional): string or null. Where the buyer saved this payment method. Returned on
     * /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values.
     * Value enum: "flint", "store". previous_attributes.saved_with.anyOf[1] (Value): string. Where
     * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint
     * wallet support is enabled. Accept future values. Value enum: "flint", "store".
     * previous_attributes.saved_with.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment only
     * when status is active and is_removing is false. Treat any other status as not chargeable,
     * including values added later. Value enum: "pending", "active", "expired", "archived",
     * "failed", "locked". previous_attributes.status.anyOf[1] (Value): string. The saved card
     * lifecycle. Offer the card for a new payment only when status is active and is_removing is
     * false. Treat any other status as not chargeable, including values added later. Value enum:
     * "pending", "active", "expired", "archived", "failed", "locked".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.type (Optional):
     * string or null. Kind of payment method. Value enum: "card".
     * previous_attributes.type.anyOf[1] (Value): string. Kind of payment method. Value enum:
     * "card". previous_attributes.type.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.usage (Optional):
     * string or null. When Flint may charge the payment method. off_session payment methods can
     * pay subscriptions, automatic invoices, and other charges without the buyer, and can be a
     * customer's default. on_session payment methods were saved by the buyer in checkout for
     * faster checkout at this merchant; Flint charges them only in checkouts the buyer completes
     * and refuses them for any charge without the buyer and as a default. Payment methods saved
     * before usage existed are off_session. Value enum: "on_session", "off_session".
     * previous_attributes.usage.anyOf[1] (Value): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes.usage.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. card
         * (Optional): {@link CardDetails}. Brand, expiry and last four digits. Present when `type`
         * is `card`. Card details on a payment method: brand, expiration month and year, last four
         * digits, and the wallet when one was used. consent (Required): {@link
         * PaymentMethodConsent} or null. Recorded consent for the card save. Null when Flint has
         * no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
         * save this card. consent.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer (Optional):
         * {@link ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". fingerprint (Optional): string. A value that is the
         * same for every saved copy of one card number at this merchant and environment, so you
         * can spot duplicates. It doesn't identify the card anywhere else. A card added through
         * Apple Pay or Google Pay can have a different fingerprint from the same card typed in.
         * is_default (Required): boolean. Whether this is the customer's default payment method,
         * the one Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_removing (Required): boolean.
         * Removal is in progress. Show this card as Removing and offer retry with DELETE
         * /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
         * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
         * normalized error code, a message, the failure time, and remediation. merchant_id
         * (Required): string. ID of the merchant this resource belongs to. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". origin (Optional): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". payment_method_id (Required):
         * string. Unique identifier for this payment method, prefixed `pm_`. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". saved_with (Optional): string. Where the buyer saved
         * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet
         * support is enabled. Accept future values. Value enum: "flint", "store". status
         * (Required): string. The saved card lifecycle. Offer the card for a new payment only when
         * status is active and is_removing is false. Treat any other status as not chargeable,
         * including values added later. Value enum: "pending", "active", "expired", "archived",
         * "failed", "locked". type (Required): string. Kind of payment method. Value enum: "card".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". usage (Required): string. When Flint may charge the payment
         * method. off_session payment methods can pay subscriptions, automatic invoices, and other
         * charges without the buyer, and can be a customer's default. on_session payment methods
         * were saved by the buyer in checkout for faster checkout at this merchant; Flint charges
         * them only in checkouts the buyer completes and refuses them for any charge without the
         * buyer and as a default. Payment methods saved before usage existed are off_session.
         * Value enum: "on_session", "off_session".
         */
        "object": {
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. Card details on a
             * payment method: brand, expiration month and year, last four digits, and the wallet
             * when one was used.
             */
            "card"?: CardDetails;
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsent}. The wording and acceptance
             * time recorded when the buyer agreed to save this card. anyOf[2] (Value): null.
             */
            "consent": ((PaymentMethodConsent) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * Customer this payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in.
             */
            "fingerprint"?: string;
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id.
             */
            "is_default": boolean;
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             */
            "is_removing": boolean;
            /**
             * The reason a card setup failed, when Flint has recorded it. A summary of why a
             * payment attempt failed, with a normalized error code, a message, the failure time,
             * and remediation.
             */
            "last_payment_error"?: PaymentErrorSummary;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             */
            "origin"?: "imported" | (string & {});
            /**
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "payment_method_id": string;
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store".
             */
            "saved_with"?: "flint" | "store" | (string & {});
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked".
             */
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            /** Kind of payment method. Value enum: "card". */
            "type": "card" | (string & {});
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session".
             */
            "usage": "on_session" | "off_session" | (string & {});
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. card (Optional): {@link
         * CardDetailsPreviousAttributes} or null. Brand, expiry and last four digits. Present when
         * `type` is `card`. card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
         * card.anyOf[2] (Value): null. consent (Optional): {@link
         * PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
         * Null when Flint has no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsentPreviousAttributes}. consent.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Present only when `expand` includes
         * `customer`; `null` when expanded and there is no related customer. customer.anyOf[1]
         * (Value): {@link ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value):
         * null. customer_id (Optional): string or null. Customer this payment method belongs to.
         * customer_id.anyOf[1] (Value): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. fingerprint
         * (Optional): string or null. A value that is the same for every saved copy of one card
         * number at this merchant and environment, so you can spot duplicates. It doesn't identify
         * the card anywhere else. A card added through Apple Pay or Google Pay can have a
         * different fingerprint from the same card typed in. fingerprint.anyOf[1] (Value): string.
         * A value that is the same for every saved copy of one card number at this merchant and
         * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A
         * card added through Apple Pay or Google Pay can have a different fingerprint from the
         * same card typed in. fingerprint.anyOf[2] (Value): null. is_default (Optional): boolean
         * or null. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[1] (Value):
         * boolean. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[2] (Value): null.
         * is_removing (Optional): boolean or null. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[2] (Value): null. last_payment_error (Optional): {@link
         * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when
         * Flint has recorded it. last_payment_error.anyOf[1] (Value): {@link
         * PaymentErrorSummaryPreviousAttributes}. last_payment_error.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. origin
         * (Optional): string or null. `imported` for a saved card migrated from another processor
         * account or imported from your own payment provider account. Omitted for other cards.
         * Value enum: "imported". origin.anyOf[1] (Value): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". origin.anyOf[2] (Value): null.
         * payment_method_id (Optional): string or null. Unique identifier for this payment method,
         * prefixed `pm_`. payment_method_id.anyOf[1] (Value): string. Unique identifier for this
         * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * payment_method_id.anyOf[2] (Value): null. saved_with (Optional): string or null. Where
         * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when
         * Flint wallet support is enabled. Accept future values. Value enum: "flint", "store".
         * saved_with.anyOf[1] (Value): string. Where the buyer saved this payment method. Returned
         * on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future
         * values. Value enum: "flint", "store". saved_with.anyOf[2] (Value): null. status
         * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment
         * only when status is active and is_removing is false. Treat any other status as not
         * chargeable, including values added later. Value enum: "pending", "active", "expired",
         * "archived", "failed", "locked". status.anyOf[1] (Value): string. The saved card
         * lifecycle. Offer the card for a new payment only when status is active and is_removing
         * is false. Treat any other status as not chargeable, including values added later. Value
         * enum: "pending", "active", "expired", "archived", "failed", "locked". status.anyOf[2]
         * (Value): null. type (Optional): string or null. Kind of payment method. Value enum:
         * "card". type.anyOf[1] (Value): string. Kind of payment method. Value enum: "card".
         * type.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. usage (Optional): string or
         * null. When Flint may charge the payment method. off_session payment methods can pay
         * subscriptions, automatic invoices, and other charges without the buyer, and can be a
         * customer's default. on_session payment methods were saved by the buyer in checkout for
         * faster checkout at this merchant; Flint charges them only in checkouts the buyer
         * completes and refuses them for any charge without the buyer and as a default. Payment
         * methods saved before usage existed are off_session. Value enum: "on_session",
         * "off_session". usage.anyOf[1] (Value): string. When Flint may charge the payment method.
         * off_session payment methods can pay subscriptions, automatic invoices, and other charges
         * without the buyer, and can be a customer's default. on_session payment methods were
         * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them
         * only in checkouts the buyer completes and refuses them for any charge without the buyer
         * and as a default. Payment methods saved before usage existed are off_session. Value
         * enum: "on_session", "off_session". usage.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. anyOf[1] (Value):
             * {@link CardDetailsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer this payment method belongs to. anyOf[1] (Value): string. Customer this
             * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in. anyOf[1] (Value): string. A value that is the same for
             * every saved copy of one card number at this merchant and environment, so you can
             * spot duplicates. It doesn't identify the card anywhere else. A card added through
             * Apple Pay or Google Pay can have a different fingerprint from the same card typed
             * in. anyOf[2] (Value): null.
             */
            "fingerprint"?: ((string) | (null));
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[1] (Value):
             * boolean. Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[2] (Value): null.
             */
            "is_default"?: ((boolean) | (null));
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[1] (Value): boolean. Removal is in progress. Show this card as Removing and
             * offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[2] (Value): null.
             */
            "is_removing"?: ((boolean) | (null));
            /**
             * The reason a card setup failed, when Flint has recorded it. anyOf[1] (Value): {@link
             * PaymentErrorSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             * anyOf[1] (Value): string. `imported` for a saved card migrated from another
             * processor account or imported from your own payment provider account. Omitted for
             * other cards. Value enum: "imported". anyOf[2] (Value): null.
             */
            "origin"?: (("imported" | (string & {})) | (null));
            /**
             * Unique identifier for this payment method, prefixed `pm_`. anyOf[1] (Value): string.
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store". anyOf[1] (Value): string. Where the buyer saved this payment
             * method. Returned on /v1/me/payment-methods responses when Flint wallet support is
             * enabled. Accept future values. Value enum: "flint", "store". anyOf[2] (Value): null.
             */
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked". anyOf[1] (Value): string. The saved card lifecycle. Offer the
             * card for a new payment only when status is active and is_removing is false. Treat
             * any other status as not chargeable, including values added later. Value enum:
             * "pending", "active", "expired", "archived", "failed", "locked". anyOf[2] (Value):
             * null.
             */
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            /**
             * Kind of payment method. Value enum: "card". anyOf[1] (Value): string. Kind of
             * payment method. Value enum: "card". anyOf[2] (Value): null.
             */
            "type"?: (("card" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session". anyOf[1] (Value): string. When Flint may charge the
             * payment method. off_session payment methods can pay subscriptions, automatic
             * invoices, and other charges without the buyer, and can be a customer's default.
             * on_session payment methods were saved by the buyer in checkout for faster checkout
             * at this merchant; Flint charges them only in checkouts the buyer completes and
             * refuses them for any charge without the buyer and as a default. Payment methods
             * saved before usage existed are off_session. Value enum: "on_session", "off_session".
             * anyOf[2] (Value): null.
             */
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "payment_method.activated". */
    "event_type"?: "payment_method.activated";
});
export type PaymentMethodArchivedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "card"?: CardDetails;
            "consent": ((PaymentMethodConsent) | (null));
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string;
            "fingerprint"?: string;
            "is_default": boolean;
            "is_removing": boolean;
            "last_payment_error"?: PaymentErrorSummary;
            "merchant_id": string;
            "origin"?: "imported" | (string & {});
            "payment_method_id": string;
            "saved_with"?: "flint" | "store" | (string & {});
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            "type": "card" | (string & {});
            "updated_at": string;
            "usage": "on_session" | "off_session" | (string & {});
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "fingerprint"?: ((string) | (null));
            "is_default"?: ((boolean) | (null));
            "is_removing"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "origin"?: (("imported" | (string & {})) | (null));
            "payment_method_id"?: ((string) | (null));
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            "type"?: (("card" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "payment_method.archived";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "card"?: CardDetails;
            "consent": ((PaymentMethodConsent) | (null));
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string;
            "fingerprint"?: string;
            "is_default": boolean;
            "is_removing": boolean;
            "last_payment_error"?: PaymentErrorSummary;
            "merchant_id": string;
            "origin"?: "imported" | (string & {});
            "payment_method_id": string;
            "saved_with"?: "flint" | "store" | (string & {});
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            "type": "card" | (string & {});
            "updated_at": string;
            "usage": "on_session" | "off_session" | (string & {});
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "fingerprint"?: ((string) | (null));
            "is_default"?: ((boolean) | (null));
            "is_removing"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "origin"?: (("imported" | (string & {})) | (null));
            "payment_method_id"?: ((string) | (null));
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            "type"?: (("card" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "payment_method.archived";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "payment_method.archived";
});
/**
 * The `payment_method.archived` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type PaymentMethodArchivedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.card (Optional): {@link CardDetails}. Brand, expiry and last four
     * digits. Present when `type` is `card`. Card details on a payment method: brand, expiration
     * month and year, last four digits, and the wallet when one was used. object.consent
     * (Required): {@link PaymentMethodConsent} or null. Recorded consent for the card save. Null
     * when Flint has no recorded wording for this card. object.consent.anyOf[1] (Value): {@link
     * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
     * save this card. object.consent.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string. Customer this payment method belongs to. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.fingerprint (Optional): string. A value that is the
     * same for every saved copy of one card number at this merchant and environment, so you can
     * spot duplicates. It doesn't identify the card anywhere else. A card added through Apple Pay
     * or Google Pay can have a different fingerprint from the same card typed in.
     * object.is_default (Required): boolean. Whether this is the customer's default payment
     * method, the one Customer.default_payment_method_id names. Change the default with PATCH
     * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
     * Existing subscriptions keep their payment_method_id. object.is_removing (Required): boolean.
     * Removal is in progress. Show this card as Removing and offer retry with DELETE
     * /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * object.last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
     * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
     * normalized error code, a message, the failure time, and remediation. object.merchant_id
     * (Required): string. ID of the merchant this resource belongs to. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.origin (Optional): string. `imported` for a saved
     * card migrated from another processor account or imported from your own payment provider
     * account. Omitted for other cards. Value enum: "imported". object.payment_method_id
     * (Required): string. Unique identifier for this payment method, prefixed `pm_`. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". object.saved_with (Optional): string. Where the buyer saved
     * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support
     * is enabled. Accept future values. Value enum: "flint", "store". object.status (Required):
     * string. The saved card lifecycle. Offer the card for a new payment only when status is
     * active and is_removing is false. Treat any other status as not chargeable, including values
     * added later. Value enum: "pending", "active", "expired", "archived", "failed", "locked".
     * object.type (Required): string. Kind of payment method. Value enum: "card".
     * object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.usage (Required): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.card (Optional): {@link CardDetailsPreviousAttributes} or null.
     * Brand, expiry and last four digits. Present when `type` is `card`.
     * previous_attributes.card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
     * previous_attributes.card.anyOf[2] (Value): null. previous_attributes.consent (Optional):
     * {@link PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
     * Null when Flint has no recorded wording for this card. previous_attributes.consent.anyOf[1]
     * (Value): {@link PaymentMethodConsentPreviousAttributes}.
     * previous_attributes.consent.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer this payment
     * method belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. Customer this
     * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null. previous_attributes.fingerprint
     * (Optional): string or null. A value that is the same for every saved copy of one card number
     * at this merchant and environment, so you can spot duplicates. It doesn't identify the card
     * anywhere else. A card added through Apple Pay or Google Pay can have a different fingerprint
     * from the same card typed in. previous_attributes.fingerprint.anyOf[1] (Value): string. A
     * value that is the same for every saved copy of one card number at this merchant and
     * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card
     * added through Apple Pay or Google Pay can have a different fingerprint from the same card
     * typed in. previous_attributes.fingerprint.anyOf[2] (Value): null.
     * previous_attributes.is_default (Optional): boolean or null. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[1] (Value): boolean. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[2] (Value): null. previous_attributes.is_removing
     * (Optional): boolean or null. Removal is in progress. Show this card as Removing and offer
     * retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this
     * card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or
     * DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
     * payment, subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when Flint
     * has recorded it. previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.origin
     * (Optional): string or null. `imported` for a saved card migrated from another processor
     * account or imported from your own payment provider account. Omitted for other cards. Value
     * enum: "imported". previous_attributes.origin.anyOf[1] (Value): string. `imported` for a
     * saved card migrated from another processor account or imported from your own payment
     * provider account. Omitted for other cards. Value enum: "imported".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.payment_method_id
     * (Optional): string or null. Unique identifier for this payment method, prefixed `pm_`.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Unique identifier for this
     * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * previous_attributes.payment_method_id.anyOf[2] (Value): null. previous_attributes.saved_with
     * (Optional): string or null. Where the buyer saved this payment method. Returned on
     * /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values.
     * Value enum: "flint", "store". previous_attributes.saved_with.anyOf[1] (Value): string. Where
     * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint
     * wallet support is enabled. Accept future values. Value enum: "flint", "store".
     * previous_attributes.saved_with.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment only
     * when status is active and is_removing is false. Treat any other status as not chargeable,
     * including values added later. Value enum: "pending", "active", "expired", "archived",
     * "failed", "locked". previous_attributes.status.anyOf[1] (Value): string. The saved card
     * lifecycle. Offer the card for a new payment only when status is active and is_removing is
     * false. Treat any other status as not chargeable, including values added later. Value enum:
     * "pending", "active", "expired", "archived", "failed", "locked".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.type (Optional):
     * string or null. Kind of payment method. Value enum: "card".
     * previous_attributes.type.anyOf[1] (Value): string. Kind of payment method. Value enum:
     * "card". previous_attributes.type.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.usage (Optional):
     * string or null. When Flint may charge the payment method. off_session payment methods can
     * pay subscriptions, automatic invoices, and other charges without the buyer, and can be a
     * customer's default. on_session payment methods were saved by the buyer in checkout for
     * faster checkout at this merchant; Flint charges them only in checkouts the buyer completes
     * and refuses them for any charge without the buyer and as a default. Payment methods saved
     * before usage existed are off_session. Value enum: "on_session", "off_session".
     * previous_attributes.usage.anyOf[1] (Value): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes.usage.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. card
         * (Optional): {@link CardDetails}. Brand, expiry and last four digits. Present when `type`
         * is `card`. Card details on a payment method: brand, expiration month and year, last four
         * digits, and the wallet when one was used. consent (Required): {@link
         * PaymentMethodConsent} or null. Recorded consent for the card save. Null when Flint has
         * no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
         * save this card. consent.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer (Optional):
         * {@link ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". fingerprint (Optional): string. A value that is the
         * same for every saved copy of one card number at this merchant and environment, so you
         * can spot duplicates. It doesn't identify the card anywhere else. A card added through
         * Apple Pay or Google Pay can have a different fingerprint from the same card typed in.
         * is_default (Required): boolean. Whether this is the customer's default payment method,
         * the one Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_removing (Required): boolean.
         * Removal is in progress. Show this card as Removing and offer retry with DELETE
         * /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
         * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
         * normalized error code, a message, the failure time, and remediation. merchant_id
         * (Required): string. ID of the merchant this resource belongs to. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". origin (Optional): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". payment_method_id (Required):
         * string. Unique identifier for this payment method, prefixed `pm_`. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". saved_with (Optional): string. Where the buyer saved
         * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet
         * support is enabled. Accept future values. Value enum: "flint", "store". status
         * (Required): string. The saved card lifecycle. Offer the card for a new payment only when
         * status is active and is_removing is false. Treat any other status as not chargeable,
         * including values added later. Value enum: "pending", "active", "expired", "archived",
         * "failed", "locked". type (Required): string. Kind of payment method. Value enum: "card".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". usage (Required): string. When Flint may charge the payment
         * method. off_session payment methods can pay subscriptions, automatic invoices, and other
         * charges without the buyer, and can be a customer's default. on_session payment methods
         * were saved by the buyer in checkout for faster checkout at this merchant; Flint charges
         * them only in checkouts the buyer completes and refuses them for any charge without the
         * buyer and as a default. Payment methods saved before usage existed are off_session.
         * Value enum: "on_session", "off_session".
         */
        "object": {
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. Card details on a
             * payment method: brand, expiration month and year, last four digits, and the wallet
             * when one was used.
             */
            "card"?: CardDetails;
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsent}. The wording and acceptance
             * time recorded when the buyer agreed to save this card. anyOf[2] (Value): null.
             */
            "consent": ((PaymentMethodConsent) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * Customer this payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in.
             */
            "fingerprint"?: string;
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id.
             */
            "is_default": boolean;
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             */
            "is_removing": boolean;
            /**
             * The reason a card setup failed, when Flint has recorded it. A summary of why a
             * payment attempt failed, with a normalized error code, a message, the failure time,
             * and remediation.
             */
            "last_payment_error"?: PaymentErrorSummary;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             */
            "origin"?: "imported" | (string & {});
            /**
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "payment_method_id": string;
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store".
             */
            "saved_with"?: "flint" | "store" | (string & {});
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked".
             */
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            /** Kind of payment method. Value enum: "card". */
            "type": "card" | (string & {});
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session".
             */
            "usage": "on_session" | "off_session" | (string & {});
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. card (Optional): {@link
         * CardDetailsPreviousAttributes} or null. Brand, expiry and last four digits. Present when
         * `type` is `card`. card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
         * card.anyOf[2] (Value): null. consent (Optional): {@link
         * PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
         * Null when Flint has no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsentPreviousAttributes}. consent.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Present only when `expand` includes
         * `customer`; `null` when expanded and there is no related customer. customer.anyOf[1]
         * (Value): {@link ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value):
         * null. customer_id (Optional): string or null. Customer this payment method belongs to.
         * customer_id.anyOf[1] (Value): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. fingerprint
         * (Optional): string or null. A value that is the same for every saved copy of one card
         * number at this merchant and environment, so you can spot duplicates. It doesn't identify
         * the card anywhere else. A card added through Apple Pay or Google Pay can have a
         * different fingerprint from the same card typed in. fingerprint.anyOf[1] (Value): string.
         * A value that is the same for every saved copy of one card number at this merchant and
         * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A
         * card added through Apple Pay or Google Pay can have a different fingerprint from the
         * same card typed in. fingerprint.anyOf[2] (Value): null. is_default (Optional): boolean
         * or null. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[1] (Value):
         * boolean. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[2] (Value): null.
         * is_removing (Optional): boolean or null. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[2] (Value): null. last_payment_error (Optional): {@link
         * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when
         * Flint has recorded it. last_payment_error.anyOf[1] (Value): {@link
         * PaymentErrorSummaryPreviousAttributes}. last_payment_error.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. origin
         * (Optional): string or null. `imported` for a saved card migrated from another processor
         * account or imported from your own payment provider account. Omitted for other cards.
         * Value enum: "imported". origin.anyOf[1] (Value): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". origin.anyOf[2] (Value): null.
         * payment_method_id (Optional): string or null. Unique identifier for this payment method,
         * prefixed `pm_`. payment_method_id.anyOf[1] (Value): string. Unique identifier for this
         * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * payment_method_id.anyOf[2] (Value): null. saved_with (Optional): string or null. Where
         * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when
         * Flint wallet support is enabled. Accept future values. Value enum: "flint", "store".
         * saved_with.anyOf[1] (Value): string. Where the buyer saved this payment method. Returned
         * on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future
         * values. Value enum: "flint", "store". saved_with.anyOf[2] (Value): null. status
         * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment
         * only when status is active and is_removing is false. Treat any other status as not
         * chargeable, including values added later. Value enum: "pending", "active", "expired",
         * "archived", "failed", "locked". status.anyOf[1] (Value): string. The saved card
         * lifecycle. Offer the card for a new payment only when status is active and is_removing
         * is false. Treat any other status as not chargeable, including values added later. Value
         * enum: "pending", "active", "expired", "archived", "failed", "locked". status.anyOf[2]
         * (Value): null. type (Optional): string or null. Kind of payment method. Value enum:
         * "card". type.anyOf[1] (Value): string. Kind of payment method. Value enum: "card".
         * type.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. usage (Optional): string or
         * null. When Flint may charge the payment method. off_session payment methods can pay
         * subscriptions, automatic invoices, and other charges without the buyer, and can be a
         * customer's default. on_session payment methods were saved by the buyer in checkout for
         * faster checkout at this merchant; Flint charges them only in checkouts the buyer
         * completes and refuses them for any charge without the buyer and as a default. Payment
         * methods saved before usage existed are off_session. Value enum: "on_session",
         * "off_session". usage.anyOf[1] (Value): string. When Flint may charge the payment method.
         * off_session payment methods can pay subscriptions, automatic invoices, and other charges
         * without the buyer, and can be a customer's default. on_session payment methods were
         * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them
         * only in checkouts the buyer completes and refuses them for any charge without the buyer
         * and as a default. Payment methods saved before usage existed are off_session. Value
         * enum: "on_session", "off_session". usage.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. anyOf[1] (Value):
             * {@link CardDetailsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer this payment method belongs to. anyOf[1] (Value): string. Customer this
             * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in. anyOf[1] (Value): string. A value that is the same for
             * every saved copy of one card number at this merchant and environment, so you can
             * spot duplicates. It doesn't identify the card anywhere else. A card added through
             * Apple Pay or Google Pay can have a different fingerprint from the same card typed
             * in. anyOf[2] (Value): null.
             */
            "fingerprint"?: ((string) | (null));
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[1] (Value):
             * boolean. Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[2] (Value): null.
             */
            "is_default"?: ((boolean) | (null));
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[1] (Value): boolean. Removal is in progress. Show this card as Removing and
             * offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[2] (Value): null.
             */
            "is_removing"?: ((boolean) | (null));
            /**
             * The reason a card setup failed, when Flint has recorded it. anyOf[1] (Value): {@link
             * PaymentErrorSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             * anyOf[1] (Value): string. `imported` for a saved card migrated from another
             * processor account or imported from your own payment provider account. Omitted for
             * other cards. Value enum: "imported". anyOf[2] (Value): null.
             */
            "origin"?: (("imported" | (string & {})) | (null));
            /**
             * Unique identifier for this payment method, prefixed `pm_`. anyOf[1] (Value): string.
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store". anyOf[1] (Value): string. Where the buyer saved this payment
             * method. Returned on /v1/me/payment-methods responses when Flint wallet support is
             * enabled. Accept future values. Value enum: "flint", "store". anyOf[2] (Value): null.
             */
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked". anyOf[1] (Value): string. The saved card lifecycle. Offer the
             * card for a new payment only when status is active and is_removing is false. Treat
             * any other status as not chargeable, including values added later. Value enum:
             * "pending", "active", "expired", "archived", "failed", "locked". anyOf[2] (Value):
             * null.
             */
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            /**
             * Kind of payment method. Value enum: "card". anyOf[1] (Value): string. Kind of
             * payment method. Value enum: "card". anyOf[2] (Value): null.
             */
            "type"?: (("card" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session". anyOf[1] (Value): string. When Flint may charge the
             * payment method. off_session payment methods can pay subscriptions, automatic
             * invoices, and other charges without the buyer, and can be a customer's default.
             * on_session payment methods were saved by the buyer in checkout for faster checkout
             * at this merchant; Flint charges them only in checkouts the buyer completes and
             * refuses them for any charge without the buyer and as a default. Payment methods
             * saved before usage existed are off_session. Value enum: "on_session", "off_session".
             * anyOf[2] (Value): null.
             */
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "payment_method.archived". */
    "event_type"?: "payment_method.archived";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `payment_method.archived` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type PaymentMethodArchivedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.card (Optional): {@link CardDetails}. Brand, expiry and last four
     * digits. Present when `type` is `card`. Card details on a payment method: brand, expiration
     * month and year, last four digits, and the wallet when one was used. object.consent
     * (Required): {@link PaymentMethodConsent} or null. Recorded consent for the card save. Null
     * when Flint has no recorded wording for this card. object.consent.anyOf[1] (Value): {@link
     * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
     * save this card. object.consent.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string. Customer this payment method belongs to. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.fingerprint (Optional): string. A value that is the
     * same for every saved copy of one card number at this merchant and environment, so you can
     * spot duplicates. It doesn't identify the card anywhere else. A card added through Apple Pay
     * or Google Pay can have a different fingerprint from the same card typed in.
     * object.is_default (Required): boolean. Whether this is the customer's default payment
     * method, the one Customer.default_payment_method_id names. Change the default with PATCH
     * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
     * Existing subscriptions keep their payment_method_id. object.is_removing (Required): boolean.
     * Removal is in progress. Show this card as Removing and offer retry with DELETE
     * /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * object.last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
     * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
     * normalized error code, a message, the failure time, and remediation. object.merchant_id
     * (Required): string. ID of the merchant this resource belongs to. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.origin (Optional): string. `imported` for a saved
     * card migrated from another processor account or imported from your own payment provider
     * account. Omitted for other cards. Value enum: "imported". object.payment_method_id
     * (Required): string. Unique identifier for this payment method, prefixed `pm_`. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". object.saved_with (Optional): string. Where the buyer saved
     * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support
     * is enabled. Accept future values. Value enum: "flint", "store". object.status (Required):
     * string. The saved card lifecycle. Offer the card for a new payment only when status is
     * active and is_removing is false. Treat any other status as not chargeable, including values
     * added later. Value enum: "pending", "active", "expired", "archived", "failed", "locked".
     * object.type (Required): string. Kind of payment method. Value enum: "card".
     * object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.usage (Required): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.card (Optional): {@link CardDetailsPreviousAttributes} or null.
     * Brand, expiry and last four digits. Present when `type` is `card`.
     * previous_attributes.card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
     * previous_attributes.card.anyOf[2] (Value): null. previous_attributes.consent (Optional):
     * {@link PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
     * Null when Flint has no recorded wording for this card. previous_attributes.consent.anyOf[1]
     * (Value): {@link PaymentMethodConsentPreviousAttributes}.
     * previous_attributes.consent.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer this payment
     * method belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. Customer this
     * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null. previous_attributes.fingerprint
     * (Optional): string or null. A value that is the same for every saved copy of one card number
     * at this merchant and environment, so you can spot duplicates. It doesn't identify the card
     * anywhere else. A card added through Apple Pay or Google Pay can have a different fingerprint
     * from the same card typed in. previous_attributes.fingerprint.anyOf[1] (Value): string. A
     * value that is the same for every saved copy of one card number at this merchant and
     * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card
     * added through Apple Pay or Google Pay can have a different fingerprint from the same card
     * typed in. previous_attributes.fingerprint.anyOf[2] (Value): null.
     * previous_attributes.is_default (Optional): boolean or null. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[1] (Value): boolean. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[2] (Value): null. previous_attributes.is_removing
     * (Optional): boolean or null. Removal is in progress. Show this card as Removing and offer
     * retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this
     * card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or
     * DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
     * payment, subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when Flint
     * has recorded it. previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.origin
     * (Optional): string or null. `imported` for a saved card migrated from another processor
     * account or imported from your own payment provider account. Omitted for other cards. Value
     * enum: "imported". previous_attributes.origin.anyOf[1] (Value): string. `imported` for a
     * saved card migrated from another processor account or imported from your own payment
     * provider account. Omitted for other cards. Value enum: "imported".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.payment_method_id
     * (Optional): string or null. Unique identifier for this payment method, prefixed `pm_`.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Unique identifier for this
     * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * previous_attributes.payment_method_id.anyOf[2] (Value): null. previous_attributes.saved_with
     * (Optional): string or null. Where the buyer saved this payment method. Returned on
     * /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values.
     * Value enum: "flint", "store". previous_attributes.saved_with.anyOf[1] (Value): string. Where
     * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint
     * wallet support is enabled. Accept future values. Value enum: "flint", "store".
     * previous_attributes.saved_with.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment only
     * when status is active and is_removing is false. Treat any other status as not chargeable,
     * including values added later. Value enum: "pending", "active", "expired", "archived",
     * "failed", "locked". previous_attributes.status.anyOf[1] (Value): string. The saved card
     * lifecycle. Offer the card for a new payment only when status is active and is_removing is
     * false. Treat any other status as not chargeable, including values added later. Value enum:
     * "pending", "active", "expired", "archived", "failed", "locked".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.type (Optional):
     * string or null. Kind of payment method. Value enum: "card".
     * previous_attributes.type.anyOf[1] (Value): string. Kind of payment method. Value enum:
     * "card". previous_attributes.type.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.usage (Optional):
     * string or null. When Flint may charge the payment method. off_session payment methods can
     * pay subscriptions, automatic invoices, and other charges without the buyer, and can be a
     * customer's default. on_session payment methods were saved by the buyer in checkout for
     * faster checkout at this merchant; Flint charges them only in checkouts the buyer completes
     * and refuses them for any charge without the buyer and as a default. Payment methods saved
     * before usage existed are off_session. Value enum: "on_session", "off_session".
     * previous_attributes.usage.anyOf[1] (Value): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes.usage.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. card
         * (Optional): {@link CardDetails}. Brand, expiry and last four digits. Present when `type`
         * is `card`. Card details on a payment method: brand, expiration month and year, last four
         * digits, and the wallet when one was used. consent (Required): {@link
         * PaymentMethodConsent} or null. Recorded consent for the card save. Null when Flint has
         * no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
         * save this card. consent.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer (Optional):
         * {@link ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". fingerprint (Optional): string. A value that is the
         * same for every saved copy of one card number at this merchant and environment, so you
         * can spot duplicates. It doesn't identify the card anywhere else. A card added through
         * Apple Pay or Google Pay can have a different fingerprint from the same card typed in.
         * is_default (Required): boolean. Whether this is the customer's default payment method,
         * the one Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_removing (Required): boolean.
         * Removal is in progress. Show this card as Removing and offer retry with DELETE
         * /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
         * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
         * normalized error code, a message, the failure time, and remediation. merchant_id
         * (Required): string. ID of the merchant this resource belongs to. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". origin (Optional): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". payment_method_id (Required):
         * string. Unique identifier for this payment method, prefixed `pm_`. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". saved_with (Optional): string. Where the buyer saved
         * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet
         * support is enabled. Accept future values. Value enum: "flint", "store". status
         * (Required): string. The saved card lifecycle. Offer the card for a new payment only when
         * status is active and is_removing is false. Treat any other status as not chargeable,
         * including values added later. Value enum: "pending", "active", "expired", "archived",
         * "failed", "locked". type (Required): string. Kind of payment method. Value enum: "card".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". usage (Required): string. When Flint may charge the payment
         * method. off_session payment methods can pay subscriptions, automatic invoices, and other
         * charges without the buyer, and can be a customer's default. on_session payment methods
         * were saved by the buyer in checkout for faster checkout at this merchant; Flint charges
         * them only in checkouts the buyer completes and refuses them for any charge without the
         * buyer and as a default. Payment methods saved before usage existed are off_session.
         * Value enum: "on_session", "off_session".
         */
        "object": {
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. Card details on a
             * payment method: brand, expiration month and year, last four digits, and the wallet
             * when one was used.
             */
            "card"?: CardDetails;
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsent}. The wording and acceptance
             * time recorded when the buyer agreed to save this card. anyOf[2] (Value): null.
             */
            "consent": ((PaymentMethodConsent) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * Customer this payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in.
             */
            "fingerprint"?: string;
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id.
             */
            "is_default": boolean;
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             */
            "is_removing": boolean;
            /**
             * The reason a card setup failed, when Flint has recorded it. A summary of why a
             * payment attempt failed, with a normalized error code, a message, the failure time,
             * and remediation.
             */
            "last_payment_error"?: PaymentErrorSummary;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             */
            "origin"?: "imported" | (string & {});
            /**
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "payment_method_id": string;
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store".
             */
            "saved_with"?: "flint" | "store" | (string & {});
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked".
             */
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            /** Kind of payment method. Value enum: "card". */
            "type": "card" | (string & {});
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session".
             */
            "usage": "on_session" | "off_session" | (string & {});
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. card (Optional): {@link
         * CardDetailsPreviousAttributes} or null. Brand, expiry and last four digits. Present when
         * `type` is `card`. card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
         * card.anyOf[2] (Value): null. consent (Optional): {@link
         * PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
         * Null when Flint has no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsentPreviousAttributes}. consent.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Present only when `expand` includes
         * `customer`; `null` when expanded and there is no related customer. customer.anyOf[1]
         * (Value): {@link ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value):
         * null. customer_id (Optional): string or null. Customer this payment method belongs to.
         * customer_id.anyOf[1] (Value): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. fingerprint
         * (Optional): string or null. A value that is the same for every saved copy of one card
         * number at this merchant and environment, so you can spot duplicates. It doesn't identify
         * the card anywhere else. A card added through Apple Pay or Google Pay can have a
         * different fingerprint from the same card typed in. fingerprint.anyOf[1] (Value): string.
         * A value that is the same for every saved copy of one card number at this merchant and
         * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A
         * card added through Apple Pay or Google Pay can have a different fingerprint from the
         * same card typed in. fingerprint.anyOf[2] (Value): null. is_default (Optional): boolean
         * or null. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[1] (Value):
         * boolean. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[2] (Value): null.
         * is_removing (Optional): boolean or null. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[2] (Value): null. last_payment_error (Optional): {@link
         * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when
         * Flint has recorded it. last_payment_error.anyOf[1] (Value): {@link
         * PaymentErrorSummaryPreviousAttributes}. last_payment_error.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. origin
         * (Optional): string or null. `imported` for a saved card migrated from another processor
         * account or imported from your own payment provider account. Omitted for other cards.
         * Value enum: "imported". origin.anyOf[1] (Value): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". origin.anyOf[2] (Value): null.
         * payment_method_id (Optional): string or null. Unique identifier for this payment method,
         * prefixed `pm_`. payment_method_id.anyOf[1] (Value): string. Unique identifier for this
         * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * payment_method_id.anyOf[2] (Value): null. saved_with (Optional): string or null. Where
         * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when
         * Flint wallet support is enabled. Accept future values. Value enum: "flint", "store".
         * saved_with.anyOf[1] (Value): string. Where the buyer saved this payment method. Returned
         * on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future
         * values. Value enum: "flint", "store". saved_with.anyOf[2] (Value): null. status
         * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment
         * only when status is active and is_removing is false. Treat any other status as not
         * chargeable, including values added later. Value enum: "pending", "active", "expired",
         * "archived", "failed", "locked". status.anyOf[1] (Value): string. The saved card
         * lifecycle. Offer the card for a new payment only when status is active and is_removing
         * is false. Treat any other status as not chargeable, including values added later. Value
         * enum: "pending", "active", "expired", "archived", "failed", "locked". status.anyOf[2]
         * (Value): null. type (Optional): string or null. Kind of payment method. Value enum:
         * "card". type.anyOf[1] (Value): string. Kind of payment method. Value enum: "card".
         * type.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. usage (Optional): string or
         * null. When Flint may charge the payment method. off_session payment methods can pay
         * subscriptions, automatic invoices, and other charges without the buyer, and can be a
         * customer's default. on_session payment methods were saved by the buyer in checkout for
         * faster checkout at this merchant; Flint charges them only in checkouts the buyer
         * completes and refuses them for any charge without the buyer and as a default. Payment
         * methods saved before usage existed are off_session. Value enum: "on_session",
         * "off_session". usage.anyOf[1] (Value): string. When Flint may charge the payment method.
         * off_session payment methods can pay subscriptions, automatic invoices, and other charges
         * without the buyer, and can be a customer's default. on_session payment methods were
         * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them
         * only in checkouts the buyer completes and refuses them for any charge without the buyer
         * and as a default. Payment methods saved before usage existed are off_session. Value
         * enum: "on_session", "off_session". usage.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. anyOf[1] (Value):
             * {@link CardDetailsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer this payment method belongs to. anyOf[1] (Value): string. Customer this
             * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in. anyOf[1] (Value): string. A value that is the same for
             * every saved copy of one card number at this merchant and environment, so you can
             * spot duplicates. It doesn't identify the card anywhere else. A card added through
             * Apple Pay or Google Pay can have a different fingerprint from the same card typed
             * in. anyOf[2] (Value): null.
             */
            "fingerprint"?: ((string) | (null));
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[1] (Value):
             * boolean. Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[2] (Value): null.
             */
            "is_default"?: ((boolean) | (null));
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[1] (Value): boolean. Removal is in progress. Show this card as Removing and
             * offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[2] (Value): null.
             */
            "is_removing"?: ((boolean) | (null));
            /**
             * The reason a card setup failed, when Flint has recorded it. anyOf[1] (Value): {@link
             * PaymentErrorSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             * anyOf[1] (Value): string. `imported` for a saved card migrated from another
             * processor account or imported from your own payment provider account. Omitted for
             * other cards. Value enum: "imported". anyOf[2] (Value): null.
             */
            "origin"?: (("imported" | (string & {})) | (null));
            /**
             * Unique identifier for this payment method, prefixed `pm_`. anyOf[1] (Value): string.
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store". anyOf[1] (Value): string. Where the buyer saved this payment
             * method. Returned on /v1/me/payment-methods responses when Flint wallet support is
             * enabled. Accept future values. Value enum: "flint", "store". anyOf[2] (Value): null.
             */
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked". anyOf[1] (Value): string. The saved card lifecycle. Offer the
             * card for a new payment only when status is active and is_removing is false. Treat
             * any other status as not chargeable, including values added later. Value enum:
             * "pending", "active", "expired", "archived", "failed", "locked". anyOf[2] (Value):
             * null.
             */
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            /**
             * Kind of payment method. Value enum: "card". anyOf[1] (Value): string. Kind of
             * payment method. Value enum: "card". anyOf[2] (Value): null.
             */
            "type"?: (("card" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session". anyOf[1] (Value): string. When Flint may charge the
             * payment method. off_session payment methods can pay subscriptions, automatic
             * invoices, and other charges without the buyer, and can be a customer's default.
             * on_session payment methods were saved by the buyer in checkout for faster checkout
             * at this merchant; Flint charges them only in checkouts the buyer completes and
             * refuses them for any charge without the buyer and as a default. Payment methods
             * saved before usage existed are off_session. Value enum: "on_session", "off_session".
             * anyOf[2] (Value): null.
             */
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "payment_method.archived". */
    "event_type"?: "payment_method.archived";
});
/** The wording and acceptance time recorded when the buyer agreed to save this card. */
export type PaymentMethodConsent = {
    /**
     * When the buyer accepted the wording, recorded when the payment attempt began or the buyer
     * submitted the card setup. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "accepted_at": string;
    /** The wording the buyer agreed to when saving the card. */
    "text": string;
};
export type PaymentMethodConsentPreviousAttributes = {
    /**
     * When the buyer accepted the wording, recorded when the payment attempt began or the buyer
     * submitted the card setup. anyOf[1] (Value): string. When the buyer accepted the wording,
     * recorded when the payment attempt began or the buyer submitted the card setup. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "accepted_at"?: ((string) | (null));
    /**
     * The wording the buyer agreed to when saving the card. anyOf[1] (Value): string. The wording
     * the buyer agreed to when saving the card. anyOf[2] (Value): null.
     */
    "text"?: ((string) | (null));
};
/** A domain registered for browser payment methods. */
export type PaymentMethodDomain = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * The registered hostname, trimmed and lowercased. ASCII only, at least two labels, each up to
     * 63 characters, 253 characters in total; no scheme, path, port, IP address, or wildcard.
     */
    "domain_name": string;
    /**
     * Flint payment method domain ID, starting with pmdom_. Example:
     * "pmdom_01KEZF7C001WQCSRGH9GWR6628".
     */
    "payment_method_domain_id": string;
    /**
     * Availability and validation status of each payment option on this domain. [] (Value): {@link
     * PaymentMethodDomainPaymentOptionStatus}. Whether a wallet payment option, Apple Pay or
     * Google Pay, is active, inactive, or unavailable for a payment method domain.
     */
    "payment_option_statuses": Array<PaymentMethodDomainPaymentOptionStatus>;
    /**
     * Whether wallet buttons are on for the hostname. Change it with `PATCH`. Value enum:
     * "active", "inactive".
     */
    "status": "active" | "inactive" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Whether the hostname passed the checks wallets need, summarizing `payment_option_statuses`.
     * Value enum: "active", "action_required", "unavailable".
     */
    "validation_status": "active" | "action_required" | "unavailable" | (string & {});
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version": number;
};
/** A page of `PaymentMethodDomain` objects. */
export type PaymentMethodDomainListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * PaymentMethodDomain}. A domain registered for browser payment methods.
     */
    "data": Array<PaymentMethodDomain>;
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
 * Whether a wallet payment option, Apple Pay or Google Pay, is active, inactive, or unavailable
 * for a payment method domain.
 */
export type PaymentMethodDomainPaymentOptionStatus = {
    /** The wallet this status is for. Value enum: "apple_pay", "google_pay". */
    "payment_option": "apple_pay" | "google_pay" | (string & {});
    /**
     * Whether this wallet's button can show on the hostname. Value enum: "active", "inactive",
     * "unavailable".
     */
    "status": "active" | "inactive" | "unavailable" | (string & {});
};
/** A response containing `PaymentMethodDomain` data. */
export type PaymentMethodDomainResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A domain registered for
     * browser payment methods.
     */
    "data": PaymentMethodDomain;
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
export type PaymentMethodDomainsCreateParams = (InputValue<CreatePaymentMethodDomainRequestInput>);
export type PaymentMethodDomainsGetParams = {};
export type PaymentMethodDomainsListParams = {
    /**
     * Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown
     * entries are rejected. Values within this filter are ORed; separate filters are ANDed. []
     * enum: "active", "inactive". Value enum: "active", "inactive". anyOf[1] (Value): Array of
     * string. minItems: 1. [] enum: "active", "inactive". anyOf[1][] (Value): string. Value enum:
     * "active", "inactive". anyOf[2] (Value): string. Value enum: "active", "inactive".
     */
    "status"?: InputValue<("active" | "inactive") | readonly ("active" | "inactive")[]>;
    /**
     * Exact hostname filter after trimming whitespace and converting to lowercase. Accepts an
     * ASCII fully-qualified hostname without a URL, port, wildcard, or IP address. Matches the
     * entire stored domain name. minLength: 1. maxLength: 253. pattern: ^[\t\n\v\f\r
     * ]*(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?[\t\n\v\f\r
     * ]*$.
     */
    "domain_name"?: InputValue<(string)>;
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
};
export type PaymentMethodDomainsUpdateParams = (InputValue<UpdatePaymentMethodDomainRequestInput>);
export type PaymentMethodFailedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "card"?: CardDetails;
            "consent": ((PaymentMethodConsent) | (null));
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string;
            "fingerprint"?: string;
            "is_default": boolean;
            "is_removing": boolean;
            "last_payment_error"?: PaymentErrorSummary;
            "merchant_id": string;
            "origin"?: "imported" | (string & {});
            "payment_method_id": string;
            "saved_with"?: "flint" | "store" | (string & {});
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            "type": "card" | (string & {});
            "updated_at": string;
            "usage": "on_session" | "off_session" | (string & {});
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "fingerprint"?: ((string) | (null));
            "is_default"?: ((boolean) | (null));
            "is_removing"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "origin"?: (("imported" | (string & {})) | (null));
            "payment_method_id"?: ((string) | (null));
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            "type"?: (("card" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "payment_method.failed";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "card"?: CardDetails;
            "consent": ((PaymentMethodConsent) | (null));
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string;
            "fingerprint"?: string;
            "is_default": boolean;
            "is_removing": boolean;
            "last_payment_error"?: PaymentErrorSummary;
            "merchant_id": string;
            "origin"?: "imported" | (string & {});
            "payment_method_id": string;
            "saved_with"?: "flint" | "store" | (string & {});
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            "type": "card" | (string & {});
            "updated_at": string;
            "usage": "on_session" | "off_session" | (string & {});
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "fingerprint"?: ((string) | (null));
            "is_default"?: ((boolean) | (null));
            "is_removing"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "origin"?: (("imported" | (string & {})) | (null));
            "payment_method_id"?: ((string) | (null));
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            "type"?: (("card" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "payment_method.failed";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "payment_method.failed";
});
/**
 * The `payment_method.failed` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type PaymentMethodFailedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.card (Optional): {@link CardDetails}. Brand, expiry and last four
     * digits. Present when `type` is `card`. Card details on a payment method: brand, expiration
     * month and year, last four digits, and the wallet when one was used. object.consent
     * (Required): {@link PaymentMethodConsent} or null. Recorded consent for the card save. Null
     * when Flint has no recorded wording for this card. object.consent.anyOf[1] (Value): {@link
     * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
     * save this card. object.consent.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string. Customer this payment method belongs to. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.fingerprint (Optional): string. A value that is the
     * same for every saved copy of one card number at this merchant and environment, so you can
     * spot duplicates. It doesn't identify the card anywhere else. A card added through Apple Pay
     * or Google Pay can have a different fingerprint from the same card typed in.
     * object.is_default (Required): boolean. Whether this is the customer's default payment
     * method, the one Customer.default_payment_method_id names. Change the default with PATCH
     * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
     * Existing subscriptions keep their payment_method_id. object.is_removing (Required): boolean.
     * Removal is in progress. Show this card as Removing and offer retry with DELETE
     * /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * object.last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
     * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
     * normalized error code, a message, the failure time, and remediation. object.merchant_id
     * (Required): string. ID of the merchant this resource belongs to. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.origin (Optional): string. `imported` for a saved
     * card migrated from another processor account or imported from your own payment provider
     * account. Omitted for other cards. Value enum: "imported". object.payment_method_id
     * (Required): string. Unique identifier for this payment method, prefixed `pm_`. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". object.saved_with (Optional): string. Where the buyer saved
     * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support
     * is enabled. Accept future values. Value enum: "flint", "store". object.status (Required):
     * string. The saved card lifecycle. Offer the card for a new payment only when status is
     * active and is_removing is false. Treat any other status as not chargeable, including values
     * added later. Value enum: "pending", "active", "expired", "archived", "failed", "locked".
     * object.type (Required): string. Kind of payment method. Value enum: "card".
     * object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.usage (Required): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.card (Optional): {@link CardDetailsPreviousAttributes} or null.
     * Brand, expiry and last four digits. Present when `type` is `card`.
     * previous_attributes.card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
     * previous_attributes.card.anyOf[2] (Value): null. previous_attributes.consent (Optional):
     * {@link PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
     * Null when Flint has no recorded wording for this card. previous_attributes.consent.anyOf[1]
     * (Value): {@link PaymentMethodConsentPreviousAttributes}.
     * previous_attributes.consent.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer this payment
     * method belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. Customer this
     * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null. previous_attributes.fingerprint
     * (Optional): string or null. A value that is the same for every saved copy of one card number
     * at this merchant and environment, so you can spot duplicates. It doesn't identify the card
     * anywhere else. A card added through Apple Pay or Google Pay can have a different fingerprint
     * from the same card typed in. previous_attributes.fingerprint.anyOf[1] (Value): string. A
     * value that is the same for every saved copy of one card number at this merchant and
     * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card
     * added through Apple Pay or Google Pay can have a different fingerprint from the same card
     * typed in. previous_attributes.fingerprint.anyOf[2] (Value): null.
     * previous_attributes.is_default (Optional): boolean or null. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[1] (Value): boolean. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[2] (Value): null. previous_attributes.is_removing
     * (Optional): boolean or null. Removal is in progress. Show this card as Removing and offer
     * retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this
     * card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or
     * DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
     * payment, subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when Flint
     * has recorded it. previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.origin
     * (Optional): string or null. `imported` for a saved card migrated from another processor
     * account or imported from your own payment provider account. Omitted for other cards. Value
     * enum: "imported". previous_attributes.origin.anyOf[1] (Value): string. `imported` for a
     * saved card migrated from another processor account or imported from your own payment
     * provider account. Omitted for other cards. Value enum: "imported".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.payment_method_id
     * (Optional): string or null. Unique identifier for this payment method, prefixed `pm_`.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Unique identifier for this
     * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * previous_attributes.payment_method_id.anyOf[2] (Value): null. previous_attributes.saved_with
     * (Optional): string or null. Where the buyer saved this payment method. Returned on
     * /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values.
     * Value enum: "flint", "store". previous_attributes.saved_with.anyOf[1] (Value): string. Where
     * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint
     * wallet support is enabled. Accept future values. Value enum: "flint", "store".
     * previous_attributes.saved_with.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment only
     * when status is active and is_removing is false. Treat any other status as not chargeable,
     * including values added later. Value enum: "pending", "active", "expired", "archived",
     * "failed", "locked". previous_attributes.status.anyOf[1] (Value): string. The saved card
     * lifecycle. Offer the card for a new payment only when status is active and is_removing is
     * false. Treat any other status as not chargeable, including values added later. Value enum:
     * "pending", "active", "expired", "archived", "failed", "locked".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.type (Optional):
     * string or null. Kind of payment method. Value enum: "card".
     * previous_attributes.type.anyOf[1] (Value): string. Kind of payment method. Value enum:
     * "card". previous_attributes.type.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.usage (Optional):
     * string or null. When Flint may charge the payment method. off_session payment methods can
     * pay subscriptions, automatic invoices, and other charges without the buyer, and can be a
     * customer's default. on_session payment methods were saved by the buyer in checkout for
     * faster checkout at this merchant; Flint charges them only in checkouts the buyer completes
     * and refuses them for any charge without the buyer and as a default. Payment methods saved
     * before usage existed are off_session. Value enum: "on_session", "off_session".
     * previous_attributes.usage.anyOf[1] (Value): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes.usage.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. card
         * (Optional): {@link CardDetails}. Brand, expiry and last four digits. Present when `type`
         * is `card`. Card details on a payment method: brand, expiration month and year, last four
         * digits, and the wallet when one was used. consent (Required): {@link
         * PaymentMethodConsent} or null. Recorded consent for the card save. Null when Flint has
         * no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
         * save this card. consent.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer (Optional):
         * {@link ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". fingerprint (Optional): string. A value that is the
         * same for every saved copy of one card number at this merchant and environment, so you
         * can spot duplicates. It doesn't identify the card anywhere else. A card added through
         * Apple Pay or Google Pay can have a different fingerprint from the same card typed in.
         * is_default (Required): boolean. Whether this is the customer's default payment method,
         * the one Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_removing (Required): boolean.
         * Removal is in progress. Show this card as Removing and offer retry with DELETE
         * /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
         * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
         * normalized error code, a message, the failure time, and remediation. merchant_id
         * (Required): string. ID of the merchant this resource belongs to. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". origin (Optional): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". payment_method_id (Required):
         * string. Unique identifier for this payment method, prefixed `pm_`. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". saved_with (Optional): string. Where the buyer saved
         * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet
         * support is enabled. Accept future values. Value enum: "flint", "store". status
         * (Required): string. The saved card lifecycle. Offer the card for a new payment only when
         * status is active and is_removing is false. Treat any other status as not chargeable,
         * including values added later. Value enum: "pending", "active", "expired", "archived",
         * "failed", "locked". type (Required): string. Kind of payment method. Value enum: "card".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". usage (Required): string. When Flint may charge the payment
         * method. off_session payment methods can pay subscriptions, automatic invoices, and other
         * charges without the buyer, and can be a customer's default. on_session payment methods
         * were saved by the buyer in checkout for faster checkout at this merchant; Flint charges
         * them only in checkouts the buyer completes and refuses them for any charge without the
         * buyer and as a default. Payment methods saved before usage existed are off_session.
         * Value enum: "on_session", "off_session".
         */
        "object": {
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. Card details on a
             * payment method: brand, expiration month and year, last four digits, and the wallet
             * when one was used.
             */
            "card"?: CardDetails;
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsent}. The wording and acceptance
             * time recorded when the buyer agreed to save this card. anyOf[2] (Value): null.
             */
            "consent": ((PaymentMethodConsent) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * Customer this payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in.
             */
            "fingerprint"?: string;
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id.
             */
            "is_default": boolean;
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             */
            "is_removing": boolean;
            /**
             * The reason a card setup failed, when Flint has recorded it. A summary of why a
             * payment attempt failed, with a normalized error code, a message, the failure time,
             * and remediation.
             */
            "last_payment_error"?: PaymentErrorSummary;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             */
            "origin"?: "imported" | (string & {});
            /**
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "payment_method_id": string;
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store".
             */
            "saved_with"?: "flint" | "store" | (string & {});
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked".
             */
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            /** Kind of payment method. Value enum: "card". */
            "type": "card" | (string & {});
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session".
             */
            "usage": "on_session" | "off_session" | (string & {});
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. card (Optional): {@link
         * CardDetailsPreviousAttributes} or null. Brand, expiry and last four digits. Present when
         * `type` is `card`. card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
         * card.anyOf[2] (Value): null. consent (Optional): {@link
         * PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
         * Null when Flint has no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsentPreviousAttributes}. consent.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Present only when `expand` includes
         * `customer`; `null` when expanded and there is no related customer. customer.anyOf[1]
         * (Value): {@link ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value):
         * null. customer_id (Optional): string or null. Customer this payment method belongs to.
         * customer_id.anyOf[1] (Value): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. fingerprint
         * (Optional): string or null. A value that is the same for every saved copy of one card
         * number at this merchant and environment, so you can spot duplicates. It doesn't identify
         * the card anywhere else. A card added through Apple Pay or Google Pay can have a
         * different fingerprint from the same card typed in. fingerprint.anyOf[1] (Value): string.
         * A value that is the same for every saved copy of one card number at this merchant and
         * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A
         * card added through Apple Pay or Google Pay can have a different fingerprint from the
         * same card typed in. fingerprint.anyOf[2] (Value): null. is_default (Optional): boolean
         * or null. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[1] (Value):
         * boolean. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[2] (Value): null.
         * is_removing (Optional): boolean or null. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[2] (Value): null. last_payment_error (Optional): {@link
         * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when
         * Flint has recorded it. last_payment_error.anyOf[1] (Value): {@link
         * PaymentErrorSummaryPreviousAttributes}. last_payment_error.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. origin
         * (Optional): string or null. `imported` for a saved card migrated from another processor
         * account or imported from your own payment provider account. Omitted for other cards.
         * Value enum: "imported". origin.anyOf[1] (Value): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". origin.anyOf[2] (Value): null.
         * payment_method_id (Optional): string or null. Unique identifier for this payment method,
         * prefixed `pm_`. payment_method_id.anyOf[1] (Value): string. Unique identifier for this
         * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * payment_method_id.anyOf[2] (Value): null. saved_with (Optional): string or null. Where
         * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when
         * Flint wallet support is enabled. Accept future values. Value enum: "flint", "store".
         * saved_with.anyOf[1] (Value): string. Where the buyer saved this payment method. Returned
         * on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future
         * values. Value enum: "flint", "store". saved_with.anyOf[2] (Value): null. status
         * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment
         * only when status is active and is_removing is false. Treat any other status as not
         * chargeable, including values added later. Value enum: "pending", "active", "expired",
         * "archived", "failed", "locked". status.anyOf[1] (Value): string. The saved card
         * lifecycle. Offer the card for a new payment only when status is active and is_removing
         * is false. Treat any other status as not chargeable, including values added later. Value
         * enum: "pending", "active", "expired", "archived", "failed", "locked". status.anyOf[2]
         * (Value): null. type (Optional): string or null. Kind of payment method. Value enum:
         * "card". type.anyOf[1] (Value): string. Kind of payment method. Value enum: "card".
         * type.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. usage (Optional): string or
         * null. When Flint may charge the payment method. off_session payment methods can pay
         * subscriptions, automatic invoices, and other charges without the buyer, and can be a
         * customer's default. on_session payment methods were saved by the buyer in checkout for
         * faster checkout at this merchant; Flint charges them only in checkouts the buyer
         * completes and refuses them for any charge without the buyer and as a default. Payment
         * methods saved before usage existed are off_session. Value enum: "on_session",
         * "off_session". usage.anyOf[1] (Value): string. When Flint may charge the payment method.
         * off_session payment methods can pay subscriptions, automatic invoices, and other charges
         * without the buyer, and can be a customer's default. on_session payment methods were
         * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them
         * only in checkouts the buyer completes and refuses them for any charge without the buyer
         * and as a default. Payment methods saved before usage existed are off_session. Value
         * enum: "on_session", "off_session". usage.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. anyOf[1] (Value):
             * {@link CardDetailsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer this payment method belongs to. anyOf[1] (Value): string. Customer this
             * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in. anyOf[1] (Value): string. A value that is the same for
             * every saved copy of one card number at this merchant and environment, so you can
             * spot duplicates. It doesn't identify the card anywhere else. A card added through
             * Apple Pay or Google Pay can have a different fingerprint from the same card typed
             * in. anyOf[2] (Value): null.
             */
            "fingerprint"?: ((string) | (null));
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[1] (Value):
             * boolean. Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[2] (Value): null.
             */
            "is_default"?: ((boolean) | (null));
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[1] (Value): boolean. Removal is in progress. Show this card as Removing and
             * offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[2] (Value): null.
             */
            "is_removing"?: ((boolean) | (null));
            /**
             * The reason a card setup failed, when Flint has recorded it. anyOf[1] (Value): {@link
             * PaymentErrorSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             * anyOf[1] (Value): string. `imported` for a saved card migrated from another
             * processor account or imported from your own payment provider account. Omitted for
             * other cards. Value enum: "imported". anyOf[2] (Value): null.
             */
            "origin"?: (("imported" | (string & {})) | (null));
            /**
             * Unique identifier for this payment method, prefixed `pm_`. anyOf[1] (Value): string.
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store". anyOf[1] (Value): string. Where the buyer saved this payment
             * method. Returned on /v1/me/payment-methods responses when Flint wallet support is
             * enabled. Accept future values. Value enum: "flint", "store". anyOf[2] (Value): null.
             */
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked". anyOf[1] (Value): string. The saved card lifecycle. Offer the
             * card for a new payment only when status is active and is_removing is false. Treat
             * any other status as not chargeable, including values added later. Value enum:
             * "pending", "active", "expired", "archived", "failed", "locked". anyOf[2] (Value):
             * null.
             */
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            /**
             * Kind of payment method. Value enum: "card". anyOf[1] (Value): string. Kind of
             * payment method. Value enum: "card". anyOf[2] (Value): null.
             */
            "type"?: (("card" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session". anyOf[1] (Value): string. When Flint may charge the
             * payment method. off_session payment methods can pay subscriptions, automatic
             * invoices, and other charges without the buyer, and can be a customer's default.
             * on_session payment methods were saved by the buyer in checkout for faster checkout
             * at this merchant; Flint charges them only in checkouts the buyer completes and
             * refuses them for any charge without the buyer and as a default. Payment methods
             * saved before usage existed are off_session. Value enum: "on_session", "off_session".
             * anyOf[2] (Value): null.
             */
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "payment_method.failed". */
    "event_type"?: "payment_method.failed";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `payment_method.failed` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type PaymentMethodFailedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.card (Optional): {@link CardDetails}. Brand, expiry and last four
     * digits. Present when `type` is `card`. Card details on a payment method: brand, expiration
     * month and year, last four digits, and the wallet when one was used. object.consent
     * (Required): {@link PaymentMethodConsent} or null. Recorded consent for the card save. Null
     * when Flint has no recorded wording for this card. object.consent.anyOf[1] (Value): {@link
     * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
     * save this card. object.consent.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string. Customer this payment method belongs to. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.fingerprint (Optional): string. A value that is the
     * same for every saved copy of one card number at this merchant and environment, so you can
     * spot duplicates. It doesn't identify the card anywhere else. A card added through Apple Pay
     * or Google Pay can have a different fingerprint from the same card typed in.
     * object.is_default (Required): boolean. Whether this is the customer's default payment
     * method, the one Customer.default_payment_method_id names. Change the default with PATCH
     * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
     * Existing subscriptions keep their payment_method_id. object.is_removing (Required): boolean.
     * Removal is in progress. Show this card as Removing and offer retry with DELETE
     * /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * object.last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
     * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
     * normalized error code, a message, the failure time, and remediation. object.merchant_id
     * (Required): string. ID of the merchant this resource belongs to. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.origin (Optional): string. `imported` for a saved
     * card migrated from another processor account or imported from your own payment provider
     * account. Omitted for other cards. Value enum: "imported". object.payment_method_id
     * (Required): string. Unique identifier for this payment method, prefixed `pm_`. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". object.saved_with (Optional): string. Where the buyer saved
     * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support
     * is enabled. Accept future values. Value enum: "flint", "store". object.status (Required):
     * string. The saved card lifecycle. Offer the card for a new payment only when status is
     * active and is_removing is false. Treat any other status as not chargeable, including values
     * added later. Value enum: "pending", "active", "expired", "archived", "failed", "locked".
     * object.type (Required): string. Kind of payment method. Value enum: "card".
     * object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.usage (Required): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.card (Optional): {@link CardDetailsPreviousAttributes} or null.
     * Brand, expiry and last four digits. Present when `type` is `card`.
     * previous_attributes.card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
     * previous_attributes.card.anyOf[2] (Value): null. previous_attributes.consent (Optional):
     * {@link PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
     * Null when Flint has no recorded wording for this card. previous_attributes.consent.anyOf[1]
     * (Value): {@link PaymentMethodConsentPreviousAttributes}.
     * previous_attributes.consent.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer this payment
     * method belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. Customer this
     * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null. previous_attributes.fingerprint
     * (Optional): string or null. A value that is the same for every saved copy of one card number
     * at this merchant and environment, so you can spot duplicates. It doesn't identify the card
     * anywhere else. A card added through Apple Pay or Google Pay can have a different fingerprint
     * from the same card typed in. previous_attributes.fingerprint.anyOf[1] (Value): string. A
     * value that is the same for every saved copy of one card number at this merchant and
     * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card
     * added through Apple Pay or Google Pay can have a different fingerprint from the same card
     * typed in. previous_attributes.fingerprint.anyOf[2] (Value): null.
     * previous_attributes.is_default (Optional): boolean or null. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[1] (Value): boolean. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[2] (Value): null. previous_attributes.is_removing
     * (Optional): boolean or null. Removal is in progress. Show this card as Removing and offer
     * retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this
     * card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or
     * DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
     * payment, subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when Flint
     * has recorded it. previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.origin
     * (Optional): string or null. `imported` for a saved card migrated from another processor
     * account or imported from your own payment provider account. Omitted for other cards. Value
     * enum: "imported". previous_attributes.origin.anyOf[1] (Value): string. `imported` for a
     * saved card migrated from another processor account or imported from your own payment
     * provider account. Omitted for other cards. Value enum: "imported".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.payment_method_id
     * (Optional): string or null. Unique identifier for this payment method, prefixed `pm_`.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Unique identifier for this
     * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * previous_attributes.payment_method_id.anyOf[2] (Value): null. previous_attributes.saved_with
     * (Optional): string or null. Where the buyer saved this payment method. Returned on
     * /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values.
     * Value enum: "flint", "store". previous_attributes.saved_with.anyOf[1] (Value): string. Where
     * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint
     * wallet support is enabled. Accept future values. Value enum: "flint", "store".
     * previous_attributes.saved_with.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment only
     * when status is active and is_removing is false. Treat any other status as not chargeable,
     * including values added later. Value enum: "pending", "active", "expired", "archived",
     * "failed", "locked". previous_attributes.status.anyOf[1] (Value): string. The saved card
     * lifecycle. Offer the card for a new payment only when status is active and is_removing is
     * false. Treat any other status as not chargeable, including values added later. Value enum:
     * "pending", "active", "expired", "archived", "failed", "locked".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.type (Optional):
     * string or null. Kind of payment method. Value enum: "card".
     * previous_attributes.type.anyOf[1] (Value): string. Kind of payment method. Value enum:
     * "card". previous_attributes.type.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.usage (Optional):
     * string or null. When Flint may charge the payment method. off_session payment methods can
     * pay subscriptions, automatic invoices, and other charges without the buyer, and can be a
     * customer's default. on_session payment methods were saved by the buyer in checkout for
     * faster checkout at this merchant; Flint charges them only in checkouts the buyer completes
     * and refuses them for any charge without the buyer and as a default. Payment methods saved
     * before usage existed are off_session. Value enum: "on_session", "off_session".
     * previous_attributes.usage.anyOf[1] (Value): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes.usage.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. card
         * (Optional): {@link CardDetails}. Brand, expiry and last four digits. Present when `type`
         * is `card`. Card details on a payment method: brand, expiration month and year, last four
         * digits, and the wallet when one was used. consent (Required): {@link
         * PaymentMethodConsent} or null. Recorded consent for the card save. Null when Flint has
         * no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
         * save this card. consent.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer (Optional):
         * {@link ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". fingerprint (Optional): string. A value that is the
         * same for every saved copy of one card number at this merchant and environment, so you
         * can spot duplicates. It doesn't identify the card anywhere else. A card added through
         * Apple Pay or Google Pay can have a different fingerprint from the same card typed in.
         * is_default (Required): boolean. Whether this is the customer's default payment method,
         * the one Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_removing (Required): boolean.
         * Removal is in progress. Show this card as Removing and offer retry with DELETE
         * /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
         * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
         * normalized error code, a message, the failure time, and remediation. merchant_id
         * (Required): string. ID of the merchant this resource belongs to. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". origin (Optional): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". payment_method_id (Required):
         * string. Unique identifier for this payment method, prefixed `pm_`. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". saved_with (Optional): string. Where the buyer saved
         * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet
         * support is enabled. Accept future values. Value enum: "flint", "store". status
         * (Required): string. The saved card lifecycle. Offer the card for a new payment only when
         * status is active and is_removing is false. Treat any other status as not chargeable,
         * including values added later. Value enum: "pending", "active", "expired", "archived",
         * "failed", "locked". type (Required): string. Kind of payment method. Value enum: "card".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". usage (Required): string. When Flint may charge the payment
         * method. off_session payment methods can pay subscriptions, automatic invoices, and other
         * charges without the buyer, and can be a customer's default. on_session payment methods
         * were saved by the buyer in checkout for faster checkout at this merchant; Flint charges
         * them only in checkouts the buyer completes and refuses them for any charge without the
         * buyer and as a default. Payment methods saved before usage existed are off_session.
         * Value enum: "on_session", "off_session".
         */
        "object": {
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. Card details on a
             * payment method: brand, expiration month and year, last four digits, and the wallet
             * when one was used.
             */
            "card"?: CardDetails;
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsent}. The wording and acceptance
             * time recorded when the buyer agreed to save this card. anyOf[2] (Value): null.
             */
            "consent": ((PaymentMethodConsent) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * Customer this payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in.
             */
            "fingerprint"?: string;
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id.
             */
            "is_default": boolean;
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             */
            "is_removing": boolean;
            /**
             * The reason a card setup failed, when Flint has recorded it. A summary of why a
             * payment attempt failed, with a normalized error code, a message, the failure time,
             * and remediation.
             */
            "last_payment_error"?: PaymentErrorSummary;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             */
            "origin"?: "imported" | (string & {});
            /**
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "payment_method_id": string;
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store".
             */
            "saved_with"?: "flint" | "store" | (string & {});
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked".
             */
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            /** Kind of payment method. Value enum: "card". */
            "type": "card" | (string & {});
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session".
             */
            "usage": "on_session" | "off_session" | (string & {});
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. card (Optional): {@link
         * CardDetailsPreviousAttributes} or null. Brand, expiry and last four digits. Present when
         * `type` is `card`. card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
         * card.anyOf[2] (Value): null. consent (Optional): {@link
         * PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
         * Null when Flint has no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsentPreviousAttributes}. consent.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Present only when `expand` includes
         * `customer`; `null` when expanded and there is no related customer. customer.anyOf[1]
         * (Value): {@link ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value):
         * null. customer_id (Optional): string or null. Customer this payment method belongs to.
         * customer_id.anyOf[1] (Value): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. fingerprint
         * (Optional): string or null. A value that is the same for every saved copy of one card
         * number at this merchant and environment, so you can spot duplicates. It doesn't identify
         * the card anywhere else. A card added through Apple Pay or Google Pay can have a
         * different fingerprint from the same card typed in. fingerprint.anyOf[1] (Value): string.
         * A value that is the same for every saved copy of one card number at this merchant and
         * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A
         * card added through Apple Pay or Google Pay can have a different fingerprint from the
         * same card typed in. fingerprint.anyOf[2] (Value): null. is_default (Optional): boolean
         * or null. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[1] (Value):
         * boolean. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[2] (Value): null.
         * is_removing (Optional): boolean or null. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[2] (Value): null. last_payment_error (Optional): {@link
         * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when
         * Flint has recorded it. last_payment_error.anyOf[1] (Value): {@link
         * PaymentErrorSummaryPreviousAttributes}. last_payment_error.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. origin
         * (Optional): string or null. `imported` for a saved card migrated from another processor
         * account or imported from your own payment provider account. Omitted for other cards.
         * Value enum: "imported". origin.anyOf[1] (Value): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". origin.anyOf[2] (Value): null.
         * payment_method_id (Optional): string or null. Unique identifier for this payment method,
         * prefixed `pm_`. payment_method_id.anyOf[1] (Value): string. Unique identifier for this
         * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * payment_method_id.anyOf[2] (Value): null. saved_with (Optional): string or null. Where
         * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when
         * Flint wallet support is enabled. Accept future values. Value enum: "flint", "store".
         * saved_with.anyOf[1] (Value): string. Where the buyer saved this payment method. Returned
         * on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future
         * values. Value enum: "flint", "store". saved_with.anyOf[2] (Value): null. status
         * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment
         * only when status is active and is_removing is false. Treat any other status as not
         * chargeable, including values added later. Value enum: "pending", "active", "expired",
         * "archived", "failed", "locked". status.anyOf[1] (Value): string. The saved card
         * lifecycle. Offer the card for a new payment only when status is active and is_removing
         * is false. Treat any other status as not chargeable, including values added later. Value
         * enum: "pending", "active", "expired", "archived", "failed", "locked". status.anyOf[2]
         * (Value): null. type (Optional): string or null. Kind of payment method. Value enum:
         * "card". type.anyOf[1] (Value): string. Kind of payment method. Value enum: "card".
         * type.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. usage (Optional): string or
         * null. When Flint may charge the payment method. off_session payment methods can pay
         * subscriptions, automatic invoices, and other charges without the buyer, and can be a
         * customer's default. on_session payment methods were saved by the buyer in checkout for
         * faster checkout at this merchant; Flint charges them only in checkouts the buyer
         * completes and refuses them for any charge without the buyer and as a default. Payment
         * methods saved before usage existed are off_session. Value enum: "on_session",
         * "off_session". usage.anyOf[1] (Value): string. When Flint may charge the payment method.
         * off_session payment methods can pay subscriptions, automatic invoices, and other charges
         * without the buyer, and can be a customer's default. on_session payment methods were
         * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them
         * only in checkouts the buyer completes and refuses them for any charge without the buyer
         * and as a default. Payment methods saved before usage existed are off_session. Value
         * enum: "on_session", "off_session". usage.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. anyOf[1] (Value):
             * {@link CardDetailsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer this payment method belongs to. anyOf[1] (Value): string. Customer this
             * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in. anyOf[1] (Value): string. A value that is the same for
             * every saved copy of one card number at this merchant and environment, so you can
             * spot duplicates. It doesn't identify the card anywhere else. A card added through
             * Apple Pay or Google Pay can have a different fingerprint from the same card typed
             * in. anyOf[2] (Value): null.
             */
            "fingerprint"?: ((string) | (null));
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[1] (Value):
             * boolean. Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[2] (Value): null.
             */
            "is_default"?: ((boolean) | (null));
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[1] (Value): boolean. Removal is in progress. Show this card as Removing and
             * offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[2] (Value): null.
             */
            "is_removing"?: ((boolean) | (null));
            /**
             * The reason a card setup failed, when Flint has recorded it. anyOf[1] (Value): {@link
             * PaymentErrorSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             * anyOf[1] (Value): string. `imported` for a saved card migrated from another
             * processor account or imported from your own payment provider account. Omitted for
             * other cards. Value enum: "imported". anyOf[2] (Value): null.
             */
            "origin"?: (("imported" | (string & {})) | (null));
            /**
             * Unique identifier for this payment method, prefixed `pm_`. anyOf[1] (Value): string.
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store". anyOf[1] (Value): string. Where the buyer saved this payment
             * method. Returned on /v1/me/payment-methods responses when Flint wallet support is
             * enabled. Accept future values. Value enum: "flint", "store". anyOf[2] (Value): null.
             */
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked". anyOf[1] (Value): string. The saved card lifecycle. Offer the
             * card for a new payment only when status is active and is_removing is false. Treat
             * any other status as not chargeable, including values added later. Value enum:
             * "pending", "active", "expired", "archived", "failed", "locked". anyOf[2] (Value):
             * null.
             */
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            /**
             * Kind of payment method. Value enum: "card". anyOf[1] (Value): string. Kind of
             * payment method. Value enum: "card". anyOf[2] (Value): null.
             */
            "type"?: (("card" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session". anyOf[1] (Value): string. When Flint may charge the
             * payment method. off_session payment methods can pay subscriptions, automatic
             * invoices, and other charges without the buyer, and can be a customer's default.
             * on_session payment methods were saved by the buyer in checkout for faster checkout
             * at this merchant; Flint charges them only in checkouts the buyer completes and
             * refuses them for any charge without the buyer and as a default. Payment methods
             * saved before usage existed are off_session. Value enum: "on_session", "off_session".
             * anyOf[2] (Value): null.
             */
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "payment_method.failed". */
    "event_type"?: "payment_method.failed";
});
/** A page of `PaymentMethod` objects. */
export type PaymentMethodListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * PaymentMethod}. A customer's saved payment details.
     */
    "data": Array<PaymentMethod>;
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
/** A response containing `PaymentMethod` data. */
export type PaymentMethodResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A customer's saved
     * payment details.
     */
    "data": PaymentMethod;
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
export type PaymentMethodUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "card"?: CardDetails;
            "consent": ((PaymentMethodConsent) | (null));
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string;
            "fingerprint"?: string;
            "is_default": boolean;
            "is_removing": boolean;
            "last_payment_error"?: PaymentErrorSummary;
            "merchant_id": string;
            "origin"?: "imported" | (string & {});
            "payment_method_id": string;
            "saved_with"?: "flint" | "store" | (string & {});
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            "type": "card" | (string & {});
            "updated_at": string;
            "usage": "on_session" | "off_session" | (string & {});
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "fingerprint"?: ((string) | (null));
            "is_default"?: ((boolean) | (null));
            "is_removing"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "origin"?: (("imported" | (string & {})) | (null));
            "payment_method_id"?: ((string) | (null));
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            "type"?: (("card" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "payment_method.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "card"?: CardDetails;
            "consent": ((PaymentMethodConsent) | (null));
            "created_at": string;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string;
            "fingerprint"?: string;
            "is_default": boolean;
            "is_removing": boolean;
            "last_payment_error"?: PaymentErrorSummary;
            "merchant_id": string;
            "origin"?: "imported" | (string & {});
            "payment_method_id": string;
            "saved_with"?: "flint" | "store" | (string & {});
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            "type": "card" | (string & {});
            "updated_at": string;
            "usage": "on_session" | "off_session" | (string & {});
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "fingerprint"?: ((string) | (null));
            "is_default"?: ((boolean) | (null));
            "is_removing"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "origin"?: (("imported" | (string & {})) | (null));
            "payment_method_id"?: ((string) | (null));
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            "type"?: (("card" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "payment_method.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "payment_method.updated";
});
/**
 * The `payment_method.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type PaymentMethodUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.card (Optional): {@link CardDetails}. Brand, expiry and last four
     * digits. Present when `type` is `card`. Card details on a payment method: brand, expiration
     * month and year, last four digits, and the wallet when one was used. object.consent
     * (Required): {@link PaymentMethodConsent} or null. Recorded consent for the card save. Null
     * when Flint has no recorded wording for this card. object.consent.anyOf[1] (Value): {@link
     * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
     * save this card. object.consent.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string. Customer this payment method belongs to. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.fingerprint (Optional): string. A value that is the
     * same for every saved copy of one card number at this merchant and environment, so you can
     * spot duplicates. It doesn't identify the card anywhere else. A card added through Apple Pay
     * or Google Pay can have a different fingerprint from the same card typed in.
     * object.is_default (Required): boolean. Whether this is the customer's default payment
     * method, the one Customer.default_payment_method_id names. Change the default with PATCH
     * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
     * Existing subscriptions keep their payment_method_id. object.is_removing (Required): boolean.
     * Removal is in progress. Show this card as Removing and offer retry with DELETE
     * /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * object.last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
     * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
     * normalized error code, a message, the failure time, and remediation. object.merchant_id
     * (Required): string. ID of the merchant this resource belongs to. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.origin (Optional): string. `imported` for a saved
     * card migrated from another processor account or imported from your own payment provider
     * account. Omitted for other cards. Value enum: "imported". object.payment_method_id
     * (Required): string. Unique identifier for this payment method, prefixed `pm_`. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". object.saved_with (Optional): string. Where the buyer saved
     * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support
     * is enabled. Accept future values. Value enum: "flint", "store". object.status (Required):
     * string. The saved card lifecycle. Offer the card for a new payment only when status is
     * active and is_removing is false. Treat any other status as not chargeable, including values
     * added later. Value enum: "pending", "active", "expired", "archived", "failed", "locked".
     * object.type (Required): string. Kind of payment method. Value enum: "card".
     * object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.usage (Required): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.card (Optional): {@link CardDetailsPreviousAttributes} or null.
     * Brand, expiry and last four digits. Present when `type` is `card`.
     * previous_attributes.card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
     * previous_attributes.card.anyOf[2] (Value): null. previous_attributes.consent (Optional):
     * {@link PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
     * Null when Flint has no recorded wording for this card. previous_attributes.consent.anyOf[1]
     * (Value): {@link PaymentMethodConsentPreviousAttributes}.
     * previous_attributes.consent.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer this payment
     * method belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. Customer this
     * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null. previous_attributes.fingerprint
     * (Optional): string or null. A value that is the same for every saved copy of one card number
     * at this merchant and environment, so you can spot duplicates. It doesn't identify the card
     * anywhere else. A card added through Apple Pay or Google Pay can have a different fingerprint
     * from the same card typed in. previous_attributes.fingerprint.anyOf[1] (Value): string. A
     * value that is the same for every saved copy of one card number at this merchant and
     * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card
     * added through Apple Pay or Google Pay can have a different fingerprint from the same card
     * typed in. previous_attributes.fingerprint.anyOf[2] (Value): null.
     * previous_attributes.is_default (Optional): boolean or null. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[1] (Value): boolean. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[2] (Value): null. previous_attributes.is_removing
     * (Optional): boolean or null. Removal is in progress. Show this card as Removing and offer
     * retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this
     * card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or
     * DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
     * payment, subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when Flint
     * has recorded it. previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.origin
     * (Optional): string or null. `imported` for a saved card migrated from another processor
     * account or imported from your own payment provider account. Omitted for other cards. Value
     * enum: "imported". previous_attributes.origin.anyOf[1] (Value): string. `imported` for a
     * saved card migrated from another processor account or imported from your own payment
     * provider account. Omitted for other cards. Value enum: "imported".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.payment_method_id
     * (Optional): string or null. Unique identifier for this payment method, prefixed `pm_`.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Unique identifier for this
     * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * previous_attributes.payment_method_id.anyOf[2] (Value): null. previous_attributes.saved_with
     * (Optional): string or null. Where the buyer saved this payment method. Returned on
     * /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values.
     * Value enum: "flint", "store". previous_attributes.saved_with.anyOf[1] (Value): string. Where
     * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint
     * wallet support is enabled. Accept future values. Value enum: "flint", "store".
     * previous_attributes.saved_with.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment only
     * when status is active and is_removing is false. Treat any other status as not chargeable,
     * including values added later. Value enum: "pending", "active", "expired", "archived",
     * "failed", "locked". previous_attributes.status.anyOf[1] (Value): string. The saved card
     * lifecycle. Offer the card for a new payment only when status is active and is_removing is
     * false. Treat any other status as not chargeable, including values added later. Value enum:
     * "pending", "active", "expired", "archived", "failed", "locked".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.type (Optional):
     * string or null. Kind of payment method. Value enum: "card".
     * previous_attributes.type.anyOf[1] (Value): string. Kind of payment method. Value enum:
     * "card". previous_attributes.type.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.usage (Optional):
     * string or null. When Flint may charge the payment method. off_session payment methods can
     * pay subscriptions, automatic invoices, and other charges without the buyer, and can be a
     * customer's default. on_session payment methods were saved by the buyer in checkout for
     * faster checkout at this merchant; Flint charges them only in checkouts the buyer completes
     * and refuses them for any charge without the buyer and as a default. Payment methods saved
     * before usage existed are off_session. Value enum: "on_session", "off_session".
     * previous_attributes.usage.anyOf[1] (Value): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes.usage.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. card
         * (Optional): {@link CardDetails}. Brand, expiry and last four digits. Present when `type`
         * is `card`. Card details on a payment method: brand, expiration month and year, last four
         * digits, and the wallet when one was used. consent (Required): {@link
         * PaymentMethodConsent} or null. Recorded consent for the card save. Null when Flint has
         * no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
         * save this card. consent.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer (Optional):
         * {@link ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". fingerprint (Optional): string. A value that is the
         * same for every saved copy of one card number at this merchant and environment, so you
         * can spot duplicates. It doesn't identify the card anywhere else. A card added through
         * Apple Pay or Google Pay can have a different fingerprint from the same card typed in.
         * is_default (Required): boolean. Whether this is the customer's default payment method,
         * the one Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_removing (Required): boolean.
         * Removal is in progress. Show this card as Removing and offer retry with DELETE
         * /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
         * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
         * normalized error code, a message, the failure time, and remediation. merchant_id
         * (Required): string. ID of the merchant this resource belongs to. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". origin (Optional): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". payment_method_id (Required):
         * string. Unique identifier for this payment method, prefixed `pm_`. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". saved_with (Optional): string. Where the buyer saved
         * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet
         * support is enabled. Accept future values. Value enum: "flint", "store". status
         * (Required): string. The saved card lifecycle. Offer the card for a new payment only when
         * status is active and is_removing is false. Treat any other status as not chargeable,
         * including values added later. Value enum: "pending", "active", "expired", "archived",
         * "failed", "locked". type (Required): string. Kind of payment method. Value enum: "card".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". usage (Required): string. When Flint may charge the payment
         * method. off_session payment methods can pay subscriptions, automatic invoices, and other
         * charges without the buyer, and can be a customer's default. on_session payment methods
         * were saved by the buyer in checkout for faster checkout at this merchant; Flint charges
         * them only in checkouts the buyer completes and refuses them for any charge without the
         * buyer and as a default. Payment methods saved before usage existed are off_session.
         * Value enum: "on_session", "off_session".
         */
        "object": {
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. Card details on a
             * payment method: brand, expiration month and year, last four digits, and the wallet
             * when one was used.
             */
            "card"?: CardDetails;
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsent}. The wording and acceptance
             * time recorded when the buyer agreed to save this card. anyOf[2] (Value): null.
             */
            "consent": ((PaymentMethodConsent) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * Customer this payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in.
             */
            "fingerprint"?: string;
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id.
             */
            "is_default": boolean;
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             */
            "is_removing": boolean;
            /**
             * The reason a card setup failed, when Flint has recorded it. A summary of why a
             * payment attempt failed, with a normalized error code, a message, the failure time,
             * and remediation.
             */
            "last_payment_error"?: PaymentErrorSummary;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             */
            "origin"?: "imported" | (string & {});
            /**
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "payment_method_id": string;
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store".
             */
            "saved_with"?: "flint" | "store" | (string & {});
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked".
             */
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            /** Kind of payment method. Value enum: "card". */
            "type": "card" | (string & {});
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session".
             */
            "usage": "on_session" | "off_session" | (string & {});
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. card (Optional): {@link
         * CardDetailsPreviousAttributes} or null. Brand, expiry and last four digits. Present when
         * `type` is `card`. card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
         * card.anyOf[2] (Value): null. consent (Optional): {@link
         * PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
         * Null when Flint has no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsentPreviousAttributes}. consent.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Present only when `expand` includes
         * `customer`; `null` when expanded and there is no related customer. customer.anyOf[1]
         * (Value): {@link ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value):
         * null. customer_id (Optional): string or null. Customer this payment method belongs to.
         * customer_id.anyOf[1] (Value): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. fingerprint
         * (Optional): string or null. A value that is the same for every saved copy of one card
         * number at this merchant and environment, so you can spot duplicates. It doesn't identify
         * the card anywhere else. A card added through Apple Pay or Google Pay can have a
         * different fingerprint from the same card typed in. fingerprint.anyOf[1] (Value): string.
         * A value that is the same for every saved copy of one card number at this merchant and
         * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A
         * card added through Apple Pay or Google Pay can have a different fingerprint from the
         * same card typed in. fingerprint.anyOf[2] (Value): null. is_default (Optional): boolean
         * or null. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[1] (Value):
         * boolean. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[2] (Value): null.
         * is_removing (Optional): boolean or null. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[2] (Value): null. last_payment_error (Optional): {@link
         * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when
         * Flint has recorded it. last_payment_error.anyOf[1] (Value): {@link
         * PaymentErrorSummaryPreviousAttributes}. last_payment_error.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. origin
         * (Optional): string or null. `imported` for a saved card migrated from another processor
         * account or imported from your own payment provider account. Omitted for other cards.
         * Value enum: "imported". origin.anyOf[1] (Value): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". origin.anyOf[2] (Value): null.
         * payment_method_id (Optional): string or null. Unique identifier for this payment method,
         * prefixed `pm_`. payment_method_id.anyOf[1] (Value): string. Unique identifier for this
         * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * payment_method_id.anyOf[2] (Value): null. saved_with (Optional): string or null. Where
         * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when
         * Flint wallet support is enabled. Accept future values. Value enum: "flint", "store".
         * saved_with.anyOf[1] (Value): string. Where the buyer saved this payment method. Returned
         * on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future
         * values. Value enum: "flint", "store". saved_with.anyOf[2] (Value): null. status
         * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment
         * only when status is active and is_removing is false. Treat any other status as not
         * chargeable, including values added later. Value enum: "pending", "active", "expired",
         * "archived", "failed", "locked". status.anyOf[1] (Value): string. The saved card
         * lifecycle. Offer the card for a new payment only when status is active and is_removing
         * is false. Treat any other status as not chargeable, including values added later. Value
         * enum: "pending", "active", "expired", "archived", "failed", "locked". status.anyOf[2]
         * (Value): null. type (Optional): string or null. Kind of payment method. Value enum:
         * "card". type.anyOf[1] (Value): string. Kind of payment method. Value enum: "card".
         * type.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. usage (Optional): string or
         * null. When Flint may charge the payment method. off_session payment methods can pay
         * subscriptions, automatic invoices, and other charges without the buyer, and can be a
         * customer's default. on_session payment methods were saved by the buyer in checkout for
         * faster checkout at this merchant; Flint charges them only in checkouts the buyer
         * completes and refuses them for any charge without the buyer and as a default. Payment
         * methods saved before usage existed are off_session. Value enum: "on_session",
         * "off_session". usage.anyOf[1] (Value): string. When Flint may charge the payment method.
         * off_session payment methods can pay subscriptions, automatic invoices, and other charges
         * without the buyer, and can be a customer's default. on_session payment methods were
         * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them
         * only in checkouts the buyer completes and refuses them for any charge without the buyer
         * and as a default. Payment methods saved before usage existed are off_session. Value
         * enum: "on_session", "off_session". usage.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. anyOf[1] (Value):
             * {@link CardDetailsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer this payment method belongs to. anyOf[1] (Value): string. Customer this
             * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in. anyOf[1] (Value): string. A value that is the same for
             * every saved copy of one card number at this merchant and environment, so you can
             * spot duplicates. It doesn't identify the card anywhere else. A card added through
             * Apple Pay or Google Pay can have a different fingerprint from the same card typed
             * in. anyOf[2] (Value): null.
             */
            "fingerprint"?: ((string) | (null));
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[1] (Value):
             * boolean. Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[2] (Value): null.
             */
            "is_default"?: ((boolean) | (null));
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[1] (Value): boolean. Removal is in progress. Show this card as Removing and
             * offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[2] (Value): null.
             */
            "is_removing"?: ((boolean) | (null));
            /**
             * The reason a card setup failed, when Flint has recorded it. anyOf[1] (Value): {@link
             * PaymentErrorSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             * anyOf[1] (Value): string. `imported` for a saved card migrated from another
             * processor account or imported from your own payment provider account. Omitted for
             * other cards. Value enum: "imported". anyOf[2] (Value): null.
             */
            "origin"?: (("imported" | (string & {})) | (null));
            /**
             * Unique identifier for this payment method, prefixed `pm_`. anyOf[1] (Value): string.
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store". anyOf[1] (Value): string. Where the buyer saved this payment
             * method. Returned on /v1/me/payment-methods responses when Flint wallet support is
             * enabled. Accept future values. Value enum: "flint", "store". anyOf[2] (Value): null.
             */
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked". anyOf[1] (Value): string. The saved card lifecycle. Offer the
             * card for a new payment only when status is active and is_removing is false. Treat
             * any other status as not chargeable, including values added later. Value enum:
             * "pending", "active", "expired", "archived", "failed", "locked". anyOf[2] (Value):
             * null.
             */
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            /**
             * Kind of payment method. Value enum: "card". anyOf[1] (Value): string. Kind of
             * payment method. Value enum: "card". anyOf[2] (Value): null.
             */
            "type"?: (("card" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session". anyOf[1] (Value): string. When Flint may charge the
             * payment method. off_session payment methods can pay subscriptions, automatic
             * invoices, and other charges without the buyer, and can be a customer's default.
             * on_session payment methods were saved by the buyer in checkout for faster checkout
             * at this merchant; Flint charges them only in checkouts the buyer completes and
             * refuses them for any charge without the buyer and as a default. Payment methods
             * saved before usage existed are off_session. Value enum: "on_session", "off_session".
             * anyOf[2] (Value): null.
             */
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "payment_method.updated". */
    "event_type"?: "payment_method.updated";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `payment_method.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type PaymentMethodUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.card (Optional): {@link CardDetails}. Brand, expiry and last four
     * digits. Present when `type` is `card`. Card details on a payment method: brand, expiration
     * month and year, last four digits, and the wallet when one was used. object.consent
     * (Required): {@link PaymentMethodConsent} or null. Recorded consent for the card save. Null
     * when Flint has no recorded wording for this card. object.consent.anyOf[1] (Value): {@link
     * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
     * save this card. object.consent.anyOf[2] (Value): null. object.created_at (Required): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string. Customer this payment method belongs to. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.fingerprint (Optional): string. A value that is the
     * same for every saved copy of one card number at this merchant and environment, so you can
     * spot duplicates. It doesn't identify the card anywhere else. A card added through Apple Pay
     * or Google Pay can have a different fingerprint from the same card typed in.
     * object.is_default (Required): boolean. Whether this is the customer's default payment
     * method, the one Customer.default_payment_method_id names. Change the default with PATCH
     * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
     * Existing subscriptions keep their payment_method_id. object.is_removing (Required): boolean.
     * Removal is in progress. Show this card as Removing and offer retry with DELETE
     * /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * object.last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
     * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
     * normalized error code, a message, the failure time, and remediation. object.merchant_id
     * (Required): string. ID of the merchant this resource belongs to. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.origin (Optional): string. `imported` for a saved
     * card migrated from another processor account or imported from your own payment provider
     * account. Omitted for other cards. Value enum: "imported". object.payment_method_id
     * (Required): string. Unique identifier for this payment method, prefixed `pm_`. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". object.saved_with (Optional): string. Where the buyer saved
     * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support
     * is enabled. Accept future values. Value enum: "flint", "store". object.status (Required):
     * string. The saved card lifecycle. Offer the card for a new payment only when status is
     * active and is_removing is false. Treat any other status as not chargeable, including values
     * added later. Value enum: "pending", "active", "expired", "archived", "failed", "locked".
     * object.type (Required): string. Kind of payment method. Value enum: "card".
     * object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.usage (Required): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes (Optional): object. Previous values of
     * changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.card (Optional): {@link CardDetailsPreviousAttributes} or null.
     * Brand, expiry and last four digits. Present when `type` is `card`.
     * previous_attributes.card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
     * previous_attributes.card.anyOf[2] (Value): null. previous_attributes.consent (Optional):
     * {@link PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
     * Null when Flint has no recorded wording for this card. previous_attributes.consent.anyOf[1]
     * (Value): {@link PaymentMethodConsentPreviousAttributes}.
     * previous_attributes.consent.anyOf[2] (Value): null. previous_attributes.created_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. Customer this payment
     * method belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. Customer this
     * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null. previous_attributes.fingerprint
     * (Optional): string or null. A value that is the same for every saved copy of one card number
     * at this merchant and environment, so you can spot duplicates. It doesn't identify the card
     * anywhere else. A card added through Apple Pay or Google Pay can have a different fingerprint
     * from the same card typed in. previous_attributes.fingerprint.anyOf[1] (Value): string. A
     * value that is the same for every saved copy of one card number at this merchant and
     * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card
     * added through Apple Pay or Google Pay can have a different fingerprint from the same card
     * typed in. previous_attributes.fingerprint.anyOf[2] (Value): null.
     * previous_attributes.is_default (Optional): boolean or null. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[1] (Value): boolean. Whether this is the customer's
     * default payment method, the one Customer.default_payment_method_id names. Change the default
     * with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method
     * event. Existing subscriptions keep their payment_method_id.
     * previous_attributes.is_default.anyOf[2] (Value): null. previous_attributes.is_removing
     * (Optional): boolean or null. Removal is in progress. Show this card as Removing and offer
     * retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
     * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment,
     * subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this
     * card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or
     * DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
     * payment, subscription, or default. Flint retries abandoned removals automatically.
     * previous_attributes.is_removing.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when Flint
     * has recorded it. previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.origin
     * (Optional): string or null. `imported` for a saved card migrated from another processor
     * account or imported from your own payment provider account. Omitted for other cards. Value
     * enum: "imported". previous_attributes.origin.anyOf[1] (Value): string. `imported` for a
     * saved card migrated from another processor account or imported from your own payment
     * provider account. Omitted for other cards. Value enum: "imported".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.payment_method_id
     * (Optional): string or null. Unique identifier for this payment method, prefixed `pm_`.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Unique identifier for this
     * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * previous_attributes.payment_method_id.anyOf[2] (Value): null. previous_attributes.saved_with
     * (Optional): string or null. Where the buyer saved this payment method. Returned on
     * /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values.
     * Value enum: "flint", "store". previous_attributes.saved_with.anyOf[1] (Value): string. Where
     * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint
     * wallet support is enabled. Accept future values. Value enum: "flint", "store".
     * previous_attributes.saved_with.anyOf[2] (Value): null. previous_attributes.status
     * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment only
     * when status is active and is_removing is false. Treat any other status as not chargeable,
     * including values added later. Value enum: "pending", "active", "expired", "archived",
     * "failed", "locked". previous_attributes.status.anyOf[1] (Value): string. The saved card
     * lifecycle. Offer the card for a new payment only when status is active and is_removing is
     * false. Treat any other status as not chargeable, including values added later. Value enum:
     * "pending", "active", "expired", "archived", "failed", "locked".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.type (Optional):
     * string or null. Kind of payment method. Value enum: "card".
     * previous_attributes.type.anyOf[1] (Value): string. Kind of payment method. Value enum:
     * "card". previous_attributes.type.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.usage (Optional):
     * string or null. When Flint may charge the payment method. off_session payment methods can
     * pay subscriptions, automatic invoices, and other charges without the buyer, and can be a
     * customer's default. on_session payment methods were saved by the buyer in checkout for
     * faster checkout at this merchant; Flint charges them only in checkouts the buyer completes
     * and refuses them for any charge without the buyer and as a default. Payment methods saved
     * before usage existed are off_session. Value enum: "on_session", "off_session".
     * previous_attributes.usage.anyOf[1] (Value): string. When Flint may charge the payment
     * method. off_session payment methods can pay subscriptions, automatic invoices, and other
     * charges without the buyer, and can be a customer's default. on_session payment methods were
     * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only
     * in checkouts the buyer completes and refuses them for any charge without the buyer and as a
     * default. Payment methods saved before usage existed are off_session. Value enum:
     * "on_session", "off_session". previous_attributes.usage.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. card
         * (Optional): {@link CardDetails}. Brand, expiry and last four digits. Present when `type`
         * is `card`. Card details on a payment method: brand, expiration month and year, last four
         * digits, and the wallet when one was used. consent (Required): {@link
         * PaymentMethodConsent} or null. Recorded consent for the card save. Null when Flint has
         * no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsent}. The wording and acceptance time recorded when the buyer agreed to
         * save this card. consent.anyOf[2] (Value): null. created_at (Required): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". customer (Optional):
         * {@link ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`;
         * `null` when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". fingerprint (Optional): string. A value that is the
         * same for every saved copy of one card number at this merchant and environment, so you
         * can spot duplicates. It doesn't identify the card anywhere else. A card added through
         * Apple Pay or Google Pay can have a different fingerprint from the same card typed in.
         * is_default (Required): boolean. Whether this is the customer's default payment method,
         * the one Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_removing (Required): boolean.
         * Removal is in progress. Show this card as Removing and offer retry with DELETE
         * /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * last_payment_error (Optional): {@link PaymentErrorSummary}. The reason a card setup
         * failed, when Flint has recorded it. A summary of why a payment attempt failed, with a
         * normalized error code, a message, the failure time, and remediation. merchant_id
         * (Required): string. ID of the merchant this resource belongs to. Example:
         * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". origin (Optional): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". payment_method_id (Required):
         * string. Unique identifier for this payment method, prefixed `pm_`. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". saved_with (Optional): string. Where the buyer saved
         * this payment method. Returned on /v1/me/payment-methods responses when Flint wallet
         * support is enabled. Accept future values. Value enum: "flint", "store". status
         * (Required): string. The saved card lifecycle. Offer the card for a new payment only when
         * status is active and is_removing is false. Treat any other status as not chargeable,
         * including values added later. Value enum: "pending", "active", "expired", "archived",
         * "failed", "locked". type (Required): string. Kind of payment method. Value enum: "card".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". usage (Required): string. When Flint may charge the payment
         * method. off_session payment methods can pay subscriptions, automatic invoices, and other
         * charges without the buyer, and can be a customer's default. on_session payment methods
         * were saved by the buyer in checkout for faster checkout at this merchant; Flint charges
         * them only in checkouts the buyer completes and refuses them for any charge without the
         * buyer and as a default. Payment methods saved before usage existed are off_session.
         * Value enum: "on_session", "off_session".
         */
        "object": {
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. Card details on a
             * payment method: brand, expiration month and year, last four digits, and the wallet
             * when one was used.
             */
            "card"?: CardDetails;
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsent}. The wording and acceptance
             * time recorded when the buyer agreed to save this card. anyOf[2] (Value): null.
             */
            "consent": ((PaymentMethodConsent) | (null));
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * Customer this payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string;
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in.
             */
            "fingerprint"?: string;
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id.
             */
            "is_default": boolean;
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             */
            "is_removing": boolean;
            /**
             * The reason a card setup failed, when Flint has recorded it. A summary of why a
             * payment attempt failed, with a normalized error code, a message, the failure time,
             * and remediation.
             */
            "last_payment_error"?: PaymentErrorSummary;
            /**
             * ID of the merchant this resource belongs to. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             */
            "origin"?: "imported" | (string & {});
            /**
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ".
             */
            "payment_method_id": string;
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store".
             */
            "saved_with"?: "flint" | "store" | (string & {});
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked".
             */
            "status": "pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {});
            /** Kind of payment method. Value enum: "card". */
            "type": "card" | (string & {});
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session".
             */
            "usage": "on_session" | "off_session" | (string & {});
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. card (Optional): {@link
         * CardDetailsPreviousAttributes} or null. Brand, expiry and last four digits. Present when
         * `type` is `card`. card.anyOf[1] (Value): {@link CardDetailsPreviousAttributes}.
         * card.anyOf[2] (Value): null. consent (Optional): {@link
         * PaymentMethodConsentPreviousAttributes} or null. Recorded consent for the card save.
         * Null when Flint has no recorded wording for this card. consent.anyOf[1] (Value): {@link
         * PaymentMethodConsentPreviousAttributes}. consent.anyOf[2] (Value): null. created_at
         * (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. customer (Optional): {@link
         * ExpandedCustomerSummaryPreviousAttributes} or null. Present only when `expand` includes
         * `customer`; `null` when expanded and there is no related customer. customer.anyOf[1]
         * (Value): {@link ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value):
         * null. customer_id (Optional): string or null. Customer this payment method belongs to.
         * customer_id.anyOf[1] (Value): string. Customer this payment method belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. fingerprint
         * (Optional): string or null. A value that is the same for every saved copy of one card
         * number at this merchant and environment, so you can spot duplicates. It doesn't identify
         * the card anywhere else. A card added through Apple Pay or Google Pay can have a
         * different fingerprint from the same card typed in. fingerprint.anyOf[1] (Value): string.
         * A value that is the same for every saved copy of one card number at this merchant and
         * environment, so you can spot duplicates. It doesn't identify the card anywhere else. A
         * card added through Apple Pay or Google Pay can have a different fingerprint from the
         * same card typed in. fingerprint.anyOf[2] (Value): null. is_default (Optional): boolean
         * or null. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[1] (Value):
         * boolean. Whether this is the customer's default payment method, the one
         * Customer.default_payment_method_id names. Change the default with PATCH
         * /v1/customers/{customer_id}; that sends customer.updated, not a payment method event.
         * Existing subscriptions keep their payment_method_id. is_default.anyOf[2] (Value): null.
         * is_removing (Optional): boolean or null. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[1] (Value): boolean. Removal is in progress. Show this card as
         * Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
         * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
         * payment, subscription, or default. Flint retries abandoned removals automatically.
         * is_removing.anyOf[2] (Value): null. last_payment_error (Optional): {@link
         * PaymentErrorSummaryPreviousAttributes} or null. The reason a card setup failed, when
         * Flint has recorded it. last_payment_error.anyOf[1] (Value): {@link
         * PaymentErrorSummaryPreviousAttributes}. last_payment_error.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. origin
         * (Optional): string or null. `imported` for a saved card migrated from another processor
         * account or imported from your own payment provider account. Omitted for other cards.
         * Value enum: "imported". origin.anyOf[1] (Value): string. `imported` for a saved card
         * migrated from another processor account or imported from your own payment provider
         * account. Omitted for other cards. Value enum: "imported". origin.anyOf[2] (Value): null.
         * payment_method_id (Optional): string or null. Unique identifier for this payment method,
         * prefixed `pm_`. payment_method_id.anyOf[1] (Value): string. Unique identifier for this
         * payment method, prefixed `pm_`. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
         * payment_method_id.anyOf[2] (Value): null. saved_with (Optional): string or null. Where
         * the buyer saved this payment method. Returned on /v1/me/payment-methods responses when
         * Flint wallet support is enabled. Accept future values. Value enum: "flint", "store".
         * saved_with.anyOf[1] (Value): string. Where the buyer saved this payment method. Returned
         * on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future
         * values. Value enum: "flint", "store". saved_with.anyOf[2] (Value): null. status
         * (Optional): string or null. The saved card lifecycle. Offer the card for a new payment
         * only when status is active and is_removing is false. Treat any other status as not
         * chargeable, including values added later. Value enum: "pending", "active", "expired",
         * "archived", "failed", "locked". status.anyOf[1] (Value): string. The saved card
         * lifecycle. Offer the card for a new payment only when status is active and is_removing
         * is false. Treat any other status as not chargeable, including values added later. Value
         * enum: "pending", "active", "expired", "archived", "failed", "locked". status.anyOf[2]
         * (Value): null. type (Optional): string or null. Kind of payment method. Value enum:
         * "card". type.anyOf[1] (Value): string. Kind of payment method. Value enum: "card".
         * type.anyOf[2] (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. usage (Optional): string or
         * null. When Flint may charge the payment method. off_session payment methods can pay
         * subscriptions, automatic invoices, and other charges without the buyer, and can be a
         * customer's default. on_session payment methods were saved by the buyer in checkout for
         * faster checkout at this merchant; Flint charges them only in checkouts the buyer
         * completes and refuses them for any charge without the buyer and as a default. Payment
         * methods saved before usage existed are off_session. Value enum: "on_session",
         * "off_session". usage.anyOf[1] (Value): string. When Flint may charge the payment method.
         * off_session payment methods can pay subscriptions, automatic invoices, and other charges
         * without the buyer, and can be a customer's default. on_session payment methods were
         * saved by the buyer in checkout for faster checkout at this merchant; Flint charges them
         * only in checkouts the buyer completes and refuses them for any charge without the buyer
         * and as a default. Payment methods saved before usage existed are off_session. Value
         * enum: "on_session", "off_session". usage.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Brand, expiry and last four digits. Present when `type` is `card`. anyOf[1] (Value):
             * {@link CardDetailsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "card"?: ((CardDetailsPreviousAttributes) | (null));
            /**
             * Recorded consent for the card save. Null when Flint has no recorded wording for this
             * card. anyOf[1] (Value): {@link PaymentMethodConsentPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "consent"?: ((PaymentMethodConsentPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * Customer this payment method belongs to. anyOf[1] (Value): string. Customer this
             * payment method belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * A value that is the same for every saved copy of one card number at this merchant
             * and environment, so you can spot duplicates. It doesn't identify the card anywhere
             * else. A card added through Apple Pay or Google Pay can have a different fingerprint
             * from the same card typed in. anyOf[1] (Value): string. A value that is the same for
             * every saved copy of one card number at this merchant and environment, so you can
             * spot duplicates. It doesn't identify the card anywhere else. A card added through
             * Apple Pay or Google Pay can have a different fingerprint from the same card typed
             * in. anyOf[2] (Value): null.
             */
            "fingerprint"?: ((string) | (null));
            /**
             * Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[1] (Value):
             * boolean. Whether this is the customer's default payment method, the one
             * Customer.default_payment_method_id names. Change the default with PATCH
             * /v1/customers/{customer_id}; that sends customer.updated, not a payment method
             * event. Existing subscriptions keep their payment_method_id. anyOf[2] (Value): null.
             */
            "is_default"?: ((boolean) | (null));
            /**
             * Removal is in progress. Show this card as Removing and offer retry with DELETE
             * /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[1] (Value): boolean. Removal is in progress. Show this card as Removing and
             * offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE
             * /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new
             * payment, subscription, or default. Flint retries abandoned removals automatically.
             * anyOf[2] (Value): null.
             */
            "is_removing"?: ((boolean) | (null));
            /**
             * The reason a card setup failed, when Flint has recorded it. anyOf[1] (Value): {@link
             * PaymentErrorSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * `imported` for a saved card migrated from another processor account or imported from
             * your own payment provider account. Omitted for other cards. Value enum: "imported".
             * anyOf[1] (Value): string. `imported` for a saved card migrated from another
             * processor account or imported from your own payment provider account. Omitted for
             * other cards. Value enum: "imported". anyOf[2] (Value): null.
             */
            "origin"?: (("imported" | (string & {})) | (null));
            /**
             * Unique identifier for this payment method, prefixed `pm_`. anyOf[1] (Value): string.
             * Unique identifier for this payment method, prefixed `pm_`. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * Where the buyer saved this payment method. Returned on /v1/me/payment-methods
             * responses when Flint wallet support is enabled. Accept future values. Value enum:
             * "flint", "store". anyOf[1] (Value): string. Where the buyer saved this payment
             * method. Returned on /v1/me/payment-methods responses when Flint wallet support is
             * enabled. Accept future values. Value enum: "flint", "store". anyOf[2] (Value): null.
             */
            "saved_with"?: (("flint" | "store" | (string & {})) | (null));
            /**
             * The saved card lifecycle. Offer the card for a new payment only when status is
             * active and is_removing is false. Treat any other status as not chargeable, including
             * values added later. Value enum: "pending", "active", "expired", "archived",
             * "failed", "locked". anyOf[1] (Value): string. The saved card lifecycle. Offer the
             * card for a new payment only when status is active and is_removing is false. Treat
             * any other status as not chargeable, including values added later. Value enum:
             * "pending", "active", "expired", "archived", "failed", "locked". anyOf[2] (Value):
             * null.
             */
            "status"?: (("pending" | "active" | "expired" | "archived" | "failed" | "locked" | (string & {})) | (null));
            /**
             * Kind of payment method. Value enum: "card". anyOf[1] (Value): string. Kind of
             * payment method. Value enum: "card". anyOf[2] (Value): null.
             */
            "type"?: (("card" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * When Flint may charge the payment method. off_session payment methods can pay
             * subscriptions, automatic invoices, and other charges without the buyer, and can be a
             * customer's default. on_session payment methods were saved by the buyer in checkout
             * for faster checkout at this merchant; Flint charges them only in checkouts the buyer
             * completes and refuses them for any charge without the buyer and as a default.
             * Payment methods saved before usage existed are off_session. Value enum:
             * "on_session", "off_session". anyOf[1] (Value): string. When Flint may charge the
             * payment method. off_session payment methods can pay subscriptions, automatic
             * invoices, and other charges without the buyer, and can be a customer's default.
             * on_session payment methods were saved by the buyer in checkout for faster checkout
             * at this merchant; Flint charges them only in checkouts the buyer completes and
             * refuses them for any charge without the buyer and as a default. Payment methods
             * saved before usage existed are off_session. Value enum: "on_session", "off_session".
             * anyOf[2] (Value): null.
             */
            "usage"?: (("on_session" | "off_session" | (string & {})) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "payment_method.updated". */
    "event_type"?: "payment_method.updated";
});
/**
 * The payment method setup result, with `client_setup` for Stripe.js collection or issuer
 * authentication. A declined setup has status `failed` and returns `last_payment_error`. A
 * customer's saved payment details.
 */
export type PaymentMethodWithSetup = (Exclude<PaymentMethod & object, readonly unknown[]>)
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
export type PaymentMethodsCreateParams = (InputValue<SavePaymentMethodRequestInput>)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type PaymentMethodsDeleteParams = DisputesAcceptParams;
export type PaymentMethodsGetParams = {
    /**
     * Include related objects in the response. Supported expansions: customer. Expansion requires
     * payments.payment_methods.read plus customers.read. Limits: at most 10 unique expand paths
     * per request. Checkout session credentials cannot use expand on this route. [] enum:
     * "customer". Value enum: "customer". anyOf[1] (Value): Array of string. [] enum: "customer".
     * anyOf[1][] (Value): string. Value enum: "customer". anyOf[2] (Value): string. Value enum:
     * "customer".
     */
    "expand"?: InputValue<("customer") | readonly ("customer")[]>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type PaymentMethodsListParams = {
    /**
     * Optional Flint customer ID filter. pattern: ^cus_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: InputValue<string>;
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
     * Filter by payment method type. Values are trimmed and deduplicated in first-seen order;
     * empty or unknown entries are rejected. Values within this filter are ORed; separate filters
     * are ANDed. [] enum: "card". Value enum: "card". anyOf[1] (Value): Array of string. minItems:
     * 1. [] enum: "card". anyOf[1][] (Value): string. Value enum: "card". anyOf[2] (Value):
     * string. Value enum: "card".
     */
    "type"?: InputValue<("card") | readonly ("card")[]>;
    /**
     * Filter by status. Omitted, the list leaves out archived rows; name archived to include them.
     * Values are trimmed and deduplicated in first-seen order; empty or unknown entries are
     * rejected. Values within this filter are ORed; separate filters are ANDed. [] enum:
     * "pending", "active", "expired", "archived", "failed", "locked". Value enum: "pending",
     * "active", "expired", "archived", "failed", "locked". anyOf[1] (Value): Array of string.
     * minItems: 1. [] enum: "pending", "active", "expired", "archived", "failed", "locked".
     * anyOf[1][] (Value): string. Value enum: "pending", "active", "expired", "archived",
     * "failed", "locked". anyOf[2] (Value): string. Value enum: "pending", "active", "expired",
     * "archived", "failed", "locked".
     */
    "status"?: InputValue<("pending" | "active" | "expired" | "archived" | "failed" | "locked")
        | readonly ("pending" | "active" | "expired" | "archived" | "failed" | "locked")[]>;
    /**
     * Filter by usage: off_session payment methods can be charged without the buyer; on_session
     * ones were saved by buyers for faster checkout. Values are trimmed and deduplicated in
     * first-seen order; empty or unknown entries are rejected. Values within this filter are ORed;
     * separate filters are ANDed. [] enum: "on_session", "off_session". Value enum: "on_session",
     * "off_session". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "on_session",
     * "off_session". anyOf[1][] (Value): string. Value enum: "on_session", "off_session". anyOf[2]
     * (Value): string. Value enum: "on_session", "off_session".
     */
    "usage"?: InputValue<("on_session" | "off_session") | readonly ("on_session" | "off_session")[]>;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /**
     * Include related objects in the response. Supported expansions: customer. Include the
     * requested related resources using scoped batch reads for this page. Each relationship
     * requires its existing target read scopes. Expansion changes the representation without
     * changing pagination tokens. Limits: at most 10 unique expand paths per request. Checkout
     * session credentials cannot use expand on this route. [] enum: "customer". Value enum:
     * "customer". anyOf[1] (Value): Array of string. [] enum: "customer". anyOf[1][] (Value):
     * string. Value enum: "customer". anyOf[2] (Value): string. Value enum: "customer".
     */
    "expand"?: InputValue<("customer") | readonly ("customer")[]>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type PaymentMethodsSimulateParams = (InputValue<SimulatePaymentMethodRequestInput>)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
/**
 * An applied component of the processing fee. Amounts sum exactly to processing_fee_money. percent
 * and basis_money show how a percentage part was calculated.
 */
export type PaymentProcessingFeeDetail = {
    /**
     * This component's amount, in the payment currency. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * The amount percent applied to, in the payment currency. Present exactly when percent is.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "basis_money"?: MoneyValue;
    /**
     * The rate this component charged, in percent. A value of 3.79 means 3.79%. The rate comes
     * from when Flint priced the payment and can differ from your current rates. Present only when
     * amount_money equals basis_money times the rate divided by 100, rounded half up. Fixed
     * components and tiered rates always omit percent and basis_money. Both fields are also absent
     * when a minimum, cap, or split concession adjusted the component's amount. minimum: 0.
     * maximum: 100. multipleOf: 0.0001.
     */
    "percent"?: number;
    /**
     * Applied fee component: base percentage, international card, manual entry, currency
     * conversion, fixed amount, or Tap to Pay. Value enum: "base", "international_card",
     * "manual_entry", "currency_conversion", "fixed", "tap_to_pay".
     */
    "type": "base"
        | "international_card"
        | "manual_entry"
        | "currency_conversion"
        | "fixed"
        | "tap_to_pay"
        | (string & {});
};
/**
 * The part of a refund returned through one payment, with the amount, tip, status, and any failure
 * reason.
 */
export type PaymentRefund = {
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
     * Present only when `expand` includes `payment_refunds.payment_intent`; `null` when expanded
     * and there is no related payment intent. anyOf[1] (Value): {@link
     * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount, status,
     * and capture method, returned when the payment intent is expanded. anyOf[2] (Value): null.
     */
    "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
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
     * Fixed seller allocations on the payment, each naming its payment split and reversal. Present
     * only when the payment has splits; an empty array means no seller share was allocated. Read
     * PaymentSplit.reversals for status, shortfall, and reinstated amounts. [] (Value): {@link
     * SplitReversalReference}. A fixed allocation referencing a read-only reversal nested in a
     * payment split. This reference has no independent lifecycle or write routes.
     */
    "split_reversals"?: Array<SplitReversalReference>;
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
export type PaymentRefundPreviousAttributes = {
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
     * Present only when `expand` includes `payment_refunds.payment_intent`; `null` when expanded
     * and there is no related payment intent. anyOf[1] (Value): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
     */
    "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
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
     * Fixed seller allocations on the payment, each naming its payment split and reversal. Present
     * only when the payment has splits; an empty array means no seller share was allocated. Read
     * PaymentSplit.reversals for status, shortfall, and reinstated amounts. anyOf[1] (Value):
     * Array of {@link SplitReversalReferencePreviousAttributes}. Fixed seller allocations on the
     * payment, each naming its payment split and reversal. Present only when the payment has
     * splits; an empty array means no seller share was allocated. Read PaymentSplit.reversals for
     * status, shortfall, and reinstated amounts. anyOf[1][] (Value): {@link
     * SplitReversalReferencePreviousAttributes}. anyOf[2] (Value): null.
     */
    "split_reversals"?: ((Array<SplitReversalReferencePreviousAttributes>) | (null));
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
/** A payment review requiring a merchant decision. */
export type PaymentReview = {
    /**
     * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "closed_at": string | null;
    /**
     * The credential that closed this payment review. Null when Flint closed it. anyOf[1] (Value):
     * {@link ResourceReference}. A reference to another resource by `resource_type` and
     * `resource_id`. anyOf[2] (Value): null.
     */
    "closed_by": ((ResourceReference) | (null));
    /**
     * How the review was resolved. `null` when the review isn't closed. Value enum: "approved",
     * "declined", "refunded", "disputed", "payment_canceled", "expired", null.
     */
    "closed_reason": "approved"
        | "declined"
        | "refunded"
        | "disputed"
        | "payment_canceled"
        | "expired"
        | null
        | (string & {})
        | null;
    /**
     * Present only when `expand` includes `customer`; `null` when expanded and there is no related
     * customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary fields,
     * returned in place of a customer ID when the customer is expanded. anyOf[2] (Value): null.
     */
    "customer"?: ((ExpandedCustomerSummary) | (null));
    /**
     * ID of the customer the payment was made for. `null` when the payment has no customer.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string | null;
    /**
     * The buyer's IP address recorded for the payment when it was confirmed. `null` when no buyer
     * IP address was supplied for the payment.
     */
    "ip_address": string | null;
    /**
     * The most recent resolution attempt that failed. Set when a decline's refund failed and the
     * review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
     * PaymentReviewResolutionFailure}. A failed attempt to resolve a review by refund, with the
     * `refund_id` and when it failed. anyOf[2] (Value): null.
     */
    "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
    /**
     * ID of the risk rule with the review action that opened this review. Example:
     * "rule_01KEZF7C00FWGAQJXXA8CRA319".
     */
    "matched_risk_rule_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "opened_at": string;
    /** Why Flint opened the review. Value enum: "rule". */
    "opened_reason": "rule" | (string & {});
    /**
     * Present only when `expand` includes `order`; `null` when expanded and there is no related
     * order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields, including
     * status, payment and refund status, and pricing and settlement amounts, returned when the
     * order is expanded. anyOf[2] (Value): null.
     */
    "order"?: ((ExpandedOrderSummary) | (null));
    /**
     * ID of the order the payment belongs to. `null` when the payment doesn't belong to an order.
     * Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string | null;
    /**
     * How the reviewed payment was started. Value enum: "checkout", "payment_link", "shop",
     * "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal", "api".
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
    /**
     * Present only when `expand` includes `payment_intent`; `null` when expanded and there is no
     * related payment intent. anyOf[1] (Value): {@link ExpandedPaymentIntentSummary}. A payment
     * intent's summary fields, including amount, status, and capture method, returned when the
     * payment intent is expanded. anyOf[2] (Value): null.
     */
    "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
    /** ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
    "payment_intent_id": string;
    /**
     * Unique identifier for this payment review, prefixed `rev_`. Example:
     * "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     */
    "payment_review_id": string;
    /**
     * A snapshot of the payment as it was when the review opened. The payment details shown on a
     * review: amount, capture method, authorization expiry, card brand and last four digits, and
     * buyer email.
     */
    "payment_summary": PaymentReviewPaymentSummary;
    /**
     * The decision being carried out. `null` when status isn't resolving. Value enum: "approve",
     * "decline", "expire", null.
     */
    "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
    /**
     * The refund created when the payment was declined. It can be set while status is resolving,
     * before the refund finishes and the review closes. `null` when no refund exists for the
     * review, including after a decline that needed none or when the review is open. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id": string | null;
    /**
     * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value): {@link
     * MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. anyOf[2] (Value): null.
     */
    "refunded_money": ((MoneyValue) | (null));
    /**
     * RFC3339 timestamp. `null` when nobody has started approving or declining the review and
     * Flint hasn't started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "resolution_started_at": string | null;
    /**
     * The credential that started resolving this payment review, retained after closure. Null when
     * no resolution has started or Flint started it. anyOf[1] (Value): {@link ResourceReference}.
     * A reference to another resource by `resource_type` and `resource_id`. anyOf[2] (Value):
     * null.
     */
    "resolution_started_by": ((ResourceReference) | (null));
    /**
     * The payment's risk level and score when the review opened. The risk assessment shown on a
     * review: a `level` and, when available, a numeric `score`.
     */
    "risk": PaymentReviewRisk;
    /** Where the review is in its lifecycle. Value enum: "open", "resolving", "closed". */
    "status": "open" | "resolving" | "closed" | (string & {});
    /**
     * Lifecycle actions accepted in the current stored review state. An action remains listed
     * while it is processing or can be repeated without changing the result. [] enum: "approve",
     * "decline". [] (Value): string. Value enum: "approve", "decline".
     */
    "supported_actions": Array<"approve" | "decline" | (string & {})>;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
};
export type PaymentReviewClosedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_at": string | null;
            "closed_by": ((ResourceReference) | (null));
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "ip_address": string | null;
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            "matched_risk_rule_id": string;
            "opened_at": string;
            "opened_reason": "rule" | (string & {});
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "payment_flow": "checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {});
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            "payment_intent_id": string;
            "payment_review_id": string;
            "payment_summary": PaymentReviewPaymentSummary;
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            "refund_id": string | null;
            "refunded_money": ((MoneyValue) | (null));
            "resolution_started_at": string | null;
            "resolution_started_by": ((ResourceReference) | (null));
            "risk": PaymentReviewRisk;
            "status": "open" | "resolving" | "closed" | (string & {});
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            "updated_at": string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_at"?: ((string) | (null));
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "ip_address"?: ((string) | (null));
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            "matched_risk_rule_id"?: ((string) | (null));
            "opened_at"?: ((string) | (null));
            "opened_reason"?: (("rule" | (string & {})) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            "payment_intent_id"?: ((string) | (null));
            "payment_review_id"?: ((string) | (null));
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            "refund_id"?: ((string) | (null));
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            "resolution_started_at"?: ((string) | (null));
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "payment_review.closed";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_at": string | null;
            "closed_by": ((ResourceReference) | (null));
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "ip_address": string | null;
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            "matched_risk_rule_id": string;
            "opened_at": string;
            "opened_reason": "rule" | (string & {});
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "payment_flow": "checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {});
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            "payment_intent_id": string;
            "payment_review_id": string;
            "payment_summary": PaymentReviewPaymentSummary;
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            "refund_id": string | null;
            "refunded_money": ((MoneyValue) | (null));
            "resolution_started_at": string | null;
            "resolution_started_by": ((ResourceReference) | (null));
            "risk": PaymentReviewRisk;
            "status": "open" | "resolving" | "closed" | (string & {});
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            "updated_at": string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_at"?: ((string) | (null));
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "ip_address"?: ((string) | (null));
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            "matched_risk_rule_id"?: ((string) | (null));
            "opened_at"?: ((string) | (null));
            "opened_reason"?: (("rule" | (string & {})) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            "payment_intent_id"?: ((string) | (null));
            "payment_review_id"?: ((string) | (null));
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            "refund_id"?: ((string) | (null));
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            "resolution_started_at"?: ((string) | (null));
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "payment_review.closed";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "payment_review.closed";
});
/**
 * The `payment_review.closed` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type PaymentReviewClosedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_at (Required): string or null. RFC3339 timestamp. `null`
     * when the review isn't closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.closed_by (Required): {@link ResourceReference} or null. The credential that closed
     * this payment review. Null when Flint closed it. object.closed_by.anyOf[1] (Value): {@link
     * ResourceReference}. A reference to another resource by `resource_type` and `resource_id`.
     * object.closed_by.anyOf[2] (Value): null. object.closed_reason (Required): string or null.
     * How the review was resolved. `null` when the review isn't closed. Value enum: "approved",
     * "declined", "refunded", "disputed", "payment_canceled", "expired", null. object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string or null. ID of the customer the payment was made for.
     * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * object.ip_address (Required): string or null. The buyer's IP address recorded for the
     * payment when it was confirmed. `null` when no buyer IP address was supplied for the payment.
     * object.last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null.
     * The most recent resolution attempt that failed. Set when a decline's refund failed and the
     * review reopened. Null when no attempt has failed. object.last_resolution_failure.anyOf[1]
     * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
     * refund, with the `refund_id` and when it failed. object.last_resolution_failure.anyOf[2]
     * (Value): null. object.matched_risk_rule_id (Required): string. ID of the risk rule with the
     * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * object.opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.opened_reason (Required): string. Why Flint opened the
     * review. Value enum: "rule". object.order (Optional): {@link ExpandedOrderSummary} or null.
     * Present only when `expand` includes `order`; `null` when expanded and there is no related
     * order. object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
     * fields, including status, payment and refund status, and pricing and settlement amounts,
     * returned when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id
     * (Required): string or null. ID of the order the payment belongs to. `null` when the payment
     * doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.payment_flow
     * (Required): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". object.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummary} or null. Present only when `expand` includes `payment_intent`;
     * `null` when expanded and there is no related payment intent. object.payment_intent.anyOf[1]
     * (Value): {@link ExpandedPaymentIntentSummary}. A payment intent's summary fields, including
     * amount, status, and capture method, returned when the payment intent is expanded.
     * object.payment_intent.anyOf[2] (Value): null. object.payment_intent_id (Required): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * object.payment_review_id (Required): string. Unique identifier for this payment review,
     * prefixed `rev_`. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6". object.payment_summary
     * (Required): {@link PaymentReviewPaymentSummary}. A snapshot of the payment as it was when
     * the review opened. The payment details shown on a review: amount, capture method,
     * authorization expiry, card brand and last four digits, and buyer email.
     * object.pending_action (Required): string or null. The decision being carried out. `null`
     * when status isn't resolving. Value enum: "approve", "decline", "expire", null.
     * object.refund_id (Required): string or null. The refund created when the payment was
     * declined. It can be set while status is resolving, before the refund finishes and the review
     * closes. `null` when no refund exists for the review, including after a decline that needed
     * none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     * object.refunded_money (Required): {@link MoneyValue} or null. Refunded amount for this
     * review. Null when no refund is recorded. object.refunded_money.anyOf[1] (Value): {@link
     * MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. object.refunded_money.anyOf[2] (Value): null. object.resolution_started_at (Required):
     * string or null. RFC3339 timestamp. `null` when nobody has started approving or declining the
     * review and Flint hasn't started expiring it. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.resolution_started_by (Required): {@link ResourceReference}
     * or null. The credential that started resolving this payment review, retained after closure.
     * Null when no resolution has started or Flint started it.
     * object.resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
     * another resource by `resource_type` and `resource_id`. object.resolution_started_by.anyOf[2]
     * (Value): null. object.risk (Required): {@link PaymentReviewRisk}. The payment's risk level
     * and score when the review opened. The risk assessment shown on a review: a `level` and, when
     * available, a numeric `score`. object.status (Required): string. Where the review is in its
     * lifecycle. Value enum: "open", "resolving", "closed". object.supported_actions (Required):
     * Array of string. Lifecycle actions accepted in the current stored review state. An action
     * remains listed while it is processing or can be repeated without changing the result. []
     * enum: "approve", "decline". object.supported_actions[] (Value): string. Value enum:
     * "approve", "decline". object.updated_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.closed_at (Optional): string or null. RFC3339
     * timestamp. `null` when the review isn't closed. previous_attributes.closed_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. `null` when the review isn't closed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.closed_at.anyOf[2] (Value): null.
     * previous_attributes.closed_by (Optional): {@link ResourceReferencePreviousAttributes} or
     * null. The credential that closed this payment review. Null when Flint closed it.
     * previous_attributes.closed_by.anyOf[1] (Value): {@link ResourceReferencePreviousAttributes}.
     * previous_attributes.closed_by.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. How the review was resolved. `null` when the review isn't
     * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
     * "expired", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the review
     * was resolved. `null` when the review isn't closed. Value enum: "approved", "declined",
     * "refunded", "disputed", "payment_canceled", "expired", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer the
     * payment was made for. `null` when the payment has no customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. ID of the customer the payment was
     * made for. `null` when the payment has no customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.ip_address (Optional): string or null. The buyer's IP address recorded
     * for the payment when it was confirmed. `null` when no buyer IP address was supplied for the
     * payment. previous_attributes.ip_address.anyOf[1] (Value): string. The buyer's IP address
     * recorded for the payment when it was confirmed. `null` when no buyer IP address was supplied
     * for the payment. previous_attributes.ip_address.anyOf[2] (Value): null.
     * previous_attributes.last_resolution_failure (Optional): {@link
     * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
     * attempt that failed. Set when a decline's refund failed and the review reopened. Null when
     * no attempt has failed. previous_attributes.last_resolution_failure.anyOf[1] (Value): {@link
     * PaymentReviewResolutionFailurePreviousAttributes}.
     * previous_attributes.last_resolution_failure.anyOf[2] (Value): null.
     * previous_attributes.matched_risk_rule_id (Optional): string or null. ID of the risk rule
     * with the review action that opened this review.
     * previous_attributes.matched_risk_rule_id.anyOf[1] (Value): string. ID of the risk rule with
     * the review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * previous_attributes.matched_risk_rule_id.anyOf[2] (Value): null.
     * previous_attributes.opened_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.opened_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.opened_at.anyOf[2] (Value):
     * null. previous_attributes.opened_reason (Optional): string or null. Why Flint opened the
     * review. Value enum: "rule". previous_attributes.opened_reason.anyOf[1] (Value): string. Why
     * Flint opened the review. Value enum: "rule". previous_attributes.opened_reason.anyOf[2]
     * (Value): null. previous_attributes.order (Optional): {@link
     * ExpandedOrderSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
     * belong to an order. previous_attributes.order_id.anyOf[1] (Value): string. ID of the order
     * the payment belongs to. `null` when the payment doesn't belong to an order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.payment_flow (Optional): string or null. How the reviewed payment was
     * started. Value enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
     * "subscription_renewal", "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[1]
     * (Value): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[2] (Value): null.
     * previous_attributes.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_intent`; `null` when expanded and there is no related payment intent.
     * previous_attributes.payment_intent.anyOf[1] (Value): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes}. previous_attributes.payment_intent.anyOf[2]
     * (Value): null. previous_attributes.payment_intent_id (Optional): string or null. ID of the
     * payment intent under review. previous_attributes.payment_intent_id.anyOf[1] (Value): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_id.anyOf[2] (Value): null.
     * previous_attributes.payment_review_id (Optional): string or null. Unique identifier for this
     * payment review, prefixed `rev_`. previous_attributes.payment_review_id.anyOf[1] (Value):
     * string. Unique identifier for this payment review, prefixed `rev_`. Example:
     * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". previous_attributes.payment_review_id.anyOf[2] (Value):
     * null. previous_attributes.payment_summary (Optional): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes} or null. A snapshot of the payment as it was
     * when the review opened. previous_attributes.payment_summary.anyOf[1] (Value): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes}. previous_attributes.payment_summary.anyOf[2]
     * (Value): null. previous_attributes.pending_action (Optional): string or null. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[1] (Value): string. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[2] (Value): null.
     * previous_attributes.refund_id (Optional): string or null. The refund created when the
     * payment was declined. It can be set while status is resolving, before the refund finishes
     * and the review closes. `null` when no refund exists for the review, including after a
     * decline that needed none or when the review is open. previous_attributes.refund_id.anyOf[1]
     * (Value): string. The refund created when the payment was declined. It can be set while
     * status is resolving, before the refund finishes and the review closes. `null` when no refund
     * exists for the review, including after a decline that needed none or when the review is
     * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_id.anyOf[2]
     * (Value): null. previous_attributes.refunded_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no refund
     * is recorded. previous_attributes.refunded_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.refunded_money.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_at (Optional): string or null. RFC3339 timestamp.
     * `null` when nobody has started approving or declining the review and Flint hasn't started
     * expiring it. previous_attributes.resolution_started_at.anyOf[1] (Value): string. RFC3339
     * timestamp. `null` when nobody has started approving or declining the review and Flint hasn't
     * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.resolution_started_at.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_by (Optional): {@link
     * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
     * payment review, retained after closure. Null when no resolution has started or Flint started
     * it. previous_attributes.resolution_started_by.anyOf[1] (Value): {@link
     * ResourceReferencePreviousAttributes}. previous_attributes.resolution_started_by.anyOf[2]
     * (Value): null. previous_attributes.risk (Optional): {@link
     * PaymentReviewRiskPreviousAttributes} or null. The payment's risk level and score when the
     * review opened. previous_attributes.risk.anyOf[1] (Value): {@link
     * PaymentReviewRiskPreviousAttributes}. previous_attributes.risk.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Where the review is in its lifecycle.
     * Value enum: "open", "resolving", "closed". previous_attributes.status.anyOf[1] (Value):
     * string. Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Lifecycle actions accepted in the current stored review
     * state. An action remains listed while it is processing or can be repeated without changing
     * the result. [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions accepted in the current stored review state. An
     * action remains listed while it is processing or can be repeated without changing the result.
     * [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "approve", "decline". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. closed_at
         * (Required): string or null. RFC3339 timestamp. `null` when the review isn't closed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". closed_by (Required): {@link
         * ResourceReference} or null. The credential that closed this payment review. Null when
         * Flint closed it. closed_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
         * another resource by `resource_type` and `resource_id`. closed_by.anyOf[2] (Value): null.
         * closed_reason (Required): string or null. How the review was resolved. `null` when the
         * review isn't closed. Value enum: "approved", "declined", "refunded", "disputed",
         * "payment_canceled", "expired", null. customer (Optional): {@link
         * ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`; `null`
         * when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string or null. ID of the customer the payment was made for. `null` when the
         * payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". ip_address
         * (Required): string or null. The buyer's IP address recorded for the payment when it was
         * confirmed. `null` when no buyer IP address was supplied for the payment.
         * last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null. The
         * most recent resolution attempt that failed. Set when a decline's refund failed and the
         * review reopened. Null when no attempt has failed. last_resolution_failure.anyOf[1]
         * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
         * refund, with the `refund_id` and when it failed. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Required): string. ID of the risk rule with the
         * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
         * opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". opened_reason (Required): string. Why Flint opened the review.
         * Value enum: "rule". order (Optional): {@link ExpandedOrderSummary} or null. Present only
         * when `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
         * including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
         * belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". payment_flow (Required):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_intent (Optional): {@link ExpandedPaymentIntentSummary} or null. Present
         * only when `expand` includes `payment_intent`; `null` when expanded and there is no
         * related payment intent. payment_intent.anyOf[1] (Value): {@link
         * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
         * status, and capture method, returned when the payment intent is expanded.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Required): string. ID of the
         * payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". payment_review_id
         * (Required): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_summary (Required): {@link
         * PaymentReviewPaymentSummary}. A snapshot of the payment as it was when the review
         * opened. The payment details shown on a review: amount, capture method, authorization
         * expiry, card brand and last four digits, and buyer email. pending_action (Required):
         * string or null. The decision being carried out. `null` when status isn't resolving.
         * Value enum: "approve", "decline", "expire", null. refund_id (Required): string or null.
         * The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refunded_money (Required): {@link
         * MoneyValue} or null. Refunded amount for this review. Null when no refund is recorded.
         * refunded_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. refunded_money.anyOf[2] (Value):
         * null. resolution_started_at (Required): string or null. RFC3339 timestamp. `null` when
         * nobody has started approving or declining the review and Flint hasn't started expiring
         * it. Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_by
         * (Required): {@link ResourceReference} or null. The credential that started resolving
         * this payment review, retained after closure. Null when no resolution has started or
         * Flint started it. resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A
         * reference to another resource by `resource_type` and `resource_id`.
         * resolution_started_by.anyOf[2] (Value): null. risk (Required): {@link
         * PaymentReviewRisk}. The payment's risk level and score when the review opened. The risk
         * assessment shown on a review: a `level` and, when available, a numeric `score`. status
         * (Required): string. Where the review is in its lifecycle. Value enum: "open",
         * "resolving", "closed". supported_actions (Required): Array of string. Lifecycle actions
         * accepted in the current stored review state. An action remains listed while it is
         * processing or can be repeated without changing the result. [] enum: "approve",
         * "decline". supported_actions[] (Value): string. Value enum: "approve", "decline".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "closed_at": string | null;
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReference}. A reference to another resource by
             * `resource_type` and `resource_id`. anyOf[2] (Value): null.
             */
            "closed_by": ((ResourceReference) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             */
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment.
             */
            "ip_address": string | null;
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailure}. A failed attempt to resolve a review by refund,
             * with the `refund_id` and when it failed. anyOf[2] (Value): null.
             */
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. Example:
             * "rule_01KEZF7C00FWGAQJXXA8CRA319".
             */
            "matched_risk_rule_id": string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "opened_at": string;
            /** Why Flint opened the review. Value enum: "rule". */
            "opened_reason": "rule" | (string & {});
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
             * fields, including status, payment and refund status, and pricing and settlement
             * amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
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
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
             * status, and capture method, returned when the payment intent is expanded. anyOf[2]
             * (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            /** ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
            "payment_intent_id": string;
            /**
             * Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
             */
            "payment_review_id": string;
            /**
             * A snapshot of the payment as it was when the review opened. The payment details
             * shown on a review: amount, capture method, authorization expiry, card brand and last
             * four digits, and buyer email.
             */
            "payment_summary": PaymentReviewPaymentSummary;
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null.
             */
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             */
            "refund_id": string | null;
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code. anyOf[2] (Value): null.
             */
            "refunded_money": ((MoneyValue) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "resolution_started_at": string | null;
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReference}. A reference to another resource by `resource_type` and
             * `resource_id`. anyOf[2] (Value): null.
             */
            "resolution_started_by": ((ResourceReference) | (null));
            /**
             * The payment's risk level and score when the review opened. The risk assessment shown
             * on a review: a `level` and, when available, a numeric `score`.
             */
            "risk": PaymentReviewRisk;
            /** Where the review is in its lifecycle. Value enum: "open", "resolving", "closed". */
            "status": "open" | "resolving" | "closed" | (string & {});
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". [] (Value): string. Value enum: "approve", "decline".
             */
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_at (Optional): string or null. RFC3339
         * timestamp. `null` when the review isn't closed. closed_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that closed this payment
         * review. Null when Flint closed it. closed_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. closed_by.anyOf[2] (Value): null. closed_reason
         * (Optional): string or null. How the review was resolved. `null` when the review isn't
         * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
         * "expired", null. closed_reason.anyOf[1] (Value): string. How the review was resolved.
         * `null` when the review isn't closed. Value enum: "approved", "declined", "refunded",
         * "disputed", "payment_canceled", "expired", null. closed_reason.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. ID of the
         * customer the payment was made for. `null` when the payment has no customer.
         * customer_id.anyOf[1] (Value): string. ID of the customer the payment was made for.
         * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. ip_address (Optional): string or null. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[1] (Value): string. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[2] (Value): null.
         * last_resolution_failure (Optional): {@link
         * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
         * attempt that failed. Set when a decline's refund failed and the review reopened. Null
         * when no attempt has failed. last_resolution_failure.anyOf[1] (Value): {@link
         * PaymentReviewResolutionFailurePreviousAttributes}. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Optional): string or null. ID of the risk rule with
         * the review action that opened this review. matched_risk_rule_id.anyOf[1] (Value):
         * string. ID of the risk rule with the review action that opened this review. Example:
         * "rule_01KEZF7C00FWGAQJXXA8CRA319". matched_risk_rule_id.anyOf[2] (Value): null.
         * opened_at (Optional): string or null. RFC3339 timestamp. opened_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * opened_at.anyOf[2] (Value): null. opened_reason (Optional): string or null. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[1] (Value): string. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Present only when
         * `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2]
         * (Value): null. order_id (Optional): string or null. ID of the order the payment belongs
         * to. `null` when the payment doesn't belong to an order. order_id.anyOf[1] (Value):
         * string. ID of the order the payment belongs to. `null` when the payment doesn't belong
         * to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null.
         * payment_flow (Optional): string or null. How the reviewed payment was started. Value
         * enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
         * "subscription_renewal", "virtual_terminal", "api". payment_flow.anyOf[1] (Value):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_flow.anyOf[2] (Value): null. payment_intent (Optional): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `payment_intent`; `null` when expanded and there is no related payment intent.
         * payment_intent.anyOf[1] (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Optional): string or null. ID
         * of the payment intent under review. payment_intent_id.anyOf[1] (Value): string. ID of
         * the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
         * payment_intent_id.anyOf[2] (Value): null. payment_review_id (Optional): string or null.
         * Unique identifier for this payment review, prefixed `rev_`. payment_review_id.anyOf[1]
         * (Value): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_review_id.anyOf[2] (Value): null.
         * payment_summary (Optional): {@link PaymentReviewPaymentSummaryPreviousAttributes} or
         * null. A snapshot of the payment as it was when the review opened.
         * payment_summary.anyOf[1] (Value): {@link PaymentReviewPaymentSummaryPreviousAttributes}.
         * payment_summary.anyOf[2] (Value): null. pending_action (Optional): string or null. The
         * decision being carried out. `null` when status isn't resolving. Value enum: "approve",
         * "decline", "expire", null. pending_action.anyOf[1] (Value): string. The decision being
         * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
         * "expire", null. pending_action.anyOf[2] (Value): null. refund_id (Optional): string or
         * null. The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. refund_id.anyOf[1] (Value): string. The refund created when the payment was
         * declined. It can be set while status is resolving, before the refund finishes and the
         * review closes. `null` when no refund exists for the review, including after a decline
         * that needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
         * refund_id.anyOf[2] (Value): null. refunded_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no
         * refund is recorded. refunded_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. refunded_money.anyOf[2] (Value): null.
         * resolution_started_at (Optional): string or null. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * resolution_started_at.anyOf[1] (Value): string. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_at.anyOf[2]
         * (Value): null. resolution_started_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
         * payment review, retained after closure. Null when no resolution has started or Flint
         * started it. resolution_started_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. resolution_started_by.anyOf[2] (Value): null. risk
         * (Optional): {@link PaymentReviewRiskPreviousAttributes} or null. The payment's risk
         * level and score when the review opened. risk.anyOf[1] (Value): {@link
         * PaymentReviewRiskPreviousAttributes}. risk.anyOf[2] (Value): null. status (Optional):
         * string or null. Where the review is in its lifecycle. Value enum: "open", "resolving",
         * "closed". status.anyOf[1] (Value): string. Where the review is in its lifecycle. Value
         * enum: "open", "resolving", "closed". status.anyOf[2] (Value): null. supported_actions
         * (Optional): Array of string or null. Lifecycle actions accepted in the current stored
         * review state. An action remains listed while it is processing or can be repeated without
         * changing the result. [] enum: "approve", "decline". supported_actions.anyOf[1] (Value):
         * Array of string. Lifecycle actions accepted in the current stored review state. An
         * action remains listed while it is processing or can be repeated without changing the
         * result. [] enum: "approve", "decline". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "approve", "decline". supported_actions.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. anyOf[1] (Value): string.
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             * anyOf[1] (Value): string. How the review was resolved. `null` when the review isn't
             * closed. Value enum: "approved", "declined", "refunded", "disputed",
             * "payment_canceled", "expired", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. anyOf[1] (Value): string. ID of the customer the payment was made for.
             * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             * anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment. anyOf[1] (Value): string. The
             * buyer's IP address recorded for the payment when it was confirmed. `null` when no
             * buyer IP address was supplied for the payment. anyOf[2] (Value): null.
             */
            "ip_address"?: ((string) | (null));
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailurePreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. anyOf[1]
             * (Value): string. ID of the risk rule with the review action that opened this review.
             * Example: "rule_01KEZF7C00FWGAQJXXA8CRA319". anyOf[2] (Value): null.
             */
            "matched_risk_rule_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "opened_at"?: ((string) | (null));
            /**
             * Why Flint opened the review. Value enum: "rule". anyOf[1] (Value): string. Why Flint
             * opened the review. Value enum: "rule". anyOf[2] (Value): null.
             */
            "opened_reason"?: (("rule" | (string & {})) | (null));
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. anyOf[1] (Value): string. ID of the order the payment belongs to. `null` when
             * the payment doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             * anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
             * "virtual_terminal", "api". anyOf[1] (Value): string. How the reviewed payment was
             * started. Value enum: "checkout", "payment_link", "shop", "invoice",
             * "subscription_initial", "subscription_renewal", "virtual_terminal", "api". anyOf[2]
             * (Value): null.
             */
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            /**
             * ID of the payment intent under review. anyOf[1] (Value): string. ID of the payment
             * intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value):
             * null.
             */
            "payment_intent_id"?: ((string) | (null));
            /**
             * Unique identifier for this payment review, prefixed `rev_`. anyOf[1] (Value):
             * string. Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "payment_review_id"?: ((string) | (null));
            /**
             * A snapshot of the payment as it was when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewPaymentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null. anyOf[1] (Value): string. The decision being
             * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
             * "expire", null. anyOf[2] (Value): null.
             */
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. anyOf[1] (Value): string. The refund created when the payment was declined.
             * It can be set while status is resolving, before the refund finishes and the review
             * closes. `null` when no refund exists for the review, including after a decline that
             * needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             * anyOf[2] (Value): null.
             */
            "refund_id"?: ((string) | (null));
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. anyOf[1] (Value): string. RFC3339 timestamp.
             * `null` when nobody has started approving or declining the review and Flint hasn't
             * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "resolution_started_at"?: ((string) | (null));
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * The payment's risk level and score when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewRiskPreviousAttributes}. anyOf[2] (Value): null.
             */
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            /**
             * Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
             * anyOf[1] (Value): string. Where the review is in its lifecycle. Value enum: "open",
             * "resolving", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". anyOf[1] (Value): Array of string. Lifecycle actions
             * accepted in the current stored review state. An action remains listed while it is
             * processing or can be repeated without changing the result. [] enum: "approve",
             * "decline". anyOf[1][] (Value): string. Value enum: "approve", "decline". anyOf[2]
             * (Value): null.
             */
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "payment_review.closed". */
    "event_type"?: "payment_review.closed";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `payment_review.closed` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type PaymentReviewClosedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_at (Required): string or null. RFC3339 timestamp. `null`
     * when the review isn't closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.closed_by (Required): {@link ResourceReference} or null. The credential that closed
     * this payment review. Null when Flint closed it. object.closed_by.anyOf[1] (Value): {@link
     * ResourceReference}. A reference to another resource by `resource_type` and `resource_id`.
     * object.closed_by.anyOf[2] (Value): null. object.closed_reason (Required): string or null.
     * How the review was resolved. `null` when the review isn't closed. Value enum: "approved",
     * "declined", "refunded", "disputed", "payment_canceled", "expired", null. object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string or null. ID of the customer the payment was made for.
     * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * object.ip_address (Required): string or null. The buyer's IP address recorded for the
     * payment when it was confirmed. `null` when no buyer IP address was supplied for the payment.
     * object.last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null.
     * The most recent resolution attempt that failed. Set when a decline's refund failed and the
     * review reopened. Null when no attempt has failed. object.last_resolution_failure.anyOf[1]
     * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
     * refund, with the `refund_id` and when it failed. object.last_resolution_failure.anyOf[2]
     * (Value): null. object.matched_risk_rule_id (Required): string. ID of the risk rule with the
     * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * object.opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.opened_reason (Required): string. Why Flint opened the
     * review. Value enum: "rule". object.order (Optional): {@link ExpandedOrderSummary} or null.
     * Present only when `expand` includes `order`; `null` when expanded and there is no related
     * order. object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
     * fields, including status, payment and refund status, and pricing and settlement amounts,
     * returned when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id
     * (Required): string or null. ID of the order the payment belongs to. `null` when the payment
     * doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.payment_flow
     * (Required): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". object.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummary} or null. Present only when `expand` includes `payment_intent`;
     * `null` when expanded and there is no related payment intent. object.payment_intent.anyOf[1]
     * (Value): {@link ExpandedPaymentIntentSummary}. A payment intent's summary fields, including
     * amount, status, and capture method, returned when the payment intent is expanded.
     * object.payment_intent.anyOf[2] (Value): null. object.payment_intent_id (Required): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * object.payment_review_id (Required): string. Unique identifier for this payment review,
     * prefixed `rev_`. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6". object.payment_summary
     * (Required): {@link PaymentReviewPaymentSummary}. A snapshot of the payment as it was when
     * the review opened. The payment details shown on a review: amount, capture method,
     * authorization expiry, card brand and last four digits, and buyer email.
     * object.pending_action (Required): string or null. The decision being carried out. `null`
     * when status isn't resolving. Value enum: "approve", "decline", "expire", null.
     * object.refund_id (Required): string or null. The refund created when the payment was
     * declined. It can be set while status is resolving, before the refund finishes and the review
     * closes. `null` when no refund exists for the review, including after a decline that needed
     * none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     * object.refunded_money (Required): {@link MoneyValue} or null. Refunded amount for this
     * review. Null when no refund is recorded. object.refunded_money.anyOf[1] (Value): {@link
     * MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. object.refunded_money.anyOf[2] (Value): null. object.resolution_started_at (Required):
     * string or null. RFC3339 timestamp. `null` when nobody has started approving or declining the
     * review and Flint hasn't started expiring it. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.resolution_started_by (Required): {@link ResourceReference}
     * or null. The credential that started resolving this payment review, retained after closure.
     * Null when no resolution has started or Flint started it.
     * object.resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
     * another resource by `resource_type` and `resource_id`. object.resolution_started_by.anyOf[2]
     * (Value): null. object.risk (Required): {@link PaymentReviewRisk}. The payment's risk level
     * and score when the review opened. The risk assessment shown on a review: a `level` and, when
     * available, a numeric `score`. object.status (Required): string. Where the review is in its
     * lifecycle. Value enum: "open", "resolving", "closed". object.supported_actions (Required):
     * Array of string. Lifecycle actions accepted in the current stored review state. An action
     * remains listed while it is processing or can be repeated without changing the result. []
     * enum: "approve", "decline". object.supported_actions[] (Value): string. Value enum:
     * "approve", "decline". object.updated_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.closed_at (Optional): string or null. RFC3339
     * timestamp. `null` when the review isn't closed. previous_attributes.closed_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. `null` when the review isn't closed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.closed_at.anyOf[2] (Value): null.
     * previous_attributes.closed_by (Optional): {@link ResourceReferencePreviousAttributes} or
     * null. The credential that closed this payment review. Null when Flint closed it.
     * previous_attributes.closed_by.anyOf[1] (Value): {@link ResourceReferencePreviousAttributes}.
     * previous_attributes.closed_by.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. How the review was resolved. `null` when the review isn't
     * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
     * "expired", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the review
     * was resolved. `null` when the review isn't closed. Value enum: "approved", "declined",
     * "refunded", "disputed", "payment_canceled", "expired", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer the
     * payment was made for. `null` when the payment has no customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. ID of the customer the payment was
     * made for. `null` when the payment has no customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.ip_address (Optional): string or null. The buyer's IP address recorded
     * for the payment when it was confirmed. `null` when no buyer IP address was supplied for the
     * payment. previous_attributes.ip_address.anyOf[1] (Value): string. The buyer's IP address
     * recorded for the payment when it was confirmed. `null` when no buyer IP address was supplied
     * for the payment. previous_attributes.ip_address.anyOf[2] (Value): null.
     * previous_attributes.last_resolution_failure (Optional): {@link
     * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
     * attempt that failed. Set when a decline's refund failed and the review reopened. Null when
     * no attempt has failed. previous_attributes.last_resolution_failure.anyOf[1] (Value): {@link
     * PaymentReviewResolutionFailurePreviousAttributes}.
     * previous_attributes.last_resolution_failure.anyOf[2] (Value): null.
     * previous_attributes.matched_risk_rule_id (Optional): string or null. ID of the risk rule
     * with the review action that opened this review.
     * previous_attributes.matched_risk_rule_id.anyOf[1] (Value): string. ID of the risk rule with
     * the review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * previous_attributes.matched_risk_rule_id.anyOf[2] (Value): null.
     * previous_attributes.opened_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.opened_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.opened_at.anyOf[2] (Value):
     * null. previous_attributes.opened_reason (Optional): string or null. Why Flint opened the
     * review. Value enum: "rule". previous_attributes.opened_reason.anyOf[1] (Value): string. Why
     * Flint opened the review. Value enum: "rule". previous_attributes.opened_reason.anyOf[2]
     * (Value): null. previous_attributes.order (Optional): {@link
     * ExpandedOrderSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
     * belong to an order. previous_attributes.order_id.anyOf[1] (Value): string. ID of the order
     * the payment belongs to. `null` when the payment doesn't belong to an order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.payment_flow (Optional): string or null. How the reviewed payment was
     * started. Value enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
     * "subscription_renewal", "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[1]
     * (Value): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[2] (Value): null.
     * previous_attributes.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_intent`; `null` when expanded and there is no related payment intent.
     * previous_attributes.payment_intent.anyOf[1] (Value): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes}. previous_attributes.payment_intent.anyOf[2]
     * (Value): null. previous_attributes.payment_intent_id (Optional): string or null. ID of the
     * payment intent under review. previous_attributes.payment_intent_id.anyOf[1] (Value): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_id.anyOf[2] (Value): null.
     * previous_attributes.payment_review_id (Optional): string or null. Unique identifier for this
     * payment review, prefixed `rev_`. previous_attributes.payment_review_id.anyOf[1] (Value):
     * string. Unique identifier for this payment review, prefixed `rev_`. Example:
     * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". previous_attributes.payment_review_id.anyOf[2] (Value):
     * null. previous_attributes.payment_summary (Optional): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes} or null. A snapshot of the payment as it was
     * when the review opened. previous_attributes.payment_summary.anyOf[1] (Value): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes}. previous_attributes.payment_summary.anyOf[2]
     * (Value): null. previous_attributes.pending_action (Optional): string or null. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[1] (Value): string. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[2] (Value): null.
     * previous_attributes.refund_id (Optional): string or null. The refund created when the
     * payment was declined. It can be set while status is resolving, before the refund finishes
     * and the review closes. `null` when no refund exists for the review, including after a
     * decline that needed none or when the review is open. previous_attributes.refund_id.anyOf[1]
     * (Value): string. The refund created when the payment was declined. It can be set while
     * status is resolving, before the refund finishes and the review closes. `null` when no refund
     * exists for the review, including after a decline that needed none or when the review is
     * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_id.anyOf[2]
     * (Value): null. previous_attributes.refunded_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no refund
     * is recorded. previous_attributes.refunded_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.refunded_money.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_at (Optional): string or null. RFC3339 timestamp.
     * `null` when nobody has started approving or declining the review and Flint hasn't started
     * expiring it. previous_attributes.resolution_started_at.anyOf[1] (Value): string. RFC3339
     * timestamp. `null` when nobody has started approving or declining the review and Flint hasn't
     * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.resolution_started_at.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_by (Optional): {@link
     * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
     * payment review, retained after closure. Null when no resolution has started or Flint started
     * it. previous_attributes.resolution_started_by.anyOf[1] (Value): {@link
     * ResourceReferencePreviousAttributes}. previous_attributes.resolution_started_by.anyOf[2]
     * (Value): null. previous_attributes.risk (Optional): {@link
     * PaymentReviewRiskPreviousAttributes} or null. The payment's risk level and score when the
     * review opened. previous_attributes.risk.anyOf[1] (Value): {@link
     * PaymentReviewRiskPreviousAttributes}. previous_attributes.risk.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Where the review is in its lifecycle.
     * Value enum: "open", "resolving", "closed". previous_attributes.status.anyOf[1] (Value):
     * string. Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Lifecycle actions accepted in the current stored review
     * state. An action remains listed while it is processing or can be repeated without changing
     * the result. [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions accepted in the current stored review state. An
     * action remains listed while it is processing or can be repeated without changing the result.
     * [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "approve", "decline". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. closed_at
         * (Required): string or null. RFC3339 timestamp. `null` when the review isn't closed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". closed_by (Required): {@link
         * ResourceReference} or null. The credential that closed this payment review. Null when
         * Flint closed it. closed_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
         * another resource by `resource_type` and `resource_id`. closed_by.anyOf[2] (Value): null.
         * closed_reason (Required): string or null. How the review was resolved. `null` when the
         * review isn't closed. Value enum: "approved", "declined", "refunded", "disputed",
         * "payment_canceled", "expired", null. customer (Optional): {@link
         * ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`; `null`
         * when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string or null. ID of the customer the payment was made for. `null` when the
         * payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". ip_address
         * (Required): string or null. The buyer's IP address recorded for the payment when it was
         * confirmed. `null` when no buyer IP address was supplied for the payment.
         * last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null. The
         * most recent resolution attempt that failed. Set when a decline's refund failed and the
         * review reopened. Null when no attempt has failed. last_resolution_failure.anyOf[1]
         * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
         * refund, with the `refund_id` and when it failed. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Required): string. ID of the risk rule with the
         * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
         * opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". opened_reason (Required): string. Why Flint opened the review.
         * Value enum: "rule". order (Optional): {@link ExpandedOrderSummary} or null. Present only
         * when `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
         * including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
         * belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". payment_flow (Required):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_intent (Optional): {@link ExpandedPaymentIntentSummary} or null. Present
         * only when `expand` includes `payment_intent`; `null` when expanded and there is no
         * related payment intent. payment_intent.anyOf[1] (Value): {@link
         * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
         * status, and capture method, returned when the payment intent is expanded.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Required): string. ID of the
         * payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". payment_review_id
         * (Required): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_summary (Required): {@link
         * PaymentReviewPaymentSummary}. A snapshot of the payment as it was when the review
         * opened. The payment details shown on a review: amount, capture method, authorization
         * expiry, card brand and last four digits, and buyer email. pending_action (Required):
         * string or null. The decision being carried out. `null` when status isn't resolving.
         * Value enum: "approve", "decline", "expire", null. refund_id (Required): string or null.
         * The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refunded_money (Required): {@link
         * MoneyValue} or null. Refunded amount for this review. Null when no refund is recorded.
         * refunded_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. refunded_money.anyOf[2] (Value):
         * null. resolution_started_at (Required): string or null. RFC3339 timestamp. `null` when
         * nobody has started approving or declining the review and Flint hasn't started expiring
         * it. Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_by
         * (Required): {@link ResourceReference} or null. The credential that started resolving
         * this payment review, retained after closure. Null when no resolution has started or
         * Flint started it. resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A
         * reference to another resource by `resource_type` and `resource_id`.
         * resolution_started_by.anyOf[2] (Value): null. risk (Required): {@link
         * PaymentReviewRisk}. The payment's risk level and score when the review opened. The risk
         * assessment shown on a review: a `level` and, when available, a numeric `score`. status
         * (Required): string. Where the review is in its lifecycle. Value enum: "open",
         * "resolving", "closed". supported_actions (Required): Array of string. Lifecycle actions
         * accepted in the current stored review state. An action remains listed while it is
         * processing or can be repeated without changing the result. [] enum: "approve",
         * "decline". supported_actions[] (Value): string. Value enum: "approve", "decline".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "closed_at": string | null;
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReference}. A reference to another resource by
             * `resource_type` and `resource_id`. anyOf[2] (Value): null.
             */
            "closed_by": ((ResourceReference) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             */
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment.
             */
            "ip_address": string | null;
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailure}. A failed attempt to resolve a review by refund,
             * with the `refund_id` and when it failed. anyOf[2] (Value): null.
             */
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. Example:
             * "rule_01KEZF7C00FWGAQJXXA8CRA319".
             */
            "matched_risk_rule_id": string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "opened_at": string;
            /** Why Flint opened the review. Value enum: "rule". */
            "opened_reason": "rule" | (string & {});
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
             * fields, including status, payment and refund status, and pricing and settlement
             * amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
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
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
             * status, and capture method, returned when the payment intent is expanded. anyOf[2]
             * (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            /** ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
            "payment_intent_id": string;
            /**
             * Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
             */
            "payment_review_id": string;
            /**
             * A snapshot of the payment as it was when the review opened. The payment details
             * shown on a review: amount, capture method, authorization expiry, card brand and last
             * four digits, and buyer email.
             */
            "payment_summary": PaymentReviewPaymentSummary;
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null.
             */
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             */
            "refund_id": string | null;
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code. anyOf[2] (Value): null.
             */
            "refunded_money": ((MoneyValue) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "resolution_started_at": string | null;
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReference}. A reference to another resource by `resource_type` and
             * `resource_id`. anyOf[2] (Value): null.
             */
            "resolution_started_by": ((ResourceReference) | (null));
            /**
             * The payment's risk level and score when the review opened. The risk assessment shown
             * on a review: a `level` and, when available, a numeric `score`.
             */
            "risk": PaymentReviewRisk;
            /** Where the review is in its lifecycle. Value enum: "open", "resolving", "closed". */
            "status": "open" | "resolving" | "closed" | (string & {});
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". [] (Value): string. Value enum: "approve", "decline".
             */
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_at (Optional): string or null. RFC3339
         * timestamp. `null` when the review isn't closed. closed_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that closed this payment
         * review. Null when Flint closed it. closed_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. closed_by.anyOf[2] (Value): null. closed_reason
         * (Optional): string or null. How the review was resolved. `null` when the review isn't
         * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
         * "expired", null. closed_reason.anyOf[1] (Value): string. How the review was resolved.
         * `null` when the review isn't closed. Value enum: "approved", "declined", "refunded",
         * "disputed", "payment_canceled", "expired", null. closed_reason.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. ID of the
         * customer the payment was made for. `null` when the payment has no customer.
         * customer_id.anyOf[1] (Value): string. ID of the customer the payment was made for.
         * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. ip_address (Optional): string or null. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[1] (Value): string. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[2] (Value): null.
         * last_resolution_failure (Optional): {@link
         * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
         * attempt that failed. Set when a decline's refund failed and the review reopened. Null
         * when no attempt has failed. last_resolution_failure.anyOf[1] (Value): {@link
         * PaymentReviewResolutionFailurePreviousAttributes}. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Optional): string or null. ID of the risk rule with
         * the review action that opened this review. matched_risk_rule_id.anyOf[1] (Value):
         * string. ID of the risk rule with the review action that opened this review. Example:
         * "rule_01KEZF7C00FWGAQJXXA8CRA319". matched_risk_rule_id.anyOf[2] (Value): null.
         * opened_at (Optional): string or null. RFC3339 timestamp. opened_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * opened_at.anyOf[2] (Value): null. opened_reason (Optional): string or null. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[1] (Value): string. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Present only when
         * `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2]
         * (Value): null. order_id (Optional): string or null. ID of the order the payment belongs
         * to. `null` when the payment doesn't belong to an order. order_id.anyOf[1] (Value):
         * string. ID of the order the payment belongs to. `null` when the payment doesn't belong
         * to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null.
         * payment_flow (Optional): string or null. How the reviewed payment was started. Value
         * enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
         * "subscription_renewal", "virtual_terminal", "api". payment_flow.anyOf[1] (Value):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_flow.anyOf[2] (Value): null. payment_intent (Optional): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `payment_intent`; `null` when expanded and there is no related payment intent.
         * payment_intent.anyOf[1] (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Optional): string or null. ID
         * of the payment intent under review. payment_intent_id.anyOf[1] (Value): string. ID of
         * the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
         * payment_intent_id.anyOf[2] (Value): null. payment_review_id (Optional): string or null.
         * Unique identifier for this payment review, prefixed `rev_`. payment_review_id.anyOf[1]
         * (Value): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_review_id.anyOf[2] (Value): null.
         * payment_summary (Optional): {@link PaymentReviewPaymentSummaryPreviousAttributes} or
         * null. A snapshot of the payment as it was when the review opened.
         * payment_summary.anyOf[1] (Value): {@link PaymentReviewPaymentSummaryPreviousAttributes}.
         * payment_summary.anyOf[2] (Value): null. pending_action (Optional): string or null. The
         * decision being carried out. `null` when status isn't resolving. Value enum: "approve",
         * "decline", "expire", null. pending_action.anyOf[1] (Value): string. The decision being
         * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
         * "expire", null. pending_action.anyOf[2] (Value): null. refund_id (Optional): string or
         * null. The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. refund_id.anyOf[1] (Value): string. The refund created when the payment was
         * declined. It can be set while status is resolving, before the refund finishes and the
         * review closes. `null` when no refund exists for the review, including after a decline
         * that needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
         * refund_id.anyOf[2] (Value): null. refunded_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no
         * refund is recorded. refunded_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. refunded_money.anyOf[2] (Value): null.
         * resolution_started_at (Optional): string or null. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * resolution_started_at.anyOf[1] (Value): string. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_at.anyOf[2]
         * (Value): null. resolution_started_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
         * payment review, retained after closure. Null when no resolution has started or Flint
         * started it. resolution_started_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. resolution_started_by.anyOf[2] (Value): null. risk
         * (Optional): {@link PaymentReviewRiskPreviousAttributes} or null. The payment's risk
         * level and score when the review opened. risk.anyOf[1] (Value): {@link
         * PaymentReviewRiskPreviousAttributes}. risk.anyOf[2] (Value): null. status (Optional):
         * string or null. Where the review is in its lifecycle. Value enum: "open", "resolving",
         * "closed". status.anyOf[1] (Value): string. Where the review is in its lifecycle. Value
         * enum: "open", "resolving", "closed". status.anyOf[2] (Value): null. supported_actions
         * (Optional): Array of string or null. Lifecycle actions accepted in the current stored
         * review state. An action remains listed while it is processing or can be repeated without
         * changing the result. [] enum: "approve", "decline". supported_actions.anyOf[1] (Value):
         * Array of string. Lifecycle actions accepted in the current stored review state. An
         * action remains listed while it is processing or can be repeated without changing the
         * result. [] enum: "approve", "decline". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "approve", "decline". supported_actions.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. anyOf[1] (Value): string.
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             * anyOf[1] (Value): string. How the review was resolved. `null` when the review isn't
             * closed. Value enum: "approved", "declined", "refunded", "disputed",
             * "payment_canceled", "expired", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. anyOf[1] (Value): string. ID of the customer the payment was made for.
             * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             * anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment. anyOf[1] (Value): string. The
             * buyer's IP address recorded for the payment when it was confirmed. `null` when no
             * buyer IP address was supplied for the payment. anyOf[2] (Value): null.
             */
            "ip_address"?: ((string) | (null));
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailurePreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. anyOf[1]
             * (Value): string. ID of the risk rule with the review action that opened this review.
             * Example: "rule_01KEZF7C00FWGAQJXXA8CRA319". anyOf[2] (Value): null.
             */
            "matched_risk_rule_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "opened_at"?: ((string) | (null));
            /**
             * Why Flint opened the review. Value enum: "rule". anyOf[1] (Value): string. Why Flint
             * opened the review. Value enum: "rule". anyOf[2] (Value): null.
             */
            "opened_reason"?: (("rule" | (string & {})) | (null));
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. anyOf[1] (Value): string. ID of the order the payment belongs to. `null` when
             * the payment doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             * anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
             * "virtual_terminal", "api". anyOf[1] (Value): string. How the reviewed payment was
             * started. Value enum: "checkout", "payment_link", "shop", "invoice",
             * "subscription_initial", "subscription_renewal", "virtual_terminal", "api". anyOf[2]
             * (Value): null.
             */
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            /**
             * ID of the payment intent under review. anyOf[1] (Value): string. ID of the payment
             * intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value):
             * null.
             */
            "payment_intent_id"?: ((string) | (null));
            /**
             * Unique identifier for this payment review, prefixed `rev_`. anyOf[1] (Value):
             * string. Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "payment_review_id"?: ((string) | (null));
            /**
             * A snapshot of the payment as it was when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewPaymentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null. anyOf[1] (Value): string. The decision being
             * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
             * "expire", null. anyOf[2] (Value): null.
             */
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. anyOf[1] (Value): string. The refund created when the payment was declined.
             * It can be set while status is resolving, before the refund finishes and the review
             * closes. `null` when no refund exists for the review, including after a decline that
             * needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             * anyOf[2] (Value): null.
             */
            "refund_id"?: ((string) | (null));
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. anyOf[1] (Value): string. RFC3339 timestamp.
             * `null` when nobody has started approving or declining the review and Flint hasn't
             * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "resolution_started_at"?: ((string) | (null));
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * The payment's risk level and score when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewRiskPreviousAttributes}. anyOf[2] (Value): null.
             */
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            /**
             * Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
             * anyOf[1] (Value): string. Where the review is in its lifecycle. Value enum: "open",
             * "resolving", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". anyOf[1] (Value): Array of string. Lifecycle actions
             * accepted in the current stored review state. An action remains listed while it is
             * processing or can be repeated without changing the result. [] enum: "approve",
             * "decline". anyOf[1][] (Value): string. Value enum: "approve", "decline". anyOf[2]
             * (Value): null.
             */
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "payment_review.closed". */
    "event_type"?: "payment_review.closed";
});
/** A page of `PaymentReview` objects. */
export type PaymentReviewListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * PaymentReview}. A payment review requiring a merchant decision.
     */
    "data": Array<PaymentReview>;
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
export type PaymentReviewOpenedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_at": string | null;
            "closed_by": ((ResourceReference) | (null));
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "ip_address": string | null;
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            "matched_risk_rule_id": string;
            "opened_at": string;
            "opened_reason": "rule" | (string & {});
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "payment_flow": "checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {});
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            "payment_intent_id": string;
            "payment_review_id": string;
            "payment_summary": PaymentReviewPaymentSummary;
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            "refund_id": string | null;
            "refunded_money": ((MoneyValue) | (null));
            "resolution_started_at": string | null;
            "resolution_started_by": ((ResourceReference) | (null));
            "risk": PaymentReviewRisk;
            "status": "open" | "resolving" | "closed" | (string & {});
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            "updated_at": string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_at"?: ((string) | (null));
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "ip_address"?: ((string) | (null));
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            "matched_risk_rule_id"?: ((string) | (null));
            "opened_at"?: ((string) | (null));
            "opened_reason"?: (("rule" | (string & {})) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            "payment_intent_id"?: ((string) | (null));
            "payment_review_id"?: ((string) | (null));
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            "refund_id"?: ((string) | (null));
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            "resolution_started_at"?: ((string) | (null));
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "payment_review.opened";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_at": string | null;
            "closed_by": ((ResourceReference) | (null));
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "ip_address": string | null;
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            "matched_risk_rule_id": string;
            "opened_at": string;
            "opened_reason": "rule" | (string & {});
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "payment_flow": "checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {});
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            "payment_intent_id": string;
            "payment_review_id": string;
            "payment_summary": PaymentReviewPaymentSummary;
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            "refund_id": string | null;
            "refunded_money": ((MoneyValue) | (null));
            "resolution_started_at": string | null;
            "resolution_started_by": ((ResourceReference) | (null));
            "risk": PaymentReviewRisk;
            "status": "open" | "resolving" | "closed" | (string & {});
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            "updated_at": string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_at"?: ((string) | (null));
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "ip_address"?: ((string) | (null));
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            "matched_risk_rule_id"?: ((string) | (null));
            "opened_at"?: ((string) | (null));
            "opened_reason"?: (("rule" | (string & {})) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            "payment_intent_id"?: ((string) | (null));
            "payment_review_id"?: ((string) | (null));
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            "refund_id"?: ((string) | (null));
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            "resolution_started_at"?: ((string) | (null));
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "payment_review.opened";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "payment_review.opened";
});
/**
 * The `payment_review.opened` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type PaymentReviewOpenedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_at (Required): string or null. RFC3339 timestamp. `null`
     * when the review isn't closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.closed_by (Required): {@link ResourceReference} or null. The credential that closed
     * this payment review. Null when Flint closed it. object.closed_by.anyOf[1] (Value): {@link
     * ResourceReference}. A reference to another resource by `resource_type` and `resource_id`.
     * object.closed_by.anyOf[2] (Value): null. object.closed_reason (Required): string or null.
     * How the review was resolved. `null` when the review isn't closed. Value enum: "approved",
     * "declined", "refunded", "disputed", "payment_canceled", "expired", null. object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string or null. ID of the customer the payment was made for.
     * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * object.ip_address (Required): string or null. The buyer's IP address recorded for the
     * payment when it was confirmed. `null` when no buyer IP address was supplied for the payment.
     * object.last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null.
     * The most recent resolution attempt that failed. Set when a decline's refund failed and the
     * review reopened. Null when no attempt has failed. object.last_resolution_failure.anyOf[1]
     * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
     * refund, with the `refund_id` and when it failed. object.last_resolution_failure.anyOf[2]
     * (Value): null. object.matched_risk_rule_id (Required): string. ID of the risk rule with the
     * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * object.opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.opened_reason (Required): string. Why Flint opened the
     * review. Value enum: "rule". object.order (Optional): {@link ExpandedOrderSummary} or null.
     * Present only when `expand` includes `order`; `null` when expanded and there is no related
     * order. object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
     * fields, including status, payment and refund status, and pricing and settlement amounts,
     * returned when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id
     * (Required): string or null. ID of the order the payment belongs to. `null` when the payment
     * doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.payment_flow
     * (Required): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". object.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummary} or null. Present only when `expand` includes `payment_intent`;
     * `null` when expanded and there is no related payment intent. object.payment_intent.anyOf[1]
     * (Value): {@link ExpandedPaymentIntentSummary}. A payment intent's summary fields, including
     * amount, status, and capture method, returned when the payment intent is expanded.
     * object.payment_intent.anyOf[2] (Value): null. object.payment_intent_id (Required): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * object.payment_review_id (Required): string. Unique identifier for this payment review,
     * prefixed `rev_`. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6". object.payment_summary
     * (Required): {@link PaymentReviewPaymentSummary}. A snapshot of the payment as it was when
     * the review opened. The payment details shown on a review: amount, capture method,
     * authorization expiry, card brand and last four digits, and buyer email.
     * object.pending_action (Required): string or null. The decision being carried out. `null`
     * when status isn't resolving. Value enum: "approve", "decline", "expire", null.
     * object.refund_id (Required): string or null. The refund created when the payment was
     * declined. It can be set while status is resolving, before the refund finishes and the review
     * closes. `null` when no refund exists for the review, including after a decline that needed
     * none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     * object.refunded_money (Required): {@link MoneyValue} or null. Refunded amount for this
     * review. Null when no refund is recorded. object.refunded_money.anyOf[1] (Value): {@link
     * MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. object.refunded_money.anyOf[2] (Value): null. object.resolution_started_at (Required):
     * string or null. RFC3339 timestamp. `null` when nobody has started approving or declining the
     * review and Flint hasn't started expiring it. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.resolution_started_by (Required): {@link ResourceReference}
     * or null. The credential that started resolving this payment review, retained after closure.
     * Null when no resolution has started or Flint started it.
     * object.resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
     * another resource by `resource_type` and `resource_id`. object.resolution_started_by.anyOf[2]
     * (Value): null. object.risk (Required): {@link PaymentReviewRisk}. The payment's risk level
     * and score when the review opened. The risk assessment shown on a review: a `level` and, when
     * available, a numeric `score`. object.status (Required): string. Where the review is in its
     * lifecycle. Value enum: "open", "resolving", "closed". object.supported_actions (Required):
     * Array of string. Lifecycle actions accepted in the current stored review state. An action
     * remains listed while it is processing or can be repeated without changing the result. []
     * enum: "approve", "decline". object.supported_actions[] (Value): string. Value enum:
     * "approve", "decline". object.updated_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.closed_at (Optional): string or null. RFC3339
     * timestamp. `null` when the review isn't closed. previous_attributes.closed_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. `null` when the review isn't closed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.closed_at.anyOf[2] (Value): null.
     * previous_attributes.closed_by (Optional): {@link ResourceReferencePreviousAttributes} or
     * null. The credential that closed this payment review. Null when Flint closed it.
     * previous_attributes.closed_by.anyOf[1] (Value): {@link ResourceReferencePreviousAttributes}.
     * previous_attributes.closed_by.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. How the review was resolved. `null` when the review isn't
     * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
     * "expired", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the review
     * was resolved. `null` when the review isn't closed. Value enum: "approved", "declined",
     * "refunded", "disputed", "payment_canceled", "expired", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer the
     * payment was made for. `null` when the payment has no customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. ID of the customer the payment was
     * made for. `null` when the payment has no customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.ip_address (Optional): string or null. The buyer's IP address recorded
     * for the payment when it was confirmed. `null` when no buyer IP address was supplied for the
     * payment. previous_attributes.ip_address.anyOf[1] (Value): string. The buyer's IP address
     * recorded for the payment when it was confirmed. `null` when no buyer IP address was supplied
     * for the payment. previous_attributes.ip_address.anyOf[2] (Value): null.
     * previous_attributes.last_resolution_failure (Optional): {@link
     * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
     * attempt that failed. Set when a decline's refund failed and the review reopened. Null when
     * no attempt has failed. previous_attributes.last_resolution_failure.anyOf[1] (Value): {@link
     * PaymentReviewResolutionFailurePreviousAttributes}.
     * previous_attributes.last_resolution_failure.anyOf[2] (Value): null.
     * previous_attributes.matched_risk_rule_id (Optional): string or null. ID of the risk rule
     * with the review action that opened this review.
     * previous_attributes.matched_risk_rule_id.anyOf[1] (Value): string. ID of the risk rule with
     * the review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * previous_attributes.matched_risk_rule_id.anyOf[2] (Value): null.
     * previous_attributes.opened_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.opened_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.opened_at.anyOf[2] (Value):
     * null. previous_attributes.opened_reason (Optional): string or null. Why Flint opened the
     * review. Value enum: "rule". previous_attributes.opened_reason.anyOf[1] (Value): string. Why
     * Flint opened the review. Value enum: "rule". previous_attributes.opened_reason.anyOf[2]
     * (Value): null. previous_attributes.order (Optional): {@link
     * ExpandedOrderSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
     * belong to an order. previous_attributes.order_id.anyOf[1] (Value): string. ID of the order
     * the payment belongs to. `null` when the payment doesn't belong to an order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.payment_flow (Optional): string or null. How the reviewed payment was
     * started. Value enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
     * "subscription_renewal", "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[1]
     * (Value): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[2] (Value): null.
     * previous_attributes.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_intent`; `null` when expanded and there is no related payment intent.
     * previous_attributes.payment_intent.anyOf[1] (Value): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes}. previous_attributes.payment_intent.anyOf[2]
     * (Value): null. previous_attributes.payment_intent_id (Optional): string or null. ID of the
     * payment intent under review. previous_attributes.payment_intent_id.anyOf[1] (Value): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_id.anyOf[2] (Value): null.
     * previous_attributes.payment_review_id (Optional): string or null. Unique identifier for this
     * payment review, prefixed `rev_`. previous_attributes.payment_review_id.anyOf[1] (Value):
     * string. Unique identifier for this payment review, prefixed `rev_`. Example:
     * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". previous_attributes.payment_review_id.anyOf[2] (Value):
     * null. previous_attributes.payment_summary (Optional): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes} or null. A snapshot of the payment as it was
     * when the review opened. previous_attributes.payment_summary.anyOf[1] (Value): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes}. previous_attributes.payment_summary.anyOf[2]
     * (Value): null. previous_attributes.pending_action (Optional): string or null. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[1] (Value): string. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[2] (Value): null.
     * previous_attributes.refund_id (Optional): string or null. The refund created when the
     * payment was declined. It can be set while status is resolving, before the refund finishes
     * and the review closes. `null` when no refund exists for the review, including after a
     * decline that needed none or when the review is open. previous_attributes.refund_id.anyOf[1]
     * (Value): string. The refund created when the payment was declined. It can be set while
     * status is resolving, before the refund finishes and the review closes. `null` when no refund
     * exists for the review, including after a decline that needed none or when the review is
     * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_id.anyOf[2]
     * (Value): null. previous_attributes.refunded_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no refund
     * is recorded. previous_attributes.refunded_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.refunded_money.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_at (Optional): string or null. RFC3339 timestamp.
     * `null` when nobody has started approving or declining the review and Flint hasn't started
     * expiring it. previous_attributes.resolution_started_at.anyOf[1] (Value): string. RFC3339
     * timestamp. `null` when nobody has started approving or declining the review and Flint hasn't
     * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.resolution_started_at.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_by (Optional): {@link
     * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
     * payment review, retained after closure. Null when no resolution has started or Flint started
     * it. previous_attributes.resolution_started_by.anyOf[1] (Value): {@link
     * ResourceReferencePreviousAttributes}. previous_attributes.resolution_started_by.anyOf[2]
     * (Value): null. previous_attributes.risk (Optional): {@link
     * PaymentReviewRiskPreviousAttributes} or null. The payment's risk level and score when the
     * review opened. previous_attributes.risk.anyOf[1] (Value): {@link
     * PaymentReviewRiskPreviousAttributes}. previous_attributes.risk.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Where the review is in its lifecycle.
     * Value enum: "open", "resolving", "closed". previous_attributes.status.anyOf[1] (Value):
     * string. Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Lifecycle actions accepted in the current stored review
     * state. An action remains listed while it is processing or can be repeated without changing
     * the result. [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions accepted in the current stored review state. An
     * action remains listed while it is processing or can be repeated without changing the result.
     * [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "approve", "decline". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. closed_at
         * (Required): string or null. RFC3339 timestamp. `null` when the review isn't closed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". closed_by (Required): {@link
         * ResourceReference} or null. The credential that closed this payment review. Null when
         * Flint closed it. closed_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
         * another resource by `resource_type` and `resource_id`. closed_by.anyOf[2] (Value): null.
         * closed_reason (Required): string or null. How the review was resolved. `null` when the
         * review isn't closed. Value enum: "approved", "declined", "refunded", "disputed",
         * "payment_canceled", "expired", null. customer (Optional): {@link
         * ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`; `null`
         * when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string or null. ID of the customer the payment was made for. `null` when the
         * payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". ip_address
         * (Required): string or null. The buyer's IP address recorded for the payment when it was
         * confirmed. `null` when no buyer IP address was supplied for the payment.
         * last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null. The
         * most recent resolution attempt that failed. Set when a decline's refund failed and the
         * review reopened. Null when no attempt has failed. last_resolution_failure.anyOf[1]
         * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
         * refund, with the `refund_id` and when it failed. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Required): string. ID of the risk rule with the
         * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
         * opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". opened_reason (Required): string. Why Flint opened the review.
         * Value enum: "rule". order (Optional): {@link ExpandedOrderSummary} or null. Present only
         * when `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
         * including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
         * belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". payment_flow (Required):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_intent (Optional): {@link ExpandedPaymentIntentSummary} or null. Present
         * only when `expand` includes `payment_intent`; `null` when expanded and there is no
         * related payment intent. payment_intent.anyOf[1] (Value): {@link
         * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
         * status, and capture method, returned when the payment intent is expanded.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Required): string. ID of the
         * payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". payment_review_id
         * (Required): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_summary (Required): {@link
         * PaymentReviewPaymentSummary}. A snapshot of the payment as it was when the review
         * opened. The payment details shown on a review: amount, capture method, authorization
         * expiry, card brand and last four digits, and buyer email. pending_action (Required):
         * string or null. The decision being carried out. `null` when status isn't resolving.
         * Value enum: "approve", "decline", "expire", null. refund_id (Required): string or null.
         * The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refunded_money (Required): {@link
         * MoneyValue} or null. Refunded amount for this review. Null when no refund is recorded.
         * refunded_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. refunded_money.anyOf[2] (Value):
         * null. resolution_started_at (Required): string or null. RFC3339 timestamp. `null` when
         * nobody has started approving or declining the review and Flint hasn't started expiring
         * it. Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_by
         * (Required): {@link ResourceReference} or null. The credential that started resolving
         * this payment review, retained after closure. Null when no resolution has started or
         * Flint started it. resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A
         * reference to another resource by `resource_type` and `resource_id`.
         * resolution_started_by.anyOf[2] (Value): null. risk (Required): {@link
         * PaymentReviewRisk}. The payment's risk level and score when the review opened. The risk
         * assessment shown on a review: a `level` and, when available, a numeric `score`. status
         * (Required): string. Where the review is in its lifecycle. Value enum: "open",
         * "resolving", "closed". supported_actions (Required): Array of string. Lifecycle actions
         * accepted in the current stored review state. An action remains listed while it is
         * processing or can be repeated without changing the result. [] enum: "approve",
         * "decline". supported_actions[] (Value): string. Value enum: "approve", "decline".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "closed_at": string | null;
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReference}. A reference to another resource by
             * `resource_type` and `resource_id`. anyOf[2] (Value): null.
             */
            "closed_by": ((ResourceReference) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             */
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment.
             */
            "ip_address": string | null;
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailure}. A failed attempt to resolve a review by refund,
             * with the `refund_id` and when it failed. anyOf[2] (Value): null.
             */
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. Example:
             * "rule_01KEZF7C00FWGAQJXXA8CRA319".
             */
            "matched_risk_rule_id": string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "opened_at": string;
            /** Why Flint opened the review. Value enum: "rule". */
            "opened_reason": "rule" | (string & {});
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
             * fields, including status, payment and refund status, and pricing and settlement
             * amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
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
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
             * status, and capture method, returned when the payment intent is expanded. anyOf[2]
             * (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            /** ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
            "payment_intent_id": string;
            /**
             * Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
             */
            "payment_review_id": string;
            /**
             * A snapshot of the payment as it was when the review opened. The payment details
             * shown on a review: amount, capture method, authorization expiry, card brand and last
             * four digits, and buyer email.
             */
            "payment_summary": PaymentReviewPaymentSummary;
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null.
             */
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             */
            "refund_id": string | null;
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code. anyOf[2] (Value): null.
             */
            "refunded_money": ((MoneyValue) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "resolution_started_at": string | null;
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReference}. A reference to another resource by `resource_type` and
             * `resource_id`. anyOf[2] (Value): null.
             */
            "resolution_started_by": ((ResourceReference) | (null));
            /**
             * The payment's risk level and score when the review opened. The risk assessment shown
             * on a review: a `level` and, when available, a numeric `score`.
             */
            "risk": PaymentReviewRisk;
            /** Where the review is in its lifecycle. Value enum: "open", "resolving", "closed". */
            "status": "open" | "resolving" | "closed" | (string & {});
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". [] (Value): string. Value enum: "approve", "decline".
             */
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_at (Optional): string or null. RFC3339
         * timestamp. `null` when the review isn't closed. closed_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that closed this payment
         * review. Null when Flint closed it. closed_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. closed_by.anyOf[2] (Value): null. closed_reason
         * (Optional): string or null. How the review was resolved. `null` when the review isn't
         * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
         * "expired", null. closed_reason.anyOf[1] (Value): string. How the review was resolved.
         * `null` when the review isn't closed. Value enum: "approved", "declined", "refunded",
         * "disputed", "payment_canceled", "expired", null. closed_reason.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. ID of the
         * customer the payment was made for. `null` when the payment has no customer.
         * customer_id.anyOf[1] (Value): string. ID of the customer the payment was made for.
         * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. ip_address (Optional): string or null. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[1] (Value): string. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[2] (Value): null.
         * last_resolution_failure (Optional): {@link
         * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
         * attempt that failed. Set when a decline's refund failed and the review reopened. Null
         * when no attempt has failed. last_resolution_failure.anyOf[1] (Value): {@link
         * PaymentReviewResolutionFailurePreviousAttributes}. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Optional): string or null. ID of the risk rule with
         * the review action that opened this review. matched_risk_rule_id.anyOf[1] (Value):
         * string. ID of the risk rule with the review action that opened this review. Example:
         * "rule_01KEZF7C00FWGAQJXXA8CRA319". matched_risk_rule_id.anyOf[2] (Value): null.
         * opened_at (Optional): string or null. RFC3339 timestamp. opened_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * opened_at.anyOf[2] (Value): null. opened_reason (Optional): string or null. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[1] (Value): string. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Present only when
         * `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2]
         * (Value): null. order_id (Optional): string or null. ID of the order the payment belongs
         * to. `null` when the payment doesn't belong to an order. order_id.anyOf[1] (Value):
         * string. ID of the order the payment belongs to. `null` when the payment doesn't belong
         * to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null.
         * payment_flow (Optional): string or null. How the reviewed payment was started. Value
         * enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
         * "subscription_renewal", "virtual_terminal", "api". payment_flow.anyOf[1] (Value):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_flow.anyOf[2] (Value): null. payment_intent (Optional): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `payment_intent`; `null` when expanded and there is no related payment intent.
         * payment_intent.anyOf[1] (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Optional): string or null. ID
         * of the payment intent under review. payment_intent_id.anyOf[1] (Value): string. ID of
         * the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
         * payment_intent_id.anyOf[2] (Value): null. payment_review_id (Optional): string or null.
         * Unique identifier for this payment review, prefixed `rev_`. payment_review_id.anyOf[1]
         * (Value): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_review_id.anyOf[2] (Value): null.
         * payment_summary (Optional): {@link PaymentReviewPaymentSummaryPreviousAttributes} or
         * null. A snapshot of the payment as it was when the review opened.
         * payment_summary.anyOf[1] (Value): {@link PaymentReviewPaymentSummaryPreviousAttributes}.
         * payment_summary.anyOf[2] (Value): null. pending_action (Optional): string or null. The
         * decision being carried out. `null` when status isn't resolving. Value enum: "approve",
         * "decline", "expire", null. pending_action.anyOf[1] (Value): string. The decision being
         * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
         * "expire", null. pending_action.anyOf[2] (Value): null. refund_id (Optional): string or
         * null. The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. refund_id.anyOf[1] (Value): string. The refund created when the payment was
         * declined. It can be set while status is resolving, before the refund finishes and the
         * review closes. `null` when no refund exists for the review, including after a decline
         * that needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
         * refund_id.anyOf[2] (Value): null. refunded_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no
         * refund is recorded. refunded_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. refunded_money.anyOf[2] (Value): null.
         * resolution_started_at (Optional): string or null. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * resolution_started_at.anyOf[1] (Value): string. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_at.anyOf[2]
         * (Value): null. resolution_started_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
         * payment review, retained after closure. Null when no resolution has started or Flint
         * started it. resolution_started_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. resolution_started_by.anyOf[2] (Value): null. risk
         * (Optional): {@link PaymentReviewRiskPreviousAttributes} or null. The payment's risk
         * level and score when the review opened. risk.anyOf[1] (Value): {@link
         * PaymentReviewRiskPreviousAttributes}. risk.anyOf[2] (Value): null. status (Optional):
         * string or null. Where the review is in its lifecycle. Value enum: "open", "resolving",
         * "closed". status.anyOf[1] (Value): string. Where the review is in its lifecycle. Value
         * enum: "open", "resolving", "closed". status.anyOf[2] (Value): null. supported_actions
         * (Optional): Array of string or null. Lifecycle actions accepted in the current stored
         * review state. An action remains listed while it is processing or can be repeated without
         * changing the result. [] enum: "approve", "decline". supported_actions.anyOf[1] (Value):
         * Array of string. Lifecycle actions accepted in the current stored review state. An
         * action remains listed while it is processing or can be repeated without changing the
         * result. [] enum: "approve", "decline". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "approve", "decline". supported_actions.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. anyOf[1] (Value): string.
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             * anyOf[1] (Value): string. How the review was resolved. `null` when the review isn't
             * closed. Value enum: "approved", "declined", "refunded", "disputed",
             * "payment_canceled", "expired", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. anyOf[1] (Value): string. ID of the customer the payment was made for.
             * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             * anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment. anyOf[1] (Value): string. The
             * buyer's IP address recorded for the payment when it was confirmed. `null` when no
             * buyer IP address was supplied for the payment. anyOf[2] (Value): null.
             */
            "ip_address"?: ((string) | (null));
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailurePreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. anyOf[1]
             * (Value): string. ID of the risk rule with the review action that opened this review.
             * Example: "rule_01KEZF7C00FWGAQJXXA8CRA319". anyOf[2] (Value): null.
             */
            "matched_risk_rule_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "opened_at"?: ((string) | (null));
            /**
             * Why Flint opened the review. Value enum: "rule". anyOf[1] (Value): string. Why Flint
             * opened the review. Value enum: "rule". anyOf[2] (Value): null.
             */
            "opened_reason"?: (("rule" | (string & {})) | (null));
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. anyOf[1] (Value): string. ID of the order the payment belongs to. `null` when
             * the payment doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             * anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
             * "virtual_terminal", "api". anyOf[1] (Value): string. How the reviewed payment was
             * started. Value enum: "checkout", "payment_link", "shop", "invoice",
             * "subscription_initial", "subscription_renewal", "virtual_terminal", "api". anyOf[2]
             * (Value): null.
             */
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            /**
             * ID of the payment intent under review. anyOf[1] (Value): string. ID of the payment
             * intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value):
             * null.
             */
            "payment_intent_id"?: ((string) | (null));
            /**
             * Unique identifier for this payment review, prefixed `rev_`. anyOf[1] (Value):
             * string. Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "payment_review_id"?: ((string) | (null));
            /**
             * A snapshot of the payment as it was when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewPaymentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null. anyOf[1] (Value): string. The decision being
             * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
             * "expire", null. anyOf[2] (Value): null.
             */
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. anyOf[1] (Value): string. The refund created when the payment was declined.
             * It can be set while status is resolving, before the refund finishes and the review
             * closes. `null` when no refund exists for the review, including after a decline that
             * needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             * anyOf[2] (Value): null.
             */
            "refund_id"?: ((string) | (null));
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. anyOf[1] (Value): string. RFC3339 timestamp.
             * `null` when nobody has started approving or declining the review and Flint hasn't
             * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "resolution_started_at"?: ((string) | (null));
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * The payment's risk level and score when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewRiskPreviousAttributes}. anyOf[2] (Value): null.
             */
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            /**
             * Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
             * anyOf[1] (Value): string. Where the review is in its lifecycle. Value enum: "open",
             * "resolving", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". anyOf[1] (Value): Array of string. Lifecycle actions
             * accepted in the current stored review state. An action remains listed while it is
             * processing or can be repeated without changing the result. [] enum: "approve",
             * "decline". anyOf[1][] (Value): string. Value enum: "approve", "decline". anyOf[2]
             * (Value): null.
             */
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "payment_review.opened". */
    "event_type"?: "payment_review.opened";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `payment_review.opened` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type PaymentReviewOpenedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_at (Required): string or null. RFC3339 timestamp. `null`
     * when the review isn't closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.closed_by (Required): {@link ResourceReference} or null. The credential that closed
     * this payment review. Null when Flint closed it. object.closed_by.anyOf[1] (Value): {@link
     * ResourceReference}. A reference to another resource by `resource_type` and `resource_id`.
     * object.closed_by.anyOf[2] (Value): null. object.closed_reason (Required): string or null.
     * How the review was resolved. `null` when the review isn't closed. Value enum: "approved",
     * "declined", "refunded", "disputed", "payment_canceled", "expired", null. object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string or null. ID of the customer the payment was made for.
     * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * object.ip_address (Required): string or null. The buyer's IP address recorded for the
     * payment when it was confirmed. `null` when no buyer IP address was supplied for the payment.
     * object.last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null.
     * The most recent resolution attempt that failed. Set when a decline's refund failed and the
     * review reopened. Null when no attempt has failed. object.last_resolution_failure.anyOf[1]
     * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
     * refund, with the `refund_id` and when it failed. object.last_resolution_failure.anyOf[2]
     * (Value): null. object.matched_risk_rule_id (Required): string. ID of the risk rule with the
     * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * object.opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.opened_reason (Required): string. Why Flint opened the
     * review. Value enum: "rule". object.order (Optional): {@link ExpandedOrderSummary} or null.
     * Present only when `expand` includes `order`; `null` when expanded and there is no related
     * order. object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
     * fields, including status, payment and refund status, and pricing and settlement amounts,
     * returned when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id
     * (Required): string or null. ID of the order the payment belongs to. `null` when the payment
     * doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.payment_flow
     * (Required): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". object.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummary} or null. Present only when `expand` includes `payment_intent`;
     * `null` when expanded and there is no related payment intent. object.payment_intent.anyOf[1]
     * (Value): {@link ExpandedPaymentIntentSummary}. A payment intent's summary fields, including
     * amount, status, and capture method, returned when the payment intent is expanded.
     * object.payment_intent.anyOf[2] (Value): null. object.payment_intent_id (Required): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * object.payment_review_id (Required): string. Unique identifier for this payment review,
     * prefixed `rev_`. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6". object.payment_summary
     * (Required): {@link PaymentReviewPaymentSummary}. A snapshot of the payment as it was when
     * the review opened. The payment details shown on a review: amount, capture method,
     * authorization expiry, card brand and last four digits, and buyer email.
     * object.pending_action (Required): string or null. The decision being carried out. `null`
     * when status isn't resolving. Value enum: "approve", "decline", "expire", null.
     * object.refund_id (Required): string or null. The refund created when the payment was
     * declined. It can be set while status is resolving, before the refund finishes and the review
     * closes. `null` when no refund exists for the review, including after a decline that needed
     * none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     * object.refunded_money (Required): {@link MoneyValue} or null. Refunded amount for this
     * review. Null when no refund is recorded. object.refunded_money.anyOf[1] (Value): {@link
     * MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. object.refunded_money.anyOf[2] (Value): null. object.resolution_started_at (Required):
     * string or null. RFC3339 timestamp. `null` when nobody has started approving or declining the
     * review and Flint hasn't started expiring it. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.resolution_started_by (Required): {@link ResourceReference}
     * or null. The credential that started resolving this payment review, retained after closure.
     * Null when no resolution has started or Flint started it.
     * object.resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
     * another resource by `resource_type` and `resource_id`. object.resolution_started_by.anyOf[2]
     * (Value): null. object.risk (Required): {@link PaymentReviewRisk}. The payment's risk level
     * and score when the review opened. The risk assessment shown on a review: a `level` and, when
     * available, a numeric `score`. object.status (Required): string. Where the review is in its
     * lifecycle. Value enum: "open", "resolving", "closed". object.supported_actions (Required):
     * Array of string. Lifecycle actions accepted in the current stored review state. An action
     * remains listed while it is processing or can be repeated without changing the result. []
     * enum: "approve", "decline". object.supported_actions[] (Value): string. Value enum:
     * "approve", "decline". object.updated_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.closed_at (Optional): string or null. RFC3339
     * timestamp. `null` when the review isn't closed. previous_attributes.closed_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. `null` when the review isn't closed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.closed_at.anyOf[2] (Value): null.
     * previous_attributes.closed_by (Optional): {@link ResourceReferencePreviousAttributes} or
     * null. The credential that closed this payment review. Null when Flint closed it.
     * previous_attributes.closed_by.anyOf[1] (Value): {@link ResourceReferencePreviousAttributes}.
     * previous_attributes.closed_by.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. How the review was resolved. `null` when the review isn't
     * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
     * "expired", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the review
     * was resolved. `null` when the review isn't closed. Value enum: "approved", "declined",
     * "refunded", "disputed", "payment_canceled", "expired", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer the
     * payment was made for. `null` when the payment has no customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. ID of the customer the payment was
     * made for. `null` when the payment has no customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.ip_address (Optional): string or null. The buyer's IP address recorded
     * for the payment when it was confirmed. `null` when no buyer IP address was supplied for the
     * payment. previous_attributes.ip_address.anyOf[1] (Value): string. The buyer's IP address
     * recorded for the payment when it was confirmed. `null` when no buyer IP address was supplied
     * for the payment. previous_attributes.ip_address.anyOf[2] (Value): null.
     * previous_attributes.last_resolution_failure (Optional): {@link
     * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
     * attempt that failed. Set when a decline's refund failed and the review reopened. Null when
     * no attempt has failed. previous_attributes.last_resolution_failure.anyOf[1] (Value): {@link
     * PaymentReviewResolutionFailurePreviousAttributes}.
     * previous_attributes.last_resolution_failure.anyOf[2] (Value): null.
     * previous_attributes.matched_risk_rule_id (Optional): string or null. ID of the risk rule
     * with the review action that opened this review.
     * previous_attributes.matched_risk_rule_id.anyOf[1] (Value): string. ID of the risk rule with
     * the review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * previous_attributes.matched_risk_rule_id.anyOf[2] (Value): null.
     * previous_attributes.opened_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.opened_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.opened_at.anyOf[2] (Value):
     * null. previous_attributes.opened_reason (Optional): string or null. Why Flint opened the
     * review. Value enum: "rule". previous_attributes.opened_reason.anyOf[1] (Value): string. Why
     * Flint opened the review. Value enum: "rule". previous_attributes.opened_reason.anyOf[2]
     * (Value): null. previous_attributes.order (Optional): {@link
     * ExpandedOrderSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
     * belong to an order. previous_attributes.order_id.anyOf[1] (Value): string. ID of the order
     * the payment belongs to. `null` when the payment doesn't belong to an order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.payment_flow (Optional): string or null. How the reviewed payment was
     * started. Value enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
     * "subscription_renewal", "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[1]
     * (Value): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[2] (Value): null.
     * previous_attributes.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_intent`; `null` when expanded and there is no related payment intent.
     * previous_attributes.payment_intent.anyOf[1] (Value): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes}. previous_attributes.payment_intent.anyOf[2]
     * (Value): null. previous_attributes.payment_intent_id (Optional): string or null. ID of the
     * payment intent under review. previous_attributes.payment_intent_id.anyOf[1] (Value): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_id.anyOf[2] (Value): null.
     * previous_attributes.payment_review_id (Optional): string or null. Unique identifier for this
     * payment review, prefixed `rev_`. previous_attributes.payment_review_id.anyOf[1] (Value):
     * string. Unique identifier for this payment review, prefixed `rev_`. Example:
     * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". previous_attributes.payment_review_id.anyOf[2] (Value):
     * null. previous_attributes.payment_summary (Optional): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes} or null. A snapshot of the payment as it was
     * when the review opened. previous_attributes.payment_summary.anyOf[1] (Value): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes}. previous_attributes.payment_summary.anyOf[2]
     * (Value): null. previous_attributes.pending_action (Optional): string or null. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[1] (Value): string. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[2] (Value): null.
     * previous_attributes.refund_id (Optional): string or null. The refund created when the
     * payment was declined. It can be set while status is resolving, before the refund finishes
     * and the review closes. `null` when no refund exists for the review, including after a
     * decline that needed none or when the review is open. previous_attributes.refund_id.anyOf[1]
     * (Value): string. The refund created when the payment was declined. It can be set while
     * status is resolving, before the refund finishes and the review closes. `null` when no refund
     * exists for the review, including after a decline that needed none or when the review is
     * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_id.anyOf[2]
     * (Value): null. previous_attributes.refunded_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no refund
     * is recorded. previous_attributes.refunded_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.refunded_money.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_at (Optional): string or null. RFC3339 timestamp.
     * `null` when nobody has started approving or declining the review and Flint hasn't started
     * expiring it. previous_attributes.resolution_started_at.anyOf[1] (Value): string. RFC3339
     * timestamp. `null` when nobody has started approving or declining the review and Flint hasn't
     * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.resolution_started_at.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_by (Optional): {@link
     * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
     * payment review, retained after closure. Null when no resolution has started or Flint started
     * it. previous_attributes.resolution_started_by.anyOf[1] (Value): {@link
     * ResourceReferencePreviousAttributes}. previous_attributes.resolution_started_by.anyOf[2]
     * (Value): null. previous_attributes.risk (Optional): {@link
     * PaymentReviewRiskPreviousAttributes} or null. The payment's risk level and score when the
     * review opened. previous_attributes.risk.anyOf[1] (Value): {@link
     * PaymentReviewRiskPreviousAttributes}. previous_attributes.risk.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Where the review is in its lifecycle.
     * Value enum: "open", "resolving", "closed". previous_attributes.status.anyOf[1] (Value):
     * string. Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Lifecycle actions accepted in the current stored review
     * state. An action remains listed while it is processing or can be repeated without changing
     * the result. [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions accepted in the current stored review state. An
     * action remains listed while it is processing or can be repeated without changing the result.
     * [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "approve", "decline". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. closed_at
         * (Required): string or null. RFC3339 timestamp. `null` when the review isn't closed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". closed_by (Required): {@link
         * ResourceReference} or null. The credential that closed this payment review. Null when
         * Flint closed it. closed_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
         * another resource by `resource_type` and `resource_id`. closed_by.anyOf[2] (Value): null.
         * closed_reason (Required): string or null. How the review was resolved. `null` when the
         * review isn't closed. Value enum: "approved", "declined", "refunded", "disputed",
         * "payment_canceled", "expired", null. customer (Optional): {@link
         * ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`; `null`
         * when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string or null. ID of the customer the payment was made for. `null` when the
         * payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". ip_address
         * (Required): string or null. The buyer's IP address recorded for the payment when it was
         * confirmed. `null` when no buyer IP address was supplied for the payment.
         * last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null. The
         * most recent resolution attempt that failed. Set when a decline's refund failed and the
         * review reopened. Null when no attempt has failed. last_resolution_failure.anyOf[1]
         * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
         * refund, with the `refund_id` and when it failed. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Required): string. ID of the risk rule with the
         * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
         * opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". opened_reason (Required): string. Why Flint opened the review.
         * Value enum: "rule". order (Optional): {@link ExpandedOrderSummary} or null. Present only
         * when `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
         * including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
         * belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". payment_flow (Required):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_intent (Optional): {@link ExpandedPaymentIntentSummary} or null. Present
         * only when `expand` includes `payment_intent`; `null` when expanded and there is no
         * related payment intent. payment_intent.anyOf[1] (Value): {@link
         * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
         * status, and capture method, returned when the payment intent is expanded.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Required): string. ID of the
         * payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". payment_review_id
         * (Required): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_summary (Required): {@link
         * PaymentReviewPaymentSummary}. A snapshot of the payment as it was when the review
         * opened. The payment details shown on a review: amount, capture method, authorization
         * expiry, card brand and last four digits, and buyer email. pending_action (Required):
         * string or null. The decision being carried out. `null` when status isn't resolving.
         * Value enum: "approve", "decline", "expire", null. refund_id (Required): string or null.
         * The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refunded_money (Required): {@link
         * MoneyValue} or null. Refunded amount for this review. Null when no refund is recorded.
         * refunded_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. refunded_money.anyOf[2] (Value):
         * null. resolution_started_at (Required): string or null. RFC3339 timestamp. `null` when
         * nobody has started approving or declining the review and Flint hasn't started expiring
         * it. Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_by
         * (Required): {@link ResourceReference} or null. The credential that started resolving
         * this payment review, retained after closure. Null when no resolution has started or
         * Flint started it. resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A
         * reference to another resource by `resource_type` and `resource_id`.
         * resolution_started_by.anyOf[2] (Value): null. risk (Required): {@link
         * PaymentReviewRisk}. The payment's risk level and score when the review opened. The risk
         * assessment shown on a review: a `level` and, when available, a numeric `score`. status
         * (Required): string. Where the review is in its lifecycle. Value enum: "open",
         * "resolving", "closed". supported_actions (Required): Array of string. Lifecycle actions
         * accepted in the current stored review state. An action remains listed while it is
         * processing or can be repeated without changing the result. [] enum: "approve",
         * "decline". supported_actions[] (Value): string. Value enum: "approve", "decline".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "closed_at": string | null;
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReference}. A reference to another resource by
             * `resource_type` and `resource_id`. anyOf[2] (Value): null.
             */
            "closed_by": ((ResourceReference) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             */
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment.
             */
            "ip_address": string | null;
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailure}. A failed attempt to resolve a review by refund,
             * with the `refund_id` and when it failed. anyOf[2] (Value): null.
             */
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. Example:
             * "rule_01KEZF7C00FWGAQJXXA8CRA319".
             */
            "matched_risk_rule_id": string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "opened_at": string;
            /** Why Flint opened the review. Value enum: "rule". */
            "opened_reason": "rule" | (string & {});
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
             * fields, including status, payment and refund status, and pricing and settlement
             * amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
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
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
             * status, and capture method, returned when the payment intent is expanded. anyOf[2]
             * (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            /** ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
            "payment_intent_id": string;
            /**
             * Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
             */
            "payment_review_id": string;
            /**
             * A snapshot of the payment as it was when the review opened. The payment details
             * shown on a review: amount, capture method, authorization expiry, card brand and last
             * four digits, and buyer email.
             */
            "payment_summary": PaymentReviewPaymentSummary;
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null.
             */
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             */
            "refund_id": string | null;
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code. anyOf[2] (Value): null.
             */
            "refunded_money": ((MoneyValue) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "resolution_started_at": string | null;
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReference}. A reference to another resource by `resource_type` and
             * `resource_id`. anyOf[2] (Value): null.
             */
            "resolution_started_by": ((ResourceReference) | (null));
            /**
             * The payment's risk level and score when the review opened. The risk assessment shown
             * on a review: a `level` and, when available, a numeric `score`.
             */
            "risk": PaymentReviewRisk;
            /** Where the review is in its lifecycle. Value enum: "open", "resolving", "closed". */
            "status": "open" | "resolving" | "closed" | (string & {});
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". [] (Value): string. Value enum: "approve", "decline".
             */
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_at (Optional): string or null. RFC3339
         * timestamp. `null` when the review isn't closed. closed_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that closed this payment
         * review. Null when Flint closed it. closed_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. closed_by.anyOf[2] (Value): null. closed_reason
         * (Optional): string or null. How the review was resolved. `null` when the review isn't
         * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
         * "expired", null. closed_reason.anyOf[1] (Value): string. How the review was resolved.
         * `null` when the review isn't closed. Value enum: "approved", "declined", "refunded",
         * "disputed", "payment_canceled", "expired", null. closed_reason.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. ID of the
         * customer the payment was made for. `null` when the payment has no customer.
         * customer_id.anyOf[1] (Value): string. ID of the customer the payment was made for.
         * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. ip_address (Optional): string or null. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[1] (Value): string. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[2] (Value): null.
         * last_resolution_failure (Optional): {@link
         * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
         * attempt that failed. Set when a decline's refund failed and the review reopened. Null
         * when no attempt has failed. last_resolution_failure.anyOf[1] (Value): {@link
         * PaymentReviewResolutionFailurePreviousAttributes}. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Optional): string or null. ID of the risk rule with
         * the review action that opened this review. matched_risk_rule_id.anyOf[1] (Value):
         * string. ID of the risk rule with the review action that opened this review. Example:
         * "rule_01KEZF7C00FWGAQJXXA8CRA319". matched_risk_rule_id.anyOf[2] (Value): null.
         * opened_at (Optional): string or null. RFC3339 timestamp. opened_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * opened_at.anyOf[2] (Value): null. opened_reason (Optional): string or null. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[1] (Value): string. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Present only when
         * `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2]
         * (Value): null. order_id (Optional): string or null. ID of the order the payment belongs
         * to. `null` when the payment doesn't belong to an order. order_id.anyOf[1] (Value):
         * string. ID of the order the payment belongs to. `null` when the payment doesn't belong
         * to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null.
         * payment_flow (Optional): string or null. How the reviewed payment was started. Value
         * enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
         * "subscription_renewal", "virtual_terminal", "api". payment_flow.anyOf[1] (Value):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_flow.anyOf[2] (Value): null. payment_intent (Optional): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `payment_intent`; `null` when expanded and there is no related payment intent.
         * payment_intent.anyOf[1] (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Optional): string or null. ID
         * of the payment intent under review. payment_intent_id.anyOf[1] (Value): string. ID of
         * the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
         * payment_intent_id.anyOf[2] (Value): null. payment_review_id (Optional): string or null.
         * Unique identifier for this payment review, prefixed `rev_`. payment_review_id.anyOf[1]
         * (Value): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_review_id.anyOf[2] (Value): null.
         * payment_summary (Optional): {@link PaymentReviewPaymentSummaryPreviousAttributes} or
         * null. A snapshot of the payment as it was when the review opened.
         * payment_summary.anyOf[1] (Value): {@link PaymentReviewPaymentSummaryPreviousAttributes}.
         * payment_summary.anyOf[2] (Value): null. pending_action (Optional): string or null. The
         * decision being carried out. `null` when status isn't resolving. Value enum: "approve",
         * "decline", "expire", null. pending_action.anyOf[1] (Value): string. The decision being
         * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
         * "expire", null. pending_action.anyOf[2] (Value): null. refund_id (Optional): string or
         * null. The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. refund_id.anyOf[1] (Value): string. The refund created when the payment was
         * declined. It can be set while status is resolving, before the refund finishes and the
         * review closes. `null` when no refund exists for the review, including after a decline
         * that needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
         * refund_id.anyOf[2] (Value): null. refunded_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no
         * refund is recorded. refunded_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. refunded_money.anyOf[2] (Value): null.
         * resolution_started_at (Optional): string or null. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * resolution_started_at.anyOf[1] (Value): string. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_at.anyOf[2]
         * (Value): null. resolution_started_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
         * payment review, retained after closure. Null when no resolution has started or Flint
         * started it. resolution_started_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. resolution_started_by.anyOf[2] (Value): null. risk
         * (Optional): {@link PaymentReviewRiskPreviousAttributes} or null. The payment's risk
         * level and score when the review opened. risk.anyOf[1] (Value): {@link
         * PaymentReviewRiskPreviousAttributes}. risk.anyOf[2] (Value): null. status (Optional):
         * string or null. Where the review is in its lifecycle. Value enum: "open", "resolving",
         * "closed". status.anyOf[1] (Value): string. Where the review is in its lifecycle. Value
         * enum: "open", "resolving", "closed". status.anyOf[2] (Value): null. supported_actions
         * (Optional): Array of string or null. Lifecycle actions accepted in the current stored
         * review state. An action remains listed while it is processing or can be repeated without
         * changing the result. [] enum: "approve", "decline". supported_actions.anyOf[1] (Value):
         * Array of string. Lifecycle actions accepted in the current stored review state. An
         * action remains listed while it is processing or can be repeated without changing the
         * result. [] enum: "approve", "decline". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "approve", "decline". supported_actions.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. anyOf[1] (Value): string.
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             * anyOf[1] (Value): string. How the review was resolved. `null` when the review isn't
             * closed. Value enum: "approved", "declined", "refunded", "disputed",
             * "payment_canceled", "expired", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. anyOf[1] (Value): string. ID of the customer the payment was made for.
             * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             * anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment. anyOf[1] (Value): string. The
             * buyer's IP address recorded for the payment when it was confirmed. `null` when no
             * buyer IP address was supplied for the payment. anyOf[2] (Value): null.
             */
            "ip_address"?: ((string) | (null));
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailurePreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. anyOf[1]
             * (Value): string. ID of the risk rule with the review action that opened this review.
             * Example: "rule_01KEZF7C00FWGAQJXXA8CRA319". anyOf[2] (Value): null.
             */
            "matched_risk_rule_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "opened_at"?: ((string) | (null));
            /**
             * Why Flint opened the review. Value enum: "rule". anyOf[1] (Value): string. Why Flint
             * opened the review. Value enum: "rule". anyOf[2] (Value): null.
             */
            "opened_reason"?: (("rule" | (string & {})) | (null));
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. anyOf[1] (Value): string. ID of the order the payment belongs to. `null` when
             * the payment doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             * anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
             * "virtual_terminal", "api". anyOf[1] (Value): string. How the reviewed payment was
             * started. Value enum: "checkout", "payment_link", "shop", "invoice",
             * "subscription_initial", "subscription_renewal", "virtual_terminal", "api". anyOf[2]
             * (Value): null.
             */
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            /**
             * ID of the payment intent under review. anyOf[1] (Value): string. ID of the payment
             * intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value):
             * null.
             */
            "payment_intent_id"?: ((string) | (null));
            /**
             * Unique identifier for this payment review, prefixed `rev_`. anyOf[1] (Value):
             * string. Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "payment_review_id"?: ((string) | (null));
            /**
             * A snapshot of the payment as it was when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewPaymentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null. anyOf[1] (Value): string. The decision being
             * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
             * "expire", null. anyOf[2] (Value): null.
             */
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. anyOf[1] (Value): string. The refund created when the payment was declined.
             * It can be set while status is resolving, before the refund finishes and the review
             * closes. `null` when no refund exists for the review, including after a decline that
             * needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             * anyOf[2] (Value): null.
             */
            "refund_id"?: ((string) | (null));
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. anyOf[1] (Value): string. RFC3339 timestamp.
             * `null` when nobody has started approving or declining the review and Flint hasn't
             * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "resolution_started_at"?: ((string) | (null));
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * The payment's risk level and score when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewRiskPreviousAttributes}. anyOf[2] (Value): null.
             */
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            /**
             * Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
             * anyOf[1] (Value): string. Where the review is in its lifecycle. Value enum: "open",
             * "resolving", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". anyOf[1] (Value): Array of string. Lifecycle actions
             * accepted in the current stored review state. An action remains listed while it is
             * processing or can be repeated without changing the result. [] enum: "approve",
             * "decline". anyOf[1][] (Value): string. Value enum: "approve", "decline". anyOf[2]
             * (Value): null.
             */
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "payment_review.opened". */
    "event_type"?: "payment_review.opened";
});
/**
 * The payment details shown on a review: amount, capture method, authorization expiry, card brand
 * and last four digits, and buyer email.
 */
export type PaymentReviewPaymentSummary = {
    /**
     * The payment's requested amount when it was confirmed. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * Effective Flint capture deadline: the earlier of the provider capture deadline and any order
     * resource guarantee. `null` when the payment has no authorization deadline. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "authorization_expires_at": string | null;
    /**
     * Whether the payment collects when confirmed or holds the funds for a later capture. Value
     * enum: "automatic", "manual".
     */
    "capture_method": "automatic" | "manual" | (string & {});
    /**
     * The buyer's email address used for screening: the payment's receipt email, or else the email
     * on the payment method, in lowercase. Empty when neither is known.
     */
    "email": string;
    /** Last four digits of the card number. Empty when the payment has no card details. */
    "last4": string;
    /**
     * The card network, as recorded when the payment was confirmed. Value enum: "amex",
     * "discover", "diners", "jcb", "mastercard", "unionpay", "visa".
     */
    "payment_method_brand": "amex" | "discover" | "diners" | "jcb" | "mastercard" | "unionpay" | "visa" | (string & {});
};
export type PaymentReviewPaymentSummaryPreviousAttributes = {
    /**
     * The payment's requested amount when it was confirmed. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Effective Flint capture deadline: the earlier of the provider capture deadline and any order
     * resource guarantee. `null` when the payment has no authorization deadline. anyOf[1] (Value):
     * string. Effective Flint capture deadline: the earlier of the provider capture deadline and
     * any order resource guarantee. `null` when the payment has no authorization deadline. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "authorization_expires_at"?: ((string) | (null));
    /**
     * Whether the payment collects when confirmed or holds the funds for a later capture. Value
     * enum: "automatic", "manual". anyOf[1] (Value): string. Whether the payment collects when
     * confirmed or holds the funds for a later capture. Value enum: "automatic", "manual".
     * anyOf[2] (Value): null.
     */
    "capture_method"?: (("automatic" | "manual" | (string & {})) | (null));
    /**
     * The buyer's email address used for screening: the payment's receipt email, or else the email
     * on the payment method, in lowercase. Empty when neither is known. anyOf[1] (Value): string.
     * The buyer's email address used for screening: the payment's receipt email, or else the email
     * on the payment method, in lowercase. Empty when neither is known. anyOf[2] (Value): null.
     */
    "email"?: ((string) | (null));
    /**
     * Last four digits of the card number. Empty when the payment has no card details. anyOf[1]
     * (Value): string. Last four digits of the card number. Empty when the payment has no card
     * details. anyOf[2] (Value): null.
     */
    "last4"?: ((string) | (null));
    /**
     * The card network, as recorded when the payment was confirmed. Value enum: "amex",
     * "discover", "diners", "jcb", "mastercard", "unionpay", "visa". anyOf[1] (Value): string. The
     * card network, as recorded when the payment was confirmed. Value enum: "amex", "discover",
     * "diners", "jcb", "mastercard", "unionpay", "visa". anyOf[2] (Value): null.
     */
    "payment_method_brand"?: (("amex" | "discover" | "diners" | "jcb" | "mastercard" | "unionpay" | "visa" | (string & {}))
        | (null));
};
export type PaymentReviewReopenedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_at": string | null;
            "closed_by": ((ResourceReference) | (null));
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "ip_address": string | null;
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            "matched_risk_rule_id": string;
            "opened_at": string;
            "opened_reason": "rule" | (string & {});
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "payment_flow": "checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {});
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            "payment_intent_id": string;
            "payment_review_id": string;
            "payment_summary": PaymentReviewPaymentSummary;
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            "refund_id": string | null;
            "refunded_money": ((MoneyValue) | (null));
            "resolution_started_at": string | null;
            "resolution_started_by": ((ResourceReference) | (null));
            "risk": PaymentReviewRisk;
            "status": "open" | "resolving" | "closed" | (string & {});
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            "updated_at": string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_at"?: ((string) | (null));
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "ip_address"?: ((string) | (null));
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            "matched_risk_rule_id"?: ((string) | (null));
            "opened_at"?: ((string) | (null));
            "opened_reason"?: (("rule" | (string & {})) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            "payment_intent_id"?: ((string) | (null));
            "payment_review_id"?: ((string) | (null));
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            "refund_id"?: ((string) | (null));
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            "resolution_started_at"?: ((string) | (null));
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "payment_review.reopened";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "closed_at": string | null;
            "closed_by": ((ResourceReference) | (null));
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            "customer"?: ((ExpandedCustomerSummary) | (null));
            "customer_id": string | null;
            "ip_address": string | null;
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            "matched_risk_rule_id": string;
            "opened_at": string;
            "opened_reason": "rule" | (string & {});
            "order"?: ((ExpandedOrderSummary) | (null));
            "order_id": string | null;
            "payment_flow": "checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {});
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            "payment_intent_id": string;
            "payment_review_id": string;
            "payment_summary": PaymentReviewPaymentSummary;
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            "refund_id": string | null;
            "refunded_money": ((MoneyValue) | (null));
            "resolution_started_at": string | null;
            "resolution_started_by": ((ResourceReference) | (null));
            "risk": PaymentReviewRisk;
            "status": "open" | "resolving" | "closed" | (string & {});
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            "updated_at": string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "closed_at"?: ((string) | (null));
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "ip_address"?: ((string) | (null));
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            "matched_risk_rule_id"?: ((string) | (null));
            "opened_at"?: ((string) | (null));
            "opened_reason"?: (("rule" | (string & {})) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            "payment_intent_id"?: ((string) | (null));
            "payment_review_id"?: ((string) | (null));
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            "refund_id"?: ((string) | (null));
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            "resolution_started_at"?: ((string) | (null));
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            "updated_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "payment_review.reopened";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "payment_review.reopened";
});
/**
 * The `payment_review.reopened` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type PaymentReviewReopenedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_at (Required): string or null. RFC3339 timestamp. `null`
     * when the review isn't closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.closed_by (Required): {@link ResourceReference} or null. The credential that closed
     * this payment review. Null when Flint closed it. object.closed_by.anyOf[1] (Value): {@link
     * ResourceReference}. A reference to another resource by `resource_type` and `resource_id`.
     * object.closed_by.anyOf[2] (Value): null. object.closed_reason (Required): string or null.
     * How the review was resolved. `null` when the review isn't closed. Value enum: "approved",
     * "declined", "refunded", "disputed", "payment_canceled", "expired", null. object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string or null. ID of the customer the payment was made for.
     * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * object.ip_address (Required): string or null. The buyer's IP address recorded for the
     * payment when it was confirmed. `null` when no buyer IP address was supplied for the payment.
     * object.last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null.
     * The most recent resolution attempt that failed. Set when a decline's refund failed and the
     * review reopened. Null when no attempt has failed. object.last_resolution_failure.anyOf[1]
     * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
     * refund, with the `refund_id` and when it failed. object.last_resolution_failure.anyOf[2]
     * (Value): null. object.matched_risk_rule_id (Required): string. ID of the risk rule with the
     * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * object.opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.opened_reason (Required): string. Why Flint opened the
     * review. Value enum: "rule". object.order (Optional): {@link ExpandedOrderSummary} or null.
     * Present only when `expand` includes `order`; `null` when expanded and there is no related
     * order. object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
     * fields, including status, payment and refund status, and pricing and settlement amounts,
     * returned when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id
     * (Required): string or null. ID of the order the payment belongs to. `null` when the payment
     * doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.payment_flow
     * (Required): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". object.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummary} or null. Present only when `expand` includes `payment_intent`;
     * `null` when expanded and there is no related payment intent. object.payment_intent.anyOf[1]
     * (Value): {@link ExpandedPaymentIntentSummary}. A payment intent's summary fields, including
     * amount, status, and capture method, returned when the payment intent is expanded.
     * object.payment_intent.anyOf[2] (Value): null. object.payment_intent_id (Required): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * object.payment_review_id (Required): string. Unique identifier for this payment review,
     * prefixed `rev_`. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6". object.payment_summary
     * (Required): {@link PaymentReviewPaymentSummary}. A snapshot of the payment as it was when
     * the review opened. The payment details shown on a review: amount, capture method,
     * authorization expiry, card brand and last four digits, and buyer email.
     * object.pending_action (Required): string or null. The decision being carried out. `null`
     * when status isn't resolving. Value enum: "approve", "decline", "expire", null.
     * object.refund_id (Required): string or null. The refund created when the payment was
     * declined. It can be set while status is resolving, before the refund finishes and the review
     * closes. `null` when no refund exists for the review, including after a decline that needed
     * none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     * object.refunded_money (Required): {@link MoneyValue} or null. Refunded amount for this
     * review. Null when no refund is recorded. object.refunded_money.anyOf[1] (Value): {@link
     * MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. object.refunded_money.anyOf[2] (Value): null. object.resolution_started_at (Required):
     * string or null. RFC3339 timestamp. `null` when nobody has started approving or declining the
     * review and Flint hasn't started expiring it. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.resolution_started_by (Required): {@link ResourceReference}
     * or null. The credential that started resolving this payment review, retained after closure.
     * Null when no resolution has started or Flint started it.
     * object.resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
     * another resource by `resource_type` and `resource_id`. object.resolution_started_by.anyOf[2]
     * (Value): null. object.risk (Required): {@link PaymentReviewRisk}. The payment's risk level
     * and score when the review opened. The risk assessment shown on a review: a `level` and, when
     * available, a numeric `score`. object.status (Required): string. Where the review is in its
     * lifecycle. Value enum: "open", "resolving", "closed". object.supported_actions (Required):
     * Array of string. Lifecycle actions accepted in the current stored review state. An action
     * remains listed while it is processing or can be repeated without changing the result. []
     * enum: "approve", "decline". object.supported_actions[] (Value): string. Value enum:
     * "approve", "decline". object.updated_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.closed_at (Optional): string or null. RFC3339
     * timestamp. `null` when the review isn't closed. previous_attributes.closed_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. `null` when the review isn't closed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.closed_at.anyOf[2] (Value): null.
     * previous_attributes.closed_by (Optional): {@link ResourceReferencePreviousAttributes} or
     * null. The credential that closed this payment review. Null when Flint closed it.
     * previous_attributes.closed_by.anyOf[1] (Value): {@link ResourceReferencePreviousAttributes}.
     * previous_attributes.closed_by.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. How the review was resolved. `null` when the review isn't
     * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
     * "expired", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the review
     * was resolved. `null` when the review isn't closed. Value enum: "approved", "declined",
     * "refunded", "disputed", "payment_canceled", "expired", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer the
     * payment was made for. `null` when the payment has no customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. ID of the customer the payment was
     * made for. `null` when the payment has no customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.ip_address (Optional): string or null. The buyer's IP address recorded
     * for the payment when it was confirmed. `null` when no buyer IP address was supplied for the
     * payment. previous_attributes.ip_address.anyOf[1] (Value): string. The buyer's IP address
     * recorded for the payment when it was confirmed. `null` when no buyer IP address was supplied
     * for the payment. previous_attributes.ip_address.anyOf[2] (Value): null.
     * previous_attributes.last_resolution_failure (Optional): {@link
     * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
     * attempt that failed. Set when a decline's refund failed and the review reopened. Null when
     * no attempt has failed. previous_attributes.last_resolution_failure.anyOf[1] (Value): {@link
     * PaymentReviewResolutionFailurePreviousAttributes}.
     * previous_attributes.last_resolution_failure.anyOf[2] (Value): null.
     * previous_attributes.matched_risk_rule_id (Optional): string or null. ID of the risk rule
     * with the review action that opened this review.
     * previous_attributes.matched_risk_rule_id.anyOf[1] (Value): string. ID of the risk rule with
     * the review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * previous_attributes.matched_risk_rule_id.anyOf[2] (Value): null.
     * previous_attributes.opened_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.opened_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.opened_at.anyOf[2] (Value):
     * null. previous_attributes.opened_reason (Optional): string or null. Why Flint opened the
     * review. Value enum: "rule". previous_attributes.opened_reason.anyOf[1] (Value): string. Why
     * Flint opened the review. Value enum: "rule". previous_attributes.opened_reason.anyOf[2]
     * (Value): null. previous_attributes.order (Optional): {@link
     * ExpandedOrderSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
     * belong to an order. previous_attributes.order_id.anyOf[1] (Value): string. ID of the order
     * the payment belongs to. `null` when the payment doesn't belong to an order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.payment_flow (Optional): string or null. How the reviewed payment was
     * started. Value enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
     * "subscription_renewal", "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[1]
     * (Value): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[2] (Value): null.
     * previous_attributes.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_intent`; `null` when expanded and there is no related payment intent.
     * previous_attributes.payment_intent.anyOf[1] (Value): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes}. previous_attributes.payment_intent.anyOf[2]
     * (Value): null. previous_attributes.payment_intent_id (Optional): string or null. ID of the
     * payment intent under review. previous_attributes.payment_intent_id.anyOf[1] (Value): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_id.anyOf[2] (Value): null.
     * previous_attributes.payment_review_id (Optional): string or null. Unique identifier for this
     * payment review, prefixed `rev_`. previous_attributes.payment_review_id.anyOf[1] (Value):
     * string. Unique identifier for this payment review, prefixed `rev_`. Example:
     * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". previous_attributes.payment_review_id.anyOf[2] (Value):
     * null. previous_attributes.payment_summary (Optional): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes} or null. A snapshot of the payment as it was
     * when the review opened. previous_attributes.payment_summary.anyOf[1] (Value): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes}. previous_attributes.payment_summary.anyOf[2]
     * (Value): null. previous_attributes.pending_action (Optional): string or null. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[1] (Value): string. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[2] (Value): null.
     * previous_attributes.refund_id (Optional): string or null. The refund created when the
     * payment was declined. It can be set while status is resolving, before the refund finishes
     * and the review closes. `null` when no refund exists for the review, including after a
     * decline that needed none or when the review is open. previous_attributes.refund_id.anyOf[1]
     * (Value): string. The refund created when the payment was declined. It can be set while
     * status is resolving, before the refund finishes and the review closes. `null` when no refund
     * exists for the review, including after a decline that needed none or when the review is
     * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_id.anyOf[2]
     * (Value): null. previous_attributes.refunded_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no refund
     * is recorded. previous_attributes.refunded_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.refunded_money.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_at (Optional): string or null. RFC3339 timestamp.
     * `null` when nobody has started approving or declining the review and Flint hasn't started
     * expiring it. previous_attributes.resolution_started_at.anyOf[1] (Value): string. RFC3339
     * timestamp. `null` when nobody has started approving or declining the review and Flint hasn't
     * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.resolution_started_at.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_by (Optional): {@link
     * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
     * payment review, retained after closure. Null when no resolution has started or Flint started
     * it. previous_attributes.resolution_started_by.anyOf[1] (Value): {@link
     * ResourceReferencePreviousAttributes}. previous_attributes.resolution_started_by.anyOf[2]
     * (Value): null. previous_attributes.risk (Optional): {@link
     * PaymentReviewRiskPreviousAttributes} or null. The payment's risk level and score when the
     * review opened. previous_attributes.risk.anyOf[1] (Value): {@link
     * PaymentReviewRiskPreviousAttributes}. previous_attributes.risk.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Where the review is in its lifecycle.
     * Value enum: "open", "resolving", "closed". previous_attributes.status.anyOf[1] (Value):
     * string. Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Lifecycle actions accepted in the current stored review
     * state. An action remains listed while it is processing or can be repeated without changing
     * the result. [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions accepted in the current stored review state. An
     * action remains listed while it is processing or can be repeated without changing the result.
     * [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "approve", "decline". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. closed_at
         * (Required): string or null. RFC3339 timestamp. `null` when the review isn't closed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". closed_by (Required): {@link
         * ResourceReference} or null. The credential that closed this payment review. Null when
         * Flint closed it. closed_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
         * another resource by `resource_type` and `resource_id`. closed_by.anyOf[2] (Value): null.
         * closed_reason (Required): string or null. How the review was resolved. `null` when the
         * review isn't closed. Value enum: "approved", "declined", "refunded", "disputed",
         * "payment_canceled", "expired", null. customer (Optional): {@link
         * ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`; `null`
         * when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string or null. ID of the customer the payment was made for. `null` when the
         * payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". ip_address
         * (Required): string or null. The buyer's IP address recorded for the payment when it was
         * confirmed. `null` when no buyer IP address was supplied for the payment.
         * last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null. The
         * most recent resolution attempt that failed. Set when a decline's refund failed and the
         * review reopened. Null when no attempt has failed. last_resolution_failure.anyOf[1]
         * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
         * refund, with the `refund_id` and when it failed. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Required): string. ID of the risk rule with the
         * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
         * opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". opened_reason (Required): string. Why Flint opened the review.
         * Value enum: "rule". order (Optional): {@link ExpandedOrderSummary} or null. Present only
         * when `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
         * including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
         * belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". payment_flow (Required):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_intent (Optional): {@link ExpandedPaymentIntentSummary} or null. Present
         * only when `expand` includes `payment_intent`; `null` when expanded and there is no
         * related payment intent. payment_intent.anyOf[1] (Value): {@link
         * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
         * status, and capture method, returned when the payment intent is expanded.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Required): string. ID of the
         * payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". payment_review_id
         * (Required): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_summary (Required): {@link
         * PaymentReviewPaymentSummary}. A snapshot of the payment as it was when the review
         * opened. The payment details shown on a review: amount, capture method, authorization
         * expiry, card brand and last four digits, and buyer email. pending_action (Required):
         * string or null. The decision being carried out. `null` when status isn't resolving.
         * Value enum: "approve", "decline", "expire", null. refund_id (Required): string or null.
         * The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refunded_money (Required): {@link
         * MoneyValue} or null. Refunded amount for this review. Null when no refund is recorded.
         * refunded_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. refunded_money.anyOf[2] (Value):
         * null. resolution_started_at (Required): string or null. RFC3339 timestamp. `null` when
         * nobody has started approving or declining the review and Flint hasn't started expiring
         * it. Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_by
         * (Required): {@link ResourceReference} or null. The credential that started resolving
         * this payment review, retained after closure. Null when no resolution has started or
         * Flint started it. resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A
         * reference to another resource by `resource_type` and `resource_id`.
         * resolution_started_by.anyOf[2] (Value): null. risk (Required): {@link
         * PaymentReviewRisk}. The payment's risk level and score when the review opened. The risk
         * assessment shown on a review: a `level` and, when available, a numeric `score`. status
         * (Required): string. Where the review is in its lifecycle. Value enum: "open",
         * "resolving", "closed". supported_actions (Required): Array of string. Lifecycle actions
         * accepted in the current stored review state. An action remains listed while it is
         * processing or can be repeated without changing the result. [] enum: "approve",
         * "decline". supported_actions[] (Value): string. Value enum: "approve", "decline".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "closed_at": string | null;
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReference}. A reference to another resource by
             * `resource_type` and `resource_id`. anyOf[2] (Value): null.
             */
            "closed_by": ((ResourceReference) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             */
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment.
             */
            "ip_address": string | null;
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailure}. A failed attempt to resolve a review by refund,
             * with the `refund_id` and when it failed. anyOf[2] (Value): null.
             */
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. Example:
             * "rule_01KEZF7C00FWGAQJXXA8CRA319".
             */
            "matched_risk_rule_id": string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "opened_at": string;
            /** Why Flint opened the review. Value enum: "rule". */
            "opened_reason": "rule" | (string & {});
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
             * fields, including status, payment and refund status, and pricing and settlement
             * amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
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
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
             * status, and capture method, returned when the payment intent is expanded. anyOf[2]
             * (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            /** ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
            "payment_intent_id": string;
            /**
             * Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
             */
            "payment_review_id": string;
            /**
             * A snapshot of the payment as it was when the review opened. The payment details
             * shown on a review: amount, capture method, authorization expiry, card brand and last
             * four digits, and buyer email.
             */
            "payment_summary": PaymentReviewPaymentSummary;
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null.
             */
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             */
            "refund_id": string | null;
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code. anyOf[2] (Value): null.
             */
            "refunded_money": ((MoneyValue) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "resolution_started_at": string | null;
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReference}. A reference to another resource by `resource_type` and
             * `resource_id`. anyOf[2] (Value): null.
             */
            "resolution_started_by": ((ResourceReference) | (null));
            /**
             * The payment's risk level and score when the review opened. The risk assessment shown
             * on a review: a `level` and, when available, a numeric `score`.
             */
            "risk": PaymentReviewRisk;
            /** Where the review is in its lifecycle. Value enum: "open", "resolving", "closed". */
            "status": "open" | "resolving" | "closed" | (string & {});
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". [] (Value): string. Value enum: "approve", "decline".
             */
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_at (Optional): string or null. RFC3339
         * timestamp. `null` when the review isn't closed. closed_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that closed this payment
         * review. Null when Flint closed it. closed_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. closed_by.anyOf[2] (Value): null. closed_reason
         * (Optional): string or null. How the review was resolved. `null` when the review isn't
         * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
         * "expired", null. closed_reason.anyOf[1] (Value): string. How the review was resolved.
         * `null` when the review isn't closed. Value enum: "approved", "declined", "refunded",
         * "disputed", "payment_canceled", "expired", null. closed_reason.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. ID of the
         * customer the payment was made for. `null` when the payment has no customer.
         * customer_id.anyOf[1] (Value): string. ID of the customer the payment was made for.
         * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. ip_address (Optional): string or null. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[1] (Value): string. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[2] (Value): null.
         * last_resolution_failure (Optional): {@link
         * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
         * attempt that failed. Set when a decline's refund failed and the review reopened. Null
         * when no attempt has failed. last_resolution_failure.anyOf[1] (Value): {@link
         * PaymentReviewResolutionFailurePreviousAttributes}. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Optional): string or null. ID of the risk rule with
         * the review action that opened this review. matched_risk_rule_id.anyOf[1] (Value):
         * string. ID of the risk rule with the review action that opened this review. Example:
         * "rule_01KEZF7C00FWGAQJXXA8CRA319". matched_risk_rule_id.anyOf[2] (Value): null.
         * opened_at (Optional): string or null. RFC3339 timestamp. opened_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * opened_at.anyOf[2] (Value): null. opened_reason (Optional): string or null. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[1] (Value): string. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Present only when
         * `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2]
         * (Value): null. order_id (Optional): string or null. ID of the order the payment belongs
         * to. `null` when the payment doesn't belong to an order. order_id.anyOf[1] (Value):
         * string. ID of the order the payment belongs to. `null` when the payment doesn't belong
         * to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null.
         * payment_flow (Optional): string or null. How the reviewed payment was started. Value
         * enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
         * "subscription_renewal", "virtual_terminal", "api". payment_flow.anyOf[1] (Value):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_flow.anyOf[2] (Value): null. payment_intent (Optional): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `payment_intent`; `null` when expanded and there is no related payment intent.
         * payment_intent.anyOf[1] (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Optional): string or null. ID
         * of the payment intent under review. payment_intent_id.anyOf[1] (Value): string. ID of
         * the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
         * payment_intent_id.anyOf[2] (Value): null. payment_review_id (Optional): string or null.
         * Unique identifier for this payment review, prefixed `rev_`. payment_review_id.anyOf[1]
         * (Value): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_review_id.anyOf[2] (Value): null.
         * payment_summary (Optional): {@link PaymentReviewPaymentSummaryPreviousAttributes} or
         * null. A snapshot of the payment as it was when the review opened.
         * payment_summary.anyOf[1] (Value): {@link PaymentReviewPaymentSummaryPreviousAttributes}.
         * payment_summary.anyOf[2] (Value): null. pending_action (Optional): string or null. The
         * decision being carried out. `null` when status isn't resolving. Value enum: "approve",
         * "decline", "expire", null. pending_action.anyOf[1] (Value): string. The decision being
         * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
         * "expire", null. pending_action.anyOf[2] (Value): null. refund_id (Optional): string or
         * null. The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. refund_id.anyOf[1] (Value): string. The refund created when the payment was
         * declined. It can be set while status is resolving, before the refund finishes and the
         * review closes. `null` when no refund exists for the review, including after a decline
         * that needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
         * refund_id.anyOf[2] (Value): null. refunded_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no
         * refund is recorded. refunded_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. refunded_money.anyOf[2] (Value): null.
         * resolution_started_at (Optional): string or null. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * resolution_started_at.anyOf[1] (Value): string. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_at.anyOf[2]
         * (Value): null. resolution_started_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
         * payment review, retained after closure. Null when no resolution has started or Flint
         * started it. resolution_started_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. resolution_started_by.anyOf[2] (Value): null. risk
         * (Optional): {@link PaymentReviewRiskPreviousAttributes} or null. The payment's risk
         * level and score when the review opened. risk.anyOf[1] (Value): {@link
         * PaymentReviewRiskPreviousAttributes}. risk.anyOf[2] (Value): null. status (Optional):
         * string or null. Where the review is in its lifecycle. Value enum: "open", "resolving",
         * "closed". status.anyOf[1] (Value): string. Where the review is in its lifecycle. Value
         * enum: "open", "resolving", "closed". status.anyOf[2] (Value): null. supported_actions
         * (Optional): Array of string or null. Lifecycle actions accepted in the current stored
         * review state. An action remains listed while it is processing or can be repeated without
         * changing the result. [] enum: "approve", "decline". supported_actions.anyOf[1] (Value):
         * Array of string. Lifecycle actions accepted in the current stored review state. An
         * action remains listed while it is processing or can be repeated without changing the
         * result. [] enum: "approve", "decline". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "approve", "decline". supported_actions.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. anyOf[1] (Value): string.
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             * anyOf[1] (Value): string. How the review was resolved. `null` when the review isn't
             * closed. Value enum: "approved", "declined", "refunded", "disputed",
             * "payment_canceled", "expired", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. anyOf[1] (Value): string. ID of the customer the payment was made for.
             * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             * anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment. anyOf[1] (Value): string. The
             * buyer's IP address recorded for the payment when it was confirmed. `null` when no
             * buyer IP address was supplied for the payment. anyOf[2] (Value): null.
             */
            "ip_address"?: ((string) | (null));
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailurePreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. anyOf[1]
             * (Value): string. ID of the risk rule with the review action that opened this review.
             * Example: "rule_01KEZF7C00FWGAQJXXA8CRA319". anyOf[2] (Value): null.
             */
            "matched_risk_rule_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "opened_at"?: ((string) | (null));
            /**
             * Why Flint opened the review. Value enum: "rule". anyOf[1] (Value): string. Why Flint
             * opened the review. Value enum: "rule". anyOf[2] (Value): null.
             */
            "opened_reason"?: (("rule" | (string & {})) | (null));
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. anyOf[1] (Value): string. ID of the order the payment belongs to. `null` when
             * the payment doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             * anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
             * "virtual_terminal", "api". anyOf[1] (Value): string. How the reviewed payment was
             * started. Value enum: "checkout", "payment_link", "shop", "invoice",
             * "subscription_initial", "subscription_renewal", "virtual_terminal", "api". anyOf[2]
             * (Value): null.
             */
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            /**
             * ID of the payment intent under review. anyOf[1] (Value): string. ID of the payment
             * intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value):
             * null.
             */
            "payment_intent_id"?: ((string) | (null));
            /**
             * Unique identifier for this payment review, prefixed `rev_`. anyOf[1] (Value):
             * string. Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "payment_review_id"?: ((string) | (null));
            /**
             * A snapshot of the payment as it was when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewPaymentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null. anyOf[1] (Value): string. The decision being
             * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
             * "expire", null. anyOf[2] (Value): null.
             */
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. anyOf[1] (Value): string. The refund created when the payment was declined.
             * It can be set while status is resolving, before the refund finishes and the review
             * closes. `null` when no refund exists for the review, including after a decline that
             * needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             * anyOf[2] (Value): null.
             */
            "refund_id"?: ((string) | (null));
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. anyOf[1] (Value): string. RFC3339 timestamp.
             * `null` when nobody has started approving or declining the review and Flint hasn't
             * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "resolution_started_at"?: ((string) | (null));
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * The payment's risk level and score when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewRiskPreviousAttributes}. anyOf[2] (Value): null.
             */
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            /**
             * Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
             * anyOf[1] (Value): string. Where the review is in its lifecycle. Value enum: "open",
             * "resolving", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". anyOf[1] (Value): Array of string. Lifecycle actions
             * accepted in the current stored review state. An action remains listed while it is
             * processing or can be repeated without changing the result. [] enum: "approve",
             * "decline". anyOf[1][] (Value): string. Value enum: "approve", "decline". anyOf[2]
             * (Value): null.
             */
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "payment_review.reopened". */
    "event_type"?: "payment_review.reopened";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `payment_review.reopened` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type PaymentReviewReopenedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.closed_at (Required): string or null. RFC3339 timestamp. `null`
     * when the review isn't closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.closed_by (Required): {@link ResourceReference} or null. The credential that closed
     * this payment review. Null when Flint closed it. object.closed_by.anyOf[1] (Value): {@link
     * ResourceReference}. A reference to another resource by `resource_type` and `resource_id`.
     * object.closed_by.anyOf[2] (Value): null. object.closed_reason (Required): string or null.
     * How the review was resolved. `null` when the review isn't closed. Value enum: "approved",
     * "declined", "refunded", "disputed", "payment_canceled", "expired", null. object.customer
     * (Optional): {@link ExpandedCustomerSummary} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer. object.customer.anyOf[1]
     * (Value): {@link ExpandedCustomerSummary}. A customer's summary fields, returned in place of
     * a customer ID when the customer is expanded. object.customer.anyOf[2] (Value): null.
     * object.customer_id (Required): string or null. ID of the customer the payment was made for.
     * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * object.ip_address (Required): string or null. The buyer's IP address recorded for the
     * payment when it was confirmed. `null` when no buyer IP address was supplied for the payment.
     * object.last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null.
     * The most recent resolution attempt that failed. Set when a decline's refund failed and the
     * review reopened. Null when no attempt has failed. object.last_resolution_failure.anyOf[1]
     * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
     * refund, with the `refund_id` and when it failed. object.last_resolution_failure.anyOf[2]
     * (Value): null. object.matched_risk_rule_id (Required): string. ID of the risk rule with the
     * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * object.opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.opened_reason (Required): string. Why Flint opened the
     * review. Value enum: "rule". object.order (Optional): {@link ExpandedOrderSummary} or null.
     * Present only when `expand` includes `order`; `null` when expanded and there is no related
     * order. object.order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
     * fields, including status, payment and refund status, and pricing and settlement amounts,
     * returned when the order is expanded. object.order.anyOf[2] (Value): null. object.order_id
     * (Required): string or null. ID of the order the payment belongs to. `null` when the payment
     * doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.payment_flow
     * (Required): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". object.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummary} or null. Present only when `expand` includes `payment_intent`;
     * `null` when expanded and there is no related payment intent. object.payment_intent.anyOf[1]
     * (Value): {@link ExpandedPaymentIntentSummary}. A payment intent's summary fields, including
     * amount, status, and capture method, returned when the payment intent is expanded.
     * object.payment_intent.anyOf[2] (Value): null. object.payment_intent_id (Required): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * object.payment_review_id (Required): string. Unique identifier for this payment review,
     * prefixed `rev_`. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6". object.payment_summary
     * (Required): {@link PaymentReviewPaymentSummary}. A snapshot of the payment as it was when
     * the review opened. The payment details shown on a review: amount, capture method,
     * authorization expiry, card brand and last four digits, and buyer email.
     * object.pending_action (Required): string or null. The decision being carried out. `null`
     * when status isn't resolving. Value enum: "approve", "decline", "expire", null.
     * object.refund_id (Required): string or null. The refund created when the payment was
     * declined. It can be set while status is resolving, before the refund finishes and the review
     * closes. `null` when no refund exists for the review, including after a decline that needed
     * none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     * object.refunded_money (Required): {@link MoneyValue} or null. Refunded amount for this
     * review. Null when no refund is recorded. object.refunded_money.anyOf[1] (Value): {@link
     * MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. object.refunded_money.anyOf[2] (Value): null. object.resolution_started_at (Required):
     * string or null. RFC3339 timestamp. `null` when nobody has started approving or declining the
     * review and Flint hasn't started expiring it. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.resolution_started_by (Required): {@link ResourceReference}
     * or null. The credential that started resolving this payment review, retained after closure.
     * Null when no resolution has started or Flint started it.
     * object.resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
     * another resource by `resource_type` and `resource_id`. object.resolution_started_by.anyOf[2]
     * (Value): null. object.risk (Required): {@link PaymentReviewRisk}. The payment's risk level
     * and score when the review opened. The risk assessment shown on a review: a `level` and, when
     * available, a numeric `score`. object.status (Required): string. Where the review is in its
     * lifecycle. Value enum: "open", "resolving", "closed". object.supported_actions (Required):
     * Array of string. Lifecycle actions accepted in the current stored review state. An action
     * remains listed while it is processing or can be repeated without changing the result. []
     * enum: "approve", "decline". object.supported_actions[] (Value): string. Value enum:
     * "approve", "decline". object.updated_at (Required): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.closed_at (Optional): string or null. RFC3339
     * timestamp. `null` when the review isn't closed. previous_attributes.closed_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. `null` when the review isn't closed. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.closed_at.anyOf[2] (Value): null.
     * previous_attributes.closed_by (Optional): {@link ResourceReferencePreviousAttributes} or
     * null. The credential that closed this payment review. Null when Flint closed it.
     * previous_attributes.closed_by.anyOf[1] (Value): {@link ResourceReferencePreviousAttributes}.
     * previous_attributes.closed_by.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. How the review was resolved. `null` when the review isn't
     * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
     * "expired", null. previous_attributes.closed_reason.anyOf[1] (Value): string. How the review
     * was resolved. `null` when the review isn't closed. Value enum: "approved", "declined",
     * "refunded", "disputed", "payment_canceled", "expired", null.
     * previous_attributes.closed_reason.anyOf[2] (Value): null. previous_attributes.customer
     * (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer the
     * payment was made for. `null` when the payment has no customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. ID of the customer the payment was
     * made for. `null` when the payment has no customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.ip_address (Optional): string or null. The buyer's IP address recorded
     * for the payment when it was confirmed. `null` when no buyer IP address was supplied for the
     * payment. previous_attributes.ip_address.anyOf[1] (Value): string. The buyer's IP address
     * recorded for the payment when it was confirmed. `null` when no buyer IP address was supplied
     * for the payment. previous_attributes.ip_address.anyOf[2] (Value): null.
     * previous_attributes.last_resolution_failure (Optional): {@link
     * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
     * attempt that failed. Set when a decline's refund failed and the review reopened. Null when
     * no attempt has failed. previous_attributes.last_resolution_failure.anyOf[1] (Value): {@link
     * PaymentReviewResolutionFailurePreviousAttributes}.
     * previous_attributes.last_resolution_failure.anyOf[2] (Value): null.
     * previous_attributes.matched_risk_rule_id (Optional): string or null. ID of the risk rule
     * with the review action that opened this review.
     * previous_attributes.matched_risk_rule_id.anyOf[1] (Value): string. ID of the risk rule with
     * the review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
     * previous_attributes.matched_risk_rule_id.anyOf[2] (Value): null.
     * previous_attributes.opened_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.opened_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.opened_at.anyOf[2] (Value):
     * null. previous_attributes.opened_reason (Optional): string or null. Why Flint opened the
     * review. Value enum: "rule". previous_attributes.opened_reason.anyOf[1] (Value): string. Why
     * Flint opened the review. Value enum: "rule". previous_attributes.opened_reason.anyOf[2]
     * (Value): null. previous_attributes.order (Optional): {@link
     * ExpandedOrderSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
     * belong to an order. previous_attributes.order_id.anyOf[1] (Value): string. ID of the order
     * the payment belongs to. `null` when the payment doesn't belong to an order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null.
     * previous_attributes.payment_flow (Optional): string or null. How the reviewed payment was
     * started. Value enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
     * "subscription_renewal", "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[1]
     * (Value): string. How the reviewed payment was started. Value enum: "checkout",
     * "payment_link", "shop", "invoice", "subscription_initial", "subscription_renewal",
     * "virtual_terminal", "api". previous_attributes.payment_flow.anyOf[2] (Value): null.
     * previous_attributes.payment_intent (Optional): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_intent`; `null` when expanded and there is no related payment intent.
     * previous_attributes.payment_intent.anyOf[1] (Value): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes}. previous_attributes.payment_intent.anyOf[2]
     * (Value): null. previous_attributes.payment_intent_id (Optional): string or null. ID of the
     * payment intent under review. previous_attributes.payment_intent_id.anyOf[1] (Value): string.
     * ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_id.anyOf[2] (Value): null.
     * previous_attributes.payment_review_id (Optional): string or null. Unique identifier for this
     * payment review, prefixed `rev_`. previous_attributes.payment_review_id.anyOf[1] (Value):
     * string. Unique identifier for this payment review, prefixed `rev_`. Example:
     * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". previous_attributes.payment_review_id.anyOf[2] (Value):
     * null. previous_attributes.payment_summary (Optional): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes} or null. A snapshot of the payment as it was
     * when the review opened. previous_attributes.payment_summary.anyOf[1] (Value): {@link
     * PaymentReviewPaymentSummaryPreviousAttributes}. previous_attributes.payment_summary.anyOf[2]
     * (Value): null. previous_attributes.pending_action (Optional): string or null. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[1] (Value): string. The decision
     * being carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
     * "expire", null. previous_attributes.pending_action.anyOf[2] (Value): null.
     * previous_attributes.refund_id (Optional): string or null. The refund created when the
     * payment was declined. It can be set while status is resolving, before the refund finishes
     * and the review closes. `null` when no refund exists for the review, including after a
     * decline that needed none or when the review is open. previous_attributes.refund_id.anyOf[1]
     * (Value): string. The refund created when the payment was declined. It can be set while
     * status is resolving, before the refund finishes and the review closes. `null` when no refund
     * exists for the review, including after a decline that needed none or when the review is
     * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_id.anyOf[2]
     * (Value): null. previous_attributes.refunded_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no refund
     * is recorded. previous_attributes.refunded_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.refunded_money.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_at (Optional): string or null. RFC3339 timestamp.
     * `null` when nobody has started approving or declining the review and Flint hasn't started
     * expiring it. previous_attributes.resolution_started_at.anyOf[1] (Value): string. RFC3339
     * timestamp. `null` when nobody has started approving or declining the review and Flint hasn't
     * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.resolution_started_at.anyOf[2] (Value): null.
     * previous_attributes.resolution_started_by (Optional): {@link
     * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
     * payment review, retained after closure. Null when no resolution has started or Flint started
     * it. previous_attributes.resolution_started_by.anyOf[1] (Value): {@link
     * ResourceReferencePreviousAttributes}. previous_attributes.resolution_started_by.anyOf[2]
     * (Value): null. previous_attributes.risk (Optional): {@link
     * PaymentReviewRiskPreviousAttributes} or null. The payment's risk level and score when the
     * review opened. previous_attributes.risk.anyOf[1] (Value): {@link
     * PaymentReviewRiskPreviousAttributes}. previous_attributes.risk.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Where the review is in its lifecycle.
     * Value enum: "open", "resolving", "closed". previous_attributes.status.anyOf[1] (Value):
     * string. Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.supported_actions
     * (Optional): Array of string or null. Lifecycle actions accepted in the current stored review
     * state. An action remains listed while it is processing or can be repeated without changing
     * the result. [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions accepted in the current stored review state. An
     * action remains listed while it is processing or can be repeated without changing the result.
     * [] enum: "approve", "decline". previous_attributes.supported_actions.anyOf[1][] (Value):
     * string. Value enum: "approve", "decline". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields. closed_at
         * (Required): string or null. RFC3339 timestamp. `null` when the review isn't closed.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". closed_by (Required): {@link
         * ResourceReference} or null. The credential that closed this payment review. Null when
         * Flint closed it. closed_by.anyOf[1] (Value): {@link ResourceReference}. A reference to
         * another resource by `resource_type` and `resource_id`. closed_by.anyOf[2] (Value): null.
         * closed_reason (Required): string or null. How the review was resolved. `null` when the
         * review isn't closed. Value enum: "approved", "declined", "refunded", "disputed",
         * "payment_canceled", "expired", null. customer (Optional): {@link
         * ExpandedCustomerSummary} or null. Present only when `expand` includes `customer`; `null`
         * when expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer
         * ID when the customer is expanded. customer.anyOf[2] (Value): null. customer_id
         * (Required): string or null. ID of the customer the payment was made for. `null` when the
         * payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". ip_address
         * (Required): string or null. The buyer's IP address recorded for the payment when it was
         * confirmed. `null` when no buyer IP address was supplied for the payment.
         * last_resolution_failure (Required): {@link PaymentReviewResolutionFailure} or null. The
         * most recent resolution attempt that failed. Set when a decline's refund failed and the
         * review reopened. Null when no attempt has failed. last_resolution_failure.anyOf[1]
         * (Value): {@link PaymentReviewResolutionFailure}. A failed attempt to resolve a review by
         * refund, with the `refund_id` and when it failed. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Required): string. ID of the risk rule with the
         * review action that opened this review. Example: "rule_01KEZF7C00FWGAQJXXA8CRA319".
         * opened_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". opened_reason (Required): string. Why Flint opened the review.
         * Value enum: "rule". order (Optional): {@link ExpandedOrderSummary} or null. Present only
         * when `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary fields,
         * including status, payment and refund status, and pricing and settlement amounts,
         * returned when the order is expanded. order.anyOf[2] (Value): null. order_id (Required):
         * string or null. ID of the order the payment belongs to. `null` when the payment doesn't
         * belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". payment_flow (Required):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_intent (Optional): {@link ExpandedPaymentIntentSummary} or null. Present
         * only when `expand` includes `payment_intent`; `null` when expanded and there is no
         * related payment intent. payment_intent.anyOf[1] (Value): {@link
         * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
         * status, and capture method, returned when the payment intent is expanded.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Required): string. ID of the
         * payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". payment_review_id
         * (Required): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_summary (Required): {@link
         * PaymentReviewPaymentSummary}. A snapshot of the payment as it was when the review
         * opened. The payment details shown on a review: amount, capture method, authorization
         * expiry, card brand and last four digits, and buyer email. pending_action (Required):
         * string or null. The decision being carried out. `null` when status isn't resolving.
         * Value enum: "approve", "decline", "expire", null. refund_id (Required): string or null.
         * The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refunded_money (Required): {@link
         * MoneyValue} or null. Refunded amount for this review. Null when no refund is recorded.
         * refunded_money.anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. refunded_money.anyOf[2] (Value):
         * null. resolution_started_at (Required): string or null. RFC3339 timestamp. `null` when
         * nobody has started approving or declining the review and Flint hasn't started expiring
         * it. Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_by
         * (Required): {@link ResourceReference} or null. The credential that started resolving
         * this payment review, retained after closure. Null when no resolution has started or
         * Flint started it. resolution_started_by.anyOf[1] (Value): {@link ResourceReference}. A
         * reference to another resource by `resource_type` and `resource_id`.
         * resolution_started_by.anyOf[2] (Value): null. risk (Required): {@link
         * PaymentReviewRisk}. The payment's risk level and score when the review opened. The risk
         * assessment shown on a review: a `level` and, when available, a numeric `score`. status
         * (Required): string. Where the review is in its lifecycle. Value enum: "open",
         * "resolving", "closed". supported_actions (Required): Array of string. Lifecycle actions
         * accepted in the current stored review state. An action remains listed while it is
         * processing or can be repeated without changing the result. [] enum: "approve",
         * "decline". supported_actions[] (Value): string. Value enum: "approve", "decline".
         * updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "closed_at": string | null;
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReference}. A reference to another resource by
             * `resource_type` and `resource_id`. anyOf[2] (Value): null.
             */
            "closed_by": ((ResourceReference) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             */
            "closed_reason": "approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {})
                | null;
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's
             * summary fields, returned in place of a customer ID when the customer is expanded.
             * anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummary) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             */
            "customer_id": string | null;
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment.
             */
            "ip_address": string | null;
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailure}. A failed attempt to resolve a review by refund,
             * with the `refund_id` and when it failed. anyOf[2] (Value): null.
             */
            "last_resolution_failure": ((PaymentReviewResolutionFailure) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. Example:
             * "rule_01KEZF7C00FWGAQJXXA8CRA319".
             */
            "matched_risk_rule_id": string;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "opened_at": string;
            /** Why Flint opened the review. Value enum: "rule". */
            "opened_reason": "rule" | (string & {});
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummary}. An order's summary
             * fields, including status, payment and refund status, and pricing and settlement
             * amounts, returned when the order is expanded. anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummary) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             */
            "order_id": string | null;
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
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
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount,
             * status, and capture method, returned when the payment intent is expanded. anyOf[2]
             * (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummary) | (null));
            /** ID of the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
            "payment_intent_id": string;
            /**
             * Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
             */
            "payment_review_id": string;
            /**
             * A snapshot of the payment as it was when the review opened. The payment details
             * shown on a review: amount, capture method, authorization expiry, card brand and last
             * four digits, and buyer email.
             */
            "payment_summary": PaymentReviewPaymentSummary;
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null.
             */
            "pending_action": "approve" | "decline" | "expire" | null | (string & {}) | null;
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             */
            "refund_id": string | null;
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code. anyOf[2] (Value): null.
             */
            "refunded_money": ((MoneyValue) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "resolution_started_at": string | null;
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReference}. A reference to another resource by `resource_type` and
             * `resource_id`. anyOf[2] (Value): null.
             */
            "resolution_started_by": ((ResourceReference) | (null));
            /**
             * The payment's risk level and score when the review opened. The risk assessment shown
             * on a review: a `level` and, when available, a numeric `score`.
             */
            "risk": PaymentReviewRisk;
            /** Where the review is in its lifecycle. Value enum: "open", "resolving", "closed". */
            "status": "open" | "resolving" | "closed" | (string & {});
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". [] (Value): string. Value enum: "approve", "decline".
             */
            "supported_actions": Array<"approve" | "decline" | (string & {})>;
            /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. closed_at (Optional): string or null. RFC3339
         * timestamp. `null` when the review isn't closed. closed_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that closed this payment
         * review. Null when Flint closed it. closed_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. closed_by.anyOf[2] (Value): null. closed_reason
         * (Optional): string or null. How the review was resolved. `null` when the review isn't
         * closed. Value enum: "approved", "declined", "refunded", "disputed", "payment_canceled",
         * "expired", null. closed_reason.anyOf[1] (Value): string. How the review was resolved.
         * `null` when the review isn't closed. Value enum: "approved", "declined", "refunded",
         * "disputed", "payment_canceled", "expired", null. closed_reason.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. ID of the
         * customer the payment was made for. `null` when the payment has no customer.
         * customer_id.anyOf[1] (Value): string. ID of the customer the payment was made for.
         * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
         * customer_id.anyOf[2] (Value): null. ip_address (Optional): string or null. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[1] (Value): string. The buyer's
         * IP address recorded for the payment when it was confirmed. `null` when no buyer IP
         * address was supplied for the payment. ip_address.anyOf[2] (Value): null.
         * last_resolution_failure (Optional): {@link
         * PaymentReviewResolutionFailurePreviousAttributes} or null. The most recent resolution
         * attempt that failed. Set when a decline's refund failed and the review reopened. Null
         * when no attempt has failed. last_resolution_failure.anyOf[1] (Value): {@link
         * PaymentReviewResolutionFailurePreviousAttributes}. last_resolution_failure.anyOf[2]
         * (Value): null. matched_risk_rule_id (Optional): string or null. ID of the risk rule with
         * the review action that opened this review. matched_risk_rule_id.anyOf[1] (Value):
         * string. ID of the risk rule with the review action that opened this review. Example:
         * "rule_01KEZF7C00FWGAQJXXA8CRA319". matched_risk_rule_id.anyOf[2] (Value): null.
         * opened_at (Optional): string or null. RFC3339 timestamp. opened_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * opened_at.anyOf[2] (Value): null. opened_reason (Optional): string or null. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[1] (Value): string. Why Flint
         * opened the review. Value enum: "rule". opened_reason.anyOf[2] (Value): null. order
         * (Optional): {@link ExpandedOrderSummaryPreviousAttributes} or null. Present only when
         * `expand` includes `order`; `null` when expanded and there is no related order.
         * order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2]
         * (Value): null. order_id (Optional): string or null. ID of the order the payment belongs
         * to. `null` when the payment doesn't belong to an order. order_id.anyOf[1] (Value):
         * string. ID of the order the payment belongs to. `null` when the payment doesn't belong
         * to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null.
         * payment_flow (Optional): string or null. How the reviewed payment was started. Value
         * enum: "checkout", "payment_link", "shop", "invoice", "subscription_initial",
         * "subscription_renewal", "virtual_terminal", "api". payment_flow.anyOf[1] (Value):
         * string. How the reviewed payment was started. Value enum: "checkout", "payment_link",
         * "shop", "invoice", "subscription_initial", "subscription_renewal", "virtual_terminal",
         * "api". payment_flow.anyOf[2] (Value): null. payment_intent (Optional): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `payment_intent`; `null` when expanded and there is no related payment intent.
         * payment_intent.anyOf[1] (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
         * payment_intent.anyOf[2] (Value): null. payment_intent_id (Optional): string or null. ID
         * of the payment intent under review. payment_intent_id.anyOf[1] (Value): string. ID of
         * the payment intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
         * payment_intent_id.anyOf[2] (Value): null. payment_review_id (Optional): string or null.
         * Unique identifier for this payment review, prefixed `rev_`. payment_review_id.anyOf[1]
         * (Value): string. Unique identifier for this payment review, prefixed `rev_`. Example:
         * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". payment_review_id.anyOf[2] (Value): null.
         * payment_summary (Optional): {@link PaymentReviewPaymentSummaryPreviousAttributes} or
         * null. A snapshot of the payment as it was when the review opened.
         * payment_summary.anyOf[1] (Value): {@link PaymentReviewPaymentSummaryPreviousAttributes}.
         * payment_summary.anyOf[2] (Value): null. pending_action (Optional): string or null. The
         * decision being carried out. `null` when status isn't resolving. Value enum: "approve",
         * "decline", "expire", null. pending_action.anyOf[1] (Value): string. The decision being
         * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
         * "expire", null. pending_action.anyOf[2] (Value): null. refund_id (Optional): string or
         * null. The refund created when the payment was declined. It can be set while status is
         * resolving, before the refund finishes and the review closes. `null` when no refund
         * exists for the review, including after a decline that needed none or when the review is
         * open. refund_id.anyOf[1] (Value): string. The refund created when the payment was
         * declined. It can be set while status is resolving, before the refund finishes and the
         * review closes. `null` when no refund exists for the review, including after a decline
         * that needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
         * refund_id.anyOf[2] (Value): null. refunded_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Refunded amount for this review. Null when no
         * refund is recorded. refunded_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. refunded_money.anyOf[2] (Value): null.
         * resolution_started_at (Optional): string or null. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * resolution_started_at.anyOf[1] (Value): string. RFC3339 timestamp. `null` when nobody
         * has started approving or declining the review and Flint hasn't started expiring it.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". resolution_started_at.anyOf[2]
         * (Value): null. resolution_started_by (Optional): {@link
         * ResourceReferencePreviousAttributes} or null. The credential that started resolving this
         * payment review, retained after closure. Null when no resolution has started or Flint
         * started it. resolution_started_by.anyOf[1] (Value): {@link
         * ResourceReferencePreviousAttributes}. resolution_started_by.anyOf[2] (Value): null. risk
         * (Optional): {@link PaymentReviewRiskPreviousAttributes} or null. The payment's risk
         * level and score when the review opened. risk.anyOf[1] (Value): {@link
         * PaymentReviewRiskPreviousAttributes}. risk.anyOf[2] (Value): null. status (Optional):
         * string or null. Where the review is in its lifecycle. Value enum: "open", "resolving",
         * "closed". status.anyOf[1] (Value): string. Where the review is in its lifecycle. Value
         * enum: "open", "resolving", "closed". status.anyOf[2] (Value): null. supported_actions
         * (Optional): Array of string or null. Lifecycle actions accepted in the current stored
         * review state. An action remains listed while it is processing or can be repeated without
         * changing the result. [] enum: "approve", "decline". supported_actions.anyOf[1] (Value):
         * Array of string. Lifecycle actions accepted in the current stored review state. An
         * action remains listed while it is processing or can be repeated without changing the
         * result. [] enum: "approve", "decline". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "approve", "decline". supported_actions.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * RFC3339 timestamp. `null` when the review isn't closed. anyOf[1] (Value): string.
             * RFC3339 timestamp. `null` when the review isn't closed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * The credential that closed this payment review. Null when Flint closed it. anyOf[1]
             * (Value): {@link ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "closed_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * How the review was resolved. `null` when the review isn't closed. Value enum:
             * "approved", "declined", "refunded", "disputed", "payment_canceled", "expired", null.
             * anyOf[1] (Value): string. How the review was resolved. `null` when the review isn't
             * closed. Value enum: "approved", "declined", "refunded", "disputed",
             * "payment_canceled", "expired", null. anyOf[2] (Value): null.
             */
            "closed_reason"?: (("approved"
                | "declined"
                | "refunded"
                | "disputed"
                | "payment_canceled"
                | "expired"
                | null
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer the payment was made for. `null` when the payment has no
             * customer. anyOf[1] (Value): string. ID of the customer the payment was made for.
             * `null` when the payment has no customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
             * anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * The buyer's IP address recorded for the payment when it was confirmed. `null` when
             * no buyer IP address was supplied for the payment. anyOf[1] (Value): string. The
             * buyer's IP address recorded for the payment when it was confirmed. `null` when no
             * buyer IP address was supplied for the payment. anyOf[2] (Value): null.
             */
            "ip_address"?: ((string) | (null));
            /**
             * The most recent resolution attempt that failed. Set when a decline's refund failed
             * and the review reopened. Null when no attempt has failed. anyOf[1] (Value): {@link
             * PaymentReviewResolutionFailurePreviousAttributes}. anyOf[2] (Value): null.
             */
            "last_resolution_failure"?: ((PaymentReviewResolutionFailurePreviousAttributes) | (null));
            /**
             * ID of the risk rule with the review action that opened this review. anyOf[1]
             * (Value): string. ID of the risk rule with the review action that opened this review.
             * Example: "rule_01KEZF7C00FWGAQJXXA8CRA319". anyOf[2] (Value): null.
             */
            "matched_risk_rule_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "opened_at"?: ((string) | (null));
            /**
             * Why Flint opened the review. Value enum: "rule". anyOf[1] (Value): string. Why Flint
             * opened the review. Value enum: "rule". anyOf[2] (Value): null.
             */
            "opened_reason"?: (("rule" | (string & {})) | (null));
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * ID of the order the payment belongs to. `null` when the payment doesn't belong to an
             * order. anyOf[1] (Value): string. ID of the order the payment belongs to. `null` when
             * the payment doesn't belong to an order. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
             * anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * How the reviewed payment was started. Value enum: "checkout", "payment_link",
             * "shop", "invoice", "subscription_initial", "subscription_renewal",
             * "virtual_terminal", "api". anyOf[1] (Value): string. How the reviewed payment was
             * started. Value enum: "checkout", "payment_link", "shop", "invoice",
             * "subscription_initial", "subscription_renewal", "virtual_terminal", "api". anyOf[2]
             * (Value): null.
             */
            "payment_flow"?: (("checkout"
                | "payment_link"
                | "shop"
                | "invoice"
                | "subscription_initial"
                | "subscription_renewal"
                | "virtual_terminal"
                | "api"
                | (string & {}))
                | (null));
            /**
             * Present only when `expand` includes `payment_intent`; `null` when expanded and there
             * is no related payment intent. anyOf[1] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intent"?: ((ExpandedPaymentIntentSummaryPreviousAttributes) | (null));
            /**
             * ID of the payment intent under review. anyOf[1] (Value): string. ID of the payment
             * intent under review. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value):
             * null.
             */
            "payment_intent_id"?: ((string) | (null));
            /**
             * Unique identifier for this payment review, prefixed `rev_`. anyOf[1] (Value):
             * string. Unique identifier for this payment review, prefixed `rev_`. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "payment_review_id"?: ((string) | (null));
            /**
             * A snapshot of the payment as it was when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewPaymentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_summary"?: ((PaymentReviewPaymentSummaryPreviousAttributes) | (null));
            /**
             * The decision being carried out. `null` when status isn't resolving. Value enum:
             * "approve", "decline", "expire", null. anyOf[1] (Value): string. The decision being
             * carried out. `null` when status isn't resolving. Value enum: "approve", "decline",
             * "expire", null. anyOf[2] (Value): null.
             */
            "pending_action"?: (("approve" | "decline" | "expire" | null | (string & {})) | (null));
            /**
             * The refund created when the payment was declined. It can be set while status is
             * resolving, before the refund finishes and the review closes. `null` when no refund
             * exists for the review, including after a decline that needed none or when the review
             * is open. anyOf[1] (Value): string. The refund created when the payment was declined.
             * It can be set while status is resolving, before the refund finishes and the review
             * closes. `null` when no refund exists for the review, including after a decline that
             * needed none or when the review is open. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K".
             * anyOf[2] (Value): null.
             */
            "refund_id"?: ((string) | (null));
            /**
             * Refunded amount for this review. Null when no refund is recorded. anyOf[1] (Value):
             * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. `null` when nobody has started approving or declining the review
             * and Flint hasn't started expiring it. anyOf[1] (Value): string. RFC3339 timestamp.
             * `null` when nobody has started approving or declining the review and Flint hasn't
             * started expiring it. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "resolution_started_at"?: ((string) | (null));
            /**
             * The credential that started resolving this payment review, retained after closure.
             * Null when no resolution has started or Flint started it. anyOf[1] (Value): {@link
             * ResourceReferencePreviousAttributes}. anyOf[2] (Value): null.
             */
            "resolution_started_by"?: ((ResourceReferencePreviousAttributes) | (null));
            /**
             * The payment's risk level and score when the review opened. anyOf[1] (Value): {@link
             * PaymentReviewRiskPreviousAttributes}. anyOf[2] (Value): null.
             */
            "risk"?: ((PaymentReviewRiskPreviousAttributes) | (null));
            /**
             * Where the review is in its lifecycle. Value enum: "open", "resolving", "closed".
             * anyOf[1] (Value): string. Where the review is in its lifecycle. Value enum: "open",
             * "resolving", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "resolving" | "closed" | (string & {})) | (null));
            /**
             * Lifecycle actions accepted in the current stored review state. An action remains
             * listed while it is processing or can be repeated without changing the result. []
             * enum: "approve", "decline". anyOf[1] (Value): Array of string. Lifecycle actions
             * accepted in the current stored review state. An action remains listed while it is
             * processing or can be repeated without changing the result. [] enum: "approve",
             * "decline". anyOf[1][] (Value): string. Value enum: "approve", "decline". anyOf[2]
             * (Value): null.
             */
            "supported_actions"?: ((Array<"approve" | "decline" | (string & {})>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "payment_review.reopened". */
    "event_type"?: "payment_review.reopened";
});
/** A failed attempt to resolve a review by refund, with the `refund_id` and when it failed. */
export type PaymentReviewResolutionFailure = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "failed_at": string;
    /**
     * ID of the refund that failed and reopened the review. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id": string;
};
