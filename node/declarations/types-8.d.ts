import type { AddressPreviousAttributes, AcceptFulfillmentRequestInput } from './types-0.js';
import type {
    CheckoutBuyerContactPreviousAttributes,
    CheckoutBuyerFieldsPreviousAttributes,
    CheckoutCustomTextConfigPreviousAttributes,
    CheckoutDerivedDeliveryResourcePreviousAttributes,
    CheckoutGiftCardChallengePreviousAttributes,
    CheckoutDefaultDeliveryMethods,
    CheckoutDefaultDeliveryMethodsRequestInput
} from './types-6.js';
import type {
    CheckoutLegalConfigPreviousAttributes,
    CheckoutPaymentConfigPreviousAttributes,
    CheckoutPrefillPreviousAttributes,
    CheckoutProblemResourcePreviousAttributes,
    CheckoutPromotionConfigPreviousAttributes,
    CheckoutRedirectsPreviousAttributes,
    CheckoutSession,
    CheckoutRecoveryEmailSettings,
    CheckoutSavedPaymentDetailsSettings,
    CheckoutRecoveryEmailSettingsRequestInput,
    CheckoutSavedPaymentDetailsSettingsRequestInput
} from './types-7.js';
import type { CustomFieldAnswerPreviousAttributes, CustomFieldPreviousAttributes } from './types-17.js';
import type {
    ExpandedCustomerSummaryPreviousAttributes,
    ExpandedInvoiceSummaryPreviousAttributes,
    ExpandedOrderSummaryPreviousAttributes,
    ExpandedPaymentIntentSummaryPreviousAttributes,
    ExpandedPaymentLinkSummaryPreviousAttributes
} from './types-28.js';
import type { MerchantWebhookEnvelope, MetadataMap } from './types-48.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type { PaymentCollectionPreviousAttributes } from './types-56.js';
import type { PlatformFeeRulePreviousAttributes, PlaceCheckoutSessionOnAccountRequestInput } from './types-61.js';
import type { SetupCollectionPreviousAttributes } from './types-74.js';
import type { WebhookCheckoutSession } from './types-85.js';
import type {
    WebhookSnapshotBuyerRefundPreviousAttributes,
    WebhookSnapshotOrderPaymentAttemptPreviousAttributes
} from './types-86.js';
import type { InputValue, ClientOptions as RuntimeClientOptions, CredentialProvider } from '../runtime.js';
import type {
    CreateCheckoutSessionCustomerVerificationRequestInput,
    CreateCheckoutSessionMountTokenRequestInput,
    CreateCheckoutSessionRequestInput
} from './types-9.js';
import type { UpdateCheckoutSessionRequestInput } from './types-82.js';
import type { MoneyValue, MoneyValuePreviousAttributes, MoneyValueInput } from './types-49.js';
import type { SubscriptionEndAfterCycles, SubscriptionEndAfterCyclesPreviousAttributes } from './types-76.js';
import type {
    SubscriptionGiftRecipient,
    SubscriptionIntervalOption,
    SubscriptionGiftRecipientPreviousAttributes,
    SubscriptionIntervalOptionPreviousAttributes,
    SubscriptionGiftRecipientRequest,
    SubscriptionPlanChangeLineItemRequest,
    SubscriptionGiftRecipientRequestInput,
    SubscriptionPlanChangeLineItemRequestInput
} from './types-77.js';
import type { AuthMode } from './types-1.js';
import type { Credentials } from './types-16.js';
import type { ResponseMeta } from './types-68.js';
import type { Invoice } from './types-37.js';
import type { InvoicePaymentAttempt } from './types-38.js';
import type { GetReturnResponse, GetReturnResolutionResponse } from './types-30.js';
import type { PaymentSourceCredential, PaymentSourceCredentialInput } from './types-59.js';
import type { PaymentIntentWithAction } from './types-57.js';
export type CheckoutSessionTaxPreviousAttributes = {
    /**
     * The calculation the session's order uses, as set when the session was created. Omitted when
     * the session followed `tax.default_calculation` from your settings; read `tax` on the order
     * for what it uses. anyOf[1] (Value): {@link CheckoutTaxCalculationPreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "calculation"?: ((CheckoutTaxCalculationPreviousAttributes) | (null));
    /**
     * Whether the session collects tax, as set when it was created. anyOf[1] (Value): boolean.
     * Whether the session collects tax, as set when it was created. anyOf[2] (Value): null.
     */
    "enabled"?: ((boolean) | (null));
    /**
     * The tax location your order already held when this session was created over it. Hosted
     * checkout shows it and does not ask the buyer for another. Omitted when the buyer may give or
     * change the location. anyOf[1] (Value): {@link AddressPreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "location_fixed_by_merchant"?: ((AddressPreviousAttributes) | (null));
};
export type CheckoutSessionUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookCheckoutSession;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & (({
            "active_payment_attempt"?: ((WebhookSnapshotOrderPaymentAttemptPreviousAttributes) | (null));
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            "buyer_fields"?: ((CheckoutBuyerFieldsPreviousAttributes) | (null));
            "can_apply_promotion_code"?: ((boolean) | (null));
            "checkout_session_id"?: ((string) | (null));
            "client_reference"?: ((string) | (null));
            "closed_reason_message"?: ((string) | (null));
            "completion_outcome"?: (("paid" | "partially_paid" | "placed_on_account" | "processing" | null | (string & {})) | (null));
            "created_at"?: ((string) | (null));
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            "custom_fields"?: ((Array<CustomFieldPreviousAttributes>) | (null));
            "custom_text"?: ((CheckoutCustomTextConfigPreviousAttributes) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "delivery"?: ((CheckoutDerivedDeliveryResourcePreviousAttributes) | (null));
            "delivery_method_ids"?: ((Array<string>) | (null));
            "delivery_selection_required"?: ((boolean) | (null));
            "expires_at"?: ((string) | (null));
            "expires_in_seconds"?: ((number) | (null));
            "external_reference_id"?: ((string) | (null));
            "gift_card_challenge"?: ((CheckoutGiftCardChallengePreviousAttributes) | (null));
            "inventory_reservation_ids"?: ((Array<string>) | (null));
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "is_in_recovery"?: ((boolean) | (null));
            "legal"?: ((CheckoutLegalConfigPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "on_account_invoice_id"?: ((string) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "page_origin"?: ((string) | (null));
            "payment_collection"?: ((PaymentCollectionPreviousAttributes) | (null));
            "payment_intent_ids"?: ((Array<string>) | (null));
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            "payment_link"?: ((ExpandedPaymentLinkSummaryPreviousAttributes) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_return_url"?: ((string) | (null));
            "payments"?: ((CheckoutPaymentConfigPreviousAttributes) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "prefill"?: ((CheckoutPrefillPreviousAttributes) | (null));
            "problems"?: ((Array<CheckoutProblemResourcePreviousAttributes>) | (null));
            "promotion_config"?: ((CheckoutPromotionConfigPreviousAttributes) | (null));
            "redirects"?: ((CheckoutRedirectsPreviousAttributes) | (null));
            "refunds"?: ((Array<WebhookSnapshotBuyerRefundPreviousAttributes>) | (null));
            "setup_collection"?: ((SetupCollectionPreviousAttributes) | (null));
            "shop_id"?: ((string) | (null));
            "status"?: (("open" | "paid" | "partially_paid" | "expired" | "closed" | "invalidated" | "placed" | (string & {}))
                | (null));
            "subscription_ids"?: ((Array<string>) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "subscription_terms"?: ((CheckoutSubscriptionTermsPreviousAttributes) | (null));
            "superseding_checkout_session_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"close" | "place_on_account" | (string & {})>) | (null));
            "surface"?: (("hosted" | "headless" | "embedded" | (string & {})) | (null));
            "tax"?: ((CheckoutSessionTaxPreviousAttributes) | (null));
            "terminal_reason"?: (("payment_succeeded"
                | "payment_partially_succeeded"
                | "expired"
                | "closed_by_merchant"
                | "order_mutated"
                | "superseded"
                | "order_paid_elsewhere"
                | "invoice_paid_elsewhere"
                | "invoice_voided"
                | "invoice_uncollectible"
                | "invoice_balance_changed"
                | "placed_on_account"
                | (string & {}))
                | (null));
            "theme"?: ((CheckoutThemePreviousAttributes) | (null));
            "tip"?: ((CheckoutTipConfigPreviousAttributes) | (null));
            "type"?: (("order" | "quick_pay" | "subscription_plan" | "invoice" | "payment_link" | "shop" | (string & {}))
                | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        }));
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "checkout_session.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookCheckoutSession;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & (({
            "active_payment_attempt"?: ((WebhookSnapshotOrderPaymentAttemptPreviousAttributes) | (null));
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            "buyer_fields"?: ((CheckoutBuyerFieldsPreviousAttributes) | (null));
            "can_apply_promotion_code"?: ((boolean) | (null));
            "checkout_session_id"?: ((string) | (null));
            "client_reference"?: ((string) | (null));
            "closed_reason_message"?: ((string) | (null));
            "completion_outcome"?: (("paid" | "partially_paid" | "placed_on_account" | "processing" | null | (string & {})) | (null));
            "created_at"?: ((string) | (null));
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            "custom_fields"?: ((Array<CustomFieldPreviousAttributes>) | (null));
            "custom_text"?: ((CheckoutCustomTextConfigPreviousAttributes) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "delivery"?: ((CheckoutDerivedDeliveryResourcePreviousAttributes) | (null));
            "delivery_method_ids"?: ((Array<string>) | (null));
            "delivery_selection_required"?: ((boolean) | (null));
            "expires_at"?: ((string) | (null));
            "expires_in_seconds"?: ((number) | (null));
            "external_reference_id"?: ((string) | (null));
            "gift_card_challenge"?: ((CheckoutGiftCardChallengePreviousAttributes) | (null));
            "inventory_reservation_ids"?: ((Array<string>) | (null));
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "is_in_recovery"?: ((boolean) | (null));
            "legal"?: ((CheckoutLegalConfigPreviousAttributes) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "on_account_invoice_id"?: ((string) | (null));
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            "order_id"?: ((string) | (null));
            "page_origin"?: ((string) | (null));
            "payment_collection"?: ((PaymentCollectionPreviousAttributes) | (null));
            "payment_intent_ids"?: ((Array<string>) | (null));
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            "payment_link"?: ((ExpandedPaymentLinkSummaryPreviousAttributes) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_return_url"?: ((string) | (null));
            "payments"?: ((CheckoutPaymentConfigPreviousAttributes) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "prefill"?: ((CheckoutPrefillPreviousAttributes) | (null));
            "problems"?: ((Array<CheckoutProblemResourcePreviousAttributes>) | (null));
            "promotion_config"?: ((CheckoutPromotionConfigPreviousAttributes) | (null));
            "redirects"?: ((CheckoutRedirectsPreviousAttributes) | (null));
            "refunds"?: ((Array<WebhookSnapshotBuyerRefundPreviousAttributes>) | (null));
            "setup_collection"?: ((SetupCollectionPreviousAttributes) | (null));
            "shop_id"?: ((string) | (null));
            "status"?: (("open" | "paid" | "partially_paid" | "expired" | "closed" | "invalidated" | "placed" | (string & {}))
                | (null));
            "subscription_ids"?: ((Array<string>) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "subscription_terms"?: ((CheckoutSubscriptionTermsPreviousAttributes) | (null));
            "superseding_checkout_session_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"close" | "place_on_account" | (string & {})>) | (null));
            "surface"?: (("hosted" | "headless" | "embedded" | (string & {})) | (null));
            "tax"?: ((CheckoutSessionTaxPreviousAttributes) | (null));
            "terminal_reason"?: (("payment_succeeded"
                | "payment_partially_succeeded"
                | "expired"
                | "closed_by_merchant"
                | "order_mutated"
                | "superseded"
                | "order_paid_elsewhere"
                | "invoice_paid_elsewhere"
                | "invoice_voided"
                | "invoice_uncollectible"
                | "invoice_balance_changed"
                | "placed_on_account"
                | (string & {}))
                | (null));
            "theme"?: ((CheckoutThemePreviousAttributes) | (null));
            "tip"?: ((CheckoutTipConfigPreviousAttributes) | (null));
            "type"?: (("order" | "quick_pay" | "subscription_plan" | "invoice" | "payment_link" | "shop" | (string & {}))
                | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        }));
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "checkout_session.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "checkout_session.updated";
});
/**
 * The `checkout_session.updated` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type CheckoutSessionUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookCheckoutSession}. The resource snapshot, without
     * expansions. Webhooks omit these fields: `can_place_on_account`,
     * `on_account_unavailable_reason`, `on_account_terms`, `custom_field_values`, `url`,
     * `recovery_payment_attempt_id`, `recovery_expires_at`, `can_identify_customer`,
     * `can_apply_customer_prices`, `can_save_payment_method`, `save_payment_method_types`,
     * `save_payment_method_requires_verification`, `pay_to_new_address_requires_verification`,
     * `can_save_payment_method_with_phone`, `payment_method_save`, `customer_prefill`,
     * `merchant_support`, `merchant_name`, `show_flint_mark`, `merchant_logo`, `merchant_icon`,
     * `payment_link_image`, `platform_fee`, `customer_account_url`. previous_attributes
     * (Optional): object. Previous values of changed top-level fields in data.object, at this
     * delivery's API version. Nested changes include the whole previous top-level value. A value
     * is null when the field was absent before the change. Omitted when Flint did not record the
     * previous state, including synthetic test events. previous_attributes.active_payment_attempt
     * (Optional): {@link WebhookSnapshotOrderPaymentAttemptPreviousAttributes} or null. The
     * payment attempt now collecting this checkout's order, the same attempt as the order's
     * active_payment_attempt. Read it to recover after losing a pay response, and resume it only
     * when is_resumable is true. Omitted when no attempt is active. Pending actions that open a
     * URL are left out; the pay response carries them.
     * previous_attributes.active_payment_attempt.anyOf[1] (Value): {@link
     * WebhookSnapshotOrderPaymentAttemptPreviousAttributes}.
     * previous_attributes.active_payment_attempt.anyOf[2] (Value): null.
     * previous_attributes.buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes}
     * or null. Contact the buyer entered in checkout before paying, saved with the session's
     * checkout credential. Separate from merchant-supplied prefill and customer_prefill from the
     * customer record. Omitted until the buyer saves or clears a field. When a checkout session
     * payment omits buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint
     * clears the contact 30 days after the session ends, and when a customer linked to the session
     * is deleted. previous_attributes.buyer_contact.anyOf[1] (Value): {@link
     * CheckoutBuyerContactPreviousAttributes}. previous_attributes.buyer_contact.anyOf[2] (Value):
     * null. previous_attributes.buyer_fields (Optional): {@link
     * CheckoutBuyerFieldsPreviousAttributes} or null. What checkout asks the buyer for. Address
     * and contact requirements use your checkout settings when omitted. Company name collection
     * and marketing opt-in are off unless configured here.
     * previous_attributes.buyer_fields.anyOf[1] (Value): {@link
     * CheckoutBuyerFieldsPreviousAttributes}. previous_attributes.buyer_fields.anyOf[2] (Value):
     * null. previous_attributes.can_apply_promotion_code (Optional): boolean or null. Whether to
     * offer promotion-code entry now. True only while the session is open, is not in recovery, and
     * merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins;
     * null offers entry only when this merchant has an active code promotion whose schedule
     * includes now, in the session's environment. Recomputed on each read. This hint does not
     * change code admission: checkout lifecycle, promotion_config, and merchant policy still
     * apply. previous_attributes.can_apply_promotion_code.anyOf[1] (Value): boolean. Whether to
     * offer promotion-code entry now. True only while the session is open, is not in recovery, and
     * merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins;
     * null offers entry only when this merchant has an active code promotion whose schedule
     * includes now, in the session's environment. Recomputed on each read. This hint does not
     * change code admission: checkout lifecycle, promotion_config, and merchant policy still
     * apply. previous_attributes.can_apply_promotion_code.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_id (Optional): string or null. Unique identifier for
     * this checkout session, prefixed `cs_`. previous_attributes.checkout_session_id.anyOf[1]
     * (Value): string. Unique identifier for this checkout session, prefixed `cs_`. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_id.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * minLength: 1. maxLength: 255. previous_attributes.client_reference.anyOf[2] (Value): null.
     * previous_attributes.closed_reason_message (Optional): string or null. The note supplied when
     * the checkout session was closed. previous_attributes.closed_reason_message.anyOf[1] (Value):
     * string. The note supplied when the checkout session was closed.
     * previous_attributes.closed_reason_message.anyOf[2] (Value): null.
     * previous_attributes.completion_outcome (Optional): string or null. The buyer's outcome,
     * derived from the session status and its active payment attempt. Null when the buyer has not
     * finished or the session ended without payment. payment_intent.processing and
     * payment_intent.payment_failed signal changes while a payment is settling, without advancing
     * the session version. Value enum: "paid", "partially_paid", "placed_on_account",
     * "processing", null. previous_attributes.completion_outcome.anyOf[1] (Value): string. The
     * buyer's outcome, derived from the session status and its active payment attempt. Null when
     * the buyer has not finished or the session ended without payment. payment_intent.processing
     * and payment_intent.payment_failed signal changes while a payment is settling, without
     * advancing the session version. Value enum: "paid", "partially_paid", "placed_on_account",
     * "processing", null. previous_attributes.completion_outcome.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.custom_field_answers (Optional): Array of {@link
     * CustomFieldAnswerPreviousAttributes} or null. Saved answers in question order. An unchecked
     * checkbox appears as false when that answer was saved. For payment link sessions, these are
     * the answers recorded on the order when the link was resolved. Empty when there are no
     * answers or the answers were erased. Returned only to merchant credentials; omitted for buyer
     * credentials. Always present with merchant credentials.
     * previous_attributes.custom_field_answers.anyOf[1] (Value): Array of {@link
     * CustomFieldAnswerPreviousAttributes}. Saved answers in question order. An unchecked checkbox
     * appears as false when that answer was saved. For payment link sessions, these are the
     * answers recorded on the order when the link was resolved. Empty when there are no answers or
     * the answers were erased. Returned only to merchant credentials; omitted for buyer
     * credentials. Always present with merchant credentials. maxItems: 20.
     * previous_attributes.custom_field_answers.anyOf[1][] (Value): {@link
     * CustomFieldAnswerPreviousAttributes}. previous_attributes.custom_field_answers.anyOf[2]
     * (Value): null. previous_attributes.custom_fields (Optional): Array of {@link
     * CustomFieldPreviousAttributes} or null. Questions defined for this session, in display
     * order. Returns an empty list when there are no session questions. Older stored responses and
     * webhook payloads may omit this field. previous_attributes.custom_fields.anyOf[1] (Value):
     * Array of {@link CustomFieldPreviousAttributes}. Questions defined for this session, in
     * display order. Returns an empty list when there are no session questions. Older stored
     * responses and webhook payloads may omit this field. maxItems: 20.
     * previous_attributes.custom_fields.anyOf[1][] (Value): {@link CustomFieldPreviousAttributes}.
     * previous_attributes.custom_fields.anyOf[2] (Value): null. previous_attributes.custom_text
     * (Optional): {@link CheckoutCustomTextConfigPreviousAttributes} or null. The custom text this
     * session shows in checkout. previous_attributes.custom_text.anyOf[1] (Value): {@link
     * CheckoutCustomTextConfigPreviousAttributes}. previous_attributes.custom_text.anyOf[2]
     * (Value): null. previous_attributes.customer (Optional): {@link
     * ExpandedCustomerSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The customer of the
     * session's order. Omitted when the order has none. A checkout credential issued for this
     * session acts for this customer. Add expand=customer to include the customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. The customer of the session's
     * order. Omitted when the order has none. A checkout credential issued for this session acts
     * for this customer. Add expand=customer to include the customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.delivery (Optional): {@link
     * CheckoutDerivedDeliveryResourcePreviousAttributes} or null. Current delivery choices for
     * Flint-owned pricing. External pricing reports requires_explicit_quote; reading this field
     * does not request a delivery quote. Omitted when the session is not open, has no order, or
     * Flint cannot read its delivery. previous_attributes.delivery.anyOf[1] (Value): {@link
     * CheckoutDerivedDeliveryResourcePreviousAttributes}. previous_attributes.delivery.anyOf[2]
     * (Value): null. previous_attributes.delivery_method_ids (Optional): Array of string or null.
     * Immutable delivery method assignment captured when the checkout was created.
     * previous_attributes.delivery_method_ids.anyOf[1] (Value): Array of string. Immutable
     * delivery method assignment captured when the checkout was created.
     * previous_attributes.delivery_method_ids.anyOf[1][] (Value): string. Example:
     * "dmet_01KEZF7C00YSG3X2D1TZJ36TM0". previous_attributes.delivery_method_ids.anyOf[2] (Value):
     * null. previous_attributes.delivery_selection_required (Optional): boolean or null. Whether
     * the order has at least one remaining quote-resolved fulfillment choice that must be selected
     * before payment. previous_attributes.delivery_selection_required.anyOf[1] (Value): boolean.
     * Whether the order has at least one remaining quote-resolved fulfillment choice that must be
     * selected before payment. previous_attributes.delivery_selection_required.anyOf[2] (Value):
     * null. previous_attributes.expires_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.expires_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.expires_at.anyOf[2] (Value):
     * null. previous_attributes.expires_in_seconds (Optional): integer or null. The lifetime the
     * session got. expires_at is its deadline. Omitted for invoice sessions, which take their
     * deadline from the invoice. previous_attributes.expires_in_seconds.anyOf[1] (Value): integer.
     * The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions,
     * which take their deadline from the invoice. Format: int64.
     * previous_attributes.expires_in_seconds.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.gift_card_challenge (Optional): {@link
     * CheckoutGiftCardChallengePreviousAttributes} or null. Where the buyer completes a gift card
     * challenge for this checkout. Returned on single-session reads, session create and update
     * responses, checkout launch results, and customer verification confirmation results while the
     * session is open and can show the challenge. Omitted from lists, webhooks, expanded
     * resources, and delivery selection results. previous_attributes.gift_card_challenge.anyOf[1]
     * (Value): {@link CheckoutGiftCardChallengePreviousAttributes}.
     * previous_attributes.gift_card_challenge.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_ids (Optional): Array of string or null. Immutable
     * cart hold IDs authorized by the merchant at session creation. Omitted when empty and from
     * checkout-credential responses. Buyer and merchant delivery requests that omit IDs use
     * eligible bound holds; explicit merchant IDs replace the binding for that request. First
     * adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot
     * adopt stock, and replacements never inherit the binding. Unused cart units retain their own
     * release and expiration lifecycle. previous_attributes.inventory_reservation_ids.anyOf[1]
     * (Value): Array of string. Immutable cart hold IDs authorized by the merchant at session
     * creation. Omitted when empty and from checkout-credential responses. Buyer and merchant
     * delivery requests that omit IDs use eligible bound holds; explicit merchant IDs replace the
     * binding for that request. First adopter wins when sessions share a hold. Invalidated or
     * otherwise ended sessions cannot adopt stock, and replacements never inherit the binding.
     * Unused cart units retain their own release and expiration lifecycle.
     * previous_attributes.inventory_reservation_ids.anyOf[1][] (Value): string. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". previous_attributes.inventory_reservation_ids.anyOf[2]
     * (Value): null. previous_attributes.invoice (Optional): {@link
     * ExpandedInvoiceSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `invoice`; `null` when expanded and there is no related invoice.
     * previous_attributes.invoice.anyOf[1] (Value): {@link
     * ExpandedInvoiceSummaryPreviousAttributes}. previous_attributes.invoice.anyOf[2] (Value):
     * null. previous_attributes.invoice_id (Optional): string or null. ID of the invoice a session
     * of type invoice collects payment for. previous_attributes.invoice_id.anyOf[1] (Value):
     * string. ID of the invoice a session of type invoice collects payment for. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.invoice_id.anyOf[2] (Value): null.
     * previous_attributes.is_in_recovery (Optional): boolean or null. Whether the checkout is in
     * its payment recovery window after its deadline. The checkout credential can recover only an
     * attempt it started. Merchant reads can also report a merchant-started attempt.
     * previous_attributes.is_in_recovery.anyOf[1] (Value): boolean. Whether the checkout is in its
     * payment recovery window after its deadline. The checkout credential can recover only an
     * attempt it started. Merchant reads can also report a merchant-started attempt.
     * previous_attributes.is_in_recovery.anyOf[2] (Value): null. previous_attributes.legal
     * (Optional): {@link CheckoutLegalConfigPreviousAttributes} or null. The terms and policy
     * links this session shows the buyer, and whether the buyer must accept the terms.
     * previous_attributes.legal.anyOf[1] (Value): {@link CheckoutLegalConfigPreviousAttributes}.
     * previous_attributes.legal.anyOf[2] (Value): null. previous_attributes.merchant_id
     * (Optional): string or null. ID of the merchant this resource belongs to.
     * previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the merchant this resource
     * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.on_account_invoice_id (Optional): string or null. ID of the invoice
     * Flint issued when the buyer placed the order on account.
     * previous_attributes.on_account_invoice_id.anyOf[1] (Value): string. ID of the invoice Flint
     * issued when the buyer placed the order on account. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.on_account_invoice_id.anyOf[2]
     * (Value): null. previous_attributes.order (Optional): {@link
     * ExpandedOrderSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. ID of the order the session collects payment for, fixed at creation. Absent
     * when the session has no order. previous_attributes.order_id.anyOf[1] (Value): string. ID of
     * the order the session collects payment for, fixed at creation. Absent when the session has
     * no order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2]
     * (Value): null. previous_attributes.page_origin (Optional): string or null. Origin of the
     * merchant's page for this headless or embedded checkout. Omitted when unset.
     * previous_attributes.page_origin.anyOf[1] (Value): string. Origin of the merchant's page for
     * this headless or embedded checkout. Omitted when unset.
     * previous_attributes.page_origin.anyOf[2] (Value): null.
     * previous_attributes.payment_collection (Optional): {@link
     * PaymentCollectionPreviousAttributes} or null. Guidance for collecting a payment source.
     * Checkout-credential reads include it only while the session is open. Returned only to the
     * checkout credential; never in webhook payloads.
     * previous_attributes.payment_collection.anyOf[1] (Value): {@link
     * PaymentCollectionPreviousAttributes}. previous_attributes.payment_collection.anyOf[2]
     * (Value): null. previous_attributes.payment_intent_ids (Optional): Array of string or null.
     * IDs of the payment intents for the session's order. Absent when the order has none.
     * previous_attributes.payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment
     * intents for the session's order. Absent when the order has none.
     * previous_attributes.payment_intent_ids.anyOf[1][] (Value): string. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R". previous_attributes.payment_intent_ids.anyOf[2] (Value):
     * null. previous_attributes.payment_intents (Optional): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_intents`: summaries of the payment intents in `payment_intent_ids`.
     * previous_attributes.payment_intents.anyOf[1] (Value): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes}. Present only when `expand` includes
     * `payment_intents`: summaries of the payment intents in `payment_intent_ids`.
     * previous_attributes.payment_intents.anyOf[1][] (Value): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes}.
     * previous_attributes.payment_intents.anyOf[2] (Value): null. previous_attributes.payment_link
     * (Optional): {@link ExpandedPaymentLinkSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `payment_link`; `null` when expanded and there is no related payment link.
     * previous_attributes.payment_link.anyOf[1] (Value): {@link
     * ExpandedPaymentLinkSummaryPreviousAttributes}. previous_attributes.payment_link.anyOf[2]
     * (Value): null. previous_attributes.payment_link_id (Optional): string or null. ID of the
     * payment link that started this session. Omitted from buyer reads when the session has ended
     * after a failed bank payment. Also absent for sessions created without a payment link.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. ID of the payment link that
     * started this session. Omitted from buyer reads when the session has ended after a failed
     * bank payment. Also absent for sessions created without a payment link. Example:
     * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_return_url (Optional): string or null. Absolute HTTPS URL where
     * Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is
     * required when the session offers Affirm. For embedded checkout it is optional and must be on
     * page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the
     * session there to show the result. Use a URL without credentials, a query, or a fragment,
     * such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs.
     * For embedded checkout this includes names ending in .localhost. Up to 2,048 characters.
     * previous_attributes.payment_return_url.anyOf[1] (Value): string. Absolute HTTPS URL where
     * Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is
     * required when the session offers Affirm. For embedded checkout it is optional and must be on
     * page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the
     * session there to show the result. Use a URL without credentials, a query, or a fragment,
     * such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs.
     * For embedded checkout this includes names ending in .localhost. Up to 2,048 characters.
     * Format: uri. maxLength: 2048. Example: "https://example.com/receipt".
     * previous_attributes.payment_return_url.anyOf[2] (Value): null. previous_attributes.payments
     * (Optional): {@link CheckoutPaymentConfigPreviousAttributes} or null. Configured payment
     * options for merchant credentials; currently available payment options for the checkout
     * credential. previous_attributes.payments.anyOf[1] (Value): {@link
     * CheckoutPaymentConfigPreviousAttributes}. previous_attributes.payments.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The platform fee rule that the session was
     * created with. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.prefill (Optional): {@link CheckoutPrefillPreviousAttributes} or
     * null. Contact details and addresses to fill in for the buyer, who can change them. For a
     * customer with saved addresses, Flint fills in any address you leave out, and reads include
     * it. With quick_pay or subscription_plan and automatic tax on, a prefilled address sets the
     * order's tax location. Not changed by what the buyer types; for that, read buyer_contact.
     * customer_prefill is what the checkout credential reads from the customer record.
     * previous_attributes.prefill.anyOf[1] (Value): {@link CheckoutPrefillPreviousAttributes}.
     * previous_attributes.prefill.anyOf[2] (Value): null. previous_attributes.problems (Optional):
     * Array of {@link CheckoutProblemResourcePreviousAttributes} or null. Named conditions that
     * affect checkout completion. Follow each problem's remediation action instead of
     * reconstructing delivery lifecycle rules in the client. payment_in_progress means another
     * payment for the order must finish before this checkout can complete. out_of_stock means the
     * order's requested quantities exceed the stock available as of this read; webhooks omit it.
     * When Flint cannot read the checkout's delivery, the read still succeeds and reports
     * delivery_unreadable; its remediation says whether reading the session again can succeed, and
     * its next action's reason_code names the error. previous_attributes.problems.anyOf[1]
     * (Value): Array of {@link CheckoutProblemResourcePreviousAttributes}. Named conditions that
     * affect checkout completion. Follow each problem's remediation action instead of
     * reconstructing delivery lifecycle rules in the client. payment_in_progress means another
     * payment for the order must finish before this checkout can complete. out_of_stock means the
     * order's requested quantities exceed the stock available as of this read; webhooks omit it.
     * When Flint cannot read the checkout's delivery, the read still succeeds and reports
     * delivery_unreadable; its remediation says whether reading the session again can succeed, and
     * its next action's reason_code names the error. previous_attributes.problems.anyOf[1][]
     * (Value): {@link CheckoutProblemResourcePreviousAttributes}.
     * previous_attributes.problems.anyOf[2] (Value): null. previous_attributes.promotion_config
     * (Optional): {@link CheckoutPromotionConfigPreviousAttributes} or null. Whether automatic
     * promotions apply to this session and whether the buyer can enter promotion codes.
     * previous_attributes.promotion_config.anyOf[1] (Value): {@link
     * CheckoutPromotionConfigPreviousAttributes}. previous_attributes.promotion_config.anyOf[2]
     * (Value): null. previous_attributes.redirects (Optional): {@link
     * CheckoutRedirectsPreviousAttributes} or null. Where Flint Checkout sends the buyer. For
     * embedded checkout, only success_url is accepted and it must be on page_origin. Embedded
     * checkout reports cancel and expiry to the opening page through events. For headless
     * checkout, use payment_return_url. previous_attributes.redirects.anyOf[1] (Value): {@link
     * CheckoutRedirectsPreviousAttributes}. previous_attributes.redirects.anyOf[2] (Value): null.
     * previous_attributes.refunds (Optional): Array of {@link
     * WebhookSnapshotBuyerRefundPreviousAttributes} or null. All buyer-visible refunds on this
     * session’s order, including refunds made by the store. Uses the same buyer projection as
     * /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are
     * none, and omitted from other responses and webhooks. A failed refund with failure_reason
     * refund_abandoned could not be completed: tell the buyer to contact the store to get their
     * money back. previous_attributes.refunds.anyOf[1] (Value): Array of {@link
     * WebhookSnapshotBuyerRefundPreviousAttributes}. All buyer-visible refunds on this session’s
     * order, including refunds made by the store. Uses the same buyer projection as
     * /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are
     * none, and omitted from other responses and webhooks. A failed refund with failure_reason
     * refund_abandoned could not be completed: tell the buyer to contact the store to get their
     * money back. previous_attributes.refunds.anyOf[1][] (Value): {@link
     * WebhookSnapshotBuyerRefundPreviousAttributes}. previous_attributes.refunds.anyOf[2] (Value):
     * null. previous_attributes.setup_collection (Optional): {@link
     * SetupCollectionPreviousAttributes} or null. Guidance for collecting a payment method to
     * save. Checkout-credential reads include it only while the session is open. Returned only to
     * the checkout credential; never in webhook payloads.
     * previous_attributes.setup_collection.anyOf[1] (Value): {@link
     * SetupCollectionPreviousAttributes}. previous_attributes.setup_collection.anyOf[2] (Value):
     * null. previous_attributes.shop_id (Optional): string or null. ID of the shop that started
     * checkout. previous_attributes.shop_id.anyOf[1] (Value): string. ID of the shop that started
     * checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". previous_attributes.shop_id.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. Where the session is
     * in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a
     * session that is not open ended. Value enum: "open", "paid", "partially_paid", "expired",
     * "closed", "invalidated", "placed". previous_attributes.status.anyOf[1] (Value): string.
     * Where the session is in its lifecycle. Only an `open` session accepts payment.
     * `terminal_reason` says why a session that is not open ended. Value enum: "open", "paid",
     * "partially_paid", "expired", "closed", "invalidated", "placed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_ids
     * (Optional): Array of string or null. IDs of subscriptions created by this session. Empty
     * until provisioning finishes and for sessions paid before Flint recorded this link. This list
     * can change without a session event or version change. Subscribe to subscription.created for
     * new links. previous_attributes.subscription_ids.anyOf[1] (Value): Array of string. IDs of
     * subscriptions created by this session. Empty until provisioning finishes and for sessions
     * paid before Flint recorded this link. This list can change without a session event or
     * version change. Subscribe to subscription.created for new links.
     * previous_attributes.subscription_ids.anyOf[1][] (Value): string. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM". previous_attributes.subscription_ids.anyOf[2] (Value):
     * null. previous_attributes.subscription_plan_id (Optional): string or null. ID of the
     * subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for
     * other types. previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the
     * subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for
     * other types. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     * previous_attributes.subscription_plan_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_terms (Optional): {@link
     * CheckoutSubscriptionTermsPreviousAttributes} or null. Renewal terms a subscription checkout
     * commits the buyer to. Frozen when the session's order was created, so later plan changes do
     * not alter them. Absent when the checkout starts no subscription.
     * previous_attributes.subscription_terms.anyOf[1] (Value): {@link
     * CheckoutSubscriptionTermsPreviousAttributes}.
     * previous_attributes.subscription_terms.anyOf[2] (Value): null.
     * previous_attributes.superseding_checkout_session_id (Optional): string or null. ID of the
     * session that replaced this one. Present when `terminal_reason` is `superseded`.
     * previous_attributes.superseding_checkout_session_id.anyOf[1] (Value): string. ID of the
     * session that replaced this one. Present when `terminal_reason` is `superseded`. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN".
     * previous_attributes.superseding_checkout_session_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts now, computed from stored checkout state without checking the caller's
     * permissions. Contains close while open and place_on_account when the current customer and
     * order qualify. Empty when the session ends. [] enum: "close", "place_on_account".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * Flint accepts now, computed from stored checkout state without checking the caller's
     * permissions. Contains close while open and place_on_account when the current customer and
     * order qualify. Empty when the session ends. [] enum: "close", "place_on_account".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "close",
     * "place_on_account". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.surface (Optional): string or null. How the buyer opens checkout. A
     * hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout
     * from your page. A headless session uses your own checkout UI. Value enum: "hosted",
     * "headless", "embedded". previous_attributes.surface.anyOf[1] (Value): string. How the buyer
     * opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens
     * Flint Checkout from your page. A headless session uses your own checkout UI. Value enum:
     * "hosted", "headless", "embedded". previous_attributes.surface.anyOf[2] (Value): null.
     * previous_attributes.tax (Optional): {@link CheckoutSessionTaxPreviousAttributes} or null.
     * The session's tax settings. Omitted when the session sets none.
     * previous_attributes.tax.anyOf[1] (Value): {@link CheckoutSessionTaxPreviousAttributes}.
     * previous_attributes.tax.anyOf[2] (Value): null. previous_attributes.terminal_reason
     * (Optional): string or null. Why the session ended. The checkout credential can still read
     * its own closed, expired, or placed session. placed_on_account means the buyer placed the
     * order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated
     * sessions when payment succeeds or partially succeeds outside the session. order_mutated
     * applies when an edit closes or completes its order, or ends an invoice, return-resolution,
     * or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A
     * session already past expires_at ends with expired before the edit is applied. Value enum:
     * "payment_succeeded", "payment_partially_succeeded", "expired", "closed_by_merchant",
     * "order_mutated", "superseded", "order_paid_elsewhere", "invoice_paid_elsewhere",
     * "invoice_voided", "invoice_uncollectible", "invoice_balance_changed", "placed_on_account".
     * previous_attributes.terminal_reason.anyOf[1] (Value): string. Why the session ended. The
     * checkout credential can still read its own closed, expired, or placed session.
     * placed_on_account means the buyer placed the order and Flint issued its invoice.
     * order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially
     * succeeds outside the session. order_mutated applies when an edit closes or completes its
     * order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant
     * edits keep hosted and headless sessions open. A session already past expires_at ends with
     * expired before the edit is applied. Value enum: "payment_succeeded",
     * "payment_partially_succeeded", "expired", "closed_by_merchant", "order_mutated",
     * "superseded", "order_paid_elsewhere", "invoice_paid_elsewhere", "invoice_voided",
     * "invoice_uncollectible", "invoice_balance_changed", "placed_on_account".
     * previous_attributes.terminal_reason.anyOf[2] (Value): null. previous_attributes.theme
     * (Optional): {@link CheckoutThemePreviousAttributes} or null. The theme checkout renders
     * with: your branding settings at creation, with the session's `title`, `primary_color`, and
     * `accent_color` over them. A session sets only those three. A logo choice can be the only
     * field in the theme. The default header style alone leaves the theme omitted.
     * previous_attributes.theme.anyOf[1] (Value): {@link CheckoutThemePreviousAttributes}.
     * previous_attributes.theme.anyOf[2] (Value): null. previous_attributes.tip (Optional): {@link
     * CheckoutTipConfigPreviousAttributes} or null. The tip options this session offers the buyer.
     * previous_attributes.tip.anyOf[1] (Value): {@link CheckoutTipConfigPreviousAttributes}.
     * previous_attributes.tip.anyOf[2] (Value): null. previous_attributes.type (Optional): string
     * or null. What the session collects payment for, fixed at creation. Value enum: "order",
     * "quick_pay", "subscription_plan", "invoice", "payment_link", "shop".
     * previous_attributes.type.anyOf[1] (Value): string. What the session collects payment for,
     * fixed at creation. Value enum: "order", "quick_pay", "subscription_plan", "invoice",
     * "payment_link", "shop". previous_attributes.type.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Persisted version of this
     * resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields:
         * `can_place_on_account`, `on_account_unavailable_reason`, `on_account_terms`,
         * `custom_field_values`, `url`, `recovery_payment_attempt_id`, `recovery_expires_at`,
         * `can_identify_customer`, `can_apply_customer_prices`, `can_save_payment_method`,
         * `save_payment_method_types`, `save_payment_method_requires_verification`,
         * `pay_to_new_address_requires_verification`, `can_save_payment_method_with_phone`,
         * `payment_method_save`, `customer_prefill`, `merchant_support`, `merchant_name`,
         * `show_flint_mark`, `merchant_logo`, `merchant_icon`, `payment_link_image`,
         * `platform_fee`, `customer_account_url`.
         */
        "object": WebhookCheckoutSession;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. active_payment_attempt (Optional): {@link
         * WebhookSnapshotOrderPaymentAttemptPreviousAttributes} or null. The payment attempt now
         * collecting this checkout's order, the same attempt as the order's
         * active_payment_attempt. Read it to recover after losing a pay response, and resume it
         * only when is_resumable is true. Omitted when no attempt is active. Pending actions that
         * open a URL are left out; the pay response carries them. active_payment_attempt.anyOf[1]
         * (Value): {@link WebhookSnapshotOrderPaymentAttemptPreviousAttributes}.
         * active_payment_attempt.anyOf[2] (Value): null. buyer_contact (Optional): {@link
         * CheckoutBuyerContactPreviousAttributes} or null. Contact the buyer entered in checkout
         * before paying, saved with the session's checkout credential. Separate from
         * merchant-supplied prefill and customer_prefill from the customer record. Omitted until
         * the buyer saves or clears a field. When a checkout session payment omits
         * buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint clears the
         * contact 30 days after the session ends, and when a customer linked to the session is
         * deleted. buyer_contact.anyOf[1] (Value): {@link CheckoutBuyerContactPreviousAttributes}.
         * buyer_contact.anyOf[2] (Value): null. buyer_fields (Optional): {@link
         * CheckoutBuyerFieldsPreviousAttributes} or null. What checkout asks the buyer for.
         * Address and contact requirements use your checkout settings when omitted. Company name
         * collection and marketing opt-in are off unless configured here. buyer_fields.anyOf[1]
         * (Value): {@link CheckoutBuyerFieldsPreviousAttributes}. buyer_fields.anyOf[2] (Value):
         * null. can_apply_promotion_code (Optional): boolean or null. Whether to offer
         * promotion-code entry now. True only while the session is open, is not in recovery, and
         * merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins;
         * null offers entry only when this merchant has an active code promotion whose schedule
         * includes now, in the session's environment. Recomputed on each read. This hint does not
         * change code admission: checkout lifecycle, promotion_config, and merchant policy still
         * apply. can_apply_promotion_code.anyOf[1] (Value): boolean. Whether to offer
         * promotion-code entry now. True only while the session is open, is not in recovery, and
         * merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins;
         * null offers entry only when this merchant has an active code promotion whose schedule
         * includes now, in the session's environment. Recomputed on each read. This hint does not
         * change code admission: checkout lifecycle, promotion_config, and merchant policy still
         * apply. can_apply_promotion_code.anyOf[2] (Value): null. checkout_session_id (Optional):
         * string or null. Unique identifier for this checkout session, prefixed `cs_`.
         * checkout_session_id.anyOf[1] (Value): string. Unique identifier for this checkout
         * session, prefixed `cs_`. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
         * checkout_session_id.anyOf[2] (Value): null. client_reference (Optional): string or null.
         * Your server sets this reference when it creates the checkout session or order. For
         * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. client_reference.anyOf[1] (Value):
         * string. Your server sets this reference when it creates the checkout session or order.
         * For checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
         * client_reference.anyOf[2] (Value): null. closed_reason_message (Optional): string or
         * null. The note supplied when the checkout session was closed.
         * closed_reason_message.anyOf[1] (Value): string. The note supplied when the checkout
         * session was closed. closed_reason_message.anyOf[2] (Value): null. completion_outcome
         * (Optional): string or null. The buyer's outcome, derived from the session status and its
         * active payment attempt. Null when the buyer has not finished or the session ended
         * without payment. payment_intent.processing and payment_intent.payment_failed signal
         * changes while a payment is settling, without advancing the session version. Value enum:
         * "paid", "partially_paid", "placed_on_account", "processing", null.
         * completion_outcome.anyOf[1] (Value): string. The buyer's outcome, derived from the
         * session status and its active payment attempt. Null when the buyer has not finished or
         * the session ended without payment. payment_intent.processing and
         * payment_intent.payment_failed signal changes while a payment is settling, without
         * advancing the session version. Value enum: "paid", "partially_paid",
         * "placed_on_account", "processing", null. completion_outcome.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. custom_field_answers (Optional): Array of {@link
         * CustomFieldAnswerPreviousAttributes} or null. Saved answers in question order. An
         * unchecked checkbox appears as false when that answer was saved. For payment link
         * sessions, these are the answers recorded on the order when the link was resolved. Empty
         * when there are no answers or the answers were erased. Returned only to merchant
         * credentials; omitted for buyer credentials. Always present with merchant credentials.
         * custom_field_answers.anyOf[1] (Value): Array of {@link
         * CustomFieldAnswerPreviousAttributes}. Saved answers in question order. An unchecked
         * checkbox appears as false when that answer was saved. For payment link sessions, these
         * are the answers recorded on the order when the link was resolved. Empty when there are
         * no answers or the answers were erased. Returned only to merchant credentials; omitted
         * for buyer credentials. Always present with merchant credentials. maxItems: 20.
         * custom_field_answers.anyOf[1][] (Value): {@link CustomFieldAnswerPreviousAttributes}.
         * custom_field_answers.anyOf[2] (Value): null. custom_fields (Optional): Array of {@link
         * CustomFieldPreviousAttributes} or null. Questions defined for this session, in display
         * order. Returns an empty list when there are no session questions. Older stored responses
         * and webhook payloads may omit this field. custom_fields.anyOf[1] (Value): Array of
         * {@link CustomFieldPreviousAttributes}. Questions defined for this session, in display
         * order. Returns an empty list when there are no session questions. Older stored responses
         * and webhook payloads may omit this field. maxItems: 20. custom_fields.anyOf[1][]
         * (Value): {@link CustomFieldPreviousAttributes}. custom_fields.anyOf[2] (Value): null.
         * custom_text (Optional): {@link CheckoutCustomTextConfigPreviousAttributes} or null. The
         * custom text this session shows in checkout. custom_text.anyOf[1] (Value): {@link
         * CheckoutCustomTextConfigPreviousAttributes}. custom_text.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The customer of
         * the session's order. Omitted when the order has none. A checkout credential issued for
         * this session acts for this customer. Add expand=customer to include the customer.
         * customer_id.anyOf[1] (Value): string. The customer of the session's order. Omitted when
         * the order has none. A checkout credential issued for this session acts for this
         * customer. Add expand=customer to include the customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. delivery
         * (Optional): {@link CheckoutDerivedDeliveryResourcePreviousAttributes} or null. Current
         * delivery choices for Flint-owned pricing. External pricing reports
         * requires_explicit_quote; reading this field does not request a delivery quote. Omitted
         * when the session is not open, has no order, or Flint cannot read its delivery.
         * delivery.anyOf[1] (Value): {@link CheckoutDerivedDeliveryResourcePreviousAttributes}.
         * delivery.anyOf[2] (Value): null. delivery_method_ids (Optional): Array of string or
         * null. Immutable delivery method assignment captured when the checkout was created.
         * delivery_method_ids.anyOf[1] (Value): Array of string. Immutable delivery method
         * assignment captured when the checkout was created. delivery_method_ids.anyOf[1][]
         * (Value): string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
         * delivery_method_ids.anyOf[2] (Value): null. delivery_selection_required (Optional):
         * boolean or null. Whether the order has at least one remaining quote-resolved fulfillment
         * choice that must be selected before payment. delivery_selection_required.anyOf[1]
         * (Value): boolean. Whether the order has at least one remaining quote-resolved
         * fulfillment choice that must be selected before payment.
         * delivery_selection_required.anyOf[2] (Value): null. expires_at (Optional): string or
         * null. RFC3339 timestamp. expires_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null.
         * expires_in_seconds (Optional): integer or null. The lifetime the session got. expires_at
         * is its deadline. Omitted for invoice sessions, which take their deadline from the
         * invoice. expires_in_seconds.anyOf[1] (Value): integer. The lifetime the session got.
         * expires_at is its deadline. Omitted for invoice sessions, which take their deadline from
         * the invoice. Format: int64. expires_in_seconds.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null.
         * gift_card_challenge (Optional): {@link CheckoutGiftCardChallengePreviousAttributes} or
         * null. Where the buyer completes a gift card challenge for this checkout. Returned on
         * single-session reads, session create and update responses, checkout launch results, and
         * customer verification confirmation results while the session is open and can show the
         * challenge. Omitted from lists, webhooks, expanded resources, and delivery selection
         * results. gift_card_challenge.anyOf[1] (Value): {@link
         * CheckoutGiftCardChallengePreviousAttributes}. gift_card_challenge.anyOf[2] (Value):
         * null. inventory_reservation_ids (Optional): Array of string or null. Immutable cart hold
         * IDs authorized by the merchant at session creation. Omitted when empty and from
         * checkout-credential responses. Buyer and merchant delivery requests that omit IDs use
         * eligible bound holds; explicit merchant IDs replace the binding for that request. First
         * adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot
         * adopt stock, and replacements never inherit the binding. Unused cart units retain their
         * own release and expiration lifecycle. inventory_reservation_ids.anyOf[1] (Value): Array
         * of string. Immutable cart hold IDs authorized by the merchant at session creation.
         * Omitted when empty and from checkout-credential responses. Buyer and merchant delivery
         * requests that omit IDs use eligible bound holds; explicit merchant IDs replace the
         * binding for that request. First adopter wins when sessions share a hold. Invalidated or
         * otherwise ended sessions cannot adopt stock, and replacements never inherit the binding.
         * Unused cart units retain their own release and expiration lifecycle.
         * inventory_reservation_ids.anyOf[1][] (Value): string. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_ids.anyOf[2] (Value): null.
         * invoice (Optional): {@link ExpandedInvoiceSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `invoice`; `null` when expanded and there is no related
         * invoice. invoice.anyOf[1] (Value): {@link ExpandedInvoiceSummaryPreviousAttributes}.
         * invoice.anyOf[2] (Value): null. invoice_id (Optional): string or null. ID of the invoice
         * a session of type invoice collects payment for. invoice_id.anyOf[1] (Value): string. ID
         * of the invoice a session of type invoice collects payment for. Example:
         * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null. is_in_recovery
         * (Optional): boolean or null. Whether the checkout is in its payment recovery window
         * after its deadline. The checkout credential can recover only an attempt it started.
         * Merchant reads can also report a merchant-started attempt. is_in_recovery.anyOf[1]
         * (Value): boolean. Whether the checkout is in its payment recovery window after its
         * deadline. The checkout credential can recover only an attempt it started. Merchant reads
         * can also report a merchant-started attempt. is_in_recovery.anyOf[2] (Value): null. legal
         * (Optional): {@link CheckoutLegalConfigPreviousAttributes} or null. The terms and policy
         * links this session shows the buyer, and whether the buyer must accept the terms.
         * legal.anyOf[1] (Value): {@link CheckoutLegalConfigPreviousAttributes}. legal.anyOf[2]
         * (Value): null. merchant_id (Optional): string or null. ID of the merchant this resource
         * belongs to. merchant_id.anyOf[1] (Value): string. ID of the merchant this resource
         * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value):
         * null. metadata (Optional): {@link MetadataMap} or null. Stored caller-owned key-value
         * data. See `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value):
         * {@link MetadataMap}. metadata.anyOf[2] (Value): null. on_account_invoice_id (Optional):
         * string or null. ID of the invoice Flint issued when the buyer placed the order on
         * account. on_account_invoice_id.anyOf[1] (Value): string. ID of the invoice Flint issued
         * when the buyer placed the order on account. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
         * on_account_invoice_id.anyOf[2] (Value): null. order (Optional): {@link
         * ExpandedOrderSummaryPreviousAttributes} or null. Present only when `expand` includes
         * `order`; `null` when expanded and there is no related order. order.anyOf[1] (Value):
         * {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. ID of the order the session collects payment for, fixed at
         * creation. Absent when the session has no order. order_id.anyOf[1] (Value): string. ID of
         * the order the session collects payment for, fixed at creation. Absent when the session
         * has no order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value):
         * null. page_origin (Optional): string or null. Origin of the merchant's page for this
         * headless or embedded checkout. Omitted when unset. page_origin.anyOf[1] (Value): string.
         * Origin of the merchant's page for this headless or embedded checkout. Omitted when
         * unset. page_origin.anyOf[2] (Value): null. payment_collection (Optional): {@link
         * PaymentCollectionPreviousAttributes} or null. Guidance for collecting a payment source.
         * Checkout-credential reads include it only while the session is open. Returned only to
         * the checkout credential; never in webhook payloads. payment_collection.anyOf[1] (Value):
         * {@link PaymentCollectionPreviousAttributes}. payment_collection.anyOf[2] (Value): null.
         * payment_intent_ids (Optional): Array of string or null. IDs of the payment intents for
         * the session's order. Absent when the order has none. payment_intent_ids.anyOf[1]
         * (Value): Array of string. IDs of the payment intents for the session's order. Absent
         * when the order has none. payment_intent_ids.anyOf[1][] (Value): string. Example:
         * "pi_01KEZF7C00G8H9D509YEV22P7R". payment_intent_ids.anyOf[2] (Value): null.
         * payment_intents (Optional): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `payment_intents`: summaries of the payment intents in `payment_intent_ids`.
         * payment_intents.anyOf[1] (Value): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. Present only when `expand` includes
         * `payment_intents`: summaries of the payment intents in `payment_intent_ids`.
         * payment_intents.anyOf[1][] (Value): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. payment_intents.anyOf[2] (Value): null.
         * payment_link (Optional): {@link ExpandedPaymentLinkSummaryPreviousAttributes} or null.
         * Present only when `expand` includes `payment_link`; `null` when expanded and there is no
         * related payment link. payment_link.anyOf[1] (Value): {@link
         * ExpandedPaymentLinkSummaryPreviousAttributes}. payment_link.anyOf[2] (Value): null.
         * payment_link_id (Optional): string or null. ID of the payment link that started this
         * session. Omitted from buyer reads when the session has ended after a failed bank
         * payment. Also absent for sessions created without a payment link.
         * payment_link_id.anyOf[1] (Value): string. ID of the payment link that started this
         * session. Omitted from buyer reads when the session has ended after a failed bank
         * payment. Also absent for sessions created without a payment link. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null.
         * payment_return_url (Optional): string or null. Absolute HTTPS URL where Flint sends the
         * buyer after a redirect payment such as Affirm. For headless checkout it is required when
         * the session offers Affirm. For embedded checkout it is optional and must be on
         * page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the
         * session there to show the result. Use a URL without credentials, a query, or a fragment,
         * such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback
         * URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048
         * characters. payment_return_url.anyOf[1] (Value): string. Absolute HTTPS URL where Flint
         * sends the buyer after a redirect payment such as Affirm. For headless checkout it is
         * required when the session offers Affirm. For embedded checkout it is optional and must
         * be on page_origin. Use Punycode for internationalized hostnames on embedded checkout.
         * Read the session there to show the result. Use a URL without credentials, a query, or a
         * fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP
         * loopback URLs. For embedded checkout this includes names ending in .localhost. Up to
         * 2,048 characters. Format: uri. maxLength: 2048. Example: "https://example.com/receipt".
         * payment_return_url.anyOf[2] (Value): null. payments (Optional): {@link
         * CheckoutPaymentConfigPreviousAttributes} or null. Configured payment options for
         * merchant credentials; currently available payment options for the checkout credential.
         * payments.anyOf[1] (Value): {@link CheckoutPaymentConfigPreviousAttributes}.
         * payments.anyOf[2] (Value): null. platform_fee_rule (Optional): {@link
         * PlatformFeeRulePreviousAttributes} or null. The platform fee rule that the session was
         * created with. platform_fee_rule.anyOf[1] (Value): {@link
         * PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null. prefill
         * (Optional): {@link CheckoutPrefillPreviousAttributes} or null. Contact details and
         * addresses to fill in for the buyer, who can change them. For a customer with saved
         * addresses, Flint fills in any address you leave out, and reads include it. With
         * quick_pay or subscription_plan and automatic tax on, a prefilled address sets the
         * order's tax location. Not changed by what the buyer types; for that, read buyer_contact.
         * customer_prefill is what the checkout credential reads from the customer record.
         * prefill.anyOf[1] (Value): {@link CheckoutPrefillPreviousAttributes}. prefill.anyOf[2]
         * (Value): null. problems (Optional): Array of {@link
         * CheckoutProblemResourcePreviousAttributes} or null. Named conditions that affect
         * checkout completion. Follow each problem's remediation action instead of reconstructing
         * delivery lifecycle rules in the client. payment_in_progress means another payment for
         * the order must finish before this checkout can complete. out_of_stock means the order's
         * requested quantities exceed the stock available as of this read; webhooks omit it. When
         * Flint cannot read the checkout's delivery, the read still succeeds and reports
         * delivery_unreadable; its remediation says whether reading the session again can succeed,
         * and its next action's reason_code names the error. problems.anyOf[1] (Value): Array of
         * {@link CheckoutProblemResourcePreviousAttributes}. Named conditions that affect checkout
         * completion. Follow each problem's remediation action instead of reconstructing delivery
         * lifecycle rules in the client. payment_in_progress means another payment for the order
         * must finish before this checkout can complete. out_of_stock means the order's requested
         * quantities exceed the stock available as of this read; webhooks omit it. When Flint
         * cannot read the checkout's delivery, the read still succeeds and reports
         * delivery_unreadable; its remediation says whether reading the session again can succeed,
         * and its next action's reason_code names the error. problems.anyOf[1][] (Value): {@link
         * CheckoutProblemResourcePreviousAttributes}. problems.anyOf[2] (Value): null.
         * promotion_config (Optional): {@link CheckoutPromotionConfigPreviousAttributes} or null.
         * Whether automatic promotions apply to this session and whether the buyer can enter
         * promotion codes. promotion_config.anyOf[1] (Value): {@link
         * CheckoutPromotionConfigPreviousAttributes}. promotion_config.anyOf[2] (Value): null.
         * redirects (Optional): {@link CheckoutRedirectsPreviousAttributes} or null. Where Flint
         * Checkout sends the buyer. For embedded checkout, only success_url is accepted and it
         * must be on page_origin. Embedded checkout reports cancel and expiry to the opening page
         * through events. For headless checkout, use payment_return_url. redirects.anyOf[1]
         * (Value): {@link CheckoutRedirectsPreviousAttributes}. redirects.anyOf[2] (Value): null.
         * refunds (Optional): Array of {@link WebhookSnapshotBuyerRefundPreviousAttributes} or
         * null. All buyer-visible refunds on this session’s order, including refunds made by the
         * store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session
         * reads as an array, with [] when there are none, and omitted from other responses and
         * webhooks. A failed refund with failure_reason refund_abandoned could not be completed:
         * tell the buyer to contact the store to get their money back. refunds.anyOf[1] (Value):
         * Array of {@link WebhookSnapshotBuyerRefundPreviousAttributes}. All buyer-visible refunds
         * on this session’s order, including refunds made by the store. Uses the same buyer
         * projection as /v1/me/refunds. Included on GET single-session reads as an array, with []
         * when there are none, and omitted from other responses and webhooks. A failed refund with
         * failure_reason refund_abandoned could not be completed: tell the buyer to contact the
         * store to get their money back. refunds.anyOf[1][] (Value): {@link
         * WebhookSnapshotBuyerRefundPreviousAttributes}. refunds.anyOf[2] (Value): null.
         * setup_collection (Optional): {@link SetupCollectionPreviousAttributes} or null. Guidance
         * for collecting a payment method to save. Checkout-credential reads include it only while
         * the session is open. Returned only to the checkout credential; never in webhook
         * payloads. setup_collection.anyOf[1] (Value): {@link SetupCollectionPreviousAttributes}.
         * setup_collection.anyOf[2] (Value): null. shop_id (Optional): string or null. ID of the
         * shop that started checkout. shop_id.anyOf[1] (Value): string. ID of the shop that
         * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". shop_id.anyOf[2] (Value):
         * null. status (Optional): string or null. Where the session is in its lifecycle. Only an
         * `open` session accepts payment. `terminal_reason` says why a session that is not open
         * ended. Value enum: "open", "paid", "partially_paid", "expired", "closed", "invalidated",
         * "placed". status.anyOf[1] (Value): string. Where the session is in its lifecycle. Only
         * an `open` session accepts payment. `terminal_reason` says why a session that is not open
         * ended. Value enum: "open", "paid", "partially_paid", "expired", "closed", "invalidated",
         * "placed". status.anyOf[2] (Value): null. subscription_ids (Optional): Array of string or
         * null. IDs of subscriptions created by this session. Empty until provisioning finishes
         * and for sessions paid before Flint recorded this link. This list can change without a
         * session event or version change. Subscribe to subscription.created for new links.
         * subscription_ids.anyOf[1] (Value): Array of string. IDs of subscriptions created by this
         * session. Empty until provisioning finishes and for sessions paid before Flint recorded
         * this link. This list can change without a session event or version change. Subscribe to
         * subscription.created for new links. subscription_ids.anyOf[1][] (Value): string.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_ids.anyOf[2] (Value): null.
         * subscription_plan_id (Optional): string or null. ID of the subscription plan a session
         * of type `subscription_plan` signs the buyer up for. Absent for other types.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan a session of
         * type `subscription_plan` signs the buyer up for. Absent for other types. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * subscription_terms (Optional): {@link CheckoutSubscriptionTermsPreviousAttributes} or
         * null. Renewal terms a subscription checkout commits the buyer to. Frozen when the
         * session's order was created, so later plan changes do not alter them. Absent when the
         * checkout starts no subscription. subscription_terms.anyOf[1] (Value): {@link
         * CheckoutSubscriptionTermsPreviousAttributes}. subscription_terms.anyOf[2] (Value): null.
         * superseding_checkout_session_id (Optional): string or null. ID of the session that
         * replaced this one. Present when `terminal_reason` is `superseded`.
         * superseding_checkout_session_id.anyOf[1] (Value): string. ID of the session that
         * replaced this one. Present when `terminal_reason` is `superseded`. Example:
         * "cs_01KEZF7C004JRWFW43H037MQRN". superseding_checkout_session_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * now, computed from stored checkout state without checking the caller's permissions.
         * Contains close while open and place_on_account when the current customer and order
         * qualify. Empty when the session ends. [] enum: "close", "place_on_account".
         * supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions Flint accepts
         * now, computed from stored checkout state without checking the caller's permissions.
         * Contains close while open and place_on_account when the current customer and order
         * qualify. Empty when the session ends. [] enum: "close", "place_on_account".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "close", "place_on_account".
         * supported_actions.anyOf[2] (Value): null. surface (Optional): string or null. How the
         * buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded
         * session opens Flint Checkout from your page. A headless session uses your own checkout
         * UI. Value enum: "hosted", "headless", "embedded". surface.anyOf[1] (Value): string. How
         * the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded
         * session opens Flint Checkout from your page. A headless session uses your own checkout
         * UI. Value enum: "hosted", "headless", "embedded". surface.anyOf[2] (Value): null. tax
         * (Optional): {@link CheckoutSessionTaxPreviousAttributes} or null. The session's tax
         * settings. Omitted when the session sets none. tax.anyOf[1] (Value): {@link
         * CheckoutSessionTaxPreviousAttributes}. tax.anyOf[2] (Value): null. terminal_reason
         * (Optional): string or null. Why the session ended. The checkout credential can still
         * read its own closed, expired, or placed session. placed_on_account means the buyer
         * placed the order and Flint issued its invoice. order_paid_elsewhere applies only to
         * invalidated sessions when payment succeeds or partially succeeds outside the session.
         * order_mutated applies when an edit closes or completes its order, or ends an invoice,
         * return-resolution, or subscription-plan session. Other merchant edits keep hosted and
         * headless sessions open. A session already past expires_at ends with expired before the
         * edit is applied. Value enum: "payment_succeeded", "payment_partially_succeeded",
         * "expired", "closed_by_merchant", "order_mutated", "superseded", "order_paid_elsewhere",
         * "invoice_paid_elsewhere", "invoice_voided", "invoice_uncollectible",
         * "invoice_balance_changed", "placed_on_account". terminal_reason.anyOf[1] (Value):
         * string. Why the session ended. The checkout credential can still read its own closed,
         * expired, or placed session. placed_on_account means the buyer placed the order and Flint
         * issued its invoice. order_paid_elsewhere applies only to invalidated sessions when
         * payment succeeds or partially succeeds outside the session. order_mutated applies when
         * an edit closes or completes its order, or ends an invoice, return-resolution, or
         * subscription-plan session. Other merchant edits keep hosted and headless sessions open.
         * A session already past expires_at ends with expired before the edit is applied. Value
         * enum: "payment_succeeded", "payment_partially_succeeded", "expired",
         * "closed_by_merchant", "order_mutated", "superseded", "order_paid_elsewhere",
         * "invoice_paid_elsewhere", "invoice_voided", "invoice_uncollectible",
         * "invoice_balance_changed", "placed_on_account". terminal_reason.anyOf[2] (Value): null.
         * theme (Optional): {@link CheckoutThemePreviousAttributes} or null. The theme checkout
         * renders with: your branding settings at creation, with the session's `title`,
         * `primary_color`, and `accent_color` over them. A session sets only those three. A logo
         * choice can be the only field in the theme. The default header style alone leaves the
         * theme omitted. theme.anyOf[1] (Value): {@link CheckoutThemePreviousAttributes}.
         * theme.anyOf[2] (Value): null. tip (Optional): {@link
         * CheckoutTipConfigPreviousAttributes} or null. The tip options this session offers the
         * buyer. tip.anyOf[1] (Value): {@link CheckoutTipConfigPreviousAttributes}. tip.anyOf[2]
         * (Value): null. type (Optional): string or null. What the session collects payment for,
         * fixed at creation. Value enum: "order", "quick_pay", "subscription_plan", "invoice",
         * "payment_link", "shop". type.anyOf[1] (Value): string. What the session collects payment
         * for, fixed at creation. Value enum: "order", "quick_pay", "subscription_plan",
         * "invoice", "payment_link", "shop". type.anyOf[2] (Value): null. updated_at (Optional):
         * string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & (({
            /**
             * The payment attempt now collecting this checkout's order, the same attempt as the
             * order's active_payment_attempt. Read it to recover after losing a pay response, and
             * resume it only when is_resumable is true. Omitted when no attempt is active. Pending
             * actions that open a URL are left out; the pay response carries them. anyOf[1]
             * (Value): {@link WebhookSnapshotOrderPaymentAttemptPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "active_payment_attempt"?: ((WebhookSnapshotOrderPaymentAttemptPreviousAttributes) | (null));
            /**
             * Contact the buyer entered in checkout before paying, saved with the session's
             * checkout credential. Separate from merchant-supplied prefill and customer_prefill
             * from the customer record. Omitted until the buyer saves or clears a field. When a
             * checkout session payment omits buyer_contact.email or buyer_contact.phone, Flint
             * uses these values. Flint clears the contact 30 days after the session ends, and when
             * a customer linked to the session is deleted. anyOf[1] (Value): {@link
             * CheckoutBuyerContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            /**
             * What checkout asks the buyer for. Address and contact requirements use your checkout
             * settings when omitted. Company name collection and marketing opt-in are off unless
             * configured here. anyOf[1] (Value): {@link CheckoutBuyerFieldsPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "buyer_fields"?: ((CheckoutBuyerFieldsPreviousAttributes) | (null));
            /**
             * Whether to offer promotion-code entry now. True only while the session is open, is
             * not in recovery, and merchant promotion policy allows codes. An explicit
             * promotion_config.codes_enabled wins; null offers entry only when this merchant has
             * an active code promotion whose schedule includes now, in the session's environment.
             * Recomputed on each read. This hint does not change code admission: checkout
             * lifecycle, promotion_config, and merchant policy still apply. anyOf[1] (Value):
             * boolean. Whether to offer promotion-code entry now. True only while the session is
             * open, is not in recovery, and merchant promotion policy allows codes. An explicit
             * promotion_config.codes_enabled wins; null offers entry only when this merchant has
             * an active code promotion whose schedule includes now, in the session's environment.
             * Recomputed on each read. This hint does not change code admission: checkout
             * lifecycle, promotion_config, and merchant policy still apply. anyOf[2] (Value):
             * null.
             */
            "can_apply_promotion_code"?: ((boolean) | (null));
            /**
             * Unique identifier for this checkout session, prefixed `cs_`. anyOf[1] (Value):
             * string. Unique identifier for this checkout session, prefixed `cs_`. Example:
             * "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_id"?: ((string) | (null));
            /**
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. anyOf[1] (Value): string.
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * The note supplied when the checkout session was closed. anyOf[1] (Value): string.
             * The note supplied when the checkout session was closed. anyOf[2] (Value): null.
             */
            "closed_reason_message"?: ((string) | (null));
            /**
             * The buyer's outcome, derived from the session status and its active payment attempt.
             * Null when the buyer has not finished or the session ended without payment.
             * payment_intent.processing and payment_intent.payment_failed signal changes while a
             * payment is settling, without advancing the session version. Value enum: "paid",
             * "partially_paid", "placed_on_account", "processing", null. anyOf[1] (Value): string.
             * The buyer's outcome, derived from the session status and its active payment attempt.
             * Null when the buyer has not finished or the session ended without payment.
             * payment_intent.processing and payment_intent.payment_failed signal changes while a
             * payment is settling, without advancing the session version. Value enum: "paid",
             * "partially_paid", "placed_on_account", "processing", null. anyOf[2] (Value): null.
             */
            "completion_outcome"?: (("paid" | "partially_paid" | "placed_on_account" | "processing" | null | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Saved answers in question order. An unchecked checkbox appears as false when that
             * answer was saved. For payment link sessions, these are the answers recorded on the
             * order when the link was resolved. Empty when there are no answers or the answers
             * were erased. Returned only to merchant credentials; omitted for buyer credentials.
             * Always present with merchant credentials. anyOf[1] (Value): Array of {@link
             * CustomFieldAnswerPreviousAttributes}. Saved answers in question order. An unchecked
             * checkbox appears as false when that answer was saved. For payment link sessions,
             * these are the answers recorded on the order when the link was resolved. Empty when
             * there are no answers or the answers were erased. Returned only to merchant
             * credentials; omitted for buyer credentials. Always present with merchant
             * credentials. maxItems: 20. anyOf[1][] (Value): {@link
             * CustomFieldAnswerPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            /**
             * Questions defined for this session, in display order. Returns an empty list when
             * there are no session questions. Older stored responses and webhook payloads may omit
             * this field. anyOf[1] (Value): Array of {@link CustomFieldPreviousAttributes}.
             * Questions defined for this session, in display order. Returns an empty list when
             * there are no session questions. Older stored responses and webhook payloads may omit
             * this field. maxItems: 20. anyOf[1][] (Value): {@link CustomFieldPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "custom_fields"?: ((Array<CustomFieldPreviousAttributes>) | (null));
            /**
             * The custom text this session shows in checkout. anyOf[1] (Value): {@link
             * CheckoutCustomTextConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_text"?: ((CheckoutCustomTextConfigPreviousAttributes) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The customer of the session's order. Omitted when the order has none. A checkout
             * credential issued for this session acts for this customer. Add expand=customer to
             * include the customer. anyOf[1] (Value): string. The customer of the session's order.
             * Omitted when the order has none. A checkout credential issued for this session acts
             * for this customer. Add expand=customer to include the customer. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Current delivery choices for Flint-owned pricing. External pricing reports
             * requires_explicit_quote; reading this field does not request a delivery quote.
             * Omitted when the session is not open, has no order, or Flint cannot read its
             * delivery. anyOf[1] (Value): {@link
             * CheckoutDerivedDeliveryResourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery"?: ((CheckoutDerivedDeliveryResourcePreviousAttributes) | (null));
            /**
             * Immutable delivery method assignment captured when the checkout was created.
             * anyOf[1] (Value): Array of string. Immutable delivery method assignment captured
             * when the checkout was created. anyOf[1][] (Value): string. Example:
             * "dmet_01KEZF7C00YSG3X2D1TZJ36TM0". anyOf[2] (Value): null.
             */
            "delivery_method_ids"?: ((Array<string>) | (null));
            /**
             * Whether the order has at least one remaining quote-resolved fulfillment choice that
             * must be selected before payment. anyOf[1] (Value): boolean. Whether the order has at
             * least one remaining quote-resolved fulfillment choice that must be selected before
             * payment. anyOf[2] (Value): null.
             */
            "delivery_selection_required"?: ((boolean) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * The lifetime the session got. expires_at is its deadline. Omitted for invoice
             * sessions, which take their deadline from the invoice. anyOf[1] (Value): integer. The
             * lifetime the session got. expires_at is its deadline. Omitted for invoice sessions,
             * which take their deadline from the invoice. Format: int64. anyOf[2] (Value): null.
             */
            "expires_in_seconds"?: ((number) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Where the buyer completes a gift card challenge for this checkout. Returned on
             * single-session reads, session create and update responses, checkout launch results,
             * and customer verification confirmation results while the session is open and can
             * show the challenge. Omitted from lists, webhooks, expanded resources, and delivery
             * selection results. anyOf[1] (Value): {@link
             * CheckoutGiftCardChallengePreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_card_challenge"?: ((CheckoutGiftCardChallengePreviousAttributes) | (null));
            /**
             * Immutable cart hold IDs authorized by the merchant at session creation. Omitted when
             * empty and from checkout-credential responses. Buyer and merchant delivery requests
             * that omit IDs use eligible bound holds; explicit merchant IDs replace the binding
             * for that request. First adopter wins when sessions share a hold. Invalidated or
             * otherwise ended sessions cannot adopt stock, and replacements never inherit the
             * binding. Unused cart units retain their own release and expiration lifecycle.
             * anyOf[1] (Value): Array of string. Immutable cart hold IDs authorized by the
             * merchant at session creation. Omitted when empty and from checkout-credential
             * responses. Buyer and merchant delivery requests that omit IDs use eligible bound
             * holds; explicit merchant IDs replace the binding for that request. First adopter
             * wins when sessions share a hold. Invalidated or otherwise ended sessions cannot
             * adopt stock, and replacements never inherit the binding. Unused cart units retain
             * their own release and expiration lifecycle. anyOf[1][] (Value): string. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_ids"?: ((Array<string>) | (null));
            /**
             * Present only when `expand` includes `invoice`; `null` when expanded and there is no
             * related invoice. anyOf[1] (Value): {@link ExpandedInvoiceSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            /**
             * ID of the invoice a session of type invoice collects payment for. anyOf[1] (Value):
             * string. ID of the invoice a session of type invoice collects payment for. Example:
             * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Whether the checkout is in its payment recovery window after its deadline. The
             * checkout credential can recover only an attempt it started. Merchant reads can also
             * report a merchant-started attempt. anyOf[1] (Value): boolean. Whether the checkout
             * is in its payment recovery window after its deadline. The checkout credential can
             * recover only an attempt it started. Merchant reads can also report a
             * merchant-started attempt. anyOf[2] (Value): null.
             */
            "is_in_recovery"?: ((boolean) | (null));
            /**
             * The terms and policy links this session shows the buyer, and whether the buyer must
             * accept the terms. anyOf[1] (Value): {@link CheckoutLegalConfigPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "legal"?: ((CheckoutLegalConfigPreviousAttributes) | (null));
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
             * ID of the invoice Flint issued when the buyer placed the order on account. anyOf[1]
             * (Value): string. ID of the invoice Flint issued when the buyer placed the order on
             * account. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value): null.
             */
            "on_account_invoice_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * ID of the order the session collects payment for, fixed at creation. Absent when the
             * session has no order. anyOf[1] (Value): string. ID of the order the session collects
             * payment for, fixed at creation. Absent when the session has no order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Origin of the merchant's page for this headless or embedded checkout. Omitted when
             * unset. anyOf[1] (Value): string. Origin of the merchant's page for this headless or
             * embedded checkout. Omitted when unset. anyOf[2] (Value): null.
             */
            "page_origin"?: ((string) | (null));
            /**
             * Guidance for collecting a payment source. Checkout-credential reads include it only
             * while the session is open. Returned only to the checkout credential; never in
             * webhook payloads. anyOf[1] (Value): {@link PaymentCollectionPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "payment_collection"?: ((PaymentCollectionPreviousAttributes) | (null));
            /**
             * IDs of the payment intents for the session's order. Absent when the order has none.
             * anyOf[1] (Value): Array of string. IDs of the payment intents for the session's
             * order. Absent when the order has none. anyOf[1][] (Value): string. Example:
             * "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
             */
            "payment_intent_ids"?: ((Array<string>) | (null));
            /**
             * Present only when `expand` includes `payment_intents`: summaries of the payment
             * intents in `payment_intent_ids`. anyOf[1] (Value): Array of {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. Present only when `expand` includes
             * `payment_intents`: summaries of the payment intents in `payment_intent_ids`.
             * anyOf[1][] (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            /**
             * Present only when `expand` includes `payment_link`; `null` when expanded and there
             * is no related payment link. anyOf[1] (Value): {@link
             * ExpandedPaymentLinkSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_link"?: ((ExpandedPaymentLinkSummaryPreviousAttributes) | (null));
            /**
             * ID of the payment link that started this session. Omitted from buyer reads when the
             * session has ended after a failed bank payment. Also absent for sessions created
             * without a payment link. anyOf[1] (Value): string. ID of the payment link that
             * started this session. Omitted from buyer reads when the session has ended after a
             * failed bank payment. Also absent for sessions created without a payment link.
             * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as
             * Affirm. For headless checkout it is required when the session offers Affirm. For
             * embedded checkout it is optional and must be on page_origin. Use Punycode for
             * internationalized hostnames on embedded checkout. Read the session there to show the
             * result. Use a URL without credentials, a query, or a fragment, such as
             * https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs.
             * For embedded checkout this includes names ending in .localhost. Up to 2,048
             * characters. anyOf[1] (Value): string. Absolute HTTPS URL where Flint sends the buyer
             * after a redirect payment such as Affirm. For headless checkout it is required when
             * the session offers Affirm. For embedded checkout it is optional and must be on
             * page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read
             * the session there to show the result. Use a URL without credentials, a query, or a
             * fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts
             * HTTP loopback URLs. For embedded checkout this includes names ending in .localhost.
             * Up to 2,048 characters. Format: uri. maxLength: 2048. Example:
             * "https://example.com/receipt". anyOf[2] (Value): null.
             */
            "payment_return_url"?: ((string) | (null));
            /**
             * Configured payment options for merchant credentials; currently available payment
             * options for the checkout credential. anyOf[1] (Value): {@link
             * CheckoutPaymentConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payments"?: ((CheckoutPaymentConfigPreviousAttributes) | (null));
            /**
             * The platform fee rule that the session was created with. anyOf[1] (Value): {@link
             * PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Contact details and addresses to fill in for the buyer, who can change them. For a
             * customer with saved addresses, Flint fills in any address you leave out, and reads
             * include it. With quick_pay or subscription_plan and automatic tax on, a prefilled
             * address sets the order's tax location. Not changed by what the buyer types; for
             * that, read buyer_contact. customer_prefill is what the checkout credential reads
             * from the customer record. anyOf[1] (Value): {@link
             * CheckoutPrefillPreviousAttributes}. anyOf[2] (Value): null.
             */
            "prefill"?: ((CheckoutPrefillPreviousAttributes) | (null));
            /**
             * Named conditions that affect checkout completion. Follow each problem's remediation
             * action instead of reconstructing delivery lifecycle rules in the client.
             * payment_in_progress means another payment for the order must finish before this
             * checkout can complete. out_of_stock means the order's requested quantities exceed
             * the stock available as of this read; webhooks omit it. When Flint cannot read the
             * checkout's delivery, the read still succeeds and reports delivery_unreadable; its
             * remediation says whether reading the session again can succeed, and its next
             * action's reason_code names the error. anyOf[1] (Value): Array of {@link
             * CheckoutProblemResourcePreviousAttributes}. Named conditions that affect checkout
             * completion. Follow each problem's remediation action instead of reconstructing
             * delivery lifecycle rules in the client. payment_in_progress means another payment
             * for the order must finish before this checkout can complete. out_of_stock means the
             * order's requested quantities exceed the stock available as of this read; webhooks
             * omit it. When Flint cannot read the checkout's delivery, the read still succeeds and
             * reports delivery_unreadable; its remediation says whether reading the session again
             * can succeed, and its next action's reason_code names the error. anyOf[1][] (Value):
             * {@link CheckoutProblemResourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "problems"?: ((Array<CheckoutProblemResourcePreviousAttributes>) | (null));
            /**
             * Whether automatic promotions apply to this session and whether the buyer can enter
             * promotion codes. anyOf[1] (Value): {@link
             * CheckoutPromotionConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotion_config"?: ((CheckoutPromotionConfigPreviousAttributes) | (null));
            /**
             * Where Flint Checkout sends the buyer. For embedded checkout, only success_url is
             * accepted and it must be on page_origin. Embedded checkout reports cancel and expiry
             * to the opening page through events. For headless checkout, use payment_return_url.
             * anyOf[1] (Value): {@link CheckoutRedirectsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "redirects"?: ((CheckoutRedirectsPreviousAttributes) | (null));
            /**
             * All buyer-visible refunds on this session’s order, including refunds made by the
             * store. Uses the same buyer projection as /v1/me/refunds. Included on GET
             * single-session reads as an array, with [] when there are none, and omitted from
             * other responses and webhooks. A failed refund with failure_reason refund_abandoned
             * could not be completed: tell the buyer to contact the store to get their money back.
             * anyOf[1] (Value): Array of {@link WebhookSnapshotBuyerRefundPreviousAttributes}. All
             * buyer-visible refunds on this session’s order, including refunds made by the store.
             * Uses the same buyer projection as /v1/me/refunds. Included on GET single-session
             * reads as an array, with [] when there are none, and omitted from other responses and
             * webhooks. A failed refund with failure_reason refund_abandoned could not be
             * completed: tell the buyer to contact the store to get their money back. anyOf[1][]
             * (Value): {@link WebhookSnapshotBuyerRefundPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "refunds"?: ((Array<WebhookSnapshotBuyerRefundPreviousAttributes>) | (null));
            /**
             * Guidance for collecting a payment method to save. Checkout-credential reads include
             * it only while the session is open. Returned only to the checkout credential; never
             * in webhook payloads. anyOf[1] (Value): {@link SetupCollectionPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "setup_collection"?: ((SetupCollectionPreviousAttributes) | (null));
            /**
             * ID of the shop that started checkout. anyOf[1] (Value): string. ID of the shop that
             * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". anyOf[2] (Value):
             * null.
             */
            "shop_id"?: ((string) | (null));
            /**
             * Where the session is in its lifecycle. Only an `open` session accepts payment.
             * `terminal_reason` says why a session that is not open ended. Value enum: "open",
             * "paid", "partially_paid", "expired", "closed", "invalidated", "placed". anyOf[1]
             * (Value): string. Where the session is in its lifecycle. Only an `open` session
             * accepts payment. `terminal_reason` says why a session that is not open ended. Value
             * enum: "open", "paid", "partially_paid", "expired", "closed", "invalidated",
             * "placed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "paid" | "partially_paid" | "expired" | "closed" | "invalidated" | "placed" | (string & {}))
                | (null));
            /**
             * IDs of subscriptions created by this session. Empty until provisioning finishes and
             * for sessions paid before Flint recorded this link. This list can change without a
             * session event or version change. Subscribe to subscription.created for new links.
             * anyOf[1] (Value): Array of string. IDs of subscriptions created by this session.
             * Empty until provisioning finishes and for sessions paid before Flint recorded this
             * link. This list can change without a session event or version change. Subscribe to
             * subscription.created for new links. anyOf[1][] (Value): string. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_ids"?: ((Array<string>) | (null));
            /**
             * ID of the subscription plan a session of type `subscription_plan` signs the buyer up
             * for. Absent for other types. anyOf[1] (Value): string. ID of the subscription plan a
             * session of type `subscription_plan` signs the buyer up for. Absent for other types.
             * Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Renewal terms a subscription checkout commits the buyer to. Frozen when the
             * session's order was created, so later plan changes do not alter them. Absent when
             * the checkout starts no subscription. anyOf[1] (Value): {@link
             * CheckoutSubscriptionTermsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_terms"?: ((CheckoutSubscriptionTermsPreviousAttributes) | (null));
            /**
             * ID of the session that replaced this one. Present when `terminal_reason` is
             * `superseded`. anyOf[1] (Value): string. ID of the session that replaced this one.
             * Present when `terminal_reason` is `superseded`. Example:
             * "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "superseding_checkout_session_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now, computed from stored checkout state without
             * checking the caller's permissions. Contains close while open and place_on_account
             * when the current customer and order qualify. Empty when the session ends. [] enum:
             * "close", "place_on_account". anyOf[1] (Value): Array of string. Lifecycle actions
             * Flint accepts now, computed from stored checkout state without checking the caller's
             * permissions. Contains close while open and place_on_account when the current
             * customer and order qualify. Empty when the session ends. [] enum: "close",
             * "place_on_account". anyOf[1][] (Value): string. Value enum: "close",
             * "place_on_account". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"close" | "place_on_account" | (string & {})>) | (null));
            /**
             * How the buyer opens checkout. A hosted session opens from a Flint checkout link. An
             * embedded session opens Flint Checkout from your page. A headless session uses your
             * own checkout UI. Value enum: "hosted", "headless", "embedded". anyOf[1] (Value):
             * string. How the buyer opens checkout. A hosted session opens from a Flint checkout
             * link. An embedded session opens Flint Checkout from your page. A headless session
             * uses your own checkout UI. Value enum: "hosted", "headless", "embedded". anyOf[2]
             * (Value): null.
             */
            "surface"?: (("hosted" | "headless" | "embedded" | (string & {})) | (null));
            /**
             * The session's tax settings. Omitted when the session sets none. anyOf[1] (Value):
             * {@link CheckoutSessionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((CheckoutSessionTaxPreviousAttributes) | (null));
            /**
             * Why the session ended. The checkout credential can still read its own closed,
             * expired, or placed session. placed_on_account means the buyer placed the order and
             * Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions
             * when payment succeeds or partially succeeds outside the session. order_mutated
             * applies when an edit closes or completes its order, or ends an invoice,
             * return-resolution, or subscription-plan session. Other merchant edits keep hosted
             * and headless sessions open. A session already past expires_at ends with expired
             * before the edit is applied. Value enum: "payment_succeeded",
             * "payment_partially_succeeded", "expired", "closed_by_merchant", "order_mutated",
             * "superseded", "order_paid_elsewhere", "invoice_paid_elsewhere", "invoice_voided",
             * "invoice_uncollectible", "invoice_balance_changed", "placed_on_account". anyOf[1]
             * (Value): string. Why the session ended. The checkout credential can still read its
             * own closed, expired, or placed session. placed_on_account means the buyer placed the
             * order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated
             * sessions when payment succeeds or partially succeeds outside the session.
             * order_mutated applies when an edit closes or completes its order, or ends an
             * invoice, return-resolution, or subscription-plan session. Other merchant edits keep
             * hosted and headless sessions open. A session already past expires_at ends with
             * expired before the edit is applied. Value enum: "payment_succeeded",
             * "payment_partially_succeeded", "expired", "closed_by_merchant", "order_mutated",
             * "superseded", "order_paid_elsewhere", "invoice_paid_elsewhere", "invoice_voided",
             * "invoice_uncollectible", "invoice_balance_changed", "placed_on_account". anyOf[2]
             * (Value): null.
             */
            "terminal_reason"?: (("payment_succeeded"
                | "payment_partially_succeeded"
                | "expired"
                | "closed_by_merchant"
                | "order_mutated"
                | "superseded"
                | "order_paid_elsewhere"
                | "invoice_paid_elsewhere"
                | "invoice_voided"
                | "invoice_uncollectible"
                | "invoice_balance_changed"
                | "placed_on_account"
                | (string & {}))
                | (null));
            /**
             * The theme checkout renders with: your branding settings at creation, with the
             * session's `title`, `primary_color`, and `accent_color` over them. A session sets
             * only those three. A logo choice can be the only field in the theme. The default
             * header style alone leaves the theme omitted. anyOf[1] (Value): {@link
             * CheckoutThemePreviousAttributes}. anyOf[2] (Value): null.
             */
            "theme"?: ((CheckoutThemePreviousAttributes) | (null));
            /**
             * The tip options this session offers the buyer. anyOf[1] (Value): {@link
             * CheckoutTipConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tip"?: ((CheckoutTipConfigPreviousAttributes) | (null));
            /**
             * What the session collects payment for, fixed at creation. Value enum: "order",
             * "quick_pay", "subscription_plan", "invoice", "payment_link", "shop". anyOf[1]
             * (Value): string. What the session collects payment for, fixed at creation. Value
             * enum: "order", "quick_pay", "subscription_plan", "invoice", "payment_link", "shop".
             * anyOf[2] (Value): null.
             */
            "type"?: (("order" | "quick_pay" | "subscription_plan" | "invoice" | "payment_link" | "shop" | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. anyOf[1] (Value): integer. Persisted version
             * of this resource's owned state. Expanded resources and external observations can
             * change independently. Format: uint64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        }));
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "checkout_session.updated". */
    "event_type"?: "checkout_session.updated";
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
 * The `checkout_session.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type CheckoutSessionUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookCheckoutSession}. The resource snapshot, without
     * expansions. Webhooks omit these fields: `can_place_on_account`,
     * `on_account_unavailable_reason`, `on_account_terms`, `custom_field_values`, `url`,
     * `recovery_payment_attempt_id`, `recovery_expires_at`, `can_identify_customer`,
     * `can_apply_customer_prices`, `can_save_payment_method`, `save_payment_method_types`,
     * `save_payment_method_requires_verification`, `pay_to_new_address_requires_verification`,
     * `can_save_payment_method_with_phone`, `payment_method_save`, `customer_prefill`,
     * `merchant_support`, `merchant_name`, `show_flint_mark`, `merchant_logo`, `merchant_icon`,
     * `payment_link_image`, `platform_fee`, `customer_account_url`. previous_attributes
     * (Optional): object. Previous values of changed top-level fields in data.object, at this
     * delivery's API version. Nested changes include the whole previous top-level value. A value
     * is null when the field was absent before the change. Omitted when Flint did not record the
     * previous state, including synthetic test events. previous_attributes.active_payment_attempt
     * (Optional): {@link WebhookSnapshotOrderPaymentAttemptPreviousAttributes} or null. The
     * payment attempt now collecting this checkout's order, the same attempt as the order's
     * active_payment_attempt. Read it to recover after losing a pay response, and resume it only
     * when is_resumable is true. Omitted when no attempt is active. Pending actions that open a
     * URL are left out; the pay response carries them.
     * previous_attributes.active_payment_attempt.anyOf[1] (Value): {@link
     * WebhookSnapshotOrderPaymentAttemptPreviousAttributes}.
     * previous_attributes.active_payment_attempt.anyOf[2] (Value): null.
     * previous_attributes.buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes}
     * or null. Contact the buyer entered in checkout before paying, saved with the session's
     * checkout credential. Separate from merchant-supplied prefill and customer_prefill from the
     * customer record. Omitted until the buyer saves or clears a field. When a checkout session
     * payment omits buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint
     * clears the contact 30 days after the session ends, and when a customer linked to the session
     * is deleted. previous_attributes.buyer_contact.anyOf[1] (Value): {@link
     * CheckoutBuyerContactPreviousAttributes}. previous_attributes.buyer_contact.anyOf[2] (Value):
     * null. previous_attributes.buyer_fields (Optional): {@link
     * CheckoutBuyerFieldsPreviousAttributes} or null. What checkout asks the buyer for. Address
     * and contact requirements use your checkout settings when omitted. Company name collection
     * and marketing opt-in are off unless configured here.
     * previous_attributes.buyer_fields.anyOf[1] (Value): {@link
     * CheckoutBuyerFieldsPreviousAttributes}. previous_attributes.buyer_fields.anyOf[2] (Value):
     * null. previous_attributes.can_apply_promotion_code (Optional): boolean or null. Whether to
     * offer promotion-code entry now. True only while the session is open, is not in recovery, and
     * merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins;
     * null offers entry only when this merchant has an active code promotion whose schedule
     * includes now, in the session's environment. Recomputed on each read. This hint does not
     * change code admission: checkout lifecycle, promotion_config, and merchant policy still
     * apply. previous_attributes.can_apply_promotion_code.anyOf[1] (Value): boolean. Whether to
     * offer promotion-code entry now. True only while the session is open, is not in recovery, and
     * merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins;
     * null offers entry only when this merchant has an active code promotion whose schedule
     * includes now, in the session's environment. Recomputed on each read. This hint does not
     * change code admission: checkout lifecycle, promotion_config, and merchant policy still
     * apply. previous_attributes.can_apply_promotion_code.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_id (Optional): string or null. Unique identifier for
     * this checkout session, prefixed `cs_`. previous_attributes.checkout_session_id.anyOf[1]
     * (Value): string. Unique identifier for this checkout session, prefixed `cs_`. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_id.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * minLength: 1. maxLength: 255. previous_attributes.client_reference.anyOf[2] (Value): null.
     * previous_attributes.closed_reason_message (Optional): string or null. The note supplied when
     * the checkout session was closed. previous_attributes.closed_reason_message.anyOf[1] (Value):
     * string. The note supplied when the checkout session was closed.
     * previous_attributes.closed_reason_message.anyOf[2] (Value): null.
     * previous_attributes.completion_outcome (Optional): string or null. The buyer's outcome,
     * derived from the session status and its active payment attempt. Null when the buyer has not
     * finished or the session ended without payment. payment_intent.processing and
     * payment_intent.payment_failed signal changes while a payment is settling, without advancing
     * the session version. Value enum: "paid", "partially_paid", "placed_on_account",
     * "processing", null. previous_attributes.completion_outcome.anyOf[1] (Value): string. The
     * buyer's outcome, derived from the session status and its active payment attempt. Null when
     * the buyer has not finished or the session ended without payment. payment_intent.processing
     * and payment_intent.payment_failed signal changes while a payment is settling, without
     * advancing the session version. Value enum: "paid", "partially_paid", "placed_on_account",
     * "processing", null. previous_attributes.completion_outcome.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.custom_field_answers (Optional): Array of {@link
     * CustomFieldAnswerPreviousAttributes} or null. Saved answers in question order. An unchecked
     * checkbox appears as false when that answer was saved. For payment link sessions, these are
     * the answers recorded on the order when the link was resolved. Empty when there are no
     * answers or the answers were erased. Returned only to merchant credentials; omitted for buyer
     * credentials. Always present with merchant credentials.
     * previous_attributes.custom_field_answers.anyOf[1] (Value): Array of {@link
     * CustomFieldAnswerPreviousAttributes}. Saved answers in question order. An unchecked checkbox
     * appears as false when that answer was saved. For payment link sessions, these are the
     * answers recorded on the order when the link was resolved. Empty when there are no answers or
     * the answers were erased. Returned only to merchant credentials; omitted for buyer
     * credentials. Always present with merchant credentials. maxItems: 20.
     * previous_attributes.custom_field_answers.anyOf[1][] (Value): {@link
     * CustomFieldAnswerPreviousAttributes}. previous_attributes.custom_field_answers.anyOf[2]
     * (Value): null. previous_attributes.custom_fields (Optional): Array of {@link
     * CustomFieldPreviousAttributes} or null. Questions defined for this session, in display
     * order. Returns an empty list when there are no session questions. Older stored responses and
     * webhook payloads may omit this field. previous_attributes.custom_fields.anyOf[1] (Value):
     * Array of {@link CustomFieldPreviousAttributes}. Questions defined for this session, in
     * display order. Returns an empty list when there are no session questions. Older stored
     * responses and webhook payloads may omit this field. maxItems: 20.
     * previous_attributes.custom_fields.anyOf[1][] (Value): {@link CustomFieldPreviousAttributes}.
     * previous_attributes.custom_fields.anyOf[2] (Value): null. previous_attributes.custom_text
     * (Optional): {@link CheckoutCustomTextConfigPreviousAttributes} or null. The custom text this
     * session shows in checkout. previous_attributes.custom_text.anyOf[1] (Value): {@link
     * CheckoutCustomTextConfigPreviousAttributes}. previous_attributes.custom_text.anyOf[2]
     * (Value): null. previous_attributes.customer (Optional): {@link
     * ExpandedCustomerSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `customer`; `null` when expanded and there is no related customer.
     * previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The customer of the
     * session's order. Omitted when the order has none. A checkout credential issued for this
     * session acts for this customer. Add expand=customer to include the customer.
     * previous_attributes.customer_id.anyOf[1] (Value): string. The customer of the session's
     * order. Omitted when the order has none. A checkout credential issued for this session acts
     * for this customer. Add expand=customer to include the customer. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.delivery (Optional): {@link
     * CheckoutDerivedDeliveryResourcePreviousAttributes} or null. Current delivery choices for
     * Flint-owned pricing. External pricing reports requires_explicit_quote; reading this field
     * does not request a delivery quote. Omitted when the session is not open, has no order, or
     * Flint cannot read its delivery. previous_attributes.delivery.anyOf[1] (Value): {@link
     * CheckoutDerivedDeliveryResourcePreviousAttributes}. previous_attributes.delivery.anyOf[2]
     * (Value): null. previous_attributes.delivery_method_ids (Optional): Array of string or null.
     * Immutable delivery method assignment captured when the checkout was created.
     * previous_attributes.delivery_method_ids.anyOf[1] (Value): Array of string. Immutable
     * delivery method assignment captured when the checkout was created.
     * previous_attributes.delivery_method_ids.anyOf[1][] (Value): string. Example:
     * "dmet_01KEZF7C00YSG3X2D1TZJ36TM0". previous_attributes.delivery_method_ids.anyOf[2] (Value):
     * null. previous_attributes.delivery_selection_required (Optional): boolean or null. Whether
     * the order has at least one remaining quote-resolved fulfillment choice that must be selected
     * before payment. previous_attributes.delivery_selection_required.anyOf[1] (Value): boolean.
     * Whether the order has at least one remaining quote-resolved fulfillment choice that must be
     * selected before payment. previous_attributes.delivery_selection_required.anyOf[2] (Value):
     * null. previous_attributes.expires_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.expires_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.expires_at.anyOf[2] (Value):
     * null. previous_attributes.expires_in_seconds (Optional): integer or null. The lifetime the
     * session got. expires_at is its deadline. Omitted for invoice sessions, which take their
     * deadline from the invoice. previous_attributes.expires_in_seconds.anyOf[1] (Value): integer.
     * The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions,
     * which take their deadline from the invoice. Format: int64.
     * previous_attributes.expires_in_seconds.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.gift_card_challenge (Optional): {@link
     * CheckoutGiftCardChallengePreviousAttributes} or null. Where the buyer completes a gift card
     * challenge for this checkout. Returned on single-session reads, session create and update
     * responses, checkout launch results, and customer verification confirmation results while the
     * session is open and can show the challenge. Omitted from lists, webhooks, expanded
     * resources, and delivery selection results. previous_attributes.gift_card_challenge.anyOf[1]
     * (Value): {@link CheckoutGiftCardChallengePreviousAttributes}.
     * previous_attributes.gift_card_challenge.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_ids (Optional): Array of string or null. Immutable
     * cart hold IDs authorized by the merchant at session creation. Omitted when empty and from
     * checkout-credential responses. Buyer and merchant delivery requests that omit IDs use
     * eligible bound holds; explicit merchant IDs replace the binding for that request. First
     * adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot
     * adopt stock, and replacements never inherit the binding. Unused cart units retain their own
     * release and expiration lifecycle. previous_attributes.inventory_reservation_ids.anyOf[1]
     * (Value): Array of string. Immutable cart hold IDs authorized by the merchant at session
     * creation. Omitted when empty and from checkout-credential responses. Buyer and merchant
     * delivery requests that omit IDs use eligible bound holds; explicit merchant IDs replace the
     * binding for that request. First adopter wins when sessions share a hold. Invalidated or
     * otherwise ended sessions cannot adopt stock, and replacements never inherit the binding.
     * Unused cart units retain their own release and expiration lifecycle.
     * previous_attributes.inventory_reservation_ids.anyOf[1][] (Value): string. Example:
     * "invr_01KEZF7C0041ENRR0C2NF3AP12". previous_attributes.inventory_reservation_ids.anyOf[2]
     * (Value): null. previous_attributes.invoice (Optional): {@link
     * ExpandedInvoiceSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `invoice`; `null` when expanded and there is no related invoice.
     * previous_attributes.invoice.anyOf[1] (Value): {@link
     * ExpandedInvoiceSummaryPreviousAttributes}. previous_attributes.invoice.anyOf[2] (Value):
     * null. previous_attributes.invoice_id (Optional): string or null. ID of the invoice a session
     * of type invoice collects payment for. previous_attributes.invoice_id.anyOf[1] (Value):
     * string. ID of the invoice a session of type invoice collects payment for. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.invoice_id.anyOf[2] (Value): null.
     * previous_attributes.is_in_recovery (Optional): boolean or null. Whether the checkout is in
     * its payment recovery window after its deadline. The checkout credential can recover only an
     * attempt it started. Merchant reads can also report a merchant-started attempt.
     * previous_attributes.is_in_recovery.anyOf[1] (Value): boolean. Whether the checkout is in its
     * payment recovery window after its deadline. The checkout credential can recover only an
     * attempt it started. Merchant reads can also report a merchant-started attempt.
     * previous_attributes.is_in_recovery.anyOf[2] (Value): null. previous_attributes.legal
     * (Optional): {@link CheckoutLegalConfigPreviousAttributes} or null. The terms and policy
     * links this session shows the buyer, and whether the buyer must accept the terms.
     * previous_attributes.legal.anyOf[1] (Value): {@link CheckoutLegalConfigPreviousAttributes}.
     * previous_attributes.legal.anyOf[2] (Value): null. previous_attributes.merchant_id
     * (Optional): string or null. ID of the merchant this resource belongs to.
     * previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the merchant this resource
     * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.on_account_invoice_id (Optional): string or null. ID of the invoice
     * Flint issued when the buyer placed the order on account.
     * previous_attributes.on_account_invoice_id.anyOf[1] (Value): string. ID of the invoice Flint
     * issued when the buyer placed the order on account. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.on_account_invoice_id.anyOf[2]
     * (Value): null. previous_attributes.order (Optional): {@link
     * ExpandedOrderSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `order`; `null` when expanded and there is no related order.
     * previous_attributes.order.anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
     * previous_attributes.order.anyOf[2] (Value): null. previous_attributes.order_id (Optional):
     * string or null. ID of the order the session collects payment for, fixed at creation. Absent
     * when the session has no order. previous_attributes.order_id.anyOf[1] (Value): string. ID of
     * the order the session collects payment for, fixed at creation. Absent when the session has
     * no order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2]
     * (Value): null. previous_attributes.page_origin (Optional): string or null. Origin of the
     * merchant's page for this headless or embedded checkout. Omitted when unset.
     * previous_attributes.page_origin.anyOf[1] (Value): string. Origin of the merchant's page for
     * this headless or embedded checkout. Omitted when unset.
     * previous_attributes.page_origin.anyOf[2] (Value): null.
     * previous_attributes.payment_collection (Optional): {@link
     * PaymentCollectionPreviousAttributes} or null. Guidance for collecting a payment source.
     * Checkout-credential reads include it only while the session is open. Returned only to the
     * checkout credential; never in webhook payloads.
     * previous_attributes.payment_collection.anyOf[1] (Value): {@link
     * PaymentCollectionPreviousAttributes}. previous_attributes.payment_collection.anyOf[2]
     * (Value): null. previous_attributes.payment_intent_ids (Optional): Array of string or null.
     * IDs of the payment intents for the session's order. Absent when the order has none.
     * previous_attributes.payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment
     * intents for the session's order. Absent when the order has none.
     * previous_attributes.payment_intent_ids.anyOf[1][] (Value): string. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R". previous_attributes.payment_intent_ids.anyOf[2] (Value):
     * null. previous_attributes.payment_intents (Optional): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_intents`: summaries of the payment intents in `payment_intent_ids`.
     * previous_attributes.payment_intents.anyOf[1] (Value): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes}. Present only when `expand` includes
     * `payment_intents`: summaries of the payment intents in `payment_intent_ids`.
     * previous_attributes.payment_intents.anyOf[1][] (Value): {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes}.
     * previous_attributes.payment_intents.anyOf[2] (Value): null. previous_attributes.payment_link
     * (Optional): {@link ExpandedPaymentLinkSummaryPreviousAttributes} or null. Present only when
     * `expand` includes `payment_link`; `null` when expanded and there is no related payment link.
     * previous_attributes.payment_link.anyOf[1] (Value): {@link
     * ExpandedPaymentLinkSummaryPreviousAttributes}. previous_attributes.payment_link.anyOf[2]
     * (Value): null. previous_attributes.payment_link_id (Optional): string or null. ID of the
     * payment link that started this session. Omitted from buyer reads when the session has ended
     * after a failed bank payment. Also absent for sessions created without a payment link.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. ID of the payment link that
     * started this session. Omitted from buyer reads when the session has ended after a failed
     * bank payment. Also absent for sessions created without a payment link. Example:
     * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_return_url (Optional): string or null. Absolute HTTPS URL where
     * Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is
     * required when the session offers Affirm. For embedded checkout it is optional and must be on
     * page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the
     * session there to show the result. Use a URL without credentials, a query, or a fragment,
     * such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs.
     * For embedded checkout this includes names ending in .localhost. Up to 2,048 characters.
     * previous_attributes.payment_return_url.anyOf[1] (Value): string. Absolute HTTPS URL where
     * Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is
     * required when the session offers Affirm. For embedded checkout it is optional and must be on
     * page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the
     * session there to show the result. Use a URL without credentials, a query, or a fragment,
     * such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs.
     * For embedded checkout this includes names ending in .localhost. Up to 2,048 characters.
     * Format: uri. maxLength: 2048. Example: "https://example.com/receipt".
     * previous_attributes.payment_return_url.anyOf[2] (Value): null. previous_attributes.payments
     * (Optional): {@link CheckoutPaymentConfigPreviousAttributes} or null. Configured payment
     * options for merchant credentials; currently available payment options for the checkout
     * credential. previous_attributes.payments.anyOf[1] (Value): {@link
     * CheckoutPaymentConfigPreviousAttributes}. previous_attributes.payments.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The platform fee rule that the session was
     * created with. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.prefill (Optional): {@link CheckoutPrefillPreviousAttributes} or
     * null. Contact details and addresses to fill in for the buyer, who can change them. For a
     * customer with saved addresses, Flint fills in any address you leave out, and reads include
     * it. With quick_pay or subscription_plan and automatic tax on, a prefilled address sets the
     * order's tax location. Not changed by what the buyer types; for that, read buyer_contact.
     * customer_prefill is what the checkout credential reads from the customer record.
     * previous_attributes.prefill.anyOf[1] (Value): {@link CheckoutPrefillPreviousAttributes}.
     * previous_attributes.prefill.anyOf[2] (Value): null. previous_attributes.problems (Optional):
     * Array of {@link CheckoutProblemResourcePreviousAttributes} or null. Named conditions that
     * affect checkout completion. Follow each problem's remediation action instead of
     * reconstructing delivery lifecycle rules in the client. payment_in_progress means another
     * payment for the order must finish before this checkout can complete. out_of_stock means the
     * order's requested quantities exceed the stock available as of this read; webhooks omit it.
     * When Flint cannot read the checkout's delivery, the read still succeeds and reports
     * delivery_unreadable; its remediation says whether reading the session again can succeed, and
     * its next action's reason_code names the error. previous_attributes.problems.anyOf[1]
     * (Value): Array of {@link CheckoutProblemResourcePreviousAttributes}. Named conditions that
     * affect checkout completion. Follow each problem's remediation action instead of
     * reconstructing delivery lifecycle rules in the client. payment_in_progress means another
     * payment for the order must finish before this checkout can complete. out_of_stock means the
     * order's requested quantities exceed the stock available as of this read; webhooks omit it.
     * When Flint cannot read the checkout's delivery, the read still succeeds and reports
     * delivery_unreadable; its remediation says whether reading the session again can succeed, and
     * its next action's reason_code names the error. previous_attributes.problems.anyOf[1][]
     * (Value): {@link CheckoutProblemResourcePreviousAttributes}.
     * previous_attributes.problems.anyOf[2] (Value): null. previous_attributes.promotion_config
     * (Optional): {@link CheckoutPromotionConfigPreviousAttributes} or null. Whether automatic
     * promotions apply to this session and whether the buyer can enter promotion codes.
     * previous_attributes.promotion_config.anyOf[1] (Value): {@link
     * CheckoutPromotionConfigPreviousAttributes}. previous_attributes.promotion_config.anyOf[2]
     * (Value): null. previous_attributes.redirects (Optional): {@link
     * CheckoutRedirectsPreviousAttributes} or null. Where Flint Checkout sends the buyer. For
     * embedded checkout, only success_url is accepted and it must be on page_origin. Embedded
     * checkout reports cancel and expiry to the opening page through events. For headless
     * checkout, use payment_return_url. previous_attributes.redirects.anyOf[1] (Value): {@link
     * CheckoutRedirectsPreviousAttributes}. previous_attributes.redirects.anyOf[2] (Value): null.
     * previous_attributes.refunds (Optional): Array of {@link
     * WebhookSnapshotBuyerRefundPreviousAttributes} or null. All buyer-visible refunds on this
     * session’s order, including refunds made by the store. Uses the same buyer projection as
     * /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are
     * none, and omitted from other responses and webhooks. A failed refund with failure_reason
     * refund_abandoned could not be completed: tell the buyer to contact the store to get their
     * money back. previous_attributes.refunds.anyOf[1] (Value): Array of {@link
     * WebhookSnapshotBuyerRefundPreviousAttributes}. All buyer-visible refunds on this session’s
     * order, including refunds made by the store. Uses the same buyer projection as
     * /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are
     * none, and omitted from other responses and webhooks. A failed refund with failure_reason
     * refund_abandoned could not be completed: tell the buyer to contact the store to get their
     * money back. previous_attributes.refunds.anyOf[1][] (Value): {@link
     * WebhookSnapshotBuyerRefundPreviousAttributes}. previous_attributes.refunds.anyOf[2] (Value):
     * null. previous_attributes.setup_collection (Optional): {@link
     * SetupCollectionPreviousAttributes} or null. Guidance for collecting a payment method to
     * save. Checkout-credential reads include it only while the session is open. Returned only to
     * the checkout credential; never in webhook payloads.
     * previous_attributes.setup_collection.anyOf[1] (Value): {@link
     * SetupCollectionPreviousAttributes}. previous_attributes.setup_collection.anyOf[2] (Value):
     * null. previous_attributes.shop_id (Optional): string or null. ID of the shop that started
     * checkout. previous_attributes.shop_id.anyOf[1] (Value): string. ID of the shop that started
     * checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". previous_attributes.shop_id.anyOf[2]
     * (Value): null. previous_attributes.status (Optional): string or null. Where the session is
     * in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a
     * session that is not open ended. Value enum: "open", "paid", "partially_paid", "expired",
     * "closed", "invalidated", "placed". previous_attributes.status.anyOf[1] (Value): string.
     * Where the session is in its lifecycle. Only an `open` session accepts payment.
     * `terminal_reason` says why a session that is not open ended. Value enum: "open", "paid",
     * "partially_paid", "expired", "closed", "invalidated", "placed".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_ids
     * (Optional): Array of string or null. IDs of subscriptions created by this session. Empty
     * until provisioning finishes and for sessions paid before Flint recorded this link. This list
     * can change without a session event or version change. Subscribe to subscription.created for
     * new links. previous_attributes.subscription_ids.anyOf[1] (Value): Array of string. IDs of
     * subscriptions created by this session. Empty until provisioning finishes and for sessions
     * paid before Flint recorded this link. This list can change without a session event or
     * version change. Subscribe to subscription.created for new links.
     * previous_attributes.subscription_ids.anyOf[1][] (Value): string. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM". previous_attributes.subscription_ids.anyOf[2] (Value):
     * null. previous_attributes.subscription_plan_id (Optional): string or null. ID of the
     * subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for
     * other types. previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the
     * subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for
     * other types. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     * previous_attributes.subscription_plan_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_terms (Optional): {@link
     * CheckoutSubscriptionTermsPreviousAttributes} or null. Renewal terms a subscription checkout
     * commits the buyer to. Frozen when the session's order was created, so later plan changes do
     * not alter them. Absent when the checkout starts no subscription.
     * previous_attributes.subscription_terms.anyOf[1] (Value): {@link
     * CheckoutSubscriptionTermsPreviousAttributes}.
     * previous_attributes.subscription_terms.anyOf[2] (Value): null.
     * previous_attributes.superseding_checkout_session_id (Optional): string or null. ID of the
     * session that replaced this one. Present when `terminal_reason` is `superseded`.
     * previous_attributes.superseding_checkout_session_id.anyOf[1] (Value): string. ID of the
     * session that replaced this one. Present when `terminal_reason` is `superseded`. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN".
     * previous_attributes.superseding_checkout_session_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts now, computed from stored checkout state without checking the caller's
     * permissions. Contains close while open and place_on_account when the current customer and
     * order qualify. Empty when the session ends. [] enum: "close", "place_on_account".
     * previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
     * Flint accepts now, computed from stored checkout state without checking the caller's
     * permissions. Contains close while open and place_on_account when the current customer and
     * order qualify. Empty when the session ends. [] enum: "close", "place_on_account".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "close",
     * "place_on_account". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.surface (Optional): string or null. How the buyer opens checkout. A
     * hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout
     * from your page. A headless session uses your own checkout UI. Value enum: "hosted",
     * "headless", "embedded". previous_attributes.surface.anyOf[1] (Value): string. How the buyer
     * opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens
     * Flint Checkout from your page. A headless session uses your own checkout UI. Value enum:
     * "hosted", "headless", "embedded". previous_attributes.surface.anyOf[2] (Value): null.
     * previous_attributes.tax (Optional): {@link CheckoutSessionTaxPreviousAttributes} or null.
     * The session's tax settings. Omitted when the session sets none.
     * previous_attributes.tax.anyOf[1] (Value): {@link CheckoutSessionTaxPreviousAttributes}.
     * previous_attributes.tax.anyOf[2] (Value): null. previous_attributes.terminal_reason
     * (Optional): string or null. Why the session ended. The checkout credential can still read
     * its own closed, expired, or placed session. placed_on_account means the buyer placed the
     * order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated
     * sessions when payment succeeds or partially succeeds outside the session. order_mutated
     * applies when an edit closes or completes its order, or ends an invoice, return-resolution,
     * or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A
     * session already past expires_at ends with expired before the edit is applied. Value enum:
     * "payment_succeeded", "payment_partially_succeeded", "expired", "closed_by_merchant",
     * "order_mutated", "superseded", "order_paid_elsewhere", "invoice_paid_elsewhere",
     * "invoice_voided", "invoice_uncollectible", "invoice_balance_changed", "placed_on_account".
     * previous_attributes.terminal_reason.anyOf[1] (Value): string. Why the session ended. The
     * checkout credential can still read its own closed, expired, or placed session.
     * placed_on_account means the buyer placed the order and Flint issued its invoice.
     * order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially
     * succeeds outside the session. order_mutated applies when an edit closes or completes its
     * order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant
     * edits keep hosted and headless sessions open. A session already past expires_at ends with
     * expired before the edit is applied. Value enum: "payment_succeeded",
     * "payment_partially_succeeded", "expired", "closed_by_merchant", "order_mutated",
     * "superseded", "order_paid_elsewhere", "invoice_paid_elsewhere", "invoice_voided",
     * "invoice_uncollectible", "invoice_balance_changed", "placed_on_account".
     * previous_attributes.terminal_reason.anyOf[2] (Value): null. previous_attributes.theme
     * (Optional): {@link CheckoutThemePreviousAttributes} or null. The theme checkout renders
     * with: your branding settings at creation, with the session's `title`, `primary_color`, and
     * `accent_color` over them. A session sets only those three. A logo choice can be the only
     * field in the theme. The default header style alone leaves the theme omitted.
     * previous_attributes.theme.anyOf[1] (Value): {@link CheckoutThemePreviousAttributes}.
     * previous_attributes.theme.anyOf[2] (Value): null. previous_attributes.tip (Optional): {@link
     * CheckoutTipConfigPreviousAttributes} or null. The tip options this session offers the buyer.
     * previous_attributes.tip.anyOf[1] (Value): {@link CheckoutTipConfigPreviousAttributes}.
     * previous_attributes.tip.anyOf[2] (Value): null. previous_attributes.type (Optional): string
     * or null. What the session collects payment for, fixed at creation. Value enum: "order",
     * "quick_pay", "subscription_plan", "invoice", "payment_link", "shop".
     * previous_attributes.type.anyOf[1] (Value): string. What the session collects payment for,
     * fixed at creation. Value enum: "order", "quick_pay", "subscription_plan", "invoice",
     * "payment_link", "shop". previous_attributes.type.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Persisted version of this
     * resource's owned state. Expanded resources and external observations can change
     * independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of
     * this resource's owned state. Expanded resources and external observations can change
     * independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value):
     * null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields:
         * `can_place_on_account`, `on_account_unavailable_reason`, `on_account_terms`,
         * `custom_field_values`, `url`, `recovery_payment_attempt_id`, `recovery_expires_at`,
         * `can_identify_customer`, `can_apply_customer_prices`, `can_save_payment_method`,
         * `save_payment_method_types`, `save_payment_method_requires_verification`,
         * `pay_to_new_address_requires_verification`, `can_save_payment_method_with_phone`,
         * `payment_method_save`, `customer_prefill`, `merchant_support`, `merchant_name`,
         * `show_flint_mark`, `merchant_logo`, `merchant_icon`, `payment_link_image`,
         * `platform_fee`, `customer_account_url`.
         */
        "object": WebhookCheckoutSession;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. active_payment_attempt (Optional): {@link
         * WebhookSnapshotOrderPaymentAttemptPreviousAttributes} or null. The payment attempt now
         * collecting this checkout's order, the same attempt as the order's
         * active_payment_attempt. Read it to recover after losing a pay response, and resume it
         * only when is_resumable is true. Omitted when no attempt is active. Pending actions that
         * open a URL are left out; the pay response carries them. active_payment_attempt.anyOf[1]
         * (Value): {@link WebhookSnapshotOrderPaymentAttemptPreviousAttributes}.
         * active_payment_attempt.anyOf[2] (Value): null. buyer_contact (Optional): {@link
         * CheckoutBuyerContactPreviousAttributes} or null. Contact the buyer entered in checkout
         * before paying, saved with the session's checkout credential. Separate from
         * merchant-supplied prefill and customer_prefill from the customer record. Omitted until
         * the buyer saves or clears a field. When a checkout session payment omits
         * buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint clears the
         * contact 30 days after the session ends, and when a customer linked to the session is
         * deleted. buyer_contact.anyOf[1] (Value): {@link CheckoutBuyerContactPreviousAttributes}.
         * buyer_contact.anyOf[2] (Value): null. buyer_fields (Optional): {@link
         * CheckoutBuyerFieldsPreviousAttributes} or null. What checkout asks the buyer for.
         * Address and contact requirements use your checkout settings when omitted. Company name
         * collection and marketing opt-in are off unless configured here. buyer_fields.anyOf[1]
         * (Value): {@link CheckoutBuyerFieldsPreviousAttributes}. buyer_fields.anyOf[2] (Value):
         * null. can_apply_promotion_code (Optional): boolean or null. Whether to offer
         * promotion-code entry now. True only while the session is open, is not in recovery, and
         * merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins;
         * null offers entry only when this merchant has an active code promotion whose schedule
         * includes now, in the session's environment. Recomputed on each read. This hint does not
         * change code admission: checkout lifecycle, promotion_config, and merchant policy still
         * apply. can_apply_promotion_code.anyOf[1] (Value): boolean. Whether to offer
         * promotion-code entry now. True only while the session is open, is not in recovery, and
         * merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins;
         * null offers entry only when this merchant has an active code promotion whose schedule
         * includes now, in the session's environment. Recomputed on each read. This hint does not
         * change code admission: checkout lifecycle, promotion_config, and merchant policy still
         * apply. can_apply_promotion_code.anyOf[2] (Value): null. checkout_session_id (Optional):
         * string or null. Unique identifier for this checkout session, prefixed `cs_`.
         * checkout_session_id.anyOf[1] (Value): string. Unique identifier for this checkout
         * session, prefixed `cs_`. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
         * checkout_session_id.anyOf[2] (Value): null. client_reference (Optional): string or null.
         * Your server sets this reference when it creates the checkout session or order. For
         * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. client_reference.anyOf[1] (Value):
         * string. Your server sets this reference when it creates the checkout session or order.
         * For checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
         * client_reference.anyOf[2] (Value): null. closed_reason_message (Optional): string or
         * null. The note supplied when the checkout session was closed.
         * closed_reason_message.anyOf[1] (Value): string. The note supplied when the checkout
         * session was closed. closed_reason_message.anyOf[2] (Value): null. completion_outcome
         * (Optional): string or null. The buyer's outcome, derived from the session status and its
         * active payment attempt. Null when the buyer has not finished or the session ended
         * without payment. payment_intent.processing and payment_intent.payment_failed signal
         * changes while a payment is settling, without advancing the session version. Value enum:
         * "paid", "partially_paid", "placed_on_account", "processing", null.
         * completion_outcome.anyOf[1] (Value): string. The buyer's outcome, derived from the
         * session status and its active payment attempt. Null when the buyer has not finished or
         * the session ended without payment. payment_intent.processing and
         * payment_intent.payment_failed signal changes while a payment is settling, without
         * advancing the session version. Value enum: "paid", "partially_paid",
         * "placed_on_account", "processing", null. completion_outcome.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. custom_field_answers (Optional): Array of {@link
         * CustomFieldAnswerPreviousAttributes} or null. Saved answers in question order. An
         * unchecked checkbox appears as false when that answer was saved. For payment link
         * sessions, these are the answers recorded on the order when the link was resolved. Empty
         * when there are no answers or the answers were erased. Returned only to merchant
         * credentials; omitted for buyer credentials. Always present with merchant credentials.
         * custom_field_answers.anyOf[1] (Value): Array of {@link
         * CustomFieldAnswerPreviousAttributes}. Saved answers in question order. An unchecked
         * checkbox appears as false when that answer was saved. For payment link sessions, these
         * are the answers recorded on the order when the link was resolved. Empty when there are
         * no answers or the answers were erased. Returned only to merchant credentials; omitted
         * for buyer credentials. Always present with merchant credentials. maxItems: 20.
         * custom_field_answers.anyOf[1][] (Value): {@link CustomFieldAnswerPreviousAttributes}.
         * custom_field_answers.anyOf[2] (Value): null. custom_fields (Optional): Array of {@link
         * CustomFieldPreviousAttributes} or null. Questions defined for this session, in display
         * order. Returns an empty list when there are no session questions. Older stored responses
         * and webhook payloads may omit this field. custom_fields.anyOf[1] (Value): Array of
         * {@link CustomFieldPreviousAttributes}. Questions defined for this session, in display
         * order. Returns an empty list when there are no session questions. Older stored responses
         * and webhook payloads may omit this field. maxItems: 20. custom_fields.anyOf[1][]
         * (Value): {@link CustomFieldPreviousAttributes}. custom_fields.anyOf[2] (Value): null.
         * custom_text (Optional): {@link CheckoutCustomTextConfigPreviousAttributes} or null. The
         * custom text this session shows in checkout. custom_text.anyOf[1] (Value): {@link
         * CheckoutCustomTextConfigPreviousAttributes}. custom_text.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The customer of
         * the session's order. Omitted when the order has none. A checkout credential issued for
         * this session acts for this customer. Add expand=customer to include the customer.
         * customer_id.anyOf[1] (Value): string. The customer of the session's order. Omitted when
         * the order has none. A checkout credential issued for this session acts for this
         * customer. Add expand=customer to include the customer. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null. delivery
         * (Optional): {@link CheckoutDerivedDeliveryResourcePreviousAttributes} or null. Current
         * delivery choices for Flint-owned pricing. External pricing reports
         * requires_explicit_quote; reading this field does not request a delivery quote. Omitted
         * when the session is not open, has no order, or Flint cannot read its delivery.
         * delivery.anyOf[1] (Value): {@link CheckoutDerivedDeliveryResourcePreviousAttributes}.
         * delivery.anyOf[2] (Value): null. delivery_method_ids (Optional): Array of string or
         * null. Immutable delivery method assignment captured when the checkout was created.
         * delivery_method_ids.anyOf[1] (Value): Array of string. Immutable delivery method
         * assignment captured when the checkout was created. delivery_method_ids.anyOf[1][]
         * (Value): string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
         * delivery_method_ids.anyOf[2] (Value): null. delivery_selection_required (Optional):
         * boolean or null. Whether the order has at least one remaining quote-resolved fulfillment
         * choice that must be selected before payment. delivery_selection_required.anyOf[1]
         * (Value): boolean. Whether the order has at least one remaining quote-resolved
         * fulfillment choice that must be selected before payment.
         * delivery_selection_required.anyOf[2] (Value): null. expires_at (Optional): string or
         * null. RFC3339 timestamp. expires_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". expires_at.anyOf[2] (Value): null.
         * expires_in_seconds (Optional): integer or null. The lifetime the session got. expires_at
         * is its deadline. Omitted for invoice sessions, which take their deadline from the
         * invoice. expires_in_seconds.anyOf[1] (Value): integer. The lifetime the session got.
         * expires_at is its deadline. Omitted for invoice sessions, which take their deadline from
         * the invoice. Format: int64. expires_in_seconds.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null.
         * gift_card_challenge (Optional): {@link CheckoutGiftCardChallengePreviousAttributes} or
         * null. Where the buyer completes a gift card challenge for this checkout. Returned on
         * single-session reads, session create and update responses, checkout launch results, and
         * customer verification confirmation results while the session is open and can show the
         * challenge. Omitted from lists, webhooks, expanded resources, and delivery selection
         * results. gift_card_challenge.anyOf[1] (Value): {@link
         * CheckoutGiftCardChallengePreviousAttributes}. gift_card_challenge.anyOf[2] (Value):
         * null. inventory_reservation_ids (Optional): Array of string or null. Immutable cart hold
         * IDs authorized by the merchant at session creation. Omitted when empty and from
         * checkout-credential responses. Buyer and merchant delivery requests that omit IDs use
         * eligible bound holds; explicit merchant IDs replace the binding for that request. First
         * adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot
         * adopt stock, and replacements never inherit the binding. Unused cart units retain their
         * own release and expiration lifecycle. inventory_reservation_ids.anyOf[1] (Value): Array
         * of string. Immutable cart hold IDs authorized by the merchant at session creation.
         * Omitted when empty and from checkout-credential responses. Buyer and merchant delivery
         * requests that omit IDs use eligible bound holds; explicit merchant IDs replace the
         * binding for that request. First adopter wins when sessions share a hold. Invalidated or
         * otherwise ended sessions cannot adopt stock, and replacements never inherit the binding.
         * Unused cart units retain their own release and expiration lifecycle.
         * inventory_reservation_ids.anyOf[1][] (Value): string. Example:
         * "invr_01KEZF7C0041ENRR0C2NF3AP12". inventory_reservation_ids.anyOf[2] (Value): null.
         * invoice (Optional): {@link ExpandedInvoiceSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `invoice`; `null` when expanded and there is no related
         * invoice. invoice.anyOf[1] (Value): {@link ExpandedInvoiceSummaryPreviousAttributes}.
         * invoice.anyOf[2] (Value): null. invoice_id (Optional): string or null. ID of the invoice
         * a session of type invoice collects payment for. invoice_id.anyOf[1] (Value): string. ID
         * of the invoice a session of type invoice collects payment for. Example:
         * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null. is_in_recovery
         * (Optional): boolean or null. Whether the checkout is in its payment recovery window
         * after its deadline. The checkout credential can recover only an attempt it started.
         * Merchant reads can also report a merchant-started attempt. is_in_recovery.anyOf[1]
         * (Value): boolean. Whether the checkout is in its payment recovery window after its
         * deadline. The checkout credential can recover only an attempt it started. Merchant reads
         * can also report a merchant-started attempt. is_in_recovery.anyOf[2] (Value): null. legal
         * (Optional): {@link CheckoutLegalConfigPreviousAttributes} or null. The terms and policy
         * links this session shows the buyer, and whether the buyer must accept the terms.
         * legal.anyOf[1] (Value): {@link CheckoutLegalConfigPreviousAttributes}. legal.anyOf[2]
         * (Value): null. merchant_id (Optional): string or null. ID of the merchant this resource
         * belongs to. merchant_id.anyOf[1] (Value): string. ID of the merchant this resource
         * belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value):
         * null. metadata (Optional): {@link MetadataMap} or null. Stored caller-owned key-value
         * data. See `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value):
         * {@link MetadataMap}. metadata.anyOf[2] (Value): null. on_account_invoice_id (Optional):
         * string or null. ID of the invoice Flint issued when the buyer placed the order on
         * account. on_account_invoice_id.anyOf[1] (Value): string. ID of the invoice Flint issued
         * when the buyer placed the order on account. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
         * on_account_invoice_id.anyOf[2] (Value): null. order (Optional): {@link
         * ExpandedOrderSummaryPreviousAttributes} or null. Present only when `expand` includes
         * `order`; `null` when expanded and there is no related order. order.anyOf[1] (Value):
         * {@link ExpandedOrderSummaryPreviousAttributes}. order.anyOf[2] (Value): null. order_id
         * (Optional): string or null. ID of the order the session collects payment for, fixed at
         * creation. Absent when the session has no order. order_id.anyOf[1] (Value): string. ID of
         * the order the session collects payment for, fixed at creation. Absent when the session
         * has no order. Example: "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value):
         * null. page_origin (Optional): string or null. Origin of the merchant's page for this
         * headless or embedded checkout. Omitted when unset. page_origin.anyOf[1] (Value): string.
         * Origin of the merchant's page for this headless or embedded checkout. Omitted when
         * unset. page_origin.anyOf[2] (Value): null. payment_collection (Optional): {@link
         * PaymentCollectionPreviousAttributes} or null. Guidance for collecting a payment source.
         * Checkout-credential reads include it only while the session is open. Returned only to
         * the checkout credential; never in webhook payloads. payment_collection.anyOf[1] (Value):
         * {@link PaymentCollectionPreviousAttributes}. payment_collection.anyOf[2] (Value): null.
         * payment_intent_ids (Optional): Array of string or null. IDs of the payment intents for
         * the session's order. Absent when the order has none. payment_intent_ids.anyOf[1]
         * (Value): Array of string. IDs of the payment intents for the session's order. Absent
         * when the order has none. payment_intent_ids.anyOf[1][] (Value): string. Example:
         * "pi_01KEZF7C00G8H9D509YEV22P7R". payment_intent_ids.anyOf[2] (Value): null.
         * payment_intents (Optional): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `payment_intents`: summaries of the payment intents in `payment_intent_ids`.
         * payment_intents.anyOf[1] (Value): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. Present only when `expand` includes
         * `payment_intents`: summaries of the payment intents in `payment_intent_ids`.
         * payment_intents.anyOf[1][] (Value): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. payment_intents.anyOf[2] (Value): null.
         * payment_link (Optional): {@link ExpandedPaymentLinkSummaryPreviousAttributes} or null.
         * Present only when `expand` includes `payment_link`; `null` when expanded and there is no
         * related payment link. payment_link.anyOf[1] (Value): {@link
         * ExpandedPaymentLinkSummaryPreviousAttributes}. payment_link.anyOf[2] (Value): null.
         * payment_link_id (Optional): string or null. ID of the payment link that started this
         * session. Omitted from buyer reads when the session has ended after a failed bank
         * payment. Also absent for sessions created without a payment link.
         * payment_link_id.anyOf[1] (Value): string. ID of the payment link that started this
         * session. Omitted from buyer reads when the session has ended after a failed bank
         * payment. Also absent for sessions created without a payment link. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null.
         * payment_return_url (Optional): string or null. Absolute HTTPS URL where Flint sends the
         * buyer after a redirect payment such as Affirm. For headless checkout it is required when
         * the session offers Affirm. For embedded checkout it is optional and must be on
         * page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the
         * session there to show the result. Use a URL without credentials, a query, or a fragment,
         * such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback
         * URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048
         * characters. payment_return_url.anyOf[1] (Value): string. Absolute HTTPS URL where Flint
         * sends the buyer after a redirect payment such as Affirm. For headless checkout it is
         * required when the session offers Affirm. For embedded checkout it is optional and must
         * be on page_origin. Use Punycode for internationalized hostnames on embedded checkout.
         * Read the session there to show the result. Use a URL without credentials, a query, or a
         * fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP
         * loopback URLs. For embedded checkout this includes names ending in .localhost. Up to
         * 2,048 characters. Format: uri. maxLength: 2048. Example: "https://example.com/receipt".
         * payment_return_url.anyOf[2] (Value): null. payments (Optional): {@link
         * CheckoutPaymentConfigPreviousAttributes} or null. Configured payment options for
         * merchant credentials; currently available payment options for the checkout credential.
         * payments.anyOf[1] (Value): {@link CheckoutPaymentConfigPreviousAttributes}.
         * payments.anyOf[2] (Value): null. platform_fee_rule (Optional): {@link
         * PlatformFeeRulePreviousAttributes} or null. The platform fee rule that the session was
         * created with. platform_fee_rule.anyOf[1] (Value): {@link
         * PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null. prefill
         * (Optional): {@link CheckoutPrefillPreviousAttributes} or null. Contact details and
         * addresses to fill in for the buyer, who can change them. For a customer with saved
         * addresses, Flint fills in any address you leave out, and reads include it. With
         * quick_pay or subscription_plan and automatic tax on, a prefilled address sets the
         * order's tax location. Not changed by what the buyer types; for that, read buyer_contact.
         * customer_prefill is what the checkout credential reads from the customer record.
         * prefill.anyOf[1] (Value): {@link CheckoutPrefillPreviousAttributes}. prefill.anyOf[2]
         * (Value): null. problems (Optional): Array of {@link
         * CheckoutProblemResourcePreviousAttributes} or null. Named conditions that affect
         * checkout completion. Follow each problem's remediation action instead of reconstructing
         * delivery lifecycle rules in the client. payment_in_progress means another payment for
         * the order must finish before this checkout can complete. out_of_stock means the order's
         * requested quantities exceed the stock available as of this read; webhooks omit it. When
         * Flint cannot read the checkout's delivery, the read still succeeds and reports
         * delivery_unreadable; its remediation says whether reading the session again can succeed,
         * and its next action's reason_code names the error. problems.anyOf[1] (Value): Array of
         * {@link CheckoutProblemResourcePreviousAttributes}. Named conditions that affect checkout
         * completion. Follow each problem's remediation action instead of reconstructing delivery
         * lifecycle rules in the client. payment_in_progress means another payment for the order
         * must finish before this checkout can complete. out_of_stock means the order's requested
         * quantities exceed the stock available as of this read; webhooks omit it. When Flint
         * cannot read the checkout's delivery, the read still succeeds and reports
         * delivery_unreadable; its remediation says whether reading the session again can succeed,
         * and its next action's reason_code names the error. problems.anyOf[1][] (Value): {@link
         * CheckoutProblemResourcePreviousAttributes}. problems.anyOf[2] (Value): null.
         * promotion_config (Optional): {@link CheckoutPromotionConfigPreviousAttributes} or null.
         * Whether automatic promotions apply to this session and whether the buyer can enter
         * promotion codes. promotion_config.anyOf[1] (Value): {@link
         * CheckoutPromotionConfigPreviousAttributes}. promotion_config.anyOf[2] (Value): null.
         * redirects (Optional): {@link CheckoutRedirectsPreviousAttributes} or null. Where Flint
         * Checkout sends the buyer. For embedded checkout, only success_url is accepted and it
         * must be on page_origin. Embedded checkout reports cancel and expiry to the opening page
         * through events. For headless checkout, use payment_return_url. redirects.anyOf[1]
         * (Value): {@link CheckoutRedirectsPreviousAttributes}. redirects.anyOf[2] (Value): null.
         * refunds (Optional): Array of {@link WebhookSnapshotBuyerRefundPreviousAttributes} or
         * null. All buyer-visible refunds on this session’s order, including refunds made by the
         * store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session
         * reads as an array, with [] when there are none, and omitted from other responses and
         * webhooks. A failed refund with failure_reason refund_abandoned could not be completed:
         * tell the buyer to contact the store to get their money back. refunds.anyOf[1] (Value):
         * Array of {@link WebhookSnapshotBuyerRefundPreviousAttributes}. All buyer-visible refunds
         * on this session’s order, including refunds made by the store. Uses the same buyer
         * projection as /v1/me/refunds. Included on GET single-session reads as an array, with []
         * when there are none, and omitted from other responses and webhooks. A failed refund with
         * failure_reason refund_abandoned could not be completed: tell the buyer to contact the
         * store to get their money back. refunds.anyOf[1][] (Value): {@link
         * WebhookSnapshotBuyerRefundPreviousAttributes}. refunds.anyOf[2] (Value): null.
         * setup_collection (Optional): {@link SetupCollectionPreviousAttributes} or null. Guidance
         * for collecting a payment method to save. Checkout-credential reads include it only while
         * the session is open. Returned only to the checkout credential; never in webhook
         * payloads. setup_collection.anyOf[1] (Value): {@link SetupCollectionPreviousAttributes}.
         * setup_collection.anyOf[2] (Value): null. shop_id (Optional): string or null. ID of the
         * shop that started checkout. shop_id.anyOf[1] (Value): string. ID of the shop that
         * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". shop_id.anyOf[2] (Value):
         * null. status (Optional): string or null. Where the session is in its lifecycle. Only an
         * `open` session accepts payment. `terminal_reason` says why a session that is not open
         * ended. Value enum: "open", "paid", "partially_paid", "expired", "closed", "invalidated",
         * "placed". status.anyOf[1] (Value): string. Where the session is in its lifecycle. Only
         * an `open` session accepts payment. `terminal_reason` says why a session that is not open
         * ended. Value enum: "open", "paid", "partially_paid", "expired", "closed", "invalidated",
         * "placed". status.anyOf[2] (Value): null. subscription_ids (Optional): Array of string or
         * null. IDs of subscriptions created by this session. Empty until provisioning finishes
         * and for sessions paid before Flint recorded this link. This list can change without a
         * session event or version change. Subscribe to subscription.created for new links.
         * subscription_ids.anyOf[1] (Value): Array of string. IDs of subscriptions created by this
         * session. Empty until provisioning finishes and for sessions paid before Flint recorded
         * this link. This list can change without a session event or version change. Subscribe to
         * subscription.created for new links. subscription_ids.anyOf[1][] (Value): string.
         * Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_ids.anyOf[2] (Value): null.
         * subscription_plan_id (Optional): string or null. ID of the subscription plan a session
         * of type `subscription_plan` signs the buyer up for. Absent for other types.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan a session of
         * type `subscription_plan` signs the buyer up for. Absent for other types. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * subscription_terms (Optional): {@link CheckoutSubscriptionTermsPreviousAttributes} or
         * null. Renewal terms a subscription checkout commits the buyer to. Frozen when the
         * session's order was created, so later plan changes do not alter them. Absent when the
         * checkout starts no subscription. subscription_terms.anyOf[1] (Value): {@link
         * CheckoutSubscriptionTermsPreviousAttributes}. subscription_terms.anyOf[2] (Value): null.
         * superseding_checkout_session_id (Optional): string or null. ID of the session that
         * replaced this one. Present when `terminal_reason` is `superseded`.
         * superseding_checkout_session_id.anyOf[1] (Value): string. ID of the session that
         * replaced this one. Present when `terminal_reason` is `superseded`. Example:
         * "cs_01KEZF7C004JRWFW43H037MQRN". superseding_checkout_session_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * now, computed from stored checkout state without checking the caller's permissions.
         * Contains close while open and place_on_account when the current customer and order
         * qualify. Empty when the session ends. [] enum: "close", "place_on_account".
         * supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions Flint accepts
         * now, computed from stored checkout state without checking the caller's permissions.
         * Contains close while open and place_on_account when the current customer and order
         * qualify. Empty when the session ends. [] enum: "close", "place_on_account".
         * supported_actions.anyOf[1][] (Value): string. Value enum: "close", "place_on_account".
         * supported_actions.anyOf[2] (Value): null. surface (Optional): string or null. How the
         * buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded
         * session opens Flint Checkout from your page. A headless session uses your own checkout
         * UI. Value enum: "hosted", "headless", "embedded". surface.anyOf[1] (Value): string. How
         * the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded
         * session opens Flint Checkout from your page. A headless session uses your own checkout
         * UI. Value enum: "hosted", "headless", "embedded". surface.anyOf[2] (Value): null. tax
         * (Optional): {@link CheckoutSessionTaxPreviousAttributes} or null. The session's tax
         * settings. Omitted when the session sets none. tax.anyOf[1] (Value): {@link
         * CheckoutSessionTaxPreviousAttributes}. tax.anyOf[2] (Value): null. terminal_reason
         * (Optional): string or null. Why the session ended. The checkout credential can still
         * read its own closed, expired, or placed session. placed_on_account means the buyer
         * placed the order and Flint issued its invoice. order_paid_elsewhere applies only to
         * invalidated sessions when payment succeeds or partially succeeds outside the session.
         * order_mutated applies when an edit closes or completes its order, or ends an invoice,
         * return-resolution, or subscription-plan session. Other merchant edits keep hosted and
         * headless sessions open. A session already past expires_at ends with expired before the
         * edit is applied. Value enum: "payment_succeeded", "payment_partially_succeeded",
         * "expired", "closed_by_merchant", "order_mutated", "superseded", "order_paid_elsewhere",
         * "invoice_paid_elsewhere", "invoice_voided", "invoice_uncollectible",
         * "invoice_balance_changed", "placed_on_account". terminal_reason.anyOf[1] (Value):
         * string. Why the session ended. The checkout credential can still read its own closed,
         * expired, or placed session. placed_on_account means the buyer placed the order and Flint
         * issued its invoice. order_paid_elsewhere applies only to invalidated sessions when
         * payment succeeds or partially succeeds outside the session. order_mutated applies when
         * an edit closes or completes its order, or ends an invoice, return-resolution, or
         * subscription-plan session. Other merchant edits keep hosted and headless sessions open.
         * A session already past expires_at ends with expired before the edit is applied. Value
         * enum: "payment_succeeded", "payment_partially_succeeded", "expired",
         * "closed_by_merchant", "order_mutated", "superseded", "order_paid_elsewhere",
         * "invoice_paid_elsewhere", "invoice_voided", "invoice_uncollectible",
         * "invoice_balance_changed", "placed_on_account". terminal_reason.anyOf[2] (Value): null.
         * theme (Optional): {@link CheckoutThemePreviousAttributes} or null. The theme checkout
         * renders with: your branding settings at creation, with the session's `title`,
         * `primary_color`, and `accent_color` over them. A session sets only those three. A logo
         * choice can be the only field in the theme. The default header style alone leaves the
         * theme omitted. theme.anyOf[1] (Value): {@link CheckoutThemePreviousAttributes}.
         * theme.anyOf[2] (Value): null. tip (Optional): {@link
         * CheckoutTipConfigPreviousAttributes} or null. The tip options this session offers the
         * buyer. tip.anyOf[1] (Value): {@link CheckoutTipConfigPreviousAttributes}. tip.anyOf[2]
         * (Value): null. type (Optional): string or null. What the session collects payment for,
         * fixed at creation. Value enum: "order", "quick_pay", "subscription_plan", "invoice",
         * "payment_link", "shop". type.anyOf[1] (Value): string. What the session collects payment
         * for, fixed at creation. Value enum: "order", "quick_pay", "subscription_plan",
         * "invoice", "payment_link", "shop". type.anyOf[2] (Value): null. updated_at (Optional):
         * string or null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339
         * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Persisted version of this resource's
         * owned state. Expanded resources and external observations can change independently.
         * version.anyOf[1] (Value): integer. Persisted version of this resource's owned state.
         * Expanded resources and external observations can change independently. Format: uint64.
         * minimum: 1. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & (({
            /**
             * The payment attempt now collecting this checkout's order, the same attempt as the
             * order's active_payment_attempt. Read it to recover after losing a pay response, and
             * resume it only when is_resumable is true. Omitted when no attempt is active. Pending
             * actions that open a URL are left out; the pay response carries them. anyOf[1]
             * (Value): {@link WebhookSnapshotOrderPaymentAttemptPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "active_payment_attempt"?: ((WebhookSnapshotOrderPaymentAttemptPreviousAttributes) | (null));
            /**
             * Contact the buyer entered in checkout before paying, saved with the session's
             * checkout credential. Separate from merchant-supplied prefill and customer_prefill
             * from the customer record. Omitted until the buyer saves or clears a field. When a
             * checkout session payment omits buyer_contact.email or buyer_contact.phone, Flint
             * uses these values. Flint clears the contact 30 days after the session ends, and when
             * a customer linked to the session is deleted. anyOf[1] (Value): {@link
             * CheckoutBuyerContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            /**
             * What checkout asks the buyer for. Address and contact requirements use your checkout
             * settings when omitted. Company name collection and marketing opt-in are off unless
             * configured here. anyOf[1] (Value): {@link CheckoutBuyerFieldsPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "buyer_fields"?: ((CheckoutBuyerFieldsPreviousAttributes) | (null));
            /**
             * Whether to offer promotion-code entry now. True only while the session is open, is
             * not in recovery, and merchant promotion policy allows codes. An explicit
             * promotion_config.codes_enabled wins; null offers entry only when this merchant has
             * an active code promotion whose schedule includes now, in the session's environment.
             * Recomputed on each read. This hint does not change code admission: checkout
             * lifecycle, promotion_config, and merchant policy still apply. anyOf[1] (Value):
             * boolean. Whether to offer promotion-code entry now. True only while the session is
             * open, is not in recovery, and merchant promotion policy allows codes. An explicit
             * promotion_config.codes_enabled wins; null offers entry only when this merchant has
             * an active code promotion whose schedule includes now, in the session's environment.
             * Recomputed on each read. This hint does not change code admission: checkout
             * lifecycle, promotion_config, and merchant policy still apply. anyOf[2] (Value):
             * null.
             */
            "can_apply_promotion_code"?: ((boolean) | (null));
            /**
             * Unique identifier for this checkout session, prefixed `cs_`. anyOf[1] (Value):
             * string. Unique identifier for this checkout session, prefixed `cs_`. Example:
             * "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_id"?: ((string) | (null));
            /**
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. anyOf[1] (Value): string.
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * The note supplied when the checkout session was closed. anyOf[1] (Value): string.
             * The note supplied when the checkout session was closed. anyOf[2] (Value): null.
             */
            "closed_reason_message"?: ((string) | (null));
            /**
             * The buyer's outcome, derived from the session status and its active payment attempt.
             * Null when the buyer has not finished or the session ended without payment.
             * payment_intent.processing and payment_intent.payment_failed signal changes while a
             * payment is settling, without advancing the session version. Value enum: "paid",
             * "partially_paid", "placed_on_account", "processing", null. anyOf[1] (Value): string.
             * The buyer's outcome, derived from the session status and its active payment attempt.
             * Null when the buyer has not finished or the session ended without payment.
             * payment_intent.processing and payment_intent.payment_failed signal changes while a
             * payment is settling, without advancing the session version. Value enum: "paid",
             * "partially_paid", "placed_on_account", "processing", null. anyOf[2] (Value): null.
             */
            "completion_outcome"?: (("paid" | "partially_paid" | "placed_on_account" | "processing" | null | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Saved answers in question order. An unchecked checkbox appears as false when that
             * answer was saved. For payment link sessions, these are the answers recorded on the
             * order when the link was resolved. Empty when there are no answers or the answers
             * were erased. Returned only to merchant credentials; omitted for buyer credentials.
             * Always present with merchant credentials. anyOf[1] (Value): Array of {@link
             * CustomFieldAnswerPreviousAttributes}. Saved answers in question order. An unchecked
             * checkbox appears as false when that answer was saved. For payment link sessions,
             * these are the answers recorded on the order when the link was resolved. Empty when
             * there are no answers or the answers were erased. Returned only to merchant
             * credentials; omitted for buyer credentials. Always present with merchant
             * credentials. maxItems: 20. anyOf[1][] (Value): {@link
             * CustomFieldAnswerPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            /**
             * Questions defined for this session, in display order. Returns an empty list when
             * there are no session questions. Older stored responses and webhook payloads may omit
             * this field. anyOf[1] (Value): Array of {@link CustomFieldPreviousAttributes}.
             * Questions defined for this session, in display order. Returns an empty list when
             * there are no session questions. Older stored responses and webhook payloads may omit
             * this field. maxItems: 20. anyOf[1][] (Value): {@link CustomFieldPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "custom_fields"?: ((Array<CustomFieldPreviousAttributes>) | (null));
            /**
             * The custom text this session shows in checkout. anyOf[1] (Value): {@link
             * CheckoutCustomTextConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_text"?: ((CheckoutCustomTextConfigPreviousAttributes) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The customer of the session's order. Omitted when the order has none. A checkout
             * credential issued for this session acts for this customer. Add expand=customer to
             * include the customer. anyOf[1] (Value): string. The customer of the session's order.
             * Omitted when the order has none. A checkout credential issued for this session acts
             * for this customer. Add expand=customer to include the customer. Example:
             * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Current delivery choices for Flint-owned pricing. External pricing reports
             * requires_explicit_quote; reading this field does not request a delivery quote.
             * Omitted when the session is not open, has no order, or Flint cannot read its
             * delivery. anyOf[1] (Value): {@link
             * CheckoutDerivedDeliveryResourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery"?: ((CheckoutDerivedDeliveryResourcePreviousAttributes) | (null));
            /**
             * Immutable delivery method assignment captured when the checkout was created.
             * anyOf[1] (Value): Array of string. Immutable delivery method assignment captured
             * when the checkout was created. anyOf[1][] (Value): string. Example:
             * "dmet_01KEZF7C00YSG3X2D1TZJ36TM0". anyOf[2] (Value): null.
             */
            "delivery_method_ids"?: ((Array<string>) | (null));
            /**
             * Whether the order has at least one remaining quote-resolved fulfillment choice that
             * must be selected before payment. anyOf[1] (Value): boolean. Whether the order has at
             * least one remaining quote-resolved fulfillment choice that must be selected before
             * payment. anyOf[2] (Value): null.
             */
            "delivery_selection_required"?: ((boolean) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * The lifetime the session got. expires_at is its deadline. Omitted for invoice
             * sessions, which take their deadline from the invoice. anyOf[1] (Value): integer. The
             * lifetime the session got. expires_at is its deadline. Omitted for invoice sessions,
             * which take their deadline from the invoice. Format: int64. anyOf[2] (Value): null.
             */
            "expires_in_seconds"?: ((number) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Where the buyer completes a gift card challenge for this checkout. Returned on
             * single-session reads, session create and update responses, checkout launch results,
             * and customer verification confirmation results while the session is open and can
             * show the challenge. Omitted from lists, webhooks, expanded resources, and delivery
             * selection results. anyOf[1] (Value): {@link
             * CheckoutGiftCardChallengePreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_card_challenge"?: ((CheckoutGiftCardChallengePreviousAttributes) | (null));
            /**
             * Immutable cart hold IDs authorized by the merchant at session creation. Omitted when
             * empty and from checkout-credential responses. Buyer and merchant delivery requests
             * that omit IDs use eligible bound holds; explicit merchant IDs replace the binding
             * for that request. First adopter wins when sessions share a hold. Invalidated or
             * otherwise ended sessions cannot adopt stock, and replacements never inherit the
             * binding. Unused cart units retain their own release and expiration lifecycle.
             * anyOf[1] (Value): Array of string. Immutable cart hold IDs authorized by the
             * merchant at session creation. Omitted when empty and from checkout-credential
             * responses. Buyer and merchant delivery requests that omit IDs use eligible bound
             * holds; explicit merchant IDs replace the binding for that request. First adopter
             * wins when sessions share a hold. Invalidated or otherwise ended sessions cannot
             * adopt stock, and replacements never inherit the binding. Unused cart units retain
             * their own release and expiration lifecycle. anyOf[1][] (Value): string. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_ids"?: ((Array<string>) | (null));
            /**
             * Present only when `expand` includes `invoice`; `null` when expanded and there is no
             * related invoice. anyOf[1] (Value): {@link ExpandedInvoiceSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            /**
             * ID of the invoice a session of type invoice collects payment for. anyOf[1] (Value):
             * string. ID of the invoice a session of type invoice collects payment for. Example:
             * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Whether the checkout is in its payment recovery window after its deadline. The
             * checkout credential can recover only an attempt it started. Merchant reads can also
             * report a merchant-started attempt. anyOf[1] (Value): boolean. Whether the checkout
             * is in its payment recovery window after its deadline. The checkout credential can
             * recover only an attempt it started. Merchant reads can also report a
             * merchant-started attempt. anyOf[2] (Value): null.
             */
            "is_in_recovery"?: ((boolean) | (null));
            /**
             * The terms and policy links this session shows the buyer, and whether the buyer must
             * accept the terms. anyOf[1] (Value): {@link CheckoutLegalConfigPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "legal"?: ((CheckoutLegalConfigPreviousAttributes) | (null));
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
             * ID of the invoice Flint issued when the buyer placed the order on account. anyOf[1]
             * (Value): string. ID of the invoice Flint issued when the buyer placed the order on
             * account. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value): null.
             */
            "on_account_invoice_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `order`; `null` when expanded and there is no
             * related order. anyOf[1] (Value): {@link ExpandedOrderSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "order"?: ((ExpandedOrderSummaryPreviousAttributes) | (null));
            /**
             * ID of the order the session collects payment for, fixed at creation. Absent when the
             * session has no order. anyOf[1] (Value): string. ID of the order the session collects
             * payment for, fixed at creation. Absent when the session has no order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Origin of the merchant's page for this headless or embedded checkout. Omitted when
             * unset. anyOf[1] (Value): string. Origin of the merchant's page for this headless or
             * embedded checkout. Omitted when unset. anyOf[2] (Value): null.
             */
            "page_origin"?: ((string) | (null));
            /**
             * Guidance for collecting a payment source. Checkout-credential reads include it only
             * while the session is open. Returned only to the checkout credential; never in
             * webhook payloads. anyOf[1] (Value): {@link PaymentCollectionPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "payment_collection"?: ((PaymentCollectionPreviousAttributes) | (null));
            /**
             * IDs of the payment intents for the session's order. Absent when the order has none.
             * anyOf[1] (Value): Array of string. IDs of the payment intents for the session's
             * order. Absent when the order has none. anyOf[1][] (Value): string. Example:
             * "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
             */
            "payment_intent_ids"?: ((Array<string>) | (null));
            /**
             * Present only when `expand` includes `payment_intents`: summaries of the payment
             * intents in `payment_intent_ids`. anyOf[1] (Value): Array of {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. Present only when `expand` includes
             * `payment_intents`: summaries of the payment intents in `payment_intent_ids`.
             * anyOf[1][] (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            /**
             * Present only when `expand` includes `payment_link`; `null` when expanded and there
             * is no related payment link. anyOf[1] (Value): {@link
             * ExpandedPaymentLinkSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_link"?: ((ExpandedPaymentLinkSummaryPreviousAttributes) | (null));
            /**
             * ID of the payment link that started this session. Omitted from buyer reads when the
             * session has ended after a failed bank payment. Also absent for sessions created
             * without a payment link. anyOf[1] (Value): string. ID of the payment link that
             * started this session. Omitted from buyer reads when the session has ended after a
             * failed bank payment. Also absent for sessions created without a payment link.
             * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as
             * Affirm. For headless checkout it is required when the session offers Affirm. For
             * embedded checkout it is optional and must be on page_origin. Use Punycode for
             * internationalized hostnames on embedded checkout. Read the session there to show the
             * result. Use a URL without credentials, a query, or a fragment, such as
             * https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs.
             * For embedded checkout this includes names ending in .localhost. Up to 2,048
             * characters. anyOf[1] (Value): string. Absolute HTTPS URL where Flint sends the buyer
             * after a redirect payment such as Affirm. For headless checkout it is required when
             * the session offers Affirm. For embedded checkout it is optional and must be on
             * page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read
             * the session there to show the result. Use a URL without credentials, a query, or a
             * fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts
             * HTTP loopback URLs. For embedded checkout this includes names ending in .localhost.
             * Up to 2,048 characters. Format: uri. maxLength: 2048. Example:
             * "https://example.com/receipt". anyOf[2] (Value): null.
             */
            "payment_return_url"?: ((string) | (null));
            /**
             * Configured payment options for merchant credentials; currently available payment
             * options for the checkout credential. anyOf[1] (Value): {@link
             * CheckoutPaymentConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payments"?: ((CheckoutPaymentConfigPreviousAttributes) | (null));
            /**
             * The platform fee rule that the session was created with. anyOf[1] (Value): {@link
             * PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Contact details and addresses to fill in for the buyer, who can change them. For a
             * customer with saved addresses, Flint fills in any address you leave out, and reads
             * include it. With quick_pay or subscription_plan and automatic tax on, a prefilled
             * address sets the order's tax location. Not changed by what the buyer types; for
             * that, read buyer_contact. customer_prefill is what the checkout credential reads
             * from the customer record. anyOf[1] (Value): {@link
             * CheckoutPrefillPreviousAttributes}. anyOf[2] (Value): null.
             */
            "prefill"?: ((CheckoutPrefillPreviousAttributes) | (null));
            /**
             * Named conditions that affect checkout completion. Follow each problem's remediation
             * action instead of reconstructing delivery lifecycle rules in the client.
             * payment_in_progress means another payment for the order must finish before this
             * checkout can complete. out_of_stock means the order's requested quantities exceed
             * the stock available as of this read; webhooks omit it. When Flint cannot read the
             * checkout's delivery, the read still succeeds and reports delivery_unreadable; its
             * remediation says whether reading the session again can succeed, and its next
             * action's reason_code names the error. anyOf[1] (Value): Array of {@link
             * CheckoutProblemResourcePreviousAttributes}. Named conditions that affect checkout
             * completion. Follow each problem's remediation action instead of reconstructing
             * delivery lifecycle rules in the client. payment_in_progress means another payment
             * for the order must finish before this checkout can complete. out_of_stock means the
             * order's requested quantities exceed the stock available as of this read; webhooks
             * omit it. When Flint cannot read the checkout's delivery, the read still succeeds and
             * reports delivery_unreadable; its remediation says whether reading the session again
             * can succeed, and its next action's reason_code names the error. anyOf[1][] (Value):
             * {@link CheckoutProblemResourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "problems"?: ((Array<CheckoutProblemResourcePreviousAttributes>) | (null));
            /**
             * Whether automatic promotions apply to this session and whether the buyer can enter
             * promotion codes. anyOf[1] (Value): {@link
             * CheckoutPromotionConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotion_config"?: ((CheckoutPromotionConfigPreviousAttributes) | (null));
            /**
             * Where Flint Checkout sends the buyer. For embedded checkout, only success_url is
             * accepted and it must be on page_origin. Embedded checkout reports cancel and expiry
             * to the opening page through events. For headless checkout, use payment_return_url.
             * anyOf[1] (Value): {@link CheckoutRedirectsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "redirects"?: ((CheckoutRedirectsPreviousAttributes) | (null));
            /**
             * All buyer-visible refunds on this session’s order, including refunds made by the
             * store. Uses the same buyer projection as /v1/me/refunds. Included on GET
             * single-session reads as an array, with [] when there are none, and omitted from
             * other responses and webhooks. A failed refund with failure_reason refund_abandoned
             * could not be completed: tell the buyer to contact the store to get their money back.
             * anyOf[1] (Value): Array of {@link WebhookSnapshotBuyerRefundPreviousAttributes}. All
             * buyer-visible refunds on this session’s order, including refunds made by the store.
             * Uses the same buyer projection as /v1/me/refunds. Included on GET single-session
             * reads as an array, with [] when there are none, and omitted from other responses and
             * webhooks. A failed refund with failure_reason refund_abandoned could not be
             * completed: tell the buyer to contact the store to get their money back. anyOf[1][]
             * (Value): {@link WebhookSnapshotBuyerRefundPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "refunds"?: ((Array<WebhookSnapshotBuyerRefundPreviousAttributes>) | (null));
            /**
             * Guidance for collecting a payment method to save. Checkout-credential reads include
             * it only while the session is open. Returned only to the checkout credential; never
             * in webhook payloads. anyOf[1] (Value): {@link SetupCollectionPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "setup_collection"?: ((SetupCollectionPreviousAttributes) | (null));
            /**
             * ID of the shop that started checkout. anyOf[1] (Value): string. ID of the shop that
             * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". anyOf[2] (Value):
             * null.
             */
            "shop_id"?: ((string) | (null));
            /**
             * Where the session is in its lifecycle. Only an `open` session accepts payment.
             * `terminal_reason` says why a session that is not open ended. Value enum: "open",
             * "paid", "partially_paid", "expired", "closed", "invalidated", "placed". anyOf[1]
             * (Value): string. Where the session is in its lifecycle. Only an `open` session
             * accepts payment. `terminal_reason` says why a session that is not open ended. Value
             * enum: "open", "paid", "partially_paid", "expired", "closed", "invalidated",
             * "placed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "paid" | "partially_paid" | "expired" | "closed" | "invalidated" | "placed" | (string & {}))
                | (null));
            /**
             * IDs of subscriptions created by this session. Empty until provisioning finishes and
             * for sessions paid before Flint recorded this link. This list can change without a
             * session event or version change. Subscribe to subscription.created for new links.
             * anyOf[1] (Value): Array of string. IDs of subscriptions created by this session.
             * Empty until provisioning finishes and for sessions paid before Flint recorded this
             * link. This list can change without a session event or version change. Subscribe to
             * subscription.created for new links. anyOf[1][] (Value): string. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_ids"?: ((Array<string>) | (null));
            /**
             * ID of the subscription plan a session of type `subscription_plan` signs the buyer up
             * for. Absent for other types. anyOf[1] (Value): string. ID of the subscription plan a
             * session of type `subscription_plan` signs the buyer up for. Absent for other types.
             * Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Renewal terms a subscription checkout commits the buyer to. Frozen when the
             * session's order was created, so later plan changes do not alter them. Absent when
             * the checkout starts no subscription. anyOf[1] (Value): {@link
             * CheckoutSubscriptionTermsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_terms"?: ((CheckoutSubscriptionTermsPreviousAttributes) | (null));
            /**
             * ID of the session that replaced this one. Present when `terminal_reason` is
             * `superseded`. anyOf[1] (Value): string. ID of the session that replaced this one.
             * Present when `terminal_reason` is `superseded`. Example:
             * "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "superseding_checkout_session_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now, computed from stored checkout state without
             * checking the caller's permissions. Contains close while open and place_on_account
             * when the current customer and order qualify. Empty when the session ends. [] enum:
             * "close", "place_on_account". anyOf[1] (Value): Array of string. Lifecycle actions
             * Flint accepts now, computed from stored checkout state without checking the caller's
             * permissions. Contains close while open and place_on_account when the current
             * customer and order qualify. Empty when the session ends. [] enum: "close",
             * "place_on_account". anyOf[1][] (Value): string. Value enum: "close",
             * "place_on_account". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"close" | "place_on_account" | (string & {})>) | (null));
            /**
             * How the buyer opens checkout. A hosted session opens from a Flint checkout link. An
             * embedded session opens Flint Checkout from your page. A headless session uses your
             * own checkout UI. Value enum: "hosted", "headless", "embedded". anyOf[1] (Value):
             * string. How the buyer opens checkout. A hosted session opens from a Flint checkout
             * link. An embedded session opens Flint Checkout from your page. A headless session
             * uses your own checkout UI. Value enum: "hosted", "headless", "embedded". anyOf[2]
             * (Value): null.
             */
            "surface"?: (("hosted" | "headless" | "embedded" | (string & {})) | (null));
            /**
             * The session's tax settings. Omitted when the session sets none. anyOf[1] (Value):
             * {@link CheckoutSessionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((CheckoutSessionTaxPreviousAttributes) | (null));
            /**
             * Why the session ended. The checkout credential can still read its own closed,
             * expired, or placed session. placed_on_account means the buyer placed the order and
             * Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions
             * when payment succeeds or partially succeeds outside the session. order_mutated
             * applies when an edit closes or completes its order, or ends an invoice,
             * return-resolution, or subscription-plan session. Other merchant edits keep hosted
             * and headless sessions open. A session already past expires_at ends with expired
             * before the edit is applied. Value enum: "payment_succeeded",
             * "payment_partially_succeeded", "expired", "closed_by_merchant", "order_mutated",
             * "superseded", "order_paid_elsewhere", "invoice_paid_elsewhere", "invoice_voided",
             * "invoice_uncollectible", "invoice_balance_changed", "placed_on_account". anyOf[1]
             * (Value): string. Why the session ended. The checkout credential can still read its
             * own closed, expired, or placed session. placed_on_account means the buyer placed the
             * order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated
             * sessions when payment succeeds or partially succeeds outside the session.
             * order_mutated applies when an edit closes or completes its order, or ends an
             * invoice, return-resolution, or subscription-plan session. Other merchant edits keep
             * hosted and headless sessions open. A session already past expires_at ends with
             * expired before the edit is applied. Value enum: "payment_succeeded",
             * "payment_partially_succeeded", "expired", "closed_by_merchant", "order_mutated",
             * "superseded", "order_paid_elsewhere", "invoice_paid_elsewhere", "invoice_voided",
             * "invoice_uncollectible", "invoice_balance_changed", "placed_on_account". anyOf[2]
             * (Value): null.
             */
            "terminal_reason"?: (("payment_succeeded"
                | "payment_partially_succeeded"
                | "expired"
                | "closed_by_merchant"
                | "order_mutated"
                | "superseded"
                | "order_paid_elsewhere"
                | "invoice_paid_elsewhere"
                | "invoice_voided"
                | "invoice_uncollectible"
                | "invoice_balance_changed"
                | "placed_on_account"
                | (string & {}))
                | (null));
            /**
             * The theme checkout renders with: your branding settings at creation, with the
             * session's `title`, `primary_color`, and `accent_color` over them. A session sets
             * only those three. A logo choice can be the only field in the theme. The default
             * header style alone leaves the theme omitted. anyOf[1] (Value): {@link
             * CheckoutThemePreviousAttributes}. anyOf[2] (Value): null.
             */
            "theme"?: ((CheckoutThemePreviousAttributes) | (null));
            /**
             * The tip options this session offers the buyer. anyOf[1] (Value): {@link
             * CheckoutTipConfigPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tip"?: ((CheckoutTipConfigPreviousAttributes) | (null));
            /**
             * What the session collects payment for, fixed at creation. Value enum: "order",
             * "quick_pay", "subscription_plan", "invoice", "payment_link", "shop". anyOf[1]
             * (Value): string. What the session collects payment for, fixed at creation. Value
             * enum: "order", "quick_pay", "subscription_plan", "invoice", "payment_link", "shop".
             * anyOf[2] (Value): null.
             */
            "type"?: (("order" | "quick_pay" | "subscription_plan" | "invoice" | "payment_link" | "shop" | (string & {}))
                | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Persisted version of this resource's owned state. Expanded resources and external
             * observations can change independently. anyOf[1] (Value): integer. Persisted version
             * of this resource's owned state. Expanded resources and external observations can
             * change independently. Format: uint64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        }));
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "checkout_session.updated". */
    "event_type"?: "checkout_session.updated";
});
/**
 * The checkout session with any newly issued checkout credential. Hosted launches return url
 * without checkout_auth_token. Headless launches return checkout_auth_token without url. Customer
 * binding confirmation returns its newly issued credential for either surface. A session in which
 * a buyer completes an order's payment.
 */
export type CheckoutSessionWithSecret = (Exclude<CheckoutSession & object, readonly unknown[]>)
    & ({
    /**
     * Checkout credential. Send it as Authorization: Bearer <checkout_auth_token>. Present on
     * headless checkout launch and customer binding confirmation. Omitted on hosted checkout
     * launch and when a saved-card confirmation keeps the current credential.
     */
    "checkout_auth_token"?: string;
    /**
     * One-time identity token returned only when a successful code confirmation remembered the
     * buyer. Store it on your backend or in an HttpOnly cookie. It never opens saved cards.
     * minLength: 47. maxLength: 47. pattern: ^rbt_[A-Za-z0-9_-]{43}$.
     */
    "remembered_buyer_token"?: string;
});
export type CheckoutSessionsCloseParams = (InputValue<CloseCheckoutSessionRequestInput>
    | {
    "expected_version"?: never;
    "reason_message"?: never;
})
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
export type CheckoutSessionsConfirmCustomerVerificationParams = (InputValue<ConfirmCheckoutSessionCustomerVerificationRequestInput>);
export type CheckoutSessionsCreateCustomerVerificationParams = (CreateCheckoutSessionCustomerVerificationRequestInput);
export type CheckoutSessionsCreateMountTokenParams = (InputValue<CreateCheckoutSessionMountTokenRequestInput>)
    & {
    /**
     * The buyer's IPv4 or IPv6 address for rate limiting. Send it from your server with a secret
     * API key, partner app token, or workload identity token. IPv6 zone identifiers are invalid.
     * minLength: 1. maxLength: 64.
     */
    "Flint-Buyer-Ip-Address"?: InputValue<string>;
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
export type CheckoutSessionsCreateParams = (CreateCheckoutSessionRequestInput)
    & {
    /**
     * The buyer's IPv4 or IPv6 address for rate limiting. Send it from your server with a secret
     * API key, partner app token, or workload identity token. IPv6 zone identifiers are invalid.
     * minLength: 1. maxLength: 64.
     */
    "Flint-Buyer-Ip-Address"?: InputValue<string>;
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
export type CheckoutSessionsGetCustomerVerificationParams = {};
export type CheckoutSessionsGetParams = {
    /**
     * Include related objects in the response. Supported expansions: customer, invoice, order,
     * payment_intents, payment_link. Expansion requires checkouts.checkout_sessions.read plus the
     * read scope for each expanded resource. Limits: at most 10 unique expand paths per request.
     * To-many expansions are capped at 20 related objects per path. Checkout session credentials
     * cannot use expand on this route. [] enum: "customer", "invoice", "order", "payment_intents",
     * "payment_link". Value enum: "customer", "invoice", "order", "payment_intents",
     * "payment_link". anyOf[1] (Value): Array of string. [] enum: "customer", "invoice", "order",
     * "payment_intents", "payment_link". anyOf[1][] (Value): string. Value enum: "customer",
     * "invoice", "order", "payment_intents", "payment_link". anyOf[2] (Value): string. Value enum:
     * "customer", "invoice", "order", "payment_intents", "payment_link".
     */
    "expand"?: InputValue<("customer" | "invoice" | "order" | "payment_intents" | "payment_link")
        | readonly ("customer" | "invoice" | "order" | "payment_intents" | "payment_link")[]>;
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
export type CheckoutSessionsListCustomerVerificationsParams = {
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
export type CheckoutSessionsListParams = {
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
     * Filter by the status each session has when read. A session past expires_at lists as expired
     * even before its stored status is updated, unless payment work keeps it open, in which case
     * it lists as open. A page can hold fewer sessions than page_size. Values are trimmed and
     * deduplicated in first-seen order; empty or unknown entries are rejected. Values within this
     * filter are ORed; separate filters are ANDed. [] enum: "open", "paid", "partially_paid",
     * "expired", "closed", "invalidated", "placed". Value enum: "open", "paid", "partially_paid",
     * "expired", "closed", "invalidated", "placed". anyOf[1] (Value): Array of string. minItems:
     * 1. [] enum: "open", "paid", "partially_paid", "expired", "closed", "invalidated", "placed".
     * anyOf[1][] (Value): string. Value enum: "open", "paid", "partially_paid", "expired",
     * "closed", "invalidated", "placed". anyOf[2] (Value): string. Value enum: "open", "paid",
     * "partially_paid", "expired", "closed", "invalidated", "placed".
     */
    "status"?: InputValue<("open" | "paid" | "partially_paid" | "expired" | "closed" | "invalidated" | "placed")
        | readonly ("open" | "paid" | "partially_paid" | "expired" | "closed" | "invalidated" | "placed")[]>;
    /**
     * Filter by Flint order ID. pattern: ^ord_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: InputValue<string>;
    /**
     * Filter by Flint shop ID. pattern: ^shop_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     */
    "shop_id"?: InputValue<string>;
    /**
     * Filter by Flint payment link ID. pattern: ^pl_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     */
    "payment_link_id"?: InputValue<string>;
    /**
     * Filter by Flint customer ID. pattern: ^cus_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: InputValue<string>;
    /**
     * Exact match on the Flint subscription plan ID. minLength: 1. pattern:
     * ^plan_[0-9A-HJKMNP-TV-Z]{26}$. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id"?: InputValue<string>;
    /**
     * Exact match on the Flint invoice ID. minLength: 1. pattern: ^inv_[0-9A-HJKMNP-TV-Z]{26}$.
     * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     */
    "invoice_id"?: InputValue<string>;
    /**
     * Filter by checkout surface. Sessions created before surfaces existed are hosted. Values are
     * trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values
     * within this filter are ORed; separate filters are ANDed. [] enum: "hosted", "headless",
     * "embedded". Value enum: "hosted", "headless", "embedded". anyOf[1] (Value): Array of string.
     * minItems: 1. [] enum: "hosted", "headless", "embedded". anyOf[1][] (Value): string. Value
     * enum: "hosted", "headless", "embedded". anyOf[2] (Value): string. Value enum: "hosted",
     * "headless", "embedded".
     */
    "surface"?: InputValue<("hosted" | "headless" | "embedded") | readonly ("hosted" | "headless" | "embedded")[]>;
    /**
     * Filter by checkout session type. Values are trimmed and deduplicated in first-seen order;
     * empty or unknown entries are rejected. Values within this filter are ORed; separate filters
     * are ANDed. [] enum: "order", "quick_pay", "subscription_plan", "invoice", "payment_link",
     * "shop". Value enum: "order", "quick_pay", "subscription_plan", "invoice", "payment_link",
     * "shop". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "order", "quick_pay",
     * "subscription_plan", "invoice", "payment_link", "shop". anyOf[1][] (Value): string. Value
     * enum: "order", "quick_pay", "subscription_plan", "invoice", "payment_link", "shop". anyOf[2]
     * (Value): string. Value enum: "order", "quick_pay", "subscription_plan", "invoice",
     * "payment_link", "shop".
     */
    "type"?: InputValue<("order" | "quick_pay" | "subscription_plan" | "invoice" | "payment_link" | "shop")
        | readonly ("order" | "quick_pay" | "subscription_plan" | "invoice" | "payment_link" | "shop")[]>;
    /**
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /**
     * Search across checkout session ID, external reference ID, metadata, and payment notes. Text
     * fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards.
     * IDs match from the start and need the type prefix, such as cs_01.
     */
    "query"?: InputValue<string>;
    /**
     * Field to sort by. Defaults to created_at; ties are broken by checkout_session_id. Default:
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
    /** Inclusive lower bound on expires_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "expires_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on expires_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "expires_before"?: InputValue<string | globalThis.Date>;
    /**
     * Include related objects in the response. Supported expansions: customer, invoice, order,
     * payment_link. Include the requested related resources using scoped batch reads for this
     * page. Each relationship requires its existing target read scopes. Expansion changes the
     * representation without changing pagination tokens. Limits: at most 10 unique expand paths
     * per request. [] enum: "customer", "invoice", "order", "payment_link". Value enum:
     * "customer", "invoice", "order", "payment_link". anyOf[1] (Value): Array of string. [] enum:
     * "customer", "invoice", "order", "payment_link". anyOf[1][] (Value): string. Value enum:
     * "customer", "invoice", "order", "payment_link". anyOf[2] (Value): string. Value enum:
     * "customer", "invoice", "order", "payment_link".
     */
    "expand"?: InputValue<("customer" | "invoice" | "order" | "payment_link")
        | readonly ("customer" | "invoice" | "order" | "payment_link")[]>;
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
export type CheckoutSessionsPlaceOnAccountParams = (InputValue<PlaceCheckoutSessionOnAccountRequestInput>
    | {
    "expected_outstanding_money"?: never;
    "expected_version"?: never;
    "po_number"?: never;
})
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
export type CheckoutSessionsUpdateParams = (InputValue<UpdateCheckoutSessionRequestInput>)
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
 * Merchant defaults for checkout: delivery methods, expiration, payment options, required contact
 * fields, promotion codes, recovery email, and saved payment details.
 */
export type CheckoutSettings = {
    /**
     * Replaced as a whole: send every field you want to keep. Default delivery methods for
     * checkout sessions, payment links, shops, and subscription plans and offers without their own
     * list. Each new checkout pins its assigned methods. Merchant scope only. Replaced as a whole:
     * send every field you want to keep. Omit the object on PATCH to leave it unchanged.
     */
    "default_delivery_methods"?: CheckoutDefaultDeliveryMethods;
    /**
     * Default lifetime in seconds for generic checkout sessions. Defaults to 86400. Invoice
     * checkout sessions instead use the fixed deadline of the active invoice public-link
     * generation. Format: int64. minimum: 60. maximum: 86400.
     */
    "default_expires_in_seconds"?: number;
    /**
     * Payment options checkout offers by default. Effective settings fill in card, apple_pay, and
     * google_pay when unset; an explicit empty list stays empty. Adding ach_debit in merchant
     * settings requests ACH Direct Debit for your payment account; Flint refuses it before the
     * account is set up, for a payment account outside the US, and in location or device settings.
     * Each option shows only when it is available for the payment account and order. [] enum:
     * "card", "apple_pay", "google_pay", "affirm", "ach_debit". [] (Value): string. minLength: 1.
     * Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit".
     */
    "enabled_payment_options"?: Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | (string & {})>;
    /**
     * The live shop that opens at the root of your checkout hostname. Null when none is selected.
     * pattern: ^shop_[0-9A-HJKMNP-TV-Z]{26}$. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     */
    "home_shop_id"?: string | null;
    /**
     * Merchant default for whether a checkout session's buyer can apply promotion codes, hosted or
     * headless; when unset, hosted checkout offers code entry only while an active code promotion
     * exists in this environment. Read can_apply_promotion_code on the session. Object-level
     * promotion_config.codes_enabled can override it for a session or payment link.
     */
    "promotion_codes_enabled"?: boolean;
    /**
     * Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder
     * email: one email to a buyer who entered an email address in hosted checkout and left without
     * paying. Merchant scope only. Effective settings default it to off with a 3600 second delay.
     * Checkout reminder email settings. On update, an omitted field keeps its value.
     */
    "recovery_email"?: CheckoutRecoveryEmailSettings;
    /**
     * Whether hosted checkout requires the buyer's billing address before payment. Defaults to
     * false; a payment option can still require billing details. A checkout session or payment
     * link can override it with `buyer_fields`.
     */
    "require_billing_address"?: boolean;
    /**
     * Whether hosted checkout requires the buyer's email address before payment. Defaults to true
     * for checkout sessions, payment links, and shops. Set `buyer_fields.require_email` on a
     * session, link, or shop to override this setting. Subscription plan and event checkout always
     * require email.
     */
    "require_email"?: boolean;
    /**
     * Whether hosted checkout requires the buyer's phone number before payment. Defaults to false.
     * A checkout session or payment link can override it with `buyer_fields`.
     */
    "require_phone"?: boolean;
    /**
     * Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted
     * checkout offers buyers the option to save the card they type for faster checkout at this
     * merchant. Merchant scope only. Effective settings default it to on. Saved payment details
     * settings for hosted checkout. On update, an omitted field keeps its value.
     */
    "saved_payment_details"?: CheckoutSavedPaymentDetailsSettings;
};
/** Changes to merchant checkout defaults. Fields you omit keep their saved value. */
export type CheckoutSettingsRequestInput = {
    /**
     * Replaced as a whole: send every field you want to keep. Default delivery methods for
     * checkout sessions, payment links, shops, and subscription plans and offers without their own
     * list. Each new checkout pins its assigned methods. Merchant scope only. Replaced as a whole:
     * send every field you want to keep. Omit the object on PATCH to leave it unchanged.
     */
    "default_delivery_methods"?: CheckoutDefaultDeliveryMethodsRequestInput;
    /**
     * Default lifetime in seconds for generic checkout sessions. Defaults to 86400. Invoice
     * checkout sessions instead use the fixed deadline of the active invoice public-link
     * generation. Format: int64. minimum: 60. maximum: 86400.
     */
    "default_expires_in_seconds"?: number;
    /**
     * Payment options checkout offers by default. Effective settings fill in card, apple_pay, and
     * google_pay when unset; an explicit empty list stays empty. Adding ach_debit in merchant
     * settings requests ACH Direct Debit for your payment account; Flint refuses it before the
     * account is set up, for a payment account outside the US, and in location or device settings.
     * Each option shows only when it is available for the payment account and order. [] enum:
     * "card", "apple_pay", "google_pay", "affirm", "ach_debit". [] (Value): string. minLength: 1.
     * Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit".
     */
    "enabled_payment_options"?: Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit">;
    /**
     * The live shop to open at the root of your checkout hostname. Send null to clear it.
     * minLength: 1. pattern: ^shop_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     */
    "home_shop_id"?: string | null;
    /**
     * Merchant default for whether a checkout session's buyer can apply promotion codes, hosted or
     * headless; when unset, hosted checkout offers code entry only while an active code promotion
     * exists in this environment. Read can_apply_promotion_code on the session. Object-level
     * promotion_config.codes_enabled can override it for a session or payment link.
     */
    "promotion_codes_enabled"?: boolean;
    /**
     * Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder
     * email: one email to a buyer who entered an email address in hosted checkout and left without
     * paying. Merchant scope only. Effective settings default it to off with a 3600 second delay.
     * Checkout reminder email settings. On update, an omitted field keeps its value.
     */
    "recovery_email"?: CheckoutRecoveryEmailSettingsRequestInput;
    /**
     * Whether hosted checkout requires the buyer's billing address before payment. Defaults to
     * false; a payment option can still require billing details. A checkout session or payment
     * link can override it with `buyer_fields`.
     */
    "require_billing_address"?: boolean;
    /**
     * Whether hosted checkout requires the buyer's email address before payment. Defaults to true
     * for checkout sessions, payment links, and shops. Set `buyer_fields.require_email` on a
     * session, link, or shop to override this setting. Subscription plan and event checkout always
     * require email.
     */
    "require_email"?: boolean;
    /**
     * Whether hosted checkout requires the buyer's phone number before payment. Defaults to false.
     * A checkout session or payment link can override it with `buyer_fields`.
     */
    "require_phone"?: boolean;
    /**
     * Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted
     * checkout offers buyers the option to save the card they type for faster checkout at this
     * merchant. Merchant scope only. Effective settings default it to on. Saved payment details
     * settings for hosted checkout. On update, an omitted field keeps its value.
     */
    "saved_payment_details"?: CheckoutSavedPaymentDetailsSettingsRequestInput;
};
/** One consecutive price window in a checkout subscription's paid billing periods. */
export type CheckoutSubscriptionPricePhase = {
    /**
     * Number of paid billing periods at this price. Null when the price continues until
     * cancellation. Format: int32. minimum: 1.
     */
    "billing_period_count": number | null;
    /**
     * Recurring merchandise charge per billing period after discounts, before tax and shipping.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "recurring_total_money": MoneyValue;
    /**
     * Fixed start of this phase, when known. Null when the buyer has not paid and the billing
     * start depends on when they pay. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "starts_at": string | null;
};
export type CheckoutSubscriptionPricePhasePreviousAttributes = {
    /**
     * Number of paid billing periods at this price. Null when the price continues until
     * cancellation. anyOf[1] (Value): integer. Number of paid billing periods at this price. Null
     * when the price continues until cancellation. Format: int32. minimum: 1. anyOf[2] (Value):
     * null.
     */
    "billing_period_count"?: ((number) | (null));
    /**
     * Recurring merchandise charge per billing period after discounts, before tax and shipping.
     * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "recurring_total_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Fixed start of this phase, when known. Null when the buyer has not paid and the billing
     * start depends on when they pay. anyOf[1] (Value): string. Fixed start of this phase, when
     * known. Null when the buyer has not paid and the billing start depends on when they pay.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "starts_at"?: ((string) | (null));
};
/**
 * Recurring shipping charged on a checkout's subscription: the delivery method name, whether the
 * price is fixed or quoted, and the amount.
 */
export type CheckoutSubscriptionRecurringShipping = {
    /** Name of the delivery method the buyer chose, as the buyer sees it. */
    "delivery_method_name": string;
    /**
     * Whether the delivery method charges a flat price or a price worked out for each delivery.
     * Value enum: "fixed", "quoted".
     */
    "price_type": "fixed" | "quoted" | (string & {});
    /**
     * Shipping charge for one delivery with this delivery method. For a `quoted` method it is the
     * amount worked out now, and later deliveries can charge a different amount. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "shipping_money"?: MoneyValue;
};
export type CheckoutSubscriptionRecurringShippingPreviousAttributes = {
    /**
     * Name of the delivery method the buyer chose, as the buyer sees it. anyOf[1] (Value): string.
     * Name of the delivery method the buyer chose, as the buyer sees it. anyOf[2] (Value): null.
     */
    "delivery_method_name"?: ((string) | (null));
    /**
     * Whether the delivery method charges a flat price or a price worked out for each delivery.
     * Value enum: "fixed", "quoted". anyOf[1] (Value): string. Whether the delivery method charges
     * a flat price or a price worked out for each delivery. Value enum: "fixed", "quoted".
     * anyOf[2] (Value): null.
     */
    "price_type"?: (("fixed" | "quoted" | (string & {})) | (null));
    /**
     * Shipping charge for one delivery with this delivery method. For a `quoted` method it is the
     * amount worked out now, and later deliveries can charge a different amount. anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "shipping_money"?: ((MoneyValuePreviousAttributes) | (null));
};
/**
 * Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order was
 * created, so later plan changes do not alter them.
 */
export type CheckoutSubscriptionTerms = {
    /**
     * Unit of the billing period this checkout currently charges on. It starts as the interval
     * chosen when the checkout session was created, or the plan's default when none was chosen,
     * and changes when the buyer picks another option. Read with `billing_interval_count`. Value
     * enum: "daily", "weekly", "monthly", "yearly".
     */
    "billing_interval": "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /** Number of billing intervals between recurring charges. Format: int32. */
    "billing_interval_count": number;
    /**
     * Billing intervals the buyer can choose from, frozen from the plan when the session was
     * created. minItems: 1. [] (Value): {@link SubscriptionIntervalOption}. A billing interval,
     * such as every 2 months, that a plan, offer, or subscription lets buyers choose. Prices of
     * lines that ship are per delivery, and each option charges for all deliveries in its period.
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
     * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
     * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
     * maximum: 24.
     */
    "deliveries_per_period": number;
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
     * Whether any line in the subscription plan's frozen checkout terms requires delivery.
     * Available before delivery selection. One-time order lines do not affect this value.
     */
    "delivery_required": boolean;
    /**
     * The fee agreed for canceling before the recorded term ends, when configured. Flint records
     * it on the subscription but never charges it. Monetary amount represented as integer minor
     * units plus an ISO 4217 currency code.
     */
    "early_termination_fee_money"?: MoneyValue;
    /**
     * The automatic end condition frozen with the order. Omitted for subscriptions with no
     * automatic end. A subscription automatic end measured by the total number of charged billing
     * cycles.
     */
    "end_after"?: SubscriptionEndAfterCycles;
    /**
     * Who receives the gift. The subscription this checkout starts gets it, and the buyer stays
     * the purchaser. Null when the buyer hasn't named one. anyOf[1] (Value): {@link
     * SubscriptionGiftRecipient}. Who receives a gift subscription. The customer stays the
     * purchaser, who pays, gets receipts and reminders, and manages the subscription.
     * delivery.recipient stays the ship-to address. anyOf[2] (Value): null.
     */
    "gift_recipient": ((SubscriptionGiftRecipient) | (null));
    /**
     * Whether the buyer can name a gift recipient, frozen from the plan's gifts_enabled when the
     * session was created.
     */
    "gifts_enabled": boolean;
    /**
     * Identified frozen plan lines with buyer quantity permissions and bounds. [] (Value): object.
     * [].allow_quantity_adjustment (Required): boolean. Whether the buyer may adjust this line
     * quantity. [].max_quantity (Required): integer. Maximum buyer quantity, defaulting to 9999.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     * maximum: 9999. [].min_quantity (Required): integer. Minimum buyer quantity, defaulting to 1.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     * maximum: 9999. [].name (Required): string. The captured line name. [].quantity (Required):
     * integer. The line quantity is the seat count. Nothing multiplies it. Whole-number quantity;
     * fractional quantities are not supported. Format: int32. minimum: 1. maximum: 9999.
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
    /** Plan name shown to the buyer. */
    "plan_name": string;
    /**
     * Ordered recurring merchandise prices from the first paid billing period, after any trial,
     * with frozen signup promotions applied. Each finite phase is followed by the next phase; the
     * final phase has a null billing_period_count. The subscription’s end_after condition can end
     * any phase. Tax and shipping are additional. Always contains at least one phase. [] (Value):
     * {@link CheckoutSubscriptionPricePhase}. One consecutive price window in a checkout
     * subscription's paid billing periods.
     */
    "recurring_price_phases": Array<CheckoutSubscriptionPricePhase>;
    /**
     * Shipping that renews with each charge, for the delivery method the buyer chose. Omitted when
     * no delivery method applies to the plan's lines. Recurring shipping charged on a checkout's
     * subscription: the delivery method name, whether the price is fixed or quoted, and the
     * amount.
     */
    "recurring_shipping"?: CheckoutSubscriptionRecurringShipping;
    /**
     * Charge for one billing period before tax and shipping, including prepaid deliveries and
     * modifiers. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "recurring_total_money": MoneyValue;
    /**
     * One-time fee charged with the first payment, when the plan has one. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "setup_fee_money"?: MoneyValue;
    /**
     * Flint subscription plan ID the terms come from. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id": string;
    /** Days before the first recurring charge, when the plan has a trial. Format: int32. */
    "trial_period_days"?: number;
};
export type CheckoutSubscriptionTermsPreviousAttributes = {
    /**
     * Unit of the billing period this checkout currently charges on. It starts as the interval
     * chosen when the checkout session was created, or the plan's default when none was chosen,
     * and changes when the buyer picks another option. Read with `billing_interval_count`. Value
     * enum: "daily", "weekly", "monthly", "yearly". anyOf[1] (Value): string. Unit of the billing
     * period this checkout currently charges on. It starts as the interval chosen when the
     * checkout session was created, or the plan's default when none was chosen, and changes when
     * the buyer picks another option. Read with `billing_interval_count`. Value enum: "daily",
     * "weekly", "monthly", "yearly". anyOf[2] (Value): null.
     */
    "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
    /**
     * Number of billing intervals between recurring charges. anyOf[1] (Value): integer. Number of
     * billing intervals between recurring charges. Format: int32. anyOf[2] (Value): null.
     */
    "billing_interval_count"?: ((number) | (null));
    /**
     * Billing intervals the buyer can choose from, frozen from the plan when the session was
     * created. anyOf[1] (Value): Array of {@link SubscriptionIntervalOptionPreviousAttributes}.
     * Billing intervals the buyer can choose from, frozen from the plan when the session was
     * created. minItems: 1. anyOf[1][] (Value): {@link
     * SubscriptionIntervalOptionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
    /**
     * The term agreed with the buyer, in months, when configured. Flint records it on the
     * subscription and does not stop the buyer from canceling earlier. anyOf[1] (Value): integer.
     * The term agreed with the buyer, in months, when configured. Flint records it on the
     * subscription and does not stop the buyer from canceling earlier. Format: int32. anyOf[2]
     * (Value): null.
     */
    "contract_term_months"?: ((number) | (null));
    /**
     * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
     * cadence is set. Prices of lines that ship are per delivery. anyOf[1] (Value): integer.
     * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
     * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
     * maximum: 24. anyOf[2] (Value): null.
     */
    "deliveries_per_period"?: ((number) | (null));
    /**
     * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one
     * delivery is made per billing period. Value enum: "daily", "weekly", "monthly", "yearly",
     * null. anyOf[1] (Value): string. Delivery cadence frozen from the plan. Null when no separate
     * delivery cadence is set; one delivery is made per billing period. Value enum: "daily",
     * "weekly", "monthly", "yearly", null. anyOf[2] (Value): null.
     */
    "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
    /**
     * Number of delivery intervals between deliveries. Null when no separate delivery cadence is
     * set. anyOf[1] (Value): integer. Number of delivery intervals between deliveries. Null when
     * no separate delivery cadence is set. Format: int32. minimum: 1. anyOf[2] (Value): null.
     */
    "delivery_interval_count"?: ((number) | (null));
    /**
     * Whether any line in the subscription plan's frozen checkout terms requires delivery.
     * Available before delivery selection. One-time order lines do not affect this value. anyOf[1]
     * (Value): boolean. Whether any line in the subscription plan's frozen checkout terms requires
     * delivery. Available before delivery selection. One-time order lines do not affect this
     * value. anyOf[2] (Value): null.
     */
    "delivery_required"?: ((boolean) | (null));
    /**
     * The fee agreed for canceling before the recorded term ends, when configured. Flint records
     * it on the subscription but never charges it. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The automatic end condition frozen with the order. Omitted for subscriptions with no
     * automatic end. anyOf[1] (Value): {@link SubscriptionEndAfterCyclesPreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "end_after"?: ((SubscriptionEndAfterCyclesPreviousAttributes) | (null));
    /**
     * Who receives the gift. The subscription this checkout starts gets it, and the buyer stays
     * the purchaser. Null when the buyer hasn't named one. anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientPreviousAttributes}. anyOf[2] (Value): null.
     */
    "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
    /**
     * Whether the buyer can name a gift recipient, frozen from the plan's gifts_enabled when the
     * session was created. anyOf[1] (Value): boolean. Whether the buyer can name a gift recipient,
     * frozen from the plan's gifts_enabled when the session was created. anyOf[2] (Value): null.
     */
    "gifts_enabled"?: ((boolean) | (null));
    /**
     * Identified frozen plan lines with buyer quantity permissions and bounds. anyOf[1] (Value):
     * Array of object. Identified frozen plan lines with buyer quantity permissions and bounds.
     * anyOf[1][] (Value): object. anyOf[1][].allow_quantity_adjustment (Optional): boolean or
     * null. Whether the buyer may adjust this line quantity.
     * anyOf[1][].allow_quantity_adjustment.anyOf[1] (Value): boolean. Whether the buyer may adjust
     * this line quantity. anyOf[1][].allow_quantity_adjustment.anyOf[2] (Value): null.
     * anyOf[1][].max_quantity (Optional): integer or null. Maximum buyer quantity, defaulting to
     * 9999. Whole-number quantity; fractional quantities are not supported.
     * anyOf[1][].max_quantity.anyOf[1] (Value): integer. Maximum buyer quantity, defaulting to
     * 9999. Whole-number quantity; fractional quantities are not supported. Format: int32.
     * minimum: 1. maximum: 9999. anyOf[1][].max_quantity.anyOf[2] (Value): null.
     * anyOf[1][].min_quantity (Optional): integer or null. Minimum buyer quantity, defaulting to
     * 1. Whole-number quantity; fractional quantities are not supported.
     * anyOf[1][].min_quantity.anyOf[1] (Value): integer. Minimum buyer quantity, defaulting to 1.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     * maximum: 9999. anyOf[1][].min_quantity.anyOf[2] (Value): null. anyOf[1][].name (Optional):
     * string or null. The captured line name. anyOf[1][].name.anyOf[1] (Value): string. The
     * captured line name. anyOf[1][].name.anyOf[2] (Value): null. anyOf[1][].quantity (Optional):
     * integer or null. The line quantity is the seat count. Nothing multiplies it. Whole-number
     * quantity; fractional quantities are not supported. anyOf[1][].quantity.anyOf[1] (Value):
     * integer. The line quantity is the seat count. Nothing multiplies it. Whole-number quantity;
     * fractional quantities are not supported. Format: int32. minimum: 1. maximum: 9999.
     * anyOf[1][].quantity.anyOf[2] (Value): null. anyOf[1][].subscription_plan_line_item_id
     * (Optional): string or null. The plan line whose terms were captured. Absent when an older
     * snapshot did not record its plan line ID. anyOf[1][].subscription_plan_line_item_id.anyOf[1]
     * (Value): string. The plan line whose terms were captured. Absent when an older snapshot did
     * not record its plan line ID. pattern: ^spli_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "spli_01KEZF7C00H9FGC2KBRF82H87N". anyOf[1][].subscription_plan_line_item_id.anyOf[2]
     * (Value): null. anyOf[1][].unit_price_money (Optional): {@link MoneyValuePreviousAttributes}
     * or null. The captured unit price. anyOf[1][].unit_price_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[1][].unit_price_money.anyOf[2] (Value): null. anyOf[2]
     * (Value): null.
     */
    "line_items"?: ((Array<{
        /**
         * Whether the buyer may adjust this line quantity. anyOf[1] (Value): boolean. Whether the
         * buyer may adjust this line quantity. anyOf[2] (Value): null.
         */
        "allow_quantity_adjustment"?: ((boolean) | (null));
        /**
         * Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional quantities
         * are not supported. anyOf[1] (Value): integer. Maximum buyer quantity, defaulting to
         * 9999. Whole-number quantity; fractional quantities are not supported. Format: int32.
         * minimum: 1. maximum: 9999. anyOf[2] (Value): null.
         */
        "max_quantity"?: ((number) | (null));
        /**
         * Minimum buyer quantity, defaulting to 1. Whole-number quantity; fractional quantities
         * are not supported. anyOf[1] (Value): integer. Minimum buyer quantity, defaulting to 1.
         * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum:
         * 1. maximum: 9999. anyOf[2] (Value): null.
         */
        "min_quantity"?: ((number) | (null));
        /**
         * The captured line name. anyOf[1] (Value): string. The captured line name. anyOf[2]
         * (Value): null.
         */
        "name"?: ((string) | (null));
        /**
         * The line quantity is the seat count. Nothing multiplies it. Whole-number quantity;
         * fractional quantities are not supported. anyOf[1] (Value): integer. The line quantity is
         * the seat count. Nothing multiplies it. Whole-number quantity; fractional quantities are
         * not supported. Format: int32. minimum: 1. maximum: 9999. anyOf[2] (Value): null.
         */
        "quantity"?: ((number) | (null));
        /**
         * The plan line whose terms were captured. Absent when an older snapshot did not record
         * its plan line ID. anyOf[1] (Value): string. The plan line whose terms were captured.
         * Absent when an older snapshot did not record its plan line ID. pattern:
         * ^spli_[0-9A-HJKMNP-TV-Z]{26}$. Example: "spli_01KEZF7C00H9FGC2KBRF82H87N". anyOf[2]
         * (Value): null.
         */
        "subscription_plan_line_item_id"?: ((string) | (null));
        /**
         * The captured unit price. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * anyOf[2] (Value): null.
         */
        "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
    }>)
        | (null));
    /**
     * Plan name shown to the buyer. anyOf[1] (Value): string. Plan name shown to the buyer.
     * anyOf[2] (Value): null.
     */
    "plan_name"?: ((string) | (null));
    /**
     * Ordered recurring merchandise prices from the first paid billing period, after any trial,
     * with frozen signup promotions applied. Each finite phase is followed by the next phase; the
     * final phase has a null billing_period_count. The subscription’s end_after condition can end
     * any phase. Tax and shipping are additional. Always contains at least one phase. anyOf[1]
     * (Value): Array of {@link CheckoutSubscriptionPricePhasePreviousAttributes}. Ordered
     * recurring merchandise prices from the first paid billing period, after any trial, with
     * frozen signup promotions applied. Each finite phase is followed by the next phase; the final
     * phase has a null billing_period_count. The subscription’s end_after condition can end any
     * phase. Tax and shipping are additional. Always contains at least one phase. anyOf[1][]
     * (Value): {@link CheckoutSubscriptionPricePhasePreviousAttributes}. anyOf[2] (Value): null.
     */
    "recurring_price_phases"?: ((Array<CheckoutSubscriptionPricePhasePreviousAttributes>) | (null));
    /**
     * Shipping that renews with each charge, for the delivery method the buyer chose. Omitted when
     * no delivery method applies to the plan's lines. anyOf[1] (Value): {@link
     * CheckoutSubscriptionRecurringShippingPreviousAttributes}. anyOf[2] (Value): null.
     */
    "recurring_shipping"?: ((CheckoutSubscriptionRecurringShippingPreviousAttributes) | (null));
    /**
     * Charge for one billing period before tax and shipping, including prepaid deliveries and
     * modifiers. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "recurring_total_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * One-time fee charged with the first payment, when the plan has one. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "setup_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Flint subscription plan ID the terms come from. anyOf[1] (Value): string. Flint subscription
     * plan ID the terms come from. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value):
     * null.
     */
    "subscription_plan_id"?: ((string) | (null));
    /**
     * Days before the first recurring charge, when the plan has a trial. anyOf[1] (Value):
     * integer. Days before the first recurring charge, when the plan has a trial. Format: int32.
     * anyOf[2] (Value): null.
     */
    "trial_period_days"?: ((number) | (null));
};
/**
 * Subscription choices for a checkout session: billing interval, interval count, line quantities,
 * and gift recipient.
 */
export type CheckoutSubscriptionTermsRequest = ({
    /**
     * Unit of the billing period the buyer chose from
     * `subscription_terms.billing_interval_options`. Send it with `billing_interval_count`; omit
     * both to keep the interval the session already has. Value enum: "daily", "weekly", "monthly",
     * "yearly".
     */
    "billing_interval"?: "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /**
     * Number of `billing_interval` units between charges. Send it with `billing_interval`.
     * minimum: 1. maximum: 365.
     */
    "billing_interval_count"?: number;
    /**
     * Who receives the gift, when subscription_terms.gifts_enabled is true. Replaces the whole
     * recipient; send null to clear it. The buyer stays the purchaser. anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientRequest}. Who receives a gift subscription. Sending it replaces the
     * whole recipient. anyOf[2] (Value): null.
     */
    "gift_recipient"?: ((SubscriptionGiftRecipientRequest) | (null));
    /**
     * Partial quantities for distinct frozen plan lines. Omitted lines keep their quantities.
     * Checkout credentials may set only the adjustable line, within min_quantity and max_quantity
     * (defaults 1 and 9,999). Merchant credentials may set any line to 1 through 9,999. maxItems:
     * 50. [] (Value): {@link SubscriptionPlanChangeLineItemRequest}. Quantity override for a line
     * in the target subscription plan.
     */
    "line_items"?: Array<SubscriptionPlanChangeLineItemRequest>;
});
/**
 * Subscription choices for a checkout session: billing interval, interval count, line quantities,
 * and gift recipient.
 */
export type CheckoutSubscriptionTermsRequestInput = ({
    /**
     * Unit of the billing period the buyer chose from
     * `subscription_terms.billing_interval_options`. Send it with `billing_interval_count`; omit
     * both to keep the interval the session already has. Value enum: "daily", "weekly", "monthly",
     * "yearly".
     */
    "billing_interval"?: "daily" | "weekly" | "monthly" | "yearly";
    /**
     * Number of `billing_interval` units between charges. Send it with `billing_interval`.
     * minimum: 1. maximum: 365.
     */
    "billing_interval_count"?: number;
    /**
     * Who receives the gift, when subscription_terms.gifts_enabled is true. Replaces the whole
     * recipient; send null to clear it. The buyer stays the purchaser. anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientRequestInput}. Who receives a gift subscription. Sending it
     * replaces the whole recipient. anyOf[2] (Value): null.
     */
    "gift_recipient"?: ((SubscriptionGiftRecipientRequestInput) | (null));
    /**
     * Partial quantities for distinct frozen plan lines. Omitted lines keep their quantities.
     * Checkout credentials may set only the adjustable line, within min_quantity and max_quantity
     * (defaults 1 and 9,999). Merchant credentials may set any line to 1 through 9,999. maxItems:
     * 50. [] (Value): {@link SubscriptionPlanChangeLineItemRequestInput}. Quantity override for a
     * line in the target subscription plan.
     */
    "line_items"?: Array<SubscriptionPlanChangeLineItemRequestInput>;
});
/**
 * The calculation the order Flint creates uses while tax is enabled. Replaced as a whole: send
 * every field you want to keep. Omit it to use `tax.default_calculation` from your settings; a
 * `provided` default applies only to orders you create, so it means automatic here.
 */
export type CheckoutTaxCalculation = {
    /**
     * Where external tax comes from. Only `callback` is accepted, because Flint creates the order
     * and nobody can send its components: Flint asks the tax calculation callback selected in
     * `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
     * Value enum: "callback".
     */
    "components_source"?: "callback" | (string & {});
    /**
     * `automatic` calculates tax through your tax connection. `external` takes the tax your tax
     * calculation callback returns, and requires `components_source: callback`. Value enum:
     * "automatic", "external".
     */
    "mode": "automatic" | "external" | (string & {});
};
export type CheckoutTaxCalculationPreviousAttributes = {
    /**
     * Where external tax comes from. Only `callback` is accepted, because Flint creates the order
     * and nobody can send its components: Flint asks the tax calculation callback selected in
     * `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
     * Value enum: "callback". anyOf[1] (Value): string. Where external tax comes from. Only
     * `callback` is accepted, because Flint creates the order and nobody can send its components:
     * Flint asks the tax calculation callback selected in `tax.calculation_callback_id`. Required
     * with mode `external`; not allowed with `automatic`. Value enum: "callback". anyOf[2]
     * (Value): null.
     */
    "components_source"?: (("callback" | (string & {})) | (null));
    /**
     * `automatic` calculates tax through your tax connection. `external` takes the tax your tax
     * calculation callback returns, and requires `components_source: callback`. Value enum:
     * "automatic", "external". anyOf[1] (Value): string. `automatic` calculates tax through your
     * tax connection. `external` takes the tax your tax calculation callback returns, and requires
     * `components_source: callback`. Value enum: "automatic", "external". anyOf[2] (Value): null.
     */
    "mode"?: (("automatic" | "external" | (string & {})) | (null));
};
/**
 * The calculation the order Flint creates uses while tax is enabled. Replaced as a whole: send
 * every field you want to keep. Omit it to use `tax.default_calculation` from your settings; a
 * `provided` default applies only to orders you create, so it means automatic here.
 */
export type CheckoutTaxCalculationRequestInput = {
    /**
     * Where external tax comes from. Only `callback` is accepted, because Flint creates the order
     * and nobody can send its components: Flint asks the tax calculation callback selected in
     * `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
     * Value enum: "callback".
     */
    "components_source"?: "callback";
    /**
     * `automatic` calculates tax through your tax connection. `external` takes the tax your tax
     * calculation callback returns, and requires `components_source: callback`. Value enum:
     * "automatic", "external".
     */
    "mode": "automatic" | "external";
};
/** Whether tax is collected for a checkout session or payment link. */
export type CheckoutTaxConfig = {
    /**
     * How the order Flint creates calculates tax while tax is enabled. Omitted when it follows
     * `tax.default_calculation` from your settings, where a `provided` default means automatic. On
     * a payment link update, send null to follow your settings again. The calculation the order
     * Flint creates uses while tax is enabled. Replaced as a whole: send every field you want to
     * keep. Omit it to use `tax.default_calculation` from your settings; a `provided` default
     * applies only to orders you create, so it means automatic here.
     */
    "calculation"?: CheckoutTaxCalculation;
    /**
     * Whether Flint calculates tax on the order it creates for this checkout. Omit to use
     * tax.default_enabled from your settings.
     */
    "enabled"?: boolean;
};
/** Whether tax is collected for a checkout session or payment link. */
export type CheckoutTaxConfigRequestInput = {
    /**
     * How the order Flint creates calculates tax while tax is enabled. Omitted when it follows
     * `tax.default_calculation` from your settings, where a `provided` default means automatic. On
     * a payment link update, send null to follow your settings again. The calculation the order
     * Flint creates uses while tax is enabled. Replaced as a whole: send every field you want to
     * keep. Omit it to use `tax.default_calculation` from your settings; a `provided` default
     * applies only to orders you create, so it means automatic here.
     */
    "calculation"?: CheckoutTaxCalculationRequestInput;
    /**
     * Whether Flint calculates tax on the order it creates for this checkout. Omit to use
     * tax.default_enabled from your settings.
     */
    "enabled"?: boolean;
};
/**
 * Presentation settings for a hosted buyer page, drawn from the merchant's branding and any
 * overrides for that page.
 */
export type CheckoutTheme = {
    /** Accent color, from the session or link theme, or from branding settings. maxLength: 50. */
    "accent_color"?: string;
    /**
     * Page background color from branding settings, as a six-digit hex value such as `#ffffff`.
     * pattern: ^#[0-9a-fA-F]{6}$.
     */
    "background_color"?: string;
    /**
     * Corner radius in pixels from branding settings, from 0 to 32. 0 is a square corner. Format:
     * int32. minimum: 0. maximum: 32.
     */
    "corner_radius"?: number;
    /**
     * Font family from branding settings. New values may be added. Value enum: "instrument_sans",
     * "system_sans", "system_serif", "monospace".
     */
    "font_family"?: "instrument_sans" | "system_sans" | "system_serif" | "monospace" | (string & {});
    /**
     * Header style from branding settings. Returned on checkout sessions and public payment links
     * and shops. Omitted for icon_and_name. A checkout session keeps the style it took at
     * creation. Public payment links and shops use the current setting. Value enum:
     * "icon_and_name", "logo".
     */
    "header_style"?: "icon_and_name" | "logo" | (string & {});
    /** Primary color, from the session or link theme, or from branding settings. maxLength: 50. */
    "primary_color"?: string;
    /** Text color from branding settings, as a six-digit hex value. pattern: ^#[0-9a-fA-F]{6}$. */
    "text_color"?: string;
    /** Title shown in place of the merchant's business name. maxLength: 255. */
    "title"?: string;
};
export type CheckoutThemePreviousAttributes = {
    /**
     * Accent color, from the session or link theme, or from branding settings. anyOf[1] (Value):
     * string. Accent color, from the session or link theme, or from branding settings. maxLength:
     * 50. anyOf[2] (Value): null.
     */
    "accent_color"?: ((string) | (null));
    /**
     * Page background color from branding settings, as a six-digit hex value such as `#ffffff`.
     * anyOf[1] (Value): string. Page background color from branding settings, as a six-digit hex
     * value such as `#ffffff`. pattern: ^#[0-9a-fA-F]{6}$. anyOf[2] (Value): null.
     */
    "background_color"?: ((string) | (null));
    /**
     * Corner radius in pixels from branding settings, from 0 to 32. 0 is a square corner. anyOf[1]
     * (Value): integer. Corner radius in pixels from branding settings, from 0 to 32. 0 is a
     * square corner. Format: int32. minimum: 0. maximum: 32. anyOf[2] (Value): null.
     */
    "corner_radius"?: ((number) | (null));
    /**
     * Font family from branding settings. New values may be added. Value enum: "instrument_sans",
     * "system_sans", "system_serif", "monospace". anyOf[1] (Value): string. Font family from
     * branding settings. New values may be added. Value enum: "instrument_sans", "system_sans",
     * "system_serif", "monospace". anyOf[2] (Value): null.
     */
    "font_family"?: (("instrument_sans" | "system_sans" | "system_serif" | "monospace" | (string & {})) | (null));
    /**
     * Header style from branding settings. Returned on checkout sessions and public payment links
     * and shops. Omitted for icon_and_name. A checkout session keeps the style it took at
     * creation. Public payment links and shops use the current setting. Value enum:
     * "icon_and_name", "logo". anyOf[1] (Value): string. Header style from branding settings.
     * Returned on checkout sessions and public payment links and shops. Omitted for icon_and_name.
     * A checkout session keeps the style it took at creation. Public payment links and shops use
     * the current setting. Value enum: "icon_and_name", "logo". anyOf[2] (Value): null.
     */
    "header_style"?: (("icon_and_name" | "logo" | (string & {})) | (null));
    /**
     * Primary color, from the session or link theme, or from branding settings. anyOf[1] (Value):
     * string. Primary color, from the session or link theme, or from branding settings. maxLength:
     * 50. anyOf[2] (Value): null.
     */
    "primary_color"?: ((string) | (null));
    /**
     * Text color from branding settings, as a six-digit hex value. anyOf[1] (Value): string. Text
     * color from branding settings, as a six-digit hex value. pattern: ^#[0-9a-fA-F]{6}$. anyOf[2]
     * (Value): null.
     */
    "text_color"?: ((string) | (null));
    /**
     * Title shown in place of the merchant's business name. anyOf[1] (Value): string. Title shown
     * in place of the merchant's business name. maxLength: 255. anyOf[2] (Value): null.
     */
    "title"?: ((string) | (null));
};
/**
 * Tip settings for a checkout: whether tips are enabled, the percent or fixed amount options, the
 * default tip, and custom tips.
 */
export type CheckoutTipConfig = {
    /** Whether buyers can enter a custom tip amount. */
    "custom_tip_enabled"?: boolean;
    /**
     * The preselected fixed tip, with a positive amount in the same currency as
     * smart_tip_money_options. Its amount and currency must match one of the effective
     * smart_tip_money_options: the ones sent here, or else the ones inherited from tipping
     * settings. An inherited preselection that isn't one of the effective options is dropped.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "default_smart_tip_money"?: MoneyValue;
    /**
     * The preselected tip percent, from 1 through 100 with at most four decimal places. Must match
     * one of the effective tip_percent_options: the ones sent here, or else the ones inherited
     * from tipping settings. An inherited preselection that isn't one of the effective options is
     * dropped, and checkout preselects no tip. minimum: 1. maximum: 100. multipleOf: 0.0001.
     */
    "default_tip_percent"?: number;
    /**
     * Whether checkout offers a tip. Omit it to follow the merchant's tipping settings.
     * Subscription signups don't inherit that setting or its preselected tip: they offer a tip
     * only when this is true, and the tip is collected once, with the signup payment. A signup
     * with nothing due today, such as a free trial, offers none. Renewals don't include it.
     */
    "enabled"?: boolean;
    /**
     * Three fixed tips to offer, each with a positive amount. On a checkout session they must use
     * the session's currency. On a payment link they must share one currency, and a checkout
     * opened from the link offers only those in its currency. [] (Value): {@link MoneyValue}.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "smart_tip_money_options"?: Array<MoneyValue>;
    /** Whether checkout offers fixed tip amounts instead of tip percentages. */
    "smart_tips_enabled"?: boolean;
    /**
     * Three tip percents to offer, each from 1 through 100 with at most four decimal places. []
     * (Value): number. minimum: 1. maximum: 100. multipleOf: 0.0001.
     */
    "tip_percent_options"?: Array<number>;
};
export type CheckoutTipConfigPreviousAttributes = {
    /**
     * Whether buyers can enter a custom tip amount. anyOf[1] (Value): boolean. Whether buyers can
     * enter a custom tip amount. anyOf[2] (Value): null.
     */
    "custom_tip_enabled"?: ((boolean) | (null));
    /**
     * The preselected fixed tip, with a positive amount in the same currency as
     * smart_tip_money_options. Its amount and currency must match one of the effective
     * smart_tip_money_options: the ones sent here, or else the ones inherited from tipping
     * settings. An inherited preselection that isn't one of the effective options is dropped.
     * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "default_smart_tip_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The preselected tip percent, from 1 through 100 with at most four decimal places. Must match
     * one of the effective tip_percent_options: the ones sent here, or else the ones inherited
     * from tipping settings. An inherited preselection that isn't one of the effective options is
     * dropped, and checkout preselects no tip. anyOf[1] (Value): number. The preselected tip
     * percent, from 1 through 100 with at most four decimal places. Must match one of the
     * effective tip_percent_options: the ones sent here, or else the ones inherited from tipping
     * settings. An inherited preselection that isn't one of the effective options is dropped, and
     * checkout preselects no tip. minimum: 1. maximum: 100. multipleOf: 0.0001. anyOf[2] (Value):
     * null.
     */
    "default_tip_percent"?: ((number) | (null));
    /**
     * Whether checkout offers a tip. Omit it to follow the merchant's tipping settings.
     * Subscription signups don't inherit that setting or its preselected tip: they offer a tip
     * only when this is true, and the tip is collected once, with the signup payment. A signup
     * with nothing due today, such as a free trial, offers none. Renewals don't include it.
     * anyOf[1] (Value): boolean. Whether checkout offers a tip. Omit it to follow the merchant's
     * tipping settings. Subscription signups don't inherit that setting or its preselected tip:
     * they offer a tip only when this is true, and the tip is collected once, with the signup
     * payment. A signup with nothing due today, such as a free trial, offers none. Renewals don't
     * include it. anyOf[2] (Value): null.
     */
    "enabled"?: ((boolean) | (null));
    /**
     * Three fixed tips to offer, each with a positive amount. On a checkout session they must use
     * the session's currency. On a payment link they must share one currency, and a checkout
     * opened from the link offers only those in its currency. anyOf[1] (Value): Array of {@link
     * MoneyValuePreviousAttributes}. Three fixed tips to offer, each with a positive amount. On a
     * checkout session they must use the session's currency. On a payment link they must share one
     * currency, and a checkout opened from the link offers only those in its currency. anyOf[1][]
     * (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "smart_tip_money_options"?: ((Array<MoneyValuePreviousAttributes>) | (null));
    /**
     * Whether checkout offers fixed tip amounts instead of tip percentages. anyOf[1] (Value):
     * boolean. Whether checkout offers fixed tip amounts instead of tip percentages. anyOf[2]
     * (Value): null.
     */
    "smart_tips_enabled"?: ((boolean) | (null));
    /**
     * Three tip percents to offer, each from 1 through 100 with at most four decimal places.
     * anyOf[1] (Value): Array of number. Three tip percents to offer, each from 1 through 100 with
     * at most four decimal places. anyOf[1][] (Value): number. minimum: 1. maximum: 100.
     * multipleOf: 0.0001. anyOf[2] (Value): null.
     */
    "tip_percent_options"?: ((Array<number>) | (null));
};
/**
 * Tip settings for a checkout: whether tips are enabled, the percent or fixed amount options, the
 * default tip, and custom tips.
 */
export type CheckoutTipConfigRequestInput = {
    /** Whether buyers can enter a custom tip amount. */
    "custom_tip_enabled"?: boolean;
    /**
     * The preselected fixed tip, with a positive amount in the same currency as
     * smart_tip_money_options. Its amount and currency must match one of the effective
     * smart_tip_money_options: the ones sent here, or else the ones inherited from tipping
     * settings. An inherited preselection that isn't one of the effective options is dropped.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "default_smart_tip_money"?: MoneyValueInput;
    /**
     * The preselected tip percent, from 1 through 100 with at most four decimal places. Must match
     * one of the effective tip_percent_options: the ones sent here, or else the ones inherited
     * from tipping settings. An inherited preselection that isn't one of the effective options is
     * dropped, and checkout preselects no tip. minimum: 1. maximum: 100. multipleOf: 0.0001.
     */
    "default_tip_percent"?: number;
    /**
     * Whether checkout offers a tip. Omit it to follow the merchant's tipping settings.
     * Subscription signups don't inherit that setting or its preselected tip: they offer a tip
     * only when this is true, and the tip is collected once, with the signup payment. A signup
     * with nothing due today, such as a free trial, offers none. Renewals don't include it.
     */
    "enabled"?: boolean;
    /**
     * Three fixed tips to offer, each with a positive amount. On a checkout session they must use
     * the session's currency. On a payment link they must share one currency, and a checkout
     * opened from the link offers only those in its currency. [] (Value): {@link MoneyValueInput}.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "smart_tip_money_options"?: Array<MoneyValueInput>;
    /** Whether checkout offers fixed tip amounts instead of tip percentages. */
    "smart_tips_enabled"?: boolean;
    /**
     * Three tip percents to offer, each from 1 through 100 with at most four decimal places. []
     * (Value): number. minimum: 1. maximum: 100. multipleOf: 0.0001.
     */
    "tip_percent_options"?: Array<number>;
};
/** Client configuration. See RUNTIME.md#clientoptions. */
export type ClientOptions = Omit<RuntimeClientOptions, 'baseUrl' | 'token' | 'authMode' | 'credentials'>
    & {
    baseUrl?: string | undefined;
    "apiKey"?: string | CredentialProvider;
    "checkoutToken"?: string | CredentialProvider;
    "customerToken"?: string | CredentialProvider;
    "invoiceToken"?: string | CredentialProvider;
    "onboardingToken"?: string | CredentialProvider;
    "token"?: string | CredentialProvider;
    authMode?: AuthMode;
    credentials?: Partial<Credentials>;
};
/** The request body for: Close checkout session. */
export type CloseCheckoutSessionRequest = {
    /**
     * Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with
     * the current version. Retrieve the resource and rebuild the request before retrying. Format:
     * uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Your note explaining why you are closing the checkout session. It is not shown to the buyer.
     * minLength: 1.
     */
    "reason_message"?: string;
};
/** The request body for: Close checkout session. */
export type CloseCheckoutSessionRequestInput = CloseCheckoutSessionRequest;
/** An optional version fence for permanently closing the gift card. */
export type CloseGiftCardRequest = {
    /**
     * The gift card version last read. The command changes this card only when its current version
     * matches. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
};
/** An optional version fence for permanently closing the gift card. */
export type CloseGiftCardRequestInput = CloseGiftCardRequest;
/** The request body for: Close order. */
export type CloseOrderRequest = {
    /**
     * Send keep to close while keeping collected money. Required when collected money remains
     * refundable to its original tenders, after pending refunds. Closing does not refund money,
     * and the order remains refundable. Accepted when nothing was collected. Value enum: "keep".
     */
    "collected_money_behavior"?: "keep" | (string & {});
    /**
     * Optional order version from the last order read. The mutation fails if the order changed.
     * Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Your note explaining why you are closing the order. It is not shown to the buyer. minLength:
     * 1. maxLength: 500.
     */
    "reason_message"?: string;
};
/** The request body for: Close order. */
export type CloseOrderRequestInput = {
    /**
     * Send keep to close while keeping collected money. Required when collected money remains
     * refundable to its original tenders, after pending refunds. Closing does not refund money,
     * and the order remains refundable. Accepted when nothing was collected. Value enum: "keep".
     */
    "collected_money_behavior"?: "keep";
    /**
     * Optional order version from the last order read. The mutation fails if the order changed.
     * Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Your note explaining why you are closing the order. It is not shown to the buyer. minLength:
     * 1. maxLength: 500.
     */
    "reason_message"?: string;
};
/** The request body for: Collect invoice. */
export type CollectInvoiceRequest = {
    /**
     * The schedule entry to collect, identified by currently_due_schedule_entry_id. On an open
     * order, send this field explicitly to collect a later entry while an earlier payment is under
     * verification. Otherwise, omitting it collects the entry that is currently due. Omit it for
     * invoices without a schedule. minLength: 1. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
     */
    "invoice_schedule_entry_id"?: string;
    /**
     * Optional. The customer's saved payment method to charge. Omit it to charge the invoice's
     * `collection.payment_method_id`. The method must be active, belong to the invoice's customer,
     * allow charges without the buyer present, and be a payment option the invoice allows. If the
     * invoice has no method either, the request is refused. Only invoices collected automatically
     * can be collected this way. minLength: 1. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "payment_method_id"?: string;
};
/** The request body for: Collect invoice. */
export type CollectInvoiceRequestInput = CollectInvoiceRequest;
/** A response containing `CollectInvoiceResult` data. */
export type CollectInvoiceResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The invoice is the
     * primary resource and expected_version target; invoice_payment_attempt records the collection
     * outcome.
     */
    "data": CollectInvoiceResult;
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
 * The invoice is the primary resource and expected_version target; invoice_payment_attempt records
 * the collection outcome.
 */
export type CollectInvoiceResult = {
    /**
     * The invoice as it stands after this collection request. Send its `version` as
     * `expected_version` on later invoice writes. A bill issued to a customer.
     */
    "invoice": Invoice;
    /**
     * The invoice payment attempt this collect request started or reused. A repeat of the same
     * request returns the existing attempt. Read its `status` to follow the charge. An attempt to
     * collect payment for an invoice.
     */
    "invoice_payment_attempt": InvoicePaymentAttempt;
};
/**
 * Commits held quantity, usually once the buyer pays. Commit before expires_at: after the
 * deadline, commit returns 409 ACTION_NOT_ALLOWED with reason terminal_status.
 */
export type CommitInventoryReservationRequest = {
    /**
     * Optional resource version the caller last read. Enforced when sent. Format: uint64. minimum:
     * 1.
     */
    "expected_version"?: number;
    /**
     * Reservation lines this action changes, each with a cumulative target. 1 to 100 lines.
     * minItems: 1. maxItems: 100. [] (Value): object. [].inventory_reservation_line_id (Required):
     * string. Reservation line this action changes. minLength: 1. Example:
     * "invrln_01KEZF7C002JCDA729XDSNWGY5". [].target_committed_quantity (Required): integer.
     * Cumulative whole-number quantity that should have reached this target. Format: int64.
     * minimum: 0.
     */
    "lines": Array<{
        /**
         * Reservation line this action changes. minLength: 1. Example:
         * "invrln_01KEZF7C002JCDA729XDSNWGY5".
         */
        "inventory_reservation_line_id": string;
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_committed_quantity": number;
    }>;
};
/**
 * Commits held quantity, usually once the buyer pays. Commit before expires_at: after the
 * deadline, commit returns 409 ACTION_NOT_ALLOWED with reason terminal_status.
 */
export type CommitInventoryReservationRequestInput = CommitInventoryReservationRequest;
/** Completes the fulfillment and records its completion time. */
export type CompleteFulfillmentRequestInput = AcceptFulfillmentRequestInput;
/** The request body for: Complete return. */
export type CompleteReturnRequest = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why you are completing the Return by hand. Value enum: "manual_completion",
     * "exception_waived", "other".
     */
    "reason"?: "manual_completion" | "exception_waived" | "other" | (string & {});
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
/** The request body for: Complete return. */
export type CompleteReturnRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why you are completing the Return by hand. Value enum: "manual_completion",
     * "exception_waived", "other".
     */
    "reason"?: "manual_completion" | "exception_waived" | "other";
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
export type CompleteReturnResponse = GetReturnResponse;
/** The request body for: Revoke an API key. */
export type ConfigurationVersionRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
};
/** The code the buyer typed. */
export type ConfirmCheckoutSessionCustomerVerificationRequest = {
    /**
     * The six-digit code from the email or the text. minLength: 6. maxLength: 6. pattern:
     * ^[0-9]{6}$.
     */
    "code": string;
    /**
     * Remember this buyer after a right code. Defaults to false. Accepted without issuing a token
     * until the required notice email is configured.
     */
    "remember_buyer"?: boolean;
    /**
     * Token this device already holds, if any. A right code for the same email resets its
     * unconfirmed steps; a different email ends it. With remember_buyer, Flint returns a
     * replacement token. minLength: 47. maxLength: 47. pattern: ^rbt_[A-Za-z0-9_-]{43}$.
     */
    "remembered_buyer_token"?: string;
};
/** The code the buyer typed. */
export type ConfirmCheckoutSessionCustomerVerificationRequestInput = ConfirmCheckoutSessionCustomerVerificationRequest;
/** The request body for: Confirm a customer email verification. */
export type ConfirmCustomerVerificationRequestInput = {
    /** The six-digit code Flint sent to the customer's email. minLength: 1. pattern: ^[0-9]{6}$. */
    "code": string;
};
/** The request body for: Confirm an email change. */
export type ConfirmEmailChangeRequest = {
    /**
     * The six-digit code emailed to the current address. Required when
     * `current_email_confirmation_required` is `true`. minLength: 1. pattern: ^[0-9]{6}$.
     */
    "current_email_code"?: string;
    /**
     * Also move cards saved with Flint from the previous email to the new email. Defaults to
     * false. Accepted only from customer sessions that can access GET /v1/me/flint-wallet/cards: a
     * live email-code sign-in at a Flint-hosted account. Other sessions may not send this field,
     * even as false. Default: false.
     */
    "move_flint_wallet"?: boolean;
    /** The six-digit code emailed to the new address. minLength: 1. pattern: ^[0-9]{6}$. */
    "new_email_code": string;
};
/** The request body for: Confirm an email change. */
export type ConfirmEmailChangeRequestInput = ConfirmEmailChangeRequest;
/** The request body for: Confirm payment intent. */
export type ConfirmPaymentIntentRequest = ({
    /**
     * How to complete the authentication step. Flint's API returns a Stripe client secret only for
     * client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's
     * authentication page receives what it needs to run the challenge, including the client secret
     * for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint
     * doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with
     * cancellation_reason payment_returned. The Stripe secret can also confirm the payment with
     * another card, so use it only with handleNextAction. Reader credentials do not support url;
     * omit client_action_type or send stripe for reader payments. Defaults to url for a new
     * confirmation; omission on a continuation keeps the existing type. Default: "url". Value
     * enum: "url", "stripe".
     */
    "client_action_type"?: "url" | "stripe" | (string & {});
    /**
     * Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with
     * the current version. Retrieve the resource and rebuild the request before retrying. Format:
     * uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Where Flint sends the buyer after a redirect or authentication step, adding only
     * payment_intent_id for a payment, or payment_method_id for a setup. The completion message
     * uses type flint.payment_action.completed and exactly that one subject key. Without it, the
     * step ends on a Flint page that tells the parent or opener the step completed. Accepts an
     * absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript,
     * data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query
     * strings are deliberately excluded so credentials and provider state cannot cross Flint's
     * payment relay. Put merchant identifiers in the URL path, such as
     * https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a
     * checkout credential on order pay, omit payment_return_url; checkout sessions use their own
     * configured return URL. minLength: 1. maxLength: 2048.
     */
    "payment_return_url"?: string;
    /**
     * Credential to confirm this payment. Omit it to continue with the attached source: confirm
     * requires_confirmation, or refresh requires_action without starting another payment. Required
     * when no source is attached. The credential you provide to pay an order: a payment source
     * token, a saved payment method ID, or a Stripe confirmation token.
     */
    "payment_source"?: PaymentSourceCredential;
    /**
     * Saves the card this confirmation collects for the standalone payment intent's customer or
     * the owning order's customer, with usage off_session, so you can charge it later without the
     * buyer: subscriptions, automatic invoices, or the customer's default. Send true only when the
     * buyer agreed to that on your page. Requires customer_id on the standalone payment intent or
     * owning order (otherwise configuration_required names that resource), a card, Apple Pay, or
     * Google Pay credential in payment_source.stripe.confirmation_token (created with
     * setup_future_usage off_session) or payment_source.stripe.payment_method, and
     * payments.payment_methods.write. Flint saves the card once the payment is approved, sends
     * payment_method.activated, and sets payment_source.card.payment_method_id. If the bank asks
     * the buyer to authenticate, current_payment_action carries it; that one authentication also
     * covers the saved card. A continuation keeps the original save choice. Checkout credentials
     * cannot send this field, even as false. To save a card with order pay, send
     * save_payment_method on POST /v1/orders/{order_id}/pay, which supports merchant off_session
     * saves and checkout on_session saves; the credential determines which rules apply. Default:
     * false.
     */
    "save_payment_method"?: boolean;
    /** The wording the buyer agreed to when saving this card. Send only when save_payment_method is true, using an API key or partner token with payments.payment_methods.write, or a Dashboard session. Flint trims surrounding whitespace and stores the remaining text exactly. The trimmed wording must contain 1 to 1,000 characters and cannot contain a null character. Checkout supplies its own wording and cannot send this field. minLength: 1. pattern: ^[\t-\r    -
    
       ]*[^\x00\t-\r    -
    
       ]([^\x00]{0,998}[^\x00\t-\r    -
    
       ])?[\t-\r    -
    
       ]*$. */
    "save_payment_method_consent_text"?: string;
});
/** The request body for: Confirm payment intent. */
export type ConfirmPaymentIntentRequestInput = ({
    /**
     * The buyer's IP address, for risk screening, when your server pays on the buyer's behalf.
     * Write-only. minLength: 1. maxLength: 64.
     */
    "buyer_ip_address"?: string;
    /**
     * How to complete the authentication step. Flint's API returns a Stripe client secret only for
     * client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's
     * authentication page receives what it needs to run the challenge, including the client secret
     * for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint
     * doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with
     * cancellation_reason payment_returned. The Stripe secret can also confirm the payment with
     * another card, so use it only with handleNextAction. Reader credentials do not support url;
     * omit client_action_type or send stripe for reader payments. Defaults to url for a new
     * confirmation; omission on a continuation keeps the existing type. Default: "url". Value
     * enum: "url", "stripe".
     */
    "client_action_type"?: "url" | "stripe";
    /**
     * Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with
     * the current version. Retrieve the resource and rebuild the request before retrying. Format:
     * uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Where Flint sends the buyer after a redirect or authentication step, adding only
     * payment_intent_id for a payment, or payment_method_id for a setup. The completion message
     * uses type flint.payment_action.completed and exactly that one subject key. Without it, the
     * step ends on a Flint page that tells the parent or opener the step completed. Accepts an
     * absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript,
     * data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query
     * strings are deliberately excluded so credentials and provider state cannot cross Flint's
     * payment relay. Put merchant identifiers in the URL path, such as
     * https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a
     * checkout credential on order pay, omit payment_return_url; checkout sessions use their own
     * configured return URL. minLength: 1. maxLength: 2048.
     */
    "payment_return_url"?: string;
    /**
     * Credential to confirm this payment. Omit it to continue with the attached source: confirm
     * requires_confirmation, or refresh requires_action without starting another payment. Required
     * when no source is attached. The credential you provide to pay an order: a payment source
     * token, a saved payment method ID, or a Stripe confirmation token.
     */
    "payment_source"?: PaymentSourceCredentialInput;
    /**
     * Saves the card this confirmation collects for the standalone payment intent's customer or
     * the owning order's customer, with usage off_session, so you can charge it later without the
     * buyer: subscriptions, automatic invoices, or the customer's default. Send true only when the
     * buyer agreed to that on your page. Requires customer_id on the standalone payment intent or
     * owning order (otherwise configuration_required names that resource), a card, Apple Pay, or
     * Google Pay credential in payment_source.stripe.confirmation_token (created with
     * setup_future_usage off_session) or payment_source.stripe.payment_method, and
     * payments.payment_methods.write. Flint saves the card once the payment is approved, sends
     * payment_method.activated, and sets payment_source.card.payment_method_id. If the bank asks
     * the buyer to authenticate, current_payment_action carries it; that one authentication also
     * covers the saved card. A continuation keeps the original save choice. Checkout credentials
     * cannot send this field, even as false. To save a card with order pay, send
     * save_payment_method on POST /v1/orders/{order_id}/pay, which supports merchant off_session
     * saves and checkout on_session saves; the credential determines which rules apply. Default:
     * false.
     */
    "save_payment_method"?: boolean;
    /** The wording the buyer agreed to when saving this card. Send only when save_payment_method is true, using an API key or partner token with payments.payment_methods.write, or a Dashboard session. Flint trims surrounding whitespace and stores the remaining text exactly. The trimmed wording must contain 1 to 1,000 characters and cannot contain a null character. Checkout supplies its own wording and cannot send this field. minLength: 1. pattern: ^[\t-\r    -
    
       ]*[^\x00\t-\r    -
    
       ]([^\x00]{0,998}[^\x00\t-\r    -
    
       ])?[\t-\r    -
    
       ]*$. */
    "save_payment_method_consent_text"?: string;
});
/** A response containing `PaymentIntentWithAction` data. */
export type ConfirmPaymentIntentResponse = {
    /**
     * Resource, collection, or operation result returned by this request. One payment from a
     * buyer, standalone or as a leg of an order. amount_money is the amount requested. Once the
     * payment is authorized, authorized_money equals amount_money (on a payment intent canceled
     * with cancellation_reason payment_returned, the authorization Flint released) and splits into
     * captured_money (collected), capturable_money (still on hold), and released_money (returned
     * without being charged), so authorized_money equals the sum of those three whenever the
     * capture is at most the authorization. An overcapture (see request_overcapture) has
     * capturable_money and released_money zero and captured_money above authorized_money.
     * Reconcile revenue from captured_money.
     */
    "data": PaymentIntentWithAction;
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
/** The request body for: Confirm return resolution. */
export type ConfirmReturnResolutionRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
};
export type ConfirmReturnResolutionResponse = GetReturnResolutionResponse;
