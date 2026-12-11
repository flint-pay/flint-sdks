import type { CheckoutBillingContactPreviousAttributes, CheckoutBuyerContactPreviousAttributes } from './types-6.js';
import type { CustomFieldAnswerPreviousAttributes } from './types-17.js';
import type { DeferredPromotionPreviousAttributes } from './types-19.js';
import type {
    ExpandedCustomerSummaryPreviousAttributes,
    ExpandedPaymentIntentSummaryPreviousAttributes,
    ExpandedSubscriptionPlanSummaryPreviousAttributes,
    ExpandedSubscriptionSummaryPreviousAttributes
} from './types-28.js';
import type { FulfillmentPreviousAttributes } from './types-29.js';
import type { InventoryRoutingSourcePreviousAttributes } from './types-36.js';
import type { MerchantWebhookEnvelope, MetadataMap, MoneyValue, MoneyValueInput, MoneyValuePreviousAttributes } from './types-48.js';
import type { OrderAuthorizationAmountsPreviousAttributes, Order } from './types-49.js';
import type {
    OrderChargePreviousAttributes,
    OrderDeliveryDestinationPreviousAttributes,
    OrderDeliverySummaryPreviousAttributes
} from './types-50.js';
import type {
    OrderGiftCardEstimatePreviousAttributes,
    OrderGiftCardSelectionPreviousAttributes,
    OrderGiftCardSettlementPreviousAttributes,
    OrderHandoverPreviousAttributes
} from './types-51.js';
import type { OrderTaxPreviousAttributes, OrderTaxLocationPostalAddressRequestInput } from './types-53.js';
import type { PartnerWebhookEnvelope, PaymentAttemptGiftCardRedemption, PaymentAttemptPaymentIntent } from './types-55.js';
import type { PricingAmountsPreviousAttributes } from './types-62.js';
import type { TicketedEventPreviousAttributes, TipPreviousAttributes } from './types-81.js';
import type { WebhookOrder } from './types-85.js';
import type { WebhookSnapshotOrderDiscountPreviousAttributes, WebhookSnapshotOrderLineItemPreviousAttributes } from './types-86.js';
import type { PaymentErrorSummary } from './types-56.js';
import type { PendingPaymentAction } from './types-60.js';
import type { ResponseMeta } from './types-68.js';
import type { PaymentSourceCredential, PaymentSourceCredentialInput } from './types-59.js';
import type { RefundCharge, RefundChargeInput } from './types-65.js';
import type { SettlementAmounts, SettlementAmountsPreviousAttributes } from './types-73.js';
import type { DeliveryChargeTaxCalculationRequest } from './types-20.js';
import type { TaxBreakdown } from './types-79.js';
import type { TaxReverseCharge, TaxJurisdiction } from './types-80.js';
import type {
    CustomerTaxExemptionCoverage,
    CustomerTaxExemptionCoverageRequestInput,
    CustomerTaxExemptionCoveragePreviousAttributes
} from './types-18.js';
import type { Address } from './types-0.js';
export type OrderPartiallyPaidEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookOrder;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "active_payment_review_id"?: ((string) | (null));
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            "buyer_note"?: ((string) | (null));
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            "checkout_session_ids"?: ((Array<string>) | (null));
            "client_reference"?: ((string) | (null));
            "closed_at"?: ((string) | (null));
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            "closed_reason_message"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            "external_reference_id"?: ((string) | (null));
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            "gift_card_tender_enabled"?: ((boolean) | (null));
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "governing_delivery_selection_id"?: ((string) | (null));
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            "has_unshipped_quantity"?: ((boolean) | (null));
            "internal_note"?: ((string) | (null));
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            "inventory_exception_resolution_message"?: ((string) | (null));
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "is_on_payment_terms"?: ((boolean) | (null));
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order_id"?: ((string) | (null));
            "order_number"?: ((string) | (null));
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            "paid_at"?: ((string) | (null));
            "payment_intent_ids"?: ((Array<string>) | (null));
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            "pending_order_edit_id"?: ((string) | (null));
            "placed_on_account_at"?: ((string) | (null));
            "prepayment_order_id"?: ((string) | (null));
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            "refund_ids"?: ((Array<string>) | (null));
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            "return_resolution_id"?: ((string) | (null));
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            "shop_id"?: ((string) | (null));
            "status"?: (("open" | "closed" | (string & {})) | (null));
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            "subscription_cycle"?: ((number) | (null));
            "subscription_delivery_changed_at"?: ((string) | (null));
            "subscription_delivery_number"?: ((number) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "order.partially_paid";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookOrder;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "active_payment_review_id"?: ((string) | (null));
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            "buyer_note"?: ((string) | (null));
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            "checkout_session_ids"?: ((Array<string>) | (null));
            "client_reference"?: ((string) | (null));
            "closed_at"?: ((string) | (null));
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            "closed_reason_message"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            "external_reference_id"?: ((string) | (null));
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            "gift_card_tender_enabled"?: ((boolean) | (null));
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "governing_delivery_selection_id"?: ((string) | (null));
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            "has_unshipped_quantity"?: ((boolean) | (null));
            "internal_note"?: ((string) | (null));
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            "inventory_exception_resolution_message"?: ((string) | (null));
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "is_on_payment_terms"?: ((boolean) | (null));
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order_id"?: ((string) | (null));
            "order_number"?: ((string) | (null));
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            "paid_at"?: ((string) | (null));
            "payment_intent_ids"?: ((Array<string>) | (null));
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            "pending_order_edit_id"?: ((string) | (null));
            "placed_on_account_at"?: ((string) | (null));
            "prepayment_order_id"?: ((string) | (null));
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            "refund_ids"?: ((Array<string>) | (null));
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            "return_resolution_id"?: ((string) | (null));
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            "shop_id"?: ((string) | (null));
            "status"?: (("open" | "closed" | (string & {})) | (null));
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            "subscription_cycle"?: ((number) | (null));
            "subscription_delivery_changed_at"?: ((string) | (null));
            "subscription_delivery_number"?: ((number) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "order.partially_paid";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "order.partially_paid";
});
/**
 * The `order.partially_paid` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type OrderPartiallyPaidInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookOrder}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`,
     * `setup_collection`, `invoice`, `loyalty`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.active_payment_review_id (Optional): string or
     * null. The earliest open or resolving payment review on this order's counted payments. `null`
     * when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. previous_attributes.active_payment_review_id.anyOf[1] (Value):
     * string. The earliest open or resolving payment review on this order's counted payments.
     * `null` when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     * previous_attributes.active_payment_review_id.anyOf[2] (Value): null.
     * previous_attributes.authorization_amounts (Optional): {@link
     * OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and still
     * capturable on the order's payments. previous_attributes.authorization_amounts.anyOf[1]
     * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}.
     * previous_attributes.authorization_amounts.anyOf[2] (Value): null.
     * previous_attributes.available_store_credit (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the customer
     * authorized to use store credit in this checkout. Available with the headless checkout token
     * for a merchant-named customer or a credential issued by checkout email confirmation. Omitted
     * when no credit is available. previous_attributes.available_store_credit.anyOf[1] (Value):
     * Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the
     * customer authorized to use store credit in this checkout. Available with the headless
     * checkout token for a merchant-named customer or a credential issued by checkout email
     * confirmation. Omitted when no credit is available.
     * previous_attributes.available_store_credit.anyOf[1][] (Value): {@link
     * OrderGiftCardSelectionPreviousAttributes}.
     * previous_attributes.available_store_credit.anyOf[2] (Value): null.
     * previous_attributes.buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes}
     * or null. Email and phone saved when payment started, from the pay request or checkout
     * session. After payment, Flint can fill an empty phone field on the linked customer and can
     * also fill an empty email field for checkout sessions.
     * previous_attributes.buyer_contact.anyOf[1] (Value): {@link
     * CheckoutBuyerContactPreviousAttributes}. previous_attributes.buyer_contact.anyOf[2] (Value):
     * null. previous_attributes.buyer_note (Optional): string or null. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[1] (Value): string. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[2] (Value): null. previous_attributes.charges
     * (Optional): Array of {@link OrderChargePreviousAttributes} or null. Charges added to the
     * order, such as delivery or service fees, each with its applied amount, tax, and refunded
     * amount. previous_attributes.charges.anyOf[1] (Value): Array of {@link
     * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or service
     * fees, each with its applied amount, tax, and refunded amount.
     * previous_attributes.charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
     * previous_attributes.charges.anyOf[2] (Value): null.
     * previous_attributes.checkout_billing_contact (Optional): {@link
     * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles for
     * billing details supplied by its Checkout or embedded payment credential. Omitted for buyer
     * credentials and when no billing details were recorded.
     * previous_attributes.checkout_billing_contact.anyOf[1] (Value): {@link
     * CheckoutBillingContactPreviousAttributes}.
     * previous_attributes.checkout_billing_contact.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_ids (Optional): Array of string or null. IDs of the
     * checkout sessions opened for this order. previous_attributes.checkout_session_ids.anyOf[1]
     * (Value): Array of string. IDs of the checkout sessions opened for this order.
     * previous_attributes.checkout_session_ids.anyOf[1][] (Value): string. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_ids.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The reference the
     * payment link URL or resolve request carried, such as your user ID. `null` when none was sent
     * or checkout did not start from a payment link. Returned only to merchant credentials;
     * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof
     * of identity. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The reference the payment
     * link URL or resolve request carried, such as your user ID. `null` when none was sent or
     * checkout did not start from a payment link. Returned only to merchant credentials; omitted
     * for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof of
     * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
     * previous_attributes.client_reference.anyOf[2] (Value): null. previous_attributes.closed_at
     * (Optional): string or null. When the order last closed. Present exactly when status is
     * closed. previous_attributes.closed_at.anyOf[1] (Value): string. When the order last closed.
     * Present exactly when status is closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.closed_at.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. Why the order closed. Present exactly when status is closed.
     * Flint returns other for an unrecognized reason and may add new values. Value enum:
     * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
     * "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[1] (Value): string. Why the order closed. Present
     * exactly when status is closed. Flint returns other for an unrecognized reason and may add
     * new values. Value enum: "invoice_voided", "paid", "closed_by_merchant", "checkout_expired",
     * "written_off", "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[2] (Value): null.
     * previous_attributes.closed_reason_message (Optional): string or null. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[1] (Value): string. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.custom_field_answers (Optional): Array of {@link
     * CustomFieldAnswerPreviousAttributes} or null. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. previous_attributes.custom_field_answers.anyOf[1] (Value): Array of
     * {@link CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. maxItems: 20. previous_attributes.custom_field_answers.anyOf[1][]
     * (Value): {@link CustomFieldAnswerPreviousAttributes}.
     * previous_attributes.custom_field_answers.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Customer summary included when `expand` names `customer`; `null` when expanded and
     * no customer is linked. Present only when `expand` includes `customer`; `null` when expanded
     * and there is no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer this
     * order belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. ID of the
     * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deferred_promotions (Optional): Array of {@link
     * DeferredPromotionPreviousAttributes} or null. Promotions accepted at subscription signup.
     * They attach when the subscription is provisioned and first discount its first charged cycle.
     * They do not discount this order and are separate from discounts and order totals. Always
     * present; empty when no promotions are deferred.
     * previous_attributes.deferred_promotions.anyOf[1] (Value): Array of {@link
     * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
     * attach when the subscription is provisioned and first discount its first charged cycle. They
     * do not discount this order and are separate from discounts and order totals. Always present;
     * empty when no promotions are deferred. previous_attributes.deferred_promotions.anyOf[1][]
     * (Value): {@link DeferredPromotionPreviousAttributes}.
     * previous_attributes.deferred_promotions.anyOf[2] (Value): null. previous_attributes.delivery
     * (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method, type and
     * recipient of governing_delivery_selection_id. The address remains in delivery_destination.
     * Omitted when no shipment or local-delivery selection governs the order.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * OrderDeliverySummaryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_destination (Optional): {@link
     * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
     * destination committed for this order. Payment freezes this value; fulfillment recipient
     * changes do not replace it. Omitted for a checkout session credential that doesn't act for
     * the customer the buyer verified. previous_attributes.delivery_destination.anyOf[1] (Value):
     * {@link OrderDeliveryDestinationPreviousAttributes}.
     * previous_attributes.delivery_destination.anyOf[2] (Value): null.
     * previous_attributes.discounts (Optional): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
     * each with its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1] (Value): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each with
     * its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. previous_attributes.discounts.anyOf[2]
     * (Value): null. previous_attributes.dispute_status (Optional): string or null. Aggregate
     * dispute state across the order's counted payment intents, excluding payment_returned. Always
     * returned to merchant credentials and omitted from buyer reads. Open states take precedence
     * in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
     * other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed;
     * none when no disputes count. List individual cases with GET
     * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
     * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
     * "needs_response", "under_review", "won", "lost", "prevented", "other".
     * previous_attributes.dispute_status.anyOf[1] (Value): string. Aggregate dispute state across
     * the order's counted payment intents, excluding payment_returned. Always returned to merchant
     * credentials and omitted from buyer reads. Open states take precedence in this order:
     * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise
     * the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no
     * disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
     * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
     * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won", "lost",
     * "prevented", "other". previous_attributes.dispute_status.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.fulfillment_status (Optional): string or null. Aggregate progress across
     * the order's fulfillment quantities. Units refunded before handoff are no longer required.
     * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
     * "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[1] (Value): string.
     * Aggregate progress across the order's fulfillment quantities. Units refunded before handoff
     * are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[2]
     * (Value): null. previous_attributes.fulfillments (Optional): Array of {@link
     * FulfillmentPreviousAttributes} or null. Fulfillments created for the order, each covering a
     * set of its line items. previous_attributes.fulfillments.anyOf[1] (Value): Array of {@link
     * FulfillmentPreviousAttributes}. Fulfillments created for the order, each covering a set of
     * its line items. previous_attributes.fulfillments.anyOf[1][] (Value): {@link
     * FulfillmentPreviousAttributes}. previous_attributes.fulfillments.anyOf[2] (Value): null.
     * previous_attributes.gift_card_estimate (Optional): {@link
     * OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how the order balance
     * splits between gift cards and the payment processor.
     * previous_attributes.gift_card_estimate.anyOf[1] (Value): {@link
     * OrderGiftCardEstimatePreviousAttributes}. previous_attributes.gift_card_estimate.anyOf[2]
     * (Value): null. previous_attributes.gift_card_settlements (Optional): Array of {@link
     * OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1] (Value): Array of
     * {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1][] (Value): {@link
     * OrderGiftCardSettlementPreviousAttributes}.
     * previous_attributes.gift_card_settlements.anyOf[2] (Value): null.
     * previous_attributes.gift_card_tender_enabled (Optional): boolean or null. Whether gift cards
     * can pay for this order now. Gift cards pay only USD orders that still accept changes, are
     * not subscription purchases, and whose merchant has at least one gift card that is not closed
     * in this environment. Gift cards cannot fund gift card purchases; this is false when those
     * purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent
     * but open card still counts. previous_attributes.gift_card_tender_enabled.anyOf[1] (Value):
     * boolean. Whether gift cards can pay for this order now. Gift cards pay only USD orders that
     * still accept changes, are not subscription purchases, and whose merchant has at least one
     * gift card that is not closed in this environment. Gift cards cannot fund gift card
     * purchases; this is false when those purchases leave no amount eligible for gift card tender.
     * Recomputed on each read; a spent but open card still counts.
     * previous_attributes.gift_card_tender_enabled.anyOf[2] (Value): null.
     * previous_attributes.gift_cards (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1] (Value): Array
     * of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1][] (Value):
     * {@link OrderGiftCardSelectionPreviousAttributes}. previous_attributes.gift_cards.anyOf[2]
     * (Value): null. previous_attributes.governing_delivery_selection_id (Optional): string or
     * null. ID of the delivery selection that governs this order, including pickup choices without
     * a delivery destination: the checkout's provisional selection before payment, and the
     * selection a payment committed after. Read it with GET
     * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order.
     * While set, change the destination through the delivery selection.
     * previous_attributes.governing_delivery_selection_id.anyOf[1] (Value): string. ID of the
     * delivery selection that governs this order, including pickup choices without a delivery
     * destination: the checkout's provisional selection before payment, and the selection a
     * payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}.
     * Null when no selection governs the order. While set, change the destination through the
     * delivery selection. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     * previous_attributes.governing_delivery_selection_id.anyOf[2] (Value): null.
     * previous_attributes.handover (Optional): Alternative shapes (see declared variants) or null.
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1] (Value): Alternative shapes (see declared variants).
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1].anyOf[1] (Value): {@link
     * OrderHandoverPreviousAttributes}. previous_attributes.handover.anyOf[1].anyOf[2] (Value):
     * object. previous_attributes.handover.anyOf[1].anyOf[2].location_id (Optional): string or
     * null. Active location with a complete address where the buyer receives the goods. Inventory
     * and automatic tax use this location.
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
     * location with a complete address where the buyer receives the goods. Inventory and automatic
     * tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null.
     * previous_attributes.handover.anyOf[2] (Value): null.
     * previous_attributes.has_unshipped_quantity (Optional): boolean or null. Whether any quantity
     * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
     * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local
     * delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or
     * on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
     * fulfillments, and completed fulfillments count as handed over. Failed and no-show
     * fulfillments count only through quantity they release. This field is computed at read time
     * and is independent of payment status. previous_attributes.has_unshipped_quantity.anyOf[1]
     * (Value): boolean. Whether any quantity is still waiting for handoff. True when
     * fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned
     * quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled,
     * in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries
     * still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
     * handed over. Failed and no-show fulfillments count only through quantity they release. This
     * field is computed at read time and is independent of payment status.
     * previous_attributes.has_unshipped_quantity.anyOf[2] (Value): null.
     * previous_attributes.internal_note (Optional): string or null. A note for your team. Buyer
     * reads leave it out. previous_attributes.internal_note.anyOf[1] (Value): string. A note for
     * your team. Buyer reads leave it out. previous_attributes.internal_note.anyOf[2] (Value):
     * null. previous_attributes.inventory_exception_reason (Optional): string or null. Why
     * inventory could not be committed after payment. The cause remains after resolution. Omitted
     * when no reason was recorded. Unrecognized reasons are returned as other; new values may be
     * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
     * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[1] (Value): string. Why inventory could
     * not be committed after payment. The cause remains after resolution. Omitted when no reason
     * was recorded. Unrecognized reasons are returned as other; new values may be added. Value
     * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
     * "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_resolution_message (Optional): string or null. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[1] (Value): string. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_status (Optional): string or null. Whether an
     * inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[1] (Value): string. Whether
     * an inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. The reservation
     * holding stock for this order, when one exists.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. The reservation
     * holding stock for this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked demand is
     * routed. Required before an order containing tracked variants can hold stock.
     * previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.invoice_id (Optional): string or null. The invoice associated with this
     * order. Null when the order has no linked invoice. A replacement invoice updates this ID.
     * Voiding an invoice preserves the link except when a subscription renewal resumes payment on
     * its order after stock becomes available. previous_attributes.invoice_id.anyOf[1] (Value):
     * string. The invoice associated with this order. Null when the order has no linked invoice. A
     * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
     * subscription renewal resumes payment on its order after stock becomes available. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.invoice_id.anyOf[2] (Value): null.
     * previous_attributes.is_on_payment_terms (Optional): boolean or null. Whether the order is on
     * payment terms: its invoice is issued, has a balance, and was due after the day it was
     * issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so
     * it changes without advancing the order's `version`. `false` for an order with no invoice, a
     * draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or
     * written off. previous_attributes.is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
     * order is on payment terms: its invoice is issued, has a balance, and was due after the day
     * it was issued. Fulfillment does not wait for payment while this is true. It follows the
     * invoice, so it changes without advancing the order's `version`. `false` for an order with no
     * invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
     * credited or written off. previous_attributes.is_on_payment_terms.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes} or null. Items the order sells, each with
     * its pricing, tax, and fulfillment quantities. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order
     * sells, each with its pricing, tax, and fulfillment quantities.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. Unique identifier for this order,
     * prefixed `ord_`. previous_attributes.order_id.anyOf[1] (Value): string. Unique identifier
     * for this order, prefixed `ord_`. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_number
     * (Optional): string or null. Human-readable order number for receipts and merchant reference.
     * previous_attributes.order_number.anyOf[1] (Value): string. Human-readable order number for
     * receipts and merchant reference. previous_attributes.order_number.anyOf[2] (Value): null.
     * previous_attributes.origin (Optional): string or null. How the order was created. invoice
     * means a Quick Pay invoice created the order; attaching an invoice to an existing order
     * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout",
     * "api", "subscription", "invoice". previous_attributes.origin.anyOf[1] (Value): string. How
     * the order was created. invoice means a Quick Pay invoice created the order; attaching an
     * invoice to an existing order preserves its origin. Value enum: "virtual_terminal",
     * "payment_link", "shop", "checkout", "api", "subscription", "invoice".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.paid_at (Optional):
     * string or null. When the current paid state began, including a final capture that releases
     * the remaining balance. A reversal that reopens the order clears this timestamp. `null` when
     * `payment_status` isn't `paid`, including an order whose balance was written off without
     * being paid. previous_attributes.paid_at.anyOf[1] (Value): string. When the current paid
     * state began, including a final capture that releases the remaining balance. A reversal that
     * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
     * including an order whose balance was written off without being paid. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value): null.
     * previous_attributes.payment_intent_ids (Optional): Array of string or null. IDs of the
     * payment intents created to collect this order.
     * previous_attributes.payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment
     * intents created to collect this order. previous_attributes.payment_intent_ids.anyOf[1][]
     * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_ids.anyOf[2] (Value): null.
     * previous_attributes.payment_intents (Optional): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
     * `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1] (Value):
     * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included
     * when `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1][]
     * (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
     * previous_attributes.payment_intents.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. Payment link that created
     * this order or started the subscription it renews. Absent for other orders. Filter GET
     * /v1/orders by payment_link_id to list a link's orders.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. Payment link that created this
     * order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders
     * by payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_status (Optional): string or null. Collection progress.
     * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
     * invoice write-off also completes collection without receiving the written-off amount. Value
     * enum: "unpaid", "partially_paid", "paid". previous_attributes.payment_status.anyOf[1]
     * (Value): string. Collection progress. Reversing a recorded invoice payment can move this
     * back to unpaid or partially_paid. An invoice write-off also completes collection without
     * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
     * previous_attributes.payment_status.anyOf[2] (Value): null.
     * previous_attributes.pending_order_edit_id (Optional): string or null. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials.
     * previous_attributes.pending_order_edit_id.anyOf[1] (Value): string. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials. Example:
     * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". previous_attributes.pending_order_edit_id.anyOf[2]
     * (Value): null. previous_attributes.placed_on_account_at (Optional): string or null. When the
     * buyer placed this order on account at checkout. Null when it was not placed on account.
     * previous_attributes.placed_on_account_at.anyOf[1] (Value): string. When the buyer placed
     * this order on account at checkout. Null when it was not placed on account. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.placed_on_account_at.anyOf[2] (Value): null.
     * previous_attributes.prepayment_order_id (Optional): string or null. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order.
     * previous_attributes.prepayment_order_id.anyOf[1] (Value): string. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.prepayment_order_id.anyOf[2] (Value):
     * null. previous_attributes.pricing_amounts (Optional): {@link
     * PricingAmountsPreviousAttributes} or null. The order's money totals: subtotal, discounts,
     * charges, tax, requested tip, and total. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null. previous_attributes.refund_ids
     * (Optional): Array of string or null. IDs of the refunds that name this order. This includes
     * refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`),
     * which never count toward `refund_status` or the order's refunded amounts.
     * previous_attributes.refund_ids.anyOf[1] (Value): Array of string. IDs of the refunds that
     * name this order. This includes refunds Flint makes to return a payment it couldn't accept
     * (`reason` `payment_returned`), which never count toward `refund_status` or the order's
     * refunded amounts. previous_attributes.refund_ids.anyOf[1][] (Value): string. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_ids.anyOf[2] (Value): null.
     * previous_attributes.refund_status (Optional): string or null. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.return_credit_settlements (Optional): Array of {@link
     * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
     * items the buyer returned, such as an exchange's replacement order. Included in
     * settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1]
     * (Value): Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
     * this order from items the buyer returned, such as an exchange's replacement order. Included
     * in settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1][]
     * (Value): {@link OrderReturnCreditSettlementPreviousAttributes}.
     * previous_attributes.return_credit_settlements.anyOf[2] (Value): null.
     * previous_attributes.return_resolution_id (Optional): string or null. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. previous_attributes.return_resolution_id.anyOf[1] (Value): string. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     * previous_attributes.return_resolution_id.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * OrderSettlementAmountsPreviousAttributes} or null. How much of the order has been paid,
     * refunded, credited, written off, and settled as tips, and what is still outstanding.
     * previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * OrderSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.shop_id (Optional): string or null. ID of the shop that
     * started checkout. previous_attributes.shop_id.anyOf[1] (Value): string. ID of the shop that
     * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     * previous_attributes.shop_id.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Whether the order still accepts changes and new payments. An order closed as
     * paid reopens if reversing a recorded invoice payment leaves an outstanding order balance.
     * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed
     * order. Value enum: "open", "closed". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the order still accepts changes and new payments. An order closed as paid reopens if
     * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
     * fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value
     * enum: "open", "closed". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.subscription (Optional): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes} or null. Subscription summary included when
     * `expand` names `subscription`; `null` when expanded and this order does not bill a
     * subscription. Present only when `expand` includes `subscription`; `null` when expanded and
     * there is no related subscription. previous_attributes.subscription.anyOf[1] (Value): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes}. previous_attributes.subscription.anyOf[2]
     * (Value): null. previous_attributes.subscription_cycle (Optional): integer or null. Charged
     * subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped
     * renewals do not advance the cycle. previous_attributes.subscription_cycle.anyOf[1] (Value):
     * integer. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
     * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
     * previous_attributes.subscription_cycle.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_changed_at (Optional): string or null. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it.
     * previous_attributes.subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     * previous_attributes.subscription_delivery_changed_at.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_number (Optional): integer or null. Position of
     * this delivery among the deliveries one charge paid for, starting at 2. Null when this is not
     * a prepaid delivery order. previous_attributes.subscription_delivery_number.anyOf[1] (Value):
     * integer. Position of this delivery among the deliveries one charge paid for, starting at 2.
     * Null when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
     * previous_attributes.subscription_delivery_number.anyOf[2] (Value): null.
     * previous_attributes.subscription_id (Optional): string or null. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM". previous_attributes.subscription_id.anyOf[2] (Value):
     * null. previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Plan summary included when
     * `expand` names `subscription_plan`; `null` when expanded and this order does not bill a
     * subscription plan. Present only when `expand` includes `subscription_plan`; `null` when
     * expanded and there is no related subscription plan.
     * previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV". previous_attributes.subscription_plan_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure
     * is allowed, and pay while open without an active attempt and with an outstanding balance or
     * payment-method setup available. Always present with merchant credentials. [] enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts now, independent of permissions.
     * Includes close when closure is allowed, and pay while open without an active attempt and
     * with an outstanding balance or payment-method setup available. Always present with merchant
     * credentials. [] enum: "close", "pay", "resolve_inventory_exception".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.tax (Optional): {@link OrderTaxPreviousAttributes} or
     * null. The order's tax state: whether tax is enabled, its status, location, exemption, and
     * per-jurisdiction rows. previous_attributes.tax.anyOf[1] (Value): {@link
     * OrderTaxPreviousAttributes}. previous_attributes.tax.anyOf[2] (Value): null.
     * previous_attributes.ticketed_event (Optional): {@link TicketedEventPreviousAttributes} or
     * null. Event and tickets this order sold through an event payment link. Absent on other
     * orders. previous_attributes.ticketed_event.anyOf[1] (Value): {@link
     * TicketedEventPreviousAttributes}. previous_attributes.ticketed_event.anyOf[2] (Value): null.
     * previous_attributes.tips (Optional): Array of {@link TipPreviousAttributes} or null. Tips on
     * the order, each with its requested, settled, and refunded amounts. A tip cleared before
     * payment stays listed as canceled. previous_attributes.tips.anyOf[1] (Value): Array of {@link
     * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and refunded
     * amounts. A tip cleared before payment stays listed as canceled.
     * previous_attributes.tips.anyOf[1][] (Value): {@link TipPreviousAttributes}.
     * previous_attributes.tips.anyOf[2] (Value): null. previous_attributes.updated_at (Optional):
     * string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Order version for optimistic concurrency. Send this value as
     * the expected version when changing the order. Increases with every change to the order.
     * Ignore an order webhook snapshot whose version is lower than one you have already applied.
     * previous_attributes.version.anyOf[1] (Value): integer. Order version for optimistic
     * concurrency. Send this value as the expected version when changing the order. Increases with
     * every change to the order. Ignore an order webhook snapshot whose version is lower than one
     * you have already applied. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`,
         * `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`,
         * `loyalty`.
         */
        "object": WebhookOrder;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. active_payment_review_id (Optional): string or
         * null. The earliest open or resolving payment review on this order's counted payments.
         * `null` when no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. active_payment_review_id.anyOf[1] (Value): string. The
         * earliest open or resolving payment review on this order's counted payments. `null` when
         * no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
         * active_payment_review_id.anyOf[2] (Value): null. authorization_amounts (Optional):
         * {@link OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and
         * still capturable on the order's payments. authorization_amounts.anyOf[1] (Value): {@link
         * OrderAuthorizationAmountsPreviousAttributes}. authorization_amounts.anyOf[2] (Value):
         * null. available_store_credit (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the
         * customer authorized to use store credit in this checkout. Available with the headless
         * checkout token for a merchant-named customer or a credential issued by checkout email
         * confirmation. Omitted when no credit is available. available_store_credit.anyOf[1]
         * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards
         * linked to the customer authorized to use store credit in this checkout. Available with
         * the headless checkout token for a merchant-named customer or a credential issued by
         * checkout email confirmation. Omitted when no credit is available.
         * available_store_credit.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. available_store_credit.anyOf[2] (Value):
         * null. buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes} or null.
         * Email and phone saved when payment started, from the pay request or checkout session.
         * After payment, Flint can fill an empty phone field on the linked customer and can also
         * fill an empty email field for checkout sessions. buyer_contact.anyOf[1] (Value): {@link
         * CheckoutBuyerContactPreviousAttributes}. buyer_contact.anyOf[2] (Value): null.
         * buyer_note (Optional): string or null. A note to the buyer. buyer_note.anyOf[1] (Value):
         * string. A note to the buyer. buyer_note.anyOf[2] (Value): null. charges (Optional):
         * Array of {@link OrderChargePreviousAttributes} or null. Charges added to the order, such
         * as delivery or service fees, each with its applied amount, tax, and refunded amount.
         * charges.anyOf[1] (Value): Array of {@link OrderChargePreviousAttributes}. Charges added
         * to the order, such as delivery or service fees, each with its applied amount, tax, and
         * refunded amount. charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
         * charges.anyOf[2] (Value): null. checkout_billing_contact (Optional): {@link
         * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles
         * for billing details supplied by its Checkout or embedded payment credential. Omitted for
         * buyer credentials and when no billing details were recorded.
         * checkout_billing_contact.anyOf[1] (Value): {@link
         * CheckoutBillingContactPreviousAttributes}. checkout_billing_contact.anyOf[2] (Value):
         * null. checkout_session_ids (Optional): Array of string or null. IDs of the checkout
         * sessions opened for this order. checkout_session_ids.anyOf[1] (Value): Array of string.
         * IDs of the checkout sessions opened for this order. checkout_session_ids.anyOf[1][]
         * (Value): string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". checkout_session_ids.anyOf[2]
         * (Value): null. client_reference (Optional): string or null. The reference the payment
         * link URL or resolve request carried, such as your user ID. `null` when none was sent or
         * checkout did not start from a payment link. Returned only to merchant credentials;
         * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not
         * proof of identity. Always present with merchant credentials. client_reference.anyOf[1]
         * (Value): string. The reference the payment link URL or resolve request carried, such as
         * your user ID. `null` when none was sent or checkout did not start from a payment link.
         * Returned only to merchant credentials; omitted for buyer credentials. Set by the buyer's
         * browser, so treat it as a claim, not proof of identity. Always present with merchant
         * credentials. minLength: 1. maxLength: 255. client_reference.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the order last closed. Present exactly when
         * status is closed. closed_at.anyOf[1] (Value): string. When the order last closed.
         * Present exactly when status is closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_reason (Optional):
         * string or null. Why the order closed. Present exactly when status is closed. Flint
         * returns other for an unrecognized reason and may add new values. Value enum:
         * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
         * "superseded", "return_resolution_canceled", "other". closed_reason.anyOf[1] (Value):
         * string. Why the order closed. Present exactly when status is closed. Flint returns other
         * for an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
         * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
         * "return_resolution_canceled", "other". closed_reason.anyOf[2] (Value): null.
         * closed_reason_message (Optional): string or null. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[1] (Value): string. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[2] (Value): null. created_at (Optional): string or null.
         * RFC3339 timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * custom_field_answers (Optional): Array of {@link CustomFieldAnswerPreviousAttributes} or
         * null. The buyer’s answers in question order. Flint records payment link answers when the
         * link is resolved and session-defined answers when payment starts. Each answer keeps the
         * field’s key, label, and type from that moment. Session-defined checkboxes appear even
         * when unchecked. Older payment link orders can instead have answers in metadata as
         * custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant
         * credentials; omitted for buyer credentials. Always present with merchant credentials.
         * custom_field_answers.anyOf[1] (Value): Array of {@link
         * CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
         * records payment link answers when the link is resolved and session-defined answers when
         * payment starts. Each answer keeps the field’s key, label, and type from that moment.
         * Session-defined checkboxes appear even when unchecked. Older payment link orders can
         * instead have answers in metadata as custom_field_<key>. Deleting the customer removes
         * the answers. Returned only to merchant credentials; omitted for buyer credentials.
         * Always present with merchant credentials. maxItems: 20. custom_field_answers.anyOf[1][]
         * (Value): {@link CustomFieldAnswerPreviousAttributes}. custom_field_answers.anyOf[2]
         * (Value): null. customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or
         * null. Customer summary included when `expand` names `customer`; `null` when expanded and
         * no customer is linked. Present only when `expand` includes `customer`; `null` when
         * expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. ID of the customer this order belongs to.
         * customer_id.anyOf[1] (Value): string. ID of the customer this order belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null.
         * deferred_promotions (Optional): Array of {@link DeferredPromotionPreviousAttributes} or
         * null. Promotions accepted at subscription signup. They attach when the subscription is
         * provisioned and first discount its first charged cycle. They do not discount this order
         * and are separate from discounts and order totals. Always present; empty when no
         * promotions are deferred. deferred_promotions.anyOf[1] (Value): Array of {@link
         * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
         * attach when the subscription is provisioned and first discount its first charged cycle.
         * They do not discount this order and are separate from discounts and order totals. Always
         * present; empty when no promotions are deferred. deferred_promotions.anyOf[1][] (Value):
         * {@link DeferredPromotionPreviousAttributes}. deferred_promotions.anyOf[2] (Value): null.
         * delivery (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method,
         * type and recipient of governing_delivery_selection_id. The address remains in
         * delivery_destination. Omitted when no shipment or local-delivery selection governs the
         * order. delivery.anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
         * delivery.anyOf[2] (Value): null. delivery_destination (Optional): {@link
         * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
         * destination committed for this order. Payment freezes this value; fulfillment recipient
         * changes do not replace it. Omitted for a checkout session credential that doesn't act
         * for the customer the buyer verified. delivery_destination.anyOf[1] (Value): {@link
         * OrderDeliveryDestinationPreviousAttributes}. delivery_destination.anyOf[2] (Value):
         * null. discounts (Optional): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
         * each with its amount, status, and the line items and charges it covers.
         * discounts.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each
         * with its amount, status, and the line items and charges it covers. discounts.anyOf[1][]
         * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. discounts.anyOf[2]
         * (Value): null. dispute_status (Optional): string or null. Aggregate dispute state across
         * the order's counted payment intents, excluding payment_returned. Always returned to
         * merchant credentials and omitted from buyer reads. Open states take precedence in this
         * order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
         * other. Otherwise the most severe closed state wins: lost, won, prevented,
         * inquiry_closed; none when no disputes count. List individual cases with GET
         * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
         * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
         * "needs_response", "under_review", "won", "lost", "prevented", "other".
         * dispute_status.anyOf[1] (Value): string. Aggregate dispute state across the order's
         * counted payment intents, excluding payment_returned. Always returned to merchant
         * credentials and omitted from buyer reads. Open states take precedence in this order:
         * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other.
         * Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none
         * when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}.
         * Always present with merchant credentials. Value enum: "none", "inquiry_needs_response",
         * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
         * "lost", "prevented", "other". dispute_status.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null.
         * fulfillment_status (Optional): string or null. Aggregate progress across the order's
         * fulfillment quantities. Units refunded before handoff are no longer required. Value
         * enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled", "not_applicable",
         * "closed". fulfillment_status.anyOf[1] (Value): string. Aggregate progress across the
         * order's fulfillment quantities. Units refunded before handoff are no longer required.
         * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
         * "not_applicable", "closed". fulfillment_status.anyOf[2] (Value): null. fulfillments
         * (Optional): Array of {@link FulfillmentPreviousAttributes} or null. Fulfillments created
         * for the order, each covering a set of its line items. fulfillments.anyOf[1] (Value):
         * Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for the order, each
         * covering a set of its line items. fulfillments.anyOf[1][] (Value): {@link
         * FulfillmentPreviousAttributes}. fulfillments.anyOf[2] (Value): null. gift_card_estimate
         * (Optional): {@link OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how
         * the order balance splits between gift cards and the payment processor.
         * gift_card_estimate.anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
         * gift_card_estimate.anyOf[2] (Value): null. gift_card_settlements (Optional): Array of
         * {@link OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions
         * applied to the order's payments. gift_card_settlements.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
         * order's payments. gift_card_settlements.anyOf[1][] (Value): {@link
         * OrderGiftCardSettlementPreviousAttributes}. gift_card_settlements.anyOf[2] (Value):
         * null. gift_card_tender_enabled (Optional): boolean or null. Whether gift cards can pay
         * for this order now. Gift cards pay only USD orders that still accept changes, are not
         * subscription purchases, and whose merchant has at least one gift card that is not closed
         * in this environment. Gift cards cannot fund gift card purchases; this is false when
         * those purchases leave no amount eligible for gift card tender. Recomputed on each read;
         * a spent but open card still counts. gift_card_tender_enabled.anyOf[1] (Value): boolean.
         * Whether gift cards can pay for this order now. Gift cards pay only USD orders that still
         * accept changes, are not subscription purchases, and whose merchant has at least one gift
         * card that is not closed in this environment. Gift cards cannot fund gift card purchases;
         * this is false when those purchases leave no amount eligible for gift card tender.
         * Recomputed on each read; a spent but open card still counts.
         * gift_card_tender_enabled.anyOf[2] (Value): null. gift_cards (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the
         * order, with each card's available balance. gift_cards.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order, with
         * each card's available balance. gift_cards.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. gift_cards.anyOf[2] (Value): null.
         * governing_delivery_selection_id (Optional): string or null. ID of the delivery selection
         * that governs this order, including pickup choices without a delivery destination: the
         * checkout's provisional selection before payment, and the selection a payment committed
         * after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no
         * selection governs the order. While set, change the destination through the delivery
         * selection. governing_delivery_selection_id.anyOf[1] (Value): string. ID of the delivery
         * selection that governs this order, including pickup choices without a delivery
         * destination: the checkout's provisional selection before payment, and the selection a
         * payment committed after. Read it with GET
         * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
         * order. While set, change the destination through the delivery selection. Example:
         * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". governing_delivery_selection_id.anyOf[2] (Value):
         * null. handover (Optional): Alternative shapes (see declared variants) or null. How the
         * buyer receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer
         * receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1].anyOf[1] (Value): {@link OrderHandoverPreviousAttributes}.
         * handover.anyOf[1].anyOf[2] (Value): object. handover.anyOf[1].anyOf[2].location_id
         * (Optional): string or null. Active location with a complete address where the buyer
         * receives the goods. Inventory and automatic tax use this location.
         * handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active location with a
         * complete address where the buyer receives the goods. Inventory and automatic tax use
         * this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. handover.anyOf[2]
         * (Value): null. has_unshipped_quantity (Optional): boolean or null. Whether any quantity
         * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
         * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or
         * local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed,
         * or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
         * fulfillments, and completed fulfillments count as handed over. Failed and no-show
         * fulfillments count only through quantity they release. This field is computed at read
         * time and is independent of payment status. has_unshipped_quantity.anyOf[1] (Value):
         * boolean. Whether any quantity is still waiting for handoff. True when fulfillment_status
         * is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
         * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
         * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count.
         * Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over.
         * Failed and no-show fulfillments count only through quantity they release. This field is
         * computed at read time and is independent of payment status.
         * has_unshipped_quantity.anyOf[2] (Value): null. internal_note (Optional): string or null.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[1] (Value): string.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[2] (Value): null.
         * inventory_exception_reason (Optional): string or null. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[1] (Value): string. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[2] (Value): null.
         * inventory_exception_resolution_message (Optional): string or null. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[1] (Value): string. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[2] (Value): null.
         * inventory_exception_status (Optional): string or null. Whether an inventory problem
         * after payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[1] (Value): string. Whether an inventory problem after
         * payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[2] (Value): null. inventory_reservation_id (Optional):
         * string or null. The reservation holding stock for this order, when one exists.
         * inventory_reservation_id.anyOf[1] (Value): string. The reservation holding stock for
         * this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * inventory_reservation_id.anyOf[2] (Value): null. inventory_routing_source (Optional):
         * {@link InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked
         * demand is routed. Required before an order containing tracked variants can hold stock.
         * inventory_routing_source.anyOf[1] (Value): {@link
         * InventoryRoutingSourcePreviousAttributes}. inventory_routing_source.anyOf[2] (Value):
         * null. invoice_id (Optional): string or null. The invoice associated with this order.
         * Null when the order has no linked invoice. A replacement invoice updates this ID.
         * Voiding an invoice preserves the link except when a subscription renewal resumes payment
         * on its order after stock becomes available. invoice_id.anyOf[1] (Value): string. The
         * invoice associated with this order. Null when the order has no linked invoice. A
         * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
         * subscription renewal resumes payment on its order after stock becomes available.
         * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null.
         * is_on_payment_terms (Optional): boolean or null. Whether the order is on payment terms:
         * its invoice is issued, has a balance, and was due after the day it was issued.
         * Fulfillment does not wait for payment while this is true. It follows the invoice, so it
         * changes without advancing the order's `version`. `false` for an order with no invoice, a
         * draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
         * credited or written off. is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
         * order is on payment terms: its invoice is issued, has a balance, and was due after the
         * day it was issued. Fulfillment does not wait for payment while this is true. It follows
         * the invoice, so it changes without advancing the order's `version`. `false` for an order
         * with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice
         * that is paid, credited or written off. is_on_payment_terms.anyOf[2] (Value): null.
         * line_items (Optional): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}
         * or null. Items the order sells, each with its pricing, tax, and fulfillment quantities.
         * line_items.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order sells, each with its
         * pricing, tax, and fulfillment quantities. line_items.anyOf[1][] (Value): {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. line_items.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. order_id (Optional): string or null.
         * Unique identifier for this order, prefixed `ord_`. order_id.anyOf[1] (Value): string.
         * Unique identifier for this order, prefixed `ord_`. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_number
         * (Optional): string or null. Human-readable order number for receipts and merchant
         * reference. order_number.anyOf[1] (Value): string. Human-readable order number for
         * receipts and merchant reference. order_number.anyOf[2] (Value): null. origin (Optional):
         * string or null. How the order was created. invoice means a Quick Pay invoice created the
         * order; attaching an invoice to an existing order preserves its origin. Value enum:
         * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
         * "invoice". origin.anyOf[1] (Value): string. How the order was created. invoice means a
         * Quick Pay invoice created the order; attaching an invoice to an existing order preserves
         * its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout", "api",
         * "subscription", "invoice". origin.anyOf[2] (Value): null. paid_at (Optional): string or
         * null. When the current paid state began, including a final capture that releases the
         * remaining balance. A reversal that reopens the order clears this timestamp. `null` when
         * `payment_status` isn't `paid`, including an order whose balance was written off without
         * being paid. paid_at.anyOf[1] (Value): string. When the current paid state began,
         * including a final capture that releases the remaining balance. A reversal that reopens
         * the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an
         * order whose balance was written off without being paid. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_intent_ids (Optional):
         * Array of string or null. IDs of the payment intents created to collect this order.
         * payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment intents created
         * to collect this order. payment_intent_ids.anyOf[1][] (Value): string. Example:
         * "pi_01KEZF7C00G8H9D509YEV22P7R". payment_intent_ids.anyOf[2] (Value): null.
         * payment_intents (Optional): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
         * `expand` names `payment_intents`. payment_intents.anyOf[1] (Value): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included when `expand`
         * names `payment_intents`. payment_intents.anyOf[1][] (Value): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. payment_intents.anyOf[2] (Value): null.
         * payment_link_id (Optional): string or null. Payment link that created this order or
         * started the subscription it renews. Absent for other orders. Filter GET /v1/orders by
         * payment_link_id to list a link's orders. payment_link_id.anyOf[1] (Value): string.
         * Payment link that created this order or started the subscription it renews. Absent for
         * other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_status
         * (Optional): string or null. Collection progress. Reversing a recorded invoice payment
         * can move this back to unpaid or partially_paid. An invoice write-off also completes
         * collection without receiving the written-off amount. Value enum: "unpaid",
         * "partially_paid", "paid". payment_status.anyOf[1] (Value): string. Collection progress.
         * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
         * invoice write-off also completes collection without receiving the written-off amount.
         * Value enum: "unpaid", "partially_paid", "paid". payment_status.anyOf[2] (Value): null.
         * pending_order_edit_id (Optional): string or null. The order edit waiting for its balance
         * payment. While it is set, the units that edit removes can't join a fulfillment and the
         * order refuses another edit. `null` when there is none. Omitted for buyer credentials.
         * Always present with merchant credentials. pending_order_edit_id.anyOf[1] (Value):
         * string. The order edit waiting for its balance payment. While it is set, the units that
         * edit removes can't join a fulfillment and the order refuses another edit. `null` when
         * there is none. Omitted for buyer credentials. Always present with merchant credentials.
         * Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A". pending_order_edit_id.anyOf[2] (Value): null.
         * placed_on_account_at (Optional): string or null. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account.
         * placed_on_account_at.anyOf[1] (Value): string. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". placed_on_account_at.anyOf[2] (Value): null. prepayment_order_id
         * (Optional): string or null. Order that paid for this prepaid delivery. Null when this is
         * not a prepaid delivery order. prepayment_order_id.anyOf[1] (Value): string. Order that
         * paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". prepayment_order_id.anyOf[2] (Value): null.
         * pricing_amounts (Optional): {@link PricingAmountsPreviousAttributes} or null. The
         * order's money totals: subtotal, discounts, charges, tax, requested tip, and total.
         * pricing_amounts.anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}.
         * pricing_amounts.anyOf[2] (Value): null. refund_ids (Optional): Array of string or null.
         * IDs of the refunds that name this order. This includes refunds Flint makes to return a
         * payment it couldn't accept (`reason` `payment_returned`), which never count toward
         * `refund_status` or the order's refunded amounts. refund_ids.anyOf[1] (Value): Array of
         * string. IDs of the refunds that name this order. This includes refunds Flint makes to
         * return a payment it couldn't accept (`reason` `payment_returned`), which never count
         * toward `refund_status` or the order's refunded amounts. refund_ids.anyOf[1][] (Value):
         * string. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refund_ids.anyOf[2] (Value): null.
         * refund_status (Optional): string or null. Refund progress for collected money. Refunds
         * with `reason` `payment_returned` return money the order never received and don't count.
         * Value enum: "none", "partially_refunded", "refunded". refund_status.anyOf[1] (Value):
         * string. Refund progress for collected money. Refunds with `reason` `payment_returned`
         * return money the order never received and don't count. Value enum: "none",
         * "partially_refunded", "refunded". refund_status.anyOf[2] (Value): null.
         * return_credit_settlements (Optional): Array of {@link
         * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1] (Value): Array of
         * {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1][] (Value): {@link
         * OrderReturnCreditSettlementPreviousAttributes}. return_credit_settlements.anyOf[2]
         * (Value): null. return_resolution_id (Optional): string or null. ID of the return
         * resolution that created this order as a replacement. Omitted for orders a return did not
         * create. return_resolution_id.anyOf[1] (Value): string. ID of the return resolution that
         * created this order as a replacement. Omitted for orders a return did not create.
         * Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". return_resolution_id.anyOf[2] (Value):
         * null. settlement_amounts (Optional): {@link OrderSettlementAmountsPreviousAttributes} or
         * null. How much of the order has been paid, refunded, credited, written off, and settled
         * as tips, and what is still outstanding. settlement_amounts.anyOf[1] (Value): {@link
         * OrderSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value): null.
         * shop_id (Optional): string or null. ID of the shop that started checkout.
         * shop_id.anyOf[1] (Value): string. ID of the shop that started checkout. Example:
         * "shop_01KEZF7C005VQBPV4FZHDZPAHE". shop_id.anyOf[2] (Value): null. status (Optional):
         * string or null. Whether the order still accepts changes and new payments. An order
         * closed as paid reopens if reversing a recorded invoice payment leaves an outstanding
         * order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits
         * continue on a closed order. Value enum: "open", "closed". status.anyOf[1] (Value):
         * string. Whether the order still accepts changes and new payments. An order closed as
         * paid reopens if reversing a recorded invoice payment leaves an outstanding order
         * balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on
         * a closed order. Value enum: "open", "closed". status.anyOf[2] (Value): null.
         * subscription (Optional): {@link ExpandedSubscriptionSummaryPreviousAttributes} or null.
         * Subscription summary included when `expand` names `subscription`; `null` when expanded
         * and this order does not bill a subscription. Present only when `expand` includes
         * `subscription`; `null` when expanded and there is no related subscription.
         * subscription.anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}.
         * subscription.anyOf[2] (Value): null. subscription_cycle (Optional): integer or null.
         * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries
         * and skipped renewals do not advance the cycle. subscription_cycle.anyOf[1] (Value):
         * integer. Charged subscription cycle associated with this order. Signup is cycle 1;
         * unpaid retries and skipped renewals do not advance the cycle. Format: uint64. minimum:
         * 0. subscription_cycle.anyOf[2] (Value): null. subscription_delivery_changed_at
         * (Optional): string or null. Time the subscriber changed delivery after this paid renewal
         * was prepared. The order keeps its committed destination until you correct it or refund
         * and replace it. subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
         * subscriber changed delivery after this paid renewal was prepared. The order keeps its
         * committed destination until you correct it or refund and replace it. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". subscription_delivery_changed_at.anyOf[2] (Value):
         * null. subscription_delivery_number (Optional): integer or null. Position of this
         * delivery among the deliveries one charge paid for, starting at 2. Null when this is not
         * a prepaid delivery order. subscription_delivery_number.anyOf[1] (Value): integer.
         * Position of this delivery among the deliveries one charge paid for, starting at 2. Null
         * when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
         * subscription_delivery_number.anyOf[2] (Value): null. subscription_id (Optional): string
         * or null. ID of the subscription this order bills. Absent on an order that isn't from a
         * subscription. subscription_id.anyOf[1] (Value): string. ID of the subscription this
         * order bills. Absent on an order that isn't from a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes}
         * or null. Plan summary included when `expand` names `subscription_plan`; `null` when
         * expanded and this order does not bill a subscription plan. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. ID of the subscription plan this
         * order bills. Absent on an order that isn't from a subscription.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan this order
         * bills. Absent on an order that isn't from a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * now, independent of permissions. Includes close when closure is allowed, and pay while
         * open without an active attempt and with an outstanding balance or payment-method setup
         * available. Always present with merchant credentials. [] enum: "close", "pay",
         * "resolve_inventory_exception". supported_actions.anyOf[1] (Value): Array of string.
         * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
         * closure is allowed, and pay while open without an active attempt and with an outstanding
         * balance or payment-method setup available. Always present with merchant credentials. []
         * enum: "close", "pay", "resolve_inventory_exception". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "close", "pay", "resolve_inventory_exception".
         * supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * OrderTaxPreviousAttributes} or null. The order's tax state: whether tax is enabled, its
         * status, location, exemption, and per-jurisdiction rows. tax.anyOf[1] (Value): {@link
         * OrderTaxPreviousAttributes}. tax.anyOf[2] (Value): null. ticketed_event (Optional):
         * {@link TicketedEventPreviousAttributes} or null. Event and tickets this order sold
         * through an event payment link. Absent on other orders. ticketed_event.anyOf[1] (Value):
         * {@link TicketedEventPreviousAttributes}. ticketed_event.anyOf[2] (Value): null. tips
         * (Optional): Array of {@link TipPreviousAttributes} or null. Tips on the order, each with
         * its requested, settled, and refunded amounts. A tip cleared before payment stays listed
         * as canceled. tips.anyOf[1] (Value): Array of {@link TipPreviousAttributes}. Tips on the
         * order, each with its requested, settled, and refunded amounts. A tip cleared before
         * payment stays listed as canceled. tips.anyOf[1][] (Value): {@link
         * TipPreviousAttributes}. tips.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Order version for optimistic concurrency. Send this value
         * as the expected version when changing the order. Increases with every change to the
         * order. Ignore an order webhook snapshot whose version is lower than one you have already
         * applied. version.anyOf[1] (Value): integer. Order version for optimistic concurrency.
         * Send this value as the expected version when changing the order. Increases with every
         * change to the order. Ignore an order webhook snapshot whose version is lower than one
         * you have already applied. Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The earliest open or resolving payment review on this order's counted payments.
             * `null` when no review is open or resolving. List reviews with GET
             * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always
             * present with merchant credentials. anyOf[1] (Value): string. The earliest open or
             * resolving payment review on this order's counted payments. `null` when no review is
             * open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open.
             * Omitted for buyer credentials. Always present with merchant credentials. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "active_payment_review_id"?: ((string) | (null));
            /**
             * The amounts authorized and still capturable on the order's payments. anyOf[1]
             * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            /**
             * Spendable cards linked to the customer authorized to use store credit in this
             * checkout. Available with the headless checkout token for a merchant-named customer
             * or a credential issued by checkout email confirmation. Omitted when no credit is
             * available. anyOf[1] (Value): Array of {@link
             * OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the customer
             * authorized to use store credit in this checkout. Available with the headless
             * checkout token for a merchant-named customer or a credential issued by checkout
             * email confirmation. Omitted when no credit is available. anyOf[1][] (Value): {@link
             * OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * Email and phone saved when payment started, from the pay request or checkout
             * session. After payment, Flint can fill an empty phone field on the linked customer
             * and can also fill an empty email field for checkout sessions. anyOf[1] (Value):
             * {@link CheckoutBuyerContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            /**
             * A note to the buyer. anyOf[1] (Value): string. A note to the buyer. anyOf[2]
             * (Value): null.
             */
            "buyer_note"?: ((string) | (null));
            /**
             * Charges added to the order, such as delivery or service fees, each with its applied
             * amount, tax, and refunded amount. anyOf[1] (Value): Array of {@link
             * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or
             * service fees, each with its applied amount, tax, and refunded amount. anyOf[1][]
             * (Value): {@link OrderChargePreviousAttributes}. anyOf[2] (Value): null.
             */
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            /**
             * Read the order after payment settles for billing details supplied by its Checkout or
             * embedded payment credential. Omitted for buyer credentials and when no billing
             * details were recorded. anyOf[1] (Value): {@link
             * CheckoutBillingContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            /**
             * IDs of the checkout sessions opened for this order. anyOf[1] (Value): Array of
             * string. IDs of the checkout sessions opened for this order. anyOf[1][] (Value):
             * string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_ids"?: ((Array<string>) | (null));
            /**
             * The reference the payment link URL or resolve request carried, such as your user ID.
             * `null` when none was sent or checkout did not start from a payment link. Returned
             * only to merchant credentials; omitted for buyer credentials. Set by the buyer's
             * browser, so treat it as a claim, not proof of identity. Always present with merchant
             * credentials. anyOf[1] (Value): string. The reference the payment link URL or resolve
             * request carried, such as your user ID. `null` when none was sent or checkout did not
             * start from a payment link. Returned only to merchant credentials; omitted for buyer
             * credentials. Set by the buyer's browser, so treat it as a claim, not proof of
             * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * When the order last closed. Present exactly when status is closed. anyOf[1] (Value):
             * string. When the order last closed. Present exactly when status is closed. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * Why the order closed. Present exactly when status is closed. Flint returns other for
             * an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[1] (Value): string. Why the order
             * closed. Present exactly when status is closed. Flint returns other for an
             * unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[2] (Value): null.
             */
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The caller note supplied when closing the order. System closures leave it absent. It
             * is not shown to the buyer. anyOf[1] (Value): string. The caller note supplied when
             * closing the order. System closures leave it absent. It is not shown to the buyer.
             * anyOf[2] (Value): null.
             */
            "closed_reason_message"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): Array of {@link CustomFieldAnswerPreviousAttributes}.
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. maxItems: 20. anyOf[1][] (Value): {@link
             * CustomFieldAnswerPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            /**
             * Customer summary included when `expand` names `customer`; `null` when expanded and
             * no customer is linked. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer this order belongs to. anyOf[1] (Value): string. ID of the
             * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Promotions accepted at subscription signup. They attach when the subscription is
             * provisioned and first discount its first charged cycle. They do not discount this
             * order and are separate from discounts and order totals. Always present; empty when
             * no promotions are deferred. anyOf[1] (Value): Array of {@link
             * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup.
             * They attach when the subscription is provisioned and first discount its first
             * charged cycle. They do not discount this order and are separate from discounts and
             * order totals. Always present; empty when no promotions are deferred. anyOf[1][]
             * (Value): {@link DeferredPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            /**
             * Method, type and recipient of governing_delivery_selection_id. The address remains
             * in delivery_destination. Omitted when no shipment or local-delivery selection
             * governs the order. anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            /**
             * The shipment or local-delivery destination committed for this order. Payment freezes
             * this value; fulfillment recipient changes do not replace it. Omitted for a checkout
             * session credential that doesn't act for the customer the buyer verified. anyOf[1]
             * (Value): {@link OrderDeliveryDestinationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            /**
             * Discounts applied to the order, each with its amount, status, and the line items and
             * charges it covers. anyOf[1] (Value): Array of {@link
             * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order,
             * each with its amount, status, and the line items and charges it covers. anyOf[1][]
             * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            /**
             * Aggregate dispute state across the order's counted payment intents, excluding
             * payment_returned. Always returned to merchant credentials and omitted from buyer
             * reads. Open states take precedence in this order: needs_response, under_review,
             * inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe
             * closed state wins: lost, won, prevented, inquiry_closed; none when no disputes
             * count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
             * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
             * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
             * "lost", "prevented", "other". anyOf[1] (Value): string. Aggregate dispute state
             * across the order's counted payment intents, excluding payment_returned. Always
             * returned to merchant credentials and omitted from buyer reads. Open states take
             * precedence in this order: needs_response, under_review, inquiry_needs_response,
             * inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won,
             * prevented, inquiry_closed; none when no disputes count. List individual cases with
             * GET /v1/disputes?order_id={order_id}. Always present with merchant credentials.
             * Value enum: "none", "inquiry_needs_response", "inquiry_under_review",
             * "inquiry_closed", "needs_response", "under_review", "won", "lost", "prevented",
             * "other". anyOf[2] (Value): null.
             */
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[1] (Value): string.
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[2] (Value): null.
             */
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            /**
             * Fulfillments created for the order, each covering a set of its line items. anyOf[1]
             * (Value): Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for
             * the order, each covering a set of its line items. anyOf[1][] (Value): {@link
             * FulfillmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            /**
             * An estimate of how the order balance splits between gift cards and the payment
             * processor. anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            /**
             * The gift card redemptions applied to the order's payments. anyOf[1] (Value): Array
             * of {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions
             * applied to the order's payments. anyOf[1][] (Value): {@link
             * OrderGiftCardSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            /**
             * Whether gift cards can pay for this order now. Gift cards pay only USD orders that
             * still accept changes, are not subscription purchases, and whose merchant has at
             * least one gift card that is not closed in this environment. Gift cards cannot fund
             * gift card purchases; this is false when those purchases leave no amount eligible for
             * gift card tender. Recomputed on each read; a spent but open card still counts.
             * anyOf[1] (Value): boolean. Whether gift cards can pay for this order now. Gift cards
             * pay only USD orders that still accept changes, are not subscription purchases, and
             * whose merchant has at least one gift card that is not closed in this environment.
             * Gift cards cannot fund gift card purchases; this is false when those purchases leave
             * no amount eligible for gift card tender. Recomputed on each read; a spent but open
             * card still counts. anyOf[2] (Value): null.
             */
            "gift_card_tender_enabled"?: ((boolean) | (null));
            /**
             * Gift cards available to pay the order, with each card's available balance. anyOf[1]
             * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards
             * available to pay the order, with each card's available balance. anyOf[1][] (Value):
             * {@link OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * ID of the delivery selection that governs this order, including pickup choices
             * without a delivery destination: the checkout's provisional selection before payment,
             * and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. anyOf[1]
             * (Value): string. ID of the delivery selection that governs this order, including
             * pickup choices without a delivery destination: the checkout's provisional selection
             * before payment, and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. Example:
             * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". anyOf[2] (Value): null.
             */
            "governing_delivery_selection_id"?: ((string) | (null));
            /**
             * How the buyer receives goods at a location in place of a delivery selection. Payment
             * records a completed carry-out or creates an open pickup. Absent without a handover.
             * anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer receives
             * goods at a location in place of a delivery selection. Payment records a completed
             * carry-out or creates an open pickup. Absent without a handover. anyOf[1].anyOf[1]
             * (Value): {@link OrderHandoverPreviousAttributes}. anyOf[1].anyOf[2] (Value): object.
             * anyOf[1].anyOf[2].location_id (Optional): string or null. Active location with a
             * complete address where the buyer receives the goods. Inventory and automatic tax use
             * this location. anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
             * location with a complete address where the buyer receives the goods. Inventory and
             * automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             * anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                /**
                 * Active location with a complete address where the buyer receives the goods.
                 * Inventory and automatic tax use this location. anyOf[1] (Value): string. Active
                 * location with a complete address where the buyer receives the goods. Inventory
                 * and automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
                 * anyOf[2] (Value): null.
                 */
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            /**
             * Whether any quantity is still waiting for handoff. True when fulfillment_status is
             * not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
             * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
             * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still
             * count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
             * handed over. Failed and no-show fulfillments count only through quantity they
             * release. This field is computed at read time and is independent of payment status.
             * anyOf[1] (Value): boolean. Whether any quantity is still waiting for handoff. True
             * when fulfillment_status is not_fulfilled or partially_fulfilled and the order has
             * unassigned quantity or a shipment, pickup, or local delivery in pending, accepted,
             * scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and
             * local deliveries still count. Ready pickups, dispatched fulfillments, and completed
             * fulfillments count as handed over. Failed and no-show fulfillments count only
             * through quantity they release. This field is computed at read time and is
             * independent of payment status. anyOf[2] (Value): null.
             */
            "has_unshipped_quantity"?: ((boolean) | (null));
            /**
             * A note for your team. Buyer reads leave it out. anyOf[1] (Value): string. A note for
             * your team. Buyer reads leave it out. anyOf[2] (Value): null.
             */
            "internal_note"?: ((string) | (null));
            /**
             * Why inventory could not be committed after payment. The cause remains after
             * resolution. Omitted when no reason was recorded. Unrecognized reasons are returned
             * as other; new values may be added. Value enum: "inventory_deduction_failed",
             * "inventory_handoff_failed", "auto_refund_required", "auto_refund_failed",
             * "policy_resolution_failed", "other". anyOf[1] (Value): string. Why inventory could
             * not be committed after payment. The cause remains after resolution. Omitted when no
             * reason was recorded. Unrecognized reasons are returned as other; new values may be
             * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
             * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
             * anyOf[2] (Value): null.
             */
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The merchant note supplied when resolving the inventory exception. It is not shown
             * to the buyer. anyOf[1] (Value): string. The merchant note supplied when resolving
             * the inventory exception. It is not shown to the buyer. anyOf[2] (Value): null.
             */
            "inventory_exception_resolution_message"?: ((string) | (null));
            /**
             * Whether an inventory problem after payment needs attention. Value enum:
             * "paid_inventory_failed", "resolved". anyOf[1] (Value): string. Whether an inventory
             * problem after payment needs attention. Value enum: "paid_inventory_failed",
             * "resolved". anyOf[2] (Value): null.
             */
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            /**
             * The reservation holding stock for this order, when one exists. anyOf[1] (Value):
             * string. The reservation holding stock for this order, when one exists. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * Where this order's tracked demand is routed. Required before an order containing
             * tracked variants can hold stock. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * The invoice associated with this order. Null when the order has no linked invoice. A
             * replacement invoice updates this ID. Voiding an invoice preserves the link except
             * when a subscription renewal resumes payment on its order after stock becomes
             * available. anyOf[1] (Value): string. The invoice associated with this order. Null
             * when the order has no linked invoice. A replacement invoice updates this ID. Voiding
             * an invoice preserves the link except when a subscription renewal resumes payment on
             * its order after stock becomes available. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             * anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Whether the order is on payment terms: its invoice is issued, has a balance, and was
             * due after the day it was issued. Fulfillment does not wait for payment while this is
             * true. It follows the invoice, so it changes without advancing the order's `version`.
             * `false` for an order with no invoice, a draft or voided invoice, an invoice due on
             * receipt, and an invoice that is paid, credited or written off. anyOf[1] (Value):
             * boolean. Whether the order is on payment terms: its invoice is issued, has a
             * balance, and was due after the day it was issued. Fulfillment does not wait for
             * payment while this is true. It follows the invoice, so it changes without advancing
             * the order's `version`. `false` for an order with no invoice, a draft or voided
             * invoice, an invoice due on receipt, and an invoice that is paid, credited or written
             * off. anyOf[2] (Value): null.
             */
            "is_on_payment_terms"?: ((boolean) | (null));
            /**
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1] (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}.
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1][] (Value): {@link WebhookSnapshotOrderLineItemPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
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
             * Unique identifier for this order, prefixed `ord_`. anyOf[1] (Value): string. Unique
             * identifier for this order, prefixed `ord_`. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Human-readable order number for receipts and merchant reference. anyOf[1] (Value):
             * string. Human-readable order number for receipts and merchant reference. anyOf[2]
             * (Value): null.
             */
            "order_number"?: ((string) | (null));
            /**
             * How the order was created. invoice means a Quick Pay invoice created the order;
             * attaching an invoice to an existing order preserves its origin. Value enum:
             * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
             * "invoice". anyOf[1] (Value): string. How the order was created. invoice means a
             * Quick Pay invoice created the order; attaching an invoice to an existing order
             * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop",
             * "checkout", "api", "subscription", "invoice". anyOf[2] (Value): null.
             */
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            /**
             * When the current paid state began, including a final capture that releases the
             * remaining balance. A reversal that reopens the order clears this timestamp. `null`
             * when `payment_status` isn't `paid`, including an order whose balance was written off
             * without being paid. anyOf[1] (Value): string. When the current paid state began,
             * including a final capture that releases the remaining balance. A reversal that
             * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
             * including an order whose balance was written off without being paid. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * IDs of the payment intents created to collect this order. anyOf[1] (Value): Array of
             * string. IDs of the payment intents created to collect this order. anyOf[1][]
             * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
             */
            "payment_intent_ids"?: ((Array<string>) | (null));
            /**
             * Payment intents included when `expand` names `payment_intents`. anyOf[1] (Value):
             * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents
             * included when `expand` names `payment_intents`. anyOf[1][] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            /**
             * Payment link that created this order or started the subscription it renews. Absent
             * for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders.
             * anyOf[1] (Value): string. Payment link that created this order or started the
             * subscription it renews. Absent for other orders. Filter GET /v1/orders by
             * payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
             * anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Collection progress. Reversing a recorded invoice payment can move this back to
             * unpaid or partially_paid. An invoice write-off also completes collection without
             * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
             * anyOf[1] (Value): string. Collection progress. Reversing a recorded invoice payment
             * can move this back to unpaid or partially_paid. An invoice write-off also completes
             * collection without receiving the written-off amount. Value enum: "unpaid",
             * "partially_paid", "paid". anyOf[2] (Value): null.
             */
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            /**
             * The order edit waiting for its balance payment. While it is set, the units that edit
             * removes can't join a fulfillment and the order refuses another edit. `null` when
             * there is none. Omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): string. The order edit waiting for its balance
             * payment. While it is set, the units that edit removes can't join a fulfillment and
             * the order refuses another edit. `null` when there is none. Omitted for buyer
             * credentials. Always present with merchant credentials. Example:
             * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". anyOf[2] (Value): null.
             */
            "pending_order_edit_id"?: ((string) | (null));
            /**
             * When the buyer placed this order on account at checkout. Null when it was not placed
             * on account. anyOf[1] (Value): string. When the buyer placed this order on account at
             * checkout. Null when it was not placed on account. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "placed_on_account_at"?: ((string) | (null));
            /**
             * Order that paid for this prepaid delivery. Null when this is not a prepaid delivery
             * order. anyOf[1] (Value): string. Order that paid for this prepaid delivery. Null
             * when this is not a prepaid delivery order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "prepayment_order_id"?: ((string) | (null));
            /**
             * The order's money totals: subtotal, discounts, charges, tax, requested tip, and
             * total. anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1] (Value): Array of string.
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1][] (Value): string.
             * Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
             */
            "refund_ids"?: ((Array<string>) | (null));
            /**
             * Refund progress for collected money. Refunds with `reason` `payment_returned` return
             * money the order never received and don't count. Value enum: "none",
             * "partially_refunded", "refunded". anyOf[1] (Value): string. Refund progress for
             * collected money. Refunds with `reason` `payment_returned` return money the order
             * never received and don't count. Value enum: "none", "partially_refunded",
             * "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Value applied to this order from items the buyer returned, such as an exchange's
             * replacement order. Included in settlement_amounts.paid_money. anyOf[1] (Value):
             * Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
             * this order from items the buyer returned, such as an exchange's replacement order.
             * Included in settlement_amounts.paid_money. anyOf[1][] (Value): {@link
             * OrderReturnCreditSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            /**
             * ID of the return resolution that created this order as a replacement. Omitted for
             * orders a return did not create. anyOf[1] (Value): string. ID of the return
             * resolution that created this order as a replacement. Omitted for orders a return did
             * not create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". anyOf[2] (Value): null.
             */
            "return_resolution_id"?: ((string) | (null));
            /**
             * How much of the order has been paid, refunded, credited, written off, and settled as
             * tips, and what is still outstanding. anyOf[1] (Value): {@link
             * OrderSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            /**
             * ID of the shop that started checkout. anyOf[1] (Value): string. ID of the shop that
             * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". anyOf[2] (Value):
             * null.
             */
            "shop_id"?: ((string) | (null));
            /**
             * Whether the order still accepts changes and new payments. An order closed as paid
             * reopens if reversing a recorded invoice payment leaves an outstanding order balance.
             * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a
             * closed order. Value enum: "open", "closed". anyOf[1] (Value): string. Whether the
             * order still accepts changes and new payments. An order closed as paid reopens if
             * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
             * fulfillment, disputes, returns, and metadata or note edits continue on a closed
             * order. Value enum: "open", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "closed" | (string & {})) | (null));
            /**
             * Subscription summary included when `expand` names `subscription`; `null` when
             * expanded and this order does not bill a subscription. Present only when `expand`
             * includes `subscription`; `null` when expanded and there is no related subscription.
             * anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            /**
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. anyOf[1] (Value): integer.
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "subscription_cycle"?: ((number) | (null));
            /**
             * Time the subscriber changed delivery after this paid renewal was prepared. The order
             * keeps its committed destination until you correct it or refund and replace it.
             * anyOf[1] (Value): string. Time the subscriber changed delivery after this paid
             * renewal was prepared. The order keeps its committed destination until you correct it
             * or refund and replace it. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_changed_at"?: ((string) | (null));
            /**
             * Position of this delivery among the deliveries one charge paid for, starting at 2.
             * Null when this is not a prepaid delivery order. anyOf[1] (Value): integer. Position
             * of this delivery among the deliveries one charge paid for, starting at 2. Null when
             * this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_number"?: ((number) | (null));
            /**
             * ID of the subscription this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription this order bills.
             * Absent on an order that isn't from a subscription. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Plan summary included when `expand` names `subscription_plan`; `null` when expanded
             * and this order does not bill a subscription plan. Present only when `expand`
             * includes `subscription_plan`; `null` when expanded and there is no related
             * subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * ID of the subscription plan this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription plan this order
             * bills. Absent on an order that isn't from a subscription. Example:
             * "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
             * closure is allowed, and pay while open without an active attempt and with an
             * outstanding balance or payment-method setup available. Always present with merchant
             * credentials. [] enum: "close", "pay", "resolve_inventory_exception". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts now, independent of
             * permissions. Includes close when closure is allowed, and pay while open without an
             * active attempt and with an outstanding balance or payment-method setup available.
             * Always present with merchant credentials. [] enum: "close", "pay",
             * "resolve_inventory_exception". anyOf[1][] (Value): string. Value enum: "close",
             * "pay", "resolve_inventory_exception". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            /**
             * The order's tax state: whether tax is enabled, its status, location, exemption, and
             * per-jurisdiction rows. anyOf[1] (Value): {@link OrderTaxPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            /**
             * Event and tickets this order sold through an event payment link. Absent on other
             * orders. anyOf[1] (Value): {@link TicketedEventPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            /**
             * Tips on the order, each with its requested, settled, and refunded amounts. A tip
             * cleared before payment stays listed as canceled. anyOf[1] (Value): Array of {@link
             * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and
             * refunded amounts. A tip cleared before payment stays listed as canceled. anyOf[1][]
             * (Value): {@link TipPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Order version for optimistic concurrency. Send this value as the expected version
             * when changing the order. Increases with every change to the order. Ignore an order
             * webhook snapshot whose version is lower than one you have already applied. anyOf[1]
             * (Value): integer. Order version for optimistic concurrency. Send this value as the
             * expected version when changing the order. Increases with every change to the order.
             * Ignore an order webhook snapshot whose version is lower than one you have already
             * applied. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "order.partially_paid". */
    "event_type"?: "order.partially_paid";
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
 * The `order.partially_paid` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type OrderPartiallyPaidMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookOrder}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`,
     * `setup_collection`, `invoice`, `loyalty`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.active_payment_review_id (Optional): string or
     * null. The earliest open or resolving payment review on this order's counted payments. `null`
     * when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. previous_attributes.active_payment_review_id.anyOf[1] (Value):
     * string. The earliest open or resolving payment review on this order's counted payments.
     * `null` when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     * previous_attributes.active_payment_review_id.anyOf[2] (Value): null.
     * previous_attributes.authorization_amounts (Optional): {@link
     * OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and still
     * capturable on the order's payments. previous_attributes.authorization_amounts.anyOf[1]
     * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}.
     * previous_attributes.authorization_amounts.anyOf[2] (Value): null.
     * previous_attributes.available_store_credit (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the customer
     * authorized to use store credit in this checkout. Available with the headless checkout token
     * for a merchant-named customer or a credential issued by checkout email confirmation. Omitted
     * when no credit is available. previous_attributes.available_store_credit.anyOf[1] (Value):
     * Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the
     * customer authorized to use store credit in this checkout. Available with the headless
     * checkout token for a merchant-named customer or a credential issued by checkout email
     * confirmation. Omitted when no credit is available.
     * previous_attributes.available_store_credit.anyOf[1][] (Value): {@link
     * OrderGiftCardSelectionPreviousAttributes}.
     * previous_attributes.available_store_credit.anyOf[2] (Value): null.
     * previous_attributes.buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes}
     * or null. Email and phone saved when payment started, from the pay request or checkout
     * session. After payment, Flint can fill an empty phone field on the linked customer and can
     * also fill an empty email field for checkout sessions.
     * previous_attributes.buyer_contact.anyOf[1] (Value): {@link
     * CheckoutBuyerContactPreviousAttributes}. previous_attributes.buyer_contact.anyOf[2] (Value):
     * null. previous_attributes.buyer_note (Optional): string or null. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[1] (Value): string. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[2] (Value): null. previous_attributes.charges
     * (Optional): Array of {@link OrderChargePreviousAttributes} or null. Charges added to the
     * order, such as delivery or service fees, each with its applied amount, tax, and refunded
     * amount. previous_attributes.charges.anyOf[1] (Value): Array of {@link
     * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or service
     * fees, each with its applied amount, tax, and refunded amount.
     * previous_attributes.charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
     * previous_attributes.charges.anyOf[2] (Value): null.
     * previous_attributes.checkout_billing_contact (Optional): {@link
     * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles for
     * billing details supplied by its Checkout or embedded payment credential. Omitted for buyer
     * credentials and when no billing details were recorded.
     * previous_attributes.checkout_billing_contact.anyOf[1] (Value): {@link
     * CheckoutBillingContactPreviousAttributes}.
     * previous_attributes.checkout_billing_contact.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_ids (Optional): Array of string or null. IDs of the
     * checkout sessions opened for this order. previous_attributes.checkout_session_ids.anyOf[1]
     * (Value): Array of string. IDs of the checkout sessions opened for this order.
     * previous_attributes.checkout_session_ids.anyOf[1][] (Value): string. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_ids.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The reference the
     * payment link URL or resolve request carried, such as your user ID. `null` when none was sent
     * or checkout did not start from a payment link. Returned only to merchant credentials;
     * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof
     * of identity. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The reference the payment
     * link URL or resolve request carried, such as your user ID. `null` when none was sent or
     * checkout did not start from a payment link. Returned only to merchant credentials; omitted
     * for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof of
     * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
     * previous_attributes.client_reference.anyOf[2] (Value): null. previous_attributes.closed_at
     * (Optional): string or null. When the order last closed. Present exactly when status is
     * closed. previous_attributes.closed_at.anyOf[1] (Value): string. When the order last closed.
     * Present exactly when status is closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.closed_at.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. Why the order closed. Present exactly when status is closed.
     * Flint returns other for an unrecognized reason and may add new values. Value enum:
     * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
     * "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[1] (Value): string. Why the order closed. Present
     * exactly when status is closed. Flint returns other for an unrecognized reason and may add
     * new values. Value enum: "invoice_voided", "paid", "closed_by_merchant", "checkout_expired",
     * "written_off", "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[2] (Value): null.
     * previous_attributes.closed_reason_message (Optional): string or null. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[1] (Value): string. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.custom_field_answers (Optional): Array of {@link
     * CustomFieldAnswerPreviousAttributes} or null. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. previous_attributes.custom_field_answers.anyOf[1] (Value): Array of
     * {@link CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. maxItems: 20. previous_attributes.custom_field_answers.anyOf[1][]
     * (Value): {@link CustomFieldAnswerPreviousAttributes}.
     * previous_attributes.custom_field_answers.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Customer summary included when `expand` names `customer`; `null` when expanded and
     * no customer is linked. Present only when `expand` includes `customer`; `null` when expanded
     * and there is no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer this
     * order belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. ID of the
     * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deferred_promotions (Optional): Array of {@link
     * DeferredPromotionPreviousAttributes} or null. Promotions accepted at subscription signup.
     * They attach when the subscription is provisioned and first discount its first charged cycle.
     * They do not discount this order and are separate from discounts and order totals. Always
     * present; empty when no promotions are deferred.
     * previous_attributes.deferred_promotions.anyOf[1] (Value): Array of {@link
     * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
     * attach when the subscription is provisioned and first discount its first charged cycle. They
     * do not discount this order and are separate from discounts and order totals. Always present;
     * empty when no promotions are deferred. previous_attributes.deferred_promotions.anyOf[1][]
     * (Value): {@link DeferredPromotionPreviousAttributes}.
     * previous_attributes.deferred_promotions.anyOf[2] (Value): null. previous_attributes.delivery
     * (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method, type and
     * recipient of governing_delivery_selection_id. The address remains in delivery_destination.
     * Omitted when no shipment or local-delivery selection governs the order.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * OrderDeliverySummaryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_destination (Optional): {@link
     * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
     * destination committed for this order. Payment freezes this value; fulfillment recipient
     * changes do not replace it. Omitted for a checkout session credential that doesn't act for
     * the customer the buyer verified. previous_attributes.delivery_destination.anyOf[1] (Value):
     * {@link OrderDeliveryDestinationPreviousAttributes}.
     * previous_attributes.delivery_destination.anyOf[2] (Value): null.
     * previous_attributes.discounts (Optional): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
     * each with its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1] (Value): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each with
     * its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. previous_attributes.discounts.anyOf[2]
     * (Value): null. previous_attributes.dispute_status (Optional): string or null. Aggregate
     * dispute state across the order's counted payment intents, excluding payment_returned. Always
     * returned to merchant credentials and omitted from buyer reads. Open states take precedence
     * in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
     * other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed;
     * none when no disputes count. List individual cases with GET
     * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
     * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
     * "needs_response", "under_review", "won", "lost", "prevented", "other".
     * previous_attributes.dispute_status.anyOf[1] (Value): string. Aggregate dispute state across
     * the order's counted payment intents, excluding payment_returned. Always returned to merchant
     * credentials and omitted from buyer reads. Open states take precedence in this order:
     * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise
     * the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no
     * disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
     * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
     * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won", "lost",
     * "prevented", "other". previous_attributes.dispute_status.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.fulfillment_status (Optional): string or null. Aggregate progress across
     * the order's fulfillment quantities. Units refunded before handoff are no longer required.
     * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
     * "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[1] (Value): string.
     * Aggregate progress across the order's fulfillment quantities. Units refunded before handoff
     * are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[2]
     * (Value): null. previous_attributes.fulfillments (Optional): Array of {@link
     * FulfillmentPreviousAttributes} or null. Fulfillments created for the order, each covering a
     * set of its line items. previous_attributes.fulfillments.anyOf[1] (Value): Array of {@link
     * FulfillmentPreviousAttributes}. Fulfillments created for the order, each covering a set of
     * its line items. previous_attributes.fulfillments.anyOf[1][] (Value): {@link
     * FulfillmentPreviousAttributes}. previous_attributes.fulfillments.anyOf[2] (Value): null.
     * previous_attributes.gift_card_estimate (Optional): {@link
     * OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how the order balance
     * splits between gift cards and the payment processor.
     * previous_attributes.gift_card_estimate.anyOf[1] (Value): {@link
     * OrderGiftCardEstimatePreviousAttributes}. previous_attributes.gift_card_estimate.anyOf[2]
     * (Value): null. previous_attributes.gift_card_settlements (Optional): Array of {@link
     * OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1] (Value): Array of
     * {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1][] (Value): {@link
     * OrderGiftCardSettlementPreviousAttributes}.
     * previous_attributes.gift_card_settlements.anyOf[2] (Value): null.
     * previous_attributes.gift_card_tender_enabled (Optional): boolean or null. Whether gift cards
     * can pay for this order now. Gift cards pay only USD orders that still accept changes, are
     * not subscription purchases, and whose merchant has at least one gift card that is not closed
     * in this environment. Gift cards cannot fund gift card purchases; this is false when those
     * purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent
     * but open card still counts. previous_attributes.gift_card_tender_enabled.anyOf[1] (Value):
     * boolean. Whether gift cards can pay for this order now. Gift cards pay only USD orders that
     * still accept changes, are not subscription purchases, and whose merchant has at least one
     * gift card that is not closed in this environment. Gift cards cannot fund gift card
     * purchases; this is false when those purchases leave no amount eligible for gift card tender.
     * Recomputed on each read; a spent but open card still counts.
     * previous_attributes.gift_card_tender_enabled.anyOf[2] (Value): null.
     * previous_attributes.gift_cards (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1] (Value): Array
     * of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1][] (Value):
     * {@link OrderGiftCardSelectionPreviousAttributes}. previous_attributes.gift_cards.anyOf[2]
     * (Value): null. previous_attributes.governing_delivery_selection_id (Optional): string or
     * null. ID of the delivery selection that governs this order, including pickup choices without
     * a delivery destination: the checkout's provisional selection before payment, and the
     * selection a payment committed after. Read it with GET
     * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order.
     * While set, change the destination through the delivery selection.
     * previous_attributes.governing_delivery_selection_id.anyOf[1] (Value): string. ID of the
     * delivery selection that governs this order, including pickup choices without a delivery
     * destination: the checkout's provisional selection before payment, and the selection a
     * payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}.
     * Null when no selection governs the order. While set, change the destination through the
     * delivery selection. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     * previous_attributes.governing_delivery_selection_id.anyOf[2] (Value): null.
     * previous_attributes.handover (Optional): Alternative shapes (see declared variants) or null.
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1] (Value): Alternative shapes (see declared variants).
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1].anyOf[1] (Value): {@link
     * OrderHandoverPreviousAttributes}. previous_attributes.handover.anyOf[1].anyOf[2] (Value):
     * object. previous_attributes.handover.anyOf[1].anyOf[2].location_id (Optional): string or
     * null. Active location with a complete address where the buyer receives the goods. Inventory
     * and automatic tax use this location.
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
     * location with a complete address where the buyer receives the goods. Inventory and automatic
     * tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null.
     * previous_attributes.handover.anyOf[2] (Value): null.
     * previous_attributes.has_unshipped_quantity (Optional): boolean or null. Whether any quantity
     * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
     * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local
     * delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or
     * on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
     * fulfillments, and completed fulfillments count as handed over. Failed and no-show
     * fulfillments count only through quantity they release. This field is computed at read time
     * and is independent of payment status. previous_attributes.has_unshipped_quantity.anyOf[1]
     * (Value): boolean. Whether any quantity is still waiting for handoff. True when
     * fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned
     * quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled,
     * in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries
     * still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
     * handed over. Failed and no-show fulfillments count only through quantity they release. This
     * field is computed at read time and is independent of payment status.
     * previous_attributes.has_unshipped_quantity.anyOf[2] (Value): null.
     * previous_attributes.internal_note (Optional): string or null. A note for your team. Buyer
     * reads leave it out. previous_attributes.internal_note.anyOf[1] (Value): string. A note for
     * your team. Buyer reads leave it out. previous_attributes.internal_note.anyOf[2] (Value):
     * null. previous_attributes.inventory_exception_reason (Optional): string or null. Why
     * inventory could not be committed after payment. The cause remains after resolution. Omitted
     * when no reason was recorded. Unrecognized reasons are returned as other; new values may be
     * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
     * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[1] (Value): string. Why inventory could
     * not be committed after payment. The cause remains after resolution. Omitted when no reason
     * was recorded. Unrecognized reasons are returned as other; new values may be added. Value
     * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
     * "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_resolution_message (Optional): string or null. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[1] (Value): string. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_status (Optional): string or null. Whether an
     * inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[1] (Value): string. Whether
     * an inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. The reservation
     * holding stock for this order, when one exists.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. The reservation
     * holding stock for this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked demand is
     * routed. Required before an order containing tracked variants can hold stock.
     * previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.invoice_id (Optional): string or null. The invoice associated with this
     * order. Null when the order has no linked invoice. A replacement invoice updates this ID.
     * Voiding an invoice preserves the link except when a subscription renewal resumes payment on
     * its order after stock becomes available. previous_attributes.invoice_id.anyOf[1] (Value):
     * string. The invoice associated with this order. Null when the order has no linked invoice. A
     * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
     * subscription renewal resumes payment on its order after stock becomes available. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.invoice_id.anyOf[2] (Value): null.
     * previous_attributes.is_on_payment_terms (Optional): boolean or null. Whether the order is on
     * payment terms: its invoice is issued, has a balance, and was due after the day it was
     * issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so
     * it changes without advancing the order's `version`. `false` for an order with no invoice, a
     * draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or
     * written off. previous_attributes.is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
     * order is on payment terms: its invoice is issued, has a balance, and was due after the day
     * it was issued. Fulfillment does not wait for payment while this is true. It follows the
     * invoice, so it changes without advancing the order's `version`. `false` for an order with no
     * invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
     * credited or written off. previous_attributes.is_on_payment_terms.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes} or null. Items the order sells, each with
     * its pricing, tax, and fulfillment quantities. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order
     * sells, each with its pricing, tax, and fulfillment quantities.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. Unique identifier for this order,
     * prefixed `ord_`. previous_attributes.order_id.anyOf[1] (Value): string. Unique identifier
     * for this order, prefixed `ord_`. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_number
     * (Optional): string or null. Human-readable order number for receipts and merchant reference.
     * previous_attributes.order_number.anyOf[1] (Value): string. Human-readable order number for
     * receipts and merchant reference. previous_attributes.order_number.anyOf[2] (Value): null.
     * previous_attributes.origin (Optional): string or null. How the order was created. invoice
     * means a Quick Pay invoice created the order; attaching an invoice to an existing order
     * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout",
     * "api", "subscription", "invoice". previous_attributes.origin.anyOf[1] (Value): string. How
     * the order was created. invoice means a Quick Pay invoice created the order; attaching an
     * invoice to an existing order preserves its origin. Value enum: "virtual_terminal",
     * "payment_link", "shop", "checkout", "api", "subscription", "invoice".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.paid_at (Optional):
     * string or null. When the current paid state began, including a final capture that releases
     * the remaining balance. A reversal that reopens the order clears this timestamp. `null` when
     * `payment_status` isn't `paid`, including an order whose balance was written off without
     * being paid. previous_attributes.paid_at.anyOf[1] (Value): string. When the current paid
     * state began, including a final capture that releases the remaining balance. A reversal that
     * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
     * including an order whose balance was written off without being paid. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value): null.
     * previous_attributes.payment_intent_ids (Optional): Array of string or null. IDs of the
     * payment intents created to collect this order.
     * previous_attributes.payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment
     * intents created to collect this order. previous_attributes.payment_intent_ids.anyOf[1][]
     * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_ids.anyOf[2] (Value): null.
     * previous_attributes.payment_intents (Optional): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
     * `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1] (Value):
     * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included
     * when `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1][]
     * (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
     * previous_attributes.payment_intents.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. Payment link that created
     * this order or started the subscription it renews. Absent for other orders. Filter GET
     * /v1/orders by payment_link_id to list a link's orders.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. Payment link that created this
     * order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders
     * by payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_status (Optional): string or null. Collection progress.
     * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
     * invoice write-off also completes collection without receiving the written-off amount. Value
     * enum: "unpaid", "partially_paid", "paid". previous_attributes.payment_status.anyOf[1]
     * (Value): string. Collection progress. Reversing a recorded invoice payment can move this
     * back to unpaid or partially_paid. An invoice write-off also completes collection without
     * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
     * previous_attributes.payment_status.anyOf[2] (Value): null.
     * previous_attributes.pending_order_edit_id (Optional): string or null. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials.
     * previous_attributes.pending_order_edit_id.anyOf[1] (Value): string. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials. Example:
     * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". previous_attributes.pending_order_edit_id.anyOf[2]
     * (Value): null. previous_attributes.placed_on_account_at (Optional): string or null. When the
     * buyer placed this order on account at checkout. Null when it was not placed on account.
     * previous_attributes.placed_on_account_at.anyOf[1] (Value): string. When the buyer placed
     * this order on account at checkout. Null when it was not placed on account. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.placed_on_account_at.anyOf[2] (Value): null.
     * previous_attributes.prepayment_order_id (Optional): string or null. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order.
     * previous_attributes.prepayment_order_id.anyOf[1] (Value): string. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.prepayment_order_id.anyOf[2] (Value):
     * null. previous_attributes.pricing_amounts (Optional): {@link
     * PricingAmountsPreviousAttributes} or null. The order's money totals: subtotal, discounts,
     * charges, tax, requested tip, and total. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null. previous_attributes.refund_ids
     * (Optional): Array of string or null. IDs of the refunds that name this order. This includes
     * refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`),
     * which never count toward `refund_status` or the order's refunded amounts.
     * previous_attributes.refund_ids.anyOf[1] (Value): Array of string. IDs of the refunds that
     * name this order. This includes refunds Flint makes to return a payment it couldn't accept
     * (`reason` `payment_returned`), which never count toward `refund_status` or the order's
     * refunded amounts. previous_attributes.refund_ids.anyOf[1][] (Value): string. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_ids.anyOf[2] (Value): null.
     * previous_attributes.refund_status (Optional): string or null. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.return_credit_settlements (Optional): Array of {@link
     * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
     * items the buyer returned, such as an exchange's replacement order. Included in
     * settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1]
     * (Value): Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
     * this order from items the buyer returned, such as an exchange's replacement order. Included
     * in settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1][]
     * (Value): {@link OrderReturnCreditSettlementPreviousAttributes}.
     * previous_attributes.return_credit_settlements.anyOf[2] (Value): null.
     * previous_attributes.return_resolution_id (Optional): string or null. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. previous_attributes.return_resolution_id.anyOf[1] (Value): string. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     * previous_attributes.return_resolution_id.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * OrderSettlementAmountsPreviousAttributes} or null. How much of the order has been paid,
     * refunded, credited, written off, and settled as tips, and what is still outstanding.
     * previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * OrderSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.shop_id (Optional): string or null. ID of the shop that
     * started checkout. previous_attributes.shop_id.anyOf[1] (Value): string. ID of the shop that
     * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     * previous_attributes.shop_id.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Whether the order still accepts changes and new payments. An order closed as
     * paid reopens if reversing a recorded invoice payment leaves an outstanding order balance.
     * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed
     * order. Value enum: "open", "closed". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the order still accepts changes and new payments. An order closed as paid reopens if
     * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
     * fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value
     * enum: "open", "closed". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.subscription (Optional): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes} or null. Subscription summary included when
     * `expand` names `subscription`; `null` when expanded and this order does not bill a
     * subscription. Present only when `expand` includes `subscription`; `null` when expanded and
     * there is no related subscription. previous_attributes.subscription.anyOf[1] (Value): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes}. previous_attributes.subscription.anyOf[2]
     * (Value): null. previous_attributes.subscription_cycle (Optional): integer or null. Charged
     * subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped
     * renewals do not advance the cycle. previous_attributes.subscription_cycle.anyOf[1] (Value):
     * integer. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
     * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
     * previous_attributes.subscription_cycle.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_changed_at (Optional): string or null. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it.
     * previous_attributes.subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     * previous_attributes.subscription_delivery_changed_at.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_number (Optional): integer or null. Position of
     * this delivery among the deliveries one charge paid for, starting at 2. Null when this is not
     * a prepaid delivery order. previous_attributes.subscription_delivery_number.anyOf[1] (Value):
     * integer. Position of this delivery among the deliveries one charge paid for, starting at 2.
     * Null when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
     * previous_attributes.subscription_delivery_number.anyOf[2] (Value): null.
     * previous_attributes.subscription_id (Optional): string or null. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM". previous_attributes.subscription_id.anyOf[2] (Value):
     * null. previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Plan summary included when
     * `expand` names `subscription_plan`; `null` when expanded and this order does not bill a
     * subscription plan. Present only when `expand` includes `subscription_plan`; `null` when
     * expanded and there is no related subscription plan.
     * previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV". previous_attributes.subscription_plan_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure
     * is allowed, and pay while open without an active attempt and with an outstanding balance or
     * payment-method setup available. Always present with merchant credentials. [] enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts now, independent of permissions.
     * Includes close when closure is allowed, and pay while open without an active attempt and
     * with an outstanding balance or payment-method setup available. Always present with merchant
     * credentials. [] enum: "close", "pay", "resolve_inventory_exception".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.tax (Optional): {@link OrderTaxPreviousAttributes} or
     * null. The order's tax state: whether tax is enabled, its status, location, exemption, and
     * per-jurisdiction rows. previous_attributes.tax.anyOf[1] (Value): {@link
     * OrderTaxPreviousAttributes}. previous_attributes.tax.anyOf[2] (Value): null.
     * previous_attributes.ticketed_event (Optional): {@link TicketedEventPreviousAttributes} or
     * null. Event and tickets this order sold through an event payment link. Absent on other
     * orders. previous_attributes.ticketed_event.anyOf[1] (Value): {@link
     * TicketedEventPreviousAttributes}. previous_attributes.ticketed_event.anyOf[2] (Value): null.
     * previous_attributes.tips (Optional): Array of {@link TipPreviousAttributes} or null. Tips on
     * the order, each with its requested, settled, and refunded amounts. A tip cleared before
     * payment stays listed as canceled. previous_attributes.tips.anyOf[1] (Value): Array of {@link
     * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and refunded
     * amounts. A tip cleared before payment stays listed as canceled.
     * previous_attributes.tips.anyOf[1][] (Value): {@link TipPreviousAttributes}.
     * previous_attributes.tips.anyOf[2] (Value): null. previous_attributes.updated_at (Optional):
     * string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Order version for optimistic concurrency. Send this value as
     * the expected version when changing the order. Increases with every change to the order.
     * Ignore an order webhook snapshot whose version is lower than one you have already applied.
     * previous_attributes.version.anyOf[1] (Value): integer. Order version for optimistic
     * concurrency. Send this value as the expected version when changing the order. Increases with
     * every change to the order. Ignore an order webhook snapshot whose version is lower than one
     * you have already applied. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`,
         * `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`,
         * `loyalty`.
         */
        "object": WebhookOrder;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. active_payment_review_id (Optional): string or
         * null. The earliest open or resolving payment review on this order's counted payments.
         * `null` when no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. active_payment_review_id.anyOf[1] (Value): string. The
         * earliest open or resolving payment review on this order's counted payments. `null` when
         * no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
         * active_payment_review_id.anyOf[2] (Value): null. authorization_amounts (Optional):
         * {@link OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and
         * still capturable on the order's payments. authorization_amounts.anyOf[1] (Value): {@link
         * OrderAuthorizationAmountsPreviousAttributes}. authorization_amounts.anyOf[2] (Value):
         * null. available_store_credit (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the
         * customer authorized to use store credit in this checkout. Available with the headless
         * checkout token for a merchant-named customer or a credential issued by checkout email
         * confirmation. Omitted when no credit is available. available_store_credit.anyOf[1]
         * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards
         * linked to the customer authorized to use store credit in this checkout. Available with
         * the headless checkout token for a merchant-named customer or a credential issued by
         * checkout email confirmation. Omitted when no credit is available.
         * available_store_credit.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. available_store_credit.anyOf[2] (Value):
         * null. buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes} or null.
         * Email and phone saved when payment started, from the pay request or checkout session.
         * After payment, Flint can fill an empty phone field on the linked customer and can also
         * fill an empty email field for checkout sessions. buyer_contact.anyOf[1] (Value): {@link
         * CheckoutBuyerContactPreviousAttributes}. buyer_contact.anyOf[2] (Value): null.
         * buyer_note (Optional): string or null. A note to the buyer. buyer_note.anyOf[1] (Value):
         * string. A note to the buyer. buyer_note.anyOf[2] (Value): null. charges (Optional):
         * Array of {@link OrderChargePreviousAttributes} or null. Charges added to the order, such
         * as delivery or service fees, each with its applied amount, tax, and refunded amount.
         * charges.anyOf[1] (Value): Array of {@link OrderChargePreviousAttributes}. Charges added
         * to the order, such as delivery or service fees, each with its applied amount, tax, and
         * refunded amount. charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
         * charges.anyOf[2] (Value): null. checkout_billing_contact (Optional): {@link
         * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles
         * for billing details supplied by its Checkout or embedded payment credential. Omitted for
         * buyer credentials and when no billing details were recorded.
         * checkout_billing_contact.anyOf[1] (Value): {@link
         * CheckoutBillingContactPreviousAttributes}. checkout_billing_contact.anyOf[2] (Value):
         * null. checkout_session_ids (Optional): Array of string or null. IDs of the checkout
         * sessions opened for this order. checkout_session_ids.anyOf[1] (Value): Array of string.
         * IDs of the checkout sessions opened for this order. checkout_session_ids.anyOf[1][]
         * (Value): string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". checkout_session_ids.anyOf[2]
         * (Value): null. client_reference (Optional): string or null. The reference the payment
         * link URL or resolve request carried, such as your user ID. `null` when none was sent or
         * checkout did not start from a payment link. Returned only to merchant credentials;
         * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not
         * proof of identity. Always present with merchant credentials. client_reference.anyOf[1]
         * (Value): string. The reference the payment link URL or resolve request carried, such as
         * your user ID. `null` when none was sent or checkout did not start from a payment link.
         * Returned only to merchant credentials; omitted for buyer credentials. Set by the buyer's
         * browser, so treat it as a claim, not proof of identity. Always present with merchant
         * credentials. minLength: 1. maxLength: 255. client_reference.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the order last closed. Present exactly when
         * status is closed. closed_at.anyOf[1] (Value): string. When the order last closed.
         * Present exactly when status is closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_reason (Optional):
         * string or null. Why the order closed. Present exactly when status is closed. Flint
         * returns other for an unrecognized reason and may add new values. Value enum:
         * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
         * "superseded", "return_resolution_canceled", "other". closed_reason.anyOf[1] (Value):
         * string. Why the order closed. Present exactly when status is closed. Flint returns other
         * for an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
         * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
         * "return_resolution_canceled", "other". closed_reason.anyOf[2] (Value): null.
         * closed_reason_message (Optional): string or null. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[1] (Value): string. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[2] (Value): null. created_at (Optional): string or null.
         * RFC3339 timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * custom_field_answers (Optional): Array of {@link CustomFieldAnswerPreviousAttributes} or
         * null. The buyer’s answers in question order. Flint records payment link answers when the
         * link is resolved and session-defined answers when payment starts. Each answer keeps the
         * field’s key, label, and type from that moment. Session-defined checkboxes appear even
         * when unchecked. Older payment link orders can instead have answers in metadata as
         * custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant
         * credentials; omitted for buyer credentials. Always present with merchant credentials.
         * custom_field_answers.anyOf[1] (Value): Array of {@link
         * CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
         * records payment link answers when the link is resolved and session-defined answers when
         * payment starts. Each answer keeps the field’s key, label, and type from that moment.
         * Session-defined checkboxes appear even when unchecked. Older payment link orders can
         * instead have answers in metadata as custom_field_<key>. Deleting the customer removes
         * the answers. Returned only to merchant credentials; omitted for buyer credentials.
         * Always present with merchant credentials. maxItems: 20. custom_field_answers.anyOf[1][]
         * (Value): {@link CustomFieldAnswerPreviousAttributes}. custom_field_answers.anyOf[2]
         * (Value): null. customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or
         * null. Customer summary included when `expand` names `customer`; `null` when expanded and
         * no customer is linked. Present only when `expand` includes `customer`; `null` when
         * expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. ID of the customer this order belongs to.
         * customer_id.anyOf[1] (Value): string. ID of the customer this order belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null.
         * deferred_promotions (Optional): Array of {@link DeferredPromotionPreviousAttributes} or
         * null. Promotions accepted at subscription signup. They attach when the subscription is
         * provisioned and first discount its first charged cycle. They do not discount this order
         * and are separate from discounts and order totals. Always present; empty when no
         * promotions are deferred. deferred_promotions.anyOf[1] (Value): Array of {@link
         * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
         * attach when the subscription is provisioned and first discount its first charged cycle.
         * They do not discount this order and are separate from discounts and order totals. Always
         * present; empty when no promotions are deferred. deferred_promotions.anyOf[1][] (Value):
         * {@link DeferredPromotionPreviousAttributes}. deferred_promotions.anyOf[2] (Value): null.
         * delivery (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method,
         * type and recipient of governing_delivery_selection_id. The address remains in
         * delivery_destination. Omitted when no shipment or local-delivery selection governs the
         * order. delivery.anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
         * delivery.anyOf[2] (Value): null. delivery_destination (Optional): {@link
         * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
         * destination committed for this order. Payment freezes this value; fulfillment recipient
         * changes do not replace it. Omitted for a checkout session credential that doesn't act
         * for the customer the buyer verified. delivery_destination.anyOf[1] (Value): {@link
         * OrderDeliveryDestinationPreviousAttributes}. delivery_destination.anyOf[2] (Value):
         * null. discounts (Optional): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
         * each with its amount, status, and the line items and charges it covers.
         * discounts.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each
         * with its amount, status, and the line items and charges it covers. discounts.anyOf[1][]
         * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. discounts.anyOf[2]
         * (Value): null. dispute_status (Optional): string or null. Aggregate dispute state across
         * the order's counted payment intents, excluding payment_returned. Always returned to
         * merchant credentials and omitted from buyer reads. Open states take precedence in this
         * order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
         * other. Otherwise the most severe closed state wins: lost, won, prevented,
         * inquiry_closed; none when no disputes count. List individual cases with GET
         * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
         * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
         * "needs_response", "under_review", "won", "lost", "prevented", "other".
         * dispute_status.anyOf[1] (Value): string. Aggregate dispute state across the order's
         * counted payment intents, excluding payment_returned. Always returned to merchant
         * credentials and omitted from buyer reads. Open states take precedence in this order:
         * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other.
         * Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none
         * when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}.
         * Always present with merchant credentials. Value enum: "none", "inquiry_needs_response",
         * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
         * "lost", "prevented", "other". dispute_status.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null.
         * fulfillment_status (Optional): string or null. Aggregate progress across the order's
         * fulfillment quantities. Units refunded before handoff are no longer required. Value
         * enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled", "not_applicable",
         * "closed". fulfillment_status.anyOf[1] (Value): string. Aggregate progress across the
         * order's fulfillment quantities. Units refunded before handoff are no longer required.
         * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
         * "not_applicable", "closed". fulfillment_status.anyOf[2] (Value): null. fulfillments
         * (Optional): Array of {@link FulfillmentPreviousAttributes} or null. Fulfillments created
         * for the order, each covering a set of its line items. fulfillments.anyOf[1] (Value):
         * Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for the order, each
         * covering a set of its line items. fulfillments.anyOf[1][] (Value): {@link
         * FulfillmentPreviousAttributes}. fulfillments.anyOf[2] (Value): null. gift_card_estimate
         * (Optional): {@link OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how
         * the order balance splits between gift cards and the payment processor.
         * gift_card_estimate.anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
         * gift_card_estimate.anyOf[2] (Value): null. gift_card_settlements (Optional): Array of
         * {@link OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions
         * applied to the order's payments. gift_card_settlements.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
         * order's payments. gift_card_settlements.anyOf[1][] (Value): {@link
         * OrderGiftCardSettlementPreviousAttributes}. gift_card_settlements.anyOf[2] (Value):
         * null. gift_card_tender_enabled (Optional): boolean or null. Whether gift cards can pay
         * for this order now. Gift cards pay only USD orders that still accept changes, are not
         * subscription purchases, and whose merchant has at least one gift card that is not closed
         * in this environment. Gift cards cannot fund gift card purchases; this is false when
         * those purchases leave no amount eligible for gift card tender. Recomputed on each read;
         * a spent but open card still counts. gift_card_tender_enabled.anyOf[1] (Value): boolean.
         * Whether gift cards can pay for this order now. Gift cards pay only USD orders that still
         * accept changes, are not subscription purchases, and whose merchant has at least one gift
         * card that is not closed in this environment. Gift cards cannot fund gift card purchases;
         * this is false when those purchases leave no amount eligible for gift card tender.
         * Recomputed on each read; a spent but open card still counts.
         * gift_card_tender_enabled.anyOf[2] (Value): null. gift_cards (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the
         * order, with each card's available balance. gift_cards.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order, with
         * each card's available balance. gift_cards.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. gift_cards.anyOf[2] (Value): null.
         * governing_delivery_selection_id (Optional): string or null. ID of the delivery selection
         * that governs this order, including pickup choices without a delivery destination: the
         * checkout's provisional selection before payment, and the selection a payment committed
         * after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no
         * selection governs the order. While set, change the destination through the delivery
         * selection. governing_delivery_selection_id.anyOf[1] (Value): string. ID of the delivery
         * selection that governs this order, including pickup choices without a delivery
         * destination: the checkout's provisional selection before payment, and the selection a
         * payment committed after. Read it with GET
         * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
         * order. While set, change the destination through the delivery selection. Example:
         * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". governing_delivery_selection_id.anyOf[2] (Value):
         * null. handover (Optional): Alternative shapes (see declared variants) or null. How the
         * buyer receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer
         * receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1].anyOf[1] (Value): {@link OrderHandoverPreviousAttributes}.
         * handover.anyOf[1].anyOf[2] (Value): object. handover.anyOf[1].anyOf[2].location_id
         * (Optional): string or null. Active location with a complete address where the buyer
         * receives the goods. Inventory and automatic tax use this location.
         * handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active location with a
         * complete address where the buyer receives the goods. Inventory and automatic tax use
         * this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. handover.anyOf[2]
         * (Value): null. has_unshipped_quantity (Optional): boolean or null. Whether any quantity
         * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
         * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or
         * local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed,
         * or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
         * fulfillments, and completed fulfillments count as handed over. Failed and no-show
         * fulfillments count only through quantity they release. This field is computed at read
         * time and is independent of payment status. has_unshipped_quantity.anyOf[1] (Value):
         * boolean. Whether any quantity is still waiting for handoff. True when fulfillment_status
         * is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
         * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
         * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count.
         * Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over.
         * Failed and no-show fulfillments count only through quantity they release. This field is
         * computed at read time and is independent of payment status.
         * has_unshipped_quantity.anyOf[2] (Value): null. internal_note (Optional): string or null.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[1] (Value): string.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[2] (Value): null.
         * inventory_exception_reason (Optional): string or null. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[1] (Value): string. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[2] (Value): null.
         * inventory_exception_resolution_message (Optional): string or null. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[1] (Value): string. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[2] (Value): null.
         * inventory_exception_status (Optional): string or null. Whether an inventory problem
         * after payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[1] (Value): string. Whether an inventory problem after
         * payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[2] (Value): null. inventory_reservation_id (Optional):
         * string or null. The reservation holding stock for this order, when one exists.
         * inventory_reservation_id.anyOf[1] (Value): string. The reservation holding stock for
         * this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * inventory_reservation_id.anyOf[2] (Value): null. inventory_routing_source (Optional):
         * {@link InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked
         * demand is routed. Required before an order containing tracked variants can hold stock.
         * inventory_routing_source.anyOf[1] (Value): {@link
         * InventoryRoutingSourcePreviousAttributes}. inventory_routing_source.anyOf[2] (Value):
         * null. invoice_id (Optional): string or null. The invoice associated with this order.
         * Null when the order has no linked invoice. A replacement invoice updates this ID.
         * Voiding an invoice preserves the link except when a subscription renewal resumes payment
         * on its order after stock becomes available. invoice_id.anyOf[1] (Value): string. The
         * invoice associated with this order. Null when the order has no linked invoice. A
         * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
         * subscription renewal resumes payment on its order after stock becomes available.
         * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null.
         * is_on_payment_terms (Optional): boolean or null. Whether the order is on payment terms:
         * its invoice is issued, has a balance, and was due after the day it was issued.
         * Fulfillment does not wait for payment while this is true. It follows the invoice, so it
         * changes without advancing the order's `version`. `false` for an order with no invoice, a
         * draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
         * credited or written off. is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
         * order is on payment terms: its invoice is issued, has a balance, and was due after the
         * day it was issued. Fulfillment does not wait for payment while this is true. It follows
         * the invoice, so it changes without advancing the order's `version`. `false` for an order
         * with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice
         * that is paid, credited or written off. is_on_payment_terms.anyOf[2] (Value): null.
         * line_items (Optional): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}
         * or null. Items the order sells, each with its pricing, tax, and fulfillment quantities.
         * line_items.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order sells, each with its
         * pricing, tax, and fulfillment quantities. line_items.anyOf[1][] (Value): {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. line_items.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. order_id (Optional): string or null.
         * Unique identifier for this order, prefixed `ord_`. order_id.anyOf[1] (Value): string.
         * Unique identifier for this order, prefixed `ord_`. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_number
         * (Optional): string or null. Human-readable order number for receipts and merchant
         * reference. order_number.anyOf[1] (Value): string. Human-readable order number for
         * receipts and merchant reference. order_number.anyOf[2] (Value): null. origin (Optional):
         * string or null. How the order was created. invoice means a Quick Pay invoice created the
         * order; attaching an invoice to an existing order preserves its origin. Value enum:
         * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
         * "invoice". origin.anyOf[1] (Value): string. How the order was created. invoice means a
         * Quick Pay invoice created the order; attaching an invoice to an existing order preserves
         * its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout", "api",
         * "subscription", "invoice". origin.anyOf[2] (Value): null. paid_at (Optional): string or
         * null. When the current paid state began, including a final capture that releases the
         * remaining balance. A reversal that reopens the order clears this timestamp. `null` when
         * `payment_status` isn't `paid`, including an order whose balance was written off without
         * being paid. paid_at.anyOf[1] (Value): string. When the current paid state began,
         * including a final capture that releases the remaining balance. A reversal that reopens
         * the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an
         * order whose balance was written off without being paid. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_intent_ids (Optional):
         * Array of string or null. IDs of the payment intents created to collect this order.
         * payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment intents created
         * to collect this order. payment_intent_ids.anyOf[1][] (Value): string. Example:
         * "pi_01KEZF7C00G8H9D509YEV22P7R". payment_intent_ids.anyOf[2] (Value): null.
         * payment_intents (Optional): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
         * `expand` names `payment_intents`. payment_intents.anyOf[1] (Value): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included when `expand`
         * names `payment_intents`. payment_intents.anyOf[1][] (Value): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. payment_intents.anyOf[2] (Value): null.
         * payment_link_id (Optional): string or null. Payment link that created this order or
         * started the subscription it renews. Absent for other orders. Filter GET /v1/orders by
         * payment_link_id to list a link's orders. payment_link_id.anyOf[1] (Value): string.
         * Payment link that created this order or started the subscription it renews. Absent for
         * other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_status
         * (Optional): string or null. Collection progress. Reversing a recorded invoice payment
         * can move this back to unpaid or partially_paid. An invoice write-off also completes
         * collection without receiving the written-off amount. Value enum: "unpaid",
         * "partially_paid", "paid". payment_status.anyOf[1] (Value): string. Collection progress.
         * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
         * invoice write-off also completes collection without receiving the written-off amount.
         * Value enum: "unpaid", "partially_paid", "paid". payment_status.anyOf[2] (Value): null.
         * pending_order_edit_id (Optional): string or null. The order edit waiting for its balance
         * payment. While it is set, the units that edit removes can't join a fulfillment and the
         * order refuses another edit. `null` when there is none. Omitted for buyer credentials.
         * Always present with merchant credentials. pending_order_edit_id.anyOf[1] (Value):
         * string. The order edit waiting for its balance payment. While it is set, the units that
         * edit removes can't join a fulfillment and the order refuses another edit. `null` when
         * there is none. Omitted for buyer credentials. Always present with merchant credentials.
         * Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A". pending_order_edit_id.anyOf[2] (Value): null.
         * placed_on_account_at (Optional): string or null. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account.
         * placed_on_account_at.anyOf[1] (Value): string. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". placed_on_account_at.anyOf[2] (Value): null. prepayment_order_id
         * (Optional): string or null. Order that paid for this prepaid delivery. Null when this is
         * not a prepaid delivery order. prepayment_order_id.anyOf[1] (Value): string. Order that
         * paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". prepayment_order_id.anyOf[2] (Value): null.
         * pricing_amounts (Optional): {@link PricingAmountsPreviousAttributes} or null. The
         * order's money totals: subtotal, discounts, charges, tax, requested tip, and total.
         * pricing_amounts.anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}.
         * pricing_amounts.anyOf[2] (Value): null. refund_ids (Optional): Array of string or null.
         * IDs of the refunds that name this order. This includes refunds Flint makes to return a
         * payment it couldn't accept (`reason` `payment_returned`), which never count toward
         * `refund_status` or the order's refunded amounts. refund_ids.anyOf[1] (Value): Array of
         * string. IDs of the refunds that name this order. This includes refunds Flint makes to
         * return a payment it couldn't accept (`reason` `payment_returned`), which never count
         * toward `refund_status` or the order's refunded amounts. refund_ids.anyOf[1][] (Value):
         * string. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refund_ids.anyOf[2] (Value): null.
         * refund_status (Optional): string or null. Refund progress for collected money. Refunds
         * with `reason` `payment_returned` return money the order never received and don't count.
         * Value enum: "none", "partially_refunded", "refunded". refund_status.anyOf[1] (Value):
         * string. Refund progress for collected money. Refunds with `reason` `payment_returned`
         * return money the order never received and don't count. Value enum: "none",
         * "partially_refunded", "refunded". refund_status.anyOf[2] (Value): null.
         * return_credit_settlements (Optional): Array of {@link
         * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1] (Value): Array of
         * {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1][] (Value): {@link
         * OrderReturnCreditSettlementPreviousAttributes}. return_credit_settlements.anyOf[2]
         * (Value): null. return_resolution_id (Optional): string or null. ID of the return
         * resolution that created this order as a replacement. Omitted for orders a return did not
         * create. return_resolution_id.anyOf[1] (Value): string. ID of the return resolution that
         * created this order as a replacement. Omitted for orders a return did not create.
         * Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". return_resolution_id.anyOf[2] (Value):
         * null. settlement_amounts (Optional): {@link OrderSettlementAmountsPreviousAttributes} or
         * null. How much of the order has been paid, refunded, credited, written off, and settled
         * as tips, and what is still outstanding. settlement_amounts.anyOf[1] (Value): {@link
         * OrderSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value): null.
         * shop_id (Optional): string or null. ID of the shop that started checkout.
         * shop_id.anyOf[1] (Value): string. ID of the shop that started checkout. Example:
         * "shop_01KEZF7C005VQBPV4FZHDZPAHE". shop_id.anyOf[2] (Value): null. status (Optional):
         * string or null. Whether the order still accepts changes and new payments. An order
         * closed as paid reopens if reversing a recorded invoice payment leaves an outstanding
         * order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits
         * continue on a closed order. Value enum: "open", "closed". status.anyOf[1] (Value):
         * string. Whether the order still accepts changes and new payments. An order closed as
         * paid reopens if reversing a recorded invoice payment leaves an outstanding order
         * balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on
         * a closed order. Value enum: "open", "closed". status.anyOf[2] (Value): null.
         * subscription (Optional): {@link ExpandedSubscriptionSummaryPreviousAttributes} or null.
         * Subscription summary included when `expand` names `subscription`; `null` when expanded
         * and this order does not bill a subscription. Present only when `expand` includes
         * `subscription`; `null` when expanded and there is no related subscription.
         * subscription.anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}.
         * subscription.anyOf[2] (Value): null. subscription_cycle (Optional): integer or null.
         * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries
         * and skipped renewals do not advance the cycle. subscription_cycle.anyOf[1] (Value):
         * integer. Charged subscription cycle associated with this order. Signup is cycle 1;
         * unpaid retries and skipped renewals do not advance the cycle. Format: uint64. minimum:
         * 0. subscription_cycle.anyOf[2] (Value): null. subscription_delivery_changed_at
         * (Optional): string or null. Time the subscriber changed delivery after this paid renewal
         * was prepared. The order keeps its committed destination until you correct it or refund
         * and replace it. subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
         * subscriber changed delivery after this paid renewal was prepared. The order keeps its
         * committed destination until you correct it or refund and replace it. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". subscription_delivery_changed_at.anyOf[2] (Value):
         * null. subscription_delivery_number (Optional): integer or null. Position of this
         * delivery among the deliveries one charge paid for, starting at 2. Null when this is not
         * a prepaid delivery order. subscription_delivery_number.anyOf[1] (Value): integer.
         * Position of this delivery among the deliveries one charge paid for, starting at 2. Null
         * when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
         * subscription_delivery_number.anyOf[2] (Value): null. subscription_id (Optional): string
         * or null. ID of the subscription this order bills. Absent on an order that isn't from a
         * subscription. subscription_id.anyOf[1] (Value): string. ID of the subscription this
         * order bills. Absent on an order that isn't from a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes}
         * or null. Plan summary included when `expand` names `subscription_plan`; `null` when
         * expanded and this order does not bill a subscription plan. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. ID of the subscription plan this
         * order bills. Absent on an order that isn't from a subscription.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan this order
         * bills. Absent on an order that isn't from a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * now, independent of permissions. Includes close when closure is allowed, and pay while
         * open without an active attempt and with an outstanding balance or payment-method setup
         * available. Always present with merchant credentials. [] enum: "close", "pay",
         * "resolve_inventory_exception". supported_actions.anyOf[1] (Value): Array of string.
         * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
         * closure is allowed, and pay while open without an active attempt and with an outstanding
         * balance or payment-method setup available. Always present with merchant credentials. []
         * enum: "close", "pay", "resolve_inventory_exception". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "close", "pay", "resolve_inventory_exception".
         * supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * OrderTaxPreviousAttributes} or null. The order's tax state: whether tax is enabled, its
         * status, location, exemption, and per-jurisdiction rows. tax.anyOf[1] (Value): {@link
         * OrderTaxPreviousAttributes}. tax.anyOf[2] (Value): null. ticketed_event (Optional):
         * {@link TicketedEventPreviousAttributes} or null. Event and tickets this order sold
         * through an event payment link. Absent on other orders. ticketed_event.anyOf[1] (Value):
         * {@link TicketedEventPreviousAttributes}. ticketed_event.anyOf[2] (Value): null. tips
         * (Optional): Array of {@link TipPreviousAttributes} or null. Tips on the order, each with
         * its requested, settled, and refunded amounts. A tip cleared before payment stays listed
         * as canceled. tips.anyOf[1] (Value): Array of {@link TipPreviousAttributes}. Tips on the
         * order, each with its requested, settled, and refunded amounts. A tip cleared before
         * payment stays listed as canceled. tips.anyOf[1][] (Value): {@link
         * TipPreviousAttributes}. tips.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Order version for optimistic concurrency. Send this value
         * as the expected version when changing the order. Increases with every change to the
         * order. Ignore an order webhook snapshot whose version is lower than one you have already
         * applied. version.anyOf[1] (Value): integer. Order version for optimistic concurrency.
         * Send this value as the expected version when changing the order. Increases with every
         * change to the order. Ignore an order webhook snapshot whose version is lower than one
         * you have already applied. Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The earliest open or resolving payment review on this order's counted payments.
             * `null` when no review is open or resolving. List reviews with GET
             * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always
             * present with merchant credentials. anyOf[1] (Value): string. The earliest open or
             * resolving payment review on this order's counted payments. `null` when no review is
             * open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open.
             * Omitted for buyer credentials. Always present with merchant credentials. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "active_payment_review_id"?: ((string) | (null));
            /**
             * The amounts authorized and still capturable on the order's payments. anyOf[1]
             * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            /**
             * Spendable cards linked to the customer authorized to use store credit in this
             * checkout. Available with the headless checkout token for a merchant-named customer
             * or a credential issued by checkout email confirmation. Omitted when no credit is
             * available. anyOf[1] (Value): Array of {@link
             * OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the customer
             * authorized to use store credit in this checkout. Available with the headless
             * checkout token for a merchant-named customer or a credential issued by checkout
             * email confirmation. Omitted when no credit is available. anyOf[1][] (Value): {@link
             * OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * Email and phone saved when payment started, from the pay request or checkout
             * session. After payment, Flint can fill an empty phone field on the linked customer
             * and can also fill an empty email field for checkout sessions. anyOf[1] (Value):
             * {@link CheckoutBuyerContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            /**
             * A note to the buyer. anyOf[1] (Value): string. A note to the buyer. anyOf[2]
             * (Value): null.
             */
            "buyer_note"?: ((string) | (null));
            /**
             * Charges added to the order, such as delivery or service fees, each with its applied
             * amount, tax, and refunded amount. anyOf[1] (Value): Array of {@link
             * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or
             * service fees, each with its applied amount, tax, and refunded amount. anyOf[1][]
             * (Value): {@link OrderChargePreviousAttributes}. anyOf[2] (Value): null.
             */
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            /**
             * Read the order after payment settles for billing details supplied by its Checkout or
             * embedded payment credential. Omitted for buyer credentials and when no billing
             * details were recorded. anyOf[1] (Value): {@link
             * CheckoutBillingContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            /**
             * IDs of the checkout sessions opened for this order. anyOf[1] (Value): Array of
             * string. IDs of the checkout sessions opened for this order. anyOf[1][] (Value):
             * string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_ids"?: ((Array<string>) | (null));
            /**
             * The reference the payment link URL or resolve request carried, such as your user ID.
             * `null` when none was sent or checkout did not start from a payment link. Returned
             * only to merchant credentials; omitted for buyer credentials. Set by the buyer's
             * browser, so treat it as a claim, not proof of identity. Always present with merchant
             * credentials. anyOf[1] (Value): string. The reference the payment link URL or resolve
             * request carried, such as your user ID. `null` when none was sent or checkout did not
             * start from a payment link. Returned only to merchant credentials; omitted for buyer
             * credentials. Set by the buyer's browser, so treat it as a claim, not proof of
             * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * When the order last closed. Present exactly when status is closed. anyOf[1] (Value):
             * string. When the order last closed. Present exactly when status is closed. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * Why the order closed. Present exactly when status is closed. Flint returns other for
             * an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[1] (Value): string. Why the order
             * closed. Present exactly when status is closed. Flint returns other for an
             * unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[2] (Value): null.
             */
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The caller note supplied when closing the order. System closures leave it absent. It
             * is not shown to the buyer. anyOf[1] (Value): string. The caller note supplied when
             * closing the order. System closures leave it absent. It is not shown to the buyer.
             * anyOf[2] (Value): null.
             */
            "closed_reason_message"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): Array of {@link CustomFieldAnswerPreviousAttributes}.
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. maxItems: 20. anyOf[1][] (Value): {@link
             * CustomFieldAnswerPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            /**
             * Customer summary included when `expand` names `customer`; `null` when expanded and
             * no customer is linked. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer this order belongs to. anyOf[1] (Value): string. ID of the
             * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Promotions accepted at subscription signup. They attach when the subscription is
             * provisioned and first discount its first charged cycle. They do not discount this
             * order and are separate from discounts and order totals. Always present; empty when
             * no promotions are deferred. anyOf[1] (Value): Array of {@link
             * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup.
             * They attach when the subscription is provisioned and first discount its first
             * charged cycle. They do not discount this order and are separate from discounts and
             * order totals. Always present; empty when no promotions are deferred. anyOf[1][]
             * (Value): {@link DeferredPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            /**
             * Method, type and recipient of governing_delivery_selection_id. The address remains
             * in delivery_destination. Omitted when no shipment or local-delivery selection
             * governs the order. anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            /**
             * The shipment or local-delivery destination committed for this order. Payment freezes
             * this value; fulfillment recipient changes do not replace it. Omitted for a checkout
             * session credential that doesn't act for the customer the buyer verified. anyOf[1]
             * (Value): {@link OrderDeliveryDestinationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            /**
             * Discounts applied to the order, each with its amount, status, and the line items and
             * charges it covers. anyOf[1] (Value): Array of {@link
             * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order,
             * each with its amount, status, and the line items and charges it covers. anyOf[1][]
             * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            /**
             * Aggregate dispute state across the order's counted payment intents, excluding
             * payment_returned. Always returned to merchant credentials and omitted from buyer
             * reads. Open states take precedence in this order: needs_response, under_review,
             * inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe
             * closed state wins: lost, won, prevented, inquiry_closed; none when no disputes
             * count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
             * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
             * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
             * "lost", "prevented", "other". anyOf[1] (Value): string. Aggregate dispute state
             * across the order's counted payment intents, excluding payment_returned. Always
             * returned to merchant credentials and omitted from buyer reads. Open states take
             * precedence in this order: needs_response, under_review, inquiry_needs_response,
             * inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won,
             * prevented, inquiry_closed; none when no disputes count. List individual cases with
             * GET /v1/disputes?order_id={order_id}. Always present with merchant credentials.
             * Value enum: "none", "inquiry_needs_response", "inquiry_under_review",
             * "inquiry_closed", "needs_response", "under_review", "won", "lost", "prevented",
             * "other". anyOf[2] (Value): null.
             */
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[1] (Value): string.
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[2] (Value): null.
             */
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            /**
             * Fulfillments created for the order, each covering a set of its line items. anyOf[1]
             * (Value): Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for
             * the order, each covering a set of its line items. anyOf[1][] (Value): {@link
             * FulfillmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            /**
             * An estimate of how the order balance splits between gift cards and the payment
             * processor. anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            /**
             * The gift card redemptions applied to the order's payments. anyOf[1] (Value): Array
             * of {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions
             * applied to the order's payments. anyOf[1][] (Value): {@link
             * OrderGiftCardSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            /**
             * Whether gift cards can pay for this order now. Gift cards pay only USD orders that
             * still accept changes, are not subscription purchases, and whose merchant has at
             * least one gift card that is not closed in this environment. Gift cards cannot fund
             * gift card purchases; this is false when those purchases leave no amount eligible for
             * gift card tender. Recomputed on each read; a spent but open card still counts.
             * anyOf[1] (Value): boolean. Whether gift cards can pay for this order now. Gift cards
             * pay only USD orders that still accept changes, are not subscription purchases, and
             * whose merchant has at least one gift card that is not closed in this environment.
             * Gift cards cannot fund gift card purchases; this is false when those purchases leave
             * no amount eligible for gift card tender. Recomputed on each read; a spent but open
             * card still counts. anyOf[2] (Value): null.
             */
            "gift_card_tender_enabled"?: ((boolean) | (null));
            /**
             * Gift cards available to pay the order, with each card's available balance. anyOf[1]
             * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards
             * available to pay the order, with each card's available balance. anyOf[1][] (Value):
             * {@link OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * ID of the delivery selection that governs this order, including pickup choices
             * without a delivery destination: the checkout's provisional selection before payment,
             * and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. anyOf[1]
             * (Value): string. ID of the delivery selection that governs this order, including
             * pickup choices without a delivery destination: the checkout's provisional selection
             * before payment, and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. Example:
             * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". anyOf[2] (Value): null.
             */
            "governing_delivery_selection_id"?: ((string) | (null));
            /**
             * How the buyer receives goods at a location in place of a delivery selection. Payment
             * records a completed carry-out or creates an open pickup. Absent without a handover.
             * anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer receives
             * goods at a location in place of a delivery selection. Payment records a completed
             * carry-out or creates an open pickup. Absent without a handover. anyOf[1].anyOf[1]
             * (Value): {@link OrderHandoverPreviousAttributes}. anyOf[1].anyOf[2] (Value): object.
             * anyOf[1].anyOf[2].location_id (Optional): string or null. Active location with a
             * complete address where the buyer receives the goods. Inventory and automatic tax use
             * this location. anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
             * location with a complete address where the buyer receives the goods. Inventory and
             * automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             * anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                /**
                 * Active location with a complete address where the buyer receives the goods.
                 * Inventory and automatic tax use this location. anyOf[1] (Value): string. Active
                 * location with a complete address where the buyer receives the goods. Inventory
                 * and automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
                 * anyOf[2] (Value): null.
                 */
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            /**
             * Whether any quantity is still waiting for handoff. True when fulfillment_status is
             * not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
             * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
             * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still
             * count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
             * handed over. Failed and no-show fulfillments count only through quantity they
             * release. This field is computed at read time and is independent of payment status.
             * anyOf[1] (Value): boolean. Whether any quantity is still waiting for handoff. True
             * when fulfillment_status is not_fulfilled or partially_fulfilled and the order has
             * unassigned quantity or a shipment, pickup, or local delivery in pending, accepted,
             * scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and
             * local deliveries still count. Ready pickups, dispatched fulfillments, and completed
             * fulfillments count as handed over. Failed and no-show fulfillments count only
             * through quantity they release. This field is computed at read time and is
             * independent of payment status. anyOf[2] (Value): null.
             */
            "has_unshipped_quantity"?: ((boolean) | (null));
            /**
             * A note for your team. Buyer reads leave it out. anyOf[1] (Value): string. A note for
             * your team. Buyer reads leave it out. anyOf[2] (Value): null.
             */
            "internal_note"?: ((string) | (null));
            /**
             * Why inventory could not be committed after payment. The cause remains after
             * resolution. Omitted when no reason was recorded. Unrecognized reasons are returned
             * as other; new values may be added. Value enum: "inventory_deduction_failed",
             * "inventory_handoff_failed", "auto_refund_required", "auto_refund_failed",
             * "policy_resolution_failed", "other". anyOf[1] (Value): string. Why inventory could
             * not be committed after payment. The cause remains after resolution. Omitted when no
             * reason was recorded. Unrecognized reasons are returned as other; new values may be
             * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
             * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
             * anyOf[2] (Value): null.
             */
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The merchant note supplied when resolving the inventory exception. It is not shown
             * to the buyer. anyOf[1] (Value): string. The merchant note supplied when resolving
             * the inventory exception. It is not shown to the buyer. anyOf[2] (Value): null.
             */
            "inventory_exception_resolution_message"?: ((string) | (null));
            /**
             * Whether an inventory problem after payment needs attention. Value enum:
             * "paid_inventory_failed", "resolved". anyOf[1] (Value): string. Whether an inventory
             * problem after payment needs attention. Value enum: "paid_inventory_failed",
             * "resolved". anyOf[2] (Value): null.
             */
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            /**
             * The reservation holding stock for this order, when one exists. anyOf[1] (Value):
             * string. The reservation holding stock for this order, when one exists. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * Where this order's tracked demand is routed. Required before an order containing
             * tracked variants can hold stock. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * The invoice associated with this order. Null when the order has no linked invoice. A
             * replacement invoice updates this ID. Voiding an invoice preserves the link except
             * when a subscription renewal resumes payment on its order after stock becomes
             * available. anyOf[1] (Value): string. The invoice associated with this order. Null
             * when the order has no linked invoice. A replacement invoice updates this ID. Voiding
             * an invoice preserves the link except when a subscription renewal resumes payment on
             * its order after stock becomes available. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             * anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Whether the order is on payment terms: its invoice is issued, has a balance, and was
             * due after the day it was issued. Fulfillment does not wait for payment while this is
             * true. It follows the invoice, so it changes without advancing the order's `version`.
             * `false` for an order with no invoice, a draft or voided invoice, an invoice due on
             * receipt, and an invoice that is paid, credited or written off. anyOf[1] (Value):
             * boolean. Whether the order is on payment terms: its invoice is issued, has a
             * balance, and was due after the day it was issued. Fulfillment does not wait for
             * payment while this is true. It follows the invoice, so it changes without advancing
             * the order's `version`. `false` for an order with no invoice, a draft or voided
             * invoice, an invoice due on receipt, and an invoice that is paid, credited or written
             * off. anyOf[2] (Value): null.
             */
            "is_on_payment_terms"?: ((boolean) | (null));
            /**
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1] (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}.
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1][] (Value): {@link WebhookSnapshotOrderLineItemPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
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
             * Unique identifier for this order, prefixed `ord_`. anyOf[1] (Value): string. Unique
             * identifier for this order, prefixed `ord_`. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Human-readable order number for receipts and merchant reference. anyOf[1] (Value):
             * string. Human-readable order number for receipts and merchant reference. anyOf[2]
             * (Value): null.
             */
            "order_number"?: ((string) | (null));
            /**
             * How the order was created. invoice means a Quick Pay invoice created the order;
             * attaching an invoice to an existing order preserves its origin. Value enum:
             * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
             * "invoice". anyOf[1] (Value): string. How the order was created. invoice means a
             * Quick Pay invoice created the order; attaching an invoice to an existing order
             * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop",
             * "checkout", "api", "subscription", "invoice". anyOf[2] (Value): null.
             */
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            /**
             * When the current paid state began, including a final capture that releases the
             * remaining balance. A reversal that reopens the order clears this timestamp. `null`
             * when `payment_status` isn't `paid`, including an order whose balance was written off
             * without being paid. anyOf[1] (Value): string. When the current paid state began,
             * including a final capture that releases the remaining balance. A reversal that
             * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
             * including an order whose balance was written off without being paid. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * IDs of the payment intents created to collect this order. anyOf[1] (Value): Array of
             * string. IDs of the payment intents created to collect this order. anyOf[1][]
             * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
             */
            "payment_intent_ids"?: ((Array<string>) | (null));
            /**
             * Payment intents included when `expand` names `payment_intents`. anyOf[1] (Value):
             * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents
             * included when `expand` names `payment_intents`. anyOf[1][] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            /**
             * Payment link that created this order or started the subscription it renews. Absent
             * for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders.
             * anyOf[1] (Value): string. Payment link that created this order or started the
             * subscription it renews. Absent for other orders. Filter GET /v1/orders by
             * payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
             * anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Collection progress. Reversing a recorded invoice payment can move this back to
             * unpaid or partially_paid. An invoice write-off also completes collection without
             * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
             * anyOf[1] (Value): string. Collection progress. Reversing a recorded invoice payment
             * can move this back to unpaid or partially_paid. An invoice write-off also completes
             * collection without receiving the written-off amount. Value enum: "unpaid",
             * "partially_paid", "paid". anyOf[2] (Value): null.
             */
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            /**
             * The order edit waiting for its balance payment. While it is set, the units that edit
             * removes can't join a fulfillment and the order refuses another edit. `null` when
             * there is none. Omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): string. The order edit waiting for its balance
             * payment. While it is set, the units that edit removes can't join a fulfillment and
             * the order refuses another edit. `null` when there is none. Omitted for buyer
             * credentials. Always present with merchant credentials. Example:
             * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". anyOf[2] (Value): null.
             */
            "pending_order_edit_id"?: ((string) | (null));
            /**
             * When the buyer placed this order on account at checkout. Null when it was not placed
             * on account. anyOf[1] (Value): string. When the buyer placed this order on account at
             * checkout. Null when it was not placed on account. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "placed_on_account_at"?: ((string) | (null));
            /**
             * Order that paid for this prepaid delivery. Null when this is not a prepaid delivery
             * order. anyOf[1] (Value): string. Order that paid for this prepaid delivery. Null
             * when this is not a prepaid delivery order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "prepayment_order_id"?: ((string) | (null));
            /**
             * The order's money totals: subtotal, discounts, charges, tax, requested tip, and
             * total. anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1] (Value): Array of string.
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1][] (Value): string.
             * Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
             */
            "refund_ids"?: ((Array<string>) | (null));
            /**
             * Refund progress for collected money. Refunds with `reason` `payment_returned` return
             * money the order never received and don't count. Value enum: "none",
             * "partially_refunded", "refunded". anyOf[1] (Value): string. Refund progress for
             * collected money. Refunds with `reason` `payment_returned` return money the order
             * never received and don't count. Value enum: "none", "partially_refunded",
             * "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Value applied to this order from items the buyer returned, such as an exchange's
             * replacement order. Included in settlement_amounts.paid_money. anyOf[1] (Value):
             * Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
             * this order from items the buyer returned, such as an exchange's replacement order.
             * Included in settlement_amounts.paid_money. anyOf[1][] (Value): {@link
             * OrderReturnCreditSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            /**
             * ID of the return resolution that created this order as a replacement. Omitted for
             * orders a return did not create. anyOf[1] (Value): string. ID of the return
             * resolution that created this order as a replacement. Omitted for orders a return did
             * not create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". anyOf[2] (Value): null.
             */
            "return_resolution_id"?: ((string) | (null));
            /**
             * How much of the order has been paid, refunded, credited, written off, and settled as
             * tips, and what is still outstanding. anyOf[1] (Value): {@link
             * OrderSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            /**
             * ID of the shop that started checkout. anyOf[1] (Value): string. ID of the shop that
             * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". anyOf[2] (Value):
             * null.
             */
            "shop_id"?: ((string) | (null));
            /**
             * Whether the order still accepts changes and new payments. An order closed as paid
             * reopens if reversing a recorded invoice payment leaves an outstanding order balance.
             * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a
             * closed order. Value enum: "open", "closed". anyOf[1] (Value): string. Whether the
             * order still accepts changes and new payments. An order closed as paid reopens if
             * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
             * fulfillment, disputes, returns, and metadata or note edits continue on a closed
             * order. Value enum: "open", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "closed" | (string & {})) | (null));
            /**
             * Subscription summary included when `expand` names `subscription`; `null` when
             * expanded and this order does not bill a subscription. Present only when `expand`
             * includes `subscription`; `null` when expanded and there is no related subscription.
             * anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            /**
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. anyOf[1] (Value): integer.
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "subscription_cycle"?: ((number) | (null));
            /**
             * Time the subscriber changed delivery after this paid renewal was prepared. The order
             * keeps its committed destination until you correct it or refund and replace it.
             * anyOf[1] (Value): string. Time the subscriber changed delivery after this paid
             * renewal was prepared. The order keeps its committed destination until you correct it
             * or refund and replace it. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_changed_at"?: ((string) | (null));
            /**
             * Position of this delivery among the deliveries one charge paid for, starting at 2.
             * Null when this is not a prepaid delivery order. anyOf[1] (Value): integer. Position
             * of this delivery among the deliveries one charge paid for, starting at 2. Null when
             * this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_number"?: ((number) | (null));
            /**
             * ID of the subscription this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription this order bills.
             * Absent on an order that isn't from a subscription. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Plan summary included when `expand` names `subscription_plan`; `null` when expanded
             * and this order does not bill a subscription plan. Present only when `expand`
             * includes `subscription_plan`; `null` when expanded and there is no related
             * subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * ID of the subscription plan this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription plan this order
             * bills. Absent on an order that isn't from a subscription. Example:
             * "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
             * closure is allowed, and pay while open without an active attempt and with an
             * outstanding balance or payment-method setup available. Always present with merchant
             * credentials. [] enum: "close", "pay", "resolve_inventory_exception". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts now, independent of
             * permissions. Includes close when closure is allowed, and pay while open without an
             * active attempt and with an outstanding balance or payment-method setup available.
             * Always present with merchant credentials. [] enum: "close", "pay",
             * "resolve_inventory_exception". anyOf[1][] (Value): string. Value enum: "close",
             * "pay", "resolve_inventory_exception". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            /**
             * The order's tax state: whether tax is enabled, its status, location, exemption, and
             * per-jurisdiction rows. anyOf[1] (Value): {@link OrderTaxPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            /**
             * Event and tickets this order sold through an event payment link. Absent on other
             * orders. anyOf[1] (Value): {@link TicketedEventPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            /**
             * Tips on the order, each with its requested, settled, and refunded amounts. A tip
             * cleared before payment stays listed as canceled. anyOf[1] (Value): Array of {@link
             * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and
             * refunded amounts. A tip cleared before payment stays listed as canceled. anyOf[1][]
             * (Value): {@link TipPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Order version for optimistic concurrency. Send this value as the expected version
             * when changing the order. Increases with every change to the order. Ignore an order
             * webhook snapshot whose version is lower than one you have already applied. anyOf[1]
             * (Value): integer. Order version for optimistic concurrency. Send this value as the
             * expected version when changing the order. Increases with every change to the order.
             * Ignore an order webhook snapshot whose version is lower than one you have already
             * applied. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "order.partially_paid". */
    "event_type"?: "order.partially_paid";
});
export type OrderPartiallyRefundedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookOrder;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "active_payment_review_id"?: ((string) | (null));
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            "buyer_note"?: ((string) | (null));
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            "checkout_session_ids"?: ((Array<string>) | (null));
            "client_reference"?: ((string) | (null));
            "closed_at"?: ((string) | (null));
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            "closed_reason_message"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            "external_reference_id"?: ((string) | (null));
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            "gift_card_tender_enabled"?: ((boolean) | (null));
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "governing_delivery_selection_id"?: ((string) | (null));
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            "has_unshipped_quantity"?: ((boolean) | (null));
            "internal_note"?: ((string) | (null));
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            "inventory_exception_resolution_message"?: ((string) | (null));
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "is_on_payment_terms"?: ((boolean) | (null));
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order_id"?: ((string) | (null));
            "order_number"?: ((string) | (null));
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            "paid_at"?: ((string) | (null));
            "payment_intent_ids"?: ((Array<string>) | (null));
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            "pending_order_edit_id"?: ((string) | (null));
            "placed_on_account_at"?: ((string) | (null));
            "prepayment_order_id"?: ((string) | (null));
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            "refund_ids"?: ((Array<string>) | (null));
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            "return_resolution_id"?: ((string) | (null));
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            "shop_id"?: ((string) | (null));
            "status"?: (("open" | "closed" | (string & {})) | (null));
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            "subscription_cycle"?: ((number) | (null));
            "subscription_delivery_changed_at"?: ((string) | (null));
            "subscription_delivery_number"?: ((number) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "order.partially_refunded";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookOrder;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "active_payment_review_id"?: ((string) | (null));
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            "buyer_note"?: ((string) | (null));
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            "checkout_session_ids"?: ((Array<string>) | (null));
            "client_reference"?: ((string) | (null));
            "closed_at"?: ((string) | (null));
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            "closed_reason_message"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            "external_reference_id"?: ((string) | (null));
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            "gift_card_tender_enabled"?: ((boolean) | (null));
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "governing_delivery_selection_id"?: ((string) | (null));
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            "has_unshipped_quantity"?: ((boolean) | (null));
            "internal_note"?: ((string) | (null));
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            "inventory_exception_resolution_message"?: ((string) | (null));
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "is_on_payment_terms"?: ((boolean) | (null));
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order_id"?: ((string) | (null));
            "order_number"?: ((string) | (null));
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            "paid_at"?: ((string) | (null));
            "payment_intent_ids"?: ((Array<string>) | (null));
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            "pending_order_edit_id"?: ((string) | (null));
            "placed_on_account_at"?: ((string) | (null));
            "prepayment_order_id"?: ((string) | (null));
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            "refund_ids"?: ((Array<string>) | (null));
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            "return_resolution_id"?: ((string) | (null));
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            "shop_id"?: ((string) | (null));
            "status"?: (("open" | "closed" | (string & {})) | (null));
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            "subscription_cycle"?: ((number) | (null));
            "subscription_delivery_changed_at"?: ((string) | (null));
            "subscription_delivery_number"?: ((number) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "order.partially_refunded";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "order.partially_refunded";
});
/**
 * The `order.partially_refunded` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type OrderPartiallyRefundedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookOrder}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`,
     * `setup_collection`, `invoice`, `loyalty`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.active_payment_review_id (Optional): string or
     * null. The earliest open or resolving payment review on this order's counted payments. `null`
     * when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. previous_attributes.active_payment_review_id.anyOf[1] (Value):
     * string. The earliest open or resolving payment review on this order's counted payments.
     * `null` when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     * previous_attributes.active_payment_review_id.anyOf[2] (Value): null.
     * previous_attributes.authorization_amounts (Optional): {@link
     * OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and still
     * capturable on the order's payments. previous_attributes.authorization_amounts.anyOf[1]
     * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}.
     * previous_attributes.authorization_amounts.anyOf[2] (Value): null.
     * previous_attributes.available_store_credit (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the customer
     * authorized to use store credit in this checkout. Available with the headless checkout token
     * for a merchant-named customer or a credential issued by checkout email confirmation. Omitted
     * when no credit is available. previous_attributes.available_store_credit.anyOf[1] (Value):
     * Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the
     * customer authorized to use store credit in this checkout. Available with the headless
     * checkout token for a merchant-named customer or a credential issued by checkout email
     * confirmation. Omitted when no credit is available.
     * previous_attributes.available_store_credit.anyOf[1][] (Value): {@link
     * OrderGiftCardSelectionPreviousAttributes}.
     * previous_attributes.available_store_credit.anyOf[2] (Value): null.
     * previous_attributes.buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes}
     * or null. Email and phone saved when payment started, from the pay request or checkout
     * session. After payment, Flint can fill an empty phone field on the linked customer and can
     * also fill an empty email field for checkout sessions.
     * previous_attributes.buyer_contact.anyOf[1] (Value): {@link
     * CheckoutBuyerContactPreviousAttributes}. previous_attributes.buyer_contact.anyOf[2] (Value):
     * null. previous_attributes.buyer_note (Optional): string or null. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[1] (Value): string. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[2] (Value): null. previous_attributes.charges
     * (Optional): Array of {@link OrderChargePreviousAttributes} or null. Charges added to the
     * order, such as delivery or service fees, each with its applied amount, tax, and refunded
     * amount. previous_attributes.charges.anyOf[1] (Value): Array of {@link
     * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or service
     * fees, each with its applied amount, tax, and refunded amount.
     * previous_attributes.charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
     * previous_attributes.charges.anyOf[2] (Value): null.
     * previous_attributes.checkout_billing_contact (Optional): {@link
     * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles for
     * billing details supplied by its Checkout or embedded payment credential. Omitted for buyer
     * credentials and when no billing details were recorded.
     * previous_attributes.checkout_billing_contact.anyOf[1] (Value): {@link
     * CheckoutBillingContactPreviousAttributes}.
     * previous_attributes.checkout_billing_contact.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_ids (Optional): Array of string or null. IDs of the
     * checkout sessions opened for this order. previous_attributes.checkout_session_ids.anyOf[1]
     * (Value): Array of string. IDs of the checkout sessions opened for this order.
     * previous_attributes.checkout_session_ids.anyOf[1][] (Value): string. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_ids.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The reference the
     * payment link URL or resolve request carried, such as your user ID. `null` when none was sent
     * or checkout did not start from a payment link. Returned only to merchant credentials;
     * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof
     * of identity. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The reference the payment
     * link URL or resolve request carried, such as your user ID. `null` when none was sent or
     * checkout did not start from a payment link. Returned only to merchant credentials; omitted
     * for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof of
     * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
     * previous_attributes.client_reference.anyOf[2] (Value): null. previous_attributes.closed_at
     * (Optional): string or null. When the order last closed. Present exactly when status is
     * closed. previous_attributes.closed_at.anyOf[1] (Value): string. When the order last closed.
     * Present exactly when status is closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.closed_at.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. Why the order closed. Present exactly when status is closed.
     * Flint returns other for an unrecognized reason and may add new values. Value enum:
     * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
     * "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[1] (Value): string. Why the order closed. Present
     * exactly when status is closed. Flint returns other for an unrecognized reason and may add
     * new values. Value enum: "invoice_voided", "paid", "closed_by_merchant", "checkout_expired",
     * "written_off", "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[2] (Value): null.
     * previous_attributes.closed_reason_message (Optional): string or null. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[1] (Value): string. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.custom_field_answers (Optional): Array of {@link
     * CustomFieldAnswerPreviousAttributes} or null. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. previous_attributes.custom_field_answers.anyOf[1] (Value): Array of
     * {@link CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. maxItems: 20. previous_attributes.custom_field_answers.anyOf[1][]
     * (Value): {@link CustomFieldAnswerPreviousAttributes}.
     * previous_attributes.custom_field_answers.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Customer summary included when `expand` names `customer`; `null` when expanded and
     * no customer is linked. Present only when `expand` includes `customer`; `null` when expanded
     * and there is no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer this
     * order belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. ID of the
     * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deferred_promotions (Optional): Array of {@link
     * DeferredPromotionPreviousAttributes} or null. Promotions accepted at subscription signup.
     * They attach when the subscription is provisioned and first discount its first charged cycle.
     * They do not discount this order and are separate from discounts and order totals. Always
     * present; empty when no promotions are deferred.
     * previous_attributes.deferred_promotions.anyOf[1] (Value): Array of {@link
     * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
     * attach when the subscription is provisioned and first discount its first charged cycle. They
     * do not discount this order and are separate from discounts and order totals. Always present;
     * empty when no promotions are deferred. previous_attributes.deferred_promotions.anyOf[1][]
     * (Value): {@link DeferredPromotionPreviousAttributes}.
     * previous_attributes.deferred_promotions.anyOf[2] (Value): null. previous_attributes.delivery
     * (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method, type and
     * recipient of governing_delivery_selection_id. The address remains in delivery_destination.
     * Omitted when no shipment or local-delivery selection governs the order.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * OrderDeliverySummaryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_destination (Optional): {@link
     * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
     * destination committed for this order. Payment freezes this value; fulfillment recipient
     * changes do not replace it. Omitted for a checkout session credential that doesn't act for
     * the customer the buyer verified. previous_attributes.delivery_destination.anyOf[1] (Value):
     * {@link OrderDeliveryDestinationPreviousAttributes}.
     * previous_attributes.delivery_destination.anyOf[2] (Value): null.
     * previous_attributes.discounts (Optional): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
     * each with its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1] (Value): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each with
     * its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. previous_attributes.discounts.anyOf[2]
     * (Value): null. previous_attributes.dispute_status (Optional): string or null. Aggregate
     * dispute state across the order's counted payment intents, excluding payment_returned. Always
     * returned to merchant credentials and omitted from buyer reads. Open states take precedence
     * in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
     * other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed;
     * none when no disputes count. List individual cases with GET
     * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
     * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
     * "needs_response", "under_review", "won", "lost", "prevented", "other".
     * previous_attributes.dispute_status.anyOf[1] (Value): string. Aggregate dispute state across
     * the order's counted payment intents, excluding payment_returned. Always returned to merchant
     * credentials and omitted from buyer reads. Open states take precedence in this order:
     * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise
     * the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no
     * disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
     * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
     * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won", "lost",
     * "prevented", "other". previous_attributes.dispute_status.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.fulfillment_status (Optional): string or null. Aggregate progress across
     * the order's fulfillment quantities. Units refunded before handoff are no longer required.
     * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
     * "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[1] (Value): string.
     * Aggregate progress across the order's fulfillment quantities. Units refunded before handoff
     * are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[2]
     * (Value): null. previous_attributes.fulfillments (Optional): Array of {@link
     * FulfillmentPreviousAttributes} or null. Fulfillments created for the order, each covering a
     * set of its line items. previous_attributes.fulfillments.anyOf[1] (Value): Array of {@link
     * FulfillmentPreviousAttributes}. Fulfillments created for the order, each covering a set of
     * its line items. previous_attributes.fulfillments.anyOf[1][] (Value): {@link
     * FulfillmentPreviousAttributes}. previous_attributes.fulfillments.anyOf[2] (Value): null.
     * previous_attributes.gift_card_estimate (Optional): {@link
     * OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how the order balance
     * splits between gift cards and the payment processor.
     * previous_attributes.gift_card_estimate.anyOf[1] (Value): {@link
     * OrderGiftCardEstimatePreviousAttributes}. previous_attributes.gift_card_estimate.anyOf[2]
     * (Value): null. previous_attributes.gift_card_settlements (Optional): Array of {@link
     * OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1] (Value): Array of
     * {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1][] (Value): {@link
     * OrderGiftCardSettlementPreviousAttributes}.
     * previous_attributes.gift_card_settlements.anyOf[2] (Value): null.
     * previous_attributes.gift_card_tender_enabled (Optional): boolean or null. Whether gift cards
     * can pay for this order now. Gift cards pay only USD orders that still accept changes, are
     * not subscription purchases, and whose merchant has at least one gift card that is not closed
     * in this environment. Gift cards cannot fund gift card purchases; this is false when those
     * purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent
     * but open card still counts. previous_attributes.gift_card_tender_enabled.anyOf[1] (Value):
     * boolean. Whether gift cards can pay for this order now. Gift cards pay only USD orders that
     * still accept changes, are not subscription purchases, and whose merchant has at least one
     * gift card that is not closed in this environment. Gift cards cannot fund gift card
     * purchases; this is false when those purchases leave no amount eligible for gift card tender.
     * Recomputed on each read; a spent but open card still counts.
     * previous_attributes.gift_card_tender_enabled.anyOf[2] (Value): null.
     * previous_attributes.gift_cards (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1] (Value): Array
     * of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1][] (Value):
     * {@link OrderGiftCardSelectionPreviousAttributes}. previous_attributes.gift_cards.anyOf[2]
     * (Value): null. previous_attributes.governing_delivery_selection_id (Optional): string or
     * null. ID of the delivery selection that governs this order, including pickup choices without
     * a delivery destination: the checkout's provisional selection before payment, and the
     * selection a payment committed after. Read it with GET
     * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order.
     * While set, change the destination through the delivery selection.
     * previous_attributes.governing_delivery_selection_id.anyOf[1] (Value): string. ID of the
     * delivery selection that governs this order, including pickup choices without a delivery
     * destination: the checkout's provisional selection before payment, and the selection a
     * payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}.
     * Null when no selection governs the order. While set, change the destination through the
     * delivery selection. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     * previous_attributes.governing_delivery_selection_id.anyOf[2] (Value): null.
     * previous_attributes.handover (Optional): Alternative shapes (see declared variants) or null.
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1] (Value): Alternative shapes (see declared variants).
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1].anyOf[1] (Value): {@link
     * OrderHandoverPreviousAttributes}. previous_attributes.handover.anyOf[1].anyOf[2] (Value):
     * object. previous_attributes.handover.anyOf[1].anyOf[2].location_id (Optional): string or
     * null. Active location with a complete address where the buyer receives the goods. Inventory
     * and automatic tax use this location.
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
     * location with a complete address where the buyer receives the goods. Inventory and automatic
     * tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null.
     * previous_attributes.handover.anyOf[2] (Value): null.
     * previous_attributes.has_unshipped_quantity (Optional): boolean or null. Whether any quantity
     * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
     * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local
     * delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or
     * on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
     * fulfillments, and completed fulfillments count as handed over. Failed and no-show
     * fulfillments count only through quantity they release. This field is computed at read time
     * and is independent of payment status. previous_attributes.has_unshipped_quantity.anyOf[1]
     * (Value): boolean. Whether any quantity is still waiting for handoff. True when
     * fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned
     * quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled,
     * in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries
     * still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
     * handed over. Failed and no-show fulfillments count only through quantity they release. This
     * field is computed at read time and is independent of payment status.
     * previous_attributes.has_unshipped_quantity.anyOf[2] (Value): null.
     * previous_attributes.internal_note (Optional): string or null. A note for your team. Buyer
     * reads leave it out. previous_attributes.internal_note.anyOf[1] (Value): string. A note for
     * your team. Buyer reads leave it out. previous_attributes.internal_note.anyOf[2] (Value):
     * null. previous_attributes.inventory_exception_reason (Optional): string or null. Why
     * inventory could not be committed after payment. The cause remains after resolution. Omitted
     * when no reason was recorded. Unrecognized reasons are returned as other; new values may be
     * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
     * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[1] (Value): string. Why inventory could
     * not be committed after payment. The cause remains after resolution. Omitted when no reason
     * was recorded. Unrecognized reasons are returned as other; new values may be added. Value
     * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
     * "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_resolution_message (Optional): string or null. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[1] (Value): string. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_status (Optional): string or null. Whether an
     * inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[1] (Value): string. Whether
     * an inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. The reservation
     * holding stock for this order, when one exists.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. The reservation
     * holding stock for this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked demand is
     * routed. Required before an order containing tracked variants can hold stock.
     * previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.invoice_id (Optional): string or null. The invoice associated with this
     * order. Null when the order has no linked invoice. A replacement invoice updates this ID.
     * Voiding an invoice preserves the link except when a subscription renewal resumes payment on
     * its order after stock becomes available. previous_attributes.invoice_id.anyOf[1] (Value):
     * string. The invoice associated with this order. Null when the order has no linked invoice. A
     * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
     * subscription renewal resumes payment on its order after stock becomes available. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.invoice_id.anyOf[2] (Value): null.
     * previous_attributes.is_on_payment_terms (Optional): boolean or null. Whether the order is on
     * payment terms: its invoice is issued, has a balance, and was due after the day it was
     * issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so
     * it changes without advancing the order's `version`. `false` for an order with no invoice, a
     * draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or
     * written off. previous_attributes.is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
     * order is on payment terms: its invoice is issued, has a balance, and was due after the day
     * it was issued. Fulfillment does not wait for payment while this is true. It follows the
     * invoice, so it changes without advancing the order's `version`. `false` for an order with no
     * invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
     * credited or written off. previous_attributes.is_on_payment_terms.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes} or null. Items the order sells, each with
     * its pricing, tax, and fulfillment quantities. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order
     * sells, each with its pricing, tax, and fulfillment quantities.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. Unique identifier for this order,
     * prefixed `ord_`. previous_attributes.order_id.anyOf[1] (Value): string. Unique identifier
     * for this order, prefixed `ord_`. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_number
     * (Optional): string or null. Human-readable order number for receipts and merchant reference.
     * previous_attributes.order_number.anyOf[1] (Value): string. Human-readable order number for
     * receipts and merchant reference. previous_attributes.order_number.anyOf[2] (Value): null.
     * previous_attributes.origin (Optional): string or null. How the order was created. invoice
     * means a Quick Pay invoice created the order; attaching an invoice to an existing order
     * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout",
     * "api", "subscription", "invoice". previous_attributes.origin.anyOf[1] (Value): string. How
     * the order was created. invoice means a Quick Pay invoice created the order; attaching an
     * invoice to an existing order preserves its origin. Value enum: "virtual_terminal",
     * "payment_link", "shop", "checkout", "api", "subscription", "invoice".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.paid_at (Optional):
     * string or null. When the current paid state began, including a final capture that releases
     * the remaining balance. A reversal that reopens the order clears this timestamp. `null` when
     * `payment_status` isn't `paid`, including an order whose balance was written off without
     * being paid. previous_attributes.paid_at.anyOf[1] (Value): string. When the current paid
     * state began, including a final capture that releases the remaining balance. A reversal that
     * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
     * including an order whose balance was written off without being paid. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value): null.
     * previous_attributes.payment_intent_ids (Optional): Array of string or null. IDs of the
     * payment intents created to collect this order.
     * previous_attributes.payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment
     * intents created to collect this order. previous_attributes.payment_intent_ids.anyOf[1][]
     * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_ids.anyOf[2] (Value): null.
     * previous_attributes.payment_intents (Optional): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
     * `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1] (Value):
     * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included
     * when `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1][]
     * (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
     * previous_attributes.payment_intents.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. Payment link that created
     * this order or started the subscription it renews. Absent for other orders. Filter GET
     * /v1/orders by payment_link_id to list a link's orders.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. Payment link that created this
     * order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders
     * by payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_status (Optional): string or null. Collection progress.
     * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
     * invoice write-off also completes collection without receiving the written-off amount. Value
     * enum: "unpaid", "partially_paid", "paid". previous_attributes.payment_status.anyOf[1]
     * (Value): string. Collection progress. Reversing a recorded invoice payment can move this
     * back to unpaid or partially_paid. An invoice write-off also completes collection without
     * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
     * previous_attributes.payment_status.anyOf[2] (Value): null.
     * previous_attributes.pending_order_edit_id (Optional): string or null. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials.
     * previous_attributes.pending_order_edit_id.anyOf[1] (Value): string. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials. Example:
     * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". previous_attributes.pending_order_edit_id.anyOf[2]
     * (Value): null. previous_attributes.placed_on_account_at (Optional): string or null. When the
     * buyer placed this order on account at checkout. Null when it was not placed on account.
     * previous_attributes.placed_on_account_at.anyOf[1] (Value): string. When the buyer placed
     * this order on account at checkout. Null when it was not placed on account. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.placed_on_account_at.anyOf[2] (Value): null.
     * previous_attributes.prepayment_order_id (Optional): string or null. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order.
     * previous_attributes.prepayment_order_id.anyOf[1] (Value): string. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.prepayment_order_id.anyOf[2] (Value):
     * null. previous_attributes.pricing_amounts (Optional): {@link
     * PricingAmountsPreviousAttributes} or null. The order's money totals: subtotal, discounts,
     * charges, tax, requested tip, and total. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null. previous_attributes.refund_ids
     * (Optional): Array of string or null. IDs of the refunds that name this order. This includes
     * refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`),
     * which never count toward `refund_status` or the order's refunded amounts.
     * previous_attributes.refund_ids.anyOf[1] (Value): Array of string. IDs of the refunds that
     * name this order. This includes refunds Flint makes to return a payment it couldn't accept
     * (`reason` `payment_returned`), which never count toward `refund_status` or the order's
     * refunded amounts. previous_attributes.refund_ids.anyOf[1][] (Value): string. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_ids.anyOf[2] (Value): null.
     * previous_attributes.refund_status (Optional): string or null. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.return_credit_settlements (Optional): Array of {@link
     * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
     * items the buyer returned, such as an exchange's replacement order. Included in
     * settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1]
     * (Value): Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
     * this order from items the buyer returned, such as an exchange's replacement order. Included
     * in settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1][]
     * (Value): {@link OrderReturnCreditSettlementPreviousAttributes}.
     * previous_attributes.return_credit_settlements.anyOf[2] (Value): null.
     * previous_attributes.return_resolution_id (Optional): string or null. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. previous_attributes.return_resolution_id.anyOf[1] (Value): string. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     * previous_attributes.return_resolution_id.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * OrderSettlementAmountsPreviousAttributes} or null. How much of the order has been paid,
     * refunded, credited, written off, and settled as tips, and what is still outstanding.
     * previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * OrderSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.shop_id (Optional): string or null. ID of the shop that
     * started checkout. previous_attributes.shop_id.anyOf[1] (Value): string. ID of the shop that
     * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     * previous_attributes.shop_id.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Whether the order still accepts changes and new payments. An order closed as
     * paid reopens if reversing a recorded invoice payment leaves an outstanding order balance.
     * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed
     * order. Value enum: "open", "closed". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the order still accepts changes and new payments. An order closed as paid reopens if
     * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
     * fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value
     * enum: "open", "closed". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.subscription (Optional): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes} or null. Subscription summary included when
     * `expand` names `subscription`; `null` when expanded and this order does not bill a
     * subscription. Present only when `expand` includes `subscription`; `null` when expanded and
     * there is no related subscription. previous_attributes.subscription.anyOf[1] (Value): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes}. previous_attributes.subscription.anyOf[2]
     * (Value): null. previous_attributes.subscription_cycle (Optional): integer or null. Charged
     * subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped
     * renewals do not advance the cycle. previous_attributes.subscription_cycle.anyOf[1] (Value):
     * integer. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
     * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
     * previous_attributes.subscription_cycle.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_changed_at (Optional): string or null. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it.
     * previous_attributes.subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     * previous_attributes.subscription_delivery_changed_at.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_number (Optional): integer or null. Position of
     * this delivery among the deliveries one charge paid for, starting at 2. Null when this is not
     * a prepaid delivery order. previous_attributes.subscription_delivery_number.anyOf[1] (Value):
     * integer. Position of this delivery among the deliveries one charge paid for, starting at 2.
     * Null when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
     * previous_attributes.subscription_delivery_number.anyOf[2] (Value): null.
     * previous_attributes.subscription_id (Optional): string or null. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM". previous_attributes.subscription_id.anyOf[2] (Value):
     * null. previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Plan summary included when
     * `expand` names `subscription_plan`; `null` when expanded and this order does not bill a
     * subscription plan. Present only when `expand` includes `subscription_plan`; `null` when
     * expanded and there is no related subscription plan.
     * previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV". previous_attributes.subscription_plan_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure
     * is allowed, and pay while open without an active attempt and with an outstanding balance or
     * payment-method setup available. Always present with merchant credentials. [] enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts now, independent of permissions.
     * Includes close when closure is allowed, and pay while open without an active attempt and
     * with an outstanding balance or payment-method setup available. Always present with merchant
     * credentials. [] enum: "close", "pay", "resolve_inventory_exception".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.tax (Optional): {@link OrderTaxPreviousAttributes} or
     * null. The order's tax state: whether tax is enabled, its status, location, exemption, and
     * per-jurisdiction rows. previous_attributes.tax.anyOf[1] (Value): {@link
     * OrderTaxPreviousAttributes}. previous_attributes.tax.anyOf[2] (Value): null.
     * previous_attributes.ticketed_event (Optional): {@link TicketedEventPreviousAttributes} or
     * null. Event and tickets this order sold through an event payment link. Absent on other
     * orders. previous_attributes.ticketed_event.anyOf[1] (Value): {@link
     * TicketedEventPreviousAttributes}. previous_attributes.ticketed_event.anyOf[2] (Value): null.
     * previous_attributes.tips (Optional): Array of {@link TipPreviousAttributes} or null. Tips on
     * the order, each with its requested, settled, and refunded amounts. A tip cleared before
     * payment stays listed as canceled. previous_attributes.tips.anyOf[1] (Value): Array of {@link
     * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and refunded
     * amounts. A tip cleared before payment stays listed as canceled.
     * previous_attributes.tips.anyOf[1][] (Value): {@link TipPreviousAttributes}.
     * previous_attributes.tips.anyOf[2] (Value): null. previous_attributes.updated_at (Optional):
     * string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Order version for optimistic concurrency. Send this value as
     * the expected version when changing the order. Increases with every change to the order.
     * Ignore an order webhook snapshot whose version is lower than one you have already applied.
     * previous_attributes.version.anyOf[1] (Value): integer. Order version for optimistic
     * concurrency. Send this value as the expected version when changing the order. Increases with
     * every change to the order. Ignore an order webhook snapshot whose version is lower than one
     * you have already applied. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`,
         * `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`,
         * `loyalty`.
         */
        "object": WebhookOrder;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. active_payment_review_id (Optional): string or
         * null. The earliest open or resolving payment review on this order's counted payments.
         * `null` when no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. active_payment_review_id.anyOf[1] (Value): string. The
         * earliest open or resolving payment review on this order's counted payments. `null` when
         * no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
         * active_payment_review_id.anyOf[2] (Value): null. authorization_amounts (Optional):
         * {@link OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and
         * still capturable on the order's payments. authorization_amounts.anyOf[1] (Value): {@link
         * OrderAuthorizationAmountsPreviousAttributes}. authorization_amounts.anyOf[2] (Value):
         * null. available_store_credit (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the
         * customer authorized to use store credit in this checkout. Available with the headless
         * checkout token for a merchant-named customer or a credential issued by checkout email
         * confirmation. Omitted when no credit is available. available_store_credit.anyOf[1]
         * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards
         * linked to the customer authorized to use store credit in this checkout. Available with
         * the headless checkout token for a merchant-named customer or a credential issued by
         * checkout email confirmation. Omitted when no credit is available.
         * available_store_credit.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. available_store_credit.anyOf[2] (Value):
         * null. buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes} or null.
         * Email and phone saved when payment started, from the pay request or checkout session.
         * After payment, Flint can fill an empty phone field on the linked customer and can also
         * fill an empty email field for checkout sessions. buyer_contact.anyOf[1] (Value): {@link
         * CheckoutBuyerContactPreviousAttributes}. buyer_contact.anyOf[2] (Value): null.
         * buyer_note (Optional): string or null. A note to the buyer. buyer_note.anyOf[1] (Value):
         * string. A note to the buyer. buyer_note.anyOf[2] (Value): null. charges (Optional):
         * Array of {@link OrderChargePreviousAttributes} or null. Charges added to the order, such
         * as delivery or service fees, each with its applied amount, tax, and refunded amount.
         * charges.anyOf[1] (Value): Array of {@link OrderChargePreviousAttributes}. Charges added
         * to the order, such as delivery or service fees, each with its applied amount, tax, and
         * refunded amount. charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
         * charges.anyOf[2] (Value): null. checkout_billing_contact (Optional): {@link
         * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles
         * for billing details supplied by its Checkout or embedded payment credential. Omitted for
         * buyer credentials and when no billing details were recorded.
         * checkout_billing_contact.anyOf[1] (Value): {@link
         * CheckoutBillingContactPreviousAttributes}. checkout_billing_contact.anyOf[2] (Value):
         * null. checkout_session_ids (Optional): Array of string or null. IDs of the checkout
         * sessions opened for this order. checkout_session_ids.anyOf[1] (Value): Array of string.
         * IDs of the checkout sessions opened for this order. checkout_session_ids.anyOf[1][]
         * (Value): string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". checkout_session_ids.anyOf[2]
         * (Value): null. client_reference (Optional): string or null. The reference the payment
         * link URL or resolve request carried, such as your user ID. `null` when none was sent or
         * checkout did not start from a payment link. Returned only to merchant credentials;
         * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not
         * proof of identity. Always present with merchant credentials. client_reference.anyOf[1]
         * (Value): string. The reference the payment link URL or resolve request carried, such as
         * your user ID. `null` when none was sent or checkout did not start from a payment link.
         * Returned only to merchant credentials; omitted for buyer credentials. Set by the buyer's
         * browser, so treat it as a claim, not proof of identity. Always present with merchant
         * credentials. minLength: 1. maxLength: 255. client_reference.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the order last closed. Present exactly when
         * status is closed. closed_at.anyOf[1] (Value): string. When the order last closed.
         * Present exactly when status is closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_reason (Optional):
         * string or null. Why the order closed. Present exactly when status is closed. Flint
         * returns other for an unrecognized reason and may add new values. Value enum:
         * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
         * "superseded", "return_resolution_canceled", "other". closed_reason.anyOf[1] (Value):
         * string. Why the order closed. Present exactly when status is closed. Flint returns other
         * for an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
         * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
         * "return_resolution_canceled", "other". closed_reason.anyOf[2] (Value): null.
         * closed_reason_message (Optional): string or null. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[1] (Value): string. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[2] (Value): null. created_at (Optional): string or null.
         * RFC3339 timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * custom_field_answers (Optional): Array of {@link CustomFieldAnswerPreviousAttributes} or
         * null. The buyer’s answers in question order. Flint records payment link answers when the
         * link is resolved and session-defined answers when payment starts. Each answer keeps the
         * field’s key, label, and type from that moment. Session-defined checkboxes appear even
         * when unchecked. Older payment link orders can instead have answers in metadata as
         * custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant
         * credentials; omitted for buyer credentials. Always present with merchant credentials.
         * custom_field_answers.anyOf[1] (Value): Array of {@link
         * CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
         * records payment link answers when the link is resolved and session-defined answers when
         * payment starts. Each answer keeps the field’s key, label, and type from that moment.
         * Session-defined checkboxes appear even when unchecked. Older payment link orders can
         * instead have answers in metadata as custom_field_<key>. Deleting the customer removes
         * the answers. Returned only to merchant credentials; omitted for buyer credentials.
         * Always present with merchant credentials. maxItems: 20. custom_field_answers.anyOf[1][]
         * (Value): {@link CustomFieldAnswerPreviousAttributes}. custom_field_answers.anyOf[2]
         * (Value): null. customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or
         * null. Customer summary included when `expand` names `customer`; `null` when expanded and
         * no customer is linked. Present only when `expand` includes `customer`; `null` when
         * expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. ID of the customer this order belongs to.
         * customer_id.anyOf[1] (Value): string. ID of the customer this order belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null.
         * deferred_promotions (Optional): Array of {@link DeferredPromotionPreviousAttributes} or
         * null. Promotions accepted at subscription signup. They attach when the subscription is
         * provisioned and first discount its first charged cycle. They do not discount this order
         * and are separate from discounts and order totals. Always present; empty when no
         * promotions are deferred. deferred_promotions.anyOf[1] (Value): Array of {@link
         * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
         * attach when the subscription is provisioned and first discount its first charged cycle.
         * They do not discount this order and are separate from discounts and order totals. Always
         * present; empty when no promotions are deferred. deferred_promotions.anyOf[1][] (Value):
         * {@link DeferredPromotionPreviousAttributes}. deferred_promotions.anyOf[2] (Value): null.
         * delivery (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method,
         * type and recipient of governing_delivery_selection_id. The address remains in
         * delivery_destination. Omitted when no shipment or local-delivery selection governs the
         * order. delivery.anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
         * delivery.anyOf[2] (Value): null. delivery_destination (Optional): {@link
         * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
         * destination committed for this order. Payment freezes this value; fulfillment recipient
         * changes do not replace it. Omitted for a checkout session credential that doesn't act
         * for the customer the buyer verified. delivery_destination.anyOf[1] (Value): {@link
         * OrderDeliveryDestinationPreviousAttributes}. delivery_destination.anyOf[2] (Value):
         * null. discounts (Optional): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
         * each with its amount, status, and the line items and charges it covers.
         * discounts.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each
         * with its amount, status, and the line items and charges it covers. discounts.anyOf[1][]
         * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. discounts.anyOf[2]
         * (Value): null. dispute_status (Optional): string or null. Aggregate dispute state across
         * the order's counted payment intents, excluding payment_returned. Always returned to
         * merchant credentials and omitted from buyer reads. Open states take precedence in this
         * order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
         * other. Otherwise the most severe closed state wins: lost, won, prevented,
         * inquiry_closed; none when no disputes count. List individual cases with GET
         * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
         * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
         * "needs_response", "under_review", "won", "lost", "prevented", "other".
         * dispute_status.anyOf[1] (Value): string. Aggregate dispute state across the order's
         * counted payment intents, excluding payment_returned. Always returned to merchant
         * credentials and omitted from buyer reads. Open states take precedence in this order:
         * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other.
         * Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none
         * when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}.
         * Always present with merchant credentials. Value enum: "none", "inquiry_needs_response",
         * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
         * "lost", "prevented", "other". dispute_status.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null.
         * fulfillment_status (Optional): string or null. Aggregate progress across the order's
         * fulfillment quantities. Units refunded before handoff are no longer required. Value
         * enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled", "not_applicable",
         * "closed". fulfillment_status.anyOf[1] (Value): string. Aggregate progress across the
         * order's fulfillment quantities. Units refunded before handoff are no longer required.
         * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
         * "not_applicable", "closed". fulfillment_status.anyOf[2] (Value): null. fulfillments
         * (Optional): Array of {@link FulfillmentPreviousAttributes} or null. Fulfillments created
         * for the order, each covering a set of its line items. fulfillments.anyOf[1] (Value):
         * Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for the order, each
         * covering a set of its line items. fulfillments.anyOf[1][] (Value): {@link
         * FulfillmentPreviousAttributes}. fulfillments.anyOf[2] (Value): null. gift_card_estimate
         * (Optional): {@link OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how
         * the order balance splits between gift cards and the payment processor.
         * gift_card_estimate.anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
         * gift_card_estimate.anyOf[2] (Value): null. gift_card_settlements (Optional): Array of
         * {@link OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions
         * applied to the order's payments. gift_card_settlements.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
         * order's payments. gift_card_settlements.anyOf[1][] (Value): {@link
         * OrderGiftCardSettlementPreviousAttributes}. gift_card_settlements.anyOf[2] (Value):
         * null. gift_card_tender_enabled (Optional): boolean or null. Whether gift cards can pay
         * for this order now. Gift cards pay only USD orders that still accept changes, are not
         * subscription purchases, and whose merchant has at least one gift card that is not closed
         * in this environment. Gift cards cannot fund gift card purchases; this is false when
         * those purchases leave no amount eligible for gift card tender. Recomputed on each read;
         * a spent but open card still counts. gift_card_tender_enabled.anyOf[1] (Value): boolean.
         * Whether gift cards can pay for this order now. Gift cards pay only USD orders that still
         * accept changes, are not subscription purchases, and whose merchant has at least one gift
         * card that is not closed in this environment. Gift cards cannot fund gift card purchases;
         * this is false when those purchases leave no amount eligible for gift card tender.
         * Recomputed on each read; a spent but open card still counts.
         * gift_card_tender_enabled.anyOf[2] (Value): null. gift_cards (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the
         * order, with each card's available balance. gift_cards.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order, with
         * each card's available balance. gift_cards.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. gift_cards.anyOf[2] (Value): null.
         * governing_delivery_selection_id (Optional): string or null. ID of the delivery selection
         * that governs this order, including pickup choices without a delivery destination: the
         * checkout's provisional selection before payment, and the selection a payment committed
         * after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no
         * selection governs the order. While set, change the destination through the delivery
         * selection. governing_delivery_selection_id.anyOf[1] (Value): string. ID of the delivery
         * selection that governs this order, including pickup choices without a delivery
         * destination: the checkout's provisional selection before payment, and the selection a
         * payment committed after. Read it with GET
         * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
         * order. While set, change the destination through the delivery selection. Example:
         * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". governing_delivery_selection_id.anyOf[2] (Value):
         * null. handover (Optional): Alternative shapes (see declared variants) or null. How the
         * buyer receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer
         * receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1].anyOf[1] (Value): {@link OrderHandoverPreviousAttributes}.
         * handover.anyOf[1].anyOf[2] (Value): object. handover.anyOf[1].anyOf[2].location_id
         * (Optional): string or null. Active location with a complete address where the buyer
         * receives the goods. Inventory and automatic tax use this location.
         * handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active location with a
         * complete address where the buyer receives the goods. Inventory and automatic tax use
         * this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. handover.anyOf[2]
         * (Value): null. has_unshipped_quantity (Optional): boolean or null. Whether any quantity
         * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
         * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or
         * local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed,
         * or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
         * fulfillments, and completed fulfillments count as handed over. Failed and no-show
         * fulfillments count only through quantity they release. This field is computed at read
         * time and is independent of payment status. has_unshipped_quantity.anyOf[1] (Value):
         * boolean. Whether any quantity is still waiting for handoff. True when fulfillment_status
         * is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
         * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
         * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count.
         * Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over.
         * Failed and no-show fulfillments count only through quantity they release. This field is
         * computed at read time and is independent of payment status.
         * has_unshipped_quantity.anyOf[2] (Value): null. internal_note (Optional): string or null.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[1] (Value): string.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[2] (Value): null.
         * inventory_exception_reason (Optional): string or null. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[1] (Value): string. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[2] (Value): null.
         * inventory_exception_resolution_message (Optional): string or null. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[1] (Value): string. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[2] (Value): null.
         * inventory_exception_status (Optional): string or null. Whether an inventory problem
         * after payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[1] (Value): string. Whether an inventory problem after
         * payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[2] (Value): null. inventory_reservation_id (Optional):
         * string or null. The reservation holding stock for this order, when one exists.
         * inventory_reservation_id.anyOf[1] (Value): string. The reservation holding stock for
         * this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * inventory_reservation_id.anyOf[2] (Value): null. inventory_routing_source (Optional):
         * {@link InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked
         * demand is routed. Required before an order containing tracked variants can hold stock.
         * inventory_routing_source.anyOf[1] (Value): {@link
         * InventoryRoutingSourcePreviousAttributes}. inventory_routing_source.anyOf[2] (Value):
         * null. invoice_id (Optional): string or null. The invoice associated with this order.
         * Null when the order has no linked invoice. A replacement invoice updates this ID.
         * Voiding an invoice preserves the link except when a subscription renewal resumes payment
         * on its order after stock becomes available. invoice_id.anyOf[1] (Value): string. The
         * invoice associated with this order. Null when the order has no linked invoice. A
         * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
         * subscription renewal resumes payment on its order after stock becomes available.
         * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null.
         * is_on_payment_terms (Optional): boolean or null. Whether the order is on payment terms:
         * its invoice is issued, has a balance, and was due after the day it was issued.
         * Fulfillment does not wait for payment while this is true. It follows the invoice, so it
         * changes without advancing the order's `version`. `false` for an order with no invoice, a
         * draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
         * credited or written off. is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
         * order is on payment terms: its invoice is issued, has a balance, and was due after the
         * day it was issued. Fulfillment does not wait for payment while this is true. It follows
         * the invoice, so it changes without advancing the order's `version`. `false` for an order
         * with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice
         * that is paid, credited or written off. is_on_payment_terms.anyOf[2] (Value): null.
         * line_items (Optional): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}
         * or null. Items the order sells, each with its pricing, tax, and fulfillment quantities.
         * line_items.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order sells, each with its
         * pricing, tax, and fulfillment quantities. line_items.anyOf[1][] (Value): {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. line_items.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. order_id (Optional): string or null.
         * Unique identifier for this order, prefixed `ord_`. order_id.anyOf[1] (Value): string.
         * Unique identifier for this order, prefixed `ord_`. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_number
         * (Optional): string or null. Human-readable order number for receipts and merchant
         * reference. order_number.anyOf[1] (Value): string. Human-readable order number for
         * receipts and merchant reference. order_number.anyOf[2] (Value): null. origin (Optional):
         * string or null. How the order was created. invoice means a Quick Pay invoice created the
         * order; attaching an invoice to an existing order preserves its origin. Value enum:
         * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
         * "invoice". origin.anyOf[1] (Value): string. How the order was created. invoice means a
         * Quick Pay invoice created the order; attaching an invoice to an existing order preserves
         * its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout", "api",
         * "subscription", "invoice". origin.anyOf[2] (Value): null. paid_at (Optional): string or
         * null. When the current paid state began, including a final capture that releases the
         * remaining balance. A reversal that reopens the order clears this timestamp. `null` when
         * `payment_status` isn't `paid`, including an order whose balance was written off without
         * being paid. paid_at.anyOf[1] (Value): string. When the current paid state began,
         * including a final capture that releases the remaining balance. A reversal that reopens
         * the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an
         * order whose balance was written off without being paid. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_intent_ids (Optional):
         * Array of string or null. IDs of the payment intents created to collect this order.
         * payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment intents created
         * to collect this order. payment_intent_ids.anyOf[1][] (Value): string. Example:
         * "pi_01KEZF7C00G8H9D509YEV22P7R". payment_intent_ids.anyOf[2] (Value): null.
         * payment_intents (Optional): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
         * `expand` names `payment_intents`. payment_intents.anyOf[1] (Value): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included when `expand`
         * names `payment_intents`. payment_intents.anyOf[1][] (Value): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. payment_intents.anyOf[2] (Value): null.
         * payment_link_id (Optional): string or null. Payment link that created this order or
         * started the subscription it renews. Absent for other orders. Filter GET /v1/orders by
         * payment_link_id to list a link's orders. payment_link_id.anyOf[1] (Value): string.
         * Payment link that created this order or started the subscription it renews. Absent for
         * other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_status
         * (Optional): string or null. Collection progress. Reversing a recorded invoice payment
         * can move this back to unpaid or partially_paid. An invoice write-off also completes
         * collection without receiving the written-off amount. Value enum: "unpaid",
         * "partially_paid", "paid". payment_status.anyOf[1] (Value): string. Collection progress.
         * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
         * invoice write-off also completes collection without receiving the written-off amount.
         * Value enum: "unpaid", "partially_paid", "paid". payment_status.anyOf[2] (Value): null.
         * pending_order_edit_id (Optional): string or null. The order edit waiting for its balance
         * payment. While it is set, the units that edit removes can't join a fulfillment and the
         * order refuses another edit. `null` when there is none. Omitted for buyer credentials.
         * Always present with merchant credentials. pending_order_edit_id.anyOf[1] (Value):
         * string. The order edit waiting for its balance payment. While it is set, the units that
         * edit removes can't join a fulfillment and the order refuses another edit. `null` when
         * there is none. Omitted for buyer credentials. Always present with merchant credentials.
         * Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A". pending_order_edit_id.anyOf[2] (Value): null.
         * placed_on_account_at (Optional): string or null. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account.
         * placed_on_account_at.anyOf[1] (Value): string. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". placed_on_account_at.anyOf[2] (Value): null. prepayment_order_id
         * (Optional): string or null. Order that paid for this prepaid delivery. Null when this is
         * not a prepaid delivery order. prepayment_order_id.anyOf[1] (Value): string. Order that
         * paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". prepayment_order_id.anyOf[2] (Value): null.
         * pricing_amounts (Optional): {@link PricingAmountsPreviousAttributes} or null. The
         * order's money totals: subtotal, discounts, charges, tax, requested tip, and total.
         * pricing_amounts.anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}.
         * pricing_amounts.anyOf[2] (Value): null. refund_ids (Optional): Array of string or null.
         * IDs of the refunds that name this order. This includes refunds Flint makes to return a
         * payment it couldn't accept (`reason` `payment_returned`), which never count toward
         * `refund_status` or the order's refunded amounts. refund_ids.anyOf[1] (Value): Array of
         * string. IDs of the refunds that name this order. This includes refunds Flint makes to
         * return a payment it couldn't accept (`reason` `payment_returned`), which never count
         * toward `refund_status` or the order's refunded amounts. refund_ids.anyOf[1][] (Value):
         * string. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refund_ids.anyOf[2] (Value): null.
         * refund_status (Optional): string or null. Refund progress for collected money. Refunds
         * with `reason` `payment_returned` return money the order never received and don't count.
         * Value enum: "none", "partially_refunded", "refunded". refund_status.anyOf[1] (Value):
         * string. Refund progress for collected money. Refunds with `reason` `payment_returned`
         * return money the order never received and don't count. Value enum: "none",
         * "partially_refunded", "refunded". refund_status.anyOf[2] (Value): null.
         * return_credit_settlements (Optional): Array of {@link
         * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1] (Value): Array of
         * {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1][] (Value): {@link
         * OrderReturnCreditSettlementPreviousAttributes}. return_credit_settlements.anyOf[2]
         * (Value): null. return_resolution_id (Optional): string or null. ID of the return
         * resolution that created this order as a replacement. Omitted for orders a return did not
         * create. return_resolution_id.anyOf[1] (Value): string. ID of the return resolution that
         * created this order as a replacement. Omitted for orders a return did not create.
         * Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". return_resolution_id.anyOf[2] (Value):
         * null. settlement_amounts (Optional): {@link OrderSettlementAmountsPreviousAttributes} or
         * null. How much of the order has been paid, refunded, credited, written off, and settled
         * as tips, and what is still outstanding. settlement_amounts.anyOf[1] (Value): {@link
         * OrderSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value): null.
         * shop_id (Optional): string or null. ID of the shop that started checkout.
         * shop_id.anyOf[1] (Value): string. ID of the shop that started checkout. Example:
         * "shop_01KEZF7C005VQBPV4FZHDZPAHE". shop_id.anyOf[2] (Value): null. status (Optional):
         * string or null. Whether the order still accepts changes and new payments. An order
         * closed as paid reopens if reversing a recorded invoice payment leaves an outstanding
         * order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits
         * continue on a closed order. Value enum: "open", "closed". status.anyOf[1] (Value):
         * string. Whether the order still accepts changes and new payments. An order closed as
         * paid reopens if reversing a recorded invoice payment leaves an outstanding order
         * balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on
         * a closed order. Value enum: "open", "closed". status.anyOf[2] (Value): null.
         * subscription (Optional): {@link ExpandedSubscriptionSummaryPreviousAttributes} or null.
         * Subscription summary included when `expand` names `subscription`; `null` when expanded
         * and this order does not bill a subscription. Present only when `expand` includes
         * `subscription`; `null` when expanded and there is no related subscription.
         * subscription.anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}.
         * subscription.anyOf[2] (Value): null. subscription_cycle (Optional): integer or null.
         * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries
         * and skipped renewals do not advance the cycle. subscription_cycle.anyOf[1] (Value):
         * integer. Charged subscription cycle associated with this order. Signup is cycle 1;
         * unpaid retries and skipped renewals do not advance the cycle. Format: uint64. minimum:
         * 0. subscription_cycle.anyOf[2] (Value): null. subscription_delivery_changed_at
         * (Optional): string or null. Time the subscriber changed delivery after this paid renewal
         * was prepared. The order keeps its committed destination until you correct it or refund
         * and replace it. subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
         * subscriber changed delivery after this paid renewal was prepared. The order keeps its
         * committed destination until you correct it or refund and replace it. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". subscription_delivery_changed_at.anyOf[2] (Value):
         * null. subscription_delivery_number (Optional): integer or null. Position of this
         * delivery among the deliveries one charge paid for, starting at 2. Null when this is not
         * a prepaid delivery order. subscription_delivery_number.anyOf[1] (Value): integer.
         * Position of this delivery among the deliveries one charge paid for, starting at 2. Null
         * when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
         * subscription_delivery_number.anyOf[2] (Value): null. subscription_id (Optional): string
         * or null. ID of the subscription this order bills. Absent on an order that isn't from a
         * subscription. subscription_id.anyOf[1] (Value): string. ID of the subscription this
         * order bills. Absent on an order that isn't from a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes}
         * or null. Plan summary included when `expand` names `subscription_plan`; `null` when
         * expanded and this order does not bill a subscription plan. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. ID of the subscription plan this
         * order bills. Absent on an order that isn't from a subscription.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan this order
         * bills. Absent on an order that isn't from a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * now, independent of permissions. Includes close when closure is allowed, and pay while
         * open without an active attempt and with an outstanding balance or payment-method setup
         * available. Always present with merchant credentials. [] enum: "close", "pay",
         * "resolve_inventory_exception". supported_actions.anyOf[1] (Value): Array of string.
         * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
         * closure is allowed, and pay while open without an active attempt and with an outstanding
         * balance or payment-method setup available. Always present with merchant credentials. []
         * enum: "close", "pay", "resolve_inventory_exception". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "close", "pay", "resolve_inventory_exception".
         * supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * OrderTaxPreviousAttributes} or null. The order's tax state: whether tax is enabled, its
         * status, location, exemption, and per-jurisdiction rows. tax.anyOf[1] (Value): {@link
         * OrderTaxPreviousAttributes}. tax.anyOf[2] (Value): null. ticketed_event (Optional):
         * {@link TicketedEventPreviousAttributes} or null. Event and tickets this order sold
         * through an event payment link. Absent on other orders. ticketed_event.anyOf[1] (Value):
         * {@link TicketedEventPreviousAttributes}. ticketed_event.anyOf[2] (Value): null. tips
         * (Optional): Array of {@link TipPreviousAttributes} or null. Tips on the order, each with
         * its requested, settled, and refunded amounts. A tip cleared before payment stays listed
         * as canceled. tips.anyOf[1] (Value): Array of {@link TipPreviousAttributes}. Tips on the
         * order, each with its requested, settled, and refunded amounts. A tip cleared before
         * payment stays listed as canceled. tips.anyOf[1][] (Value): {@link
         * TipPreviousAttributes}. tips.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Order version for optimistic concurrency. Send this value
         * as the expected version when changing the order. Increases with every change to the
         * order. Ignore an order webhook snapshot whose version is lower than one you have already
         * applied. version.anyOf[1] (Value): integer. Order version for optimistic concurrency.
         * Send this value as the expected version when changing the order. Increases with every
         * change to the order. Ignore an order webhook snapshot whose version is lower than one
         * you have already applied. Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The earliest open or resolving payment review on this order's counted payments.
             * `null` when no review is open or resolving. List reviews with GET
             * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always
             * present with merchant credentials. anyOf[1] (Value): string. The earliest open or
             * resolving payment review on this order's counted payments. `null` when no review is
             * open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open.
             * Omitted for buyer credentials. Always present with merchant credentials. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "active_payment_review_id"?: ((string) | (null));
            /**
             * The amounts authorized and still capturable on the order's payments. anyOf[1]
             * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            /**
             * Spendable cards linked to the customer authorized to use store credit in this
             * checkout. Available with the headless checkout token for a merchant-named customer
             * or a credential issued by checkout email confirmation. Omitted when no credit is
             * available. anyOf[1] (Value): Array of {@link
             * OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the customer
             * authorized to use store credit in this checkout. Available with the headless
             * checkout token for a merchant-named customer or a credential issued by checkout
             * email confirmation. Omitted when no credit is available. anyOf[1][] (Value): {@link
             * OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * Email and phone saved when payment started, from the pay request or checkout
             * session. After payment, Flint can fill an empty phone field on the linked customer
             * and can also fill an empty email field for checkout sessions. anyOf[1] (Value):
             * {@link CheckoutBuyerContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            /**
             * A note to the buyer. anyOf[1] (Value): string. A note to the buyer. anyOf[2]
             * (Value): null.
             */
            "buyer_note"?: ((string) | (null));
            /**
             * Charges added to the order, such as delivery or service fees, each with its applied
             * amount, tax, and refunded amount. anyOf[1] (Value): Array of {@link
             * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or
             * service fees, each with its applied amount, tax, and refunded amount. anyOf[1][]
             * (Value): {@link OrderChargePreviousAttributes}. anyOf[2] (Value): null.
             */
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            /**
             * Read the order after payment settles for billing details supplied by its Checkout or
             * embedded payment credential. Omitted for buyer credentials and when no billing
             * details were recorded. anyOf[1] (Value): {@link
             * CheckoutBillingContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            /**
             * IDs of the checkout sessions opened for this order. anyOf[1] (Value): Array of
             * string. IDs of the checkout sessions opened for this order. anyOf[1][] (Value):
             * string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_ids"?: ((Array<string>) | (null));
            /**
             * The reference the payment link URL or resolve request carried, such as your user ID.
             * `null` when none was sent or checkout did not start from a payment link. Returned
             * only to merchant credentials; omitted for buyer credentials. Set by the buyer's
             * browser, so treat it as a claim, not proof of identity. Always present with merchant
             * credentials. anyOf[1] (Value): string. The reference the payment link URL or resolve
             * request carried, such as your user ID. `null` when none was sent or checkout did not
             * start from a payment link. Returned only to merchant credentials; omitted for buyer
             * credentials. Set by the buyer's browser, so treat it as a claim, not proof of
             * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * When the order last closed. Present exactly when status is closed. anyOf[1] (Value):
             * string. When the order last closed. Present exactly when status is closed. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * Why the order closed. Present exactly when status is closed. Flint returns other for
             * an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[1] (Value): string. Why the order
             * closed. Present exactly when status is closed. Flint returns other for an
             * unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[2] (Value): null.
             */
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The caller note supplied when closing the order. System closures leave it absent. It
             * is not shown to the buyer. anyOf[1] (Value): string. The caller note supplied when
             * closing the order. System closures leave it absent. It is not shown to the buyer.
             * anyOf[2] (Value): null.
             */
            "closed_reason_message"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): Array of {@link CustomFieldAnswerPreviousAttributes}.
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. maxItems: 20. anyOf[1][] (Value): {@link
             * CustomFieldAnswerPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            /**
             * Customer summary included when `expand` names `customer`; `null` when expanded and
             * no customer is linked. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer this order belongs to. anyOf[1] (Value): string. ID of the
             * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Promotions accepted at subscription signup. They attach when the subscription is
             * provisioned and first discount its first charged cycle. They do not discount this
             * order and are separate from discounts and order totals. Always present; empty when
             * no promotions are deferred. anyOf[1] (Value): Array of {@link
             * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup.
             * They attach when the subscription is provisioned and first discount its first
             * charged cycle. They do not discount this order and are separate from discounts and
             * order totals. Always present; empty when no promotions are deferred. anyOf[1][]
             * (Value): {@link DeferredPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            /**
             * Method, type and recipient of governing_delivery_selection_id. The address remains
             * in delivery_destination. Omitted when no shipment or local-delivery selection
             * governs the order. anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            /**
             * The shipment or local-delivery destination committed for this order. Payment freezes
             * this value; fulfillment recipient changes do not replace it. Omitted for a checkout
             * session credential that doesn't act for the customer the buyer verified. anyOf[1]
             * (Value): {@link OrderDeliveryDestinationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            /**
             * Discounts applied to the order, each with its amount, status, and the line items and
             * charges it covers. anyOf[1] (Value): Array of {@link
             * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order,
             * each with its amount, status, and the line items and charges it covers. anyOf[1][]
             * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            /**
             * Aggregate dispute state across the order's counted payment intents, excluding
             * payment_returned. Always returned to merchant credentials and omitted from buyer
             * reads. Open states take precedence in this order: needs_response, under_review,
             * inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe
             * closed state wins: lost, won, prevented, inquiry_closed; none when no disputes
             * count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
             * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
             * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
             * "lost", "prevented", "other". anyOf[1] (Value): string. Aggregate dispute state
             * across the order's counted payment intents, excluding payment_returned. Always
             * returned to merchant credentials and omitted from buyer reads. Open states take
             * precedence in this order: needs_response, under_review, inquiry_needs_response,
             * inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won,
             * prevented, inquiry_closed; none when no disputes count. List individual cases with
             * GET /v1/disputes?order_id={order_id}. Always present with merchant credentials.
             * Value enum: "none", "inquiry_needs_response", "inquiry_under_review",
             * "inquiry_closed", "needs_response", "under_review", "won", "lost", "prevented",
             * "other". anyOf[2] (Value): null.
             */
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[1] (Value): string.
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[2] (Value): null.
             */
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            /**
             * Fulfillments created for the order, each covering a set of its line items. anyOf[1]
             * (Value): Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for
             * the order, each covering a set of its line items. anyOf[1][] (Value): {@link
             * FulfillmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            /**
             * An estimate of how the order balance splits between gift cards and the payment
             * processor. anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            /**
             * The gift card redemptions applied to the order's payments. anyOf[1] (Value): Array
             * of {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions
             * applied to the order's payments. anyOf[1][] (Value): {@link
             * OrderGiftCardSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            /**
             * Whether gift cards can pay for this order now. Gift cards pay only USD orders that
             * still accept changes, are not subscription purchases, and whose merchant has at
             * least one gift card that is not closed in this environment. Gift cards cannot fund
             * gift card purchases; this is false when those purchases leave no amount eligible for
             * gift card tender. Recomputed on each read; a spent but open card still counts.
             * anyOf[1] (Value): boolean. Whether gift cards can pay for this order now. Gift cards
             * pay only USD orders that still accept changes, are not subscription purchases, and
             * whose merchant has at least one gift card that is not closed in this environment.
             * Gift cards cannot fund gift card purchases; this is false when those purchases leave
             * no amount eligible for gift card tender. Recomputed on each read; a spent but open
             * card still counts. anyOf[2] (Value): null.
             */
            "gift_card_tender_enabled"?: ((boolean) | (null));
            /**
             * Gift cards available to pay the order, with each card's available balance. anyOf[1]
             * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards
             * available to pay the order, with each card's available balance. anyOf[1][] (Value):
             * {@link OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * ID of the delivery selection that governs this order, including pickup choices
             * without a delivery destination: the checkout's provisional selection before payment,
             * and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. anyOf[1]
             * (Value): string. ID of the delivery selection that governs this order, including
             * pickup choices without a delivery destination: the checkout's provisional selection
             * before payment, and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. Example:
             * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". anyOf[2] (Value): null.
             */
            "governing_delivery_selection_id"?: ((string) | (null));
            /**
             * How the buyer receives goods at a location in place of a delivery selection. Payment
             * records a completed carry-out or creates an open pickup. Absent without a handover.
             * anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer receives
             * goods at a location in place of a delivery selection. Payment records a completed
             * carry-out or creates an open pickup. Absent without a handover. anyOf[1].anyOf[1]
             * (Value): {@link OrderHandoverPreviousAttributes}. anyOf[1].anyOf[2] (Value): object.
             * anyOf[1].anyOf[2].location_id (Optional): string or null. Active location with a
             * complete address where the buyer receives the goods. Inventory and automatic tax use
             * this location. anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
             * location with a complete address where the buyer receives the goods. Inventory and
             * automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             * anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                /**
                 * Active location with a complete address where the buyer receives the goods.
                 * Inventory and automatic tax use this location. anyOf[1] (Value): string. Active
                 * location with a complete address where the buyer receives the goods. Inventory
                 * and automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
                 * anyOf[2] (Value): null.
                 */
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            /**
             * Whether any quantity is still waiting for handoff. True when fulfillment_status is
             * not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
             * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
             * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still
             * count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
             * handed over. Failed and no-show fulfillments count only through quantity they
             * release. This field is computed at read time and is independent of payment status.
             * anyOf[1] (Value): boolean. Whether any quantity is still waiting for handoff. True
             * when fulfillment_status is not_fulfilled or partially_fulfilled and the order has
             * unassigned quantity or a shipment, pickup, or local delivery in pending, accepted,
             * scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and
             * local deliveries still count. Ready pickups, dispatched fulfillments, and completed
             * fulfillments count as handed over. Failed and no-show fulfillments count only
             * through quantity they release. This field is computed at read time and is
             * independent of payment status. anyOf[2] (Value): null.
             */
            "has_unshipped_quantity"?: ((boolean) | (null));
            /**
             * A note for your team. Buyer reads leave it out. anyOf[1] (Value): string. A note for
             * your team. Buyer reads leave it out. anyOf[2] (Value): null.
             */
            "internal_note"?: ((string) | (null));
            /**
             * Why inventory could not be committed after payment. The cause remains after
             * resolution. Omitted when no reason was recorded. Unrecognized reasons are returned
             * as other; new values may be added. Value enum: "inventory_deduction_failed",
             * "inventory_handoff_failed", "auto_refund_required", "auto_refund_failed",
             * "policy_resolution_failed", "other". anyOf[1] (Value): string. Why inventory could
             * not be committed after payment. The cause remains after resolution. Omitted when no
             * reason was recorded. Unrecognized reasons are returned as other; new values may be
             * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
             * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
             * anyOf[2] (Value): null.
             */
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The merchant note supplied when resolving the inventory exception. It is not shown
             * to the buyer. anyOf[1] (Value): string. The merchant note supplied when resolving
             * the inventory exception. It is not shown to the buyer. anyOf[2] (Value): null.
             */
            "inventory_exception_resolution_message"?: ((string) | (null));
            /**
             * Whether an inventory problem after payment needs attention. Value enum:
             * "paid_inventory_failed", "resolved". anyOf[1] (Value): string. Whether an inventory
             * problem after payment needs attention. Value enum: "paid_inventory_failed",
             * "resolved". anyOf[2] (Value): null.
             */
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            /**
             * The reservation holding stock for this order, when one exists. anyOf[1] (Value):
             * string. The reservation holding stock for this order, when one exists. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * Where this order's tracked demand is routed. Required before an order containing
             * tracked variants can hold stock. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * The invoice associated with this order. Null when the order has no linked invoice. A
             * replacement invoice updates this ID. Voiding an invoice preserves the link except
             * when a subscription renewal resumes payment on its order after stock becomes
             * available. anyOf[1] (Value): string. The invoice associated with this order. Null
             * when the order has no linked invoice. A replacement invoice updates this ID. Voiding
             * an invoice preserves the link except when a subscription renewal resumes payment on
             * its order after stock becomes available. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             * anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Whether the order is on payment terms: its invoice is issued, has a balance, and was
             * due after the day it was issued. Fulfillment does not wait for payment while this is
             * true. It follows the invoice, so it changes without advancing the order's `version`.
             * `false` for an order with no invoice, a draft or voided invoice, an invoice due on
             * receipt, and an invoice that is paid, credited or written off. anyOf[1] (Value):
             * boolean. Whether the order is on payment terms: its invoice is issued, has a
             * balance, and was due after the day it was issued. Fulfillment does not wait for
             * payment while this is true. It follows the invoice, so it changes without advancing
             * the order's `version`. `false` for an order with no invoice, a draft or voided
             * invoice, an invoice due on receipt, and an invoice that is paid, credited or written
             * off. anyOf[2] (Value): null.
             */
            "is_on_payment_terms"?: ((boolean) | (null));
            /**
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1] (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}.
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1][] (Value): {@link WebhookSnapshotOrderLineItemPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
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
             * Unique identifier for this order, prefixed `ord_`. anyOf[1] (Value): string. Unique
             * identifier for this order, prefixed `ord_`. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Human-readable order number for receipts and merchant reference. anyOf[1] (Value):
             * string. Human-readable order number for receipts and merchant reference. anyOf[2]
             * (Value): null.
             */
            "order_number"?: ((string) | (null));
            /**
             * How the order was created. invoice means a Quick Pay invoice created the order;
             * attaching an invoice to an existing order preserves its origin. Value enum:
             * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
             * "invoice". anyOf[1] (Value): string. How the order was created. invoice means a
             * Quick Pay invoice created the order; attaching an invoice to an existing order
             * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop",
             * "checkout", "api", "subscription", "invoice". anyOf[2] (Value): null.
             */
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            /**
             * When the current paid state began, including a final capture that releases the
             * remaining balance. A reversal that reopens the order clears this timestamp. `null`
             * when `payment_status` isn't `paid`, including an order whose balance was written off
             * without being paid. anyOf[1] (Value): string. When the current paid state began,
             * including a final capture that releases the remaining balance. A reversal that
             * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
             * including an order whose balance was written off without being paid. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * IDs of the payment intents created to collect this order. anyOf[1] (Value): Array of
             * string. IDs of the payment intents created to collect this order. anyOf[1][]
             * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
             */
            "payment_intent_ids"?: ((Array<string>) | (null));
            /**
             * Payment intents included when `expand` names `payment_intents`. anyOf[1] (Value):
             * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents
             * included when `expand` names `payment_intents`. anyOf[1][] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            /**
             * Payment link that created this order or started the subscription it renews. Absent
             * for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders.
             * anyOf[1] (Value): string. Payment link that created this order or started the
             * subscription it renews. Absent for other orders. Filter GET /v1/orders by
             * payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
             * anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Collection progress. Reversing a recorded invoice payment can move this back to
             * unpaid or partially_paid. An invoice write-off also completes collection without
             * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
             * anyOf[1] (Value): string. Collection progress. Reversing a recorded invoice payment
             * can move this back to unpaid or partially_paid. An invoice write-off also completes
             * collection without receiving the written-off amount. Value enum: "unpaid",
             * "partially_paid", "paid". anyOf[2] (Value): null.
             */
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            /**
             * The order edit waiting for its balance payment. While it is set, the units that edit
             * removes can't join a fulfillment and the order refuses another edit. `null` when
             * there is none. Omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): string. The order edit waiting for its balance
             * payment. While it is set, the units that edit removes can't join a fulfillment and
             * the order refuses another edit. `null` when there is none. Omitted for buyer
             * credentials. Always present with merchant credentials. Example:
             * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". anyOf[2] (Value): null.
             */
            "pending_order_edit_id"?: ((string) | (null));
            /**
             * When the buyer placed this order on account at checkout. Null when it was not placed
             * on account. anyOf[1] (Value): string. When the buyer placed this order on account at
             * checkout. Null when it was not placed on account. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "placed_on_account_at"?: ((string) | (null));
            /**
             * Order that paid for this prepaid delivery. Null when this is not a prepaid delivery
             * order. anyOf[1] (Value): string. Order that paid for this prepaid delivery. Null
             * when this is not a prepaid delivery order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "prepayment_order_id"?: ((string) | (null));
            /**
             * The order's money totals: subtotal, discounts, charges, tax, requested tip, and
             * total. anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1] (Value): Array of string.
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1][] (Value): string.
             * Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
             */
            "refund_ids"?: ((Array<string>) | (null));
            /**
             * Refund progress for collected money. Refunds with `reason` `payment_returned` return
             * money the order never received and don't count. Value enum: "none",
             * "partially_refunded", "refunded". anyOf[1] (Value): string. Refund progress for
             * collected money. Refunds with `reason` `payment_returned` return money the order
             * never received and don't count. Value enum: "none", "partially_refunded",
             * "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Value applied to this order from items the buyer returned, such as an exchange's
             * replacement order. Included in settlement_amounts.paid_money. anyOf[1] (Value):
             * Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
             * this order from items the buyer returned, such as an exchange's replacement order.
             * Included in settlement_amounts.paid_money. anyOf[1][] (Value): {@link
             * OrderReturnCreditSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            /**
             * ID of the return resolution that created this order as a replacement. Omitted for
             * orders a return did not create. anyOf[1] (Value): string. ID of the return
             * resolution that created this order as a replacement. Omitted for orders a return did
             * not create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". anyOf[2] (Value): null.
             */
            "return_resolution_id"?: ((string) | (null));
            /**
             * How much of the order has been paid, refunded, credited, written off, and settled as
             * tips, and what is still outstanding. anyOf[1] (Value): {@link
             * OrderSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            /**
             * ID of the shop that started checkout. anyOf[1] (Value): string. ID of the shop that
             * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". anyOf[2] (Value):
             * null.
             */
            "shop_id"?: ((string) | (null));
            /**
             * Whether the order still accepts changes and new payments. An order closed as paid
             * reopens if reversing a recorded invoice payment leaves an outstanding order balance.
             * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a
             * closed order. Value enum: "open", "closed". anyOf[1] (Value): string. Whether the
             * order still accepts changes and new payments. An order closed as paid reopens if
             * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
             * fulfillment, disputes, returns, and metadata or note edits continue on a closed
             * order. Value enum: "open", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "closed" | (string & {})) | (null));
            /**
             * Subscription summary included when `expand` names `subscription`; `null` when
             * expanded and this order does not bill a subscription. Present only when `expand`
             * includes `subscription`; `null` when expanded and there is no related subscription.
             * anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            /**
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. anyOf[1] (Value): integer.
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "subscription_cycle"?: ((number) | (null));
            /**
             * Time the subscriber changed delivery after this paid renewal was prepared. The order
             * keeps its committed destination until you correct it or refund and replace it.
             * anyOf[1] (Value): string. Time the subscriber changed delivery after this paid
             * renewal was prepared. The order keeps its committed destination until you correct it
             * or refund and replace it. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_changed_at"?: ((string) | (null));
            /**
             * Position of this delivery among the deliveries one charge paid for, starting at 2.
             * Null when this is not a prepaid delivery order. anyOf[1] (Value): integer. Position
             * of this delivery among the deliveries one charge paid for, starting at 2. Null when
             * this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_number"?: ((number) | (null));
            /**
             * ID of the subscription this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription this order bills.
             * Absent on an order that isn't from a subscription. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Plan summary included when `expand` names `subscription_plan`; `null` when expanded
             * and this order does not bill a subscription plan. Present only when `expand`
             * includes `subscription_plan`; `null` when expanded and there is no related
             * subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * ID of the subscription plan this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription plan this order
             * bills. Absent on an order that isn't from a subscription. Example:
             * "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
             * closure is allowed, and pay while open without an active attempt and with an
             * outstanding balance or payment-method setup available. Always present with merchant
             * credentials. [] enum: "close", "pay", "resolve_inventory_exception". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts now, independent of
             * permissions. Includes close when closure is allowed, and pay while open without an
             * active attempt and with an outstanding balance or payment-method setup available.
             * Always present with merchant credentials. [] enum: "close", "pay",
             * "resolve_inventory_exception". anyOf[1][] (Value): string. Value enum: "close",
             * "pay", "resolve_inventory_exception". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            /**
             * The order's tax state: whether tax is enabled, its status, location, exemption, and
             * per-jurisdiction rows. anyOf[1] (Value): {@link OrderTaxPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            /**
             * Event and tickets this order sold through an event payment link. Absent on other
             * orders. anyOf[1] (Value): {@link TicketedEventPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            /**
             * Tips on the order, each with its requested, settled, and refunded amounts. A tip
             * cleared before payment stays listed as canceled. anyOf[1] (Value): Array of {@link
             * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and
             * refunded amounts. A tip cleared before payment stays listed as canceled. anyOf[1][]
             * (Value): {@link TipPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Order version for optimistic concurrency. Send this value as the expected version
             * when changing the order. Increases with every change to the order. Ignore an order
             * webhook snapshot whose version is lower than one you have already applied. anyOf[1]
             * (Value): integer. Order version for optimistic concurrency. Send this value as the
             * expected version when changing the order. Increases with every change to the order.
             * Ignore an order webhook snapshot whose version is lower than one you have already
             * applied. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "order.partially_refunded". */
    "event_type"?: "order.partially_refunded";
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
 * The `order.partially_refunded` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type OrderPartiallyRefundedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookOrder}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`,
     * `setup_collection`, `invoice`, `loyalty`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.active_payment_review_id (Optional): string or
     * null. The earliest open or resolving payment review on this order's counted payments. `null`
     * when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. previous_attributes.active_payment_review_id.anyOf[1] (Value):
     * string. The earliest open or resolving payment review on this order's counted payments.
     * `null` when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     * previous_attributes.active_payment_review_id.anyOf[2] (Value): null.
     * previous_attributes.authorization_amounts (Optional): {@link
     * OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and still
     * capturable on the order's payments. previous_attributes.authorization_amounts.anyOf[1]
     * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}.
     * previous_attributes.authorization_amounts.anyOf[2] (Value): null.
     * previous_attributes.available_store_credit (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the customer
     * authorized to use store credit in this checkout. Available with the headless checkout token
     * for a merchant-named customer or a credential issued by checkout email confirmation. Omitted
     * when no credit is available. previous_attributes.available_store_credit.anyOf[1] (Value):
     * Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the
     * customer authorized to use store credit in this checkout. Available with the headless
     * checkout token for a merchant-named customer or a credential issued by checkout email
     * confirmation. Omitted when no credit is available.
     * previous_attributes.available_store_credit.anyOf[1][] (Value): {@link
     * OrderGiftCardSelectionPreviousAttributes}.
     * previous_attributes.available_store_credit.anyOf[2] (Value): null.
     * previous_attributes.buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes}
     * or null. Email and phone saved when payment started, from the pay request or checkout
     * session. After payment, Flint can fill an empty phone field on the linked customer and can
     * also fill an empty email field for checkout sessions.
     * previous_attributes.buyer_contact.anyOf[1] (Value): {@link
     * CheckoutBuyerContactPreviousAttributes}. previous_attributes.buyer_contact.anyOf[2] (Value):
     * null. previous_attributes.buyer_note (Optional): string or null. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[1] (Value): string. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[2] (Value): null. previous_attributes.charges
     * (Optional): Array of {@link OrderChargePreviousAttributes} or null. Charges added to the
     * order, such as delivery or service fees, each with its applied amount, tax, and refunded
     * amount. previous_attributes.charges.anyOf[1] (Value): Array of {@link
     * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or service
     * fees, each with its applied amount, tax, and refunded amount.
     * previous_attributes.charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
     * previous_attributes.charges.anyOf[2] (Value): null.
     * previous_attributes.checkout_billing_contact (Optional): {@link
     * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles for
     * billing details supplied by its Checkout or embedded payment credential. Omitted for buyer
     * credentials and when no billing details were recorded.
     * previous_attributes.checkout_billing_contact.anyOf[1] (Value): {@link
     * CheckoutBillingContactPreviousAttributes}.
     * previous_attributes.checkout_billing_contact.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_ids (Optional): Array of string or null. IDs of the
     * checkout sessions opened for this order. previous_attributes.checkout_session_ids.anyOf[1]
     * (Value): Array of string. IDs of the checkout sessions opened for this order.
     * previous_attributes.checkout_session_ids.anyOf[1][] (Value): string. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_ids.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The reference the
     * payment link URL or resolve request carried, such as your user ID. `null` when none was sent
     * or checkout did not start from a payment link. Returned only to merchant credentials;
     * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof
     * of identity. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The reference the payment
     * link URL or resolve request carried, such as your user ID. `null` when none was sent or
     * checkout did not start from a payment link. Returned only to merchant credentials; omitted
     * for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof of
     * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
     * previous_attributes.client_reference.anyOf[2] (Value): null. previous_attributes.closed_at
     * (Optional): string or null. When the order last closed. Present exactly when status is
     * closed. previous_attributes.closed_at.anyOf[1] (Value): string. When the order last closed.
     * Present exactly when status is closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.closed_at.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. Why the order closed. Present exactly when status is closed.
     * Flint returns other for an unrecognized reason and may add new values. Value enum:
     * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
     * "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[1] (Value): string. Why the order closed. Present
     * exactly when status is closed. Flint returns other for an unrecognized reason and may add
     * new values. Value enum: "invoice_voided", "paid", "closed_by_merchant", "checkout_expired",
     * "written_off", "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[2] (Value): null.
     * previous_attributes.closed_reason_message (Optional): string or null. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[1] (Value): string. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.custom_field_answers (Optional): Array of {@link
     * CustomFieldAnswerPreviousAttributes} or null. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. previous_attributes.custom_field_answers.anyOf[1] (Value): Array of
     * {@link CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. maxItems: 20. previous_attributes.custom_field_answers.anyOf[1][]
     * (Value): {@link CustomFieldAnswerPreviousAttributes}.
     * previous_attributes.custom_field_answers.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Customer summary included when `expand` names `customer`; `null` when expanded and
     * no customer is linked. Present only when `expand` includes `customer`; `null` when expanded
     * and there is no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer this
     * order belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. ID of the
     * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deferred_promotions (Optional): Array of {@link
     * DeferredPromotionPreviousAttributes} or null. Promotions accepted at subscription signup.
     * They attach when the subscription is provisioned and first discount its first charged cycle.
     * They do not discount this order and are separate from discounts and order totals. Always
     * present; empty when no promotions are deferred.
     * previous_attributes.deferred_promotions.anyOf[1] (Value): Array of {@link
     * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
     * attach when the subscription is provisioned and first discount its first charged cycle. They
     * do not discount this order and are separate from discounts and order totals. Always present;
     * empty when no promotions are deferred. previous_attributes.deferred_promotions.anyOf[1][]
     * (Value): {@link DeferredPromotionPreviousAttributes}.
     * previous_attributes.deferred_promotions.anyOf[2] (Value): null. previous_attributes.delivery
     * (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method, type and
     * recipient of governing_delivery_selection_id. The address remains in delivery_destination.
     * Omitted when no shipment or local-delivery selection governs the order.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * OrderDeliverySummaryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_destination (Optional): {@link
     * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
     * destination committed for this order. Payment freezes this value; fulfillment recipient
     * changes do not replace it. Omitted for a checkout session credential that doesn't act for
     * the customer the buyer verified. previous_attributes.delivery_destination.anyOf[1] (Value):
     * {@link OrderDeliveryDestinationPreviousAttributes}.
     * previous_attributes.delivery_destination.anyOf[2] (Value): null.
     * previous_attributes.discounts (Optional): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
     * each with its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1] (Value): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each with
     * its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. previous_attributes.discounts.anyOf[2]
     * (Value): null. previous_attributes.dispute_status (Optional): string or null. Aggregate
     * dispute state across the order's counted payment intents, excluding payment_returned. Always
     * returned to merchant credentials and omitted from buyer reads. Open states take precedence
     * in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
     * other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed;
     * none when no disputes count. List individual cases with GET
     * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
     * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
     * "needs_response", "under_review", "won", "lost", "prevented", "other".
     * previous_attributes.dispute_status.anyOf[1] (Value): string. Aggregate dispute state across
     * the order's counted payment intents, excluding payment_returned. Always returned to merchant
     * credentials and omitted from buyer reads. Open states take precedence in this order:
     * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise
     * the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no
     * disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
     * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
     * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won", "lost",
     * "prevented", "other". previous_attributes.dispute_status.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.fulfillment_status (Optional): string or null. Aggregate progress across
     * the order's fulfillment quantities. Units refunded before handoff are no longer required.
     * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
     * "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[1] (Value): string.
     * Aggregate progress across the order's fulfillment quantities. Units refunded before handoff
     * are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[2]
     * (Value): null. previous_attributes.fulfillments (Optional): Array of {@link
     * FulfillmentPreviousAttributes} or null. Fulfillments created for the order, each covering a
     * set of its line items. previous_attributes.fulfillments.anyOf[1] (Value): Array of {@link
     * FulfillmentPreviousAttributes}. Fulfillments created for the order, each covering a set of
     * its line items. previous_attributes.fulfillments.anyOf[1][] (Value): {@link
     * FulfillmentPreviousAttributes}. previous_attributes.fulfillments.anyOf[2] (Value): null.
     * previous_attributes.gift_card_estimate (Optional): {@link
     * OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how the order balance
     * splits between gift cards and the payment processor.
     * previous_attributes.gift_card_estimate.anyOf[1] (Value): {@link
     * OrderGiftCardEstimatePreviousAttributes}. previous_attributes.gift_card_estimate.anyOf[2]
     * (Value): null. previous_attributes.gift_card_settlements (Optional): Array of {@link
     * OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1] (Value): Array of
     * {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1][] (Value): {@link
     * OrderGiftCardSettlementPreviousAttributes}.
     * previous_attributes.gift_card_settlements.anyOf[2] (Value): null.
     * previous_attributes.gift_card_tender_enabled (Optional): boolean or null. Whether gift cards
     * can pay for this order now. Gift cards pay only USD orders that still accept changes, are
     * not subscription purchases, and whose merchant has at least one gift card that is not closed
     * in this environment. Gift cards cannot fund gift card purchases; this is false when those
     * purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent
     * but open card still counts. previous_attributes.gift_card_tender_enabled.anyOf[1] (Value):
     * boolean. Whether gift cards can pay for this order now. Gift cards pay only USD orders that
     * still accept changes, are not subscription purchases, and whose merchant has at least one
     * gift card that is not closed in this environment. Gift cards cannot fund gift card
     * purchases; this is false when those purchases leave no amount eligible for gift card tender.
     * Recomputed on each read; a spent but open card still counts.
     * previous_attributes.gift_card_tender_enabled.anyOf[2] (Value): null.
     * previous_attributes.gift_cards (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1] (Value): Array
     * of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1][] (Value):
     * {@link OrderGiftCardSelectionPreviousAttributes}. previous_attributes.gift_cards.anyOf[2]
     * (Value): null. previous_attributes.governing_delivery_selection_id (Optional): string or
     * null. ID of the delivery selection that governs this order, including pickup choices without
     * a delivery destination: the checkout's provisional selection before payment, and the
     * selection a payment committed after. Read it with GET
     * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order.
     * While set, change the destination through the delivery selection.
     * previous_attributes.governing_delivery_selection_id.anyOf[1] (Value): string. ID of the
     * delivery selection that governs this order, including pickup choices without a delivery
     * destination: the checkout's provisional selection before payment, and the selection a
     * payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}.
     * Null when no selection governs the order. While set, change the destination through the
     * delivery selection. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     * previous_attributes.governing_delivery_selection_id.anyOf[2] (Value): null.
     * previous_attributes.handover (Optional): Alternative shapes (see declared variants) or null.
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1] (Value): Alternative shapes (see declared variants).
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1].anyOf[1] (Value): {@link
     * OrderHandoverPreviousAttributes}. previous_attributes.handover.anyOf[1].anyOf[2] (Value):
     * object. previous_attributes.handover.anyOf[1].anyOf[2].location_id (Optional): string or
     * null. Active location with a complete address where the buyer receives the goods. Inventory
     * and automatic tax use this location.
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
     * location with a complete address where the buyer receives the goods. Inventory and automatic
     * tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null.
     * previous_attributes.handover.anyOf[2] (Value): null.
     * previous_attributes.has_unshipped_quantity (Optional): boolean or null. Whether any quantity
     * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
     * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local
     * delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or
     * on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
     * fulfillments, and completed fulfillments count as handed over. Failed and no-show
     * fulfillments count only through quantity they release. This field is computed at read time
     * and is independent of payment status. previous_attributes.has_unshipped_quantity.anyOf[1]
     * (Value): boolean. Whether any quantity is still waiting for handoff. True when
     * fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned
     * quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled,
     * in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries
     * still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
     * handed over. Failed and no-show fulfillments count only through quantity they release. This
     * field is computed at read time and is independent of payment status.
     * previous_attributes.has_unshipped_quantity.anyOf[2] (Value): null.
     * previous_attributes.internal_note (Optional): string or null. A note for your team. Buyer
     * reads leave it out. previous_attributes.internal_note.anyOf[1] (Value): string. A note for
     * your team. Buyer reads leave it out. previous_attributes.internal_note.anyOf[2] (Value):
     * null. previous_attributes.inventory_exception_reason (Optional): string or null. Why
     * inventory could not be committed after payment. The cause remains after resolution. Omitted
     * when no reason was recorded. Unrecognized reasons are returned as other; new values may be
     * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
     * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[1] (Value): string. Why inventory could
     * not be committed after payment. The cause remains after resolution. Omitted when no reason
     * was recorded. Unrecognized reasons are returned as other; new values may be added. Value
     * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
     * "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_resolution_message (Optional): string or null. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[1] (Value): string. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_status (Optional): string or null. Whether an
     * inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[1] (Value): string. Whether
     * an inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. The reservation
     * holding stock for this order, when one exists.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. The reservation
     * holding stock for this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked demand is
     * routed. Required before an order containing tracked variants can hold stock.
     * previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.invoice_id (Optional): string or null. The invoice associated with this
     * order. Null when the order has no linked invoice. A replacement invoice updates this ID.
     * Voiding an invoice preserves the link except when a subscription renewal resumes payment on
     * its order after stock becomes available. previous_attributes.invoice_id.anyOf[1] (Value):
     * string. The invoice associated with this order. Null when the order has no linked invoice. A
     * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
     * subscription renewal resumes payment on its order after stock becomes available. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.invoice_id.anyOf[2] (Value): null.
     * previous_attributes.is_on_payment_terms (Optional): boolean or null. Whether the order is on
     * payment terms: its invoice is issued, has a balance, and was due after the day it was
     * issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so
     * it changes without advancing the order's `version`. `false` for an order with no invoice, a
     * draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or
     * written off. previous_attributes.is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
     * order is on payment terms: its invoice is issued, has a balance, and was due after the day
     * it was issued. Fulfillment does not wait for payment while this is true. It follows the
     * invoice, so it changes without advancing the order's `version`. `false` for an order with no
     * invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
     * credited or written off. previous_attributes.is_on_payment_terms.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes} or null. Items the order sells, each with
     * its pricing, tax, and fulfillment quantities. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order
     * sells, each with its pricing, tax, and fulfillment quantities.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. Unique identifier for this order,
     * prefixed `ord_`. previous_attributes.order_id.anyOf[1] (Value): string. Unique identifier
     * for this order, prefixed `ord_`. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_number
     * (Optional): string or null. Human-readable order number for receipts and merchant reference.
     * previous_attributes.order_number.anyOf[1] (Value): string. Human-readable order number for
     * receipts and merchant reference. previous_attributes.order_number.anyOf[2] (Value): null.
     * previous_attributes.origin (Optional): string or null. How the order was created. invoice
     * means a Quick Pay invoice created the order; attaching an invoice to an existing order
     * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout",
     * "api", "subscription", "invoice". previous_attributes.origin.anyOf[1] (Value): string. How
     * the order was created. invoice means a Quick Pay invoice created the order; attaching an
     * invoice to an existing order preserves its origin. Value enum: "virtual_terminal",
     * "payment_link", "shop", "checkout", "api", "subscription", "invoice".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.paid_at (Optional):
     * string or null. When the current paid state began, including a final capture that releases
     * the remaining balance. A reversal that reopens the order clears this timestamp. `null` when
     * `payment_status` isn't `paid`, including an order whose balance was written off without
     * being paid. previous_attributes.paid_at.anyOf[1] (Value): string. When the current paid
     * state began, including a final capture that releases the remaining balance. A reversal that
     * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
     * including an order whose balance was written off without being paid. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value): null.
     * previous_attributes.payment_intent_ids (Optional): Array of string or null. IDs of the
     * payment intents created to collect this order.
     * previous_attributes.payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment
     * intents created to collect this order. previous_attributes.payment_intent_ids.anyOf[1][]
     * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_ids.anyOf[2] (Value): null.
     * previous_attributes.payment_intents (Optional): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
     * `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1] (Value):
     * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included
     * when `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1][]
     * (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
     * previous_attributes.payment_intents.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. Payment link that created
     * this order or started the subscription it renews. Absent for other orders. Filter GET
     * /v1/orders by payment_link_id to list a link's orders.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. Payment link that created this
     * order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders
     * by payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_status (Optional): string or null. Collection progress.
     * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
     * invoice write-off also completes collection without receiving the written-off amount. Value
     * enum: "unpaid", "partially_paid", "paid". previous_attributes.payment_status.anyOf[1]
     * (Value): string. Collection progress. Reversing a recorded invoice payment can move this
     * back to unpaid or partially_paid. An invoice write-off also completes collection without
     * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
     * previous_attributes.payment_status.anyOf[2] (Value): null.
     * previous_attributes.pending_order_edit_id (Optional): string or null. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials.
     * previous_attributes.pending_order_edit_id.anyOf[1] (Value): string. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials. Example:
     * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". previous_attributes.pending_order_edit_id.anyOf[2]
     * (Value): null. previous_attributes.placed_on_account_at (Optional): string or null. When the
     * buyer placed this order on account at checkout. Null when it was not placed on account.
     * previous_attributes.placed_on_account_at.anyOf[1] (Value): string. When the buyer placed
     * this order on account at checkout. Null when it was not placed on account. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.placed_on_account_at.anyOf[2] (Value): null.
     * previous_attributes.prepayment_order_id (Optional): string or null. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order.
     * previous_attributes.prepayment_order_id.anyOf[1] (Value): string. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.prepayment_order_id.anyOf[2] (Value):
     * null. previous_attributes.pricing_amounts (Optional): {@link
     * PricingAmountsPreviousAttributes} or null. The order's money totals: subtotal, discounts,
     * charges, tax, requested tip, and total. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null. previous_attributes.refund_ids
     * (Optional): Array of string or null. IDs of the refunds that name this order. This includes
     * refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`),
     * which never count toward `refund_status` or the order's refunded amounts.
     * previous_attributes.refund_ids.anyOf[1] (Value): Array of string. IDs of the refunds that
     * name this order. This includes refunds Flint makes to return a payment it couldn't accept
     * (`reason` `payment_returned`), which never count toward `refund_status` or the order's
     * refunded amounts. previous_attributes.refund_ids.anyOf[1][] (Value): string. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_ids.anyOf[2] (Value): null.
     * previous_attributes.refund_status (Optional): string or null. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.return_credit_settlements (Optional): Array of {@link
     * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
     * items the buyer returned, such as an exchange's replacement order. Included in
     * settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1]
     * (Value): Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
     * this order from items the buyer returned, such as an exchange's replacement order. Included
     * in settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1][]
     * (Value): {@link OrderReturnCreditSettlementPreviousAttributes}.
     * previous_attributes.return_credit_settlements.anyOf[2] (Value): null.
     * previous_attributes.return_resolution_id (Optional): string or null. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. previous_attributes.return_resolution_id.anyOf[1] (Value): string. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     * previous_attributes.return_resolution_id.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * OrderSettlementAmountsPreviousAttributes} or null. How much of the order has been paid,
     * refunded, credited, written off, and settled as tips, and what is still outstanding.
     * previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * OrderSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.shop_id (Optional): string or null. ID of the shop that
     * started checkout. previous_attributes.shop_id.anyOf[1] (Value): string. ID of the shop that
     * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     * previous_attributes.shop_id.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Whether the order still accepts changes and new payments. An order closed as
     * paid reopens if reversing a recorded invoice payment leaves an outstanding order balance.
     * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed
     * order. Value enum: "open", "closed". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the order still accepts changes and new payments. An order closed as paid reopens if
     * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
     * fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value
     * enum: "open", "closed". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.subscription (Optional): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes} or null. Subscription summary included when
     * `expand` names `subscription`; `null` when expanded and this order does not bill a
     * subscription. Present only when `expand` includes `subscription`; `null` when expanded and
     * there is no related subscription. previous_attributes.subscription.anyOf[1] (Value): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes}. previous_attributes.subscription.anyOf[2]
     * (Value): null. previous_attributes.subscription_cycle (Optional): integer or null. Charged
     * subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped
     * renewals do not advance the cycle. previous_attributes.subscription_cycle.anyOf[1] (Value):
     * integer. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
     * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
     * previous_attributes.subscription_cycle.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_changed_at (Optional): string or null. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it.
     * previous_attributes.subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     * previous_attributes.subscription_delivery_changed_at.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_number (Optional): integer or null. Position of
     * this delivery among the deliveries one charge paid for, starting at 2. Null when this is not
     * a prepaid delivery order. previous_attributes.subscription_delivery_number.anyOf[1] (Value):
     * integer. Position of this delivery among the deliveries one charge paid for, starting at 2.
     * Null when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
     * previous_attributes.subscription_delivery_number.anyOf[2] (Value): null.
     * previous_attributes.subscription_id (Optional): string or null. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM". previous_attributes.subscription_id.anyOf[2] (Value):
     * null. previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Plan summary included when
     * `expand` names `subscription_plan`; `null` when expanded and this order does not bill a
     * subscription plan. Present only when `expand` includes `subscription_plan`; `null` when
     * expanded and there is no related subscription plan.
     * previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV". previous_attributes.subscription_plan_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure
     * is allowed, and pay while open without an active attempt and with an outstanding balance or
     * payment-method setup available. Always present with merchant credentials. [] enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts now, independent of permissions.
     * Includes close when closure is allowed, and pay while open without an active attempt and
     * with an outstanding balance or payment-method setup available. Always present with merchant
     * credentials. [] enum: "close", "pay", "resolve_inventory_exception".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.tax (Optional): {@link OrderTaxPreviousAttributes} or
     * null. The order's tax state: whether tax is enabled, its status, location, exemption, and
     * per-jurisdiction rows. previous_attributes.tax.anyOf[1] (Value): {@link
     * OrderTaxPreviousAttributes}. previous_attributes.tax.anyOf[2] (Value): null.
     * previous_attributes.ticketed_event (Optional): {@link TicketedEventPreviousAttributes} or
     * null. Event and tickets this order sold through an event payment link. Absent on other
     * orders. previous_attributes.ticketed_event.anyOf[1] (Value): {@link
     * TicketedEventPreviousAttributes}. previous_attributes.ticketed_event.anyOf[2] (Value): null.
     * previous_attributes.tips (Optional): Array of {@link TipPreviousAttributes} or null. Tips on
     * the order, each with its requested, settled, and refunded amounts. A tip cleared before
     * payment stays listed as canceled. previous_attributes.tips.anyOf[1] (Value): Array of {@link
     * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and refunded
     * amounts. A tip cleared before payment stays listed as canceled.
     * previous_attributes.tips.anyOf[1][] (Value): {@link TipPreviousAttributes}.
     * previous_attributes.tips.anyOf[2] (Value): null. previous_attributes.updated_at (Optional):
     * string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Order version for optimistic concurrency. Send this value as
     * the expected version when changing the order. Increases with every change to the order.
     * Ignore an order webhook snapshot whose version is lower than one you have already applied.
     * previous_attributes.version.anyOf[1] (Value): integer. Order version for optimistic
     * concurrency. Send this value as the expected version when changing the order. Increases with
     * every change to the order. Ignore an order webhook snapshot whose version is lower than one
     * you have already applied. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`,
         * `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`,
         * `loyalty`.
         */
        "object": WebhookOrder;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. active_payment_review_id (Optional): string or
         * null. The earliest open or resolving payment review on this order's counted payments.
         * `null` when no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. active_payment_review_id.anyOf[1] (Value): string. The
         * earliest open or resolving payment review on this order's counted payments. `null` when
         * no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
         * active_payment_review_id.anyOf[2] (Value): null. authorization_amounts (Optional):
         * {@link OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and
         * still capturable on the order's payments. authorization_amounts.anyOf[1] (Value): {@link
         * OrderAuthorizationAmountsPreviousAttributes}. authorization_amounts.anyOf[2] (Value):
         * null. available_store_credit (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the
         * customer authorized to use store credit in this checkout. Available with the headless
         * checkout token for a merchant-named customer or a credential issued by checkout email
         * confirmation. Omitted when no credit is available. available_store_credit.anyOf[1]
         * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards
         * linked to the customer authorized to use store credit in this checkout. Available with
         * the headless checkout token for a merchant-named customer or a credential issued by
         * checkout email confirmation. Omitted when no credit is available.
         * available_store_credit.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. available_store_credit.anyOf[2] (Value):
         * null. buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes} or null.
         * Email and phone saved when payment started, from the pay request or checkout session.
         * After payment, Flint can fill an empty phone field on the linked customer and can also
         * fill an empty email field for checkout sessions. buyer_contact.anyOf[1] (Value): {@link
         * CheckoutBuyerContactPreviousAttributes}. buyer_contact.anyOf[2] (Value): null.
         * buyer_note (Optional): string or null. A note to the buyer. buyer_note.anyOf[1] (Value):
         * string. A note to the buyer. buyer_note.anyOf[2] (Value): null. charges (Optional):
         * Array of {@link OrderChargePreviousAttributes} or null. Charges added to the order, such
         * as delivery or service fees, each with its applied amount, tax, and refunded amount.
         * charges.anyOf[1] (Value): Array of {@link OrderChargePreviousAttributes}. Charges added
         * to the order, such as delivery or service fees, each with its applied amount, tax, and
         * refunded amount. charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
         * charges.anyOf[2] (Value): null. checkout_billing_contact (Optional): {@link
         * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles
         * for billing details supplied by its Checkout or embedded payment credential. Omitted for
         * buyer credentials and when no billing details were recorded.
         * checkout_billing_contact.anyOf[1] (Value): {@link
         * CheckoutBillingContactPreviousAttributes}. checkout_billing_contact.anyOf[2] (Value):
         * null. checkout_session_ids (Optional): Array of string or null. IDs of the checkout
         * sessions opened for this order. checkout_session_ids.anyOf[1] (Value): Array of string.
         * IDs of the checkout sessions opened for this order. checkout_session_ids.anyOf[1][]
         * (Value): string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". checkout_session_ids.anyOf[2]
         * (Value): null. client_reference (Optional): string or null. The reference the payment
         * link URL or resolve request carried, such as your user ID. `null` when none was sent or
         * checkout did not start from a payment link. Returned only to merchant credentials;
         * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not
         * proof of identity. Always present with merchant credentials. client_reference.anyOf[1]
         * (Value): string. The reference the payment link URL or resolve request carried, such as
         * your user ID. `null` when none was sent or checkout did not start from a payment link.
         * Returned only to merchant credentials; omitted for buyer credentials. Set by the buyer's
         * browser, so treat it as a claim, not proof of identity. Always present with merchant
         * credentials. minLength: 1. maxLength: 255. client_reference.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the order last closed. Present exactly when
         * status is closed. closed_at.anyOf[1] (Value): string. When the order last closed.
         * Present exactly when status is closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_reason (Optional):
         * string or null. Why the order closed. Present exactly when status is closed. Flint
         * returns other for an unrecognized reason and may add new values. Value enum:
         * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
         * "superseded", "return_resolution_canceled", "other". closed_reason.anyOf[1] (Value):
         * string. Why the order closed. Present exactly when status is closed. Flint returns other
         * for an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
         * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
         * "return_resolution_canceled", "other". closed_reason.anyOf[2] (Value): null.
         * closed_reason_message (Optional): string or null. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[1] (Value): string. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[2] (Value): null. created_at (Optional): string or null.
         * RFC3339 timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * custom_field_answers (Optional): Array of {@link CustomFieldAnswerPreviousAttributes} or
         * null. The buyer’s answers in question order. Flint records payment link answers when the
         * link is resolved and session-defined answers when payment starts. Each answer keeps the
         * field’s key, label, and type from that moment. Session-defined checkboxes appear even
         * when unchecked. Older payment link orders can instead have answers in metadata as
         * custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant
         * credentials; omitted for buyer credentials. Always present with merchant credentials.
         * custom_field_answers.anyOf[1] (Value): Array of {@link
         * CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
         * records payment link answers when the link is resolved and session-defined answers when
         * payment starts. Each answer keeps the field’s key, label, and type from that moment.
         * Session-defined checkboxes appear even when unchecked. Older payment link orders can
         * instead have answers in metadata as custom_field_<key>. Deleting the customer removes
         * the answers. Returned only to merchant credentials; omitted for buyer credentials.
         * Always present with merchant credentials. maxItems: 20. custom_field_answers.anyOf[1][]
         * (Value): {@link CustomFieldAnswerPreviousAttributes}. custom_field_answers.anyOf[2]
         * (Value): null. customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or
         * null. Customer summary included when `expand` names `customer`; `null` when expanded and
         * no customer is linked. Present only when `expand` includes `customer`; `null` when
         * expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. ID of the customer this order belongs to.
         * customer_id.anyOf[1] (Value): string. ID of the customer this order belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null.
         * deferred_promotions (Optional): Array of {@link DeferredPromotionPreviousAttributes} or
         * null. Promotions accepted at subscription signup. They attach when the subscription is
         * provisioned and first discount its first charged cycle. They do not discount this order
         * and are separate from discounts and order totals. Always present; empty when no
         * promotions are deferred. deferred_promotions.anyOf[1] (Value): Array of {@link
         * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
         * attach when the subscription is provisioned and first discount its first charged cycle.
         * They do not discount this order and are separate from discounts and order totals. Always
         * present; empty when no promotions are deferred. deferred_promotions.anyOf[1][] (Value):
         * {@link DeferredPromotionPreviousAttributes}. deferred_promotions.anyOf[2] (Value): null.
         * delivery (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method,
         * type and recipient of governing_delivery_selection_id. The address remains in
         * delivery_destination. Omitted when no shipment or local-delivery selection governs the
         * order. delivery.anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
         * delivery.anyOf[2] (Value): null. delivery_destination (Optional): {@link
         * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
         * destination committed for this order. Payment freezes this value; fulfillment recipient
         * changes do not replace it. Omitted for a checkout session credential that doesn't act
         * for the customer the buyer verified. delivery_destination.anyOf[1] (Value): {@link
         * OrderDeliveryDestinationPreviousAttributes}. delivery_destination.anyOf[2] (Value):
         * null. discounts (Optional): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
         * each with its amount, status, and the line items and charges it covers.
         * discounts.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each
         * with its amount, status, and the line items and charges it covers. discounts.anyOf[1][]
         * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. discounts.anyOf[2]
         * (Value): null. dispute_status (Optional): string or null. Aggregate dispute state across
         * the order's counted payment intents, excluding payment_returned. Always returned to
         * merchant credentials and omitted from buyer reads. Open states take precedence in this
         * order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
         * other. Otherwise the most severe closed state wins: lost, won, prevented,
         * inquiry_closed; none when no disputes count. List individual cases with GET
         * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
         * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
         * "needs_response", "under_review", "won", "lost", "prevented", "other".
         * dispute_status.anyOf[1] (Value): string. Aggregate dispute state across the order's
         * counted payment intents, excluding payment_returned. Always returned to merchant
         * credentials and omitted from buyer reads. Open states take precedence in this order:
         * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other.
         * Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none
         * when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}.
         * Always present with merchant credentials. Value enum: "none", "inquiry_needs_response",
         * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
         * "lost", "prevented", "other". dispute_status.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null.
         * fulfillment_status (Optional): string or null. Aggregate progress across the order's
         * fulfillment quantities. Units refunded before handoff are no longer required. Value
         * enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled", "not_applicable",
         * "closed". fulfillment_status.anyOf[1] (Value): string. Aggregate progress across the
         * order's fulfillment quantities. Units refunded before handoff are no longer required.
         * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
         * "not_applicable", "closed". fulfillment_status.anyOf[2] (Value): null. fulfillments
         * (Optional): Array of {@link FulfillmentPreviousAttributes} or null. Fulfillments created
         * for the order, each covering a set of its line items. fulfillments.anyOf[1] (Value):
         * Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for the order, each
         * covering a set of its line items. fulfillments.anyOf[1][] (Value): {@link
         * FulfillmentPreviousAttributes}. fulfillments.anyOf[2] (Value): null. gift_card_estimate
         * (Optional): {@link OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how
         * the order balance splits between gift cards and the payment processor.
         * gift_card_estimate.anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
         * gift_card_estimate.anyOf[2] (Value): null. gift_card_settlements (Optional): Array of
         * {@link OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions
         * applied to the order's payments. gift_card_settlements.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
         * order's payments. gift_card_settlements.anyOf[1][] (Value): {@link
         * OrderGiftCardSettlementPreviousAttributes}. gift_card_settlements.anyOf[2] (Value):
         * null. gift_card_tender_enabled (Optional): boolean or null. Whether gift cards can pay
         * for this order now. Gift cards pay only USD orders that still accept changes, are not
         * subscription purchases, and whose merchant has at least one gift card that is not closed
         * in this environment. Gift cards cannot fund gift card purchases; this is false when
         * those purchases leave no amount eligible for gift card tender. Recomputed on each read;
         * a spent but open card still counts. gift_card_tender_enabled.anyOf[1] (Value): boolean.
         * Whether gift cards can pay for this order now. Gift cards pay only USD orders that still
         * accept changes, are not subscription purchases, and whose merchant has at least one gift
         * card that is not closed in this environment. Gift cards cannot fund gift card purchases;
         * this is false when those purchases leave no amount eligible for gift card tender.
         * Recomputed on each read; a spent but open card still counts.
         * gift_card_tender_enabled.anyOf[2] (Value): null. gift_cards (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the
         * order, with each card's available balance. gift_cards.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order, with
         * each card's available balance. gift_cards.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. gift_cards.anyOf[2] (Value): null.
         * governing_delivery_selection_id (Optional): string or null. ID of the delivery selection
         * that governs this order, including pickup choices without a delivery destination: the
         * checkout's provisional selection before payment, and the selection a payment committed
         * after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no
         * selection governs the order. While set, change the destination through the delivery
         * selection. governing_delivery_selection_id.anyOf[1] (Value): string. ID of the delivery
         * selection that governs this order, including pickup choices without a delivery
         * destination: the checkout's provisional selection before payment, and the selection a
         * payment committed after. Read it with GET
         * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
         * order. While set, change the destination through the delivery selection. Example:
         * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". governing_delivery_selection_id.anyOf[2] (Value):
         * null. handover (Optional): Alternative shapes (see declared variants) or null. How the
         * buyer receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer
         * receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1].anyOf[1] (Value): {@link OrderHandoverPreviousAttributes}.
         * handover.anyOf[1].anyOf[2] (Value): object. handover.anyOf[1].anyOf[2].location_id
         * (Optional): string or null. Active location with a complete address where the buyer
         * receives the goods. Inventory and automatic tax use this location.
         * handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active location with a
         * complete address where the buyer receives the goods. Inventory and automatic tax use
         * this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. handover.anyOf[2]
         * (Value): null. has_unshipped_quantity (Optional): boolean or null. Whether any quantity
         * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
         * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or
         * local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed,
         * or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
         * fulfillments, and completed fulfillments count as handed over. Failed and no-show
         * fulfillments count only through quantity they release. This field is computed at read
         * time and is independent of payment status. has_unshipped_quantity.anyOf[1] (Value):
         * boolean. Whether any quantity is still waiting for handoff. True when fulfillment_status
         * is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
         * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
         * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count.
         * Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over.
         * Failed and no-show fulfillments count only through quantity they release. This field is
         * computed at read time and is independent of payment status.
         * has_unshipped_quantity.anyOf[2] (Value): null. internal_note (Optional): string or null.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[1] (Value): string.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[2] (Value): null.
         * inventory_exception_reason (Optional): string or null. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[1] (Value): string. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[2] (Value): null.
         * inventory_exception_resolution_message (Optional): string or null. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[1] (Value): string. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[2] (Value): null.
         * inventory_exception_status (Optional): string or null. Whether an inventory problem
         * after payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[1] (Value): string. Whether an inventory problem after
         * payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[2] (Value): null. inventory_reservation_id (Optional):
         * string or null. The reservation holding stock for this order, when one exists.
         * inventory_reservation_id.anyOf[1] (Value): string. The reservation holding stock for
         * this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * inventory_reservation_id.anyOf[2] (Value): null. inventory_routing_source (Optional):
         * {@link InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked
         * demand is routed. Required before an order containing tracked variants can hold stock.
         * inventory_routing_source.anyOf[1] (Value): {@link
         * InventoryRoutingSourcePreviousAttributes}. inventory_routing_source.anyOf[2] (Value):
         * null. invoice_id (Optional): string or null. The invoice associated with this order.
         * Null when the order has no linked invoice. A replacement invoice updates this ID.
         * Voiding an invoice preserves the link except when a subscription renewal resumes payment
         * on its order after stock becomes available. invoice_id.anyOf[1] (Value): string. The
         * invoice associated with this order. Null when the order has no linked invoice. A
         * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
         * subscription renewal resumes payment on its order after stock becomes available.
         * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null.
         * is_on_payment_terms (Optional): boolean or null. Whether the order is on payment terms:
         * its invoice is issued, has a balance, and was due after the day it was issued.
         * Fulfillment does not wait for payment while this is true. It follows the invoice, so it
         * changes without advancing the order's `version`. `false` for an order with no invoice, a
         * draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
         * credited or written off. is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
         * order is on payment terms: its invoice is issued, has a balance, and was due after the
         * day it was issued. Fulfillment does not wait for payment while this is true. It follows
         * the invoice, so it changes without advancing the order's `version`. `false` for an order
         * with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice
         * that is paid, credited or written off. is_on_payment_terms.anyOf[2] (Value): null.
         * line_items (Optional): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}
         * or null. Items the order sells, each with its pricing, tax, and fulfillment quantities.
         * line_items.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order sells, each with its
         * pricing, tax, and fulfillment quantities. line_items.anyOf[1][] (Value): {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. line_items.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. order_id (Optional): string or null.
         * Unique identifier for this order, prefixed `ord_`. order_id.anyOf[1] (Value): string.
         * Unique identifier for this order, prefixed `ord_`. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_number
         * (Optional): string or null. Human-readable order number for receipts and merchant
         * reference. order_number.anyOf[1] (Value): string. Human-readable order number for
         * receipts and merchant reference. order_number.anyOf[2] (Value): null. origin (Optional):
         * string or null. How the order was created. invoice means a Quick Pay invoice created the
         * order; attaching an invoice to an existing order preserves its origin. Value enum:
         * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
         * "invoice". origin.anyOf[1] (Value): string. How the order was created. invoice means a
         * Quick Pay invoice created the order; attaching an invoice to an existing order preserves
         * its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout", "api",
         * "subscription", "invoice". origin.anyOf[2] (Value): null. paid_at (Optional): string or
         * null. When the current paid state began, including a final capture that releases the
         * remaining balance. A reversal that reopens the order clears this timestamp. `null` when
         * `payment_status` isn't `paid`, including an order whose balance was written off without
         * being paid. paid_at.anyOf[1] (Value): string. When the current paid state began,
         * including a final capture that releases the remaining balance. A reversal that reopens
         * the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an
         * order whose balance was written off without being paid. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_intent_ids (Optional):
         * Array of string or null. IDs of the payment intents created to collect this order.
         * payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment intents created
         * to collect this order. payment_intent_ids.anyOf[1][] (Value): string. Example:
         * "pi_01KEZF7C00G8H9D509YEV22P7R". payment_intent_ids.anyOf[2] (Value): null.
         * payment_intents (Optional): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
         * `expand` names `payment_intents`. payment_intents.anyOf[1] (Value): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included when `expand`
         * names `payment_intents`. payment_intents.anyOf[1][] (Value): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. payment_intents.anyOf[2] (Value): null.
         * payment_link_id (Optional): string or null. Payment link that created this order or
         * started the subscription it renews. Absent for other orders. Filter GET /v1/orders by
         * payment_link_id to list a link's orders. payment_link_id.anyOf[1] (Value): string.
         * Payment link that created this order or started the subscription it renews. Absent for
         * other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_status
         * (Optional): string or null. Collection progress. Reversing a recorded invoice payment
         * can move this back to unpaid or partially_paid. An invoice write-off also completes
         * collection without receiving the written-off amount. Value enum: "unpaid",
         * "partially_paid", "paid". payment_status.anyOf[1] (Value): string. Collection progress.
         * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
         * invoice write-off also completes collection without receiving the written-off amount.
         * Value enum: "unpaid", "partially_paid", "paid". payment_status.anyOf[2] (Value): null.
         * pending_order_edit_id (Optional): string or null. The order edit waiting for its balance
         * payment. While it is set, the units that edit removes can't join a fulfillment and the
         * order refuses another edit. `null` when there is none. Omitted for buyer credentials.
         * Always present with merchant credentials. pending_order_edit_id.anyOf[1] (Value):
         * string. The order edit waiting for its balance payment. While it is set, the units that
         * edit removes can't join a fulfillment and the order refuses another edit. `null` when
         * there is none. Omitted for buyer credentials. Always present with merchant credentials.
         * Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A". pending_order_edit_id.anyOf[2] (Value): null.
         * placed_on_account_at (Optional): string or null. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account.
         * placed_on_account_at.anyOf[1] (Value): string. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". placed_on_account_at.anyOf[2] (Value): null. prepayment_order_id
         * (Optional): string or null. Order that paid for this prepaid delivery. Null when this is
         * not a prepaid delivery order. prepayment_order_id.anyOf[1] (Value): string. Order that
         * paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". prepayment_order_id.anyOf[2] (Value): null.
         * pricing_amounts (Optional): {@link PricingAmountsPreviousAttributes} or null. The
         * order's money totals: subtotal, discounts, charges, tax, requested tip, and total.
         * pricing_amounts.anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}.
         * pricing_amounts.anyOf[2] (Value): null. refund_ids (Optional): Array of string or null.
         * IDs of the refunds that name this order. This includes refunds Flint makes to return a
         * payment it couldn't accept (`reason` `payment_returned`), which never count toward
         * `refund_status` or the order's refunded amounts. refund_ids.anyOf[1] (Value): Array of
         * string. IDs of the refunds that name this order. This includes refunds Flint makes to
         * return a payment it couldn't accept (`reason` `payment_returned`), which never count
         * toward `refund_status` or the order's refunded amounts. refund_ids.anyOf[1][] (Value):
         * string. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refund_ids.anyOf[2] (Value): null.
         * refund_status (Optional): string or null. Refund progress for collected money. Refunds
         * with `reason` `payment_returned` return money the order never received and don't count.
         * Value enum: "none", "partially_refunded", "refunded". refund_status.anyOf[1] (Value):
         * string. Refund progress for collected money. Refunds with `reason` `payment_returned`
         * return money the order never received and don't count. Value enum: "none",
         * "partially_refunded", "refunded". refund_status.anyOf[2] (Value): null.
         * return_credit_settlements (Optional): Array of {@link
         * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1] (Value): Array of
         * {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1][] (Value): {@link
         * OrderReturnCreditSettlementPreviousAttributes}. return_credit_settlements.anyOf[2]
         * (Value): null. return_resolution_id (Optional): string or null. ID of the return
         * resolution that created this order as a replacement. Omitted for orders a return did not
         * create. return_resolution_id.anyOf[1] (Value): string. ID of the return resolution that
         * created this order as a replacement. Omitted for orders a return did not create.
         * Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". return_resolution_id.anyOf[2] (Value):
         * null. settlement_amounts (Optional): {@link OrderSettlementAmountsPreviousAttributes} or
         * null. How much of the order has been paid, refunded, credited, written off, and settled
         * as tips, and what is still outstanding. settlement_amounts.anyOf[1] (Value): {@link
         * OrderSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value): null.
         * shop_id (Optional): string or null. ID of the shop that started checkout.
         * shop_id.anyOf[1] (Value): string. ID of the shop that started checkout. Example:
         * "shop_01KEZF7C005VQBPV4FZHDZPAHE". shop_id.anyOf[2] (Value): null. status (Optional):
         * string or null. Whether the order still accepts changes and new payments. An order
         * closed as paid reopens if reversing a recorded invoice payment leaves an outstanding
         * order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits
         * continue on a closed order. Value enum: "open", "closed". status.anyOf[1] (Value):
         * string. Whether the order still accepts changes and new payments. An order closed as
         * paid reopens if reversing a recorded invoice payment leaves an outstanding order
         * balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on
         * a closed order. Value enum: "open", "closed". status.anyOf[2] (Value): null.
         * subscription (Optional): {@link ExpandedSubscriptionSummaryPreviousAttributes} or null.
         * Subscription summary included when `expand` names `subscription`; `null` when expanded
         * and this order does not bill a subscription. Present only when `expand` includes
         * `subscription`; `null` when expanded and there is no related subscription.
         * subscription.anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}.
         * subscription.anyOf[2] (Value): null. subscription_cycle (Optional): integer or null.
         * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries
         * and skipped renewals do not advance the cycle. subscription_cycle.anyOf[1] (Value):
         * integer. Charged subscription cycle associated with this order. Signup is cycle 1;
         * unpaid retries and skipped renewals do not advance the cycle. Format: uint64. minimum:
         * 0. subscription_cycle.anyOf[2] (Value): null. subscription_delivery_changed_at
         * (Optional): string or null. Time the subscriber changed delivery after this paid renewal
         * was prepared. The order keeps its committed destination until you correct it or refund
         * and replace it. subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
         * subscriber changed delivery after this paid renewal was prepared. The order keeps its
         * committed destination until you correct it or refund and replace it. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". subscription_delivery_changed_at.anyOf[2] (Value):
         * null. subscription_delivery_number (Optional): integer or null. Position of this
         * delivery among the deliveries one charge paid for, starting at 2. Null when this is not
         * a prepaid delivery order. subscription_delivery_number.anyOf[1] (Value): integer.
         * Position of this delivery among the deliveries one charge paid for, starting at 2. Null
         * when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
         * subscription_delivery_number.anyOf[2] (Value): null. subscription_id (Optional): string
         * or null. ID of the subscription this order bills. Absent on an order that isn't from a
         * subscription. subscription_id.anyOf[1] (Value): string. ID of the subscription this
         * order bills. Absent on an order that isn't from a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes}
         * or null. Plan summary included when `expand` names `subscription_plan`; `null` when
         * expanded and this order does not bill a subscription plan. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. ID of the subscription plan this
         * order bills. Absent on an order that isn't from a subscription.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan this order
         * bills. Absent on an order that isn't from a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * now, independent of permissions. Includes close when closure is allowed, and pay while
         * open without an active attempt and with an outstanding balance or payment-method setup
         * available. Always present with merchant credentials. [] enum: "close", "pay",
         * "resolve_inventory_exception". supported_actions.anyOf[1] (Value): Array of string.
         * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
         * closure is allowed, and pay while open without an active attempt and with an outstanding
         * balance or payment-method setup available. Always present with merchant credentials. []
         * enum: "close", "pay", "resolve_inventory_exception". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "close", "pay", "resolve_inventory_exception".
         * supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * OrderTaxPreviousAttributes} or null. The order's tax state: whether tax is enabled, its
         * status, location, exemption, and per-jurisdiction rows. tax.anyOf[1] (Value): {@link
         * OrderTaxPreviousAttributes}. tax.anyOf[2] (Value): null. ticketed_event (Optional):
         * {@link TicketedEventPreviousAttributes} or null. Event and tickets this order sold
         * through an event payment link. Absent on other orders. ticketed_event.anyOf[1] (Value):
         * {@link TicketedEventPreviousAttributes}. ticketed_event.anyOf[2] (Value): null. tips
         * (Optional): Array of {@link TipPreviousAttributes} or null. Tips on the order, each with
         * its requested, settled, and refunded amounts. A tip cleared before payment stays listed
         * as canceled. tips.anyOf[1] (Value): Array of {@link TipPreviousAttributes}. Tips on the
         * order, each with its requested, settled, and refunded amounts. A tip cleared before
         * payment stays listed as canceled. tips.anyOf[1][] (Value): {@link
         * TipPreviousAttributes}. tips.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Order version for optimistic concurrency. Send this value
         * as the expected version when changing the order. Increases with every change to the
         * order. Ignore an order webhook snapshot whose version is lower than one you have already
         * applied. version.anyOf[1] (Value): integer. Order version for optimistic concurrency.
         * Send this value as the expected version when changing the order. Increases with every
         * change to the order. Ignore an order webhook snapshot whose version is lower than one
         * you have already applied. Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The earliest open or resolving payment review on this order's counted payments.
             * `null` when no review is open or resolving. List reviews with GET
             * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always
             * present with merchant credentials. anyOf[1] (Value): string. The earliest open or
             * resolving payment review on this order's counted payments. `null` when no review is
             * open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open.
             * Omitted for buyer credentials. Always present with merchant credentials. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "active_payment_review_id"?: ((string) | (null));
            /**
             * The amounts authorized and still capturable on the order's payments. anyOf[1]
             * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            /**
             * Spendable cards linked to the customer authorized to use store credit in this
             * checkout. Available with the headless checkout token for a merchant-named customer
             * or a credential issued by checkout email confirmation. Omitted when no credit is
             * available. anyOf[1] (Value): Array of {@link
             * OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the customer
             * authorized to use store credit in this checkout. Available with the headless
             * checkout token for a merchant-named customer or a credential issued by checkout
             * email confirmation. Omitted when no credit is available. anyOf[1][] (Value): {@link
             * OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * Email and phone saved when payment started, from the pay request or checkout
             * session. After payment, Flint can fill an empty phone field on the linked customer
             * and can also fill an empty email field for checkout sessions. anyOf[1] (Value):
             * {@link CheckoutBuyerContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            /**
             * A note to the buyer. anyOf[1] (Value): string. A note to the buyer. anyOf[2]
             * (Value): null.
             */
            "buyer_note"?: ((string) | (null));
            /**
             * Charges added to the order, such as delivery or service fees, each with its applied
             * amount, tax, and refunded amount. anyOf[1] (Value): Array of {@link
             * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or
             * service fees, each with its applied amount, tax, and refunded amount. anyOf[1][]
             * (Value): {@link OrderChargePreviousAttributes}. anyOf[2] (Value): null.
             */
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            /**
             * Read the order after payment settles for billing details supplied by its Checkout or
             * embedded payment credential. Omitted for buyer credentials and when no billing
             * details were recorded. anyOf[1] (Value): {@link
             * CheckoutBillingContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            /**
             * IDs of the checkout sessions opened for this order. anyOf[1] (Value): Array of
             * string. IDs of the checkout sessions opened for this order. anyOf[1][] (Value):
             * string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_ids"?: ((Array<string>) | (null));
            /**
             * The reference the payment link URL or resolve request carried, such as your user ID.
             * `null` when none was sent or checkout did not start from a payment link. Returned
             * only to merchant credentials; omitted for buyer credentials. Set by the buyer's
             * browser, so treat it as a claim, not proof of identity. Always present with merchant
             * credentials. anyOf[1] (Value): string. The reference the payment link URL or resolve
             * request carried, such as your user ID. `null` when none was sent or checkout did not
             * start from a payment link. Returned only to merchant credentials; omitted for buyer
             * credentials. Set by the buyer's browser, so treat it as a claim, not proof of
             * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * When the order last closed. Present exactly when status is closed. anyOf[1] (Value):
             * string. When the order last closed. Present exactly when status is closed. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * Why the order closed. Present exactly when status is closed. Flint returns other for
             * an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[1] (Value): string. Why the order
             * closed. Present exactly when status is closed. Flint returns other for an
             * unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[2] (Value): null.
             */
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The caller note supplied when closing the order. System closures leave it absent. It
             * is not shown to the buyer. anyOf[1] (Value): string. The caller note supplied when
             * closing the order. System closures leave it absent. It is not shown to the buyer.
             * anyOf[2] (Value): null.
             */
            "closed_reason_message"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): Array of {@link CustomFieldAnswerPreviousAttributes}.
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. maxItems: 20. anyOf[1][] (Value): {@link
             * CustomFieldAnswerPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            /**
             * Customer summary included when `expand` names `customer`; `null` when expanded and
             * no customer is linked. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer this order belongs to. anyOf[1] (Value): string. ID of the
             * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Promotions accepted at subscription signup. They attach when the subscription is
             * provisioned and first discount its first charged cycle. They do not discount this
             * order and are separate from discounts and order totals. Always present; empty when
             * no promotions are deferred. anyOf[1] (Value): Array of {@link
             * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup.
             * They attach when the subscription is provisioned and first discount its first
             * charged cycle. They do not discount this order and are separate from discounts and
             * order totals. Always present; empty when no promotions are deferred. anyOf[1][]
             * (Value): {@link DeferredPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            /**
             * Method, type and recipient of governing_delivery_selection_id. The address remains
             * in delivery_destination. Omitted when no shipment or local-delivery selection
             * governs the order. anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            /**
             * The shipment or local-delivery destination committed for this order. Payment freezes
             * this value; fulfillment recipient changes do not replace it. Omitted for a checkout
             * session credential that doesn't act for the customer the buyer verified. anyOf[1]
             * (Value): {@link OrderDeliveryDestinationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            /**
             * Discounts applied to the order, each with its amount, status, and the line items and
             * charges it covers. anyOf[1] (Value): Array of {@link
             * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order,
             * each with its amount, status, and the line items and charges it covers. anyOf[1][]
             * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            /**
             * Aggregate dispute state across the order's counted payment intents, excluding
             * payment_returned. Always returned to merchant credentials and omitted from buyer
             * reads. Open states take precedence in this order: needs_response, under_review,
             * inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe
             * closed state wins: lost, won, prevented, inquiry_closed; none when no disputes
             * count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
             * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
             * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
             * "lost", "prevented", "other". anyOf[1] (Value): string. Aggregate dispute state
             * across the order's counted payment intents, excluding payment_returned. Always
             * returned to merchant credentials and omitted from buyer reads. Open states take
             * precedence in this order: needs_response, under_review, inquiry_needs_response,
             * inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won,
             * prevented, inquiry_closed; none when no disputes count. List individual cases with
             * GET /v1/disputes?order_id={order_id}. Always present with merchant credentials.
             * Value enum: "none", "inquiry_needs_response", "inquiry_under_review",
             * "inquiry_closed", "needs_response", "under_review", "won", "lost", "prevented",
             * "other". anyOf[2] (Value): null.
             */
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[1] (Value): string.
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[2] (Value): null.
             */
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            /**
             * Fulfillments created for the order, each covering a set of its line items. anyOf[1]
             * (Value): Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for
             * the order, each covering a set of its line items. anyOf[1][] (Value): {@link
             * FulfillmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            /**
             * An estimate of how the order balance splits between gift cards and the payment
             * processor. anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            /**
             * The gift card redemptions applied to the order's payments. anyOf[1] (Value): Array
             * of {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions
             * applied to the order's payments. anyOf[1][] (Value): {@link
             * OrderGiftCardSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            /**
             * Whether gift cards can pay for this order now. Gift cards pay only USD orders that
             * still accept changes, are not subscription purchases, and whose merchant has at
             * least one gift card that is not closed in this environment. Gift cards cannot fund
             * gift card purchases; this is false when those purchases leave no amount eligible for
             * gift card tender. Recomputed on each read; a spent but open card still counts.
             * anyOf[1] (Value): boolean. Whether gift cards can pay for this order now. Gift cards
             * pay only USD orders that still accept changes, are not subscription purchases, and
             * whose merchant has at least one gift card that is not closed in this environment.
             * Gift cards cannot fund gift card purchases; this is false when those purchases leave
             * no amount eligible for gift card tender. Recomputed on each read; a spent but open
             * card still counts. anyOf[2] (Value): null.
             */
            "gift_card_tender_enabled"?: ((boolean) | (null));
            /**
             * Gift cards available to pay the order, with each card's available balance. anyOf[1]
             * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards
             * available to pay the order, with each card's available balance. anyOf[1][] (Value):
             * {@link OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * ID of the delivery selection that governs this order, including pickup choices
             * without a delivery destination: the checkout's provisional selection before payment,
             * and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. anyOf[1]
             * (Value): string. ID of the delivery selection that governs this order, including
             * pickup choices without a delivery destination: the checkout's provisional selection
             * before payment, and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. Example:
             * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". anyOf[2] (Value): null.
             */
            "governing_delivery_selection_id"?: ((string) | (null));
            /**
             * How the buyer receives goods at a location in place of a delivery selection. Payment
             * records a completed carry-out or creates an open pickup. Absent without a handover.
             * anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer receives
             * goods at a location in place of a delivery selection. Payment records a completed
             * carry-out or creates an open pickup. Absent without a handover. anyOf[1].anyOf[1]
             * (Value): {@link OrderHandoverPreviousAttributes}. anyOf[1].anyOf[2] (Value): object.
             * anyOf[1].anyOf[2].location_id (Optional): string or null. Active location with a
             * complete address where the buyer receives the goods. Inventory and automatic tax use
             * this location. anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
             * location with a complete address where the buyer receives the goods. Inventory and
             * automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             * anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                /**
                 * Active location with a complete address where the buyer receives the goods.
                 * Inventory and automatic tax use this location. anyOf[1] (Value): string. Active
                 * location with a complete address where the buyer receives the goods. Inventory
                 * and automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
                 * anyOf[2] (Value): null.
                 */
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            /**
             * Whether any quantity is still waiting for handoff. True when fulfillment_status is
             * not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
             * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
             * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still
             * count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
             * handed over. Failed and no-show fulfillments count only through quantity they
             * release. This field is computed at read time and is independent of payment status.
             * anyOf[1] (Value): boolean. Whether any quantity is still waiting for handoff. True
             * when fulfillment_status is not_fulfilled or partially_fulfilled and the order has
             * unassigned quantity or a shipment, pickup, or local delivery in pending, accepted,
             * scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and
             * local deliveries still count. Ready pickups, dispatched fulfillments, and completed
             * fulfillments count as handed over. Failed and no-show fulfillments count only
             * through quantity they release. This field is computed at read time and is
             * independent of payment status. anyOf[2] (Value): null.
             */
            "has_unshipped_quantity"?: ((boolean) | (null));
            /**
             * A note for your team. Buyer reads leave it out. anyOf[1] (Value): string. A note for
             * your team. Buyer reads leave it out. anyOf[2] (Value): null.
             */
            "internal_note"?: ((string) | (null));
            /**
             * Why inventory could not be committed after payment. The cause remains after
             * resolution. Omitted when no reason was recorded. Unrecognized reasons are returned
             * as other; new values may be added. Value enum: "inventory_deduction_failed",
             * "inventory_handoff_failed", "auto_refund_required", "auto_refund_failed",
             * "policy_resolution_failed", "other". anyOf[1] (Value): string. Why inventory could
             * not be committed after payment. The cause remains after resolution. Omitted when no
             * reason was recorded. Unrecognized reasons are returned as other; new values may be
             * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
             * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
             * anyOf[2] (Value): null.
             */
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The merchant note supplied when resolving the inventory exception. It is not shown
             * to the buyer. anyOf[1] (Value): string. The merchant note supplied when resolving
             * the inventory exception. It is not shown to the buyer. anyOf[2] (Value): null.
             */
            "inventory_exception_resolution_message"?: ((string) | (null));
            /**
             * Whether an inventory problem after payment needs attention. Value enum:
             * "paid_inventory_failed", "resolved". anyOf[1] (Value): string. Whether an inventory
             * problem after payment needs attention. Value enum: "paid_inventory_failed",
             * "resolved". anyOf[2] (Value): null.
             */
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            /**
             * The reservation holding stock for this order, when one exists. anyOf[1] (Value):
             * string. The reservation holding stock for this order, when one exists. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * Where this order's tracked demand is routed. Required before an order containing
             * tracked variants can hold stock. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * The invoice associated with this order. Null when the order has no linked invoice. A
             * replacement invoice updates this ID. Voiding an invoice preserves the link except
             * when a subscription renewal resumes payment on its order after stock becomes
             * available. anyOf[1] (Value): string. The invoice associated with this order. Null
             * when the order has no linked invoice. A replacement invoice updates this ID. Voiding
             * an invoice preserves the link except when a subscription renewal resumes payment on
             * its order after stock becomes available. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             * anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Whether the order is on payment terms: its invoice is issued, has a balance, and was
             * due after the day it was issued. Fulfillment does not wait for payment while this is
             * true. It follows the invoice, so it changes without advancing the order's `version`.
             * `false` for an order with no invoice, a draft or voided invoice, an invoice due on
             * receipt, and an invoice that is paid, credited or written off. anyOf[1] (Value):
             * boolean. Whether the order is on payment terms: its invoice is issued, has a
             * balance, and was due after the day it was issued. Fulfillment does not wait for
             * payment while this is true. It follows the invoice, so it changes without advancing
             * the order's `version`. `false` for an order with no invoice, a draft or voided
             * invoice, an invoice due on receipt, and an invoice that is paid, credited or written
             * off. anyOf[2] (Value): null.
             */
            "is_on_payment_terms"?: ((boolean) | (null));
            /**
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1] (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}.
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1][] (Value): {@link WebhookSnapshotOrderLineItemPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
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
             * Unique identifier for this order, prefixed `ord_`. anyOf[1] (Value): string. Unique
             * identifier for this order, prefixed `ord_`. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Human-readable order number for receipts and merchant reference. anyOf[1] (Value):
             * string. Human-readable order number for receipts and merchant reference. anyOf[2]
             * (Value): null.
             */
            "order_number"?: ((string) | (null));
            /**
             * How the order was created. invoice means a Quick Pay invoice created the order;
             * attaching an invoice to an existing order preserves its origin. Value enum:
             * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
             * "invoice". anyOf[1] (Value): string. How the order was created. invoice means a
             * Quick Pay invoice created the order; attaching an invoice to an existing order
             * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop",
             * "checkout", "api", "subscription", "invoice". anyOf[2] (Value): null.
             */
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            /**
             * When the current paid state began, including a final capture that releases the
             * remaining balance. A reversal that reopens the order clears this timestamp. `null`
             * when `payment_status` isn't `paid`, including an order whose balance was written off
             * without being paid. anyOf[1] (Value): string. When the current paid state began,
             * including a final capture that releases the remaining balance. A reversal that
             * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
             * including an order whose balance was written off without being paid. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * IDs of the payment intents created to collect this order. anyOf[1] (Value): Array of
             * string. IDs of the payment intents created to collect this order. anyOf[1][]
             * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
             */
            "payment_intent_ids"?: ((Array<string>) | (null));
            /**
             * Payment intents included when `expand` names `payment_intents`. anyOf[1] (Value):
             * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents
             * included when `expand` names `payment_intents`. anyOf[1][] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            /**
             * Payment link that created this order or started the subscription it renews. Absent
             * for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders.
             * anyOf[1] (Value): string. Payment link that created this order or started the
             * subscription it renews. Absent for other orders. Filter GET /v1/orders by
             * payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
             * anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Collection progress. Reversing a recorded invoice payment can move this back to
             * unpaid or partially_paid. An invoice write-off also completes collection without
             * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
             * anyOf[1] (Value): string. Collection progress. Reversing a recorded invoice payment
             * can move this back to unpaid or partially_paid. An invoice write-off also completes
             * collection without receiving the written-off amount. Value enum: "unpaid",
             * "partially_paid", "paid". anyOf[2] (Value): null.
             */
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            /**
             * The order edit waiting for its balance payment. While it is set, the units that edit
             * removes can't join a fulfillment and the order refuses another edit. `null` when
             * there is none. Omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): string. The order edit waiting for its balance
             * payment. While it is set, the units that edit removes can't join a fulfillment and
             * the order refuses another edit. `null` when there is none. Omitted for buyer
             * credentials. Always present with merchant credentials. Example:
             * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". anyOf[2] (Value): null.
             */
            "pending_order_edit_id"?: ((string) | (null));
            /**
             * When the buyer placed this order on account at checkout. Null when it was not placed
             * on account. anyOf[1] (Value): string. When the buyer placed this order on account at
             * checkout. Null when it was not placed on account. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "placed_on_account_at"?: ((string) | (null));
            /**
             * Order that paid for this prepaid delivery. Null when this is not a prepaid delivery
             * order. anyOf[1] (Value): string. Order that paid for this prepaid delivery. Null
             * when this is not a prepaid delivery order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "prepayment_order_id"?: ((string) | (null));
            /**
             * The order's money totals: subtotal, discounts, charges, tax, requested tip, and
             * total. anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1] (Value): Array of string.
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1][] (Value): string.
             * Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
             */
            "refund_ids"?: ((Array<string>) | (null));
            /**
             * Refund progress for collected money. Refunds with `reason` `payment_returned` return
             * money the order never received and don't count. Value enum: "none",
             * "partially_refunded", "refunded". anyOf[1] (Value): string. Refund progress for
             * collected money. Refunds with `reason` `payment_returned` return money the order
             * never received and don't count. Value enum: "none", "partially_refunded",
             * "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Value applied to this order from items the buyer returned, such as an exchange's
             * replacement order. Included in settlement_amounts.paid_money. anyOf[1] (Value):
             * Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
             * this order from items the buyer returned, such as an exchange's replacement order.
             * Included in settlement_amounts.paid_money. anyOf[1][] (Value): {@link
             * OrderReturnCreditSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            /**
             * ID of the return resolution that created this order as a replacement. Omitted for
             * orders a return did not create. anyOf[1] (Value): string. ID of the return
             * resolution that created this order as a replacement. Omitted for orders a return did
             * not create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". anyOf[2] (Value): null.
             */
            "return_resolution_id"?: ((string) | (null));
            /**
             * How much of the order has been paid, refunded, credited, written off, and settled as
             * tips, and what is still outstanding. anyOf[1] (Value): {@link
             * OrderSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            /**
             * ID of the shop that started checkout. anyOf[1] (Value): string. ID of the shop that
             * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". anyOf[2] (Value):
             * null.
             */
            "shop_id"?: ((string) | (null));
            /**
             * Whether the order still accepts changes and new payments. An order closed as paid
             * reopens if reversing a recorded invoice payment leaves an outstanding order balance.
             * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a
             * closed order. Value enum: "open", "closed". anyOf[1] (Value): string. Whether the
             * order still accepts changes and new payments. An order closed as paid reopens if
             * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
             * fulfillment, disputes, returns, and metadata or note edits continue on a closed
             * order. Value enum: "open", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "closed" | (string & {})) | (null));
            /**
             * Subscription summary included when `expand` names `subscription`; `null` when
             * expanded and this order does not bill a subscription. Present only when `expand`
             * includes `subscription`; `null` when expanded and there is no related subscription.
             * anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            /**
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. anyOf[1] (Value): integer.
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "subscription_cycle"?: ((number) | (null));
            /**
             * Time the subscriber changed delivery after this paid renewal was prepared. The order
             * keeps its committed destination until you correct it or refund and replace it.
             * anyOf[1] (Value): string. Time the subscriber changed delivery after this paid
             * renewal was prepared. The order keeps its committed destination until you correct it
             * or refund and replace it. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_changed_at"?: ((string) | (null));
            /**
             * Position of this delivery among the deliveries one charge paid for, starting at 2.
             * Null when this is not a prepaid delivery order. anyOf[1] (Value): integer. Position
             * of this delivery among the deliveries one charge paid for, starting at 2. Null when
             * this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_number"?: ((number) | (null));
            /**
             * ID of the subscription this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription this order bills.
             * Absent on an order that isn't from a subscription. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Plan summary included when `expand` names `subscription_plan`; `null` when expanded
             * and this order does not bill a subscription plan. Present only when `expand`
             * includes `subscription_plan`; `null` when expanded and there is no related
             * subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * ID of the subscription plan this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription plan this order
             * bills. Absent on an order that isn't from a subscription. Example:
             * "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
             * closure is allowed, and pay while open without an active attempt and with an
             * outstanding balance or payment-method setup available. Always present with merchant
             * credentials. [] enum: "close", "pay", "resolve_inventory_exception". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts now, independent of
             * permissions. Includes close when closure is allowed, and pay while open without an
             * active attempt and with an outstanding balance or payment-method setup available.
             * Always present with merchant credentials. [] enum: "close", "pay",
             * "resolve_inventory_exception". anyOf[1][] (Value): string. Value enum: "close",
             * "pay", "resolve_inventory_exception". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            /**
             * The order's tax state: whether tax is enabled, its status, location, exemption, and
             * per-jurisdiction rows. anyOf[1] (Value): {@link OrderTaxPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            /**
             * Event and tickets this order sold through an event payment link. Absent on other
             * orders. anyOf[1] (Value): {@link TicketedEventPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            /**
             * Tips on the order, each with its requested, settled, and refunded amounts. A tip
             * cleared before payment stays listed as canceled. anyOf[1] (Value): Array of {@link
             * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and
             * refunded amounts. A tip cleared before payment stays listed as canceled. anyOf[1][]
             * (Value): {@link TipPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Order version for optimistic concurrency. Send this value as the expected version
             * when changing the order. Increases with every change to the order. Ignore an order
             * webhook snapshot whose version is lower than one you have already applied. anyOf[1]
             * (Value): integer. Order version for optimistic concurrency. Send this value as the
             * expected version when changing the order. Increases with every change to the order.
             * Ignore an order webhook snapshot whose version is lower than one you have already
             * applied. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "order.partially_refunded". */
    "event_type"?: "order.partially_refunded";
});
/** An attempt to pay an order. */
export type OrderPaymentAttempt = {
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
    "idempotency_key": string | null;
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
/** A page of `OrderPaymentAttempt` objects. */
export type OrderPaymentAttemptListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * OrderPaymentAttempt}. An attempt to pay an order.
     */
    "data": Array<OrderPaymentAttempt>;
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
/** What became of the buyer's save_payment_method. The payment does not depend on it. */
export type OrderPaymentAttemptPaymentMethodSave = {
    /**
     * payment_method_not_saveable: the buyer paid with Apple Pay, Google Pay, a bank account, or
     * Affirm, and checkout saves only a card typed into it; save_payment_method_types on the
     * checkout session lists what it saves. other: a reason this API version does not name. The
     * values can grow. Value enum: "payment_method_not_saveable", "other".
     */
    "reason": "payment_method_not_saveable" | "other" | (string & {});
    /**
     * not_saved: the payment went ahead without saving the payment method. The values can grow.
     * Value enum: "not_saved".
     */
    "status": "not_saved" | (string & {});
};
export type OrderPaymentAttemptPaymentMethodSavePreviousAttributes = {
    /**
     * payment_method_not_saveable: the buyer paid with Apple Pay, Google Pay, a bank account, or
     * Affirm, and checkout saves only a card typed into it; save_payment_method_types on the
     * checkout session lists what it saves. other: a reason this API version does not name. The
     * values can grow. Value enum: "payment_method_not_saveable", "other". anyOf[1] (Value):
     * string. payment_method_not_saveable: the buyer paid with Apple Pay, Google Pay, a bank
     * account, or Affirm, and checkout saves only a card typed into it; save_payment_method_types
     * on the checkout session lists what it saves. other: a reason this API version does not name.
     * The values can grow. Value enum: "payment_method_not_saveable", "other". anyOf[2] (Value):
     * null.
     */
    "reason"?: (("payment_method_not_saveable" | "other" | (string & {})) | (null));
    /**
     * not_saved: the payment went ahead without saving the payment method. The values can grow.
     * Value enum: "not_saved". anyOf[1] (Value): string. not_saved: the payment went ahead without
     * saving the payment method. The values can grow. Value enum: "not_saved". anyOf[2] (Value):
     * null.
     */
    "status"?: (("not_saved" | (string & {})) | (null));
};
/** A response containing `OrderPaymentAttempt` data. */
export type OrderPaymentAttemptResponse = {
    /**
     * Resource, collection, or operation result returned by this request. An attempt to pay an
     * order.
     */
    "data": OrderPaymentAttempt;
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
 * Identifies a payment intent to confirm for an order, with an optional payment_source credential.
 * Omit payment_source to use the attached source.
 */
export type OrderPaymentIntentSelection = {
    /** Payment intent to confirm. minLength: 1. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
    "payment_intent_id": string;
    /**
     * Credential to confirm this payment intent. Omit it to use the source already attached. The
     * credential you provide to pay an order: a payment source token, a saved payment method ID,
     * or a Stripe confirmation token.
     */
    "payment_source"?: PaymentSourceCredential;
};
/**
 * Identifies a payment intent to confirm for an order, with an optional payment_source credential.
 * Omit payment_source to use the attached source.
 */
export type OrderPaymentIntentSelectionInput = {
    /** Payment intent to confirm. minLength: 1. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". */
    "payment_intent_id": string;
    /**
     * Credential to confirm this payment intent. Omit it to use the source already attached. The
     * credential you provide to pay an order: a payment source token, a saved payment method ID,
     * or a Stripe confirmation token.
     */
    "payment_source"?: PaymentSourceCredentialInput;
};
/**
 * Card options for the payment source selected on an order payment intent, including which digital
 * wallets to offer.
 */
export type OrderPaymentSourceCardSelection = {
    /**
     * Digital wallets to offer with card: apple_pay, google_pay, or both. Omit it or send an empty
     * list to offer card alone. [] (Value): string. minLength: 1.
     */
    "digital_wallets"?: Array<string>;
};
/**
 * Card options for the payment source selected on an order payment intent, including which digital
 * wallets to offer.
 */
export type OrderPaymentSourceCardSelectionInput = OrderPaymentSourceCardSelection;
/** The payment source options you choose when creating an order payment intent. */
export type OrderPaymentSourceSelection = {
    /**
     * Offer the card payment source. Its `digital_wallets` add Apple Pay or Google Pay to it. Card
     * options for the payment source selected on an order payment intent, including which digital
     * wallets to offer.
     */
    "card"?: OrderPaymentSourceCardSelection;
};
/** The payment source options you choose when creating an order payment intent. */
export type OrderPaymentSourceSelectionInput = {
    /**
     * Offer the card payment source. Its `digital_wallets` add Apple Pay or Google Pay to it. Card
     * options for the payment source selected on an order payment intent, including which digital
     * wallets to offer.
     */
    "card"?: OrderPaymentSourceCardSelectionInput;
};
export type OrderPlacedOnAccountEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookOrder;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "active_payment_review_id"?: ((string) | (null));
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            "buyer_note"?: ((string) | (null));
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            "checkout_session_ids"?: ((Array<string>) | (null));
            "client_reference"?: ((string) | (null));
            "closed_at"?: ((string) | (null));
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            "closed_reason_message"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            "external_reference_id"?: ((string) | (null));
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            "gift_card_tender_enabled"?: ((boolean) | (null));
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "governing_delivery_selection_id"?: ((string) | (null));
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            "has_unshipped_quantity"?: ((boolean) | (null));
            "internal_note"?: ((string) | (null));
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            "inventory_exception_resolution_message"?: ((string) | (null));
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "is_on_payment_terms"?: ((boolean) | (null));
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order_id"?: ((string) | (null));
            "order_number"?: ((string) | (null));
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            "paid_at"?: ((string) | (null));
            "payment_intent_ids"?: ((Array<string>) | (null));
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            "pending_order_edit_id"?: ((string) | (null));
            "placed_on_account_at"?: ((string) | (null));
            "prepayment_order_id"?: ((string) | (null));
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            "refund_ids"?: ((Array<string>) | (null));
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            "return_resolution_id"?: ((string) | (null));
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            "shop_id"?: ((string) | (null));
            "status"?: (("open" | "closed" | (string & {})) | (null));
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            "subscription_cycle"?: ((number) | (null));
            "subscription_delivery_changed_at"?: ((string) | (null));
            "subscription_delivery_number"?: ((number) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "order.placed_on_account";
})
    & {
    "event_type": "order.placed_on_account";
});
/** The estimated amounts an order refund would return to the original tenders. */
export type OrderRefundPreview = {
    /**
     * The total that would return to the original gift cards. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "original_gift_card_money": MoneyValue;
    /**
     * The total that would return to the original payments. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "original_payment_money": MoneyValue;
};
/** An order line and the quantity or amount to include in a refund preview. */
export type OrderRefundPreviewLine = {
    /**
     * Amount to refund for this line. Omit when specifying the number of units instead. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money"?: MoneyValue;
    /** ID of the order line to refund. minLength: 1. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
    "order_line_item_id": string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity"?: number;
};
/** An order line and the quantity or amount to include in a refund preview. */
export type OrderRefundPreviewLineInput = {
    /**
     * Amount to refund for this line. Omit when specifying the number of units instead. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money"?: MoneyValueInput;
    /** ID of the order line to refund. minLength: 1. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". */
    "order_line_item_id": string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity"?: number;
};
/** An order refund to estimate before creating it. */
export type OrderRefundPreviewRequest = {
    /**
     * The total to refund. Required for amount refunds and omitted for targets refunds. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money"?: MoneyValue;
    /**
     * Order charges to refund. For a targets refund, send at least one line item or charge. Omit
     * for amount refunds. [] (Value): {@link RefundCharge}. An order charge to refund when
     * creating a refund, with an optional amount to refund.
     */
    "charges"?: Array<RefundCharge>;
    /**
     * Order lines to refund. For a targets refund, send at least one line item or charge. Omit for
     * amount refunds. [] (Value): {@link OrderRefundPreviewLine}. An order line and the quantity
     * or amount to include in a refund preview.
     */
    "line_items"?: Array<OrderRefundPreviewLine>;
    /** ID of the order to refund. minLength: 1. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /** How you specify what to refund. Value enum: "amount", "targets". */
    "refund_type": "amount" | "targets" | (string & {});
};
/** An order refund to estimate before creating it. */
export type OrderRefundPreviewRequestInput = {
    /**
     * The total to refund. Required for amount refunds and omitted for targets refunds. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money"?: MoneyValueInput;
    /**
     * Order charges to refund. For a targets refund, send at least one line item or charge. Omit
     * for amount refunds. [] (Value): {@link RefundChargeInput}. An order charge to refund when
     * creating a refund, with an optional amount to refund.
     */
    "charges"?: Array<RefundChargeInput>;
    /**
     * Order lines to refund. For a targets refund, send at least one line item or charge. Omit for
     * amount refunds. [] (Value): {@link OrderRefundPreviewLineInput}. An order line and the
     * quantity or amount to include in a refund preview.
     */
    "line_items"?: Array<OrderRefundPreviewLineInput>;
    /** ID of the order to refund. minLength: 1. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /** How you specify what to refund. Value enum: "amount", "targets". */
    "refund_type": "amount" | "targets";
};
/** A response containing `OrderRefundPreview` data. */
export type OrderRefundPreviewResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The estimated amounts an
     * order refund would return to the original tenders.
     */
    "data": OrderRefundPreview;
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
export type OrderRefundedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookOrder;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "active_payment_review_id"?: ((string) | (null));
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            "buyer_note"?: ((string) | (null));
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            "checkout_session_ids"?: ((Array<string>) | (null));
            "client_reference"?: ((string) | (null));
            "closed_at"?: ((string) | (null));
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            "closed_reason_message"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            "external_reference_id"?: ((string) | (null));
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            "gift_card_tender_enabled"?: ((boolean) | (null));
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "governing_delivery_selection_id"?: ((string) | (null));
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            "has_unshipped_quantity"?: ((boolean) | (null));
            "internal_note"?: ((string) | (null));
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            "inventory_exception_resolution_message"?: ((string) | (null));
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "is_on_payment_terms"?: ((boolean) | (null));
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order_id"?: ((string) | (null));
            "order_number"?: ((string) | (null));
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            "paid_at"?: ((string) | (null));
            "payment_intent_ids"?: ((Array<string>) | (null));
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            "pending_order_edit_id"?: ((string) | (null));
            "placed_on_account_at"?: ((string) | (null));
            "prepayment_order_id"?: ((string) | (null));
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            "refund_ids"?: ((Array<string>) | (null));
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            "return_resolution_id"?: ((string) | (null));
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            "shop_id"?: ((string) | (null));
            "status"?: (("open" | "closed" | (string & {})) | (null));
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            "subscription_cycle"?: ((number) | (null));
            "subscription_delivery_changed_at"?: ((string) | (null));
            "subscription_delivery_number"?: ((number) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "order.refunded";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookOrder;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "active_payment_review_id"?: ((string) | (null));
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            "buyer_note"?: ((string) | (null));
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            "checkout_session_ids"?: ((Array<string>) | (null));
            "client_reference"?: ((string) | (null));
            "closed_at"?: ((string) | (null));
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            "closed_reason_message"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            "external_reference_id"?: ((string) | (null));
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            "gift_card_tender_enabled"?: ((boolean) | (null));
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            "governing_delivery_selection_id"?: ((string) | (null));
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            "has_unshipped_quantity"?: ((boolean) | (null));
            "internal_note"?: ((string) | (null));
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            "inventory_exception_resolution_message"?: ((string) | (null));
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            "inventory_reservation_id"?: ((string) | (null));
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "is_on_payment_terms"?: ((boolean) | (null));
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "order_id"?: ((string) | (null));
            "order_number"?: ((string) | (null));
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            "paid_at"?: ((string) | (null));
            "payment_intent_ids"?: ((Array<string>) | (null));
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            "pending_order_edit_id"?: ((string) | (null));
            "placed_on_account_at"?: ((string) | (null));
            "prepayment_order_id"?: ((string) | (null));
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            "refund_ids"?: ((Array<string>) | (null));
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            "return_resolution_id"?: ((string) | (null));
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            "shop_id"?: ((string) | (null));
            "status"?: (("open" | "closed" | (string & {})) | (null));
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            "subscription_cycle"?: ((number) | (null));
            "subscription_delivery_changed_at"?: ((string) | (null));
            "subscription_delivery_number"?: ((number) | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "order.refunded";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "order.refunded";
});
/**
 * The `order.refunded` webhook payload for the `installed_merchants` event source. Fields shared
 * by partner webhook payloads.
 */
export type OrderRefundedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookOrder}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`,
     * `setup_collection`, `invoice`, `loyalty`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.active_payment_review_id (Optional): string or
     * null. The earliest open or resolving payment review on this order's counted payments. `null`
     * when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. previous_attributes.active_payment_review_id.anyOf[1] (Value):
     * string. The earliest open or resolving payment review on this order's counted payments.
     * `null` when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     * previous_attributes.active_payment_review_id.anyOf[2] (Value): null.
     * previous_attributes.authorization_amounts (Optional): {@link
     * OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and still
     * capturable on the order's payments. previous_attributes.authorization_amounts.anyOf[1]
     * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}.
     * previous_attributes.authorization_amounts.anyOf[2] (Value): null.
     * previous_attributes.available_store_credit (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the customer
     * authorized to use store credit in this checkout. Available with the headless checkout token
     * for a merchant-named customer or a credential issued by checkout email confirmation. Omitted
     * when no credit is available. previous_attributes.available_store_credit.anyOf[1] (Value):
     * Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the
     * customer authorized to use store credit in this checkout. Available with the headless
     * checkout token for a merchant-named customer or a credential issued by checkout email
     * confirmation. Omitted when no credit is available.
     * previous_attributes.available_store_credit.anyOf[1][] (Value): {@link
     * OrderGiftCardSelectionPreviousAttributes}.
     * previous_attributes.available_store_credit.anyOf[2] (Value): null.
     * previous_attributes.buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes}
     * or null. Email and phone saved when payment started, from the pay request or checkout
     * session. After payment, Flint can fill an empty phone field on the linked customer and can
     * also fill an empty email field for checkout sessions.
     * previous_attributes.buyer_contact.anyOf[1] (Value): {@link
     * CheckoutBuyerContactPreviousAttributes}. previous_attributes.buyer_contact.anyOf[2] (Value):
     * null. previous_attributes.buyer_note (Optional): string or null. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[1] (Value): string. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[2] (Value): null. previous_attributes.charges
     * (Optional): Array of {@link OrderChargePreviousAttributes} or null. Charges added to the
     * order, such as delivery or service fees, each with its applied amount, tax, and refunded
     * amount. previous_attributes.charges.anyOf[1] (Value): Array of {@link
     * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or service
     * fees, each with its applied amount, tax, and refunded amount.
     * previous_attributes.charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
     * previous_attributes.charges.anyOf[2] (Value): null.
     * previous_attributes.checkout_billing_contact (Optional): {@link
     * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles for
     * billing details supplied by its Checkout or embedded payment credential. Omitted for buyer
     * credentials and when no billing details were recorded.
     * previous_attributes.checkout_billing_contact.anyOf[1] (Value): {@link
     * CheckoutBillingContactPreviousAttributes}.
     * previous_attributes.checkout_billing_contact.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_ids (Optional): Array of string or null. IDs of the
     * checkout sessions opened for this order. previous_attributes.checkout_session_ids.anyOf[1]
     * (Value): Array of string. IDs of the checkout sessions opened for this order.
     * previous_attributes.checkout_session_ids.anyOf[1][] (Value): string. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_ids.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The reference the
     * payment link URL or resolve request carried, such as your user ID. `null` when none was sent
     * or checkout did not start from a payment link. Returned only to merchant credentials;
     * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof
     * of identity. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The reference the payment
     * link URL or resolve request carried, such as your user ID. `null` when none was sent or
     * checkout did not start from a payment link. Returned only to merchant credentials; omitted
     * for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof of
     * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
     * previous_attributes.client_reference.anyOf[2] (Value): null. previous_attributes.closed_at
     * (Optional): string or null. When the order last closed. Present exactly when status is
     * closed. previous_attributes.closed_at.anyOf[1] (Value): string. When the order last closed.
     * Present exactly when status is closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.closed_at.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. Why the order closed. Present exactly when status is closed.
     * Flint returns other for an unrecognized reason and may add new values. Value enum:
     * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
     * "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[1] (Value): string. Why the order closed. Present
     * exactly when status is closed. Flint returns other for an unrecognized reason and may add
     * new values. Value enum: "invoice_voided", "paid", "closed_by_merchant", "checkout_expired",
     * "written_off", "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[2] (Value): null.
     * previous_attributes.closed_reason_message (Optional): string or null. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[1] (Value): string. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.custom_field_answers (Optional): Array of {@link
     * CustomFieldAnswerPreviousAttributes} or null. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. previous_attributes.custom_field_answers.anyOf[1] (Value): Array of
     * {@link CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. maxItems: 20. previous_attributes.custom_field_answers.anyOf[1][]
     * (Value): {@link CustomFieldAnswerPreviousAttributes}.
     * previous_attributes.custom_field_answers.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Customer summary included when `expand` names `customer`; `null` when expanded and
     * no customer is linked. Present only when `expand` includes `customer`; `null` when expanded
     * and there is no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer this
     * order belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. ID of the
     * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deferred_promotions (Optional): Array of {@link
     * DeferredPromotionPreviousAttributes} or null. Promotions accepted at subscription signup.
     * They attach when the subscription is provisioned and first discount its first charged cycle.
     * They do not discount this order and are separate from discounts and order totals. Always
     * present; empty when no promotions are deferred.
     * previous_attributes.deferred_promotions.anyOf[1] (Value): Array of {@link
     * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
     * attach when the subscription is provisioned and first discount its first charged cycle. They
     * do not discount this order and are separate from discounts and order totals. Always present;
     * empty when no promotions are deferred. previous_attributes.deferred_promotions.anyOf[1][]
     * (Value): {@link DeferredPromotionPreviousAttributes}.
     * previous_attributes.deferred_promotions.anyOf[2] (Value): null. previous_attributes.delivery
     * (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method, type and
     * recipient of governing_delivery_selection_id. The address remains in delivery_destination.
     * Omitted when no shipment or local-delivery selection governs the order.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * OrderDeliverySummaryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_destination (Optional): {@link
     * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
     * destination committed for this order. Payment freezes this value; fulfillment recipient
     * changes do not replace it. Omitted for a checkout session credential that doesn't act for
     * the customer the buyer verified. previous_attributes.delivery_destination.anyOf[1] (Value):
     * {@link OrderDeliveryDestinationPreviousAttributes}.
     * previous_attributes.delivery_destination.anyOf[2] (Value): null.
     * previous_attributes.discounts (Optional): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
     * each with its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1] (Value): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each with
     * its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. previous_attributes.discounts.anyOf[2]
     * (Value): null. previous_attributes.dispute_status (Optional): string or null. Aggregate
     * dispute state across the order's counted payment intents, excluding payment_returned. Always
     * returned to merchant credentials and omitted from buyer reads. Open states take precedence
     * in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
     * other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed;
     * none when no disputes count. List individual cases with GET
     * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
     * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
     * "needs_response", "under_review", "won", "lost", "prevented", "other".
     * previous_attributes.dispute_status.anyOf[1] (Value): string. Aggregate dispute state across
     * the order's counted payment intents, excluding payment_returned. Always returned to merchant
     * credentials and omitted from buyer reads. Open states take precedence in this order:
     * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise
     * the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no
     * disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
     * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
     * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won", "lost",
     * "prevented", "other". previous_attributes.dispute_status.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.fulfillment_status (Optional): string or null. Aggregate progress across
     * the order's fulfillment quantities. Units refunded before handoff are no longer required.
     * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
     * "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[1] (Value): string.
     * Aggregate progress across the order's fulfillment quantities. Units refunded before handoff
     * are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[2]
     * (Value): null. previous_attributes.fulfillments (Optional): Array of {@link
     * FulfillmentPreviousAttributes} or null. Fulfillments created for the order, each covering a
     * set of its line items. previous_attributes.fulfillments.anyOf[1] (Value): Array of {@link
     * FulfillmentPreviousAttributes}. Fulfillments created for the order, each covering a set of
     * its line items. previous_attributes.fulfillments.anyOf[1][] (Value): {@link
     * FulfillmentPreviousAttributes}. previous_attributes.fulfillments.anyOf[2] (Value): null.
     * previous_attributes.gift_card_estimate (Optional): {@link
     * OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how the order balance
     * splits between gift cards and the payment processor.
     * previous_attributes.gift_card_estimate.anyOf[1] (Value): {@link
     * OrderGiftCardEstimatePreviousAttributes}. previous_attributes.gift_card_estimate.anyOf[2]
     * (Value): null. previous_attributes.gift_card_settlements (Optional): Array of {@link
     * OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1] (Value): Array of
     * {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1][] (Value): {@link
     * OrderGiftCardSettlementPreviousAttributes}.
     * previous_attributes.gift_card_settlements.anyOf[2] (Value): null.
     * previous_attributes.gift_card_tender_enabled (Optional): boolean or null. Whether gift cards
     * can pay for this order now. Gift cards pay only USD orders that still accept changes, are
     * not subscription purchases, and whose merchant has at least one gift card that is not closed
     * in this environment. Gift cards cannot fund gift card purchases; this is false when those
     * purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent
     * but open card still counts. previous_attributes.gift_card_tender_enabled.anyOf[1] (Value):
     * boolean. Whether gift cards can pay for this order now. Gift cards pay only USD orders that
     * still accept changes, are not subscription purchases, and whose merchant has at least one
     * gift card that is not closed in this environment. Gift cards cannot fund gift card
     * purchases; this is false when those purchases leave no amount eligible for gift card tender.
     * Recomputed on each read; a spent but open card still counts.
     * previous_attributes.gift_card_tender_enabled.anyOf[2] (Value): null.
     * previous_attributes.gift_cards (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1] (Value): Array
     * of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1][] (Value):
     * {@link OrderGiftCardSelectionPreviousAttributes}. previous_attributes.gift_cards.anyOf[2]
     * (Value): null. previous_attributes.governing_delivery_selection_id (Optional): string or
     * null. ID of the delivery selection that governs this order, including pickup choices without
     * a delivery destination: the checkout's provisional selection before payment, and the
     * selection a payment committed after. Read it with GET
     * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order.
     * While set, change the destination through the delivery selection.
     * previous_attributes.governing_delivery_selection_id.anyOf[1] (Value): string. ID of the
     * delivery selection that governs this order, including pickup choices without a delivery
     * destination: the checkout's provisional selection before payment, and the selection a
     * payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}.
     * Null when no selection governs the order. While set, change the destination through the
     * delivery selection. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     * previous_attributes.governing_delivery_selection_id.anyOf[2] (Value): null.
     * previous_attributes.handover (Optional): Alternative shapes (see declared variants) or null.
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1] (Value): Alternative shapes (see declared variants).
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1].anyOf[1] (Value): {@link
     * OrderHandoverPreviousAttributes}. previous_attributes.handover.anyOf[1].anyOf[2] (Value):
     * object. previous_attributes.handover.anyOf[1].anyOf[2].location_id (Optional): string or
     * null. Active location with a complete address where the buyer receives the goods. Inventory
     * and automatic tax use this location.
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
     * location with a complete address where the buyer receives the goods. Inventory and automatic
     * tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null.
     * previous_attributes.handover.anyOf[2] (Value): null.
     * previous_attributes.has_unshipped_quantity (Optional): boolean or null. Whether any quantity
     * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
     * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local
     * delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or
     * on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
     * fulfillments, and completed fulfillments count as handed over. Failed and no-show
     * fulfillments count only through quantity they release. This field is computed at read time
     * and is independent of payment status. previous_attributes.has_unshipped_quantity.anyOf[1]
     * (Value): boolean. Whether any quantity is still waiting for handoff. True when
     * fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned
     * quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled,
     * in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries
     * still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
     * handed over. Failed and no-show fulfillments count only through quantity they release. This
     * field is computed at read time and is independent of payment status.
     * previous_attributes.has_unshipped_quantity.anyOf[2] (Value): null.
     * previous_attributes.internal_note (Optional): string or null. A note for your team. Buyer
     * reads leave it out. previous_attributes.internal_note.anyOf[1] (Value): string. A note for
     * your team. Buyer reads leave it out. previous_attributes.internal_note.anyOf[2] (Value):
     * null. previous_attributes.inventory_exception_reason (Optional): string or null. Why
     * inventory could not be committed after payment. The cause remains after resolution. Omitted
     * when no reason was recorded. Unrecognized reasons are returned as other; new values may be
     * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
     * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[1] (Value): string. Why inventory could
     * not be committed after payment. The cause remains after resolution. Omitted when no reason
     * was recorded. Unrecognized reasons are returned as other; new values may be added. Value
     * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
     * "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_resolution_message (Optional): string or null. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[1] (Value): string. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_status (Optional): string or null. Whether an
     * inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[1] (Value): string. Whether
     * an inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. The reservation
     * holding stock for this order, when one exists.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. The reservation
     * holding stock for this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked demand is
     * routed. Required before an order containing tracked variants can hold stock.
     * previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.invoice_id (Optional): string or null. The invoice associated with this
     * order. Null when the order has no linked invoice. A replacement invoice updates this ID.
     * Voiding an invoice preserves the link except when a subscription renewal resumes payment on
     * its order after stock becomes available. previous_attributes.invoice_id.anyOf[1] (Value):
     * string. The invoice associated with this order. Null when the order has no linked invoice. A
     * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
     * subscription renewal resumes payment on its order after stock becomes available. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.invoice_id.anyOf[2] (Value): null.
     * previous_attributes.is_on_payment_terms (Optional): boolean or null. Whether the order is on
     * payment terms: its invoice is issued, has a balance, and was due after the day it was
     * issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so
     * it changes without advancing the order's `version`. `false` for an order with no invoice, a
     * draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or
     * written off. previous_attributes.is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
     * order is on payment terms: its invoice is issued, has a balance, and was due after the day
     * it was issued. Fulfillment does not wait for payment while this is true. It follows the
     * invoice, so it changes without advancing the order's `version`. `false` for an order with no
     * invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
     * credited or written off. previous_attributes.is_on_payment_terms.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes} or null. Items the order sells, each with
     * its pricing, tax, and fulfillment quantities. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order
     * sells, each with its pricing, tax, and fulfillment quantities.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. Unique identifier for this order,
     * prefixed `ord_`. previous_attributes.order_id.anyOf[1] (Value): string. Unique identifier
     * for this order, prefixed `ord_`. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_number
     * (Optional): string or null. Human-readable order number for receipts and merchant reference.
     * previous_attributes.order_number.anyOf[1] (Value): string. Human-readable order number for
     * receipts and merchant reference. previous_attributes.order_number.anyOf[2] (Value): null.
     * previous_attributes.origin (Optional): string or null. How the order was created. invoice
     * means a Quick Pay invoice created the order; attaching an invoice to an existing order
     * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout",
     * "api", "subscription", "invoice". previous_attributes.origin.anyOf[1] (Value): string. How
     * the order was created. invoice means a Quick Pay invoice created the order; attaching an
     * invoice to an existing order preserves its origin. Value enum: "virtual_terminal",
     * "payment_link", "shop", "checkout", "api", "subscription", "invoice".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.paid_at (Optional):
     * string or null. When the current paid state began, including a final capture that releases
     * the remaining balance. A reversal that reopens the order clears this timestamp. `null` when
     * `payment_status` isn't `paid`, including an order whose balance was written off without
     * being paid. previous_attributes.paid_at.anyOf[1] (Value): string. When the current paid
     * state began, including a final capture that releases the remaining balance. A reversal that
     * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
     * including an order whose balance was written off without being paid. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value): null.
     * previous_attributes.payment_intent_ids (Optional): Array of string or null. IDs of the
     * payment intents created to collect this order.
     * previous_attributes.payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment
     * intents created to collect this order. previous_attributes.payment_intent_ids.anyOf[1][]
     * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_ids.anyOf[2] (Value): null.
     * previous_attributes.payment_intents (Optional): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
     * `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1] (Value):
     * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included
     * when `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1][]
     * (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
     * previous_attributes.payment_intents.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. Payment link that created
     * this order or started the subscription it renews. Absent for other orders. Filter GET
     * /v1/orders by payment_link_id to list a link's orders.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. Payment link that created this
     * order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders
     * by payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_status (Optional): string or null. Collection progress.
     * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
     * invoice write-off also completes collection without receiving the written-off amount. Value
     * enum: "unpaid", "partially_paid", "paid". previous_attributes.payment_status.anyOf[1]
     * (Value): string. Collection progress. Reversing a recorded invoice payment can move this
     * back to unpaid or partially_paid. An invoice write-off also completes collection without
     * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
     * previous_attributes.payment_status.anyOf[2] (Value): null.
     * previous_attributes.pending_order_edit_id (Optional): string or null. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials.
     * previous_attributes.pending_order_edit_id.anyOf[1] (Value): string. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials. Example:
     * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". previous_attributes.pending_order_edit_id.anyOf[2]
     * (Value): null. previous_attributes.placed_on_account_at (Optional): string or null. When the
     * buyer placed this order on account at checkout. Null when it was not placed on account.
     * previous_attributes.placed_on_account_at.anyOf[1] (Value): string. When the buyer placed
     * this order on account at checkout. Null when it was not placed on account. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.placed_on_account_at.anyOf[2] (Value): null.
     * previous_attributes.prepayment_order_id (Optional): string or null. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order.
     * previous_attributes.prepayment_order_id.anyOf[1] (Value): string. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.prepayment_order_id.anyOf[2] (Value):
     * null. previous_attributes.pricing_amounts (Optional): {@link
     * PricingAmountsPreviousAttributes} or null. The order's money totals: subtotal, discounts,
     * charges, tax, requested tip, and total. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null. previous_attributes.refund_ids
     * (Optional): Array of string or null. IDs of the refunds that name this order. This includes
     * refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`),
     * which never count toward `refund_status` or the order's refunded amounts.
     * previous_attributes.refund_ids.anyOf[1] (Value): Array of string. IDs of the refunds that
     * name this order. This includes refunds Flint makes to return a payment it couldn't accept
     * (`reason` `payment_returned`), which never count toward `refund_status` or the order's
     * refunded amounts. previous_attributes.refund_ids.anyOf[1][] (Value): string. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_ids.anyOf[2] (Value): null.
     * previous_attributes.refund_status (Optional): string or null. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.return_credit_settlements (Optional): Array of {@link
     * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
     * items the buyer returned, such as an exchange's replacement order. Included in
     * settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1]
     * (Value): Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
     * this order from items the buyer returned, such as an exchange's replacement order. Included
     * in settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1][]
     * (Value): {@link OrderReturnCreditSettlementPreviousAttributes}.
     * previous_attributes.return_credit_settlements.anyOf[2] (Value): null.
     * previous_attributes.return_resolution_id (Optional): string or null. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. previous_attributes.return_resolution_id.anyOf[1] (Value): string. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     * previous_attributes.return_resolution_id.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * OrderSettlementAmountsPreviousAttributes} or null. How much of the order has been paid,
     * refunded, credited, written off, and settled as tips, and what is still outstanding.
     * previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * OrderSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.shop_id (Optional): string or null. ID of the shop that
     * started checkout. previous_attributes.shop_id.anyOf[1] (Value): string. ID of the shop that
     * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     * previous_attributes.shop_id.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Whether the order still accepts changes and new payments. An order closed as
     * paid reopens if reversing a recorded invoice payment leaves an outstanding order balance.
     * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed
     * order. Value enum: "open", "closed". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the order still accepts changes and new payments. An order closed as paid reopens if
     * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
     * fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value
     * enum: "open", "closed". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.subscription (Optional): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes} or null. Subscription summary included when
     * `expand` names `subscription`; `null` when expanded and this order does not bill a
     * subscription. Present only when `expand` includes `subscription`; `null` when expanded and
     * there is no related subscription. previous_attributes.subscription.anyOf[1] (Value): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes}. previous_attributes.subscription.anyOf[2]
     * (Value): null. previous_attributes.subscription_cycle (Optional): integer or null. Charged
     * subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped
     * renewals do not advance the cycle. previous_attributes.subscription_cycle.anyOf[1] (Value):
     * integer. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
     * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
     * previous_attributes.subscription_cycle.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_changed_at (Optional): string or null. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it.
     * previous_attributes.subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     * previous_attributes.subscription_delivery_changed_at.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_number (Optional): integer or null. Position of
     * this delivery among the deliveries one charge paid for, starting at 2. Null when this is not
     * a prepaid delivery order. previous_attributes.subscription_delivery_number.anyOf[1] (Value):
     * integer. Position of this delivery among the deliveries one charge paid for, starting at 2.
     * Null when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
     * previous_attributes.subscription_delivery_number.anyOf[2] (Value): null.
     * previous_attributes.subscription_id (Optional): string or null. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM". previous_attributes.subscription_id.anyOf[2] (Value):
     * null. previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Plan summary included when
     * `expand` names `subscription_plan`; `null` when expanded and this order does not bill a
     * subscription plan. Present only when `expand` includes `subscription_plan`; `null` when
     * expanded and there is no related subscription plan.
     * previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV". previous_attributes.subscription_plan_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure
     * is allowed, and pay while open without an active attempt and with an outstanding balance or
     * payment-method setup available. Always present with merchant credentials. [] enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts now, independent of permissions.
     * Includes close when closure is allowed, and pay while open without an active attempt and
     * with an outstanding balance or payment-method setup available. Always present with merchant
     * credentials. [] enum: "close", "pay", "resolve_inventory_exception".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.tax (Optional): {@link OrderTaxPreviousAttributes} or
     * null. The order's tax state: whether tax is enabled, its status, location, exemption, and
     * per-jurisdiction rows. previous_attributes.tax.anyOf[1] (Value): {@link
     * OrderTaxPreviousAttributes}. previous_attributes.tax.anyOf[2] (Value): null.
     * previous_attributes.ticketed_event (Optional): {@link TicketedEventPreviousAttributes} or
     * null. Event and tickets this order sold through an event payment link. Absent on other
     * orders. previous_attributes.ticketed_event.anyOf[1] (Value): {@link
     * TicketedEventPreviousAttributes}. previous_attributes.ticketed_event.anyOf[2] (Value): null.
     * previous_attributes.tips (Optional): Array of {@link TipPreviousAttributes} or null. Tips on
     * the order, each with its requested, settled, and refunded amounts. A tip cleared before
     * payment stays listed as canceled. previous_attributes.tips.anyOf[1] (Value): Array of {@link
     * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and refunded
     * amounts. A tip cleared before payment stays listed as canceled.
     * previous_attributes.tips.anyOf[1][] (Value): {@link TipPreviousAttributes}.
     * previous_attributes.tips.anyOf[2] (Value): null. previous_attributes.updated_at (Optional):
     * string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Order version for optimistic concurrency. Send this value as
     * the expected version when changing the order. Increases with every change to the order.
     * Ignore an order webhook snapshot whose version is lower than one you have already applied.
     * previous_attributes.version.anyOf[1] (Value): integer. Order version for optimistic
     * concurrency. Send this value as the expected version when changing the order. Increases with
     * every change to the order. Ignore an order webhook snapshot whose version is lower than one
     * you have already applied. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`,
         * `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`,
         * `loyalty`.
         */
        "object": WebhookOrder;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. active_payment_review_id (Optional): string or
         * null. The earliest open or resolving payment review on this order's counted payments.
         * `null` when no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. active_payment_review_id.anyOf[1] (Value): string. The
         * earliest open or resolving payment review on this order's counted payments. `null` when
         * no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
         * active_payment_review_id.anyOf[2] (Value): null. authorization_amounts (Optional):
         * {@link OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and
         * still capturable on the order's payments. authorization_amounts.anyOf[1] (Value): {@link
         * OrderAuthorizationAmountsPreviousAttributes}. authorization_amounts.anyOf[2] (Value):
         * null. available_store_credit (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the
         * customer authorized to use store credit in this checkout. Available with the headless
         * checkout token for a merchant-named customer or a credential issued by checkout email
         * confirmation. Omitted when no credit is available. available_store_credit.anyOf[1]
         * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards
         * linked to the customer authorized to use store credit in this checkout. Available with
         * the headless checkout token for a merchant-named customer or a credential issued by
         * checkout email confirmation. Omitted when no credit is available.
         * available_store_credit.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. available_store_credit.anyOf[2] (Value):
         * null. buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes} or null.
         * Email and phone saved when payment started, from the pay request or checkout session.
         * After payment, Flint can fill an empty phone field on the linked customer and can also
         * fill an empty email field for checkout sessions. buyer_contact.anyOf[1] (Value): {@link
         * CheckoutBuyerContactPreviousAttributes}. buyer_contact.anyOf[2] (Value): null.
         * buyer_note (Optional): string or null. A note to the buyer. buyer_note.anyOf[1] (Value):
         * string. A note to the buyer. buyer_note.anyOf[2] (Value): null. charges (Optional):
         * Array of {@link OrderChargePreviousAttributes} or null. Charges added to the order, such
         * as delivery or service fees, each with its applied amount, tax, and refunded amount.
         * charges.anyOf[1] (Value): Array of {@link OrderChargePreviousAttributes}. Charges added
         * to the order, such as delivery or service fees, each with its applied amount, tax, and
         * refunded amount. charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
         * charges.anyOf[2] (Value): null. checkout_billing_contact (Optional): {@link
         * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles
         * for billing details supplied by its Checkout or embedded payment credential. Omitted for
         * buyer credentials and when no billing details were recorded.
         * checkout_billing_contact.anyOf[1] (Value): {@link
         * CheckoutBillingContactPreviousAttributes}. checkout_billing_contact.anyOf[2] (Value):
         * null. checkout_session_ids (Optional): Array of string or null. IDs of the checkout
         * sessions opened for this order. checkout_session_ids.anyOf[1] (Value): Array of string.
         * IDs of the checkout sessions opened for this order. checkout_session_ids.anyOf[1][]
         * (Value): string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". checkout_session_ids.anyOf[2]
         * (Value): null. client_reference (Optional): string or null. The reference the payment
         * link URL or resolve request carried, such as your user ID. `null` when none was sent or
         * checkout did not start from a payment link. Returned only to merchant credentials;
         * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not
         * proof of identity. Always present with merchant credentials. client_reference.anyOf[1]
         * (Value): string. The reference the payment link URL or resolve request carried, such as
         * your user ID. `null` when none was sent or checkout did not start from a payment link.
         * Returned only to merchant credentials; omitted for buyer credentials. Set by the buyer's
         * browser, so treat it as a claim, not proof of identity. Always present with merchant
         * credentials. minLength: 1. maxLength: 255. client_reference.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the order last closed. Present exactly when
         * status is closed. closed_at.anyOf[1] (Value): string. When the order last closed.
         * Present exactly when status is closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_reason (Optional):
         * string or null. Why the order closed. Present exactly when status is closed. Flint
         * returns other for an unrecognized reason and may add new values. Value enum:
         * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
         * "superseded", "return_resolution_canceled", "other". closed_reason.anyOf[1] (Value):
         * string. Why the order closed. Present exactly when status is closed. Flint returns other
         * for an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
         * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
         * "return_resolution_canceled", "other". closed_reason.anyOf[2] (Value): null.
         * closed_reason_message (Optional): string or null. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[1] (Value): string. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[2] (Value): null. created_at (Optional): string or null.
         * RFC3339 timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * custom_field_answers (Optional): Array of {@link CustomFieldAnswerPreviousAttributes} or
         * null. The buyer’s answers in question order. Flint records payment link answers when the
         * link is resolved and session-defined answers when payment starts. Each answer keeps the
         * field’s key, label, and type from that moment. Session-defined checkboxes appear even
         * when unchecked. Older payment link orders can instead have answers in metadata as
         * custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant
         * credentials; omitted for buyer credentials. Always present with merchant credentials.
         * custom_field_answers.anyOf[1] (Value): Array of {@link
         * CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
         * records payment link answers when the link is resolved and session-defined answers when
         * payment starts. Each answer keeps the field’s key, label, and type from that moment.
         * Session-defined checkboxes appear even when unchecked. Older payment link orders can
         * instead have answers in metadata as custom_field_<key>. Deleting the customer removes
         * the answers. Returned only to merchant credentials; omitted for buyer credentials.
         * Always present with merchant credentials. maxItems: 20. custom_field_answers.anyOf[1][]
         * (Value): {@link CustomFieldAnswerPreviousAttributes}. custom_field_answers.anyOf[2]
         * (Value): null. customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or
         * null. Customer summary included when `expand` names `customer`; `null` when expanded and
         * no customer is linked. Present only when `expand` includes `customer`; `null` when
         * expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. ID of the customer this order belongs to.
         * customer_id.anyOf[1] (Value): string. ID of the customer this order belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null.
         * deferred_promotions (Optional): Array of {@link DeferredPromotionPreviousAttributes} or
         * null. Promotions accepted at subscription signup. They attach when the subscription is
         * provisioned and first discount its first charged cycle. They do not discount this order
         * and are separate from discounts and order totals. Always present; empty when no
         * promotions are deferred. deferred_promotions.anyOf[1] (Value): Array of {@link
         * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
         * attach when the subscription is provisioned and first discount its first charged cycle.
         * They do not discount this order and are separate from discounts and order totals. Always
         * present; empty when no promotions are deferred. deferred_promotions.anyOf[1][] (Value):
         * {@link DeferredPromotionPreviousAttributes}. deferred_promotions.anyOf[2] (Value): null.
         * delivery (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method,
         * type and recipient of governing_delivery_selection_id. The address remains in
         * delivery_destination. Omitted when no shipment or local-delivery selection governs the
         * order. delivery.anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
         * delivery.anyOf[2] (Value): null. delivery_destination (Optional): {@link
         * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
         * destination committed for this order. Payment freezes this value; fulfillment recipient
         * changes do not replace it. Omitted for a checkout session credential that doesn't act
         * for the customer the buyer verified. delivery_destination.anyOf[1] (Value): {@link
         * OrderDeliveryDestinationPreviousAttributes}. delivery_destination.anyOf[2] (Value):
         * null. discounts (Optional): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
         * each with its amount, status, and the line items and charges it covers.
         * discounts.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each
         * with its amount, status, and the line items and charges it covers. discounts.anyOf[1][]
         * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. discounts.anyOf[2]
         * (Value): null. dispute_status (Optional): string or null. Aggregate dispute state across
         * the order's counted payment intents, excluding payment_returned. Always returned to
         * merchant credentials and omitted from buyer reads. Open states take precedence in this
         * order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
         * other. Otherwise the most severe closed state wins: lost, won, prevented,
         * inquiry_closed; none when no disputes count. List individual cases with GET
         * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
         * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
         * "needs_response", "under_review", "won", "lost", "prevented", "other".
         * dispute_status.anyOf[1] (Value): string. Aggregate dispute state across the order's
         * counted payment intents, excluding payment_returned. Always returned to merchant
         * credentials and omitted from buyer reads. Open states take precedence in this order:
         * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other.
         * Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none
         * when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}.
         * Always present with merchant credentials. Value enum: "none", "inquiry_needs_response",
         * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
         * "lost", "prevented", "other". dispute_status.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null.
         * fulfillment_status (Optional): string or null. Aggregate progress across the order's
         * fulfillment quantities. Units refunded before handoff are no longer required. Value
         * enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled", "not_applicable",
         * "closed". fulfillment_status.anyOf[1] (Value): string. Aggregate progress across the
         * order's fulfillment quantities. Units refunded before handoff are no longer required.
         * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
         * "not_applicable", "closed". fulfillment_status.anyOf[2] (Value): null. fulfillments
         * (Optional): Array of {@link FulfillmentPreviousAttributes} or null. Fulfillments created
         * for the order, each covering a set of its line items. fulfillments.anyOf[1] (Value):
         * Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for the order, each
         * covering a set of its line items. fulfillments.anyOf[1][] (Value): {@link
         * FulfillmentPreviousAttributes}. fulfillments.anyOf[2] (Value): null. gift_card_estimate
         * (Optional): {@link OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how
         * the order balance splits between gift cards and the payment processor.
         * gift_card_estimate.anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
         * gift_card_estimate.anyOf[2] (Value): null. gift_card_settlements (Optional): Array of
         * {@link OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions
         * applied to the order's payments. gift_card_settlements.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
         * order's payments. gift_card_settlements.anyOf[1][] (Value): {@link
         * OrderGiftCardSettlementPreviousAttributes}. gift_card_settlements.anyOf[2] (Value):
         * null. gift_card_tender_enabled (Optional): boolean or null. Whether gift cards can pay
         * for this order now. Gift cards pay only USD orders that still accept changes, are not
         * subscription purchases, and whose merchant has at least one gift card that is not closed
         * in this environment. Gift cards cannot fund gift card purchases; this is false when
         * those purchases leave no amount eligible for gift card tender. Recomputed on each read;
         * a spent but open card still counts. gift_card_tender_enabled.anyOf[1] (Value): boolean.
         * Whether gift cards can pay for this order now. Gift cards pay only USD orders that still
         * accept changes, are not subscription purchases, and whose merchant has at least one gift
         * card that is not closed in this environment. Gift cards cannot fund gift card purchases;
         * this is false when those purchases leave no amount eligible for gift card tender.
         * Recomputed on each read; a spent but open card still counts.
         * gift_card_tender_enabled.anyOf[2] (Value): null. gift_cards (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the
         * order, with each card's available balance. gift_cards.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order, with
         * each card's available balance. gift_cards.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. gift_cards.anyOf[2] (Value): null.
         * governing_delivery_selection_id (Optional): string or null. ID of the delivery selection
         * that governs this order, including pickup choices without a delivery destination: the
         * checkout's provisional selection before payment, and the selection a payment committed
         * after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no
         * selection governs the order. While set, change the destination through the delivery
         * selection. governing_delivery_selection_id.anyOf[1] (Value): string. ID of the delivery
         * selection that governs this order, including pickup choices without a delivery
         * destination: the checkout's provisional selection before payment, and the selection a
         * payment committed after. Read it with GET
         * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
         * order. While set, change the destination through the delivery selection. Example:
         * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". governing_delivery_selection_id.anyOf[2] (Value):
         * null. handover (Optional): Alternative shapes (see declared variants) or null. How the
         * buyer receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer
         * receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1].anyOf[1] (Value): {@link OrderHandoverPreviousAttributes}.
         * handover.anyOf[1].anyOf[2] (Value): object. handover.anyOf[1].anyOf[2].location_id
         * (Optional): string or null. Active location with a complete address where the buyer
         * receives the goods. Inventory and automatic tax use this location.
         * handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active location with a
         * complete address where the buyer receives the goods. Inventory and automatic tax use
         * this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. handover.anyOf[2]
         * (Value): null. has_unshipped_quantity (Optional): boolean or null. Whether any quantity
         * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
         * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or
         * local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed,
         * or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
         * fulfillments, and completed fulfillments count as handed over. Failed and no-show
         * fulfillments count only through quantity they release. This field is computed at read
         * time and is independent of payment status. has_unshipped_quantity.anyOf[1] (Value):
         * boolean. Whether any quantity is still waiting for handoff. True when fulfillment_status
         * is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
         * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
         * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count.
         * Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over.
         * Failed and no-show fulfillments count only through quantity they release. This field is
         * computed at read time and is independent of payment status.
         * has_unshipped_quantity.anyOf[2] (Value): null. internal_note (Optional): string or null.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[1] (Value): string.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[2] (Value): null.
         * inventory_exception_reason (Optional): string or null. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[1] (Value): string. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[2] (Value): null.
         * inventory_exception_resolution_message (Optional): string or null. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[1] (Value): string. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[2] (Value): null.
         * inventory_exception_status (Optional): string or null. Whether an inventory problem
         * after payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[1] (Value): string. Whether an inventory problem after
         * payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[2] (Value): null. inventory_reservation_id (Optional):
         * string or null. The reservation holding stock for this order, when one exists.
         * inventory_reservation_id.anyOf[1] (Value): string. The reservation holding stock for
         * this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * inventory_reservation_id.anyOf[2] (Value): null. inventory_routing_source (Optional):
         * {@link InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked
         * demand is routed. Required before an order containing tracked variants can hold stock.
         * inventory_routing_source.anyOf[1] (Value): {@link
         * InventoryRoutingSourcePreviousAttributes}. inventory_routing_source.anyOf[2] (Value):
         * null. invoice_id (Optional): string or null. The invoice associated with this order.
         * Null when the order has no linked invoice. A replacement invoice updates this ID.
         * Voiding an invoice preserves the link except when a subscription renewal resumes payment
         * on its order after stock becomes available. invoice_id.anyOf[1] (Value): string. The
         * invoice associated with this order. Null when the order has no linked invoice. A
         * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
         * subscription renewal resumes payment on its order after stock becomes available.
         * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null.
         * is_on_payment_terms (Optional): boolean or null. Whether the order is on payment terms:
         * its invoice is issued, has a balance, and was due after the day it was issued.
         * Fulfillment does not wait for payment while this is true. It follows the invoice, so it
         * changes without advancing the order's `version`. `false` for an order with no invoice, a
         * draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
         * credited or written off. is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
         * order is on payment terms: its invoice is issued, has a balance, and was due after the
         * day it was issued. Fulfillment does not wait for payment while this is true. It follows
         * the invoice, so it changes without advancing the order's `version`. `false` for an order
         * with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice
         * that is paid, credited or written off. is_on_payment_terms.anyOf[2] (Value): null.
         * line_items (Optional): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}
         * or null. Items the order sells, each with its pricing, tax, and fulfillment quantities.
         * line_items.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order sells, each with its
         * pricing, tax, and fulfillment quantities. line_items.anyOf[1][] (Value): {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. line_items.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. order_id (Optional): string or null.
         * Unique identifier for this order, prefixed `ord_`. order_id.anyOf[1] (Value): string.
         * Unique identifier for this order, prefixed `ord_`. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_number
         * (Optional): string or null. Human-readable order number for receipts and merchant
         * reference. order_number.anyOf[1] (Value): string. Human-readable order number for
         * receipts and merchant reference. order_number.anyOf[2] (Value): null. origin (Optional):
         * string or null. How the order was created. invoice means a Quick Pay invoice created the
         * order; attaching an invoice to an existing order preserves its origin. Value enum:
         * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
         * "invoice". origin.anyOf[1] (Value): string. How the order was created. invoice means a
         * Quick Pay invoice created the order; attaching an invoice to an existing order preserves
         * its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout", "api",
         * "subscription", "invoice". origin.anyOf[2] (Value): null. paid_at (Optional): string or
         * null. When the current paid state began, including a final capture that releases the
         * remaining balance. A reversal that reopens the order clears this timestamp. `null` when
         * `payment_status` isn't `paid`, including an order whose balance was written off without
         * being paid. paid_at.anyOf[1] (Value): string. When the current paid state began,
         * including a final capture that releases the remaining balance. A reversal that reopens
         * the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an
         * order whose balance was written off without being paid. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_intent_ids (Optional):
         * Array of string or null. IDs of the payment intents created to collect this order.
         * payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment intents created
         * to collect this order. payment_intent_ids.anyOf[1][] (Value): string. Example:
         * "pi_01KEZF7C00G8H9D509YEV22P7R". payment_intent_ids.anyOf[2] (Value): null.
         * payment_intents (Optional): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
         * `expand` names `payment_intents`. payment_intents.anyOf[1] (Value): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included when `expand`
         * names `payment_intents`. payment_intents.anyOf[1][] (Value): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. payment_intents.anyOf[2] (Value): null.
         * payment_link_id (Optional): string or null. Payment link that created this order or
         * started the subscription it renews. Absent for other orders. Filter GET /v1/orders by
         * payment_link_id to list a link's orders. payment_link_id.anyOf[1] (Value): string.
         * Payment link that created this order or started the subscription it renews. Absent for
         * other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_status
         * (Optional): string or null. Collection progress. Reversing a recorded invoice payment
         * can move this back to unpaid or partially_paid. An invoice write-off also completes
         * collection without receiving the written-off amount. Value enum: "unpaid",
         * "partially_paid", "paid". payment_status.anyOf[1] (Value): string. Collection progress.
         * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
         * invoice write-off also completes collection without receiving the written-off amount.
         * Value enum: "unpaid", "partially_paid", "paid". payment_status.anyOf[2] (Value): null.
         * pending_order_edit_id (Optional): string or null. The order edit waiting for its balance
         * payment. While it is set, the units that edit removes can't join a fulfillment and the
         * order refuses another edit. `null` when there is none. Omitted for buyer credentials.
         * Always present with merchant credentials. pending_order_edit_id.anyOf[1] (Value):
         * string. The order edit waiting for its balance payment. While it is set, the units that
         * edit removes can't join a fulfillment and the order refuses another edit. `null` when
         * there is none. Omitted for buyer credentials. Always present with merchant credentials.
         * Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A". pending_order_edit_id.anyOf[2] (Value): null.
         * placed_on_account_at (Optional): string or null. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account.
         * placed_on_account_at.anyOf[1] (Value): string. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". placed_on_account_at.anyOf[2] (Value): null. prepayment_order_id
         * (Optional): string or null. Order that paid for this prepaid delivery. Null when this is
         * not a prepaid delivery order. prepayment_order_id.anyOf[1] (Value): string. Order that
         * paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". prepayment_order_id.anyOf[2] (Value): null.
         * pricing_amounts (Optional): {@link PricingAmountsPreviousAttributes} or null. The
         * order's money totals: subtotal, discounts, charges, tax, requested tip, and total.
         * pricing_amounts.anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}.
         * pricing_amounts.anyOf[2] (Value): null. refund_ids (Optional): Array of string or null.
         * IDs of the refunds that name this order. This includes refunds Flint makes to return a
         * payment it couldn't accept (`reason` `payment_returned`), which never count toward
         * `refund_status` or the order's refunded amounts. refund_ids.anyOf[1] (Value): Array of
         * string. IDs of the refunds that name this order. This includes refunds Flint makes to
         * return a payment it couldn't accept (`reason` `payment_returned`), which never count
         * toward `refund_status` or the order's refunded amounts. refund_ids.anyOf[1][] (Value):
         * string. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refund_ids.anyOf[2] (Value): null.
         * refund_status (Optional): string or null. Refund progress for collected money. Refunds
         * with `reason` `payment_returned` return money the order never received and don't count.
         * Value enum: "none", "partially_refunded", "refunded". refund_status.anyOf[1] (Value):
         * string. Refund progress for collected money. Refunds with `reason` `payment_returned`
         * return money the order never received and don't count. Value enum: "none",
         * "partially_refunded", "refunded". refund_status.anyOf[2] (Value): null.
         * return_credit_settlements (Optional): Array of {@link
         * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1] (Value): Array of
         * {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1][] (Value): {@link
         * OrderReturnCreditSettlementPreviousAttributes}. return_credit_settlements.anyOf[2]
         * (Value): null. return_resolution_id (Optional): string or null. ID of the return
         * resolution that created this order as a replacement. Omitted for orders a return did not
         * create. return_resolution_id.anyOf[1] (Value): string. ID of the return resolution that
         * created this order as a replacement. Omitted for orders a return did not create.
         * Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". return_resolution_id.anyOf[2] (Value):
         * null. settlement_amounts (Optional): {@link OrderSettlementAmountsPreviousAttributes} or
         * null. How much of the order has been paid, refunded, credited, written off, and settled
         * as tips, and what is still outstanding. settlement_amounts.anyOf[1] (Value): {@link
         * OrderSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value): null.
         * shop_id (Optional): string or null. ID of the shop that started checkout.
         * shop_id.anyOf[1] (Value): string. ID of the shop that started checkout. Example:
         * "shop_01KEZF7C005VQBPV4FZHDZPAHE". shop_id.anyOf[2] (Value): null. status (Optional):
         * string or null. Whether the order still accepts changes and new payments. An order
         * closed as paid reopens if reversing a recorded invoice payment leaves an outstanding
         * order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits
         * continue on a closed order. Value enum: "open", "closed". status.anyOf[1] (Value):
         * string. Whether the order still accepts changes and new payments. An order closed as
         * paid reopens if reversing a recorded invoice payment leaves an outstanding order
         * balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on
         * a closed order. Value enum: "open", "closed". status.anyOf[2] (Value): null.
         * subscription (Optional): {@link ExpandedSubscriptionSummaryPreviousAttributes} or null.
         * Subscription summary included when `expand` names `subscription`; `null` when expanded
         * and this order does not bill a subscription. Present only when `expand` includes
         * `subscription`; `null` when expanded and there is no related subscription.
         * subscription.anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}.
         * subscription.anyOf[2] (Value): null. subscription_cycle (Optional): integer or null.
         * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries
         * and skipped renewals do not advance the cycle. subscription_cycle.anyOf[1] (Value):
         * integer. Charged subscription cycle associated with this order. Signup is cycle 1;
         * unpaid retries and skipped renewals do not advance the cycle. Format: uint64. minimum:
         * 0. subscription_cycle.anyOf[2] (Value): null. subscription_delivery_changed_at
         * (Optional): string or null. Time the subscriber changed delivery after this paid renewal
         * was prepared. The order keeps its committed destination until you correct it or refund
         * and replace it. subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
         * subscriber changed delivery after this paid renewal was prepared. The order keeps its
         * committed destination until you correct it or refund and replace it. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". subscription_delivery_changed_at.anyOf[2] (Value):
         * null. subscription_delivery_number (Optional): integer or null. Position of this
         * delivery among the deliveries one charge paid for, starting at 2. Null when this is not
         * a prepaid delivery order. subscription_delivery_number.anyOf[1] (Value): integer.
         * Position of this delivery among the deliveries one charge paid for, starting at 2. Null
         * when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
         * subscription_delivery_number.anyOf[2] (Value): null. subscription_id (Optional): string
         * or null. ID of the subscription this order bills. Absent on an order that isn't from a
         * subscription. subscription_id.anyOf[1] (Value): string. ID of the subscription this
         * order bills. Absent on an order that isn't from a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes}
         * or null. Plan summary included when `expand` names `subscription_plan`; `null` when
         * expanded and this order does not bill a subscription plan. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. ID of the subscription plan this
         * order bills. Absent on an order that isn't from a subscription.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan this order
         * bills. Absent on an order that isn't from a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * now, independent of permissions. Includes close when closure is allowed, and pay while
         * open without an active attempt and with an outstanding balance or payment-method setup
         * available. Always present with merchant credentials. [] enum: "close", "pay",
         * "resolve_inventory_exception". supported_actions.anyOf[1] (Value): Array of string.
         * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
         * closure is allowed, and pay while open without an active attempt and with an outstanding
         * balance or payment-method setup available. Always present with merchant credentials. []
         * enum: "close", "pay", "resolve_inventory_exception". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "close", "pay", "resolve_inventory_exception".
         * supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * OrderTaxPreviousAttributes} or null. The order's tax state: whether tax is enabled, its
         * status, location, exemption, and per-jurisdiction rows. tax.anyOf[1] (Value): {@link
         * OrderTaxPreviousAttributes}. tax.anyOf[2] (Value): null. ticketed_event (Optional):
         * {@link TicketedEventPreviousAttributes} or null. Event and tickets this order sold
         * through an event payment link. Absent on other orders. ticketed_event.anyOf[1] (Value):
         * {@link TicketedEventPreviousAttributes}. ticketed_event.anyOf[2] (Value): null. tips
         * (Optional): Array of {@link TipPreviousAttributes} or null. Tips on the order, each with
         * its requested, settled, and refunded amounts. A tip cleared before payment stays listed
         * as canceled. tips.anyOf[1] (Value): Array of {@link TipPreviousAttributes}. Tips on the
         * order, each with its requested, settled, and refunded amounts. A tip cleared before
         * payment stays listed as canceled. tips.anyOf[1][] (Value): {@link
         * TipPreviousAttributes}. tips.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Order version for optimistic concurrency. Send this value
         * as the expected version when changing the order. Increases with every change to the
         * order. Ignore an order webhook snapshot whose version is lower than one you have already
         * applied. version.anyOf[1] (Value): integer. Order version for optimistic concurrency.
         * Send this value as the expected version when changing the order. Increases with every
         * change to the order. Ignore an order webhook snapshot whose version is lower than one
         * you have already applied. Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The earliest open or resolving payment review on this order's counted payments.
             * `null` when no review is open or resolving. List reviews with GET
             * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always
             * present with merchant credentials. anyOf[1] (Value): string. The earliest open or
             * resolving payment review on this order's counted payments. `null` when no review is
             * open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open.
             * Omitted for buyer credentials. Always present with merchant credentials. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "active_payment_review_id"?: ((string) | (null));
            /**
             * The amounts authorized and still capturable on the order's payments. anyOf[1]
             * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            /**
             * Spendable cards linked to the customer authorized to use store credit in this
             * checkout. Available with the headless checkout token for a merchant-named customer
             * or a credential issued by checkout email confirmation. Omitted when no credit is
             * available. anyOf[1] (Value): Array of {@link
             * OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the customer
             * authorized to use store credit in this checkout. Available with the headless
             * checkout token for a merchant-named customer or a credential issued by checkout
             * email confirmation. Omitted when no credit is available. anyOf[1][] (Value): {@link
             * OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * Email and phone saved when payment started, from the pay request or checkout
             * session. After payment, Flint can fill an empty phone field on the linked customer
             * and can also fill an empty email field for checkout sessions. anyOf[1] (Value):
             * {@link CheckoutBuyerContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            /**
             * A note to the buyer. anyOf[1] (Value): string. A note to the buyer. anyOf[2]
             * (Value): null.
             */
            "buyer_note"?: ((string) | (null));
            /**
             * Charges added to the order, such as delivery or service fees, each with its applied
             * amount, tax, and refunded amount. anyOf[1] (Value): Array of {@link
             * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or
             * service fees, each with its applied amount, tax, and refunded amount. anyOf[1][]
             * (Value): {@link OrderChargePreviousAttributes}. anyOf[2] (Value): null.
             */
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            /**
             * Read the order after payment settles for billing details supplied by its Checkout or
             * embedded payment credential. Omitted for buyer credentials and when no billing
             * details were recorded. anyOf[1] (Value): {@link
             * CheckoutBillingContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            /**
             * IDs of the checkout sessions opened for this order. anyOf[1] (Value): Array of
             * string. IDs of the checkout sessions opened for this order. anyOf[1][] (Value):
             * string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_ids"?: ((Array<string>) | (null));
            /**
             * The reference the payment link URL or resolve request carried, such as your user ID.
             * `null` when none was sent or checkout did not start from a payment link. Returned
             * only to merchant credentials; omitted for buyer credentials. Set by the buyer's
             * browser, so treat it as a claim, not proof of identity. Always present with merchant
             * credentials. anyOf[1] (Value): string. The reference the payment link URL or resolve
             * request carried, such as your user ID. `null` when none was sent or checkout did not
             * start from a payment link. Returned only to merchant credentials; omitted for buyer
             * credentials. Set by the buyer's browser, so treat it as a claim, not proof of
             * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * When the order last closed. Present exactly when status is closed. anyOf[1] (Value):
             * string. When the order last closed. Present exactly when status is closed. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * Why the order closed. Present exactly when status is closed. Flint returns other for
             * an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[1] (Value): string. Why the order
             * closed. Present exactly when status is closed. Flint returns other for an
             * unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[2] (Value): null.
             */
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The caller note supplied when closing the order. System closures leave it absent. It
             * is not shown to the buyer. anyOf[1] (Value): string. The caller note supplied when
             * closing the order. System closures leave it absent. It is not shown to the buyer.
             * anyOf[2] (Value): null.
             */
            "closed_reason_message"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): Array of {@link CustomFieldAnswerPreviousAttributes}.
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. maxItems: 20. anyOf[1][] (Value): {@link
             * CustomFieldAnswerPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            /**
             * Customer summary included when `expand` names `customer`; `null` when expanded and
             * no customer is linked. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer this order belongs to. anyOf[1] (Value): string. ID of the
             * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Promotions accepted at subscription signup. They attach when the subscription is
             * provisioned and first discount its first charged cycle. They do not discount this
             * order and are separate from discounts and order totals. Always present; empty when
             * no promotions are deferred. anyOf[1] (Value): Array of {@link
             * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup.
             * They attach when the subscription is provisioned and first discount its first
             * charged cycle. They do not discount this order and are separate from discounts and
             * order totals. Always present; empty when no promotions are deferred. anyOf[1][]
             * (Value): {@link DeferredPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            /**
             * Method, type and recipient of governing_delivery_selection_id. The address remains
             * in delivery_destination. Omitted when no shipment or local-delivery selection
             * governs the order. anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            /**
             * The shipment or local-delivery destination committed for this order. Payment freezes
             * this value; fulfillment recipient changes do not replace it. Omitted for a checkout
             * session credential that doesn't act for the customer the buyer verified. anyOf[1]
             * (Value): {@link OrderDeliveryDestinationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            /**
             * Discounts applied to the order, each with its amount, status, and the line items and
             * charges it covers. anyOf[1] (Value): Array of {@link
             * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order,
             * each with its amount, status, and the line items and charges it covers. anyOf[1][]
             * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            /**
             * Aggregate dispute state across the order's counted payment intents, excluding
             * payment_returned. Always returned to merchant credentials and omitted from buyer
             * reads. Open states take precedence in this order: needs_response, under_review,
             * inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe
             * closed state wins: lost, won, prevented, inquiry_closed; none when no disputes
             * count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
             * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
             * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
             * "lost", "prevented", "other". anyOf[1] (Value): string. Aggregate dispute state
             * across the order's counted payment intents, excluding payment_returned. Always
             * returned to merchant credentials and omitted from buyer reads. Open states take
             * precedence in this order: needs_response, under_review, inquiry_needs_response,
             * inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won,
             * prevented, inquiry_closed; none when no disputes count. List individual cases with
             * GET /v1/disputes?order_id={order_id}. Always present with merchant credentials.
             * Value enum: "none", "inquiry_needs_response", "inquiry_under_review",
             * "inquiry_closed", "needs_response", "under_review", "won", "lost", "prevented",
             * "other". anyOf[2] (Value): null.
             */
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[1] (Value): string.
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[2] (Value): null.
             */
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            /**
             * Fulfillments created for the order, each covering a set of its line items. anyOf[1]
             * (Value): Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for
             * the order, each covering a set of its line items. anyOf[1][] (Value): {@link
             * FulfillmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            /**
             * An estimate of how the order balance splits between gift cards and the payment
             * processor. anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            /**
             * The gift card redemptions applied to the order's payments. anyOf[1] (Value): Array
             * of {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions
             * applied to the order's payments. anyOf[1][] (Value): {@link
             * OrderGiftCardSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            /**
             * Whether gift cards can pay for this order now. Gift cards pay only USD orders that
             * still accept changes, are not subscription purchases, and whose merchant has at
             * least one gift card that is not closed in this environment. Gift cards cannot fund
             * gift card purchases; this is false when those purchases leave no amount eligible for
             * gift card tender. Recomputed on each read; a spent but open card still counts.
             * anyOf[1] (Value): boolean. Whether gift cards can pay for this order now. Gift cards
             * pay only USD orders that still accept changes, are not subscription purchases, and
             * whose merchant has at least one gift card that is not closed in this environment.
             * Gift cards cannot fund gift card purchases; this is false when those purchases leave
             * no amount eligible for gift card tender. Recomputed on each read; a spent but open
             * card still counts. anyOf[2] (Value): null.
             */
            "gift_card_tender_enabled"?: ((boolean) | (null));
            /**
             * Gift cards available to pay the order, with each card's available balance. anyOf[1]
             * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards
             * available to pay the order, with each card's available balance. anyOf[1][] (Value):
             * {@link OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * ID of the delivery selection that governs this order, including pickup choices
             * without a delivery destination: the checkout's provisional selection before payment,
             * and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. anyOf[1]
             * (Value): string. ID of the delivery selection that governs this order, including
             * pickup choices without a delivery destination: the checkout's provisional selection
             * before payment, and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. Example:
             * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". anyOf[2] (Value): null.
             */
            "governing_delivery_selection_id"?: ((string) | (null));
            /**
             * How the buyer receives goods at a location in place of a delivery selection. Payment
             * records a completed carry-out or creates an open pickup. Absent without a handover.
             * anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer receives
             * goods at a location in place of a delivery selection. Payment records a completed
             * carry-out or creates an open pickup. Absent without a handover. anyOf[1].anyOf[1]
             * (Value): {@link OrderHandoverPreviousAttributes}. anyOf[1].anyOf[2] (Value): object.
             * anyOf[1].anyOf[2].location_id (Optional): string or null. Active location with a
             * complete address where the buyer receives the goods. Inventory and automatic tax use
             * this location. anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
             * location with a complete address where the buyer receives the goods. Inventory and
             * automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             * anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                /**
                 * Active location with a complete address where the buyer receives the goods.
                 * Inventory and automatic tax use this location. anyOf[1] (Value): string. Active
                 * location with a complete address where the buyer receives the goods. Inventory
                 * and automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
                 * anyOf[2] (Value): null.
                 */
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            /**
             * Whether any quantity is still waiting for handoff. True when fulfillment_status is
             * not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
             * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
             * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still
             * count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
             * handed over. Failed and no-show fulfillments count only through quantity they
             * release. This field is computed at read time and is independent of payment status.
             * anyOf[1] (Value): boolean. Whether any quantity is still waiting for handoff. True
             * when fulfillment_status is not_fulfilled or partially_fulfilled and the order has
             * unassigned quantity or a shipment, pickup, or local delivery in pending, accepted,
             * scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and
             * local deliveries still count. Ready pickups, dispatched fulfillments, and completed
             * fulfillments count as handed over. Failed and no-show fulfillments count only
             * through quantity they release. This field is computed at read time and is
             * independent of payment status. anyOf[2] (Value): null.
             */
            "has_unshipped_quantity"?: ((boolean) | (null));
            /**
             * A note for your team. Buyer reads leave it out. anyOf[1] (Value): string. A note for
             * your team. Buyer reads leave it out. anyOf[2] (Value): null.
             */
            "internal_note"?: ((string) | (null));
            /**
             * Why inventory could not be committed after payment. The cause remains after
             * resolution. Omitted when no reason was recorded. Unrecognized reasons are returned
             * as other; new values may be added. Value enum: "inventory_deduction_failed",
             * "inventory_handoff_failed", "auto_refund_required", "auto_refund_failed",
             * "policy_resolution_failed", "other". anyOf[1] (Value): string. Why inventory could
             * not be committed after payment. The cause remains after resolution. Omitted when no
             * reason was recorded. Unrecognized reasons are returned as other; new values may be
             * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
             * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
             * anyOf[2] (Value): null.
             */
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The merchant note supplied when resolving the inventory exception. It is not shown
             * to the buyer. anyOf[1] (Value): string. The merchant note supplied when resolving
             * the inventory exception. It is not shown to the buyer. anyOf[2] (Value): null.
             */
            "inventory_exception_resolution_message"?: ((string) | (null));
            /**
             * Whether an inventory problem after payment needs attention. Value enum:
             * "paid_inventory_failed", "resolved". anyOf[1] (Value): string. Whether an inventory
             * problem after payment needs attention. Value enum: "paid_inventory_failed",
             * "resolved". anyOf[2] (Value): null.
             */
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            /**
             * The reservation holding stock for this order, when one exists. anyOf[1] (Value):
             * string. The reservation holding stock for this order, when one exists. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * Where this order's tracked demand is routed. Required before an order containing
             * tracked variants can hold stock. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * The invoice associated with this order. Null when the order has no linked invoice. A
             * replacement invoice updates this ID. Voiding an invoice preserves the link except
             * when a subscription renewal resumes payment on its order after stock becomes
             * available. anyOf[1] (Value): string. The invoice associated with this order. Null
             * when the order has no linked invoice. A replacement invoice updates this ID. Voiding
             * an invoice preserves the link except when a subscription renewal resumes payment on
             * its order after stock becomes available. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             * anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Whether the order is on payment terms: its invoice is issued, has a balance, and was
             * due after the day it was issued. Fulfillment does not wait for payment while this is
             * true. It follows the invoice, so it changes without advancing the order's `version`.
             * `false` for an order with no invoice, a draft or voided invoice, an invoice due on
             * receipt, and an invoice that is paid, credited or written off. anyOf[1] (Value):
             * boolean. Whether the order is on payment terms: its invoice is issued, has a
             * balance, and was due after the day it was issued. Fulfillment does not wait for
             * payment while this is true. It follows the invoice, so it changes without advancing
             * the order's `version`. `false` for an order with no invoice, a draft or voided
             * invoice, an invoice due on receipt, and an invoice that is paid, credited or written
             * off. anyOf[2] (Value): null.
             */
            "is_on_payment_terms"?: ((boolean) | (null));
            /**
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1] (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}.
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1][] (Value): {@link WebhookSnapshotOrderLineItemPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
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
             * Unique identifier for this order, prefixed `ord_`. anyOf[1] (Value): string. Unique
             * identifier for this order, prefixed `ord_`. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Human-readable order number for receipts and merchant reference. anyOf[1] (Value):
             * string. Human-readable order number for receipts and merchant reference. anyOf[2]
             * (Value): null.
             */
            "order_number"?: ((string) | (null));
            /**
             * How the order was created. invoice means a Quick Pay invoice created the order;
             * attaching an invoice to an existing order preserves its origin. Value enum:
             * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
             * "invoice". anyOf[1] (Value): string. How the order was created. invoice means a
             * Quick Pay invoice created the order; attaching an invoice to an existing order
             * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop",
             * "checkout", "api", "subscription", "invoice". anyOf[2] (Value): null.
             */
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            /**
             * When the current paid state began, including a final capture that releases the
             * remaining balance. A reversal that reopens the order clears this timestamp. `null`
             * when `payment_status` isn't `paid`, including an order whose balance was written off
             * without being paid. anyOf[1] (Value): string. When the current paid state began,
             * including a final capture that releases the remaining balance. A reversal that
             * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
             * including an order whose balance was written off without being paid. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * IDs of the payment intents created to collect this order. anyOf[1] (Value): Array of
             * string. IDs of the payment intents created to collect this order. anyOf[1][]
             * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
             */
            "payment_intent_ids"?: ((Array<string>) | (null));
            /**
             * Payment intents included when `expand` names `payment_intents`. anyOf[1] (Value):
             * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents
             * included when `expand` names `payment_intents`. anyOf[1][] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            /**
             * Payment link that created this order or started the subscription it renews. Absent
             * for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders.
             * anyOf[1] (Value): string. Payment link that created this order or started the
             * subscription it renews. Absent for other orders. Filter GET /v1/orders by
             * payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
             * anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Collection progress. Reversing a recorded invoice payment can move this back to
             * unpaid or partially_paid. An invoice write-off also completes collection without
             * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
             * anyOf[1] (Value): string. Collection progress. Reversing a recorded invoice payment
             * can move this back to unpaid or partially_paid. An invoice write-off also completes
             * collection without receiving the written-off amount. Value enum: "unpaid",
             * "partially_paid", "paid". anyOf[2] (Value): null.
             */
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            /**
             * The order edit waiting for its balance payment. While it is set, the units that edit
             * removes can't join a fulfillment and the order refuses another edit. `null` when
             * there is none. Omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): string. The order edit waiting for its balance
             * payment. While it is set, the units that edit removes can't join a fulfillment and
             * the order refuses another edit. `null` when there is none. Omitted for buyer
             * credentials. Always present with merchant credentials. Example:
             * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". anyOf[2] (Value): null.
             */
            "pending_order_edit_id"?: ((string) | (null));
            /**
             * When the buyer placed this order on account at checkout. Null when it was not placed
             * on account. anyOf[1] (Value): string. When the buyer placed this order on account at
             * checkout. Null when it was not placed on account. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "placed_on_account_at"?: ((string) | (null));
            /**
             * Order that paid for this prepaid delivery. Null when this is not a prepaid delivery
             * order. anyOf[1] (Value): string. Order that paid for this prepaid delivery. Null
             * when this is not a prepaid delivery order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "prepayment_order_id"?: ((string) | (null));
            /**
             * The order's money totals: subtotal, discounts, charges, tax, requested tip, and
             * total. anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1] (Value): Array of string.
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1][] (Value): string.
             * Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
             */
            "refund_ids"?: ((Array<string>) | (null));
            /**
             * Refund progress for collected money. Refunds with `reason` `payment_returned` return
             * money the order never received and don't count. Value enum: "none",
             * "partially_refunded", "refunded". anyOf[1] (Value): string. Refund progress for
             * collected money. Refunds with `reason` `payment_returned` return money the order
             * never received and don't count. Value enum: "none", "partially_refunded",
             * "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Value applied to this order from items the buyer returned, such as an exchange's
             * replacement order. Included in settlement_amounts.paid_money. anyOf[1] (Value):
             * Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
             * this order from items the buyer returned, such as an exchange's replacement order.
             * Included in settlement_amounts.paid_money. anyOf[1][] (Value): {@link
             * OrderReturnCreditSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            /**
             * ID of the return resolution that created this order as a replacement. Omitted for
             * orders a return did not create. anyOf[1] (Value): string. ID of the return
             * resolution that created this order as a replacement. Omitted for orders a return did
             * not create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". anyOf[2] (Value): null.
             */
            "return_resolution_id"?: ((string) | (null));
            /**
             * How much of the order has been paid, refunded, credited, written off, and settled as
             * tips, and what is still outstanding. anyOf[1] (Value): {@link
             * OrderSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            /**
             * ID of the shop that started checkout. anyOf[1] (Value): string. ID of the shop that
             * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". anyOf[2] (Value):
             * null.
             */
            "shop_id"?: ((string) | (null));
            /**
             * Whether the order still accepts changes and new payments. An order closed as paid
             * reopens if reversing a recorded invoice payment leaves an outstanding order balance.
             * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a
             * closed order. Value enum: "open", "closed". anyOf[1] (Value): string. Whether the
             * order still accepts changes and new payments. An order closed as paid reopens if
             * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
             * fulfillment, disputes, returns, and metadata or note edits continue on a closed
             * order. Value enum: "open", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "closed" | (string & {})) | (null));
            /**
             * Subscription summary included when `expand` names `subscription`; `null` when
             * expanded and this order does not bill a subscription. Present only when `expand`
             * includes `subscription`; `null` when expanded and there is no related subscription.
             * anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            /**
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. anyOf[1] (Value): integer.
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "subscription_cycle"?: ((number) | (null));
            /**
             * Time the subscriber changed delivery after this paid renewal was prepared. The order
             * keeps its committed destination until you correct it or refund and replace it.
             * anyOf[1] (Value): string. Time the subscriber changed delivery after this paid
             * renewal was prepared. The order keeps its committed destination until you correct it
             * or refund and replace it. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_changed_at"?: ((string) | (null));
            /**
             * Position of this delivery among the deliveries one charge paid for, starting at 2.
             * Null when this is not a prepaid delivery order. anyOf[1] (Value): integer. Position
             * of this delivery among the deliveries one charge paid for, starting at 2. Null when
             * this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_number"?: ((number) | (null));
            /**
             * ID of the subscription this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription this order bills.
             * Absent on an order that isn't from a subscription. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Plan summary included when `expand` names `subscription_plan`; `null` when expanded
             * and this order does not bill a subscription plan. Present only when `expand`
             * includes `subscription_plan`; `null` when expanded and there is no related
             * subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * ID of the subscription plan this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription plan this order
             * bills. Absent on an order that isn't from a subscription. Example:
             * "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
             * closure is allowed, and pay while open without an active attempt and with an
             * outstanding balance or payment-method setup available. Always present with merchant
             * credentials. [] enum: "close", "pay", "resolve_inventory_exception". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts now, independent of
             * permissions. Includes close when closure is allowed, and pay while open without an
             * active attempt and with an outstanding balance or payment-method setup available.
             * Always present with merchant credentials. [] enum: "close", "pay",
             * "resolve_inventory_exception". anyOf[1][] (Value): string. Value enum: "close",
             * "pay", "resolve_inventory_exception". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            /**
             * The order's tax state: whether tax is enabled, its status, location, exemption, and
             * per-jurisdiction rows. anyOf[1] (Value): {@link OrderTaxPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            /**
             * Event and tickets this order sold through an event payment link. Absent on other
             * orders. anyOf[1] (Value): {@link TicketedEventPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            /**
             * Tips on the order, each with its requested, settled, and refunded amounts. A tip
             * cleared before payment stays listed as canceled. anyOf[1] (Value): Array of {@link
             * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and
             * refunded amounts. A tip cleared before payment stays listed as canceled. anyOf[1][]
             * (Value): {@link TipPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Order version for optimistic concurrency. Send this value as the expected version
             * when changing the order. Increases with every change to the order. Ignore an order
             * webhook snapshot whose version is lower than one you have already applied. anyOf[1]
             * (Value): integer. Order version for optimistic concurrency. Send this value as the
             * expected version when changing the order. Increases with every change to the order.
             * Ignore an order webhook snapshot whose version is lower than one you have already
             * applied. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "order.refunded". */
    "event_type"?: "order.refunded";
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
 * The `order.refunded` webhook payload for the `merchant` event source. Fields shared by merchant
 * webhook payloads.
 */
export type OrderRefundedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookOrder}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`,
     * `setup_collection`, `invoice`, `loyalty`. previous_attributes (Optional): object. Previous
     * values of changed top-level fields in data.object, at this delivery's API version. Nested
     * changes include the whole previous top-level value. A value is null when the field was
     * absent before the change. Omitted when Flint did not record the previous state, including
     * synthetic test events. previous_attributes.active_payment_review_id (Optional): string or
     * null. The earliest open or resolving payment review on this order's counted payments. `null`
     * when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. previous_attributes.active_payment_review_id.anyOf[1] (Value):
     * string. The earliest open or resolving payment review on this order's counted payments.
     * `null` when no review is open or resolving. List reviews with GET
     * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
     * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
     * previous_attributes.active_payment_review_id.anyOf[2] (Value): null.
     * previous_attributes.authorization_amounts (Optional): {@link
     * OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and still
     * capturable on the order's payments. previous_attributes.authorization_amounts.anyOf[1]
     * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}.
     * previous_attributes.authorization_amounts.anyOf[2] (Value): null.
     * previous_attributes.available_store_credit (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the customer
     * authorized to use store credit in this checkout. Available with the headless checkout token
     * for a merchant-named customer or a credential issued by checkout email confirmation. Omitted
     * when no credit is available. previous_attributes.available_store_credit.anyOf[1] (Value):
     * Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the
     * customer authorized to use store credit in this checkout. Available with the headless
     * checkout token for a merchant-named customer or a credential issued by checkout email
     * confirmation. Omitted when no credit is available.
     * previous_attributes.available_store_credit.anyOf[1][] (Value): {@link
     * OrderGiftCardSelectionPreviousAttributes}.
     * previous_attributes.available_store_credit.anyOf[2] (Value): null.
     * previous_attributes.buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes}
     * or null. Email and phone saved when payment started, from the pay request or checkout
     * session. After payment, Flint can fill an empty phone field on the linked customer and can
     * also fill an empty email field for checkout sessions.
     * previous_attributes.buyer_contact.anyOf[1] (Value): {@link
     * CheckoutBuyerContactPreviousAttributes}. previous_attributes.buyer_contact.anyOf[2] (Value):
     * null. previous_attributes.buyer_note (Optional): string or null. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[1] (Value): string. A note to the buyer.
     * previous_attributes.buyer_note.anyOf[2] (Value): null. previous_attributes.charges
     * (Optional): Array of {@link OrderChargePreviousAttributes} or null. Charges added to the
     * order, such as delivery or service fees, each with its applied amount, tax, and refunded
     * amount. previous_attributes.charges.anyOf[1] (Value): Array of {@link
     * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or service
     * fees, each with its applied amount, tax, and refunded amount.
     * previous_attributes.charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
     * previous_attributes.charges.anyOf[2] (Value): null.
     * previous_attributes.checkout_billing_contact (Optional): {@link
     * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles for
     * billing details supplied by its Checkout or embedded payment credential. Omitted for buyer
     * credentials and when no billing details were recorded.
     * previous_attributes.checkout_billing_contact.anyOf[1] (Value): {@link
     * CheckoutBillingContactPreviousAttributes}.
     * previous_attributes.checkout_billing_contact.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_ids (Optional): Array of string or null. IDs of the
     * checkout sessions opened for this order. previous_attributes.checkout_session_ids.anyOf[1]
     * (Value): Array of string. IDs of the checkout sessions opened for this order.
     * previous_attributes.checkout_session_ids.anyOf[1][] (Value): string. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_ids.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The reference the
     * payment link URL or resolve request carried, such as your user ID. `null` when none was sent
     * or checkout did not start from a payment link. Returned only to merchant credentials;
     * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof
     * of identity. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The reference the payment
     * link URL or resolve request carried, such as your user ID. `null` when none was sent or
     * checkout did not start from a payment link. Returned only to merchant credentials; omitted
     * for buyer credentials. Set by the buyer's browser, so treat it as a claim, not proof of
     * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
     * previous_attributes.client_reference.anyOf[2] (Value): null. previous_attributes.closed_at
     * (Optional): string or null. When the order last closed. Present exactly when status is
     * closed. previous_attributes.closed_at.anyOf[1] (Value): string. When the order last closed.
     * Present exactly when status is closed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.closed_at.anyOf[2] (Value): null. previous_attributes.closed_reason
     * (Optional): string or null. Why the order closed. Present exactly when status is closed.
     * Flint returns other for an unrecognized reason and may add new values. Value enum:
     * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
     * "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[1] (Value): string. Why the order closed. Present
     * exactly when status is closed. Flint returns other for an unrecognized reason and may add
     * new values. Value enum: "invoice_voided", "paid", "closed_by_merchant", "checkout_expired",
     * "written_off", "superseded", "return_resolution_canceled", "other".
     * previous_attributes.closed_reason.anyOf[2] (Value): null.
     * previous_attributes.closed_reason_message (Optional): string or null. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[1] (Value): string. The caller note
     * supplied when closing the order. System closures leave it absent. It is not shown to the
     * buyer. previous_attributes.closed_reason_message.anyOf[2] (Value): null.
     * previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.custom_field_answers (Optional): Array of {@link
     * CustomFieldAnswerPreviousAttributes} or null. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. previous_attributes.custom_field_answers.anyOf[1] (Value): Array of
     * {@link CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
     * records payment link answers when the link is resolved and session-defined answers when
     * payment starts. Each answer keeps the field’s key, label, and type from that moment.
     * Session-defined checkboxes appear even when unchecked. Older payment link orders can instead
     * have answers in metadata as custom_field_<key>. Deleting the customer removes the answers.
     * Returned only to merchant credentials; omitted for buyer credentials. Always present with
     * merchant credentials. maxItems: 20. previous_attributes.custom_field_answers.anyOf[1][]
     * (Value): {@link CustomFieldAnswerPreviousAttributes}.
     * previous_attributes.custom_field_answers.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Customer summary included when `expand` names `customer`; `null` when expanded and
     * no customer is linked. Present only when `expand` includes `customer`; `null` when expanded
     * and there is no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. ID of the customer this
     * order belongs to. previous_attributes.customer_id.anyOf[1] (Value): string. ID of the
     * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deferred_promotions (Optional): Array of {@link
     * DeferredPromotionPreviousAttributes} or null. Promotions accepted at subscription signup.
     * They attach when the subscription is provisioned and first discount its first charged cycle.
     * They do not discount this order and are separate from discounts and order totals. Always
     * present; empty when no promotions are deferred.
     * previous_attributes.deferred_promotions.anyOf[1] (Value): Array of {@link
     * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
     * attach when the subscription is provisioned and first discount its first charged cycle. They
     * do not discount this order and are separate from discounts and order totals. Always present;
     * empty when no promotions are deferred. previous_attributes.deferred_promotions.anyOf[1][]
     * (Value): {@link DeferredPromotionPreviousAttributes}.
     * previous_attributes.deferred_promotions.anyOf[2] (Value): null. previous_attributes.delivery
     * (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method, type and
     * recipient of governing_delivery_selection_id. The address remains in delivery_destination.
     * Omitted when no shipment or local-delivery selection governs the order.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * OrderDeliverySummaryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_destination (Optional): {@link
     * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
     * destination committed for this order. Payment freezes this value; fulfillment recipient
     * changes do not replace it. Omitted for a checkout session credential that doesn't act for
     * the customer the buyer verified. previous_attributes.delivery_destination.anyOf[1] (Value):
     * {@link OrderDeliveryDestinationPreviousAttributes}.
     * previous_attributes.delivery_destination.anyOf[2] (Value): null.
     * previous_attributes.discounts (Optional): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
     * each with its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1] (Value): Array of {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each with
     * its amount, status, and the line items and charges it covers.
     * previous_attributes.discounts.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderDiscountPreviousAttributes}. previous_attributes.discounts.anyOf[2]
     * (Value): null. previous_attributes.dispute_status (Optional): string or null. Aggregate
     * dispute state across the order's counted payment intents, excluding payment_returned. Always
     * returned to merchant credentials and omitted from buyer reads. Open states take precedence
     * in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
     * other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed;
     * none when no disputes count. List individual cases with GET
     * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
     * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
     * "needs_response", "under_review", "won", "lost", "prevented", "other".
     * previous_attributes.dispute_status.anyOf[1] (Value): string. Aggregate dispute state across
     * the order's counted payment intents, excluding payment_returned. Always returned to merchant
     * credentials and omitted from buyer reads. Open states take precedence in this order:
     * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise
     * the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no
     * disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
     * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
     * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won", "lost",
     * "prevented", "other". previous_attributes.dispute_status.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.fulfillment_status (Optional): string or null. Aggregate progress across
     * the order's fulfillment quantities. Units refunded before handoff are no longer required.
     * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
     * "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[1] (Value): string.
     * Aggregate progress across the order's fulfillment quantities. Units refunded before handoff
     * are no longer required. Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled",
     * "canceled", "not_applicable", "closed". previous_attributes.fulfillment_status.anyOf[2]
     * (Value): null. previous_attributes.fulfillments (Optional): Array of {@link
     * FulfillmentPreviousAttributes} or null. Fulfillments created for the order, each covering a
     * set of its line items. previous_attributes.fulfillments.anyOf[1] (Value): Array of {@link
     * FulfillmentPreviousAttributes}. Fulfillments created for the order, each covering a set of
     * its line items. previous_attributes.fulfillments.anyOf[1][] (Value): {@link
     * FulfillmentPreviousAttributes}. previous_attributes.fulfillments.anyOf[2] (Value): null.
     * previous_attributes.gift_card_estimate (Optional): {@link
     * OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how the order balance
     * splits between gift cards and the payment processor.
     * previous_attributes.gift_card_estimate.anyOf[1] (Value): {@link
     * OrderGiftCardEstimatePreviousAttributes}. previous_attributes.gift_card_estimate.anyOf[2]
     * (Value): null. previous_attributes.gift_card_settlements (Optional): Array of {@link
     * OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1] (Value): Array of
     * {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
     * order's payments. previous_attributes.gift_card_settlements.anyOf[1][] (Value): {@link
     * OrderGiftCardSettlementPreviousAttributes}.
     * previous_attributes.gift_card_settlements.anyOf[2] (Value): null.
     * previous_attributes.gift_card_tender_enabled (Optional): boolean or null. Whether gift cards
     * can pay for this order now. Gift cards pay only USD orders that still accept changes, are
     * not subscription purchases, and whose merchant has at least one gift card that is not closed
     * in this environment. Gift cards cannot fund gift card purchases; this is false when those
     * purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent
     * but open card still counts. previous_attributes.gift_card_tender_enabled.anyOf[1] (Value):
     * boolean. Whether gift cards can pay for this order now. Gift cards pay only USD orders that
     * still accept changes, are not subscription purchases, and whose merchant has at least one
     * gift card that is not closed in this environment. Gift cards cannot fund gift card
     * purchases; this is false when those purchases leave no amount eligible for gift card tender.
     * Recomputed on each read; a spent but open card still counts.
     * previous_attributes.gift_card_tender_enabled.anyOf[2] (Value): null.
     * previous_attributes.gift_cards (Optional): Array of {@link
     * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1] (Value): Array
     * of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order,
     * with each card's available balance. previous_attributes.gift_cards.anyOf[1][] (Value):
     * {@link OrderGiftCardSelectionPreviousAttributes}. previous_attributes.gift_cards.anyOf[2]
     * (Value): null. previous_attributes.governing_delivery_selection_id (Optional): string or
     * null. ID of the delivery selection that governs this order, including pickup choices without
     * a delivery destination: the checkout's provisional selection before payment, and the
     * selection a payment committed after. Read it with GET
     * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order.
     * While set, change the destination through the delivery selection.
     * previous_attributes.governing_delivery_selection_id.anyOf[1] (Value): string. ID of the
     * delivery selection that governs this order, including pickup choices without a delivery
     * destination: the checkout's provisional selection before payment, and the selection a
     * payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}.
     * Null when no selection governs the order. While set, change the destination through the
     * delivery selection. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     * previous_attributes.governing_delivery_selection_id.anyOf[2] (Value): null.
     * previous_attributes.handover (Optional): Alternative shapes (see declared variants) or null.
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1] (Value): Alternative shapes (see declared variants).
     * How the buyer receives goods at a location in place of a delivery selection. Payment records
     * a completed carry-out or creates an open pickup. Absent without a handover.
     * previous_attributes.handover.anyOf[1].anyOf[1] (Value): {@link
     * OrderHandoverPreviousAttributes}. previous_attributes.handover.anyOf[1].anyOf[2] (Value):
     * object. previous_attributes.handover.anyOf[1].anyOf[2].location_id (Optional): string or
     * null. Active location with a complete address where the buyer receives the goods. Inventory
     * and automatic tax use this location.
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
     * location with a complete address where the buyer receives the goods. Inventory and automatic
     * tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     * previous_attributes.handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null.
     * previous_attributes.handover.anyOf[2] (Value): null.
     * previous_attributes.has_unshipped_quantity (Optional): boolean or null. Whether any quantity
     * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
     * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local
     * delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or
     * on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
     * fulfillments, and completed fulfillments count as handed over. Failed and no-show
     * fulfillments count only through quantity they release. This field is computed at read time
     * and is independent of payment status. previous_attributes.has_unshipped_quantity.anyOf[1]
     * (Value): boolean. Whether any quantity is still waiting for handoff. True when
     * fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned
     * quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled,
     * in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries
     * still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
     * handed over. Failed and no-show fulfillments count only through quantity they release. This
     * field is computed at read time and is independent of payment status.
     * previous_attributes.has_unshipped_quantity.anyOf[2] (Value): null.
     * previous_attributes.internal_note (Optional): string or null. A note for your team. Buyer
     * reads leave it out. previous_attributes.internal_note.anyOf[1] (Value): string. A note for
     * your team. Buyer reads leave it out. previous_attributes.internal_note.anyOf[2] (Value):
     * null. previous_attributes.inventory_exception_reason (Optional): string or null. Why
     * inventory could not be committed after payment. The cause remains after resolution. Omitted
     * when no reason was recorded. Unrecognized reasons are returned as other; new values may be
     * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
     * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[1] (Value): string. Why inventory could
     * not be committed after payment. The cause remains after resolution. Omitted when no reason
     * was recorded. Unrecognized reasons are returned as other; new values may be added. Value
     * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
     * "auto_refund_failed", "policy_resolution_failed", "other".
     * previous_attributes.inventory_exception_reason.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_resolution_message (Optional): string or null. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[1] (Value): string. The
     * merchant note supplied when resolving the inventory exception. It is not shown to the buyer.
     * previous_attributes.inventory_exception_resolution_message.anyOf[2] (Value): null.
     * previous_attributes.inventory_exception_status (Optional): string or null. Whether an
     * inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[1] (Value): string. Whether
     * an inventory problem after payment needs attention. Value enum: "paid_inventory_failed",
     * "resolved". previous_attributes.inventory_exception_status.anyOf[2] (Value): null.
     * previous_attributes.inventory_reservation_id (Optional): string or null. The reservation
     * holding stock for this order, when one exists.
     * previous_attributes.inventory_reservation_id.anyOf[1] (Value): string. The reservation
     * holding stock for this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * previous_attributes.inventory_reservation_id.anyOf[2] (Value): null.
     * previous_attributes.inventory_routing_source (Optional): {@link
     * InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked demand is
     * routed. Required before an order containing tracked variants can hold stock.
     * previous_attributes.inventory_routing_source.anyOf[1] (Value): {@link
     * InventoryRoutingSourcePreviousAttributes}.
     * previous_attributes.inventory_routing_source.anyOf[2] (Value): null.
     * previous_attributes.invoice_id (Optional): string or null. The invoice associated with this
     * order. Null when the order has no linked invoice. A replacement invoice updates this ID.
     * Voiding an invoice preserves the link except when a subscription renewal resumes payment on
     * its order after stock becomes available. previous_attributes.invoice_id.anyOf[1] (Value):
     * string. The invoice associated with this order. Null when the order has no linked invoice. A
     * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
     * subscription renewal resumes payment on its order after stock becomes available. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". previous_attributes.invoice_id.anyOf[2] (Value): null.
     * previous_attributes.is_on_payment_terms (Optional): boolean or null. Whether the order is on
     * payment terms: its invoice is issued, has a balance, and was due after the day it was
     * issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so
     * it changes without advancing the order's `version`. `false` for an order with no invoice, a
     * draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or
     * written off. previous_attributes.is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
     * order is on payment terms: its invoice is issued, has a balance, and was due after the day
     * it was issued. Fulfillment does not wait for payment while this is true. It follows the
     * invoice, so it changes without advancing the order's `version`. `false` for an order with no
     * invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
     * credited or written off. previous_attributes.is_on_payment_terms.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes} or null. Items the order sells, each with
     * its pricing, tax, and fulfillment quantities. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order
     * sells, each with its pricing, tax, and fulfillment quantities.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * WebhookSnapshotOrderLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. ID of the
     * merchant this resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.order_id (Optional): string or null. Unique identifier for this order,
     * prefixed `ord_`. previous_attributes.order_id.anyOf[1] (Value): string. Unique identifier
     * for this order, prefixed `ord_`. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.order_number
     * (Optional): string or null. Human-readable order number for receipts and merchant reference.
     * previous_attributes.order_number.anyOf[1] (Value): string. Human-readable order number for
     * receipts and merchant reference. previous_attributes.order_number.anyOf[2] (Value): null.
     * previous_attributes.origin (Optional): string or null. How the order was created. invoice
     * means a Quick Pay invoice created the order; attaching an invoice to an existing order
     * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout",
     * "api", "subscription", "invoice". previous_attributes.origin.anyOf[1] (Value): string. How
     * the order was created. invoice means a Quick Pay invoice created the order; attaching an
     * invoice to an existing order preserves its origin. Value enum: "virtual_terminal",
     * "payment_link", "shop", "checkout", "api", "subscription", "invoice".
     * previous_attributes.origin.anyOf[2] (Value): null. previous_attributes.paid_at (Optional):
     * string or null. When the current paid state began, including a final capture that releases
     * the remaining balance. A reversal that reopens the order clears this timestamp. `null` when
     * `payment_status` isn't `paid`, including an order whose balance was written off without
     * being paid. previous_attributes.paid_at.anyOf[1] (Value): string. When the current paid
     * state began, including a final capture that releases the remaining balance. A reversal that
     * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
     * including an order whose balance was written off without being paid. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.paid_at.anyOf[2] (Value): null.
     * previous_attributes.payment_intent_ids (Optional): Array of string or null. IDs of the
     * payment intents created to collect this order.
     * previous_attributes.payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment
     * intents created to collect this order. previous_attributes.payment_intent_ids.anyOf[1][]
     * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     * previous_attributes.payment_intent_ids.anyOf[2] (Value): null.
     * previous_attributes.payment_intents (Optional): Array of {@link
     * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
     * `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1] (Value):
     * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included
     * when `expand` names `payment_intents`. previous_attributes.payment_intents.anyOf[1][]
     * (Value): {@link ExpandedPaymentIntentSummaryPreviousAttributes}.
     * previous_attributes.payment_intents.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. Payment link that created
     * this order or started the subscription it renews. Absent for other orders. Filter GET
     * /v1/orders by payment_link_id to list a link's orders.
     * previous_attributes.payment_link_id.anyOf[1] (Value): string. Payment link that created this
     * order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders
     * by payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * previous_attributes.payment_link_id.anyOf[2] (Value): null.
     * previous_attributes.payment_status (Optional): string or null. Collection progress.
     * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
     * invoice write-off also completes collection without receiving the written-off amount. Value
     * enum: "unpaid", "partially_paid", "paid". previous_attributes.payment_status.anyOf[1]
     * (Value): string. Collection progress. Reversing a recorded invoice payment can move this
     * back to unpaid or partially_paid. An invoice write-off also completes collection without
     * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
     * previous_attributes.payment_status.anyOf[2] (Value): null.
     * previous_attributes.pending_order_edit_id (Optional): string or null. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials.
     * previous_attributes.pending_order_edit_id.anyOf[1] (Value): string. The order edit waiting
     * for its balance payment. While it is set, the units that edit removes can't join a
     * fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer
     * credentials. Always present with merchant credentials. Example:
     * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". previous_attributes.pending_order_edit_id.anyOf[2]
     * (Value): null. previous_attributes.placed_on_account_at (Optional): string or null. When the
     * buyer placed this order on account at checkout. Null when it was not placed on account.
     * previous_attributes.placed_on_account_at.anyOf[1] (Value): string. When the buyer placed
     * this order on account at checkout. Null when it was not placed on account. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.placed_on_account_at.anyOf[2] (Value): null.
     * previous_attributes.prepayment_order_id (Optional): string or null. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order.
     * previous_attributes.prepayment_order_id.anyOf[1] (Value): string. Order that paid for this
     * prepaid delivery. Null when this is not a prepaid delivery order. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.prepayment_order_id.anyOf[2] (Value):
     * null. previous_attributes.pricing_amounts (Optional): {@link
     * PricingAmountsPreviousAttributes} or null. The order's money totals: subtotal, discounts,
     * charges, tax, requested tip, and total. previous_attributes.pricing_amounts.anyOf[1]
     * (Value): {@link PricingAmountsPreviousAttributes}.
     * previous_attributes.pricing_amounts.anyOf[2] (Value): null. previous_attributes.refund_ids
     * (Optional): Array of string or null. IDs of the refunds that name this order. This includes
     * refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`),
     * which never count toward `refund_status` or the order's refunded amounts.
     * previous_attributes.refund_ids.anyOf[1] (Value): Array of string. IDs of the refunds that
     * name this order. This includes refunds Flint makes to return a payment it couldn't accept
     * (`reason` `payment_returned`), which never count toward `refund_status` or the order's
     * refunded amounts. previous_attributes.refund_ids.anyOf[1][] (Value): string. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". previous_attributes.refund_ids.anyOf[2] (Value): null.
     * previous_attributes.refund_status (Optional): string or null. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[1] (Value): string. Refund progress for collected
     * money. Refunds with `reason` `payment_returned` return money the order never received and
     * don't count. Value enum: "none", "partially_refunded", "refunded".
     * previous_attributes.refund_status.anyOf[2] (Value): null.
     * previous_attributes.return_credit_settlements (Optional): Array of {@link
     * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
     * items the buyer returned, such as an exchange's replacement order. Included in
     * settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1]
     * (Value): Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
     * this order from items the buyer returned, such as an exchange's replacement order. Included
     * in settlement_amounts.paid_money. previous_attributes.return_credit_settlements.anyOf[1][]
     * (Value): {@link OrderReturnCreditSettlementPreviousAttributes}.
     * previous_attributes.return_credit_settlements.anyOf[2] (Value): null.
     * previous_attributes.return_resolution_id (Optional): string or null. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. previous_attributes.return_resolution_id.anyOf[1] (Value): string. ID of the return
     * resolution that created this order as a replacement. Omitted for orders a return did not
     * create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     * previous_attributes.return_resolution_id.anyOf[2] (Value): null.
     * previous_attributes.settlement_amounts (Optional): {@link
     * OrderSettlementAmountsPreviousAttributes} or null. How much of the order has been paid,
     * refunded, credited, written off, and settled as tips, and what is still outstanding.
     * previous_attributes.settlement_amounts.anyOf[1] (Value): {@link
     * OrderSettlementAmountsPreviousAttributes}. previous_attributes.settlement_amounts.anyOf[2]
     * (Value): null. previous_attributes.shop_id (Optional): string or null. ID of the shop that
     * started checkout. previous_attributes.shop_id.anyOf[1] (Value): string. ID of the shop that
     * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     * previous_attributes.shop_id.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Whether the order still accepts changes and new payments. An order closed as
     * paid reopens if reversing a recorded invoice payment leaves an outstanding order balance.
     * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed
     * order. Value enum: "open", "closed". previous_attributes.status.anyOf[1] (Value): string.
     * Whether the order still accepts changes and new payments. An order closed as paid reopens if
     * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
     * fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Value
     * enum: "open", "closed". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.subscription (Optional): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes} or null. Subscription summary included when
     * `expand` names `subscription`; `null` when expanded and this order does not bill a
     * subscription. Present only when `expand` includes `subscription`; `null` when expanded and
     * there is no related subscription. previous_attributes.subscription.anyOf[1] (Value): {@link
     * ExpandedSubscriptionSummaryPreviousAttributes}. previous_attributes.subscription.anyOf[2]
     * (Value): null. previous_attributes.subscription_cycle (Optional): integer or null. Charged
     * subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped
     * renewals do not advance the cycle. previous_attributes.subscription_cycle.anyOf[1] (Value):
     * integer. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
     * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
     * previous_attributes.subscription_cycle.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_changed_at (Optional): string or null. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it.
     * previous_attributes.subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
     * subscriber changed delivery after this paid renewal was prepared. The order keeps its
     * committed destination until you correct it or refund and replace it. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     * previous_attributes.subscription_delivery_changed_at.anyOf[2] (Value): null.
     * previous_attributes.subscription_delivery_number (Optional): integer or null. Position of
     * this delivery among the deliveries one charge paid for, starting at 2. Null when this is not
     * a prepaid delivery order. previous_attributes.subscription_delivery_number.anyOf[1] (Value):
     * integer. Position of this delivery among the deliveries one charge paid for, starting at 2.
     * Null when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
     * previous_attributes.subscription_delivery_number.anyOf[2] (Value): null.
     * previous_attributes.subscription_id (Optional): string or null. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_id.anyOf[1] (Value): string. ID of the subscription this
     * order bills. Absent on an order that isn't from a subscription. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM". previous_attributes.subscription_id.anyOf[2] (Value):
     * null. previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Plan summary included when
     * `expand` names `subscription_plan`; `null` when expanded and this order does not bill a
     * subscription plan. Present only when `expand` includes `subscription_plan`; `null` when
     * expanded and there is no related subscription plan.
     * previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. ID of the subscription
     * plan this order bills. Absent on an order that isn't from a subscription. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV". previous_attributes.subscription_plan_id.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure
     * is allowed, and pay while open without an active attempt and with an outstanding balance or
     * payment-method setup available. Always present with merchant credentials. [] enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts now, independent of permissions.
     * Includes close when closure is allowed, and pay while open without an active attempt and
     * with an outstanding balance or payment-method setup available. Always present with merchant
     * credentials. [] enum: "close", "pay", "resolve_inventory_exception".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "close",
     * "pay", "resolve_inventory_exception". previous_attributes.supported_actions.anyOf[2]
     * (Value): null. previous_attributes.tax (Optional): {@link OrderTaxPreviousAttributes} or
     * null. The order's tax state: whether tax is enabled, its status, location, exemption, and
     * per-jurisdiction rows. previous_attributes.tax.anyOf[1] (Value): {@link
     * OrderTaxPreviousAttributes}. previous_attributes.tax.anyOf[2] (Value): null.
     * previous_attributes.ticketed_event (Optional): {@link TicketedEventPreviousAttributes} or
     * null. Event and tickets this order sold through an event payment link. Absent on other
     * orders. previous_attributes.ticketed_event.anyOf[1] (Value): {@link
     * TicketedEventPreviousAttributes}. previous_attributes.ticketed_event.anyOf[2] (Value): null.
     * previous_attributes.tips (Optional): Array of {@link TipPreviousAttributes} or null. Tips on
     * the order, each with its requested, settled, and refunded amounts. A tip cleared before
     * payment stays listed as canceled. previous_attributes.tips.anyOf[1] (Value): Array of {@link
     * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and refunded
     * amounts. A tip cleared before payment stays listed as canceled.
     * previous_attributes.tips.anyOf[1][] (Value): {@link TipPreviousAttributes}.
     * previous_attributes.tips.anyOf[2] (Value): null. previous_attributes.updated_at (Optional):
     * string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Order version for optimistic concurrency. Send this value as
     * the expected version when changing the order. Increases with every change to the order.
     * Ignore an order webhook snapshot whose version is lower than one you have already applied.
     * previous_attributes.version.anyOf[1] (Value): integer. Order version for optimistic
     * concurrency. Send this value as the expected version when changing the order. Increases with
     * every change to the order. Ignore an order webhook snapshot whose version is lower than one
     * you have already applied. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`,
         * `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`,
         * `loyalty`.
         */
        "object": WebhookOrder;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. active_payment_review_id (Optional): string or
         * null. The earliest open or resolving payment review on this order's counted payments.
         * `null` when no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. active_payment_review_id.anyOf[1] (Value): string. The
         * earliest open or resolving payment review on this order's counted payments. `null` when
         * no review is open or resolving. List reviews with GET
         * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present
         * with merchant credentials. Example: "rev_01KEZF7C00BVBQ00XDFNKB1EF6".
         * active_payment_review_id.anyOf[2] (Value): null. authorization_amounts (Optional):
         * {@link OrderAuthorizationAmountsPreviousAttributes} or null. The amounts authorized and
         * still capturable on the order's payments. authorization_amounts.anyOf[1] (Value): {@link
         * OrderAuthorizationAmountsPreviousAttributes}. authorization_amounts.anyOf[2] (Value):
         * null. available_store_credit (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Spendable cards linked to the
         * customer authorized to use store credit in this checkout. Available with the headless
         * checkout token for a merchant-named customer or a credential issued by checkout email
         * confirmation. Omitted when no credit is available. available_store_credit.anyOf[1]
         * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Spendable cards
         * linked to the customer authorized to use store credit in this checkout. Available with
         * the headless checkout token for a merchant-named customer or a credential issued by
         * checkout email confirmation. Omitted when no credit is available.
         * available_store_credit.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. available_store_credit.anyOf[2] (Value):
         * null. buyer_contact (Optional): {@link CheckoutBuyerContactPreviousAttributes} or null.
         * Email and phone saved when payment started, from the pay request or checkout session.
         * After payment, Flint can fill an empty phone field on the linked customer and can also
         * fill an empty email field for checkout sessions. buyer_contact.anyOf[1] (Value): {@link
         * CheckoutBuyerContactPreviousAttributes}. buyer_contact.anyOf[2] (Value): null.
         * buyer_note (Optional): string or null. A note to the buyer. buyer_note.anyOf[1] (Value):
         * string. A note to the buyer. buyer_note.anyOf[2] (Value): null. charges (Optional):
         * Array of {@link OrderChargePreviousAttributes} or null. Charges added to the order, such
         * as delivery or service fees, each with its applied amount, tax, and refunded amount.
         * charges.anyOf[1] (Value): Array of {@link OrderChargePreviousAttributes}. Charges added
         * to the order, such as delivery or service fees, each with its applied amount, tax, and
         * refunded amount. charges.anyOf[1][] (Value): {@link OrderChargePreviousAttributes}.
         * charges.anyOf[2] (Value): null. checkout_billing_contact (Optional): {@link
         * CheckoutBillingContactPreviousAttributes} or null. Read the order after payment settles
         * for billing details supplied by its Checkout or embedded payment credential. Omitted for
         * buyer credentials and when no billing details were recorded.
         * checkout_billing_contact.anyOf[1] (Value): {@link
         * CheckoutBillingContactPreviousAttributes}. checkout_billing_contact.anyOf[2] (Value):
         * null. checkout_session_ids (Optional): Array of string or null. IDs of the checkout
         * sessions opened for this order. checkout_session_ids.anyOf[1] (Value): Array of string.
         * IDs of the checkout sessions opened for this order. checkout_session_ids.anyOf[1][]
         * (Value): string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". checkout_session_ids.anyOf[2]
         * (Value): null. client_reference (Optional): string or null. The reference the payment
         * link URL or resolve request carried, such as your user ID. `null` when none was sent or
         * checkout did not start from a payment link. Returned only to merchant credentials;
         * omitted for buyer credentials. Set by the buyer's browser, so treat it as a claim, not
         * proof of identity. Always present with merchant credentials. client_reference.anyOf[1]
         * (Value): string. The reference the payment link URL or resolve request carried, such as
         * your user ID. `null` when none was sent or checkout did not start from a payment link.
         * Returned only to merchant credentials; omitted for buyer credentials. Set by the buyer's
         * browser, so treat it as a claim, not proof of identity. Always present with merchant
         * credentials. minLength: 1. maxLength: 255. client_reference.anyOf[2] (Value): null.
         * closed_at (Optional): string or null. When the order last closed. Present exactly when
         * status is closed. closed_at.anyOf[1] (Value): string. When the order last closed.
         * Present exactly when status is closed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". closed_at.anyOf[2] (Value): null. closed_reason (Optional):
         * string or null. Why the order closed. Present exactly when status is closed. Flint
         * returns other for an unrecognized reason and may add new values. Value enum:
         * "invoice_voided", "paid", "closed_by_merchant", "checkout_expired", "written_off",
         * "superseded", "return_resolution_canceled", "other". closed_reason.anyOf[1] (Value):
         * string. Why the order closed. Present exactly when status is closed. Flint returns other
         * for an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
         * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
         * "return_resolution_canceled", "other". closed_reason.anyOf[2] (Value): null.
         * closed_reason_message (Optional): string or null. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[1] (Value): string. The caller note supplied when closing
         * the order. System closures leave it absent. It is not shown to the buyer.
         * closed_reason_message.anyOf[2] (Value): null. created_at (Optional): string or null.
         * RFC3339 timestamp. created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * custom_field_answers (Optional): Array of {@link CustomFieldAnswerPreviousAttributes} or
         * null. The buyer’s answers in question order. Flint records payment link answers when the
         * link is resolved and session-defined answers when payment starts. Each answer keeps the
         * field’s key, label, and type from that moment. Session-defined checkboxes appear even
         * when unchecked. Older payment link orders can instead have answers in metadata as
         * custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant
         * credentials; omitted for buyer credentials. Always present with merchant credentials.
         * custom_field_answers.anyOf[1] (Value): Array of {@link
         * CustomFieldAnswerPreviousAttributes}. The buyer’s answers in question order. Flint
         * records payment link answers when the link is resolved and session-defined answers when
         * payment starts. Each answer keeps the field’s key, label, and type from that moment.
         * Session-defined checkboxes appear even when unchecked. Older payment link orders can
         * instead have answers in metadata as custom_field_<key>. Deleting the customer removes
         * the answers. Returned only to merchant credentials; omitted for buyer credentials.
         * Always present with merchant credentials. maxItems: 20. custom_field_answers.anyOf[1][]
         * (Value): {@link CustomFieldAnswerPreviousAttributes}. custom_field_answers.anyOf[2]
         * (Value): null. customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or
         * null. Customer summary included when `expand` names `customer`; `null` when expanded and
         * no customer is linked. Present only when `expand` includes `customer`; `null` when
         * expanded and there is no related customer. customer.anyOf[1] (Value): {@link
         * ExpandedCustomerSummaryPreviousAttributes}. customer.anyOf[2] (Value): null. customer_id
         * (Optional): string or null. ID of the customer this order belongs to.
         * customer_id.anyOf[1] (Value): string. ID of the customer this order belongs to. Example:
         * "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2] (Value): null.
         * deferred_promotions (Optional): Array of {@link DeferredPromotionPreviousAttributes} or
         * null. Promotions accepted at subscription signup. They attach when the subscription is
         * provisioned and first discount its first charged cycle. They do not discount this order
         * and are separate from discounts and order totals. Always present; empty when no
         * promotions are deferred. deferred_promotions.anyOf[1] (Value): Array of {@link
         * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup. They
         * attach when the subscription is provisioned and first discount its first charged cycle.
         * They do not discount this order and are separate from discounts and order totals. Always
         * present; empty when no promotions are deferred. deferred_promotions.anyOf[1][] (Value):
         * {@link DeferredPromotionPreviousAttributes}. deferred_promotions.anyOf[2] (Value): null.
         * delivery (Optional): {@link OrderDeliverySummaryPreviousAttributes} or null. Method,
         * type and recipient of governing_delivery_selection_id. The address remains in
         * delivery_destination. Omitted when no shipment or local-delivery selection governs the
         * order. delivery.anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
         * delivery.anyOf[2] (Value): null. delivery_destination (Optional): {@link
         * OrderDeliveryDestinationPreviousAttributes} or null. The shipment or local-delivery
         * destination committed for this order. Payment freezes this value; fulfillment recipient
         * changes do not replace it. Omitted for a checkout session credential that doesn't act
         * for the customer the buyer verified. delivery_destination.anyOf[1] (Value): {@link
         * OrderDeliveryDestinationPreviousAttributes}. delivery_destination.anyOf[2] (Value):
         * null. discounts (Optional): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes} or null. Discounts applied to the order,
         * each with its amount, status, and the line items and charges it covers.
         * discounts.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order, each
         * with its amount, status, and the line items and charges it covers. discounts.anyOf[1][]
         * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. discounts.anyOf[2]
         * (Value): null. dispute_status (Optional): string or null. Aggregate dispute state across
         * the order's counted payment intents, excluding payment_returned. Always returned to
         * merchant credentials and omitted from buyer reads. Open states take precedence in this
         * order: needs_response, under_review, inquiry_needs_response, inquiry_under_review,
         * other. Otherwise the most severe closed state wins: lost, won, prevented,
         * inquiry_closed; none when no disputes count. List individual cases with GET
         * /v1/disputes?order_id={order_id}. Always present with merchant credentials. Value enum:
         * "none", "inquiry_needs_response", "inquiry_under_review", "inquiry_closed",
         * "needs_response", "under_review", "won", "lost", "prevented", "other".
         * dispute_status.anyOf[1] (Value): string. Aggregate dispute state across the order's
         * counted payment intents, excluding payment_returned. Always returned to merchant
         * credentials and omitted from buyer reads. Open states take precedence in this order:
         * needs_response, under_review, inquiry_needs_response, inquiry_under_review, other.
         * Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none
         * when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}.
         * Always present with merchant credentials. Value enum: "none", "inquiry_needs_response",
         * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
         * "lost", "prevented", "other". dispute_status.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null.
         * fulfillment_status (Optional): string or null. Aggregate progress across the order's
         * fulfillment quantities. Units refunded before handoff are no longer required. Value
         * enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled", "not_applicable",
         * "closed". fulfillment_status.anyOf[1] (Value): string. Aggregate progress across the
         * order's fulfillment quantities. Units refunded before handoff are no longer required.
         * Value enum: "not_fulfilled", "partially_fulfilled", "fulfilled", "canceled",
         * "not_applicable", "closed". fulfillment_status.anyOf[2] (Value): null. fulfillments
         * (Optional): Array of {@link FulfillmentPreviousAttributes} or null. Fulfillments created
         * for the order, each covering a set of its line items. fulfillments.anyOf[1] (Value):
         * Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for the order, each
         * covering a set of its line items. fulfillments.anyOf[1][] (Value): {@link
         * FulfillmentPreviousAttributes}. fulfillments.anyOf[2] (Value): null. gift_card_estimate
         * (Optional): {@link OrderGiftCardEstimatePreviousAttributes} or null. An estimate of how
         * the order balance splits between gift cards and the payment processor.
         * gift_card_estimate.anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
         * gift_card_estimate.anyOf[2] (Value): null. gift_card_settlements (Optional): Array of
         * {@link OrderGiftCardSettlementPreviousAttributes} or null. The gift card redemptions
         * applied to the order's payments. gift_card_settlements.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions applied to the
         * order's payments. gift_card_settlements.anyOf[1][] (Value): {@link
         * OrderGiftCardSettlementPreviousAttributes}. gift_card_settlements.anyOf[2] (Value):
         * null. gift_card_tender_enabled (Optional): boolean or null. Whether gift cards can pay
         * for this order now. Gift cards pay only USD orders that still accept changes, are not
         * subscription purchases, and whose merchant has at least one gift card that is not closed
         * in this environment. Gift cards cannot fund gift card purchases; this is false when
         * those purchases leave no amount eligible for gift card tender. Recomputed on each read;
         * a spent but open card still counts. gift_card_tender_enabled.anyOf[1] (Value): boolean.
         * Whether gift cards can pay for this order now. Gift cards pay only USD orders that still
         * accept changes, are not subscription purchases, and whose merchant has at least one gift
         * card that is not closed in this environment. Gift cards cannot fund gift card purchases;
         * this is false when those purchases leave no amount eligible for gift card tender.
         * Recomputed on each read; a spent but open card still counts.
         * gift_card_tender_enabled.anyOf[2] (Value): null. gift_cards (Optional): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes} or null. Gift cards available to pay the
         * order, with each card's available balance. gift_cards.anyOf[1] (Value): Array of {@link
         * OrderGiftCardSelectionPreviousAttributes}. Gift cards available to pay the order, with
         * each card's available balance. gift_cards.anyOf[1][] (Value): {@link
         * OrderGiftCardSelectionPreviousAttributes}. gift_cards.anyOf[2] (Value): null.
         * governing_delivery_selection_id (Optional): string or null. ID of the delivery selection
         * that governs this order, including pickup choices without a delivery destination: the
         * checkout's provisional selection before payment, and the selection a payment committed
         * after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no
         * selection governs the order. While set, change the destination through the delivery
         * selection. governing_delivery_selection_id.anyOf[1] (Value): string. ID of the delivery
         * selection that governs this order, including pickup choices without a delivery
         * destination: the checkout's provisional selection before payment, and the selection a
         * payment committed after. Read it with GET
         * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
         * order. While set, change the destination through the delivery selection. Example:
         * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". governing_delivery_selection_id.anyOf[2] (Value):
         * null. handover (Optional): Alternative shapes (see declared variants) or null. How the
         * buyer receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer
         * receives goods at a location in place of a delivery selection. Payment records a
         * completed carry-out or creates an open pickup. Absent without a handover.
         * handover.anyOf[1].anyOf[1] (Value): {@link OrderHandoverPreviousAttributes}.
         * handover.anyOf[1].anyOf[2] (Value): object. handover.anyOf[1].anyOf[2].location_id
         * (Optional): string or null. Active location with a complete address where the buyer
         * receives the goods. Inventory and automatic tax use this location.
         * handover.anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active location with a
         * complete address where the buyer receives the goods. Inventory and automatic tax use
         * this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
         * handover.anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. handover.anyOf[2]
         * (Value): null. has_unshipped_quantity (Optional): boolean or null. Whether any quantity
         * is still waiting for handoff. True when fulfillment_status is not_fulfilled or
         * partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or
         * local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed,
         * or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched
         * fulfillments, and completed fulfillments count as handed over. Failed and no-show
         * fulfillments count only through quantity they release. This field is computed at read
         * time and is independent of payment status. has_unshipped_quantity.anyOf[1] (Value):
         * boolean. Whether any quantity is still waiting for handoff. True when fulfillment_status
         * is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
         * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
         * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count.
         * Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over.
         * Failed and no-show fulfillments count only through quantity they release. This field is
         * computed at read time and is independent of payment status.
         * has_unshipped_quantity.anyOf[2] (Value): null. internal_note (Optional): string or null.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[1] (Value): string.
         * A note for your team. Buyer reads leave it out. internal_note.anyOf[2] (Value): null.
         * inventory_exception_reason (Optional): string or null. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[1] (Value): string. Why inventory could not be
         * committed after payment. The cause remains after resolution. Omitted when no reason was
         * recorded. Unrecognized reasons are returned as other; new values may be added. Value
         * enum: "inventory_deduction_failed", "inventory_handoff_failed", "auto_refund_required",
         * "auto_refund_failed", "policy_resolution_failed", "other".
         * inventory_exception_reason.anyOf[2] (Value): null.
         * inventory_exception_resolution_message (Optional): string or null. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[1] (Value): string. The merchant note
         * supplied when resolving the inventory exception. It is not shown to the buyer.
         * inventory_exception_resolution_message.anyOf[2] (Value): null.
         * inventory_exception_status (Optional): string or null. Whether an inventory problem
         * after payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[1] (Value): string. Whether an inventory problem after
         * payment needs attention. Value enum: "paid_inventory_failed", "resolved".
         * inventory_exception_status.anyOf[2] (Value): null. inventory_reservation_id (Optional):
         * string or null. The reservation holding stock for this order, when one exists.
         * inventory_reservation_id.anyOf[1] (Value): string. The reservation holding stock for
         * this order, when one exists. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
         * inventory_reservation_id.anyOf[2] (Value): null. inventory_routing_source (Optional):
         * {@link InventoryRoutingSourcePreviousAttributes} or null. Where this order's tracked
         * demand is routed. Required before an order containing tracked variants can hold stock.
         * inventory_routing_source.anyOf[1] (Value): {@link
         * InventoryRoutingSourcePreviousAttributes}. inventory_routing_source.anyOf[2] (Value):
         * null. invoice_id (Optional): string or null. The invoice associated with this order.
         * Null when the order has no linked invoice. A replacement invoice updates this ID.
         * Voiding an invoice preserves the link except when a subscription renewal resumes payment
         * on its order after stock becomes available. invoice_id.anyOf[1] (Value): string. The
         * invoice associated with this order. Null when the order has no linked invoice. A
         * replacement invoice updates this ID. Voiding an invoice preserves the link except when a
         * subscription renewal resumes payment on its order after stock becomes available.
         * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null.
         * is_on_payment_terms (Optional): boolean or null. Whether the order is on payment terms:
         * its invoice is issued, has a balance, and was due after the day it was issued.
         * Fulfillment does not wait for payment while this is true. It follows the invoice, so it
         * changes without advancing the order's `version`. `false` for an order with no invoice, a
         * draft or voided invoice, an invoice due on receipt, and an invoice that is paid,
         * credited or written off. is_on_payment_terms.anyOf[1] (Value): boolean. Whether the
         * order is on payment terms: its invoice is issued, has a balance, and was due after the
         * day it was issued. Fulfillment does not wait for payment while this is true. It follows
         * the invoice, so it changes without advancing the order's `version`. `false` for an order
         * with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice
         * that is paid, credited or written off. is_on_payment_terms.anyOf[2] (Value): null.
         * line_items (Optional): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}
         * or null. Items the order sells, each with its pricing, tax, and fulfillment quantities.
         * line_items.anyOf[1] (Value): Array of {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. Items the order sells, each with its
         * pricing, tax, and fulfillment quantities. line_items.anyOf[1][] (Value): {@link
         * WebhookSnapshotOrderLineItemPreviousAttributes}. line_items.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. ID of the merchant this resource belongs to.
         * merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. order_id (Optional): string or null.
         * Unique identifier for this order, prefixed `ord_`. order_id.anyOf[1] (Value): string.
         * Unique identifier for this order, prefixed `ord_`. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". order_id.anyOf[2] (Value): null. order_number
         * (Optional): string or null. Human-readable order number for receipts and merchant
         * reference. order_number.anyOf[1] (Value): string. Human-readable order number for
         * receipts and merchant reference. order_number.anyOf[2] (Value): null. origin (Optional):
         * string or null. How the order was created. invoice means a Quick Pay invoice created the
         * order; attaching an invoice to an existing order preserves its origin. Value enum:
         * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
         * "invoice". origin.anyOf[1] (Value): string. How the order was created. invoice means a
         * Quick Pay invoice created the order; attaching an invoice to an existing order preserves
         * its origin. Value enum: "virtual_terminal", "payment_link", "shop", "checkout", "api",
         * "subscription", "invoice". origin.anyOf[2] (Value): null. paid_at (Optional): string or
         * null. When the current paid state began, including a final capture that releases the
         * remaining balance. A reversal that reopens the order clears this timestamp. `null` when
         * `payment_status` isn't `paid`, including an order whose balance was written off without
         * being paid. paid_at.anyOf[1] (Value): string. When the current paid state began,
         * including a final capture that releases the remaining balance. A reversal that reopens
         * the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an
         * order whose balance was written off without being paid. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". paid_at.anyOf[2] (Value): null. payment_intent_ids (Optional):
         * Array of string or null. IDs of the payment intents created to collect this order.
         * payment_intent_ids.anyOf[1] (Value): Array of string. IDs of the payment intents created
         * to collect this order. payment_intent_ids.anyOf[1][] (Value): string. Example:
         * "pi_01KEZF7C00G8H9D509YEV22P7R". payment_intent_ids.anyOf[2] (Value): null.
         * payment_intents (Optional): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes} or null. Payment intents included when
         * `expand` names `payment_intents`. payment_intents.anyOf[1] (Value): Array of {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents included when `expand`
         * names `payment_intents`. payment_intents.anyOf[1][] (Value): {@link
         * ExpandedPaymentIntentSummaryPreviousAttributes}. payment_intents.anyOf[2] (Value): null.
         * payment_link_id (Optional): string or null. Payment link that created this order or
         * started the subscription it renews. Absent for other orders. Filter GET /v1/orders by
         * payment_link_id to list a link's orders. payment_link_id.anyOf[1] (Value): string.
         * Payment link that created this order or started the subscription it renews. Absent for
         * other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_status
         * (Optional): string or null. Collection progress. Reversing a recorded invoice payment
         * can move this back to unpaid or partially_paid. An invoice write-off also completes
         * collection without receiving the written-off amount. Value enum: "unpaid",
         * "partially_paid", "paid". payment_status.anyOf[1] (Value): string. Collection progress.
         * Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An
         * invoice write-off also completes collection without receiving the written-off amount.
         * Value enum: "unpaid", "partially_paid", "paid". payment_status.anyOf[2] (Value): null.
         * pending_order_edit_id (Optional): string or null. The order edit waiting for its balance
         * payment. While it is set, the units that edit removes can't join a fulfillment and the
         * order refuses another edit. `null` when there is none. Omitted for buyer credentials.
         * Always present with merchant credentials. pending_order_edit_id.anyOf[1] (Value):
         * string. The order edit waiting for its balance payment. While it is set, the units that
         * edit removes can't join a fulfillment and the order refuses another edit. `null` when
         * there is none. Omitted for buyer credentials. Always present with merchant credentials.
         * Example: "oed_01KEZF7C00A6BQ4TBGWFDJ944A". pending_order_edit_id.anyOf[2] (Value): null.
         * placed_on_account_at (Optional): string or null. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account.
         * placed_on_account_at.anyOf[1] (Value): string. When the buyer placed this order on
         * account at checkout. Null when it was not placed on account. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". placed_on_account_at.anyOf[2] (Value): null. prepayment_order_id
         * (Optional): string or null. Order that paid for this prepaid delivery. Null when this is
         * not a prepaid delivery order. prepayment_order_id.anyOf[1] (Value): string. Order that
         * paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". prepayment_order_id.anyOf[2] (Value): null.
         * pricing_amounts (Optional): {@link PricingAmountsPreviousAttributes} or null. The
         * order's money totals: subtotal, discounts, charges, tax, requested tip, and total.
         * pricing_amounts.anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}.
         * pricing_amounts.anyOf[2] (Value): null. refund_ids (Optional): Array of string or null.
         * IDs of the refunds that name this order. This includes refunds Flint makes to return a
         * payment it couldn't accept (`reason` `payment_returned`), which never count toward
         * `refund_status` or the order's refunded amounts. refund_ids.anyOf[1] (Value): Array of
         * string. IDs of the refunds that name this order. This includes refunds Flint makes to
         * return a payment it couldn't accept (`reason` `payment_returned`), which never count
         * toward `refund_status` or the order's refunded amounts. refund_ids.anyOf[1][] (Value):
         * string. Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". refund_ids.anyOf[2] (Value): null.
         * refund_status (Optional): string or null. Refund progress for collected money. Refunds
         * with `reason` `payment_returned` return money the order never received and don't count.
         * Value enum: "none", "partially_refunded", "refunded". refund_status.anyOf[1] (Value):
         * string. Refund progress for collected money. Refunds with `reason` `payment_returned`
         * return money the order never received and don't count. Value enum: "none",
         * "partially_refunded", "refunded". refund_status.anyOf[2] (Value): null.
         * return_credit_settlements (Optional): Array of {@link
         * OrderReturnCreditSettlementPreviousAttributes} or null. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1] (Value): Array of
         * {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to this order from
         * items the buyer returned, such as an exchange's replacement order. Included in
         * settlement_amounts.paid_money. return_credit_settlements.anyOf[1][] (Value): {@link
         * OrderReturnCreditSettlementPreviousAttributes}. return_credit_settlements.anyOf[2]
         * (Value): null. return_resolution_id (Optional): string or null. ID of the return
         * resolution that created this order as a replacement. Omitted for orders a return did not
         * create. return_resolution_id.anyOf[1] (Value): string. ID of the return resolution that
         * created this order as a replacement. Omitted for orders a return did not create.
         * Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". return_resolution_id.anyOf[2] (Value):
         * null. settlement_amounts (Optional): {@link OrderSettlementAmountsPreviousAttributes} or
         * null. How much of the order has been paid, refunded, credited, written off, and settled
         * as tips, and what is still outstanding. settlement_amounts.anyOf[1] (Value): {@link
         * OrderSettlementAmountsPreviousAttributes}. settlement_amounts.anyOf[2] (Value): null.
         * shop_id (Optional): string or null. ID of the shop that started checkout.
         * shop_id.anyOf[1] (Value): string. ID of the shop that started checkout. Example:
         * "shop_01KEZF7C005VQBPV4FZHDZPAHE". shop_id.anyOf[2] (Value): null. status (Optional):
         * string or null. Whether the order still accepts changes and new payments. An order
         * closed as paid reopens if reversing a recorded invoice payment leaves an outstanding
         * order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits
         * continue on a closed order. Value enum: "open", "closed". status.anyOf[1] (Value):
         * string. Whether the order still accepts changes and new payments. An order closed as
         * paid reopens if reversing a recorded invoice payment leaves an outstanding order
         * balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on
         * a closed order. Value enum: "open", "closed". status.anyOf[2] (Value): null.
         * subscription (Optional): {@link ExpandedSubscriptionSummaryPreviousAttributes} or null.
         * Subscription summary included when `expand` names `subscription`; `null` when expanded
         * and this order does not bill a subscription. Present only when `expand` includes
         * `subscription`; `null` when expanded and there is no related subscription.
         * subscription.anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}.
         * subscription.anyOf[2] (Value): null. subscription_cycle (Optional): integer or null.
         * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries
         * and skipped renewals do not advance the cycle. subscription_cycle.anyOf[1] (Value):
         * integer. Charged subscription cycle associated with this order. Signup is cycle 1;
         * unpaid retries and skipped renewals do not advance the cycle. Format: uint64. minimum:
         * 0. subscription_cycle.anyOf[2] (Value): null. subscription_delivery_changed_at
         * (Optional): string or null. Time the subscriber changed delivery after this paid renewal
         * was prepared. The order keeps its committed destination until you correct it or refund
         * and replace it. subscription_delivery_changed_at.anyOf[1] (Value): string. Time the
         * subscriber changed delivery after this paid renewal was prepared. The order keeps its
         * committed destination until you correct it or refund and replace it. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". subscription_delivery_changed_at.anyOf[2] (Value):
         * null. subscription_delivery_number (Optional): integer or null. Position of this
         * delivery among the deliveries one charge paid for, starting at 2. Null when this is not
         * a prepaid delivery order. subscription_delivery_number.anyOf[1] (Value): integer.
         * Position of this delivery among the deliveries one charge paid for, starting at 2. Null
         * when this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
         * subscription_delivery_number.anyOf[2] (Value): null. subscription_id (Optional): string
         * or null. ID of the subscription this order bills. Absent on an order that isn't from a
         * subscription. subscription_id.anyOf[1] (Value): string. ID of the subscription this
         * order bills. Absent on an order that isn't from a subscription. Example:
         * "sub_01KEZF7C00BVRE8YDBXQB74BBM". subscription_id.anyOf[2] (Value): null.
         * subscription_plan (Optional): {@link ExpandedSubscriptionPlanSummaryPreviousAttributes}
         * or null. Plan summary included when `expand` names `subscription_plan`; `null` when
         * expanded and this order does not bill a subscription plan. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. ID of the subscription plan this
         * order bills. Absent on an order that isn't from a subscription.
         * subscription_plan_id.anyOf[1] (Value): string. ID of the subscription plan this order
         * bills. Absent on an order that isn't from a subscription. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * now, independent of permissions. Includes close when closure is allowed, and pay while
         * open without an active attempt and with an outstanding balance or payment-method setup
         * available. Always present with merchant credentials. [] enum: "close", "pay",
         * "resolve_inventory_exception". supported_actions.anyOf[1] (Value): Array of string.
         * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
         * closure is allowed, and pay while open without an active attempt and with an outstanding
         * balance or payment-method setup available. Always present with merchant credentials. []
         * enum: "close", "pay", "resolve_inventory_exception". supported_actions.anyOf[1][]
         * (Value): string. Value enum: "close", "pay", "resolve_inventory_exception".
         * supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * OrderTaxPreviousAttributes} or null. The order's tax state: whether tax is enabled, its
         * status, location, exemption, and per-jurisdiction rows. tax.anyOf[1] (Value): {@link
         * OrderTaxPreviousAttributes}. tax.anyOf[2] (Value): null. ticketed_event (Optional):
         * {@link TicketedEventPreviousAttributes} or null. Event and tickets this order sold
         * through an event payment link. Absent on other orders. ticketed_event.anyOf[1] (Value):
         * {@link TicketedEventPreviousAttributes}. ticketed_event.anyOf[2] (Value): null. tips
         * (Optional): Array of {@link TipPreviousAttributes} or null. Tips on the order, each with
         * its requested, settled, and refunded amounts. A tip cleared before payment stays listed
         * as canceled. tips.anyOf[1] (Value): Array of {@link TipPreviousAttributes}. Tips on the
         * order, each with its requested, settled, and refunded amounts. A tip cleared before
         * payment stays listed as canceled. tips.anyOf[1][] (Value): {@link
         * TipPreviousAttributes}. tips.anyOf[2] (Value): null. updated_at (Optional): string or
         * null. RFC3339 timestamp. updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version
         * (Optional): integer or null. Order version for optimistic concurrency. Send this value
         * as the expected version when changing the order. Increases with every change to the
         * order. Ignore an order webhook snapshot whose version is lower than one you have already
         * applied. version.anyOf[1] (Value): integer. Order version for optimistic concurrency.
         * Send this value as the expected version when changing the order. Increases with every
         * change to the order. Ignore an order webhook snapshot whose version is lower than one
         * you have already applied. Format: int64. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * The earliest open or resolving payment review on this order's counted payments.
             * `null` when no review is open or resolving. List reviews with GET
             * /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always
             * present with merchant credentials. anyOf[1] (Value): string. The earliest open or
             * resolving payment review on this order's counted payments. `null` when no review is
             * open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open.
             * Omitted for buyer credentials. Always present with merchant credentials. Example:
             * "rev_01KEZF7C00BVBQ00XDFNKB1EF6". anyOf[2] (Value): null.
             */
            "active_payment_review_id"?: ((string) | (null));
            /**
             * The amounts authorized and still capturable on the order's payments. anyOf[1]
             * (Value): {@link OrderAuthorizationAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "authorization_amounts"?: ((OrderAuthorizationAmountsPreviousAttributes) | (null));
            /**
             * Spendable cards linked to the customer authorized to use store credit in this
             * checkout. Available with the headless checkout token for a merchant-named customer
             * or a credential issued by checkout email confirmation. Omitted when no credit is
             * available. anyOf[1] (Value): Array of {@link
             * OrderGiftCardSelectionPreviousAttributes}. Spendable cards linked to the customer
             * authorized to use store credit in this checkout. Available with the headless
             * checkout token for a merchant-named customer or a credential issued by checkout
             * email confirmation. Omitted when no credit is available. anyOf[1][] (Value): {@link
             * OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_store_credit"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * Email and phone saved when payment started, from the pay request or checkout
             * session. After payment, Flint can fill an empty phone field on the linked customer
             * and can also fill an empty email field for checkout sessions. anyOf[1] (Value):
             * {@link CheckoutBuyerContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_contact"?: ((CheckoutBuyerContactPreviousAttributes) | (null));
            /**
             * A note to the buyer. anyOf[1] (Value): string. A note to the buyer. anyOf[2]
             * (Value): null.
             */
            "buyer_note"?: ((string) | (null));
            /**
             * Charges added to the order, such as delivery or service fees, each with its applied
             * amount, tax, and refunded amount. anyOf[1] (Value): Array of {@link
             * OrderChargePreviousAttributes}. Charges added to the order, such as delivery or
             * service fees, each with its applied amount, tax, and refunded amount. anyOf[1][]
             * (Value): {@link OrderChargePreviousAttributes}. anyOf[2] (Value): null.
             */
            "charges"?: ((Array<OrderChargePreviousAttributes>) | (null));
            /**
             * Read the order after payment settles for billing details supplied by its Checkout or
             * embedded payment credential. Omitted for buyer credentials and when no billing
             * details were recorded. anyOf[1] (Value): {@link
             * CheckoutBillingContactPreviousAttributes}. anyOf[2] (Value): null.
             */
            "checkout_billing_contact"?: ((CheckoutBillingContactPreviousAttributes) | (null));
            /**
             * IDs of the checkout sessions opened for this order. anyOf[1] (Value): Array of
             * string. IDs of the checkout sessions opened for this order. anyOf[1][] (Value):
             * string. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_ids"?: ((Array<string>) | (null));
            /**
             * The reference the payment link URL or resolve request carried, such as your user ID.
             * `null` when none was sent or checkout did not start from a payment link. Returned
             * only to merchant credentials; omitted for buyer credentials. Set by the buyer's
             * browser, so treat it as a claim, not proof of identity. Always present with merchant
             * credentials. anyOf[1] (Value): string. The reference the payment link URL or resolve
             * request carried, such as your user ID. `null` when none was sent or checkout did not
             * start from a payment link. Returned only to merchant credentials; omitted for buyer
             * credentials. Set by the buyer's browser, so treat it as a claim, not proof of
             * identity. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * When the order last closed. Present exactly when status is closed. anyOf[1] (Value):
             * string. When the order last closed. Present exactly when status is closed. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "closed_at"?: ((string) | (null));
            /**
             * Why the order closed. Present exactly when status is closed. Flint returns other for
             * an unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[1] (Value): string. Why the order
             * closed. Present exactly when status is closed. Flint returns other for an
             * unrecognized reason and may add new values. Value enum: "invoice_voided", "paid",
             * "closed_by_merchant", "checkout_expired", "written_off", "superseded",
             * "return_resolution_canceled", "other". anyOf[2] (Value): null.
             */
            "closed_reason"?: (("invoice_voided"
                | "paid"
                | "closed_by_merchant"
                | "checkout_expired"
                | "written_off"
                | "superseded"
                | "return_resolution_canceled"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The caller note supplied when closing the order. System closures leave it absent. It
             * is not shown to the buyer. anyOf[1] (Value): string. The caller note supplied when
             * closing the order. System closures leave it absent. It is not shown to the buyer.
             * anyOf[2] (Value): null.
             */
            "closed_reason_message"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): Array of {@link CustomFieldAnswerPreviousAttributes}.
             * The buyer’s answers in question order. Flint records payment link answers when the
             * link is resolved and session-defined answers when payment starts. Each answer keeps
             * the field’s key, label, and type from that moment. Session-defined checkboxes appear
             * even when unchecked. Older payment link orders can instead have answers in metadata
             * as custom_field_<key>. Deleting the customer removes the answers. Returned only to
             * merchant credentials; omitted for buyer credentials. Always present with merchant
             * credentials. maxItems: 20. anyOf[1][] (Value): {@link
             * CustomFieldAnswerPreviousAttributes}. anyOf[2] (Value): null.
             */
            "custom_field_answers"?: ((Array<CustomFieldAnswerPreviousAttributes>) | (null));
            /**
             * Customer summary included when `expand` names `customer`; `null` when expanded and
             * no customer is linked. Present only when `expand` includes `customer`; `null` when
             * expanded and there is no related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * ID of the customer this order belongs to. anyOf[1] (Value): string. ID of the
             * customer this order belongs to. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2]
             * (Value): null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Promotions accepted at subscription signup. They attach when the subscription is
             * provisioned and first discount its first charged cycle. They do not discount this
             * order and are separate from discounts and order totals. Always present; empty when
             * no promotions are deferred. anyOf[1] (Value): Array of {@link
             * DeferredPromotionPreviousAttributes}. Promotions accepted at subscription signup.
             * They attach when the subscription is provisioned and first discount its first
             * charged cycle. They do not discount this order and are separate from discounts and
             * order totals. Always present; empty when no promotions are deferred. anyOf[1][]
             * (Value): {@link DeferredPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "deferred_promotions"?: ((Array<DeferredPromotionPreviousAttributes>) | (null));
            /**
             * Method, type and recipient of governing_delivery_selection_id. The address remains
             * in delivery_destination. Omitted when no shipment or local-delivery selection
             * governs the order. anyOf[1] (Value): {@link OrderDeliverySummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((OrderDeliverySummaryPreviousAttributes) | (null));
            /**
             * The shipment or local-delivery destination committed for this order. Payment freezes
             * this value; fulfillment recipient changes do not replace it. Omitted for a checkout
             * session credential that doesn't act for the customer the buyer verified. anyOf[1]
             * (Value): {@link OrderDeliveryDestinationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_destination"?: ((OrderDeliveryDestinationPreviousAttributes) | (null));
            /**
             * Discounts applied to the order, each with its amount, status, and the line items and
             * charges it covers. anyOf[1] (Value): Array of {@link
             * WebhookSnapshotOrderDiscountPreviousAttributes}. Discounts applied to the order,
             * each with its amount, status, and the line items and charges it covers. anyOf[1][]
             * (Value): {@link WebhookSnapshotOrderDiscountPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "discounts"?: ((Array<WebhookSnapshotOrderDiscountPreviousAttributes>) | (null));
            /**
             * Aggregate dispute state across the order's counted payment intents, excluding
             * payment_returned. Always returned to merchant credentials and omitted from buyer
             * reads. Open states take precedence in this order: needs_response, under_review,
             * inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe
             * closed state wins: lost, won, prevented, inquiry_closed; none when no disputes
             * count. List individual cases with GET /v1/disputes?order_id={order_id}. Always
             * present with merchant credentials. Value enum: "none", "inquiry_needs_response",
             * "inquiry_under_review", "inquiry_closed", "needs_response", "under_review", "won",
             * "lost", "prevented", "other". anyOf[1] (Value): string. Aggregate dispute state
             * across the order's counted payment intents, excluding payment_returned. Always
             * returned to merchant credentials and omitted from buyer reads. Open states take
             * precedence in this order: needs_response, under_review, inquiry_needs_response,
             * inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won,
             * prevented, inquiry_closed; none when no disputes count. List individual cases with
             * GET /v1/disputes?order_id={order_id}. Always present with merchant credentials.
             * Value enum: "none", "inquiry_needs_response", "inquiry_under_review",
             * "inquiry_closed", "needs_response", "under_review", "won", "lost", "prevented",
             * "other". anyOf[2] (Value): null.
             */
            "dispute_status"?: (("none"
                | "inquiry_needs_response"
                | "inquiry_under_review"
                | "inquiry_closed"
                | "needs_response"
                | "under_review"
                | "won"
                | "lost"
                | "prevented"
                | "other"
                | (string & {}))
                | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[1] (Value): string.
             * Aggregate progress across the order's fulfillment quantities. Units refunded before
             * handoff are no longer required. Value enum: "not_fulfilled", "partially_fulfilled",
             * "fulfilled", "canceled", "not_applicable", "closed". anyOf[2] (Value): null.
             */
            "fulfillment_status"?: (("not_fulfilled"
                | "partially_fulfilled"
                | "fulfilled"
                | "canceled"
                | "not_applicable"
                | "closed"
                | (string & {}))
                | (null));
            /**
             * Fulfillments created for the order, each covering a set of its line items. anyOf[1]
             * (Value): Array of {@link FulfillmentPreviousAttributes}. Fulfillments created for
             * the order, each covering a set of its line items. anyOf[1][] (Value): {@link
             * FulfillmentPreviousAttributes}. anyOf[2] (Value): null.
             */
            "fulfillments"?: ((Array<FulfillmentPreviousAttributes>) | (null));
            /**
             * An estimate of how the order balance splits between gift cards and the payment
             * processor. anyOf[1] (Value): {@link OrderGiftCardEstimatePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "gift_card_estimate"?: ((OrderGiftCardEstimatePreviousAttributes) | (null));
            /**
             * The gift card redemptions applied to the order's payments. anyOf[1] (Value): Array
             * of {@link OrderGiftCardSettlementPreviousAttributes}. The gift card redemptions
             * applied to the order's payments. anyOf[1][] (Value): {@link
             * OrderGiftCardSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_card_settlements"?: ((Array<OrderGiftCardSettlementPreviousAttributes>) | (null));
            /**
             * Whether gift cards can pay for this order now. Gift cards pay only USD orders that
             * still accept changes, are not subscription purchases, and whose merchant has at
             * least one gift card that is not closed in this environment. Gift cards cannot fund
             * gift card purchases; this is false when those purchases leave no amount eligible for
             * gift card tender. Recomputed on each read; a spent but open card still counts.
             * anyOf[1] (Value): boolean. Whether gift cards can pay for this order now. Gift cards
             * pay only USD orders that still accept changes, are not subscription purchases, and
             * whose merchant has at least one gift card that is not closed in this environment.
             * Gift cards cannot fund gift card purchases; this is false when those purchases leave
             * no amount eligible for gift card tender. Recomputed on each read; a spent but open
             * card still counts. anyOf[2] (Value): null.
             */
            "gift_card_tender_enabled"?: ((boolean) | (null));
            /**
             * Gift cards available to pay the order, with each card's available balance. anyOf[1]
             * (Value): Array of {@link OrderGiftCardSelectionPreviousAttributes}. Gift cards
             * available to pay the order, with each card's available balance. anyOf[1][] (Value):
             * {@link OrderGiftCardSelectionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_cards"?: ((Array<OrderGiftCardSelectionPreviousAttributes>) | (null));
            /**
             * ID of the delivery selection that governs this order, including pickup choices
             * without a delivery destination: the checkout's provisional selection before payment,
             * and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. anyOf[1]
             * (Value): string. ID of the delivery selection that governs this order, including
             * pickup choices without a delivery destination: the checkout's provisional selection
             * before payment, and the selection a payment committed after. Read it with GET
             * /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the
             * order. While set, change the destination through the delivery selection. Example:
             * "dsel_01KEZF7C00QC35XBXVXQSCEB2D". anyOf[2] (Value): null.
             */
            "governing_delivery_selection_id"?: ((string) | (null));
            /**
             * How the buyer receives goods at a location in place of a delivery selection. Payment
             * records a completed carry-out or creates an open pickup. Absent without a handover.
             * anyOf[1] (Value): Alternative shapes (see declared variants). How the buyer receives
             * goods at a location in place of a delivery selection. Payment records a completed
             * carry-out or creates an open pickup. Absent without a handover. anyOf[1].anyOf[1]
             * (Value): {@link OrderHandoverPreviousAttributes}. anyOf[1].anyOf[2] (Value): object.
             * anyOf[1].anyOf[2].location_id (Optional): string or null. Active location with a
             * complete address where the buyer receives the goods. Inventory and automatic tax use
             * this location. anyOf[1].anyOf[2].location_id.anyOf[1] (Value): string. Active
             * location with a complete address where the buyer receives the goods. Inventory and
             * automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
             * anyOf[1].anyOf[2].location_id.anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "handover"?: (((((OrderHandoverPreviousAttributes)
                | ({
                /**
                 * Active location with a complete address where the buyer receives the goods.
                 * Inventory and automatic tax use this location. anyOf[1] (Value): string. Active
                 * location with a complete address where the buyer receives the goods. Inventory
                 * and automatic tax use this location. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
                 * anyOf[2] (Value): null.
                 */
                "location_id"?: ((string) | (null));
            })
                | (unknown))))
                | (null)
                | (unknown));
            /**
             * Whether any quantity is still waiting for handoff. True when fulfillment_status is
             * not_fulfilled or partially_fulfilled and the order has unassigned quantity or a
             * shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress,
             * preparing, picked, packed, or on_hold. Ready shipments and local deliveries still
             * count. Ready pickups, dispatched fulfillments, and completed fulfillments count as
             * handed over. Failed and no-show fulfillments count only through quantity they
             * release. This field is computed at read time and is independent of payment status.
             * anyOf[1] (Value): boolean. Whether any quantity is still waiting for handoff. True
             * when fulfillment_status is not_fulfilled or partially_fulfilled and the order has
             * unassigned quantity or a shipment, pickup, or local delivery in pending, accepted,
             * scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and
             * local deliveries still count. Ready pickups, dispatched fulfillments, and completed
             * fulfillments count as handed over. Failed and no-show fulfillments count only
             * through quantity they release. This field is computed at read time and is
             * independent of payment status. anyOf[2] (Value): null.
             */
            "has_unshipped_quantity"?: ((boolean) | (null));
            /**
             * A note for your team. Buyer reads leave it out. anyOf[1] (Value): string. A note for
             * your team. Buyer reads leave it out. anyOf[2] (Value): null.
             */
            "internal_note"?: ((string) | (null));
            /**
             * Why inventory could not be committed after payment. The cause remains after
             * resolution. Omitted when no reason was recorded. Unrecognized reasons are returned
             * as other; new values may be added. Value enum: "inventory_deduction_failed",
             * "inventory_handoff_failed", "auto_refund_required", "auto_refund_failed",
             * "policy_resolution_failed", "other". anyOf[1] (Value): string. Why inventory could
             * not be committed after payment. The cause remains after resolution. Omitted when no
             * reason was recorded. Unrecognized reasons are returned as other; new values may be
             * added. Value enum: "inventory_deduction_failed", "inventory_handoff_failed",
             * "auto_refund_required", "auto_refund_failed", "policy_resolution_failed", "other".
             * anyOf[2] (Value): null.
             */
            "inventory_exception_reason"?: (("inventory_deduction_failed"
                | "inventory_handoff_failed"
                | "auto_refund_required"
                | "auto_refund_failed"
                | "policy_resolution_failed"
                | "other"
                | (string & {}))
                | (null));
            /**
             * The merchant note supplied when resolving the inventory exception. It is not shown
             * to the buyer. anyOf[1] (Value): string. The merchant note supplied when resolving
             * the inventory exception. It is not shown to the buyer. anyOf[2] (Value): null.
             */
            "inventory_exception_resolution_message"?: ((string) | (null));
            /**
             * Whether an inventory problem after payment needs attention. Value enum:
             * "paid_inventory_failed", "resolved". anyOf[1] (Value): string. Whether an inventory
             * problem after payment needs attention. Value enum: "paid_inventory_failed",
             * "resolved". anyOf[2] (Value): null.
             */
            "inventory_exception_status"?: (("paid_inventory_failed" | "resolved" | (string & {})) | (null));
            /**
             * The reservation holding stock for this order, when one exists. anyOf[1] (Value):
             * string. The reservation holding stock for this order, when one exists. Example:
             * "invr_01KEZF7C0041ENRR0C2NF3AP12". anyOf[2] (Value): null.
             */
            "inventory_reservation_id"?: ((string) | (null));
            /**
             * Where this order's tracked demand is routed. Required before an order containing
             * tracked variants can hold stock. anyOf[1] (Value): {@link
             * InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
             */
            "inventory_routing_source"?: ((InventoryRoutingSourcePreviousAttributes) | (null));
            /**
             * The invoice associated with this order. Null when the order has no linked invoice. A
             * replacement invoice updates this ID. Voiding an invoice preserves the link except
             * when a subscription renewal resumes payment on its order after stock becomes
             * available. anyOf[1] (Value): string. The invoice associated with this order. Null
             * when the order has no linked invoice. A replacement invoice updates this ID. Voiding
             * an invoice preserves the link except when a subscription renewal resumes payment on
             * its order after stock becomes available. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             * anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * Whether the order is on payment terms: its invoice is issued, has a balance, and was
             * due after the day it was issued. Fulfillment does not wait for payment while this is
             * true. It follows the invoice, so it changes without advancing the order's `version`.
             * `false` for an order with no invoice, a draft or voided invoice, an invoice due on
             * receipt, and an invoice that is paid, credited or written off. anyOf[1] (Value):
             * boolean. Whether the order is on payment terms: its invoice is issued, has a
             * balance, and was due after the day it was issued. Fulfillment does not wait for
             * payment while this is true. It follows the invoice, so it changes without advancing
             * the order's `version`. `false` for an order with no invoice, a draft or voided
             * invoice, an invoice due on receipt, and an invoice that is paid, credited or written
             * off. anyOf[2] (Value): null.
             */
            "is_on_payment_terms"?: ((boolean) | (null));
            /**
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1] (Value): Array of {@link WebhookSnapshotOrderLineItemPreviousAttributes}.
             * Items the order sells, each with its pricing, tax, and fulfillment quantities.
             * anyOf[1][] (Value): {@link WebhookSnapshotOrderLineItemPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "line_items"?: ((Array<WebhookSnapshotOrderLineItemPreviousAttributes>) | (null));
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
             * Unique identifier for this order, prefixed `ord_`. anyOf[1] (Value): string. Unique
             * identifier for this order, prefixed `ord_`. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "order_id"?: ((string) | (null));
            /**
             * Human-readable order number for receipts and merchant reference. anyOf[1] (Value):
             * string. Human-readable order number for receipts and merchant reference. anyOf[2]
             * (Value): null.
             */
            "order_number"?: ((string) | (null));
            /**
             * How the order was created. invoice means a Quick Pay invoice created the order;
             * attaching an invoice to an existing order preserves its origin. Value enum:
             * "virtual_terminal", "payment_link", "shop", "checkout", "api", "subscription",
             * "invoice". anyOf[1] (Value): string. How the order was created. invoice means a
             * Quick Pay invoice created the order; attaching an invoice to an existing order
             * preserves its origin. Value enum: "virtual_terminal", "payment_link", "shop",
             * "checkout", "api", "subscription", "invoice". anyOf[2] (Value): null.
             */
            "origin"?: (("virtual_terminal"
                | "payment_link"
                | "shop"
                | "checkout"
                | "api"
                | "subscription"
                | "invoice"
                | (string & {}))
                | (null));
            /**
             * When the current paid state began, including a final capture that releases the
             * remaining balance. A reversal that reopens the order clears this timestamp. `null`
             * when `payment_status` isn't `paid`, including an order whose balance was written off
             * without being paid. anyOf[1] (Value): string. When the current paid state began,
             * including a final capture that releases the remaining balance. A reversal that
             * reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`,
             * including an order whose balance was written off without being paid. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paid_at"?: ((string) | (null));
            /**
             * IDs of the payment intents created to collect this order. anyOf[1] (Value): Array of
             * string. IDs of the payment intents created to collect this order. anyOf[1][]
             * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". anyOf[2] (Value): null.
             */
            "payment_intent_ids"?: ((Array<string>) | (null));
            /**
             * Payment intents included when `expand` names `payment_intents`. anyOf[1] (Value):
             * Array of {@link ExpandedPaymentIntentSummaryPreviousAttributes}. Payment intents
             * included when `expand` names `payment_intents`. anyOf[1][] (Value): {@link
             * ExpandedPaymentIntentSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_intents"?: ((Array<ExpandedPaymentIntentSummaryPreviousAttributes>) | (null));
            /**
             * Payment link that created this order or started the subscription it renews. Absent
             * for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders.
             * anyOf[1] (Value): string. Payment link that created this order or started the
             * subscription it renews. Absent for other orders. Filter GET /v1/orders by
             * payment_link_id to list a link's orders. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
             * anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Collection progress. Reversing a recorded invoice payment can move this back to
             * unpaid or partially_paid. An invoice write-off also completes collection without
             * receiving the written-off amount. Value enum: "unpaid", "partially_paid", "paid".
             * anyOf[1] (Value): string. Collection progress. Reversing a recorded invoice payment
             * can move this back to unpaid or partially_paid. An invoice write-off also completes
             * collection without receiving the written-off amount. Value enum: "unpaid",
             * "partially_paid", "paid". anyOf[2] (Value): null.
             */
            "payment_status"?: (("unpaid" | "partially_paid" | "paid" | (string & {})) | (null));
            /**
             * The order edit waiting for its balance payment. While it is set, the units that edit
             * removes can't join a fulfillment and the order refuses another edit. `null` when
             * there is none. Omitted for buyer credentials. Always present with merchant
             * credentials. anyOf[1] (Value): string. The order edit waiting for its balance
             * payment. While it is set, the units that edit removes can't join a fulfillment and
             * the order refuses another edit. `null` when there is none. Omitted for buyer
             * credentials. Always present with merchant credentials. Example:
             * "oed_01KEZF7C00A6BQ4TBGWFDJ944A". anyOf[2] (Value): null.
             */
            "pending_order_edit_id"?: ((string) | (null));
            /**
             * When the buyer placed this order on account at checkout. Null when it was not placed
             * on account. anyOf[1] (Value): string. When the buyer placed this order on account at
             * checkout. Null when it was not placed on account. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "placed_on_account_at"?: ((string) | (null));
            /**
             * Order that paid for this prepaid delivery. Null when this is not a prepaid delivery
             * order. anyOf[1] (Value): string. Order that paid for this prepaid delivery. Null
             * when this is not a prepaid delivery order. Example:
             * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "prepayment_order_id"?: ((string) | (null));
            /**
             * The order's money totals: subtotal, discounts, charges, tax, requested tip, and
             * total. anyOf[1] (Value): {@link PricingAmountsPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "pricing_amounts"?: ((PricingAmountsPreviousAttributes) | (null));
            /**
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1] (Value): Array of string.
             * IDs of the refunds that name this order. This includes refunds Flint makes to return
             * a payment it couldn't accept (`reason` `payment_returned`), which never count toward
             * `refund_status` or the order's refunded amounts. anyOf[1][] (Value): string.
             * Example: "ref_01KEZF7C003DTD59WKYHEXYQ1K". anyOf[2] (Value): null.
             */
            "refund_ids"?: ((Array<string>) | (null));
            /**
             * Refund progress for collected money. Refunds with `reason` `payment_returned` return
             * money the order never received and don't count. Value enum: "none",
             * "partially_refunded", "refunded". anyOf[1] (Value): string. Refund progress for
             * collected money. Refunds with `reason` `payment_returned` return money the order
             * never received and don't count. Value enum: "none", "partially_refunded",
             * "refunded". anyOf[2] (Value): null.
             */
            "refund_status"?: (("none" | "partially_refunded" | "refunded" | (string & {})) | (null));
            /**
             * Value applied to this order from items the buyer returned, such as an exchange's
             * replacement order. Included in settlement_amounts.paid_money. anyOf[1] (Value):
             * Array of {@link OrderReturnCreditSettlementPreviousAttributes}. Value applied to
             * this order from items the buyer returned, such as an exchange's replacement order.
             * Included in settlement_amounts.paid_money. anyOf[1][] (Value): {@link
             * OrderReturnCreditSettlementPreviousAttributes}. anyOf[2] (Value): null.
             */
            "return_credit_settlements"?: ((Array<OrderReturnCreditSettlementPreviousAttributes>) | (null));
            /**
             * ID of the return resolution that created this order as a replacement. Omitted for
             * orders a return did not create. anyOf[1] (Value): string. ID of the return
             * resolution that created this order as a replacement. Omitted for orders a return did
             * not create. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3". anyOf[2] (Value): null.
             */
            "return_resolution_id"?: ((string) | (null));
            /**
             * How much of the order has been paid, refunded, credited, written off, and settled as
             * tips, and what is still outstanding. anyOf[1] (Value): {@link
             * OrderSettlementAmountsPreviousAttributes}. anyOf[2] (Value): null.
             */
            "settlement_amounts"?: ((OrderSettlementAmountsPreviousAttributes) | (null));
            /**
             * ID of the shop that started checkout. anyOf[1] (Value): string. ID of the shop that
             * started checkout. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". anyOf[2] (Value):
             * null.
             */
            "shop_id"?: ((string) | (null));
            /**
             * Whether the order still accepts changes and new payments. An order closed as paid
             * reopens if reversing a recorded invoice payment leaves an outstanding order balance.
             * Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a
             * closed order. Value enum: "open", "closed". anyOf[1] (Value): string. Whether the
             * order still accepts changes and new payments. An order closed as paid reopens if
             * reversing a recorded invoice payment leaves an outstanding order balance. Refunds,
             * fulfillment, disputes, returns, and metadata or note edits continue on a closed
             * order. Value enum: "open", "closed". anyOf[2] (Value): null.
             */
            "status"?: (("open" | "closed" | (string & {})) | (null));
            /**
             * Subscription summary included when `expand` names `subscription`; `null` when
             * expanded and this order does not bill a subscription. Present only when `expand`
             * includes `subscription`; `null` when expanded and there is no related subscription.
             * anyOf[1] (Value): {@link ExpandedSubscriptionSummaryPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "subscription"?: ((ExpandedSubscriptionSummaryPreviousAttributes) | (null));
            /**
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. anyOf[1] (Value): integer.
             * Charged subscription cycle associated with this order. Signup is cycle 1; unpaid
             * retries and skipped renewals do not advance the cycle. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "subscription_cycle"?: ((number) | (null));
            /**
             * Time the subscriber changed delivery after this paid renewal was prepared. The order
             * keeps its committed destination until you correct it or refund and replace it.
             * anyOf[1] (Value): string. Time the subscriber changed delivery after this paid
             * renewal was prepared. The order keeps its committed destination until you correct it
             * or refund and replace it. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_changed_at"?: ((string) | (null));
            /**
             * Position of this delivery among the deliveries one charge paid for, starting at 2.
             * Null when this is not a prepaid delivery order. anyOf[1] (Value): integer. Position
             * of this delivery among the deliveries one charge paid for, starting at 2. Null when
             * this is not a prepaid delivery order. Format: uint32. minimum: 2. maximum: 24.
             * anyOf[2] (Value): null.
             */
            "subscription_delivery_number"?: ((number) | (null));
            /**
             * ID of the subscription this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription this order bills.
             * Absent on an order that isn't from a subscription. Example:
             * "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value): null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Plan summary included when `expand` names `subscription_plan`; `null` when expanded
             * and this order does not bill a subscription plan. Present only when `expand`
             * includes `subscription_plan`; `null` when expanded and there is no related
             * subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * ID of the subscription plan this order bills. Absent on an order that isn't from a
             * subscription. anyOf[1] (Value): string. ID of the subscription plan this order
             * bills. Absent on an order that isn't from a subscription. Example:
             * "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts now, independent of permissions. Includes close when
             * closure is allowed, and pay while open without an active attempt and with an
             * outstanding balance or payment-method setup available. Always present with merchant
             * credentials. [] enum: "close", "pay", "resolve_inventory_exception". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts now, independent of
             * permissions. Includes close when closure is allowed, and pay while open without an
             * active attempt and with an outstanding balance or payment-method setup available.
             * Always present with merchant credentials. [] enum: "close", "pay",
             * "resolve_inventory_exception". anyOf[1][] (Value): string. Value enum: "close",
             * "pay", "resolve_inventory_exception". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"close" | "pay" | "resolve_inventory_exception" | (string & {})>) | (null));
            /**
             * The order's tax state: whether tax is enabled, its status, location, exemption, and
             * per-jurisdiction rows. anyOf[1] (Value): {@link OrderTaxPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "tax"?: ((OrderTaxPreviousAttributes) | (null));
            /**
             * Event and tickets this order sold through an event payment link. Absent on other
             * orders. anyOf[1] (Value): {@link TicketedEventPreviousAttributes}. anyOf[2] (Value):
             * null.
             */
            "ticketed_event"?: ((TicketedEventPreviousAttributes) | (null));
            /**
             * Tips on the order, each with its requested, settled, and refunded amounts. A tip
             * cleared before payment stays listed as canceled. anyOf[1] (Value): Array of {@link
             * TipPreviousAttributes}. Tips on the order, each with its requested, settled, and
             * refunded amounts. A tip cleared before payment stays listed as canceled. anyOf[1][]
             * (Value): {@link TipPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tips"?: ((Array<TipPreviousAttributes>) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Order version for optimistic concurrency. Send this value as the expected version
             * when changing the order. Increases with every change to the order. Ignore an order
             * webhook snapshot whose version is lower than one you have already applied. anyOf[1]
             * (Value): integer. Order version for optimistic concurrency. Send this value as the
             * expected version when changing the order. Increases with every change to the order.
             * Ignore an order webhook snapshot whose version is lower than one you have already
             * applied. Format: int64. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "order.refunded". */
    "event_type"?: "order.refunded";
});
/** A response containing `Order` data. */
export type OrderResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A customer's purchase
     * and its payment and fulfillment progress.
     */
    "data": Order;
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
 * A return credit applied to an order payment, with the amount and the return and resolution it
 * came from.
 */
export type OrderReturnCreditSettlement = {
    /**
     * The amount of the credit applied to this order. Monetary amount represented as integer minor
     * units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * ID of the return that created this replacement order, the return the credit comes from.
     * Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
     */
    "return_id": string;
    /**
     * ID of the return resolution that issued the credit. Example:
     * "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "return_resolution_id": string;
};
export type OrderReturnCreditSettlementPreviousAttributes = {
    /**
     * The amount of the credit applied to this order. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "created_at"?: ((string) | (null));
    /**
     * ID of the return that created this replacement order, the return the credit comes from.
     * anyOf[1] (Value): string. ID of the return that created this replacement order, the return
     * the credit comes from. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X". anyOf[2] (Value): null.
     */
    "return_id"?: ((string) | (null));
    /**
     * ID of the return resolution that issued the credit. anyOf[1] (Value): string. ID of the
     * return resolution that issued the credit. Example: "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     * anyOf[2] (Value): null.
     */
    "return_resolution_id"?: ((string) | (null));
};
/**
 * The bill settlement amounts plus order overpayments, settled tips, debt discharged by final
 * capture, and value order edits removed. Money collected, returned, waived, and still owed on a
 * bill.
 */
export type OrderSettlementAmounts = ({
    /**
     * Principal lost to chargebacks on counted order payments. A later win removes that dispute
     * from this amount. Excludes dispute fees and does not reopen outstanding_money. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "dispute_lost_money": MoneyValue;
    /**
     * Principal of open chargebacks on counted order payments. Inquiries and disputes on
     * payment_returned payments contribute zero. Open disputes do not reduce net_collected_money.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "disputed_money": MoneyValue;
    /**
     * Remaining money available for an order refund when an exchange affects the order. Excludes
     * return credit and payments reserved for processing refunds or applied to the exchange.
     * Present on affected order reads, including when the amount is zero. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "exchange_refundable_money"?: MoneyValue;
    /**
     * Collected principal: paid_money minus refunded_money minus dispute_lost_money. Can be
     * negative when refunds and lost disputes exceed payments. Excludes processing and dispute
     * fees; open disputes do not reduce this amount. Signed monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "net_collected_money": MoneyValue;
    /**
     * Money collected beyond what the order is owed and not yet refunded. Write-offs do not create
     * overpayments, and neither does value order edits removed: an edit's unrefunded_money reports
     * what it still owes the buyer. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code.
     */
    "overpaid_money": MoneyValue;
    /**
     * Collected order money reserved for refunds that are still processing. It reduces what can be
     * refunded as soon as Flint records the refund. Present when the amount is greater than zero.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "pending_refund_money"?: MoneyValue;
    /**
     * Authorized money a final capture released instead of collecting, which the order no longer
     * owes. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "released_money": MoneyValue;
    /**
     * Value order edits removed from the order, which it no longer owes: removed units' value plus
     * each edit's charge_refunds[].amount_money, whether that value was refunded or applied to
     * lines the edit added. This reduces outstanding_money without changing paid_money or
     * refunded_money. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "removed_money": MoneyValue;
    /**
     * Portion of the collected money settled as tips. Monetary amount represented as integer minor
     * units plus an ISO 4217 currency code.
     */
    "settled_tip_money": MoneyValue;
    /**
     * Remaining money available for an order refund while the order funds a subscription renewal
     * or change. Excludes money reserved for the credit, exchanges, and processing refunds.
     * Present on affected order reads, including when the amount is zero. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "subscription_credit_refundable_money"?: MoneyValue;
    /**
     * Money still owed on the bill, never below zero. Refunds return money already collected and
     * do not add to it. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "outstanding_money": MoneyValue;
    /**
     * Money collected toward the bill, net of reversed payments. Excludes written-off debt. On
     * orders, dispute losses do not reduce this amount. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "paid_money": MoneyValue;
    /**
     * Money returned to the buyer from what was collected toward the bill. On orders, this counts
     * successful refunds. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "refunded_money": MoneyValue;
    /**
     * Owed money waived as uncollectible. Reduces outstanding_money without increasing paid_money
     * or net_collected_money. Cannot be refunded or used to fund an exchange. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "written_off_money": MoneyValue;
})
    & (Exclude<SettlementAmounts & object, readonly unknown[]>);
export type OrderSettlementAmountsPreviousAttributes = ({
    /**
     * Principal lost to chargebacks on counted order payments. A later win removes that dispute
     * from this amount. Excludes dispute fees and does not reopen outstanding_money. anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "dispute_lost_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Principal of open chargebacks on counted order payments. Inquiries and disputes on
     * payment_returned payments contribute zero. Open disputes do not reduce net_collected_money.
     * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "disputed_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Remaining money available for an order refund when an exchange affects the order. Excludes
     * return credit and payments reserved for processing refunds or applied to the exchange.
     * Present on affected order reads, including when the amount is zero. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "exchange_refundable_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Collected principal: paid_money minus refunded_money minus dispute_lost_money. Can be
     * negative when refunds and lost disputes exceed payments. Excludes processing and dispute
     * fees; open disputes do not reduce this amount. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "net_collected_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Money collected beyond what the order is owed and not yet refunded. Write-offs do not create
     * overpayments, and neither does value order edits removed: an edit's unrefunded_money reports
     * what it still owes the buyer. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "overpaid_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Collected order money reserved for refunds that are still processing. It reduces what can be
     * refunded as soon as Flint records the refund. Present when the amount is greater than zero.
     * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "pending_refund_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Authorized money a final capture released instead of collecting, which the order no longer
     * owes. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "released_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Value order edits removed from the order, which it no longer owes: removed units' value plus
     * each edit's charge_refunds[].amount_money, whether that value was refunded or applied to
     * lines the edit added. This reduces outstanding_money without changing paid_money or
     * refunded_money. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "removed_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Portion of the collected money settled as tips. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "settled_tip_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Remaining money available for an order refund while the order funds a subscription renewal
     * or change. Excludes money reserved for the credit, exchanges, and processing refunds.
     * Present on affected order reads, including when the amount is zero. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "subscription_credit_refundable_money"?: ((MoneyValuePreviousAttributes) | (null));
})
    & (Exclude<SettlementAmountsPreviousAttributes & object, readonly unknown[]>);
/**
 * An order's tax state, including its mode, price mode, status, location, exemption, and tax
 * breakdowns.
 */
export type OrderTax = {
    /**
     * Tax information that needs merchant attention. Null when no tax attention is outstanding.
     * Captured payments and refunds remain recorded; contact Flint support before changing tax.
     * Omitted from buyer responses. Always present with merchant credentials. anyOf[1] (Value):
     * {@link OrderTaxAttention}. A tax issue requiring merchant attention without reversing a
     * recorded payment or refund. anyOf[2] (Value): null.
     */
    "attention"?: ((OrderTaxAttention) | (null));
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
     * The tax calculation callback evaluation whose components the order's tax uses. Returned only
     * on a `callback` order after your callback has answered; absent while tax is
     * `requires_location` or `incomplete`, and on orders with nothing to tax. The tax calculation
     * callback evaluation an order's tax uses.
     */
    "callback_evaluation"?: OrderTaxCallbackEvaluation;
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
     * older snapshots omit details that were never recorded. The exemption assessment recorded for
     * an order or invoice, frozen when tax commits. Fields absent from historical snapshots stay
     * omitted.
     */
    "exemption"?: OrderTaxExemption;
    /**
     * The order's tax location, once one is established. Flint taxes items and charges without a
     * fulfillment destination of their own there. Omitted when every taxable item and charge is
     * taxed at its own fulfillment destination and those destinations differ, unless you provided
     * one. The location Flint uses to calculate tax on an order, with its address, address type,
     * and where the address came from.
     */
    "location"?: OrderTaxLocation;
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
/** A tax issue requiring merchant attention without reversing a recorded payment or refund. */
export type OrderTaxAttention = {
    /**
     * tax_commitment_failed means Flint could not verify the order's recorded tax information. New
     * codes may be added. Value enum: "tax_commitment_failed".
     */
    "code": "tax_commitment_failed" | (string & {});
    /** Merchant-facing explanation and next step. */
    "message": string;
    /**
     * When this outstanding tax issue was first recorded, in UTC. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "started_at": string;
};
export type OrderTaxAttentionPreviousAttributes = {
    /**
     * tax_commitment_failed means Flint could not verify the order's recorded tax information. New
     * codes may be added. Value enum: "tax_commitment_failed". anyOf[1] (Value): string.
     * tax_commitment_failed means Flint could not verify the order's recorded tax information. New
     * codes may be added. Value enum: "tax_commitment_failed". anyOf[2] (Value): null.
     */
    "code"?: (("tax_commitment_failed" | (string & {})) | (null));
    /**
     * Merchant-facing explanation and next step. anyOf[1] (Value): string. Merchant-facing
     * explanation and next step. anyOf[2] (Value): null.
     */
    "message"?: ((string) | (null));
    /**
     * When this outstanding tax issue was first recorded, in UTC. anyOf[1] (Value): string. When
     * this outstanding tax issue was first recorded, in UTC. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "started_at"?: ((string) | (null));
};
/** The `automatic` variant of `OrderTaxCalculationInput`. */
export type OrderTaxCalculationInputAutomatic = {
    /**
     * Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`). Value enum:
     * "automatic".
     */
    "mode": "automatic" | (string & {});
    /**
     * Whether prices already include tax. `automatic` mode and flat order taxes require
     * `additive`. Value enum: "additive", "inclusive".
     */
    "price_mode": "additive" | "inclusive" | (string & {});
};
/** The `automatic` variant of `OrderTaxCalculationInput`. */
export type OrderTaxCalculationInputAutomaticInput = {
    /**
     * Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`). Value enum:
     * "automatic".
     */
    "mode": "automatic";
    /**
     * Whether prices already include tax. `automatic` mode and flat order taxes require
     * `additive`. Value enum: "additive", "inclusive".
     */
    "price_mode": "additive" | "inclusive";
};
/** The `external` variant of `OrderTaxCalculationInput`. */
export type OrderTaxCalculationInputExternal = {
    /**
     * Flat order taxes, such as a retail delivery fee. Send them in `external` mode; `automatic`
     * mode doesn't accept them. [] (Value): {@link OrderTaxComponentRequest}. One externally
     * supplied order tax component, with its jurisdiction and either a flat amount or a
     * percentage.
     */
    "components"?: Array<OrderTaxComponentRequest>;
    /**
     * Where external tax components come from. `provided` (the default): you send components for
     * every line item and charge with an amount. `callback`: Flint asks the environment's selected
     * tax calculation callback for them whenever tax would be recalculated, and refuses
     * components, `line_item_calculations`, `charge_calculations`, and
     * `delivery_charge_calculation` in requests. A request that needs an evaluation while no
     * active callback is selected returns `409 ACTION_NOT_ALLOWED` with reason
     * `configuration_required`. Default: "provided". Value enum: "provided", "callback".
     */
    "components_source"?: "provided" | "callback" | (string & {});
    /**
     * Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`). Value enum:
     * "external".
     */
    "mode": "external" | (string & {});
    /**
     * Whether prices already include tax. `automatic` mode and flat order taxes require
     * `additive`. Value enum: "additive", "inclusive".
     */
    "price_mode": "additive" | "inclusive" | (string & {});
};
/** The `external` variant of `OrderTaxCalculationInput`. */
export type OrderTaxCalculationInputExternalInput = {
    /**
     * Flat order taxes, such as a retail delivery fee. Send them in `external` mode; `automatic`
     * mode doesn't accept them. [] (Value): {@link OrderTaxComponentRequestInput}. One externally
     * supplied order tax component, with its jurisdiction and either a flat amount or a
     * percentage.
     */
    "components"?: Array<OrderTaxComponentRequestInput>;
    /**
     * Where external tax components come from. `provided` (the default): you send components for
     * every line item and charge with an amount. `callback`: Flint asks the environment's selected
     * tax calculation callback for them whenever tax would be recalculated, and refuses
     * components, `line_item_calculations`, `charge_calculations`, and
     * `delivery_charge_calculation` in requests. A request that needs an evaluation while no
     * active callback is selected returns `409 ACTION_NOT_ALLOWED` with reason
     * `configuration_required`. Default: "provided". Value enum: "provided", "callback".
     */
    "components_source"?: "provided" | "callback";
    /**
     * Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`). Value enum:
     * "external".
     */
    "mode": "external";
    /**
     * Whether prices already include tax. `automatic` mode and flat order taxes require
     * `additive`. Value enum: "additive", "inclusive".
     */
    "price_mode": "additive" | "inclusive";
};
/**
 * How tax is calculated on an order: automatically, or externally with the tax components you
 * supply.
 */
export type OrderTaxCalculationRequest = ({
    /**
     * Flat order taxes, such as a retail delivery fee. Send them in `external` mode; `automatic`
     * mode doesn't accept them. [] (Value): {@link OrderTaxComponentRequest}. One externally
     * supplied order tax component, with its jurisdiction and either a flat amount or a
     * percentage.
     */
    "components"?: Array<OrderTaxComponentRequest>;
    /**
     * Where external tax components come from. `provided` (the default): you send components for
     * every line item and charge with an amount. `callback`: Flint asks the environment's selected
     * tax calculation callback for them whenever tax would be recalculated, and refuses
     * components, `line_item_calculations`, `charge_calculations`, and
     * `delivery_charge_calculation` in requests. A request that needs an evaluation while no
     * active callback is selected returns `409 ACTION_NOT_ALLOWED` with reason
     * `configuration_required`. Default: "provided". Value enum: "provided", "callback".
     */
    "components_source"?: "provided" | "callback" | (string & {});
    /**
     * Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`). Value enum:
     * "automatic", "external".
     */
    "mode": "automatic" | "external" | (string & {});
    /**
     * Whether prices already include tax. `automatic` mode and flat order taxes require
     * `additive`. Value enum: "additive", "inclusive".
     */
    "price_mode": "additive" | "inclusive" | (string & {});
})
    & ((Exclude<OrderTaxCalculationInputAutomatic & object, readonly unknown[]>)
    | (Exclude<OrderTaxCalculationInputExternal & object, readonly unknown[]>)
    | (Record<string, unknown>));
/**
 * How tax is calculated on an order: automatically, or externally with the tax components you
 * supply.
 */
export type OrderTaxCalculationRequestInput = ({
    /**
     * Flat order taxes, such as a retail delivery fee. Send them in `external` mode; `automatic`
     * mode doesn't accept them. [] (Value): {@link OrderTaxComponentRequestInput}. One externally
     * supplied order tax component, with its jurisdiction and either a flat amount or a
     * percentage.
     */
    "components"?: Array<OrderTaxComponentRequestInput>;
    /**
     * Where external tax components come from. `provided` (the default): you send components for
     * every line item and charge with an amount. `callback`: Flint asks the environment's selected
     * tax calculation callback for them whenever tax would be recalculated, and refuses
     * components, `line_item_calculations`, `charge_calculations`, and
     * `delivery_charge_calculation` in requests. A request that needs an evaluation while no
     * active callback is selected returns `409 ACTION_NOT_ALLOWED` with reason
     * `configuration_required`. Default: "provided". Value enum: "provided", "callback".
     */
    "components_source"?: "provided" | "callback";
    /**
     * Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`). Value enum:
     * "automatic", "external".
     */
    "mode": "automatic" | "external";
    /**
     * Whether prices already include tax. `automatic` mode and flat order taxes require
     * `additive`. Value enum: "additive", "inclusive".
     */
    "price_mode": "additive" | "inclusive";
})
    & ((Exclude<OrderTaxCalculationInputAutomaticInput & object, readonly unknown[]>)
    | (Exclude<OrderTaxCalculationInputExternalInput & object, readonly unknown[]>));
/** The tax calculation callback evaluation an order's tax uses. */
export type OrderTaxCallbackEvaluation = {
    /**
     * When Flint saved your callback's answer for the order's current inputs. A change that
     * recalculates tax with identical inputs after the 15-minute cache updates it; a payment that
     * confirms an unchanged answer doesn't. Payment calls your callback again when it is more than
     * 24 hours old. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "evaluated_at": string;
    /**
     * The evaluation ID (`tce_...`) Flint sent your callback as `tax_calculation_evaluation_id`
     * and `webhook-id`. Identical inputs keep the same ID. Example:
     * "tce_01KEZF7C00Z61NNPEAF0CNSXP4".
     */
    "tax_calculation_evaluation_id": string;
};
export type OrderTaxCallbackEvaluationPreviousAttributes = {
    /**
     * When Flint saved your callback's answer for the order's current inputs. A change that
     * recalculates tax with identical inputs after the 15-minute cache updates it; a payment that
     * confirms an unchanged answer doesn't. Payment calls your callback again when it is more than
     * 24 hours old. anyOf[1] (Value): string. When Flint saved your callback's answer for the
     * order's current inputs. A change that recalculates tax with identical inputs after the
     * 15-minute cache updates it; a payment that confirms an unchanged answer doesn't. Payment
     * calls your callback again when it is more than 24 hours old. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "evaluated_at"?: ((string) | (null));
    /**
     * The evaluation ID (`tce_...`) Flint sent your callback as `tax_calculation_evaluation_id`
     * and `webhook-id`. Identical inputs keep the same ID. anyOf[1] (Value): string. The
     * evaluation ID (`tce_...`) Flint sent your callback as `tax_calculation_evaluation_id` and
     * `webhook-id`. Identical inputs keep the same ID. Example: "tce_01KEZF7C00Z61NNPEAF0CNSXP4".
     * anyOf[2] (Value): null.
     */
    "tax_calculation_evaluation_id"?: ((string) | (null));
};
/**
 * One externally supplied order tax component, with its jurisdiction and either a flat amount or a
 * percentage.
 */
export type OrderTaxComponentRequest = ({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Default:
     * "flat_amount". Value enum: "flat_amount".
     */
    "calculation_type"?: "flat_amount" | (string & {});
    /**
     * Flat tax in the order currency. The amount must be at least 1 minor unit; otherwise Flint
     * fails with `INVALID_REQUEST` and an `INVALID_VALUE` detail on `flat_money`. The amount and
     * every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint
     * rejects an input or calculation above this ceiling with INVALID_REQUEST and detail
     * INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code. amount
     * (Required): integer string. Use an integer string (decimal digits), not a floating-point
     * number. Format: int64. minimum: 1. Amount in the currency's minor unit, such as cents for
     * USD. Use an integer string (decimal digits), not a floating-point number. Format: int64.
     * minimum: 0. currency (Required): string. Three-letter uppercase ISO 4217 currency code for
     * this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     */
    "flat_money": ({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 1.
         */
        "amount"?: `${bigint}`;
    })
        & (Exclude<MoneyValue & object, readonly unknown[]>);
    /**
     * The taxing jurisdiction this component's tax is owed to. The taxing jurisdiction of an
     * externally supplied tax component, identified by code, level, name, state, and country.
     */
    "jurisdiction": TaxJurisdiction;
    /**
     * Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%.
     * Send it with a `percentage` component; a `flat_amount` component doesn't take it.
     * multipleOf: 0.0001.
     */
    "percent"?: number;
    /**
     * The kind of tax this component collects. Default: "retail_delivery_fee". Value enum:
     * "retail_delivery_fee".
     */
    "tax_type"?: "retail_delivery_fee" | (string & {});
});
/**
 * One externally supplied order tax component, with its jurisdiction and either a flat amount or a
 * percentage.
 */
export type OrderTaxComponentRequestInput = ({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Default:
     * "flat_amount". Value enum: "flat_amount".
     */
    "calculation_type"?: "flat_amount";
    /**
     * Flat tax in the order currency. The amount must be at least 1 minor unit; otherwise Flint
     * fails with `INVALID_REQUEST` and an `INVALID_VALUE` detail on `flat_money`. The amount and
     * every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint
     * rejects an input or calculation above this ceiling with INVALID_REQUEST and detail
     * INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code. amount
     * (Required): integer string. Use an integer string (decimal digits), not a floating-point
     * number. Format: int64. minimum: 1. Amount in the currency's minor unit, such as cents for
     * USD. Use an integer string (decimal digits), not a floating-point number. Format: int64.
     * minimum: 0. currency (Required): string. Three-letter uppercase ISO 4217 currency code for
     * this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     */
    "flat_money": ({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 1.
         */
        "amount"?: `${bigint}` | bigint;
    })
        & (Exclude<MoneyValueInput & object, readonly unknown[]>);
    /**
     * The taxing jurisdiction this component's tax is owed to. The taxing jurisdiction of an
     * externally supplied tax component, identified by code, level, name, state, and country.
     */
    "jurisdiction": OrderTaxJurisdictionRequestInput;
    /**
     * Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%.
     * Send it with a `percentage` component; a `flat_amount` component doesn't take it.
     * multipleOf: 0.0001.
     */
    "percent"?: number;
    /**
     * The kind of tax this component collects. Default: "retail_delivery_fee". Value enum:
     * "retail_delivery_fee".
     */
    "tax_type"?: "retail_delivery_fee";
})
    & ({
    "percent"?: never;
});
/**
 * The exemption assessment recorded for an order or invoice, frozen when tax commits. Fields
 * absent from historical snapshots stay omitted.
 */
export type OrderTaxExemption = {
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
     * Merchant-only reference to supporting evidence recorded at assessment. Buyer views omit it.
     * Never printed on buyer documents.
     */
    "evidence_reference"?: string;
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
/**
 * Replaced as a whole: send every field you want to keep. Choose customer assessment, no
 * exemption, or a one-off order declaration. Write-only: responses return the exemption that
 * applied in tax.exemption, not this selection. Cannot change after tax commits; a change returns
 * 409 ACTION_NOT_ALLOWED with reason payment_collected.
 */
export type OrderTaxExemptionInputCustomer = ({}) & (({
    /** Value enum: "customer". */
    "type"?: "customer" | (string & {});
}));
/**
 * Replaced as a whole: send every field you want to keep. Choose customer assessment, no
 * exemption, or a one-off order declaration. Write-only: responses return the exemption that
 * applied in tax.exemption, not this selection. Cannot change after tax commits; a change returns
 * 409 ACTION_NOT_ALLOWED with reason payment_collected.
 */
export type OrderTaxExemptionInputCustomerInput = ({
    /**
     * Required selector. customer uses the linked customer; none ignores customer exemptions;
     * order supplies a declaration. Value enum: "customer".
     */
    "type": "customer";
})
    & (({
    /** Value enum: "customer". */
    "type"?: "customer";
})
    & (({
    "reason"?: never;
})
    & ({
    "coverage"?: never;
})
    & ({
    "certificate_number"?: never;
})
    & ({
    "description"?: never;
})
    & ({
    "evidence_reference"?: never;
})));
/**
 * Replaced as a whole: send every field you want to keep. Choose customer assessment, no
 * exemption, or a one-off order declaration. Write-only: responses return the exemption that
 * applied in tax.exemption, not this selection. Cannot change after tax commits; a change returns
 * 409 ACTION_NOT_ALLOWED with reason payment_collected.
 */
export type OrderTaxExemptionInputNone = ({}) & (({
    /** Value enum: "none". */
    "type"?: "none" | (string & {});
}));
/**
 * Replaced as a whole: send every field you want to keep. Choose customer assessment, no
 * exemption, or a one-off order declaration. Write-only: responses return the exemption that
 * applied in tax.exemption, not this selection. Cannot change after tax commits; a change returns
 * 409 ACTION_NOT_ALLOWED with reason payment_collected.
 */
export type OrderTaxExemptionInputNoneInput = ({
    /**
     * Required selector. customer uses the linked customer; none ignores customer exemptions;
     * order supplies a declaration. Value enum: "none".
     */
    "type": "none";
})
    & (({
    /** Value enum: "none". */
    "type"?: "none";
})
    & (({
    "reason"?: never;
})
    & ({
    "coverage"?: never;
})
    & ({
    "certificate_number"?: never;
})
    & ({
    "description"?: never;
})
    & ({
    "evidence_reference"?: never;
})));
/**
 * Replaced as a whole: send every field you want to keep. Choose customer assessment, no
 * exemption, or a one-off order declaration. Write-only: responses return the exemption that
 * applied in tax.exemption, not this selection. Cannot change after tax commits; a change returns
 * 409 ACTION_NOT_ALLOWED with reason payment_collected.
 */
export type OrderTaxExemptionInputOrder = ({}) & ({
    /** Value enum: "order". */
    "type"?: "order" | (string & {});
});
/**
 * Replaced as a whole: send every field you want to keep. Choose customer assessment, no
 * exemption, or a one-off order declaration. Write-only: responses return the exemption that
 * applied in tax.exemption, not this selection. Cannot change after tax commits; a change returns
 * 409 ACTION_NOT_ALLOWED with reason payment_collected.
 */
export type OrderTaxExemptionInputOrderInput = ({
    /**
     * Merchant's exemption certificate number. Optional for type order. minLength: 1. maxLength:
     * 255.
     */
    "certificate_number"?: string;
    /**
     * Replaced as a whole: send every field you want to keep. Required for type order. Covers all
     * US states or an explicit list of states and DC. Replaced as a whole: send every field you
     * want to keep. Covers all US states or an explicit list of US states and DC.
     */
    "coverage": CustomerTaxExemptionCoverageRequestInput;
    /**
     * Explanation of the exemption. Required when reason is other; optional for every other
     * reason. Up to 500 characters. minLength: 1. maxLength: 500.
     */
    "description"?: string;
    /**
     * Merchant-only reference to the supporting document. Never shown to buyers or printed on
     * buyer documents. minLength: 1. maxLength: 1024.
     */
    "evidence_reference"?: string;
    /**
     * Required for type order. other requires description; description is optional for every other
     * reason. Value enum: "federal_government", "state_or_local_government", "tribal_government",
     * "foreign_diplomat", "charitable_organization", "religious_organization",
     * "educational_organization", "resale", "agricultural_production", "industrial_production",
     * "direct_pay_permit", "direct_mail", "other".
     */
    "reason": "federal_government"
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
        | "other";
    /**
     * Required selector. customer uses the linked customer; none ignores customer exemptions;
     * order supplies a declaration. Value enum: "order".
     */
    "type": "order";
})
    & ({
    /** Value enum: "order". */
    "type"?: "order";
    /**
     * Required for type order. other requires description; description is optional for every other
     * reason. Value enum: "federal_government", "state_or_local_government", "tribal_government",
     * "foreign_diplomat", "charitable_organization", "religious_organization",
     * "educational_organization", "resale", "agricultural_production", "industrial_production",
     * "direct_pay_permit", "direct_mail", "other".
     */
    "reason": "federal_government"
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
        | "other";
    /**
     * Replaced as a whole: send every field you want to keep. Required for type order. Covers all
     * US states or an explicit list of states and DC. Replaced as a whole: send every field you
     * want to keep. Covers all US states or an explicit list of US states and DC.
     */
    "coverage": CustomerTaxExemptionCoverageRequestInput;
});
export type OrderTaxExemptionPreviousAttributes = {
    /**
     * Certificate number recorded at assessment. Omitted when none was recorded. anyOf[1] (Value):
     * string. Certificate number recorded at assessment. Omitted when none was recorded. anyOf[2]
     * (Value): null.
     */
    "certificate_number"?: ((string) | (null));
    /**
     * Jurisdictions covered by the exemption at assessment. Omitted when no coverage was recorded.
     * anyOf[1] (Value): {@link CustomerTaxExemptionCoveragePreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "coverage"?: ((CustomerTaxExemptionCoveragePreviousAttributes) | (null));
    /**
     * ID of the customer the exemption was assessed from, when one was linked. anyOf[1] (Value):
     * string. ID of the customer the exemption was assessed from, when one was linked. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
    /**
     * Customer exemption record used for this assessment. Omitted for blanket flags, order
     * declarations, and older snapshots. anyOf[1] (Value): string. Customer exemption record used
     * for this assessment. Omitted for blanket flags, order declarations, and older snapshots.
     * Example: "ctex_01KEZF7C009N0YTK0NMWP1XZPW". anyOf[2] (Value): null.
     */
    "customer_tax_exemption_id"?: ((string) | (null));
    /**
     * Last day of the selected record's exemption, inclusive. Omitted when no end date was
     * recorded. anyOf[1] (Value): string. Last day of the selected record's exemption, inclusive.
     * Omitted when no end date was recorded. Format: date. Example: "2026-08-02". anyOf[2]
     * (Value): null.
     */
    "end_date"?: ((string) | (null));
    /**
     * Merchant-only reference to supporting evidence recorded at assessment. Buyer views omit it.
     * Never printed on buyer documents. anyOf[1] (Value): string. Merchant-only reference to
     * supporting evidence recorded at assessment. Buyer views omit it. Never printed on buyer
     * documents. anyOf[2] (Value): null.
     */
    "evidence_reference"?: ((string) | (null));
    /**
     * Exemption reason recorded at assessment. Omitted when no reason was recorded. Value enum:
     * "federal_government", "state_or_local_government", "tribal_government", "foreign_diplomat",
     * "charitable_organization", "religious_organization", "educational_organization", "resale",
     * "agricultural_production", "industrial_production", "direct_pay_permit", "direct_mail",
     * "other". anyOf[1] (Value): string. Exemption reason recorded at assessment. Omitted when no
     * reason was recorded. Value enum: "federal_government", "state_or_local_government",
     * "tribal_government", "foreign_diplomat", "charitable_organization",
     * "religious_organization", "educational_organization", "resale", "agricultural_production",
     * "industrial_production", "direct_pay_permit", "direct_mail", "other". anyOf[2] (Value):
     * null.
     */
    "reason"?: (("federal_government"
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
        | (string & {}))
        | (null));
    /**
     * The source of the tax exemption assessment. Omitted when the source has not been
     * established. Value enum: "none", "customer", "order". anyOf[1] (Value): string. The source
     * of the tax exemption assessment. Omitted when the source has not been established. Value
     * enum: "none", "customer", "order". anyOf[2] (Value): null.
     */
    "source"?: (("none" | "customer" | "order" | (string & {})) | (null));
    /**
     * First day of the selected record's exemption, inclusive. Omitted when no date was recorded.
     * anyOf[1] (Value): string. First day of the selected record's exemption, inclusive. Omitted
     * when no date was recorded. Format: date. Example: "2026-08-02". anyOf[2] (Value): null.
     */
    "start_date"?: ((string) | (null));
    /**
     * Whether an exemption applied to this sale. An exempt sale has zero tax and taxability_reason
     * customer_exempt. anyOf[1] (Value): boolean. Whether an exemption applied to this sale. An
     * exempt sale has zero tax and taxability_reason customer_exempt. anyOf[2] (Value): null.
     */
    "tax_exempt"?: ((boolean) | (null));
};
/**
 * Replaced as a whole: send every field you want to keep. Choose customer assessment, no
 * exemption, or a one-off order declaration. Write-only: responses return the exemption that
 * applied in tax.exemption, not this selection. Cannot change after tax commits; a change returns
 * 409 ACTION_NOT_ALLOWED with reason payment_collected.
 */
export type OrderTaxExemptionRequest = ({
    /**
     * Merchant's exemption certificate number. Optional for type order. minLength: 1. maxLength:
     * 255.
     */
    "certificate_number"?: string;
    /**
     * Replaced as a whole: send every field you want to keep. Required for type order. Covers all
     * US states or an explicit list of states and DC. Replaced as a whole: send every field you
     * want to keep. Covers all US states or an explicit list of US states and DC.
     */
    "coverage"?: CustomerTaxExemptionCoverage;
    /**
     * Explanation of the exemption. Required when reason is other; optional for every other
     * reason. Up to 500 characters. minLength: 1. maxLength: 500.
     */
    "description"?: string;
    /**
     * Merchant-only reference to the supporting document. Never shown to buyers or printed on
     * buyer documents. minLength: 1. maxLength: 1024.
     */
    "evidence_reference"?: string;
    /**
     * Required for type order. other requires description; description is optional for every other
     * reason. Value enum: "federal_government", "state_or_local_government", "tribal_government",
     * "foreign_diplomat", "charitable_organization", "religious_organization",
     * "educational_organization", "resale", "agricultural_production", "industrial_production",
     * "direct_pay_permit", "direct_mail", "other".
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
})
    & ((Exclude<OrderTaxExemptionInputCustomer & object, readonly unknown[]>)
    | (Exclude<OrderTaxExemptionInputNone & object, readonly unknown[]>)
    | (Exclude<OrderTaxExemptionInputOrder & object, readonly unknown[]>)
    | (Record<string, unknown>));
/**
 * Replaced as a whole: send every field you want to keep. Choose customer assessment, no
 * exemption, or a one-off order declaration. Write-only: responses return the exemption that
 * applied in tax.exemption, not this selection. Cannot change after tax commits; a change returns
 * 409 ACTION_NOT_ALLOWED with reason payment_collected.
 */
export type OrderTaxExemptionRequestInput = ({
    /**
     * Merchant's exemption certificate number. Optional for type order. minLength: 1. maxLength:
     * 255.
     */
    "certificate_number"?: string;
    /**
     * Replaced as a whole: send every field you want to keep. Required for type order. Covers all
     * US states or an explicit list of states and DC. Replaced as a whole: send every field you
     * want to keep. Covers all US states or an explicit list of US states and DC.
     */
    "coverage"?: CustomerTaxExemptionCoverageRequestInput;
    /**
     * Explanation of the exemption. Required when reason is other; optional for every other
     * reason. Up to 500 characters. minLength: 1. maxLength: 500.
     */
    "description"?: string;
    /**
     * Merchant-only reference to the supporting document. Never shown to buyers or printed on
     * buyer documents. minLength: 1. maxLength: 1024.
     */
    "evidence_reference"?: string;
    /**
     * Required for type order. other requires description; description is optional for every other
     * reason. Value enum: "federal_government", "state_or_local_government", "tribal_government",
     * "foreign_diplomat", "charitable_organization", "religious_organization",
     * "educational_organization", "resale", "agricultural_production", "industrial_production",
     * "direct_pay_permit", "direct_mail", "other".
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
        | "other";
    /**
     * Required selector. customer uses the linked customer; none ignores customer exemptions;
     * order supplies a declaration. Value enum: "customer", "none", "order".
     */
    "type": "customer" | "none" | "order";
})
    & ((Exclude<OrderTaxExemptionInputCustomerInput & object, readonly unknown[]>)
    | (Exclude<OrderTaxExemptionInputNoneInput & object, readonly unknown[]>)
    | (Exclude<OrderTaxExemptionInputOrderInput & object, readonly unknown[]>));
/**
 * The taxing jurisdiction of an externally supplied tax component, identified by code, level,
 * name, state, and country.
 */
export type OrderTaxJurisdictionRequestInput = {
    /**
     * Your stable key for the jurisdiction: 1 to 128 letters, digits, `.`, `_`, `:`, or `-`,
     * starting with a letter or digit. Reports group tax by this code. minLength: 1. maxLength:
     * 128. pattern: ^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$.
     */
    "code": string;
    /**
     * ISO 3166-1 alpha-2 country code. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Example:
     * "US".
     */
    "country": string;
    /**
     * The level of government that imposes the tax. Value enum: "state", "county", "city",
     * "district", "country", "province".
     */
    "level": "state" | "county" | "city" | "district" | "country" | "province";
    /**
     * Name of the jurisdiction, up to 200 characters. Surrounding whitespace is trimmed before
     * length validation. A supplied value cannot be blank; use null where clearing is supported.
     * minLength: 1. maxLength: 200. pattern: ^[^\s\x00](?:[^\r\n\x00]*[^\s\x00])?$.
     */
    "name": string;
    /**
     * Two-letter US state at every level. Elsewhere, the ISO 3166-2 suffix (1 to 3 uppercase
     * letters or digits), required below country level and omitted at country level. minLength: 1.
     * maxLength: 3. pattern: ^[A-Z0-9]{1,3}$.
     */
    "state"?: string;
};
/**
 * The location Flint uses to calculate tax on an order, with its address, address type, and where
 * the address came from.
 */
export type OrderTaxLocation = {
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
    /**
     * ID of the pickup store whose address Flint used, when `address_source` is `location`.
     * Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id"?: string;
};
/** A full street address you supply as an order's tax location. */
export type OrderTaxLocationFullAddressRequest = ({
    /**
     * One line of text. Line breaks and control characters, including text-direction overrides and
     * isolates, are invalid. minLength: 1. pattern: \S.
     */
    "city": string;
    /**
     * ISO 3166-1 alpha-2 country code. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Example:
     * "US".
     */
    "country": string;
    /**
     * One line of text. Line breaks and control characters, including text-direction overrides and
     * isolates, are invalid. minLength: 1. pattern: \S.
     */
    "line1": string;
    /**
     * One line of text. Line breaks and control characters, including text-direction overrides and
     * isolates, are invalid. minLength: 1.
     */
    "line2"?: string;
    /**
     * One line of text. Line breaks and control characters, including text-direction overrides and
     * isolates, are invalid. minLength: 1. pattern: \S.
     */
    "postal_code"?: string;
    /**
     * One line of text. Line breaks and control characters, including text-direction overrides and
     * isolates, are invalid. minLength: 1. pattern: \S.
     */
    "state"?: string;
});
/** A full street address you supply as an order's tax location. */
export type OrderTaxLocationFullAddressRequestInput = OrderTaxLocationFullAddressRequest;
/**
 * The `billing_address` variant of `OrderTaxLocationInput`. The `shipping_address` variant of
 * `OrderTaxLocationInput`. The `tax_address` variant of `OrderTaxLocationInput`.
 */
export type OrderTaxLocationInputFullAddress = {
    /**
     * The address to calculate tax from. A full street address you supply as an order's tax
     * location.
     */
    "address": OrderTaxLocationFullAddressRequest;
    /**
     * Where the tax address comes from. The only accepted value is provided, which is the default.
     * Default: "provided". Value enum: "provided".
     */
    "address_source"?: "provided" | (string & {});
    /**
     * The kind of address you are sending. Value enum: "tax_address", "billing_address",
     * "shipping_address".
     */
    "address_type": "tax_address" | "billing_address" | "shipping_address" | (string & {});
};
/**
 * The `billing_address` variant of `OrderTaxLocationInput`. The `shipping_address` variant of
 * `OrderTaxLocationInput`. The `tax_address` variant of `OrderTaxLocationInput`.
 */
export type OrderTaxLocationInputFullAddressInput = {
    /**
     * The address to calculate tax from. A full street address you supply as an order's tax
     * location.
     */
    "address": OrderTaxLocationFullAddressRequestInput;
    /**
     * Where the tax address comes from. The only accepted value is provided, which is the default.
     * Default: "provided". Value enum: "provided".
     */
    "address_source"?: "provided";
    /**
     * The kind of address you are sending. Value enum: "tax_address", "billing_address",
     * "shipping_address".
     */
    "address_type": "tax_address" | "billing_address" | "shipping_address";
};
/** The `postal_code` variant of `OrderTaxLocationInput`. */
export type OrderTaxLocationInputPostalCode = {
    /**
     * The address to calculate tax from. A postal code, with an optional country, you supply as an
     * order's tax location.
     */
    "address": OrderTaxLocationPostalAddressRequest;
    /**
     * Where the tax address comes from. The only accepted value is provided, which is the default.
     * Default: "provided". Value enum: "provided".
     */
    "address_source"?: "provided" | (string & {});
    /** The kind of address you are sending. Value enum: "postal_code". */
    "address_type": "postal_code" | (string & {});
};
/** The `postal_code` variant of `OrderTaxLocationInput`. */
export type OrderTaxLocationInputPostalCodeInput = {
    /**
     * The address to calculate tax from. A postal code, with an optional country, you supply as an
     * order's tax location.
     */
    "address": OrderTaxLocationPostalAddressRequestInput;
    /**
     * Where the tax address comes from. The only accepted value is provided, which is the default.
     * Default: "provided". Value enum: "provided".
     */
    "address_source"?: "provided";
    /** The kind of address you are sending. Value enum: "postal_code". */
    "address_type": "postal_code";
};
/** A postal code, with an optional country, you supply as an order's tax location. */
export type OrderTaxLocationPostalAddressRequest = {
    /**
     * ISO 3166-1 alpha-2 country code. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Default:
     * "US". Example: "US".
     */
    "country"?: string;
    /**
     * One line of text. Line breaks and control characters, including text-direction overrides and
     * isolates, are invalid. minLength: 1. pattern: \S.
     */
    "postal_code": string;
};
