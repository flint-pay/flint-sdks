import type {
    ExpandedCustomerSummaryPreviousAttributes,
    ExpandedPaymentMethodSummaryPreviousAttributes,
    ExpandedSubscriptionPlanSummaryPreviousAttributes,
    DisputesAcceptParams
} from './types-28.js';
import type { MerchantWebhookEnvelope, MetadataMap } from './types-48.js';
import type { MoneyValuePreviousAttributes, MoneyValue } from './types-49.js';
import type { PartnerWebhookEnvelope, PauseSubscriptionRequestInput } from './types-55.js';
import type { PaymentErrorSummaryPreviousAttributes } from './types-56.js';
import type { PlatformFeeRulePreviousAttributes } from './types-61.js';
import type { ReturnActor } from './types-68.js';
import type { SubscriptionBillingHoldPreviousAttributes, SkipSubscriptionCycleRequestInput } from './types-75.js';
import type {
    SubscriptionCancellationDetailsPreviousAttributes,
    SubscriptionDeliveryHoldPreviousAttributes,
    SubscriptionDeliveryPreviousAttributes
} from './types-76.js';
import type {
    SubscriptionEndAfterPreviousAttributes,
    SubscriptionGiftRecipientPreviousAttributes,
    SubscriptionIntervalOptionPreviousAttributes,
    SubscriptionInventoryWaitPreviousAttributes,
    SubscriptionLineItemPreviousAttributes,
    SubscriptionPausedDeliveryHoldPreviousAttributes,
    SubscriptionLineItem,
    SubscriptionOfferTermsRequest,
    SubscriptionOfferTermsRequestInput
} from './types-77.js';
import type {
    SubscriptionPromotionPreviousAttributes,
    SubscriptionPlanTermsRequest,
    SubscriptionPlanTermsRequestInput
} from './types-78.js';
import type { WebhookSubscription } from './types-86.js';
import type { Address, AddressRequest, AddressRequestInput, AddressPreviousAttributes } from './types-0.js';
import type { CheckoutTaxCalculation, CheckoutTaxCalculationPreviousAttributes } from './types-8.js';
import type { InputValue } from '../runtime.js';
import type { ApplySubscriptionPromotionRequestInput } from './types-1.js';
import type { CancelSubscriptionRequestInput } from './types-5.js';
import type { ChangeSubscriptionPlanRequestInput, ChangeSubscriptionQuantityRequestInput } from './types-6.js';
import type { CreateSubscriptionAccessLinkRequestInput, CreateSubscriptionLineItemRequestInput } from './types-15.js';
import type { CreateSubscriptionRequestInput } from './types-16.js';
import type { ImportsCancelParams } from './types-33.js';
import type { CustomersListAddressesParams } from './types-19.js';
import type { CreditNotesListAllocationsParams } from './types-17.js';
import type { RemoveSubscriptionPromotionsRequestInput, RenewSubscriptionRequestInput } from './types-67.js';
import type { InvoicesMarkUncollectibleParams } from './types-41.js';
import type { UpdateSubscriptionLineItemRequestInput } from './types-84.js';
import type { UpdateSubscriptionRequestInput } from './types-85.js';
import type {
    TaxJurisdiction,
    TaxJurisdictionPreviousAttributes,
    TaxCalculationCallbackConfiguration,
    TaxCalculationCallbackConfigurationPreviousAttributes
} from './types-80.js';
export type SubscriptionResumedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookSubscription;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "billing_anchor_day"?: ((number) | (null));
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            "billing_interval_count"?: ((number) | (null));
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            "cancel_at_period_end"?: ((boolean) | (null));
            "canceled_at"?: ((string) | (null));
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            "checkout_session_id"?: ((string) | (null));
            "client_reference"?: ((string) | (null));
            "completed_cycles"?: ((number) | (null));
            "contract_end_at"?: ((string) | (null));
            "contract_start_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "current_period_end_at"?: ((string) | (null));
            "current_period_start_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deliveries_per_period"?: ((number) | (null));
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            "delivery_interval_count"?: ((number) | (null));
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            "expires_at"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "missed_billing_at"?: ((string) | (null));
            "next_billing_at"?: ((string) | (null));
            "next_delivery_at"?: ((string) | (null));
            "next_retry_at"?: ((string) | (null));
            "open_renewal_order_id"?: ((string) | (null));
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            "paused_at"?: ((string) | (null));
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            "payment_method_due_at"?: ((string) | (null));
            "payment_method_id"?: ((string) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "prorate_first_period"?: ((boolean) | (null));
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            "remaining_cycles"?: ((number) | (null));
            "remaining_prepaid_deliveries"?: ((number) | (null));
            "resume_requested_at"?: ((string) | (null));
            "scheduled_cancel_at"?: ((string) | (null));
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "scheduled_resume_at"?: ((string) | (null));
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            "starts_at"?: ((string) | (null));
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "trial_end_at"?: ((string) | (null));
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "subscription.resumed";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookSubscription;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "billing_anchor_day"?: ((number) | (null));
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            "billing_interval_count"?: ((number) | (null));
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            "cancel_at_period_end"?: ((boolean) | (null));
            "canceled_at"?: ((string) | (null));
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            "checkout_session_id"?: ((string) | (null));
            "client_reference"?: ((string) | (null));
            "completed_cycles"?: ((number) | (null));
            "contract_end_at"?: ((string) | (null));
            "contract_start_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "current_period_end_at"?: ((string) | (null));
            "current_period_start_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deliveries_per_period"?: ((number) | (null));
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            "delivery_interval_count"?: ((number) | (null));
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            "expires_at"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "missed_billing_at"?: ((string) | (null));
            "next_billing_at"?: ((string) | (null));
            "next_delivery_at"?: ((string) | (null));
            "next_retry_at"?: ((string) | (null));
            "open_renewal_order_id"?: ((string) | (null));
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            "paused_at"?: ((string) | (null));
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            "payment_method_due_at"?: ((string) | (null));
            "payment_method_id"?: ((string) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "prorate_first_period"?: ((boolean) | (null));
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            "remaining_cycles"?: ((number) | (null));
            "remaining_prepaid_deliveries"?: ((number) | (null));
            "resume_requested_at"?: ((string) | (null));
            "scheduled_cancel_at"?: ((string) | (null));
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "scheduled_resume_at"?: ((string) | (null));
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            "starts_at"?: ((string) | (null));
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "trial_end_at"?: ((string) | (null));
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "subscription.resumed";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "subscription.resumed";
});
/**
 * The `subscription.resumed` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type SubscriptionResumedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookSubscription}. The resource snapshot, without
     * expansions. Webhooks omit no additional fields. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.billing_anchor_day (Optional): integer
     * or null. UTC day of the month used for monthly and yearly billing. Applies only to
     * Flint-owned schedules. previous_attributes.billing_anchor_day.anyOf[1] (Value): integer. UTC
     * day of the month used for monthly and yearly billing. Applies only to Flint-owned schedules.
     * Format: int32. minimum: 1. maximum: 31. previous_attributes.billing_anchor_day.anyOf[2]
     * (Value): null. previous_attributes.billing_hold (Optional): {@link
     * SubscriptionBillingHoldPreviousAttributes} or null. Why billing is delayed, and since when.
     * Not a card decline: payment recovery hasn't started. When Flint retries on its own,
     * next_retry_at holds the time. A short automatic retry after a temporary issue is not a
     * billing hold: the subscription keeps its status, with next_retry_at set. Cleared when
     * billing succeeds, the schedule is replaced, the subscription is paused or canceled, or a
     * card decline starts payment recovery. Customer-session responses use a separate billing_hold
     * shape with a buyer-safe reason. previous_attributes.billing_hold.anyOf[1] (Value): {@link
     * SubscriptionBillingHoldPreviousAttributes}. previous_attributes.billing_hold.anyOf[2]
     * (Value): null. previous_attributes.billing_interval (Optional): string or null. How often
     * the subscription bills now. Read with billing_interval_count: monthly with a count of 3
     * bills quarterly. A change applies from the next renewal that has not been paid;
     * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[1] (Value): string. How often the subscription
     * bills now. Read with billing_interval_count: monthly with a count of 3 bills quarterly. A
     * change applies from the next renewal that has not been paid; next_billing_at does not move.
     * Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_count (Optional): integer or null. Number of
     * billing_interval units between charges. Changes with billing_interval.
     * previous_attributes.billing_interval_count.anyOf[1] (Value): integer. Number of
     * billing_interval units between charges. Changes with billing_interval. Format: int32.
     * previous_attributes.billing_interval_count.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_options (Optional): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * previous_attributes.billing_interval_options.anyOf[1] (Value): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * maxItems: 12. uniqueItems: true. previous_attributes.billing_interval_options.anyOf[1][]
     * (Value): {@link SubscriptionIntervalOptionPreviousAttributes}.
     * previous_attributes.billing_interval_options.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_owner (Optional): string or null. Who supplies billing
     * dates: flint advances the schedule after each paid renewal; external uses dates you supply.
     * Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}. Value enum:
     * "flint", "external". previous_attributes.billing_schedule_owner.anyOf[1] (Value): string.
     * Who supplies billing dates: flint advances the schedule after each paid renewal; external
     * uses dates you supply. Change it with billing_schedule on PATCH
     * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
     * previous_attributes.billing_schedule_owner.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_waiting_started_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.billing_schedule_waiting_started_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.billing_schedule_waiting_started_at.anyOf[2] (Value): null.
     * previous_attributes.cancel_at_period_end (Optional): boolean or null. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[1] (Value): boolean. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[2] (Value): null.
     * previous_attributes.canceled_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.canceled_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.canceled_at.anyOf[2]
     * (Value): null. previous_attributes.cancellation_details (Optional): {@link
     * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when, and
     * why. Present once a cancellation is requested, whether it takes effect at the end of the
     * billing period or right away. Omitted when no one asked, and removed when a scheduled
     * cancellation is undone. See cancellation_reason for voluntary and payment-related
     * cancellations. previous_attributes.cancellation_details.anyOf[1] (Value): {@link
     * SubscriptionCancellationDetailsPreviousAttributes}.
     * previous_attributes.cancellation_details.anyOf[2] (Value): null.
     * previous_attributes.cancellation_reason (Optional): string or null. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[1] (Value): string. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_id (Optional): string or null. ID of the checkout
     * session that created this subscription. Null when the subscription was created directly or
     * before Flint recorded this link. previous_attributes.checkout_session_id.anyOf[1] (Value):
     * string. ID of the checkout session that created this subscription. Null when the
     * subscription was created directly or before Flint recorded this link. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_id.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * minLength: 1. maxLength: 255. previous_attributes.client_reference.anyOf[2] (Value): null.
     * previous_attributes.completed_cycles (Optional): integer or null. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one.
     * previous_attributes.completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
     * previous_attributes.completed_cycles.anyOf[2] (Value): null.
     * previous_attributes.contract_end_at (Optional): string or null. When the recorded contract
     * term ends. Does not move when the subscription pauses or changes plan. Flint does not stop
     * the buyer from canceling earlier. previous_attributes.contract_end_at.anyOf[1] (Value):
     * string. When the recorded contract term ends. Does not move when the subscription pauses or
     * changes plan. Flint does not stop the buyer from canceling earlier. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_end_at.anyOf[2] (Value): null.
     * previous_attributes.contract_start_at (Optional): string or null. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan.
     * previous_attributes.contract_start_at.anyOf[1] (Value): string. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_start_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.current_period_end_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.current_period_end_at.anyOf[1] (Value): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_end_at.anyOf[2] (Value): null.
     * previous_attributes.current_period_start_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_start_at.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Present only when `expand` includes `customer`; `null` when expanded and there is
     * no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The customer this
     * subscription bills. previous_attributes.customer_id.anyOf[1] (Value): string. The customer
     * this subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deliveries_per_period (Optional): integer or null. Deliveries paid for
     * by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of
     * lines that ship are per delivery. previous_attributes.deliveries_per_period.anyOf[1]
     * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when no
     * separate delivery cadence is set. Prices of lines that ship are per delivery. Format: int32.
     * minimum: 1. maximum: 24. previous_attributes.deliveries_per_period.anyOf[2] (Value): null.
     * previous_attributes.delivery (Optional): {@link SubscriptionDeliveryPreviousAttributes} or
     * null. Saved delivery preference with the current delivery method display. Write responses
     * use the same display as GET: fixed shipping reflects the current method configuration, and
     * quoted shipping shows the last paid shipping amount when available.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * SubscriptionDeliveryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_hold (Optional): {@link
     * SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery issue that blocks
     * collection. Mutually exclusive with upcoming_delivery_hold.
     * previous_attributes.delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionDeliveryHoldPreviousAttributes}. previous_attributes.delivery_hold.anyOf[2]
     * (Value): null. previous_attributes.delivery_interval (Optional): string or null. Delivery
     * cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is
     * made per billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
     * the plan. Null when no separate delivery cadence is set; one delivery is made per billing
     * period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[2] (Value): null.
     * previous_attributes.delivery_interval_count (Optional): integer or null. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set.
     * previous_attributes.delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set. Format: int32.
     * minimum: 1. previous_attributes.delivery_interval_count.anyOf[2] (Value): null.
     * previous_attributes.early_termination_fee_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The fee in the recorded contract terms. Present
     * whenever those terms include a fee. It applies only to a cancellation before
     * contract_end_at. Flint never charges it. Later plan changes do not change this fee.
     * previous_attributes.early_termination_fee_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.early_termination_fee_money.anyOf[2]
     * (Value): null. previous_attributes.end_after (Optional): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null) or null. Recorded automatic end condition.
     * Null when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1] (Value): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic end condition. Null
     * when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1].anyOf[1] (Value): {@link
     * SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end condition,
     * measured by charged billing cycles or a saved local calendar date.
     * previous_attributes.end_after.anyOf[1].anyOf[2] (Value): null.
     * previous_attributes.end_after.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Projected end under the current schedule and committed plan
     * changes, including an earlier scheduled cancellation. A date limit preserves already-paid
     * entitlement without requiring a future charge schedule. A reached cycle limit uses the last
     * paid period end, or current_period_end_at when no paid history exists; that fallback
     * includes any skip or pause extension. A cycle limit with cycles left needs a future charge
     * schedule unless a known scheduled cancellation determines the end. Paid deliveries extend
     * the end to the last paid delivery when it is later. An indefinite pause with paid deliveries
     * owed makes the end unknown. Null when the end cannot be determined or the subscription is
     * canceled. previous_attributes.expires_at.anyOf[1] (Value): string. Projected end under the
     * current schedule and committed plan changes, including an earlier scheduled cancellation. A
     * date limit preserves already-paid entitlement without requiring a future charge schedule. A
     * reached cycle limit uses the last paid period end, or current_period_end_at when no paid
     * history exists; that fallback includes any skip or pause extension. A cycle limit with
     * cycles left needs a future charge schedule unless a known scheduled cancellation determines
     * the end. Paid deliveries extend the end to the last paid delivery when it is later. An
     * indefinite pause with paid deliveries owed makes the end unknown. Null when the end cannot
     * be determined or the subscription is canceled. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.expires_at.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.gift_recipient (Optional): {@link
     * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this is a
     * gift subscription. customer_id stays the purchaser. Flint clears it when the subscription
     * ends and when the purchaser's data is erased. Null when the subscription isn't a gift.
     * previous_attributes.gift_recipient.anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientPreviousAttributes}. previous_attributes.gift_recipient.anyOf[2]
     * (Value): null. previous_attributes.idempotency_key (Optional): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_wait (Optional): {@link
     * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery waiting
     * for stock. Buyers receive only started_at. previous_attributes.inventory_wait.anyOf[1]
     * (Value): {@link SubscriptionInventoryWaitPreviousAttributes}.
     * previous_attributes.inventory_wait.anyOf[2] (Value): null.
     * previous_attributes.is_awaiting_billing_schedule (Optional): boolean or null. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure while
     * past_due. Omitted when the failed payment used a previous saved card. Buyer responses omit
     * merchant remediation and sensitive decline signals.
     * previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.line_items (Optional): Array of {@link
     * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do not
     * change it. Adding, changing or swapping a line takes that variant's current catalog price,
     * which then stays until the line changes again. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills.
     * Plan edits do not change it. Adding, changing or swapping a line takes that variant's
     * current catalog price, which then stays until the line changes again.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * SubscriptionLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.missed_billing_at (Optional): string or null. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due.
     * previous_attributes.missed_billing_at.anyOf[1] (Value): string. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.missed_billing_at.anyOf[2]
     * (Value): null. previous_attributes.next_billing_at (Optional): string or null. When Flint
     * next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
     * trialing or active subscription has a billing date and isn't set to cancel at the end of its
     * period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends
     * at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports
     * the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one
     * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
     * scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. previous_attributes.next_billing_at.anyOf[1] (Value): string.
     * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only
     * while a trialing or active subscription has a billing date and isn't set to cancel at the
     * end of its period. Absent when no renewal is scheduled: a subscription in its final billing
     * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due
     * one reports the failed billing date in missed_billing_at and retries at next_retry_at, an
     * incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to
     * cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_billing_at.anyOf[2] (Value): null.
     * previous_attributes.next_delivery_at (Optional): string or null. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled.
     * previous_attributes.next_delivery_at.anyOf[1] (Value): string. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.next_delivery_at.anyOf[2]
     * (Value): null. previous_attributes.next_retry_at (Optional): string or null. When Flint next
     * retries billing automatically: a failed payment's retry, a first payment's retry, a short
     * retry after a temporary issue, or a retry after a Flint review or restriction (see
     * billing_hold). Null when no automatic retry is scheduled.
     * previous_attributes.next_retry_at.anyOf[1] (Value): string. When Flint next retries billing
     * automatically: a failed payment's retry, a first payment's retry, a short retry after a
     * temporary issue, or a retry after a Flint review or restriction (see billing_hold). Null
     * when no automatic retry is scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_retry_at.anyOf[2] (Value): null.
     * previous_attributes.open_renewal_order_id (Optional): string or null. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists.
     * previous_attributes.open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.open_renewal_order_id.anyOf[2]
     * (Value): null. previous_attributes.outstanding_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Unpaid balance of the failed renewal order, including
     * tax, shipping and discounts, after payments and credits. Present only while status is
     * past_due and a positive balance remains. previous_attributes.outstanding_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.outstanding_money.anyOf[2] (Value): null.
     * previous_attributes.pause_reason (Optional): string or null. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[1] (Value): string. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[2] (Value): null. previous_attributes.paused_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.paused_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.paused_at.anyOf[2] (Value): null.
     * previous_attributes.paused_delivery_hold (Optional): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that expired
     * and paused the subscription. Null when no stored expiry reason exists, including a manual
     * pause during an active hold, or the subscription is no longer paused for delivery action.
     * previous_attributes.paused_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes}.
     * previous_attributes.paused_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The payment link that
     * started this subscription, when there was one. previous_attributes.payment_link_id.anyOf[1]
     * (Value): string. The payment link that started this subscription, when there was one.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_method (Optional): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_method`; `null` when expanded and there is no related payment method.
     * previous_attributes.payment_method.anyOf[1] (Value): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes}. previous_attributes.payment_method.anyOf[2]
     * (Value): null. previous_attributes.payment_method_due_at (Optional): string or null. First
     * charge boundary while no card is bound: the later of trial_end_at and next_billing_at during
     * a trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. previous_attributes.payment_method_due_at.anyOf[1] (Value): string. First charge
     * boundary while no card is bound: the later of trial_end_at and next_billing_at during a
     * trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.payment_method_due_at.anyOf[2] (Value): null.
     * previous_attributes.payment_method_id (Optional): string or null. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". previous_attributes.payment_method_id.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The active platform fee rule for the
     * subscription. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Recurring promotions applying to the next
     * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
     * apply; signup-only and exhausted promotions are excluded.
     * previous_attributes.promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next charged
     * cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none apply;
     * signup-only and exhausted promotions are excluded. previous_attributes.promotions.anyOf[1][]
     * (Value): {@link SubscriptionPromotionPreviousAttributes}.
     * previous_attributes.promotions.anyOf[2] (Value): null.
     * previous_attributes.prorate_first_period (Optional): boolean or null. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[1] (Value): boolean. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[2] (Value): null.
     * previous_attributes.recurring_subtotal_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. What one billing period's items cost before
     * discounts, shipping, and tax: each line's price with modifiers, times quantity. It changes
     * when items, quantity, or the plan change; editing the plan doesn't change it. For the next
     * charge, use a subscription preview in next_renewal mode. `null` when a cancellation succeeds
     * but Flint couldn't load the billing snapshot afterward, so the cancel response returns it as
     * null. Retrieve the subscription again to get it.
     * previous_attributes.recurring_subtotal_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.recurring_subtotal_money.anyOf[2]
     * (Value): null. previous_attributes.remaining_cycles (Optional): integer or null. Charges
     * left for a cycle limit, bounded by an earlier scheduled cancellation. Null when there is no
     * cycle limit or the subscription is canceled. previous_attributes.remaining_cycles.anyOf[1]
     * (Value): integer. Charges left for a cycle limit, bounded by an earlier scheduled
     * cancellation. Null when there is no cycle limit or the subscription is canceled. Format:
     * uint64. minimum: 0. previous_attributes.remaining_cycles.anyOf[2] (Value): null.
     * previous_attributes.remaining_prepaid_deliveries (Optional): integer or null. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. previous_attributes.remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. Format: int32. minimum: 0. maximum: 23.
     * previous_attributes.remaining_prepaid_deliveries.anyOf[2] (Value): null.
     * previous_attributes.resume_requested_at (Optional): string or null. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending.
     * previous_attributes.resume_requested_at.anyOf[1] (Value): string. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.resume_requested_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_cancel_at (Optional): string or null. When the scheduled
     * cancellation takes effect. This is trial_end_at while trialing, current_period_end_at while
     * active, or the automatic retry date that the cancellation replaced while past_due. Paid
     * deliveries extend it to the last paid delivery when it is later. Null when
     * cancel_at_period_end is false or no cancellation time is available.
     * previous_attributes.scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled
     * cancellation takes effect. This is trial_end_at while trialing, current_period_end_at while
     * active, or the automatic retry date that the cancellation replaced while past_due. Paid
     * deliveries extend it to the last paid delivery when it is later. Null when
     * cancel_at_period_end is false or no cancellation time is available. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.scheduled_cancel_at.anyOf[2] (Value):
     * null. previous_attributes.scheduled_plan_change (Optional): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the next
     * charged renewal. Null when no plan change is scheduled. Cancel with scheduled_plan_change:
     * null on PATCH; replace through change-plan.
     * previous_attributes.scheduled_plan_change.anyOf[1] (Value): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes}.
     * previous_attributes.scheduled_plan_change.anyOf[2] (Value): null.
     * previous_attributes.scheduled_promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle is
     * after the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
     * are scheduled. previous_attributes.scheduled_promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after the
     * next charged cycle, completed_cycles + 1. Always present; empty when no promotions are
     * scheduled. previous_attributes.scheduled_promotions.anyOf[1][] (Value): {@link
     * SubscriptionPromotionPreviousAttributes}. previous_attributes.scheduled_promotions.anyOf[2]
     * (Value): null. previous_attributes.scheduled_resume_at (Optional): string or null. When a
     * pause with a length (pause_duration_cycles) resumes on its own: that many delivery intervals
     * after paused_at on a prepaid subscription, or billing intervals otherwise. Null when the
     * subscription is not paused or the pause has no length, such as a pause until you resume it
     * or the pause Flint starts when a delivery hold runs out.
     * previous_attributes.scheduled_resume_at.anyOf[1] (Value): string. When a pause with a length
     * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at on
     * a prepaid subscription, or billing intervals otherwise. Null when the subscription is not
     * paused or the pause has no length, such as a pause until you resume it or the pause Flint
     * starts when a delivery hold runs out. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_resume_at.anyOf[2] (Value): null.
     * previous_attributes.service_location (Optional): {@link
     * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
     * credential that doesn't act for the customer the buyer verified.
     * previous_attributes.service_location.anyOf[1] (Value): {@link
     * SubscriptionServiceLocationPreviousAttributes}.
     * previous_attributes.service_location.anyOf[2] (Value): null. previous_attributes.starts_at
     * (Optional): string or null. When a scheduled start's first billing period begins. Present
     * only until that first payment succeeds. previous_attributes.starts_at.anyOf[1] (Value):
     * string. When a scheduled start's first billing period begins. Present only until that first
     * payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.starts_at.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Where the subscription is in its lifecycle. Each value says what it means.
     * Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
     * "scheduled". previous_attributes.status.anyOf[1] (Value): string. Where the subscription is
     * in its lifecycle. Each value says what it means. Value enum: "trialing", "active", "paused",
     * "past_due", "canceled", "incomplete", "scheduled". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.subscription_id (Optional): string or null. Stable
     * identifier of the subscription. previous_attributes.subscription_id.anyOf[1] (Value):
     * string. Stable identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
     * includes `subscription_plan`; `null` when expanded and there is no related subscription
     * plan. previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. Subscription plan ID.
     * Omitted when terms_type is subscription_offer.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. Subscription plan ID.
     * Omitted when terms_type is subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     * previous_attributes.subscription_plan_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Merchant actions
     * allowed by the subscription's state. A route can still refuse a listed action for a
     * transient reason, such as a renewal already in progress, with its own error. Always present
     * with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew",
     * "change_plan", "change_quantity". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Merchant actions allowed by the subscription's state. A route can still
     * refuse a listed action for a transient reason, such as a renewal already in progress, with
     * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
     * "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "cancel",
     * "pause", "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.tax
     * (Optional): {@link SubscriptionTaxPreviousAttributes} or null. The tax the subscription's
     * renewal, setup fee and plan change orders use. `null` when they follow `tax.default_enabled`
     * and `tax.default_calculation` from your settings. Returned only to merchant credentials;
     * omitted for buyer credentials. Always present with merchant credentials.
     * previous_attributes.tax.anyOf[1] (Value): {@link SubscriptionTaxPreviousAttributes}.
     * previous_attributes.tax.anyOf[2] (Value): null. previous_attributes.terms_type (Optional):
     * string or null. Terms come from the subscription plan in subscription_plan_id, or from
     * subscription offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[1] (Value):
     * string. Terms come from the subscription plan in subscription_plan_id, or from subscription
     * offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[2] (Value):
     * null. previous_attributes.test_clock_id (Optional): string or null. ID of the test clock the
     * subscription's customer was created on. The subscription bills at the clock's time. Present
     * only when the customer is on a test clock. Included only in merchant responses and omitted
     * from buyer responses. previous_attributes.test_clock_id.anyOf[1] (Value): string. ID of the
     * test clock the subscription's customer was created on. The subscription bills at the clock's
     * time. Present only when the customer is on a test clock. Included only in merchant responses
     * and omitted from buyer responses. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     * previous_attributes.test_clock_id.anyOf[2] (Value): null. previous_attributes.trial_end_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.trial_end_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.trial_end_at.anyOf[2] (Value): null.
     * previous_attributes.upcoming_delivery_hold (Optional): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for the
     * next renewal at renewal_at. Mutually exclusive with delivery_hold.
     * previous_attributes.upcoming_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes}.
     * previous_attributes.upcoming_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Goes up with every change to
     * the subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Goes up with every change to the
     * subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /** The resource snapshot, without expansions. Webhooks omit no additional fields. */
        "object": WebhookSubscription;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. billing_anchor_day (Optional): integer or null.
         * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
         * schedules. billing_anchor_day.anyOf[1] (Value): integer. UTC day of the month used for
         * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
         * minimum: 1. maximum: 31. billing_anchor_day.anyOf[2] (Value): null. billing_hold
         * (Optional): {@link SubscriptionBillingHoldPreviousAttributes} or null. Why billing is
         * delayed, and since when. Not a card decline: payment recovery hasn't started. When Flint
         * retries on its own, next_retry_at holds the time. A short automatic retry after a
         * temporary issue is not a billing hold: the subscription keeps its status, with
         * next_retry_at set. Cleared when billing succeeds, the schedule is replaced, the
         * subscription is paused or canceled, or a card decline starts payment recovery.
         * Customer-session responses use a separate billing_hold shape with a buyer-safe reason.
         * billing_hold.anyOf[1] (Value): {@link SubscriptionBillingHoldPreviousAttributes}.
         * billing_hold.anyOf[2] (Value): null. billing_interval (Optional): string or null. How
         * often the subscription bills now. Read with billing_interval_count: monthly with a count
         * of 3 bills quarterly. A change applies from the next renewal that has not been paid;
         * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
         * billing_interval.anyOf[1] (Value): string. How often the subscription bills now. Read
         * with billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
         * from the next renewal that has not been paid; next_billing_at does not move. Value enum:
         * "daily", "weekly", "monthly", "yearly". billing_interval.anyOf[2] (Value): null.
         * billing_interval_count (Optional): integer or null. Number of billing_interval units
         * between charges. Changes with billing_interval. billing_interval_count.anyOf[1] (Value):
         * integer. Number of billing_interval units between charges. Changes with
         * billing_interval. Format: int32. billing_interval_count.anyOf[2] (Value): null.
         * billing_interval_options (Optional): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs
         * the subscription can switch to. For a subscription on a plan, they follow the plan's
         * current billing_interval_options. A subscription that came from an offer keeps the pairs
         * the offer had at signup. Prices of lines that ship are per delivery. Each option charges
         * for all deliveries in its period. Changing the interval does not change the per-delivery
         * price. billing_interval_options.anyOf[1] (Value): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
         * subscription can switch to. For a subscription on a plan, they follow the plan's current
         * billing_interval_options. A subscription that came from an offer keeps the pairs the
         * offer had at signup. Prices of lines that ship are per delivery. Each option charges for
         * all deliveries in its period. Changing the interval does not change the per-delivery
         * price. maxItems: 12. uniqueItems: true. billing_interval_options.anyOf[1][] (Value):
         * {@link SubscriptionIntervalOptionPreviousAttributes}. billing_interval_options.anyOf[2]
         * (Value): null. billing_schedule_owner (Optional): string or null. Who supplies billing
         * dates: flint advances the schedule after each paid renewal; external uses dates you
         * supply. Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}.
         * Value enum: "flint", "external". billing_schedule_owner.anyOf[1] (Value): string. Who
         * supplies billing dates: flint advances the schedule after each paid renewal; external
         * uses dates you supply. Change it with billing_schedule on PATCH
         * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
         * billing_schedule_owner.anyOf[2] (Value): null. billing_schedule_waiting_started_at
         * (Optional): string or null. RFC3339 timestamp.
         * billing_schedule_waiting_started_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". billing_schedule_waiting_started_at.anyOf[2]
         * (Value): null. cancel_at_period_end (Optional): boolean or null. True when the
         * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[1] (Value): boolean. True when the subscription is
         * scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[2] (Value): null. canceled_at (Optional): string or
         * null. RFC3339 timestamp. canceled_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". canceled_at.anyOf[2] (Value): null.
         * cancellation_details (Optional): {@link
         * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when,
         * and why. Present once a cancellation is requested, whether it takes effect at the end of
         * the billing period or right away. Omitted when no one asked, and removed when a
         * scheduled cancellation is undone. See cancellation_reason for voluntary and
         * payment-related cancellations. cancellation_details.anyOf[1] (Value): {@link
         * SubscriptionCancellationDetailsPreviousAttributes}. cancellation_details.anyOf[2]
         * (Value): null. cancellation_reason (Optional): string or null. Why the subscription is
         * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
         * refund fully refunds the signup order, end_after_reached when the automatic ending
         * agreement is reached, cancellation_details.requested_by when recorded, payment_failed
         * for other canceled subscriptions without a requester, and other for a scheduled
         * cancellation without a requester. Omitted otherwise. Value enum: "buyer", "merchant",
         * "integration", "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[1] (Value): string. Why the subscription is canceled or
         * scheduled to cancel. Uses signup_order_refunded when an automatic inventory refund fully
         * refunds the signup order, end_after_reached when the automatic ending agreement is
         * reached, cancellation_details.requested_by when recorded, payment_failed for other
         * canceled subscriptions without a requester, and other for a scheduled cancellation
         * without a requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
         * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[2] (Value): null. checkout_session_id (Optional): string or
         * null. ID of the checkout session that created this subscription. Null when the
         * subscription was created directly or before Flint recorded this link.
         * checkout_session_id.anyOf[1] (Value): string. ID of the checkout session that created
         * this subscription. Null when the subscription was created directly or before Flint
         * recorded this link. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
         * checkout_session_id.anyOf[2] (Value): null. client_reference (Optional): string or null.
         * The signup order's client_reference, copied when Flint creates the subscription. Your
         * server sets this reference when it creates the checkout session or order. For checkout
         * started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. client_reference.anyOf[1] (Value):
         * string. The signup order's client_reference, copied when Flint creates the subscription.
         * Your server sets this reference when it creates the checkout session or order. For
         * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
         * client_reference.anyOf[2] (Value): null. completed_cycles (Optional): integer or null.
         * Billing cycles charged so far, including cycles imported with
         * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is this
         * number plus one. completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
         * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
         * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
         * completed_cycles.anyOf[2] (Value): null. contract_end_at (Optional): string or null.
         * When the recorded contract term ends. Does not move when the subscription pauses or
         * changes plan. Flint does not stop the buyer from canceling earlier.
         * contract_end_at.anyOf[1] (Value): string. When the recorded contract term ends. Does not
         * move when the subscription pauses or changes plan. Flint does not stop the buyer from
         * canceling earlier. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * contract_end_at.anyOf[2] (Value): null. contract_start_at (Optional): string or null.
         * When the recorded contract term started. Does not move when the subscription pauses or
         * changes plan. contract_start_at.anyOf[1] (Value): string. When the recorded contract
         * term started. Does not move when the subscription pauses or changes plan. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". contract_start_at.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. current_period_end_at (Optional): string or null.
         * RFC3339 timestamp. current_period_end_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". current_period_end_at.anyOf[2]
         * (Value): null. current_period_start_at (Optional): string or null. RFC3339 timestamp.
         * current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". current_period_start_at.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The customer
         * this subscription bills. customer_id.anyOf[1] (Value): string. The customer this
         * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2]
         * (Value): null. deliveries_per_period (Optional): integer or null. Deliveries paid for by
         * one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices
         * of lines that ship are per delivery. deliveries_per_period.anyOf[1] (Value): integer.
         * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
         * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
         * maximum: 24. deliveries_per_period.anyOf[2] (Value): null. delivery (Optional): {@link
         * SubscriptionDeliveryPreviousAttributes} or null. Saved delivery preference with the
         * current delivery method display. Write responses use the same display as GET: fixed
         * shipping reflects the current method configuration, and quoted shipping shows the last
         * paid shipping amount when available. delivery.anyOf[1] (Value): {@link
         * SubscriptionDeliveryPreviousAttributes}. delivery.anyOf[2] (Value): null. delivery_hold
         * (Optional): {@link SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery
         * issue that blocks collection. Mutually exclusive with upcoming_delivery_hold.
         * delivery_hold.anyOf[1] (Value): {@link SubscriptionDeliveryHoldPreviousAttributes}.
         * delivery_hold.anyOf[2] (Value): null. delivery_interval (Optional): string or null.
         * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set;
         * one delivery is made per billing period. Value enum: "daily", "weekly", "monthly",
         * "yearly", null. delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
         * the plan. Null when no separate delivery cadence is set; one delivery is made per
         * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
         * delivery_interval.anyOf[2] (Value): null. delivery_interval_count (Optional): integer or
         * null. Number of delivery intervals between deliveries. Null when no separate delivery
         * cadence is set. delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
         * intervals between deliveries. Null when no separate delivery cadence is set. Format:
         * int32. minimum: 1. delivery_interval_count.anyOf[2] (Value): null.
         * early_termination_fee_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * The fee in the recorded contract terms. Present whenever those terms include a fee. It
         * applies only to a cancellation before contract_end_at. Flint never charges it. Later
         * plan changes do not change this fee. early_termination_fee_money.anyOf[1] (Value):
         * {@link MoneyValuePreviousAttributes}. early_termination_fee_money.anyOf[2] (Value):
         * null. end_after (Optional): ({@link SubscriptionEndAfterPreviousAttributes} or null) or
         * null. Recorded automatic end condition. Null when no automatic end is set. Cycles count
         * charged billing periods, including imported completed_cycles. Pauses and skips do not
         * use cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
         * the end date, and cancellation waits for the last remaining delivery. Skipping defers a
         * delivery without consuming its entitlement. Ending never refunds. end_after.anyOf[1]
         * (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic
         * end condition. Null when no automatic end is set. Cycles count charged billing periods,
         * including imported completed_cycles. Pauses and skips do not use cycles. Already-paid
         * prepaid deliveries continue on their shifted dates, even beyond the end date, and
         * cancellation waits for the last remaining delivery. Skipping defers a delivery without
         * consuming its entitlement. Ending never refunds. end_after.anyOf[1].anyOf[1] (Value):
         * {@link SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end
         * condition, measured by charged billing cycles or a saved local calendar date.
         * end_after.anyOf[1].anyOf[2] (Value): null. end_after.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Projected end under the current schedule and committed plan
         * changes, including an earlier scheduled cancellation. A date limit preserves
         * already-paid entitlement without requiring a future charge schedule. A reached cycle
         * limit uses the last paid period end, or current_period_end_at when no paid history
         * exists; that fallback includes any skip or pause extension. A cycle limit with cycles
         * left needs a future charge schedule unless a known scheduled cancellation determines the
         * end. Paid deliveries extend the end to the last paid delivery when it is later. An
         * indefinite pause with paid deliveries owed makes the end unknown. Null when the end
         * cannot be determined or the subscription is canceled. expires_at.anyOf[1] (Value):
         * string. Projected end under the current schedule and committed plan changes, including
         * an earlier scheduled cancellation. A date limit preserves already-paid entitlement
         * without requiring a future charge schedule. A reached cycle limit uses the last paid
         * period end, or current_period_end_at when no paid history exists; that fallback includes
         * any skip or pause extension. A cycle limit with cycles left needs a future charge
         * schedule unless a known scheduled cancellation determines the end. Paid deliveries
         * extend the end to the last paid delivery when it is later. An indefinite pause with paid
         * deliveries owed makes the end unknown. Null when the end cannot be determined or the
         * subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at.anyOf[2] (Value): null. external_reference_id (Optional): string or null.
         * Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. gift_recipient (Optional): {@link
         * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this
         * is a gift subscription. customer_id stays the purchaser. Flint clears it when the
         * subscription ends and when the purchaser's data is erased. Null when the subscription
         * isn't a gift. gift_recipient.anyOf[1] (Value): {@link
         * SubscriptionGiftRecipientPreviousAttributes}. gift_recipient.anyOf[2] (Value): null.
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[2] (Value): null. inventory_wait (Optional): {@link
         * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery
         * waiting for stock. Buyers receive only started_at. inventory_wait.anyOf[1] (Value):
         * {@link SubscriptionInventoryWaitPreviousAttributes}. inventory_wait.anyOf[2] (Value):
         * null. is_awaiting_billing_schedule (Optional): boolean or null. True while an active or
         * trialing subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an active or trialing
         * subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[2] (Value): null. last_payment_error (Optional):
         * {@link PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure
         * while past_due. Omitted when the failed payment used a previous saved card. Buyer
         * responses omit merchant remediation and sensitive decline signals.
         * last_payment_error.anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
         * last_payment_error.anyOf[2] (Value): null. line_items (Optional): Array of {@link
         * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do
         * not change it. Adding, changing or swapping a line takes that variant's current catalog
         * price, which then stays until the line changes again. line_items.anyOf[1] (Value): Array
         * of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits
         * do not change it. Adding, changing or swapping a line takes that variant's current
         * catalog price, which then stays until the line changes again. line_items.anyOf[1][]
         * (Value): {@link SubscriptionLineItemPreviousAttributes}. line_items.anyOf[2] (Value):
         * null. merchant_id (Optional): string or null. ID of the merchant this resource belongs
         * to. merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. missed_billing_at (Optional): string or
         * null. The billing date whose payment failed, as an RFC3339 timestamp. Present only while
         * status is past_due. missed_billing_at.anyOf[1] (Value): string. The billing date whose
         * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". missed_billing_at.anyOf[2] (Value): null.
         * next_billing_at (Optional): string or null. When Flint next starts a scheduled renewal
         * charge, as an RFC3339 timestamp. Present only while a trialing or active subscription
         * has a billing date and isn't set to cancel at the end of its period. Absent when no
         * renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a
         * paused subscription resumes at scheduled_resume_at, a past_due one reports the failed
         * billing date in missed_billing_at and retries at next_retry_at, an incomplete one
         * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends
         * at scheduled_cancel_at, and an external schedule awaiting a date reports
         * is_awaiting_billing_schedule. next_billing_at.anyOf[1] (Value): string. When Flint next
         * starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
         * trialing or active subscription has a billing date and isn't set to cancel at the end of
         * its period. Absent when no renewal is scheduled: a subscription in its final billing
         * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
         * past_due one reports the failed billing date in missed_billing_at and retries at
         * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at
         * starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule
         * awaiting a date reports is_awaiting_billing_schedule. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_billing_at.anyOf[2] (Value): null. next_delivery_at
         * (Optional): string or null. When the next prepaid delivery order is due, shifted by a
         * timed pause. Null when the subscription has an indefinite pause, no delivery is
         * scheduled, or the subscription is canceled. next_delivery_at.anyOf[1] (Value): string.
         * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
         * subscription has an indefinite pause, no delivery is scheduled, or the subscription is
         * canceled. Format: date-time. Example: "2026-08-02T16:00:00Z". next_delivery_at.anyOf[2]
         * (Value): null. next_retry_at (Optional): string or null. When Flint next retries billing
         * automatically: a failed payment's retry, a first payment's retry, a short retry after a
         * temporary issue, or a retry after a Flint review or restriction (see billing_hold). Null
         * when no automatic retry is scheduled. next_retry_at.anyOf[1] (Value): string. When Flint
         * next retries billing automatically: a failed payment's retry, a first payment's retry, a
         * short retry after a temporary issue, or a retry after a Flint review or restriction (see
         * billing_hold). Null when no automatic retry is scheduled. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_retry_at.anyOf[2] (Value): null. open_renewal_order_id
         * (Optional): string or null. ID of the latest paid subscription order whose shipment has
         * not been dispatched, including a signup order created by subscription billing. The order
         * keeps its committed delivery destination after preference changes and cancellation.
         * Absent when no such order exists. open_renewal_order_id.anyOf[1] (Value): string. ID of
         * the latest paid subscription order whose shipment has not been dispatched, including a
         * signup order created by subscription billing. The order keeps its committed delivery
         * destination after preference changes and cancellation. Absent when no such order exists.
         * Example: "ord_01KEZF7C0054GQKJ142A8X367A". open_renewal_order_id.anyOf[2] (Value): null.
         * outstanding_money (Optional): {@link MoneyValuePreviousAttributes} or null. Unpaid
         * balance of the failed renewal order, including tax, shipping and discounts, after
         * payments and credits. Present only while status is past_due and a positive balance
         * remains. outstanding_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * outstanding_money.anyOf[2] (Value): null. pause_reason (Optional): string or null. Why
         * the subscription is paused: merchant for a pause made with your API key or dashboard,
         * buyer for the buyer's own pause, delivery_action_required for a pause during or after a
         * delivery hold, and payment_failed when renewal payment retries ran out and your dunning
         * settings pause the subscription. Omitted when the subscription is not paused. Value
         * enum: "buyer", "delivery_action_required", "merchant", "payment_failed".
         * pause_reason.anyOf[1] (Value): string. Why the subscription is paused: merchant for a
         * pause made with your API key or dashboard, buyer for the buyer's own pause,
         * delivery_action_required for a pause during or after a delivery hold, and payment_failed
         * when renewal payment retries ran out and your dunning settings pause the subscription.
         * Omitted when the subscription is not paused. Value enum: "buyer",
         * "delivery_action_required", "merchant", "payment_failed". pause_reason.anyOf[2] (Value):
         * null. paused_at (Optional): string or null. RFC3339 timestamp. paused_at.anyOf[1]
         * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * paused_at.anyOf[2] (Value): null. paused_delivery_hold (Optional): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that
         * expired and paused the subscription. Null when no stored expiry reason exists, including
         * a manual pause during an active hold, or the subscription is no longer paused for
         * delivery action. paused_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes}. paused_delivery_hold.anyOf[2]
         * (Value): null. payment_link_id (Optional): string or null. The payment link that started
         * this subscription, when there was one. payment_link_id.anyOf[1] (Value): string. The
         * payment link that started this subscription, when there was one. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_method
         * (Optional): {@link ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only
         * when `expand` includes `payment_method`; `null` when expanded and there is no related
         * payment method. payment_method.anyOf[1] (Value): {@link
         * ExpandedPaymentMethodSummaryPreviousAttributes}. payment_method.anyOf[2] (Value): null.
         * payment_method_due_at (Optional): string or null. First charge boundary while no card is
         * bound: the later of trial_end_at and next_billing_at during a trial, or the next billing
         * date for an imported period, even when that cycle's charge is zero. Recomputed when the
         * schedule changes. A trial still without a card at its boundary cancels without an order
         * or payment attempt. At that boundary, an imported subscription with a positive charge
         * that still has no card enters its normal dunning schedule without a payment attempt. For
         * an imported subscription, a zero charge completes the renewal without a card and the
         * deadline advances to the following boundary. Null when a card is bound, collection is
         * not scheduled (paused, canceled, or set to cancel at period end), an active or trialing
         * subscription is in its final end_after cycle, or an external schedule has no known
         * boundary. payment_method_due_at.anyOf[1] (Value): string. First charge boundary while no
         * card is bound: the later of trial_end_at and next_billing_at during a trial, or the next
         * billing date for an imported period, even when that cycle's charge is zero. Recomputed
         * when the schedule changes. A trial still without a card at its boundary cancels without
         * an order or payment attempt. At that boundary, an imported subscription with a positive
         * charge that still has no card enters its normal dunning schedule without a payment
         * attempt. For an imported subscription, a zero charge completes the renewal without a
         * card and the deadline advances to the following boundary. Null when a card is bound,
         * collection is not scheduled (paused, canceled, or set to cancel at period end), an
         * active or trialing subscription is in its final end_after cycle, or an external schedule
         * has no known boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * payment_method_due_at.anyOf[2] (Value): null. payment_method_id (Optional): string or
         * null. Saved payment method used for renewal charges. Null when no card is bound. Bind a
         * card to this subscription with PATCH; changing the customer's default alone does not
         * bind it. payment_method_id.anyOf[1] (Value): string. Saved payment method used for
         * renewal charges. Null when no card is bound. Bind a card to this subscription with
         * PATCH; changing the customer's default alone does not bind it. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". payment_method_id.anyOf[2] (Value): null.
         * platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes} or null. The
         * active platform fee rule for the subscription. platform_fee_rule.anyOf[1] (Value):
         * {@link PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null.
         * promotions (Optional): Array of {@link SubscriptionPromotionPreviousAttributes} or null.
         * Recurring promotions applying to the next charged cycle. Scheduled attachments are
         * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
         * promotions are excluded. promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
         * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
         * apply; signup-only and exhausted promotions are excluded. promotions.anyOf[1][] (Value):
         * {@link SubscriptionPromotionPreviousAttributes}. promotions.anyOf[2] (Value): null.
         * prorate_first_period (Optional): boolean or null. Whether this subscription was created
         * to prorate its first anchored paid period. Set at creation and never changes; starting
         * on the anchor day still bills a normal full period. prorate_first_period.anyOf[1]
         * (Value): boolean. Whether this subscription was created to prorate its first anchored
         * paid period. Set at creation and never changes; starting on the anchor day still bills a
         * normal full period. prorate_first_period.anyOf[2] (Value): null.
         * recurring_subtotal_money (Optional): {@link MoneyValuePreviousAttributes} or null. What
         * one billing period's items cost before discounts, shipping, and tax: each line's price
         * with modifiers, times quantity. It changes when items, quantity, or the plan change;
         * editing the plan doesn't change it. For the next charge, use a subscription preview in
         * next_renewal mode. `null` when a cancellation succeeds but Flint couldn't load the
         * billing snapshot afterward, so the cancel response returns it as null. Retrieve the
         * subscription again to get it. recurring_subtotal_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. recurring_subtotal_money.anyOf[2] (Value): null.
         * remaining_cycles (Optional): integer or null. Charges left for a cycle limit, bounded by
         * an earlier scheduled cancellation. Null when there is no cycle limit or the subscription
         * is canceled. remaining_cycles.anyOf[1] (Value): integer. Charges left for a cycle limit,
         * bounded by an earlier scheduled cancellation. Null when there is no cycle limit or the
         * subscription is canceled. Format: uint64. minimum: 0. remaining_cycles.anyOf[2] (Value):
         * null. remaining_prepaid_deliveries (Optional): integer or null. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. Format: int32. minimum: 0. maximum: 23. remaining_prepaid_deliveries.anyOf[2]
         * (Value): null. resume_requested_at (Optional): string or null. When Flint accepted a
         * pending resume request. Set only while paused with a resume Flint has not applied yet.
         * Clears when Flint resumes the subscription or refuses the request. `null` when the
         * subscription isn't paused or no resume request is pending. resume_requested_at.anyOf[1]
         * (Value): string. When Flint accepted a pending resume request. Set only while paused
         * with a resume Flint has not applied yet. Clears when Flint resumes the subscription or
         * refuses the request. `null` when the subscription isn't paused or no resume request is
         * pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * resume_requested_at.anyOf[2] (Value): null. scheduled_cancel_at (Optional): string or
         * null. When the scheduled cancellation takes effect. This is trial_end_at while trialing,
         * current_period_end_at while active, or the automatic retry date that the cancellation
         * replaced while past_due. Paid deliveries extend it to the last paid delivery when it is
         * later. Null when cancel_at_period_end is false or no cancellation time is available.
         * scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled cancellation takes
         * effect. This is trial_end_at while trialing, current_period_end_at while active, or the
         * automatic retry date that the cancellation replaced while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". scheduled_cancel_at.anyOf[2] (Value): null.
         * scheduled_plan_change (Optional): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the
         * next charged renewal. Null when no plan change is scheduled. Cancel with
         * scheduled_plan_change: null on PATCH; replace through change-plan.
         * scheduled_plan_change.anyOf[1] (Value): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes}. scheduled_plan_change.anyOf[2]
         * (Value): null. scheduled_promotions (Optional): Array of {@link
         * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle
         * is after the next charged cycle, completed_cycles + 1. Always present; empty when no
         * promotions are scheduled. scheduled_promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after
         * the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
         * are scheduled. scheduled_promotions.anyOf[1][] (Value): {@link
         * SubscriptionPromotionPreviousAttributes}. scheduled_promotions.anyOf[2] (Value): null.
         * scheduled_resume_at (Optional): string or null. When a pause with a length
         * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at
         * on a prepaid subscription, or billing intervals otherwise. Null when the subscription is
         * not paused or the pause has no length, such as a pause until you resume it or the pause
         * Flint starts when a delivery hold runs out. scheduled_resume_at.anyOf[1] (Value):
         * string. When a pause with a length (pause_duration_cycles) resumes on its own: that many
         * delivery intervals after paused_at on a prepaid subscription, or billing intervals
         * otherwise. Null when the subscription is not paused or the pause has no length, such as
         * a pause until you resume it or the pause Flint starts when a delivery hold runs out.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". scheduled_resume_at.anyOf[2]
         * (Value): null. service_location (Optional): {@link
         * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
         * credential that doesn't act for the customer the buyer verified.
         * service_location.anyOf[1] (Value): {@link
         * SubscriptionServiceLocationPreviousAttributes}. service_location.anyOf[2] (Value): null.
         * starts_at (Optional): string or null. When a scheduled start's first billing period
         * begins. Present only until that first payment succeeds. starts_at.anyOf[1] (Value):
         * string. When a scheduled start's first billing period begins. Present only until that
         * first payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * starts_at.anyOf[2] (Value): null. status (Optional): string or null. Where the
         * subscription is in its lifecycle. Each value says what it means. Value enum: "trialing",
         * "active", "paused", "past_due", "canceled", "incomplete", "scheduled". status.anyOf[1]
         * (Value): string. Where the subscription is in its lifecycle. Each value says what it
         * means. Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
         * "scheduled". status.anyOf[2] (Value): null. subscription_id (Optional): string or null.
         * Stable identifier of the subscription. subscription_id.anyOf[1] (Value): string. Stable
         * identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
         * subscription_id.anyOf[2] (Value): null. subscription_plan (Optional): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. Subscription plan ID. Omitted
         * when terms_type is subscription_offer. subscription_plan_id.anyOf[1] (Value): string.
         * Subscription plan ID. Omitted when terms_type is subscription_offer. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Merchant actions allowed by the
         * subscription's state. A route can still refuse a listed action for a transient reason,
         * such as a renewal already in progress, with its own error. Always present with merchant
         * credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[1] (Value): Array of string. Merchant actions
         * allowed by the subscription's state. A route can still refuse a listed action for a
         * transient reason, such as a renewal already in progress, with its own error. Always
         * present with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle",
         * "renew", "change_plan", "change_quantity". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * SubscriptionTaxPreviousAttributes} or null. The tax the subscription's renewal, setup
         * fee and plan change orders use. `null` when they follow `tax.default_enabled` and
         * `tax.default_calculation` from your settings. Returned only to merchant credentials;
         * omitted for buyer credentials. Always present with merchant credentials. tax.anyOf[1]
         * (Value): {@link SubscriptionTaxPreviousAttributes}. tax.anyOf[2] (Value): null.
         * terms_type (Optional): string or null. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[1] (Value): string. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[2] (Value): null. test_clock_id (Optional): string or null. ID of the
         * test clock the subscription's customer was created on. The subscription bills at the
         * clock's time. Present only when the customer is on a test clock. Included only in
         * merchant responses and omitted from buyer responses. test_clock_id.anyOf[1] (Value):
         * string. ID of the test clock the subscription's customer was created on. The
         * subscription bills at the clock's time. Present only when the customer is on a test
         * clock. Included only in merchant responses and omitted from buyer responses. Example:
         * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". test_clock_id.anyOf[2] (Value): null. trial_end_at
         * (Optional): string or null. RFC3339 timestamp. trial_end_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * trial_end_at.anyOf[2] (Value): null. upcoming_delivery_hold (Optional): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for
         * the next renewal at renewal_at. Mutually exclusive with delivery_hold.
         * upcoming_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. upcoming_delivery_hold.anyOf[2]
         * (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional): integer
         * or null. Goes up with every change to the subscription, including renewals and other
         * changes Flint makes. Send it as `expected_version` to apply an update only if nothing
         * changed. version.anyOf[1] (Value): integer. Goes up with every change to the
         * subscription, including renewals and other changes Flint makes. Send it as
         * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum:
         * 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * UTC day of the month used for monthly and yearly billing. Applies only to
             * Flint-owned schedules. anyOf[1] (Value): integer. UTC day of the month used for
             * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
             * minimum: 1. maximum: 31. anyOf[2] (Value): null.
             */
            "billing_anchor_day"?: ((number) | (null));
            /**
             * Why billing is delayed, and since when. Not a card decline: payment recovery hasn't
             * started. When Flint retries on its own, next_retry_at holds the time. A short
             * automatic retry after a temporary issue is not a billing hold: the subscription
             * keeps its status, with next_retry_at set. Cleared when billing succeeds, the
             * schedule is replaced, the subscription is paused or canceled, or a card decline
             * starts payment recovery. Customer-session responses use a separate billing_hold
             * shape with a buyer-safe reason. anyOf[1] (Value): {@link
             * SubscriptionBillingHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            /**
             * How often the subscription bills now. Read with billing_interval_count: monthly with
             * a count of 3 bills quarterly. A change applies from the next renewal that has not
             * been paid; next_billing_at does not move. Value enum: "daily", "weekly", "monthly",
             * "yearly". anyOf[1] (Value): string. How often the subscription bills now. Read with
             * billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
             * from the next renewal that has not been paid; next_billing_at does not move. Value
             * enum: "daily", "weekly", "monthly", "yearly". anyOf[2] (Value): null.
             */
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            /**
             * Number of billing_interval units between charges. Changes with billing_interval.
             * anyOf[1] (Value): integer. Number of billing_interval units between charges. Changes
             * with billing_interval. Format: int32. anyOf[2] (Value): null.
             */
            "billing_interval_count"?: ((number) | (null));
            /**
             * Billing interval and count pairs the subscription can switch to. For a subscription
             * on a plan, they follow the plan's current billing_interval_options. A subscription
             * that came from an offer keeps the pairs the offer had at signup. Prices of lines
             * that ship are per delivery. Each option charges for all deliveries in its period.
             * Changing the interval does not change the per-delivery price. anyOf[1] (Value):
             * Array of {@link SubscriptionIntervalOptionPreviousAttributes}. Billing interval and
             * count pairs the subscription can switch to. For a subscription on a plan, they
             * follow the plan's current billing_interval_options. A subscription that came from an
             * offer keeps the pairs the offer had at signup. Prices of lines that ship are per
             * delivery. Each option charges for all deliveries in its period. Changing the
             * interval does not change the per-delivery price. maxItems: 12. uniqueItems: true.
             * anyOf[1][] (Value): {@link SubscriptionIntervalOptionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            /**
             * Who supplies billing dates: flint advances the schedule after each paid renewal;
             * external uses dates you supply. Change it with billing_schedule on PATCH
             * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[1]
             * (Value): string. Who supplies billing dates: flint advances the schedule after each
             * paid renewal; external uses dates you supply. Change it with billing_schedule on
             * PATCH /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[2]
             * (Value): null.
             */
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            /**
             * True when the subscription is scheduled to cancel at scheduled_cancel_at. Schedule
             * with POST /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and
             * cancel_at_period_end false. anyOf[1] (Value): boolean. True when the subscription is
             * scheduled to cancel at scheduled_cancel_at. Schedule with POST
             * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
             * false. anyOf[2] (Value): null.
             */
            "cancel_at_period_end"?: ((boolean) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "canceled_at"?: ((string) | (null));
            /**
             * Who asked to cancel, when, and why. Present once a cancellation is requested,
             * whether it takes effect at the end of the billing period or right away. Omitted when
             * no one asked, and removed when a scheduled cancellation is undone. See
             * cancellation_reason for voluntary and payment-related cancellations. anyOf[1]
             * (Value): {@link SubscriptionCancellationDetailsPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            /**
             * Why the subscription is canceled or scheduled to cancel. Uses signup_order_refunded
             * when an automatic inventory refund fully refunds the signup order, end_after_reached
             * when the automatic ending agreement is reached, cancellation_details.requested_by
             * when recorded, payment_failed for other canceled subscriptions without a requester,
             * and other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[1] (Value): string. Why the
             * subscription is canceled or scheduled to cancel. Uses signup_order_refunded when an
             * automatic inventory refund fully refunds the signup order, end_after_reached when
             * the automatic ending agreement is reached, cancellation_details.requested_by when
             * recorded, payment_failed for other canceled subscriptions without a requester, and
             * other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[2] (Value): null.
             */
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            /**
             * ID of the checkout session that created this subscription. Null when the
             * subscription was created directly or before Flint recorded this link. anyOf[1]
             * (Value): string. ID of the checkout session that created this subscription. Null
             * when the subscription was created directly or before Flint recorded this link.
             * Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_id"?: ((string) | (null));
            /**
             * The signup order's client_reference, copied when Flint creates the subscription.
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. anyOf[1] (Value): string. The
             * signup order's client_reference, copied when Flint creates the subscription. Your
             * server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * Billing cycles charged so far, including cycles imported with
             * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is
             * this number plus one. anyOf[1] (Value): integer. Billing cycles charged so far,
             * including cycles imported with `billing_start.completed_cycles`. The next renewal
             * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "completed_cycles"?: ((number) | (null));
            /**
             * When the recorded contract term ends. Does not move when the subscription pauses or
             * changes plan. Flint does not stop the buyer from canceling earlier. anyOf[1]
             * (Value): string. When the recorded contract term ends. Does not move when the
             * subscription pauses or changes plan. Flint does not stop the buyer from canceling
             * earlier. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_end_at"?: ((string) | (null));
            /**
             * When the recorded contract term started. Does not move when the subscription pauses
             * or changes plan. anyOf[1] (Value): string. When the recorded contract term started.
             * Does not move when the subscription pauses or changes plan. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_start_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_end_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_start_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The customer this subscription bills. anyOf[1] (Value): string. The customer this
             * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value):
             * null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Deliveries paid for by one billing period, from 1 to 24. One when no separate
             * delivery cadence is set. Prices of lines that ship are per delivery. anyOf[1]
             * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when
             * no separate delivery cadence is set. Prices of lines that ship are per delivery.
             * Format: int32. minimum: 1. maximum: 24. anyOf[2] (Value): null.
             */
            "deliveries_per_period"?: ((number) | (null));
            /**
             * Saved delivery preference with the current delivery method display. Write responses
             * use the same display as GET: fixed shipping reflects the current method
             * configuration, and quoted shipping shows the last paid shipping amount when
             * available. anyOf[1] (Value): {@link SubscriptionDeliveryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            /**
             * Current delivery issue that blocks collection. Mutually exclusive with
             * upcoming_delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            /**
             * Delivery cadence frozen from the plan. Null when no separate delivery cadence is
             * set; one delivery is made per billing period. Value enum: "daily", "weekly",
             * "monthly", "yearly", null. anyOf[1] (Value): string. Delivery cadence frozen from
             * the plan. Null when no separate delivery cadence is set; one delivery is made per
             * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null. anyOf[2]
             * (Value): null.
             */
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            /**
             * Number of delivery intervals between deliveries. Null when no separate delivery
             * cadence is set. anyOf[1] (Value): integer. Number of delivery intervals between
             * deliveries. Null when no separate delivery cadence is set. Format: int32. minimum:
             * 1. anyOf[2] (Value): null.
             */
            "delivery_interval_count"?: ((number) | (null));
            /**
             * The fee in the recorded contract terms. Present whenever those terms include a fee.
             * It applies only to a cancellation before contract_end_at. Flint never charges it.
             * Later plan changes do not change this fee. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Recorded automatic end condition. Null when no automatic end is set. Cycles count
             * charged billing periods, including imported completed_cycles. Pauses and skips do
             * not use cycles. Already-paid prepaid deliveries continue on their shifted dates,
             * even beyond the end date, and cancellation waits for the last remaining delivery.
             * Skipping defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1] (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded
             * automatic end condition. Null when no automatic end is set. Cycles count charged
             * billing periods, including imported completed_cycles. Pauses and skips do not use
             * cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
             * the end date, and cancellation waits for the last remaining delivery. Skipping
             * defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1].anyOf[1] (Value): {@link SubscriptionEndAfterPreviousAttributes}. The
             * subscription's automatic end condition, measured by charged billing cycles or a
             * saved local calendar date. anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            /**
             * Projected end under the current schedule and committed plan changes, including an
             * earlier scheduled cancellation. A date limit preserves already-paid entitlement
             * without requiring a future charge schedule. A reached cycle limit uses the last paid
             * period end, or current_period_end_at when no paid history exists; that fallback
             * includes any skip or pause extension. A cycle limit with cycles left needs a future
             * charge schedule unless a known scheduled cancellation determines the end. Paid
             * deliveries extend the end to the last paid delivery when it is later. An indefinite
             * pause with paid deliveries owed makes the end unknown. Null when the end cannot be
             * determined or the subscription is canceled. anyOf[1] (Value): string. Projected end
             * under the current schedule and committed plan changes, including an earlier
             * scheduled cancellation. A date limit preserves already-paid entitlement without
             * requiring a future charge schedule. A reached cycle limit uses the last paid period
             * end, or current_period_end_at when no paid history exists; that fallback includes
             * any skip or pause extension. A cycle limit with cycles left needs a future charge
             * schedule unless a known scheduled cancellation determines the end. Paid deliveries
             * extend the end to the last paid delivery when it is later. An indefinite pause with
             * paid deliveries owed makes the end unknown. Null when the end cannot be determined
             * or the subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Who receives the gift, when this is a gift subscription. customer_id stays the
             * purchaser. Flint clears it when the subscription ends and when the purchaser's data
             * is erased. Null when the subscription isn't a gift. anyOf[1] (Value): {@link
             * SubscriptionGiftRecipientPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Renewal or prepaid delivery waiting for stock. Buyers receive only started_at.
             * anyOf[1] (Value): {@link SubscriptionInventoryWaitPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            /**
             * True while an active or trialing subscription on an external billing schedule has no
             * next billing date. anyOf[1] (Value): boolean. True while an active or trialing
             * subscription on an external billing schedule has no next billing date. anyOf[2]
             * (Value): null.
             */
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            /**
             * Latest renewal payment failure while past_due. Omitted when the failed payment used
             * a previous saved card. Buyer responses omit merchant remediation and sensitive
             * decline signals. anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * What each renewal bills. Plan edits do not change it. Adding, changing or swapping a
             * line takes that variant's current catalog price, which then stays until the line
             * changes again. anyOf[1] (Value): Array of {@link
             * SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits do not
             * change it. Adding, changing or swapping a line takes that variant's current catalog
             * price, which then stays until the line changes again. anyOf[1][] (Value): {@link
             * SubscriptionLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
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
             * The billing date whose payment failed, as an RFC3339 timestamp. Present only while
             * status is past_due. anyOf[1] (Value): string. The billing date whose payment failed,
             * as an RFC3339 timestamp. Present only while status is past_due. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "missed_billing_at"?: ((string) | (null));
            /**
             * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present
             * only while a trialing or active subscription has a billing date and isn't set to
             * cancel at the end of its period. Absent when no renewal is scheduled: a subscription
             * in its final billing cycle ends at expires_at, a paused subscription resumes at
             * scheduled_resume_at, a past_due one reports the failed billing date in
             * missed_billing_at and retries at next_retry_at, an incomplete one retries at
             * next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
             * scheduled_cancel_at, and an external schedule awaiting a date reports
             * is_awaiting_billing_schedule. anyOf[1] (Value): string. When Flint next starts a
             * scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or
             * active subscription has a billing date and isn't set to cancel at the end of its
             * period. Absent when no renewal is scheduled: a subscription in its final billing
             * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
             * past_due one reports the failed billing date in missed_billing_at and retries at
             * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins
             * at starts_at, one set to cancel ends at scheduled_cancel_at, and an external
             * schedule awaiting a date reports is_awaiting_billing_schedule. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_billing_at"?: ((string) | (null));
            /**
             * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
             * subscription has an indefinite pause, no delivery is scheduled, or the subscription
             * is canceled. anyOf[1] (Value): string. When the next prepaid delivery order is due,
             * shifted by a timed pause. Null when the subscription has an indefinite pause, no
             * delivery is scheduled, or the subscription is canceled. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_delivery_at"?: ((string) | (null));
            /**
             * When Flint next retries billing automatically: a failed payment's retry, a first
             * payment's retry, a short retry after a temporary issue, or a retry after a Flint
             * review or restriction (see billing_hold). Null when no automatic retry is scheduled.
             * anyOf[1] (Value): string. When Flint next retries billing automatically: a failed
             * payment's retry, a first payment's retry, a short retry after a temporary issue, or
             * a retry after a Flint review or restriction (see billing_hold). Null when no
             * automatic retry is scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "next_retry_at"?: ((string) | (null));
            /**
             * ID of the latest paid subscription order whose shipment has not been dispatched,
             * including a signup order created by subscription billing. The order keeps its
             * committed delivery destination after preference changes and cancellation. Absent
             * when no such order exists. anyOf[1] (Value): string. ID of the latest paid
             * subscription order whose shipment has not been dispatched, including a signup order
             * created by subscription billing. The order keeps its committed delivery destination
             * after preference changes and cancellation. Absent when no such order exists.
             * Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "open_renewal_order_id"?: ((string) | (null));
            /**
             * Unpaid balance of the failed renewal order, including tax, shipping and discounts,
             * after payments and credits. Present only while status is past_due and a positive
             * balance remains. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the subscription is paused: merchant for a pause made with your API key or
             * dashboard, buyer for the buyer's own pause, delivery_action_required for a pause
             * during or after a delivery hold, and payment_failed when renewal payment retries ran
             * out and your dunning settings pause the subscription. Omitted when the subscription
             * is not paused. Value enum: "buyer", "delivery_action_required", "merchant",
             * "payment_failed". anyOf[1] (Value): string. Why the subscription is paused: merchant
             * for a pause made with your API key or dashboard, buyer for the buyer's own pause,
             * delivery_action_required for a pause during or after a delivery hold, and
             * payment_failed when renewal payment retries ran out and your dunning settings pause
             * the subscription. Omitted when the subscription is not paused. Value enum: "buyer",
             * "delivery_action_required", "merchant", "payment_failed". anyOf[2] (Value): null.
             */
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paused_at"?: ((string) | (null));
            /**
             * The delivery hold that expired and paused the subscription. Null when no stored
             * expiry reason exists, including a manual pause during an active hold, or the
             * subscription is no longer paused for delivery action. anyOf[1] (Value): {@link
             * SubscriptionPausedDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            /**
             * The payment link that started this subscription, when there was one. anyOf[1]
             * (Value): string. The payment link that started this subscription, when there was
             * one. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `payment_method`; `null` when expanded and there
             * is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            /**
             * First charge boundary while no card is bound: the later of trial_end_at and
             * next_billing_at during a trial, or the next billing date for an imported period,
             * even when that cycle's charge is zero. Recomputed when the schedule changes. A trial
             * still without a card at its boundary cancels without an order or payment attempt. At
             * that boundary, an imported subscription with a positive charge that still has no
             * card enters its normal dunning schedule without a payment attempt. For an imported
             * subscription, a zero charge completes the renewal without a card and the deadline
             * advances to the following boundary. Null when a card is bound, collection is not
             * scheduled (paused, canceled, or set to cancel at period end), an active or trialing
             * subscription is in its final end_after cycle, or an external schedule has no known
             * boundary. anyOf[1] (Value): string. First charge boundary while no card is bound:
             * the later of trial_end_at and next_billing_at during a trial, or the next billing
             * date for an imported period, even when that cycle's charge is zero. Recomputed when
             * the schedule changes. A trial still without a card at its boundary cancels without
             * an order or payment attempt. At that boundary, an imported subscription with a
             * positive charge that still has no card enters its normal dunning schedule without a
             * payment attempt. For an imported subscription, a zero charge completes the renewal
             * without a card and the deadline advances to the following boundary. Null when a card
             * is bound, collection is not scheduled (paused, canceled, or set to cancel at period
             * end), an active or trialing subscription is in its final end_after cycle, or an
             * external schedule has no known boundary. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "payment_method_due_at"?: ((string) | (null));
            /**
             * Saved payment method used for renewal charges. Null when no card is bound. Bind a
             * card to this subscription with PATCH; changing the customer's default alone does not
             * bind it. anyOf[1] (Value): string. Saved payment method used for renewal charges.
             * Null when no card is bound. Bind a card to this subscription with PATCH; changing
             * the customer's default alone does not bind it. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * The active platform fee rule for the subscription. anyOf[1] (Value): {@link
             * PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Recurring promotions applying to the next charged cycle. Scheduled attachments are
             * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
             * promotions are excluded. anyOf[1] (Value): Array of {@link
             * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
             * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when
             * none apply; signup-only and exhausted promotions are excluded. anyOf[1][] (Value):
             * {@link SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * Whether this subscription was created to prorate its first anchored paid period. Set
             * at creation and never changes; starting on the anchor day still bills a normal full
             * period. anyOf[1] (Value): boolean. Whether this subscription was created to prorate
             * its first anchored paid period. Set at creation and never changes; starting on the
             * anchor day still bills a normal full period. anyOf[2] (Value): null.
             */
            "prorate_first_period"?: ((boolean) | (null));
            /**
             * What one billing period's items cost before discounts, shipping, and tax: each
             * line's price with modifiers, times quantity. It changes when items, quantity, or the
             * plan change; editing the plan doesn't change it. For the next charge, use a
             * subscription preview in next_renewal mode. `null` when a cancellation succeeds but
             * Flint couldn't load the billing snapshot afterward, so the cancel response returns
             * it as null. Retrieve the subscription again to get it. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Charges left for a cycle limit, bounded by an earlier scheduled cancellation. Null
             * when there is no cycle limit or the subscription is canceled. anyOf[1] (Value):
             * integer. Charges left for a cycle limit, bounded by an earlier scheduled
             * cancellation. Null when there is no cycle limit or the subscription is canceled.
             * Format: uint64. minimum: 0. anyOf[2] (Value): null.
             */
            "remaining_cycles"?: ((number) | (null));
            /**
             * Paid deliveries whose delivery order Flint hasn't created yet. A paid period starts
             * with deliveries_per_period minus one. When delivery_hold is present and this count
             * is positive, fixing delivery releases an already-paid delivery with shipping waived
             * and no new charge. A next_renewal preview still estimates the next paid billing
             * cycle. Skips, holds, and pauses consume none. Frozen on cancellation. An automatic
             * refund after customer deletion can cover prepaid deliveries from a charge Flint was
             * still recording when the subscription was canceled. anyOf[1] (Value): integer. Paid
             * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
             * deliveries_per_period minus one. When delivery_hold is present and this count is
             * positive, fixing delivery releases an already-paid delivery with shipping waived and
             * no new charge. A next_renewal preview still estimates the next paid billing cycle.
             * Skips, holds, and pauses consume none. Frozen on cancellation. An automatic refund
             * after customer deletion can cover prepaid deliveries from a charge Flint was still
             * recording when the subscription was canceled. Format: int32. minimum: 0. maximum:
             * 23. anyOf[2] (Value): null.
             */
            "remaining_prepaid_deliveries"?: ((number) | (null));
            /**
             * When Flint accepted a pending resume request. Set only while paused with a resume
             * Flint has not applied yet. Clears when Flint resumes the subscription or refuses the
             * request. `null` when the subscription isn't paused or no resume request is pending.
             * anyOf[1] (Value): string. When Flint accepted a pending resume request. Set only
             * while paused with a resume Flint has not applied yet. Clears when Flint resumes the
             * subscription or refuses the request. `null` when the subscription isn't paused or no
             * resume request is pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "resume_requested_at"?: ((string) | (null));
            /**
             * When the scheduled cancellation takes effect. This is trial_end_at while trialing,
             * current_period_end_at while active, or the automatic retry date that the
             * cancellation replaced while past_due. Paid deliveries extend it to the last paid
             * delivery when it is later. Null when cancel_at_period_end is false or no
             * cancellation time is available. anyOf[1] (Value): string. When the scheduled
             * cancellation takes effect. This is trial_end_at while trialing,
             * current_period_end_at while active, or the automatic retry date that the
             * cancellation replaced while past_due. Paid deliveries extend it to the last paid
             * delivery when it is later. Null when cancel_at_period_end is false or no
             * cancellation time is available. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "scheduled_cancel_at"?: ((string) | (null));
            /**
             * Frozen target terms for the next charged renewal. Null when no plan change is
             * scheduled. Cancel with scheduled_plan_change: null on PATCH; replace through
             * change-plan. anyOf[1] (Value): {@link
             * SubscriptionScheduledPlanChangePreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            /**
             * Attached promotions whose first_cycle is after the next charged cycle,
             * completed_cycles + 1. Always present; empty when no promotions are scheduled.
             * anyOf[1] (Value): Array of {@link SubscriptionPromotionPreviousAttributes}. Attached
             * promotions whose first_cycle is after the next charged cycle, completed_cycles + 1.
             * Always present; empty when no promotions are scheduled. anyOf[1][] (Value): {@link
             * SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * When a pause with a length (pause_duration_cycles) resumes on its own: that many
             * delivery intervals after paused_at on a prepaid subscription, or billing intervals
             * otherwise. Null when the subscription is not paused or the pause has no length, such
             * as a pause until you resume it or the pause Flint starts when a delivery hold runs
             * out. anyOf[1] (Value): string. When a pause with a length (pause_duration_cycles)
             * resumes on its own: that many delivery intervals after paused_at on a prepaid
             * subscription, or billing intervals otherwise. Null when the subscription is not
             * paused or the pause has no length, such as a pause until you resume it or the pause
             * Flint starts when a delivery hold runs out. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_resume_at"?: ((string) | (null));
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified. anyOf[1] (Value): {@link
             * SubscriptionServiceLocationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            /**
             * When a scheduled start's first billing period begins. Present only until that first
             * payment succeeds. anyOf[1] (Value): string. When a scheduled start's first billing
             * period begins. Present only until that first payment succeeds. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "starts_at"?: ((string) | (null));
            /**
             * Where the subscription is in its lifecycle. Each value says what it means. Value
             * enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
             * "scheduled". anyOf[1] (Value): string. Where the subscription is in its lifecycle.
             * Each value says what it means. Value enum: "trialing", "active", "paused",
             * "past_due", "canceled", "incomplete", "scheduled". anyOf[2] (Value): null.
             */
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            /**
             * Stable identifier of the subscription. anyOf[1] (Value): string. Stable identifier
             * of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value):
             * null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * Subscription plan ID. Omitted when terms_type is subscription_offer. anyOf[1]
             * (Value): string. Subscription plan ID. Omitted when terms_type is
             * subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value):
             * null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Merchant actions allowed by the subscription's state. A route can still refuse a
             * listed action for a transient reason, such as a renewal already in progress, with
             * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[1] (Value):
             * Array of string. Merchant actions allowed by the subscription's state. A route can
             * still refuse a listed action for a transient reason, such as a renewal already in
             * progress, with its own error. Always present with merchant credentials. [] enum:
             * "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
             * "change_quantity". anyOf[1][] (Value): string. Value enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            /**
             * The tax the subscription's renewal, setup fee and plan change orders use. `null`
             * when they follow `tax.default_enabled` and `tax.default_calculation` from your
             * settings. Returned only to merchant credentials; omitted for buyer credentials.
             * Always present with merchant credentials. anyOf[1] (Value): {@link
             * SubscriptionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            /**
             * Terms come from the subscription plan in subscription_plan_id, or from subscription
             * offers identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[1] (Value): string. Terms come from
             * the subscription plan in subscription_plan_id, or from subscription offers
             * identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[2] (Value): null.
             */
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            /**
             * ID of the test clock the subscription's customer was created on. The subscription
             * bills at the clock's time. Present only when the customer is on a test clock.
             * Included only in merchant responses and omitted from buyer responses. anyOf[1]
             * (Value): string. ID of the test clock the subscription's customer was created on.
             * The subscription bills at the clock's time. Present only when the customer is on a
             * test clock. Included only in merchant responses and omitted from buyer responses.
             * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". anyOf[2] (Value): null.
             */
            "test_clock_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "trial_end_at"?: ((string) | (null));
            /**
             * Delivery issue forecast for the next renewal at renewal_at. Mutually exclusive with
             * delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Goes up with every change to the subscription, including renewals and other changes
             * Flint makes. Send it as `expected_version` to apply an update only if nothing
             * changed. anyOf[1] (Value): integer. Goes up with every change to the subscription,
             * including renewals and other changes Flint makes. Send it as `expected_version` to
             * apply an update only if nothing changed. Format: uint64. minimum: 0. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "subscription.resumed". */
    "event_type"?: "subscription.resumed";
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
 * The `subscription.resumed` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type SubscriptionResumedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookSubscription}. The resource snapshot, without
     * expansions. Webhooks omit no additional fields. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.billing_anchor_day (Optional): integer
     * or null. UTC day of the month used for monthly and yearly billing. Applies only to
     * Flint-owned schedules. previous_attributes.billing_anchor_day.anyOf[1] (Value): integer. UTC
     * day of the month used for monthly and yearly billing. Applies only to Flint-owned schedules.
     * Format: int32. minimum: 1. maximum: 31. previous_attributes.billing_anchor_day.anyOf[2]
     * (Value): null. previous_attributes.billing_hold (Optional): {@link
     * SubscriptionBillingHoldPreviousAttributes} or null. Why billing is delayed, and since when.
     * Not a card decline: payment recovery hasn't started. When Flint retries on its own,
     * next_retry_at holds the time. A short automatic retry after a temporary issue is not a
     * billing hold: the subscription keeps its status, with next_retry_at set. Cleared when
     * billing succeeds, the schedule is replaced, the subscription is paused or canceled, or a
     * card decline starts payment recovery. Customer-session responses use a separate billing_hold
     * shape with a buyer-safe reason. previous_attributes.billing_hold.anyOf[1] (Value): {@link
     * SubscriptionBillingHoldPreviousAttributes}. previous_attributes.billing_hold.anyOf[2]
     * (Value): null. previous_attributes.billing_interval (Optional): string or null. How often
     * the subscription bills now. Read with billing_interval_count: monthly with a count of 3
     * bills quarterly. A change applies from the next renewal that has not been paid;
     * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[1] (Value): string. How often the subscription
     * bills now. Read with billing_interval_count: monthly with a count of 3 bills quarterly. A
     * change applies from the next renewal that has not been paid; next_billing_at does not move.
     * Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_count (Optional): integer or null. Number of
     * billing_interval units between charges. Changes with billing_interval.
     * previous_attributes.billing_interval_count.anyOf[1] (Value): integer. Number of
     * billing_interval units between charges. Changes with billing_interval. Format: int32.
     * previous_attributes.billing_interval_count.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_options (Optional): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * previous_attributes.billing_interval_options.anyOf[1] (Value): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * maxItems: 12. uniqueItems: true. previous_attributes.billing_interval_options.anyOf[1][]
     * (Value): {@link SubscriptionIntervalOptionPreviousAttributes}.
     * previous_attributes.billing_interval_options.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_owner (Optional): string or null. Who supplies billing
     * dates: flint advances the schedule after each paid renewal; external uses dates you supply.
     * Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}. Value enum:
     * "flint", "external". previous_attributes.billing_schedule_owner.anyOf[1] (Value): string.
     * Who supplies billing dates: flint advances the schedule after each paid renewal; external
     * uses dates you supply. Change it with billing_schedule on PATCH
     * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
     * previous_attributes.billing_schedule_owner.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_waiting_started_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.billing_schedule_waiting_started_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.billing_schedule_waiting_started_at.anyOf[2] (Value): null.
     * previous_attributes.cancel_at_period_end (Optional): boolean or null. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[1] (Value): boolean. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[2] (Value): null.
     * previous_attributes.canceled_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.canceled_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.canceled_at.anyOf[2]
     * (Value): null. previous_attributes.cancellation_details (Optional): {@link
     * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when, and
     * why. Present once a cancellation is requested, whether it takes effect at the end of the
     * billing period or right away. Omitted when no one asked, and removed when a scheduled
     * cancellation is undone. See cancellation_reason for voluntary and payment-related
     * cancellations. previous_attributes.cancellation_details.anyOf[1] (Value): {@link
     * SubscriptionCancellationDetailsPreviousAttributes}.
     * previous_attributes.cancellation_details.anyOf[2] (Value): null.
     * previous_attributes.cancellation_reason (Optional): string or null. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[1] (Value): string. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_id (Optional): string or null. ID of the checkout
     * session that created this subscription. Null when the subscription was created directly or
     * before Flint recorded this link. previous_attributes.checkout_session_id.anyOf[1] (Value):
     * string. ID of the checkout session that created this subscription. Null when the
     * subscription was created directly or before Flint recorded this link. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_id.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * minLength: 1. maxLength: 255. previous_attributes.client_reference.anyOf[2] (Value): null.
     * previous_attributes.completed_cycles (Optional): integer or null. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one.
     * previous_attributes.completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
     * previous_attributes.completed_cycles.anyOf[2] (Value): null.
     * previous_attributes.contract_end_at (Optional): string or null. When the recorded contract
     * term ends. Does not move when the subscription pauses or changes plan. Flint does not stop
     * the buyer from canceling earlier. previous_attributes.contract_end_at.anyOf[1] (Value):
     * string. When the recorded contract term ends. Does not move when the subscription pauses or
     * changes plan. Flint does not stop the buyer from canceling earlier. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_end_at.anyOf[2] (Value): null.
     * previous_attributes.contract_start_at (Optional): string or null. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan.
     * previous_attributes.contract_start_at.anyOf[1] (Value): string. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_start_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.current_period_end_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.current_period_end_at.anyOf[1] (Value): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_end_at.anyOf[2] (Value): null.
     * previous_attributes.current_period_start_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_start_at.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Present only when `expand` includes `customer`; `null` when expanded and there is
     * no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The customer this
     * subscription bills. previous_attributes.customer_id.anyOf[1] (Value): string. The customer
     * this subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deliveries_per_period (Optional): integer or null. Deliveries paid for
     * by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of
     * lines that ship are per delivery. previous_attributes.deliveries_per_period.anyOf[1]
     * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when no
     * separate delivery cadence is set. Prices of lines that ship are per delivery. Format: int32.
     * minimum: 1. maximum: 24. previous_attributes.deliveries_per_period.anyOf[2] (Value): null.
     * previous_attributes.delivery (Optional): {@link SubscriptionDeliveryPreviousAttributes} or
     * null. Saved delivery preference with the current delivery method display. Write responses
     * use the same display as GET: fixed shipping reflects the current method configuration, and
     * quoted shipping shows the last paid shipping amount when available.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * SubscriptionDeliveryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_hold (Optional): {@link
     * SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery issue that blocks
     * collection. Mutually exclusive with upcoming_delivery_hold.
     * previous_attributes.delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionDeliveryHoldPreviousAttributes}. previous_attributes.delivery_hold.anyOf[2]
     * (Value): null. previous_attributes.delivery_interval (Optional): string or null. Delivery
     * cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is
     * made per billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
     * the plan. Null when no separate delivery cadence is set; one delivery is made per billing
     * period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[2] (Value): null.
     * previous_attributes.delivery_interval_count (Optional): integer or null. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set.
     * previous_attributes.delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set. Format: int32.
     * minimum: 1. previous_attributes.delivery_interval_count.anyOf[2] (Value): null.
     * previous_attributes.early_termination_fee_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The fee in the recorded contract terms. Present
     * whenever those terms include a fee. It applies only to a cancellation before
     * contract_end_at. Flint never charges it. Later plan changes do not change this fee.
     * previous_attributes.early_termination_fee_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.early_termination_fee_money.anyOf[2]
     * (Value): null. previous_attributes.end_after (Optional): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null) or null. Recorded automatic end condition.
     * Null when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1] (Value): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic end condition. Null
     * when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1].anyOf[1] (Value): {@link
     * SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end condition,
     * measured by charged billing cycles or a saved local calendar date.
     * previous_attributes.end_after.anyOf[1].anyOf[2] (Value): null.
     * previous_attributes.end_after.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Projected end under the current schedule and committed plan
     * changes, including an earlier scheduled cancellation. A date limit preserves already-paid
     * entitlement without requiring a future charge schedule. A reached cycle limit uses the last
     * paid period end, or current_period_end_at when no paid history exists; that fallback
     * includes any skip or pause extension. A cycle limit with cycles left needs a future charge
     * schedule unless a known scheduled cancellation determines the end. Paid deliveries extend
     * the end to the last paid delivery when it is later. An indefinite pause with paid deliveries
     * owed makes the end unknown. Null when the end cannot be determined or the subscription is
     * canceled. previous_attributes.expires_at.anyOf[1] (Value): string. Projected end under the
     * current schedule and committed plan changes, including an earlier scheduled cancellation. A
     * date limit preserves already-paid entitlement without requiring a future charge schedule. A
     * reached cycle limit uses the last paid period end, or current_period_end_at when no paid
     * history exists; that fallback includes any skip or pause extension. A cycle limit with
     * cycles left needs a future charge schedule unless a known scheduled cancellation determines
     * the end. Paid deliveries extend the end to the last paid delivery when it is later. An
     * indefinite pause with paid deliveries owed makes the end unknown. Null when the end cannot
     * be determined or the subscription is canceled. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.expires_at.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.gift_recipient (Optional): {@link
     * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this is a
     * gift subscription. customer_id stays the purchaser. Flint clears it when the subscription
     * ends and when the purchaser's data is erased. Null when the subscription isn't a gift.
     * previous_attributes.gift_recipient.anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientPreviousAttributes}. previous_attributes.gift_recipient.anyOf[2]
     * (Value): null. previous_attributes.idempotency_key (Optional): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_wait (Optional): {@link
     * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery waiting
     * for stock. Buyers receive only started_at. previous_attributes.inventory_wait.anyOf[1]
     * (Value): {@link SubscriptionInventoryWaitPreviousAttributes}.
     * previous_attributes.inventory_wait.anyOf[2] (Value): null.
     * previous_attributes.is_awaiting_billing_schedule (Optional): boolean or null. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure while
     * past_due. Omitted when the failed payment used a previous saved card. Buyer responses omit
     * merchant remediation and sensitive decline signals.
     * previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.line_items (Optional): Array of {@link
     * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do not
     * change it. Adding, changing or swapping a line takes that variant's current catalog price,
     * which then stays until the line changes again. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills.
     * Plan edits do not change it. Adding, changing or swapping a line takes that variant's
     * current catalog price, which then stays until the line changes again.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * SubscriptionLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.missed_billing_at (Optional): string or null. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due.
     * previous_attributes.missed_billing_at.anyOf[1] (Value): string. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.missed_billing_at.anyOf[2]
     * (Value): null. previous_attributes.next_billing_at (Optional): string or null. When Flint
     * next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
     * trialing or active subscription has a billing date and isn't set to cancel at the end of its
     * period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends
     * at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports
     * the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one
     * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
     * scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. previous_attributes.next_billing_at.anyOf[1] (Value): string.
     * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only
     * while a trialing or active subscription has a billing date and isn't set to cancel at the
     * end of its period. Absent when no renewal is scheduled: a subscription in its final billing
     * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due
     * one reports the failed billing date in missed_billing_at and retries at next_retry_at, an
     * incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to
     * cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_billing_at.anyOf[2] (Value): null.
     * previous_attributes.next_delivery_at (Optional): string or null. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled.
     * previous_attributes.next_delivery_at.anyOf[1] (Value): string. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.next_delivery_at.anyOf[2]
     * (Value): null. previous_attributes.next_retry_at (Optional): string or null. When Flint next
     * retries billing automatically: a failed payment's retry, a first payment's retry, a short
     * retry after a temporary issue, or a retry after a Flint review or restriction (see
     * billing_hold). Null when no automatic retry is scheduled.
     * previous_attributes.next_retry_at.anyOf[1] (Value): string. When Flint next retries billing
     * automatically: a failed payment's retry, a first payment's retry, a short retry after a
     * temporary issue, or a retry after a Flint review or restriction (see billing_hold). Null
     * when no automatic retry is scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_retry_at.anyOf[2] (Value): null.
     * previous_attributes.open_renewal_order_id (Optional): string or null. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists.
     * previous_attributes.open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.open_renewal_order_id.anyOf[2]
     * (Value): null. previous_attributes.outstanding_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Unpaid balance of the failed renewal order, including
     * tax, shipping and discounts, after payments and credits. Present only while status is
     * past_due and a positive balance remains. previous_attributes.outstanding_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.outstanding_money.anyOf[2] (Value): null.
     * previous_attributes.pause_reason (Optional): string or null. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[1] (Value): string. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[2] (Value): null. previous_attributes.paused_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.paused_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.paused_at.anyOf[2] (Value): null.
     * previous_attributes.paused_delivery_hold (Optional): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that expired
     * and paused the subscription. Null when no stored expiry reason exists, including a manual
     * pause during an active hold, or the subscription is no longer paused for delivery action.
     * previous_attributes.paused_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes}.
     * previous_attributes.paused_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The payment link that
     * started this subscription, when there was one. previous_attributes.payment_link_id.anyOf[1]
     * (Value): string. The payment link that started this subscription, when there was one.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_method (Optional): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_method`; `null` when expanded and there is no related payment method.
     * previous_attributes.payment_method.anyOf[1] (Value): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes}. previous_attributes.payment_method.anyOf[2]
     * (Value): null. previous_attributes.payment_method_due_at (Optional): string or null. First
     * charge boundary while no card is bound: the later of trial_end_at and next_billing_at during
     * a trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. previous_attributes.payment_method_due_at.anyOf[1] (Value): string. First charge
     * boundary while no card is bound: the later of trial_end_at and next_billing_at during a
     * trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.payment_method_due_at.anyOf[2] (Value): null.
     * previous_attributes.payment_method_id (Optional): string or null. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". previous_attributes.payment_method_id.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The active platform fee rule for the
     * subscription. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Recurring promotions applying to the next
     * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
     * apply; signup-only and exhausted promotions are excluded.
     * previous_attributes.promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next charged
     * cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none apply;
     * signup-only and exhausted promotions are excluded. previous_attributes.promotions.anyOf[1][]
     * (Value): {@link SubscriptionPromotionPreviousAttributes}.
     * previous_attributes.promotions.anyOf[2] (Value): null.
     * previous_attributes.prorate_first_period (Optional): boolean or null. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[1] (Value): boolean. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[2] (Value): null.
     * previous_attributes.recurring_subtotal_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. What one billing period's items cost before
     * discounts, shipping, and tax: each line's price with modifiers, times quantity. It changes
     * when items, quantity, or the plan change; editing the plan doesn't change it. For the next
     * charge, use a subscription preview in next_renewal mode. `null` when a cancellation succeeds
     * but Flint couldn't load the billing snapshot afterward, so the cancel response returns it as
     * null. Retrieve the subscription again to get it.
     * previous_attributes.recurring_subtotal_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.recurring_subtotal_money.anyOf[2]
     * (Value): null. previous_attributes.remaining_cycles (Optional): integer or null. Charges
     * left for a cycle limit, bounded by an earlier scheduled cancellation. Null when there is no
     * cycle limit or the subscription is canceled. previous_attributes.remaining_cycles.anyOf[1]
     * (Value): integer. Charges left for a cycle limit, bounded by an earlier scheduled
     * cancellation. Null when there is no cycle limit or the subscription is canceled. Format:
     * uint64. minimum: 0. previous_attributes.remaining_cycles.anyOf[2] (Value): null.
     * previous_attributes.remaining_prepaid_deliveries (Optional): integer or null. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. previous_attributes.remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. Format: int32. minimum: 0. maximum: 23.
     * previous_attributes.remaining_prepaid_deliveries.anyOf[2] (Value): null.
     * previous_attributes.resume_requested_at (Optional): string or null. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending.
     * previous_attributes.resume_requested_at.anyOf[1] (Value): string. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.resume_requested_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_cancel_at (Optional): string or null. When the scheduled
     * cancellation takes effect. This is trial_end_at while trialing, current_period_end_at while
     * active, or the automatic retry date that the cancellation replaced while past_due. Paid
     * deliveries extend it to the last paid delivery when it is later. Null when
     * cancel_at_period_end is false or no cancellation time is available.
     * previous_attributes.scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled
     * cancellation takes effect. This is trial_end_at while trialing, current_period_end_at while
     * active, or the automatic retry date that the cancellation replaced while past_due. Paid
     * deliveries extend it to the last paid delivery when it is later. Null when
     * cancel_at_period_end is false or no cancellation time is available. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.scheduled_cancel_at.anyOf[2] (Value):
     * null. previous_attributes.scheduled_plan_change (Optional): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the next
     * charged renewal. Null when no plan change is scheduled. Cancel with scheduled_plan_change:
     * null on PATCH; replace through change-plan.
     * previous_attributes.scheduled_plan_change.anyOf[1] (Value): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes}.
     * previous_attributes.scheduled_plan_change.anyOf[2] (Value): null.
     * previous_attributes.scheduled_promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle is
     * after the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
     * are scheduled. previous_attributes.scheduled_promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after the
     * next charged cycle, completed_cycles + 1. Always present; empty when no promotions are
     * scheduled. previous_attributes.scheduled_promotions.anyOf[1][] (Value): {@link
     * SubscriptionPromotionPreviousAttributes}. previous_attributes.scheduled_promotions.anyOf[2]
     * (Value): null. previous_attributes.scheduled_resume_at (Optional): string or null. When a
     * pause with a length (pause_duration_cycles) resumes on its own: that many delivery intervals
     * after paused_at on a prepaid subscription, or billing intervals otherwise. Null when the
     * subscription is not paused or the pause has no length, such as a pause until you resume it
     * or the pause Flint starts when a delivery hold runs out.
     * previous_attributes.scheduled_resume_at.anyOf[1] (Value): string. When a pause with a length
     * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at on
     * a prepaid subscription, or billing intervals otherwise. Null when the subscription is not
     * paused or the pause has no length, such as a pause until you resume it or the pause Flint
     * starts when a delivery hold runs out. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_resume_at.anyOf[2] (Value): null.
     * previous_attributes.service_location (Optional): {@link
     * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
     * credential that doesn't act for the customer the buyer verified.
     * previous_attributes.service_location.anyOf[1] (Value): {@link
     * SubscriptionServiceLocationPreviousAttributes}.
     * previous_attributes.service_location.anyOf[2] (Value): null. previous_attributes.starts_at
     * (Optional): string or null. When a scheduled start's first billing period begins. Present
     * only until that first payment succeeds. previous_attributes.starts_at.anyOf[1] (Value):
     * string. When a scheduled start's first billing period begins. Present only until that first
     * payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.starts_at.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Where the subscription is in its lifecycle. Each value says what it means.
     * Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
     * "scheduled". previous_attributes.status.anyOf[1] (Value): string. Where the subscription is
     * in its lifecycle. Each value says what it means. Value enum: "trialing", "active", "paused",
     * "past_due", "canceled", "incomplete", "scheduled". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.subscription_id (Optional): string or null. Stable
     * identifier of the subscription. previous_attributes.subscription_id.anyOf[1] (Value):
     * string. Stable identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
     * includes `subscription_plan`; `null` when expanded and there is no related subscription
     * plan. previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. Subscription plan ID.
     * Omitted when terms_type is subscription_offer.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. Subscription plan ID.
     * Omitted when terms_type is subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     * previous_attributes.subscription_plan_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Merchant actions
     * allowed by the subscription's state. A route can still refuse a listed action for a
     * transient reason, such as a renewal already in progress, with its own error. Always present
     * with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew",
     * "change_plan", "change_quantity". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Merchant actions allowed by the subscription's state. A route can still
     * refuse a listed action for a transient reason, such as a renewal already in progress, with
     * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
     * "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "cancel",
     * "pause", "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.tax
     * (Optional): {@link SubscriptionTaxPreviousAttributes} or null. The tax the subscription's
     * renewal, setup fee and plan change orders use. `null` when they follow `tax.default_enabled`
     * and `tax.default_calculation` from your settings. Returned only to merchant credentials;
     * omitted for buyer credentials. Always present with merchant credentials.
     * previous_attributes.tax.anyOf[1] (Value): {@link SubscriptionTaxPreviousAttributes}.
     * previous_attributes.tax.anyOf[2] (Value): null. previous_attributes.terms_type (Optional):
     * string or null. Terms come from the subscription plan in subscription_plan_id, or from
     * subscription offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[1] (Value):
     * string. Terms come from the subscription plan in subscription_plan_id, or from subscription
     * offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[2] (Value):
     * null. previous_attributes.test_clock_id (Optional): string or null. ID of the test clock the
     * subscription's customer was created on. The subscription bills at the clock's time. Present
     * only when the customer is on a test clock. Included only in merchant responses and omitted
     * from buyer responses. previous_attributes.test_clock_id.anyOf[1] (Value): string. ID of the
     * test clock the subscription's customer was created on. The subscription bills at the clock's
     * time. Present only when the customer is on a test clock. Included only in merchant responses
     * and omitted from buyer responses. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     * previous_attributes.test_clock_id.anyOf[2] (Value): null. previous_attributes.trial_end_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.trial_end_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.trial_end_at.anyOf[2] (Value): null.
     * previous_attributes.upcoming_delivery_hold (Optional): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for the
     * next renewal at renewal_at. Mutually exclusive with delivery_hold.
     * previous_attributes.upcoming_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes}.
     * previous_attributes.upcoming_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Goes up with every change to
     * the subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Goes up with every change to the
     * subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /** The resource snapshot, without expansions. Webhooks omit no additional fields. */
        "object": WebhookSubscription;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. billing_anchor_day (Optional): integer or null.
         * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
         * schedules. billing_anchor_day.anyOf[1] (Value): integer. UTC day of the month used for
         * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
         * minimum: 1. maximum: 31. billing_anchor_day.anyOf[2] (Value): null. billing_hold
         * (Optional): {@link SubscriptionBillingHoldPreviousAttributes} or null. Why billing is
         * delayed, and since when. Not a card decline: payment recovery hasn't started. When Flint
         * retries on its own, next_retry_at holds the time. A short automatic retry after a
         * temporary issue is not a billing hold: the subscription keeps its status, with
         * next_retry_at set. Cleared when billing succeeds, the schedule is replaced, the
         * subscription is paused or canceled, or a card decline starts payment recovery.
         * Customer-session responses use a separate billing_hold shape with a buyer-safe reason.
         * billing_hold.anyOf[1] (Value): {@link SubscriptionBillingHoldPreviousAttributes}.
         * billing_hold.anyOf[2] (Value): null. billing_interval (Optional): string or null. How
         * often the subscription bills now. Read with billing_interval_count: monthly with a count
         * of 3 bills quarterly. A change applies from the next renewal that has not been paid;
         * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
         * billing_interval.anyOf[1] (Value): string. How often the subscription bills now. Read
         * with billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
         * from the next renewal that has not been paid; next_billing_at does not move. Value enum:
         * "daily", "weekly", "monthly", "yearly". billing_interval.anyOf[2] (Value): null.
         * billing_interval_count (Optional): integer or null. Number of billing_interval units
         * between charges. Changes with billing_interval. billing_interval_count.anyOf[1] (Value):
         * integer. Number of billing_interval units between charges. Changes with
         * billing_interval. Format: int32. billing_interval_count.anyOf[2] (Value): null.
         * billing_interval_options (Optional): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs
         * the subscription can switch to. For a subscription on a plan, they follow the plan's
         * current billing_interval_options. A subscription that came from an offer keeps the pairs
         * the offer had at signup. Prices of lines that ship are per delivery. Each option charges
         * for all deliveries in its period. Changing the interval does not change the per-delivery
         * price. billing_interval_options.anyOf[1] (Value): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
         * subscription can switch to. For a subscription on a plan, they follow the plan's current
         * billing_interval_options. A subscription that came from an offer keeps the pairs the
         * offer had at signup. Prices of lines that ship are per delivery. Each option charges for
         * all deliveries in its period. Changing the interval does not change the per-delivery
         * price. maxItems: 12. uniqueItems: true. billing_interval_options.anyOf[1][] (Value):
         * {@link SubscriptionIntervalOptionPreviousAttributes}. billing_interval_options.anyOf[2]
         * (Value): null. billing_schedule_owner (Optional): string or null. Who supplies billing
         * dates: flint advances the schedule after each paid renewal; external uses dates you
         * supply. Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}.
         * Value enum: "flint", "external". billing_schedule_owner.anyOf[1] (Value): string. Who
         * supplies billing dates: flint advances the schedule after each paid renewal; external
         * uses dates you supply. Change it with billing_schedule on PATCH
         * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
         * billing_schedule_owner.anyOf[2] (Value): null. billing_schedule_waiting_started_at
         * (Optional): string or null. RFC3339 timestamp.
         * billing_schedule_waiting_started_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". billing_schedule_waiting_started_at.anyOf[2]
         * (Value): null. cancel_at_period_end (Optional): boolean or null. True when the
         * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[1] (Value): boolean. True when the subscription is
         * scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[2] (Value): null. canceled_at (Optional): string or
         * null. RFC3339 timestamp. canceled_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". canceled_at.anyOf[2] (Value): null.
         * cancellation_details (Optional): {@link
         * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when,
         * and why. Present once a cancellation is requested, whether it takes effect at the end of
         * the billing period or right away. Omitted when no one asked, and removed when a
         * scheduled cancellation is undone. See cancellation_reason for voluntary and
         * payment-related cancellations. cancellation_details.anyOf[1] (Value): {@link
         * SubscriptionCancellationDetailsPreviousAttributes}. cancellation_details.anyOf[2]
         * (Value): null. cancellation_reason (Optional): string or null. Why the subscription is
         * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
         * refund fully refunds the signup order, end_after_reached when the automatic ending
         * agreement is reached, cancellation_details.requested_by when recorded, payment_failed
         * for other canceled subscriptions without a requester, and other for a scheduled
         * cancellation without a requester. Omitted otherwise. Value enum: "buyer", "merchant",
         * "integration", "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[1] (Value): string. Why the subscription is canceled or
         * scheduled to cancel. Uses signup_order_refunded when an automatic inventory refund fully
         * refunds the signup order, end_after_reached when the automatic ending agreement is
         * reached, cancellation_details.requested_by when recorded, payment_failed for other
         * canceled subscriptions without a requester, and other for a scheduled cancellation
         * without a requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
         * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[2] (Value): null. checkout_session_id (Optional): string or
         * null. ID of the checkout session that created this subscription. Null when the
         * subscription was created directly or before Flint recorded this link.
         * checkout_session_id.anyOf[1] (Value): string. ID of the checkout session that created
         * this subscription. Null when the subscription was created directly or before Flint
         * recorded this link. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
         * checkout_session_id.anyOf[2] (Value): null. client_reference (Optional): string or null.
         * The signup order's client_reference, copied when Flint creates the subscription. Your
         * server sets this reference when it creates the checkout session or order. For checkout
         * started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. client_reference.anyOf[1] (Value):
         * string. The signup order's client_reference, copied when Flint creates the subscription.
         * Your server sets this reference when it creates the checkout session or order. For
         * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
         * client_reference.anyOf[2] (Value): null. completed_cycles (Optional): integer or null.
         * Billing cycles charged so far, including cycles imported with
         * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is this
         * number plus one. completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
         * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
         * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
         * completed_cycles.anyOf[2] (Value): null. contract_end_at (Optional): string or null.
         * When the recorded contract term ends. Does not move when the subscription pauses or
         * changes plan. Flint does not stop the buyer from canceling earlier.
         * contract_end_at.anyOf[1] (Value): string. When the recorded contract term ends. Does not
         * move when the subscription pauses or changes plan. Flint does not stop the buyer from
         * canceling earlier. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * contract_end_at.anyOf[2] (Value): null. contract_start_at (Optional): string or null.
         * When the recorded contract term started. Does not move when the subscription pauses or
         * changes plan. contract_start_at.anyOf[1] (Value): string. When the recorded contract
         * term started. Does not move when the subscription pauses or changes plan. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". contract_start_at.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. current_period_end_at (Optional): string or null.
         * RFC3339 timestamp. current_period_end_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". current_period_end_at.anyOf[2]
         * (Value): null. current_period_start_at (Optional): string or null. RFC3339 timestamp.
         * current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". current_period_start_at.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The customer
         * this subscription bills. customer_id.anyOf[1] (Value): string. The customer this
         * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2]
         * (Value): null. deliveries_per_period (Optional): integer or null. Deliveries paid for by
         * one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices
         * of lines that ship are per delivery. deliveries_per_period.anyOf[1] (Value): integer.
         * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
         * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
         * maximum: 24. deliveries_per_period.anyOf[2] (Value): null. delivery (Optional): {@link
         * SubscriptionDeliveryPreviousAttributes} or null. Saved delivery preference with the
         * current delivery method display. Write responses use the same display as GET: fixed
         * shipping reflects the current method configuration, and quoted shipping shows the last
         * paid shipping amount when available. delivery.anyOf[1] (Value): {@link
         * SubscriptionDeliveryPreviousAttributes}. delivery.anyOf[2] (Value): null. delivery_hold
         * (Optional): {@link SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery
         * issue that blocks collection. Mutually exclusive with upcoming_delivery_hold.
         * delivery_hold.anyOf[1] (Value): {@link SubscriptionDeliveryHoldPreviousAttributes}.
         * delivery_hold.anyOf[2] (Value): null. delivery_interval (Optional): string or null.
         * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set;
         * one delivery is made per billing period. Value enum: "daily", "weekly", "monthly",
         * "yearly", null. delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
         * the plan. Null when no separate delivery cadence is set; one delivery is made per
         * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
         * delivery_interval.anyOf[2] (Value): null. delivery_interval_count (Optional): integer or
         * null. Number of delivery intervals between deliveries. Null when no separate delivery
         * cadence is set. delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
         * intervals between deliveries. Null when no separate delivery cadence is set. Format:
         * int32. minimum: 1. delivery_interval_count.anyOf[2] (Value): null.
         * early_termination_fee_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * The fee in the recorded contract terms. Present whenever those terms include a fee. It
         * applies only to a cancellation before contract_end_at. Flint never charges it. Later
         * plan changes do not change this fee. early_termination_fee_money.anyOf[1] (Value):
         * {@link MoneyValuePreviousAttributes}. early_termination_fee_money.anyOf[2] (Value):
         * null. end_after (Optional): ({@link SubscriptionEndAfterPreviousAttributes} or null) or
         * null. Recorded automatic end condition. Null when no automatic end is set. Cycles count
         * charged billing periods, including imported completed_cycles. Pauses and skips do not
         * use cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
         * the end date, and cancellation waits for the last remaining delivery. Skipping defers a
         * delivery without consuming its entitlement. Ending never refunds. end_after.anyOf[1]
         * (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic
         * end condition. Null when no automatic end is set. Cycles count charged billing periods,
         * including imported completed_cycles. Pauses and skips do not use cycles. Already-paid
         * prepaid deliveries continue on their shifted dates, even beyond the end date, and
         * cancellation waits for the last remaining delivery. Skipping defers a delivery without
         * consuming its entitlement. Ending never refunds. end_after.anyOf[1].anyOf[1] (Value):
         * {@link SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end
         * condition, measured by charged billing cycles or a saved local calendar date.
         * end_after.anyOf[1].anyOf[2] (Value): null. end_after.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Projected end under the current schedule and committed plan
         * changes, including an earlier scheduled cancellation. A date limit preserves
         * already-paid entitlement without requiring a future charge schedule. A reached cycle
         * limit uses the last paid period end, or current_period_end_at when no paid history
         * exists; that fallback includes any skip or pause extension. A cycle limit with cycles
         * left needs a future charge schedule unless a known scheduled cancellation determines the
         * end. Paid deliveries extend the end to the last paid delivery when it is later. An
         * indefinite pause with paid deliveries owed makes the end unknown. Null when the end
         * cannot be determined or the subscription is canceled. expires_at.anyOf[1] (Value):
         * string. Projected end under the current schedule and committed plan changes, including
         * an earlier scheduled cancellation. A date limit preserves already-paid entitlement
         * without requiring a future charge schedule. A reached cycle limit uses the last paid
         * period end, or current_period_end_at when no paid history exists; that fallback includes
         * any skip or pause extension. A cycle limit with cycles left needs a future charge
         * schedule unless a known scheduled cancellation determines the end. Paid deliveries
         * extend the end to the last paid delivery when it is later. An indefinite pause with paid
         * deliveries owed makes the end unknown. Null when the end cannot be determined or the
         * subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at.anyOf[2] (Value): null. external_reference_id (Optional): string or null.
         * Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. gift_recipient (Optional): {@link
         * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this
         * is a gift subscription. customer_id stays the purchaser. Flint clears it when the
         * subscription ends and when the purchaser's data is erased. Null when the subscription
         * isn't a gift. gift_recipient.anyOf[1] (Value): {@link
         * SubscriptionGiftRecipientPreviousAttributes}. gift_recipient.anyOf[2] (Value): null.
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[2] (Value): null. inventory_wait (Optional): {@link
         * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery
         * waiting for stock. Buyers receive only started_at. inventory_wait.anyOf[1] (Value):
         * {@link SubscriptionInventoryWaitPreviousAttributes}. inventory_wait.anyOf[2] (Value):
         * null. is_awaiting_billing_schedule (Optional): boolean or null. True while an active or
         * trialing subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an active or trialing
         * subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[2] (Value): null. last_payment_error (Optional):
         * {@link PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure
         * while past_due. Omitted when the failed payment used a previous saved card. Buyer
         * responses omit merchant remediation and sensitive decline signals.
         * last_payment_error.anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
         * last_payment_error.anyOf[2] (Value): null. line_items (Optional): Array of {@link
         * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do
         * not change it. Adding, changing or swapping a line takes that variant's current catalog
         * price, which then stays until the line changes again. line_items.anyOf[1] (Value): Array
         * of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits
         * do not change it. Adding, changing or swapping a line takes that variant's current
         * catalog price, which then stays until the line changes again. line_items.anyOf[1][]
         * (Value): {@link SubscriptionLineItemPreviousAttributes}. line_items.anyOf[2] (Value):
         * null. merchant_id (Optional): string or null. ID of the merchant this resource belongs
         * to. merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. missed_billing_at (Optional): string or
         * null. The billing date whose payment failed, as an RFC3339 timestamp. Present only while
         * status is past_due. missed_billing_at.anyOf[1] (Value): string. The billing date whose
         * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". missed_billing_at.anyOf[2] (Value): null.
         * next_billing_at (Optional): string or null. When Flint next starts a scheduled renewal
         * charge, as an RFC3339 timestamp. Present only while a trialing or active subscription
         * has a billing date and isn't set to cancel at the end of its period. Absent when no
         * renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a
         * paused subscription resumes at scheduled_resume_at, a past_due one reports the failed
         * billing date in missed_billing_at and retries at next_retry_at, an incomplete one
         * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends
         * at scheduled_cancel_at, and an external schedule awaiting a date reports
         * is_awaiting_billing_schedule. next_billing_at.anyOf[1] (Value): string. When Flint next
         * starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
         * trialing or active subscription has a billing date and isn't set to cancel at the end of
         * its period. Absent when no renewal is scheduled: a subscription in its final billing
         * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
         * past_due one reports the failed billing date in missed_billing_at and retries at
         * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at
         * starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule
         * awaiting a date reports is_awaiting_billing_schedule. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_billing_at.anyOf[2] (Value): null. next_delivery_at
         * (Optional): string or null. When the next prepaid delivery order is due, shifted by a
         * timed pause. Null when the subscription has an indefinite pause, no delivery is
         * scheduled, or the subscription is canceled. next_delivery_at.anyOf[1] (Value): string.
         * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
         * subscription has an indefinite pause, no delivery is scheduled, or the subscription is
         * canceled. Format: date-time. Example: "2026-08-02T16:00:00Z". next_delivery_at.anyOf[2]
         * (Value): null. next_retry_at (Optional): string or null. When Flint next retries billing
         * automatically: a failed payment's retry, a first payment's retry, a short retry after a
         * temporary issue, or a retry after a Flint review or restriction (see billing_hold). Null
         * when no automatic retry is scheduled. next_retry_at.anyOf[1] (Value): string. When Flint
         * next retries billing automatically: a failed payment's retry, a first payment's retry, a
         * short retry after a temporary issue, or a retry after a Flint review or restriction (see
         * billing_hold). Null when no automatic retry is scheduled. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_retry_at.anyOf[2] (Value): null. open_renewal_order_id
         * (Optional): string or null. ID of the latest paid subscription order whose shipment has
         * not been dispatched, including a signup order created by subscription billing. The order
         * keeps its committed delivery destination after preference changes and cancellation.
         * Absent when no such order exists. open_renewal_order_id.anyOf[1] (Value): string. ID of
         * the latest paid subscription order whose shipment has not been dispatched, including a
         * signup order created by subscription billing. The order keeps its committed delivery
         * destination after preference changes and cancellation. Absent when no such order exists.
         * Example: "ord_01KEZF7C0054GQKJ142A8X367A". open_renewal_order_id.anyOf[2] (Value): null.
         * outstanding_money (Optional): {@link MoneyValuePreviousAttributes} or null. Unpaid
         * balance of the failed renewal order, including tax, shipping and discounts, after
         * payments and credits. Present only while status is past_due and a positive balance
         * remains. outstanding_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * outstanding_money.anyOf[2] (Value): null. pause_reason (Optional): string or null. Why
         * the subscription is paused: merchant for a pause made with your API key or dashboard,
         * buyer for the buyer's own pause, delivery_action_required for a pause during or after a
         * delivery hold, and payment_failed when renewal payment retries ran out and your dunning
         * settings pause the subscription. Omitted when the subscription is not paused. Value
         * enum: "buyer", "delivery_action_required", "merchant", "payment_failed".
         * pause_reason.anyOf[1] (Value): string. Why the subscription is paused: merchant for a
         * pause made with your API key or dashboard, buyer for the buyer's own pause,
         * delivery_action_required for a pause during or after a delivery hold, and payment_failed
         * when renewal payment retries ran out and your dunning settings pause the subscription.
         * Omitted when the subscription is not paused. Value enum: "buyer",
         * "delivery_action_required", "merchant", "payment_failed". pause_reason.anyOf[2] (Value):
         * null. paused_at (Optional): string or null. RFC3339 timestamp. paused_at.anyOf[1]
         * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * paused_at.anyOf[2] (Value): null. paused_delivery_hold (Optional): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that
         * expired and paused the subscription. Null when no stored expiry reason exists, including
         * a manual pause during an active hold, or the subscription is no longer paused for
         * delivery action. paused_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes}. paused_delivery_hold.anyOf[2]
         * (Value): null. payment_link_id (Optional): string or null. The payment link that started
         * this subscription, when there was one. payment_link_id.anyOf[1] (Value): string. The
         * payment link that started this subscription, when there was one. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_method
         * (Optional): {@link ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only
         * when `expand` includes `payment_method`; `null` when expanded and there is no related
         * payment method. payment_method.anyOf[1] (Value): {@link
         * ExpandedPaymentMethodSummaryPreviousAttributes}. payment_method.anyOf[2] (Value): null.
         * payment_method_due_at (Optional): string or null. First charge boundary while no card is
         * bound: the later of trial_end_at and next_billing_at during a trial, or the next billing
         * date for an imported period, even when that cycle's charge is zero. Recomputed when the
         * schedule changes. A trial still without a card at its boundary cancels without an order
         * or payment attempt. At that boundary, an imported subscription with a positive charge
         * that still has no card enters its normal dunning schedule without a payment attempt. For
         * an imported subscription, a zero charge completes the renewal without a card and the
         * deadline advances to the following boundary. Null when a card is bound, collection is
         * not scheduled (paused, canceled, or set to cancel at period end), an active or trialing
         * subscription is in its final end_after cycle, or an external schedule has no known
         * boundary. payment_method_due_at.anyOf[1] (Value): string. First charge boundary while no
         * card is bound: the later of trial_end_at and next_billing_at during a trial, or the next
         * billing date for an imported period, even when that cycle's charge is zero. Recomputed
         * when the schedule changes. A trial still without a card at its boundary cancels without
         * an order or payment attempt. At that boundary, an imported subscription with a positive
         * charge that still has no card enters its normal dunning schedule without a payment
         * attempt. For an imported subscription, a zero charge completes the renewal without a
         * card and the deadline advances to the following boundary. Null when a card is bound,
         * collection is not scheduled (paused, canceled, or set to cancel at period end), an
         * active or trialing subscription is in its final end_after cycle, or an external schedule
         * has no known boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * payment_method_due_at.anyOf[2] (Value): null. payment_method_id (Optional): string or
         * null. Saved payment method used for renewal charges. Null when no card is bound. Bind a
         * card to this subscription with PATCH; changing the customer's default alone does not
         * bind it. payment_method_id.anyOf[1] (Value): string. Saved payment method used for
         * renewal charges. Null when no card is bound. Bind a card to this subscription with
         * PATCH; changing the customer's default alone does not bind it. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". payment_method_id.anyOf[2] (Value): null.
         * platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes} or null. The
         * active platform fee rule for the subscription. platform_fee_rule.anyOf[1] (Value):
         * {@link PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null.
         * promotions (Optional): Array of {@link SubscriptionPromotionPreviousAttributes} or null.
         * Recurring promotions applying to the next charged cycle. Scheduled attachments are
         * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
         * promotions are excluded. promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
         * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
         * apply; signup-only and exhausted promotions are excluded. promotions.anyOf[1][] (Value):
         * {@link SubscriptionPromotionPreviousAttributes}. promotions.anyOf[2] (Value): null.
         * prorate_first_period (Optional): boolean or null. Whether this subscription was created
         * to prorate its first anchored paid period. Set at creation and never changes; starting
         * on the anchor day still bills a normal full period. prorate_first_period.anyOf[1]
         * (Value): boolean. Whether this subscription was created to prorate its first anchored
         * paid period. Set at creation and never changes; starting on the anchor day still bills a
         * normal full period. prorate_first_period.anyOf[2] (Value): null.
         * recurring_subtotal_money (Optional): {@link MoneyValuePreviousAttributes} or null. What
         * one billing period's items cost before discounts, shipping, and tax: each line's price
         * with modifiers, times quantity. It changes when items, quantity, or the plan change;
         * editing the plan doesn't change it. For the next charge, use a subscription preview in
         * next_renewal mode. `null` when a cancellation succeeds but Flint couldn't load the
         * billing snapshot afterward, so the cancel response returns it as null. Retrieve the
         * subscription again to get it. recurring_subtotal_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. recurring_subtotal_money.anyOf[2] (Value): null.
         * remaining_cycles (Optional): integer or null. Charges left for a cycle limit, bounded by
         * an earlier scheduled cancellation. Null when there is no cycle limit or the subscription
         * is canceled. remaining_cycles.anyOf[1] (Value): integer. Charges left for a cycle limit,
         * bounded by an earlier scheduled cancellation. Null when there is no cycle limit or the
         * subscription is canceled. Format: uint64. minimum: 0. remaining_cycles.anyOf[2] (Value):
         * null. remaining_prepaid_deliveries (Optional): integer or null. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. Format: int32. minimum: 0. maximum: 23. remaining_prepaid_deliveries.anyOf[2]
         * (Value): null. resume_requested_at (Optional): string or null. When Flint accepted a
         * pending resume request. Set only while paused with a resume Flint has not applied yet.
         * Clears when Flint resumes the subscription or refuses the request. `null` when the
         * subscription isn't paused or no resume request is pending. resume_requested_at.anyOf[1]
         * (Value): string. When Flint accepted a pending resume request. Set only while paused
         * with a resume Flint has not applied yet. Clears when Flint resumes the subscription or
         * refuses the request. `null` when the subscription isn't paused or no resume request is
         * pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * resume_requested_at.anyOf[2] (Value): null. scheduled_cancel_at (Optional): string or
         * null. When the scheduled cancellation takes effect. This is trial_end_at while trialing,
         * current_period_end_at while active, or the automatic retry date that the cancellation
         * replaced while past_due. Paid deliveries extend it to the last paid delivery when it is
         * later. Null when cancel_at_period_end is false or no cancellation time is available.
         * scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled cancellation takes
         * effect. This is trial_end_at while trialing, current_period_end_at while active, or the
         * automatic retry date that the cancellation replaced while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". scheduled_cancel_at.anyOf[2] (Value): null.
         * scheduled_plan_change (Optional): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the
         * next charged renewal. Null when no plan change is scheduled. Cancel with
         * scheduled_plan_change: null on PATCH; replace through change-plan.
         * scheduled_plan_change.anyOf[1] (Value): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes}. scheduled_plan_change.anyOf[2]
         * (Value): null. scheduled_promotions (Optional): Array of {@link
         * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle
         * is after the next charged cycle, completed_cycles + 1. Always present; empty when no
         * promotions are scheduled. scheduled_promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after
         * the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
         * are scheduled. scheduled_promotions.anyOf[1][] (Value): {@link
         * SubscriptionPromotionPreviousAttributes}. scheduled_promotions.anyOf[2] (Value): null.
         * scheduled_resume_at (Optional): string or null. When a pause with a length
         * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at
         * on a prepaid subscription, or billing intervals otherwise. Null when the subscription is
         * not paused or the pause has no length, such as a pause until you resume it or the pause
         * Flint starts when a delivery hold runs out. scheduled_resume_at.anyOf[1] (Value):
         * string. When a pause with a length (pause_duration_cycles) resumes on its own: that many
         * delivery intervals after paused_at on a prepaid subscription, or billing intervals
         * otherwise. Null when the subscription is not paused or the pause has no length, such as
         * a pause until you resume it or the pause Flint starts when a delivery hold runs out.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". scheduled_resume_at.anyOf[2]
         * (Value): null. service_location (Optional): {@link
         * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
         * credential that doesn't act for the customer the buyer verified.
         * service_location.anyOf[1] (Value): {@link
         * SubscriptionServiceLocationPreviousAttributes}. service_location.anyOf[2] (Value): null.
         * starts_at (Optional): string or null. When a scheduled start's first billing period
         * begins. Present only until that first payment succeeds. starts_at.anyOf[1] (Value):
         * string. When a scheduled start's first billing period begins. Present only until that
         * first payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * starts_at.anyOf[2] (Value): null. status (Optional): string or null. Where the
         * subscription is in its lifecycle. Each value says what it means. Value enum: "trialing",
         * "active", "paused", "past_due", "canceled", "incomplete", "scheduled". status.anyOf[1]
         * (Value): string. Where the subscription is in its lifecycle. Each value says what it
         * means. Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
         * "scheduled". status.anyOf[2] (Value): null. subscription_id (Optional): string or null.
         * Stable identifier of the subscription. subscription_id.anyOf[1] (Value): string. Stable
         * identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
         * subscription_id.anyOf[2] (Value): null. subscription_plan (Optional): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. Subscription plan ID. Omitted
         * when terms_type is subscription_offer. subscription_plan_id.anyOf[1] (Value): string.
         * Subscription plan ID. Omitted when terms_type is subscription_offer. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Merchant actions allowed by the
         * subscription's state. A route can still refuse a listed action for a transient reason,
         * such as a renewal already in progress, with its own error. Always present with merchant
         * credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[1] (Value): Array of string. Merchant actions
         * allowed by the subscription's state. A route can still refuse a listed action for a
         * transient reason, such as a renewal already in progress, with its own error. Always
         * present with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle",
         * "renew", "change_plan", "change_quantity". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * SubscriptionTaxPreviousAttributes} or null. The tax the subscription's renewal, setup
         * fee and plan change orders use. `null` when they follow `tax.default_enabled` and
         * `tax.default_calculation` from your settings. Returned only to merchant credentials;
         * omitted for buyer credentials. Always present with merchant credentials. tax.anyOf[1]
         * (Value): {@link SubscriptionTaxPreviousAttributes}. tax.anyOf[2] (Value): null.
         * terms_type (Optional): string or null. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[1] (Value): string. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[2] (Value): null. test_clock_id (Optional): string or null. ID of the
         * test clock the subscription's customer was created on. The subscription bills at the
         * clock's time. Present only when the customer is on a test clock. Included only in
         * merchant responses and omitted from buyer responses. test_clock_id.anyOf[1] (Value):
         * string. ID of the test clock the subscription's customer was created on. The
         * subscription bills at the clock's time. Present only when the customer is on a test
         * clock. Included only in merchant responses and omitted from buyer responses. Example:
         * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". test_clock_id.anyOf[2] (Value): null. trial_end_at
         * (Optional): string or null. RFC3339 timestamp. trial_end_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * trial_end_at.anyOf[2] (Value): null. upcoming_delivery_hold (Optional): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for
         * the next renewal at renewal_at. Mutually exclusive with delivery_hold.
         * upcoming_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. upcoming_delivery_hold.anyOf[2]
         * (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional): integer
         * or null. Goes up with every change to the subscription, including renewals and other
         * changes Flint makes. Send it as `expected_version` to apply an update only if nothing
         * changed. version.anyOf[1] (Value): integer. Goes up with every change to the
         * subscription, including renewals and other changes Flint makes. Send it as
         * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum:
         * 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * UTC day of the month used for monthly and yearly billing. Applies only to
             * Flint-owned schedules. anyOf[1] (Value): integer. UTC day of the month used for
             * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
             * minimum: 1. maximum: 31. anyOf[2] (Value): null.
             */
            "billing_anchor_day"?: ((number) | (null));
            /**
             * Why billing is delayed, and since when. Not a card decline: payment recovery hasn't
             * started. When Flint retries on its own, next_retry_at holds the time. A short
             * automatic retry after a temporary issue is not a billing hold: the subscription
             * keeps its status, with next_retry_at set. Cleared when billing succeeds, the
             * schedule is replaced, the subscription is paused or canceled, or a card decline
             * starts payment recovery. Customer-session responses use a separate billing_hold
             * shape with a buyer-safe reason. anyOf[1] (Value): {@link
             * SubscriptionBillingHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            /**
             * How often the subscription bills now. Read with billing_interval_count: monthly with
             * a count of 3 bills quarterly. A change applies from the next renewal that has not
             * been paid; next_billing_at does not move. Value enum: "daily", "weekly", "monthly",
             * "yearly". anyOf[1] (Value): string. How often the subscription bills now. Read with
             * billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
             * from the next renewal that has not been paid; next_billing_at does not move. Value
             * enum: "daily", "weekly", "monthly", "yearly". anyOf[2] (Value): null.
             */
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            /**
             * Number of billing_interval units between charges. Changes with billing_interval.
             * anyOf[1] (Value): integer. Number of billing_interval units between charges. Changes
             * with billing_interval. Format: int32. anyOf[2] (Value): null.
             */
            "billing_interval_count"?: ((number) | (null));
            /**
             * Billing interval and count pairs the subscription can switch to. For a subscription
             * on a plan, they follow the plan's current billing_interval_options. A subscription
             * that came from an offer keeps the pairs the offer had at signup. Prices of lines
             * that ship are per delivery. Each option charges for all deliveries in its period.
             * Changing the interval does not change the per-delivery price. anyOf[1] (Value):
             * Array of {@link SubscriptionIntervalOptionPreviousAttributes}. Billing interval and
             * count pairs the subscription can switch to. For a subscription on a plan, they
             * follow the plan's current billing_interval_options. A subscription that came from an
             * offer keeps the pairs the offer had at signup. Prices of lines that ship are per
             * delivery. Each option charges for all deliveries in its period. Changing the
             * interval does not change the per-delivery price. maxItems: 12. uniqueItems: true.
             * anyOf[1][] (Value): {@link SubscriptionIntervalOptionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            /**
             * Who supplies billing dates: flint advances the schedule after each paid renewal;
             * external uses dates you supply. Change it with billing_schedule on PATCH
             * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[1]
             * (Value): string. Who supplies billing dates: flint advances the schedule after each
             * paid renewal; external uses dates you supply. Change it with billing_schedule on
             * PATCH /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[2]
             * (Value): null.
             */
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            /**
             * True when the subscription is scheduled to cancel at scheduled_cancel_at. Schedule
             * with POST /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and
             * cancel_at_period_end false. anyOf[1] (Value): boolean. True when the subscription is
             * scheduled to cancel at scheduled_cancel_at. Schedule with POST
             * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
             * false. anyOf[2] (Value): null.
             */
            "cancel_at_period_end"?: ((boolean) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "canceled_at"?: ((string) | (null));
            /**
             * Who asked to cancel, when, and why. Present once a cancellation is requested,
             * whether it takes effect at the end of the billing period or right away. Omitted when
             * no one asked, and removed when a scheduled cancellation is undone. See
             * cancellation_reason for voluntary and payment-related cancellations. anyOf[1]
             * (Value): {@link SubscriptionCancellationDetailsPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            /**
             * Why the subscription is canceled or scheduled to cancel. Uses signup_order_refunded
             * when an automatic inventory refund fully refunds the signup order, end_after_reached
             * when the automatic ending agreement is reached, cancellation_details.requested_by
             * when recorded, payment_failed for other canceled subscriptions without a requester,
             * and other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[1] (Value): string. Why the
             * subscription is canceled or scheduled to cancel. Uses signup_order_refunded when an
             * automatic inventory refund fully refunds the signup order, end_after_reached when
             * the automatic ending agreement is reached, cancellation_details.requested_by when
             * recorded, payment_failed for other canceled subscriptions without a requester, and
             * other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[2] (Value): null.
             */
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            /**
             * ID of the checkout session that created this subscription. Null when the
             * subscription was created directly or before Flint recorded this link. anyOf[1]
             * (Value): string. ID of the checkout session that created this subscription. Null
             * when the subscription was created directly or before Flint recorded this link.
             * Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_id"?: ((string) | (null));
            /**
             * The signup order's client_reference, copied when Flint creates the subscription.
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. anyOf[1] (Value): string. The
             * signup order's client_reference, copied when Flint creates the subscription. Your
             * server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * Billing cycles charged so far, including cycles imported with
             * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is
             * this number plus one. anyOf[1] (Value): integer. Billing cycles charged so far,
             * including cycles imported with `billing_start.completed_cycles`. The next renewal
             * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "completed_cycles"?: ((number) | (null));
            /**
             * When the recorded contract term ends. Does not move when the subscription pauses or
             * changes plan. Flint does not stop the buyer from canceling earlier. anyOf[1]
             * (Value): string. When the recorded contract term ends. Does not move when the
             * subscription pauses or changes plan. Flint does not stop the buyer from canceling
             * earlier. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_end_at"?: ((string) | (null));
            /**
             * When the recorded contract term started. Does not move when the subscription pauses
             * or changes plan. anyOf[1] (Value): string. When the recorded contract term started.
             * Does not move when the subscription pauses or changes plan. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_start_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_end_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_start_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The customer this subscription bills. anyOf[1] (Value): string. The customer this
             * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value):
             * null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Deliveries paid for by one billing period, from 1 to 24. One when no separate
             * delivery cadence is set. Prices of lines that ship are per delivery. anyOf[1]
             * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when
             * no separate delivery cadence is set. Prices of lines that ship are per delivery.
             * Format: int32. minimum: 1. maximum: 24. anyOf[2] (Value): null.
             */
            "deliveries_per_period"?: ((number) | (null));
            /**
             * Saved delivery preference with the current delivery method display. Write responses
             * use the same display as GET: fixed shipping reflects the current method
             * configuration, and quoted shipping shows the last paid shipping amount when
             * available. anyOf[1] (Value): {@link SubscriptionDeliveryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            /**
             * Current delivery issue that blocks collection. Mutually exclusive with
             * upcoming_delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            /**
             * Delivery cadence frozen from the plan. Null when no separate delivery cadence is
             * set; one delivery is made per billing period. Value enum: "daily", "weekly",
             * "monthly", "yearly", null. anyOf[1] (Value): string. Delivery cadence frozen from
             * the plan. Null when no separate delivery cadence is set; one delivery is made per
             * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null. anyOf[2]
             * (Value): null.
             */
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            /**
             * Number of delivery intervals between deliveries. Null when no separate delivery
             * cadence is set. anyOf[1] (Value): integer. Number of delivery intervals between
             * deliveries. Null when no separate delivery cadence is set. Format: int32. minimum:
             * 1. anyOf[2] (Value): null.
             */
            "delivery_interval_count"?: ((number) | (null));
            /**
             * The fee in the recorded contract terms. Present whenever those terms include a fee.
             * It applies only to a cancellation before contract_end_at. Flint never charges it.
             * Later plan changes do not change this fee. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Recorded automatic end condition. Null when no automatic end is set. Cycles count
             * charged billing periods, including imported completed_cycles. Pauses and skips do
             * not use cycles. Already-paid prepaid deliveries continue on their shifted dates,
             * even beyond the end date, and cancellation waits for the last remaining delivery.
             * Skipping defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1] (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded
             * automatic end condition. Null when no automatic end is set. Cycles count charged
             * billing periods, including imported completed_cycles. Pauses and skips do not use
             * cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
             * the end date, and cancellation waits for the last remaining delivery. Skipping
             * defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1].anyOf[1] (Value): {@link SubscriptionEndAfterPreviousAttributes}. The
             * subscription's automatic end condition, measured by charged billing cycles or a
             * saved local calendar date. anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            /**
             * Projected end under the current schedule and committed plan changes, including an
             * earlier scheduled cancellation. A date limit preserves already-paid entitlement
             * without requiring a future charge schedule. A reached cycle limit uses the last paid
             * period end, or current_period_end_at when no paid history exists; that fallback
             * includes any skip or pause extension. A cycle limit with cycles left needs a future
             * charge schedule unless a known scheduled cancellation determines the end. Paid
             * deliveries extend the end to the last paid delivery when it is later. An indefinite
             * pause with paid deliveries owed makes the end unknown. Null when the end cannot be
             * determined or the subscription is canceled. anyOf[1] (Value): string. Projected end
             * under the current schedule and committed plan changes, including an earlier
             * scheduled cancellation. A date limit preserves already-paid entitlement without
             * requiring a future charge schedule. A reached cycle limit uses the last paid period
             * end, or current_period_end_at when no paid history exists; that fallback includes
             * any skip or pause extension. A cycle limit with cycles left needs a future charge
             * schedule unless a known scheduled cancellation determines the end. Paid deliveries
             * extend the end to the last paid delivery when it is later. An indefinite pause with
             * paid deliveries owed makes the end unknown. Null when the end cannot be determined
             * or the subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Who receives the gift, when this is a gift subscription. customer_id stays the
             * purchaser. Flint clears it when the subscription ends and when the purchaser's data
             * is erased. Null when the subscription isn't a gift. anyOf[1] (Value): {@link
             * SubscriptionGiftRecipientPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Renewal or prepaid delivery waiting for stock. Buyers receive only started_at.
             * anyOf[1] (Value): {@link SubscriptionInventoryWaitPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            /**
             * True while an active or trialing subscription on an external billing schedule has no
             * next billing date. anyOf[1] (Value): boolean. True while an active or trialing
             * subscription on an external billing schedule has no next billing date. anyOf[2]
             * (Value): null.
             */
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            /**
             * Latest renewal payment failure while past_due. Omitted when the failed payment used
             * a previous saved card. Buyer responses omit merchant remediation and sensitive
             * decline signals. anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * What each renewal bills. Plan edits do not change it. Adding, changing or swapping a
             * line takes that variant's current catalog price, which then stays until the line
             * changes again. anyOf[1] (Value): Array of {@link
             * SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits do not
             * change it. Adding, changing or swapping a line takes that variant's current catalog
             * price, which then stays until the line changes again. anyOf[1][] (Value): {@link
             * SubscriptionLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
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
             * The billing date whose payment failed, as an RFC3339 timestamp. Present only while
             * status is past_due. anyOf[1] (Value): string. The billing date whose payment failed,
             * as an RFC3339 timestamp. Present only while status is past_due. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "missed_billing_at"?: ((string) | (null));
            /**
             * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present
             * only while a trialing or active subscription has a billing date and isn't set to
             * cancel at the end of its period. Absent when no renewal is scheduled: a subscription
             * in its final billing cycle ends at expires_at, a paused subscription resumes at
             * scheduled_resume_at, a past_due one reports the failed billing date in
             * missed_billing_at and retries at next_retry_at, an incomplete one retries at
             * next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
             * scheduled_cancel_at, and an external schedule awaiting a date reports
             * is_awaiting_billing_schedule. anyOf[1] (Value): string. When Flint next starts a
             * scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or
             * active subscription has a billing date and isn't set to cancel at the end of its
             * period. Absent when no renewal is scheduled: a subscription in its final billing
             * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
             * past_due one reports the failed billing date in missed_billing_at and retries at
             * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins
             * at starts_at, one set to cancel ends at scheduled_cancel_at, and an external
             * schedule awaiting a date reports is_awaiting_billing_schedule. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_billing_at"?: ((string) | (null));
            /**
             * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
             * subscription has an indefinite pause, no delivery is scheduled, or the subscription
             * is canceled. anyOf[1] (Value): string. When the next prepaid delivery order is due,
             * shifted by a timed pause. Null when the subscription has an indefinite pause, no
             * delivery is scheduled, or the subscription is canceled. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_delivery_at"?: ((string) | (null));
            /**
             * When Flint next retries billing automatically: a failed payment's retry, a first
             * payment's retry, a short retry after a temporary issue, or a retry after a Flint
             * review or restriction (see billing_hold). Null when no automatic retry is scheduled.
             * anyOf[1] (Value): string. When Flint next retries billing automatically: a failed
             * payment's retry, a first payment's retry, a short retry after a temporary issue, or
             * a retry after a Flint review or restriction (see billing_hold). Null when no
             * automatic retry is scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "next_retry_at"?: ((string) | (null));
            /**
             * ID of the latest paid subscription order whose shipment has not been dispatched,
             * including a signup order created by subscription billing. The order keeps its
             * committed delivery destination after preference changes and cancellation. Absent
             * when no such order exists. anyOf[1] (Value): string. ID of the latest paid
             * subscription order whose shipment has not been dispatched, including a signup order
             * created by subscription billing. The order keeps its committed delivery destination
             * after preference changes and cancellation. Absent when no such order exists.
             * Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "open_renewal_order_id"?: ((string) | (null));
            /**
             * Unpaid balance of the failed renewal order, including tax, shipping and discounts,
             * after payments and credits. Present only while status is past_due and a positive
             * balance remains. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the subscription is paused: merchant for a pause made with your API key or
             * dashboard, buyer for the buyer's own pause, delivery_action_required for a pause
             * during or after a delivery hold, and payment_failed when renewal payment retries ran
             * out and your dunning settings pause the subscription. Omitted when the subscription
             * is not paused. Value enum: "buyer", "delivery_action_required", "merchant",
             * "payment_failed". anyOf[1] (Value): string. Why the subscription is paused: merchant
             * for a pause made with your API key or dashboard, buyer for the buyer's own pause,
             * delivery_action_required for a pause during or after a delivery hold, and
             * payment_failed when renewal payment retries ran out and your dunning settings pause
             * the subscription. Omitted when the subscription is not paused. Value enum: "buyer",
             * "delivery_action_required", "merchant", "payment_failed". anyOf[2] (Value): null.
             */
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paused_at"?: ((string) | (null));
            /**
             * The delivery hold that expired and paused the subscription. Null when no stored
             * expiry reason exists, including a manual pause during an active hold, or the
             * subscription is no longer paused for delivery action. anyOf[1] (Value): {@link
             * SubscriptionPausedDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            /**
             * The payment link that started this subscription, when there was one. anyOf[1]
             * (Value): string. The payment link that started this subscription, when there was
             * one. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `payment_method`; `null` when expanded and there
             * is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            /**
             * First charge boundary while no card is bound: the later of trial_end_at and
             * next_billing_at during a trial, or the next billing date for an imported period,
             * even when that cycle's charge is zero. Recomputed when the schedule changes. A trial
             * still without a card at its boundary cancels without an order or payment attempt. At
             * that boundary, an imported subscription with a positive charge that still has no
             * card enters its normal dunning schedule without a payment attempt. For an imported
             * subscription, a zero charge completes the renewal without a card and the deadline
             * advances to the following boundary. Null when a card is bound, collection is not
             * scheduled (paused, canceled, or set to cancel at period end), an active or trialing
             * subscription is in its final end_after cycle, or an external schedule has no known
             * boundary. anyOf[1] (Value): string. First charge boundary while no card is bound:
             * the later of trial_end_at and next_billing_at during a trial, or the next billing
             * date for an imported period, even when that cycle's charge is zero. Recomputed when
             * the schedule changes. A trial still without a card at its boundary cancels without
             * an order or payment attempt. At that boundary, an imported subscription with a
             * positive charge that still has no card enters its normal dunning schedule without a
             * payment attempt. For an imported subscription, a zero charge completes the renewal
             * without a card and the deadline advances to the following boundary. Null when a card
             * is bound, collection is not scheduled (paused, canceled, or set to cancel at period
             * end), an active or trialing subscription is in its final end_after cycle, or an
             * external schedule has no known boundary. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "payment_method_due_at"?: ((string) | (null));
            /**
             * Saved payment method used for renewal charges. Null when no card is bound. Bind a
             * card to this subscription with PATCH; changing the customer's default alone does not
             * bind it. anyOf[1] (Value): string. Saved payment method used for renewal charges.
             * Null when no card is bound. Bind a card to this subscription with PATCH; changing
             * the customer's default alone does not bind it. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * The active platform fee rule for the subscription. anyOf[1] (Value): {@link
             * PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Recurring promotions applying to the next charged cycle. Scheduled attachments are
             * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
             * promotions are excluded. anyOf[1] (Value): Array of {@link
             * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
             * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when
             * none apply; signup-only and exhausted promotions are excluded. anyOf[1][] (Value):
             * {@link SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * Whether this subscription was created to prorate its first anchored paid period. Set
             * at creation and never changes; starting on the anchor day still bills a normal full
             * period. anyOf[1] (Value): boolean. Whether this subscription was created to prorate
             * its first anchored paid period. Set at creation and never changes; starting on the
             * anchor day still bills a normal full period. anyOf[2] (Value): null.
             */
            "prorate_first_period"?: ((boolean) | (null));
            /**
             * What one billing period's items cost before discounts, shipping, and tax: each
             * line's price with modifiers, times quantity. It changes when items, quantity, or the
             * plan change; editing the plan doesn't change it. For the next charge, use a
             * subscription preview in next_renewal mode. `null` when a cancellation succeeds but
             * Flint couldn't load the billing snapshot afterward, so the cancel response returns
             * it as null. Retrieve the subscription again to get it. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Charges left for a cycle limit, bounded by an earlier scheduled cancellation. Null
             * when there is no cycle limit or the subscription is canceled. anyOf[1] (Value):
             * integer. Charges left for a cycle limit, bounded by an earlier scheduled
             * cancellation. Null when there is no cycle limit or the subscription is canceled.
             * Format: uint64. minimum: 0. anyOf[2] (Value): null.
             */
            "remaining_cycles"?: ((number) | (null));
            /**
             * Paid deliveries whose delivery order Flint hasn't created yet. A paid period starts
             * with deliveries_per_period minus one. When delivery_hold is present and this count
             * is positive, fixing delivery releases an already-paid delivery with shipping waived
             * and no new charge. A next_renewal preview still estimates the next paid billing
             * cycle. Skips, holds, and pauses consume none. Frozen on cancellation. An automatic
             * refund after customer deletion can cover prepaid deliveries from a charge Flint was
             * still recording when the subscription was canceled. anyOf[1] (Value): integer. Paid
             * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
             * deliveries_per_period minus one. When delivery_hold is present and this count is
             * positive, fixing delivery releases an already-paid delivery with shipping waived and
             * no new charge. A next_renewal preview still estimates the next paid billing cycle.
             * Skips, holds, and pauses consume none. Frozen on cancellation. An automatic refund
             * after customer deletion can cover prepaid deliveries from a charge Flint was still
             * recording when the subscription was canceled. Format: int32. minimum: 0. maximum:
             * 23. anyOf[2] (Value): null.
             */
            "remaining_prepaid_deliveries"?: ((number) | (null));
            /**
             * When Flint accepted a pending resume request. Set only while paused with a resume
             * Flint has not applied yet. Clears when Flint resumes the subscription or refuses the
             * request. `null` when the subscription isn't paused or no resume request is pending.
             * anyOf[1] (Value): string. When Flint accepted a pending resume request. Set only
             * while paused with a resume Flint has not applied yet. Clears when Flint resumes the
             * subscription or refuses the request. `null` when the subscription isn't paused or no
             * resume request is pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "resume_requested_at"?: ((string) | (null));
            /**
             * When the scheduled cancellation takes effect. This is trial_end_at while trialing,
             * current_period_end_at while active, or the automatic retry date that the
             * cancellation replaced while past_due. Paid deliveries extend it to the last paid
             * delivery when it is later. Null when cancel_at_period_end is false or no
             * cancellation time is available. anyOf[1] (Value): string. When the scheduled
             * cancellation takes effect. This is trial_end_at while trialing,
             * current_period_end_at while active, or the automatic retry date that the
             * cancellation replaced while past_due. Paid deliveries extend it to the last paid
             * delivery when it is later. Null when cancel_at_period_end is false or no
             * cancellation time is available. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "scheduled_cancel_at"?: ((string) | (null));
            /**
             * Frozen target terms for the next charged renewal. Null when no plan change is
             * scheduled. Cancel with scheduled_plan_change: null on PATCH; replace through
             * change-plan. anyOf[1] (Value): {@link
             * SubscriptionScheduledPlanChangePreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            /**
             * Attached promotions whose first_cycle is after the next charged cycle,
             * completed_cycles + 1. Always present; empty when no promotions are scheduled.
             * anyOf[1] (Value): Array of {@link SubscriptionPromotionPreviousAttributes}. Attached
             * promotions whose first_cycle is after the next charged cycle, completed_cycles + 1.
             * Always present; empty when no promotions are scheduled. anyOf[1][] (Value): {@link
             * SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * When a pause with a length (pause_duration_cycles) resumes on its own: that many
             * delivery intervals after paused_at on a prepaid subscription, or billing intervals
             * otherwise. Null when the subscription is not paused or the pause has no length, such
             * as a pause until you resume it or the pause Flint starts when a delivery hold runs
             * out. anyOf[1] (Value): string. When a pause with a length (pause_duration_cycles)
             * resumes on its own: that many delivery intervals after paused_at on a prepaid
             * subscription, or billing intervals otherwise. Null when the subscription is not
             * paused or the pause has no length, such as a pause until you resume it or the pause
             * Flint starts when a delivery hold runs out. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_resume_at"?: ((string) | (null));
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified. anyOf[1] (Value): {@link
             * SubscriptionServiceLocationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            /**
             * When a scheduled start's first billing period begins. Present only until that first
             * payment succeeds. anyOf[1] (Value): string. When a scheduled start's first billing
             * period begins. Present only until that first payment succeeds. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "starts_at"?: ((string) | (null));
            /**
             * Where the subscription is in its lifecycle. Each value says what it means. Value
             * enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
             * "scheduled". anyOf[1] (Value): string. Where the subscription is in its lifecycle.
             * Each value says what it means. Value enum: "trialing", "active", "paused",
             * "past_due", "canceled", "incomplete", "scheduled". anyOf[2] (Value): null.
             */
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            /**
             * Stable identifier of the subscription. anyOf[1] (Value): string. Stable identifier
             * of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value):
             * null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * Subscription plan ID. Omitted when terms_type is subscription_offer. anyOf[1]
             * (Value): string. Subscription plan ID. Omitted when terms_type is
             * subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value):
             * null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Merchant actions allowed by the subscription's state. A route can still refuse a
             * listed action for a transient reason, such as a renewal already in progress, with
             * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[1] (Value):
             * Array of string. Merchant actions allowed by the subscription's state. A route can
             * still refuse a listed action for a transient reason, such as a renewal already in
             * progress, with its own error. Always present with merchant credentials. [] enum:
             * "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
             * "change_quantity". anyOf[1][] (Value): string. Value enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            /**
             * The tax the subscription's renewal, setup fee and plan change orders use. `null`
             * when they follow `tax.default_enabled` and `tax.default_calculation` from your
             * settings. Returned only to merchant credentials; omitted for buyer credentials.
             * Always present with merchant credentials. anyOf[1] (Value): {@link
             * SubscriptionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            /**
             * Terms come from the subscription plan in subscription_plan_id, or from subscription
             * offers identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[1] (Value): string. Terms come from
             * the subscription plan in subscription_plan_id, or from subscription offers
             * identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[2] (Value): null.
             */
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            /**
             * ID of the test clock the subscription's customer was created on. The subscription
             * bills at the clock's time. Present only when the customer is on a test clock.
             * Included only in merchant responses and omitted from buyer responses. anyOf[1]
             * (Value): string. ID of the test clock the subscription's customer was created on.
             * The subscription bills at the clock's time. Present only when the customer is on a
             * test clock. Included only in merchant responses and omitted from buyer responses.
             * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". anyOf[2] (Value): null.
             */
            "test_clock_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "trial_end_at"?: ((string) | (null));
            /**
             * Delivery issue forecast for the next renewal at renewal_at. Mutually exclusive with
             * delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Goes up with every change to the subscription, including renewals and other changes
             * Flint makes. Send it as `expected_version` to apply an update only if nothing
             * changed. anyOf[1] (Value): integer. Goes up with every change to the subscription,
             * including renewals and other changes Flint makes. Send it as `expected_version` to
             * apply an update only if nothing changed. Format: uint64. minimum: 0. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "subscription.resumed". */
    "event_type"?: "subscription.resumed";
});
/** Frozen target terms that apply at the next charged renewal. */
export type SubscriptionScheduledPlanChange = {
    /** The frozen target billing interval. Value enum: "daily", "weekly", "monthly", "yearly". */
    "billing_interval": "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /** Number of target billing_interval units between charges. Format: int32. */
    "billing_interval_count": number;
    /**
     * Expected boundary from the current billing schedule. Null when the subscription is paused
     * without a scheduled resume or is waiting for an external billing date. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "effective_at": string | null;
    /**
     * Frozen target lines, including buyer quantity permissions and bounds. [] (Value): {@link
     * SubscriptionLineItem}. An item included in a customer's recurring purchase.
     */
    "line_items": Array<SubscriptionLineItem>;
    /**
     * Frozen item subtotal per target billing period, before discounts, shipping, and tax.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "recurring_subtotal_money": MoneyValue;
    /** Who scheduled the plan change. Value enum: "buyer", "merchant". */
    "requested_by": "buyer" | "merchant" | (string & {});
    /** When the plan change was scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "scheduled_at": string;
    /**
     * The scheduled target subscription plan. pattern: ^plan_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id": string;
};
export type SubscriptionScheduledPlanChangePreviousAttributes = {
    /**
     * The frozen target billing interval. Value enum: "daily", "weekly", "monthly", "yearly".
     * anyOf[1] (Value): string. The frozen target billing interval. Value enum: "daily", "weekly",
     * "monthly", "yearly". anyOf[2] (Value): null.
     */
    "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
    /**
     * Number of target billing_interval units between charges. anyOf[1] (Value): integer. Number
     * of target billing_interval units between charges. Format: int32. anyOf[2] (Value): null.
     */
    "billing_interval_count"?: ((number) | (null));
    /**
     * Expected boundary from the current billing schedule. Null when the subscription is paused
     * without a scheduled resume or is waiting for an external billing date. anyOf[1] (Value):
     * string. Expected boundary from the current billing schedule. Null when the subscription is
     * paused without a scheduled resume or is waiting for an external billing date. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "effective_at"?: ((string) | (null));
    /**
     * Frozen target lines, including buyer quantity permissions and bounds. anyOf[1] (Value):
     * Array of {@link SubscriptionLineItemPreviousAttributes}. Frozen target lines, including
     * buyer quantity permissions and bounds. anyOf[1][] (Value): {@link
     * SubscriptionLineItemPreviousAttributes}. anyOf[2] (Value): null.
     */
    "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
    /**
     * Frozen item subtotal per target billing period, before discounts, shipping, and tax.
     * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Who scheduled the plan change. Value enum: "buyer", "merchant". anyOf[1] (Value): string.
     * Who scheduled the plan change. Value enum: "buyer", "merchant". anyOf[2] (Value): null.
     */
    "requested_by"?: (("buyer" | "merchant" | (string & {})) | (null));
    /**
     * When the plan change was scheduled. anyOf[1] (Value): string. When the plan change was
     * scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "scheduled_at"?: ((string) | (null));
    /**
     * The scheduled target subscription plan. anyOf[1] (Value): string. The scheduled target
     * subscription plan. pattern: ^plan_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value): null.
     */
    "subscription_plan_id"?: ((string) | (null));
};
/**
 * The address where a subscription's service is delivered, with the saved customer address it came
 * from.
 */
export type SubscriptionServiceLocation = {
    /**
     * The address where the service is performed. Flint copies it when the subscription is
     * created, so later edits to the customer's saved address don't change it. A postal address.
     * Every address has country. Addresses Flint checked as complete (customer and saved
     * addresses, merchant, location, invoice, order delivery destination, tax identity,
     * fulfillment recipient and pickup addresses) always have line1 and city, and US ones always
     * have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax
     * locations hold only what was provided, such as postal_code and country.
     */
    "address"?: Address;
    /**
     * ID of the saved customer address the location was copied from. Omitted when the location was
     * sent as an inline address. Example: "caddr_01KEZF7C00K2Q127FBJAXWB0FP".
     */
    "customer_address_id"?: string;
    /**
     * Customer that owns customer_address_id. Null when customer_address_id is absent or withheld
     * from the buyer projection. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string | null;
};
/** The `address` variant of `SubscriptionServiceLocationInput`. */
export type SubscriptionServiceLocationInputAddress = {
    /**
     * The address where the service is performed. Flint copies it. A complete postal address.
     * State and postal_code are required for US addresses and optional for other countries. Send
     * null or omit line2, state, and postal_code when the address has none.
     */
    "address": AddressRequest;
    /**
     * How the service location is given: a saved customer address or an inline address. Value
     * enum: "address".
     */
    "type": "address" | (string & {});
};
/** The `address` variant of `SubscriptionServiceLocationInput`. */
export type SubscriptionServiceLocationInputAddressInput = {
    /**
     * The address where the service is performed. Flint copies it. A complete postal address.
     * State and postal_code are required for US addresses and optional for other countries. Send
     * null or omit line2, state, and postal_code when the address has none.
     */
    "address": AddressRequestInput;
    /**
     * How the service location is given: a saved customer address or an inline address. Value
     * enum: "address".
     */
    "type": "address";
};
/** The `customer_address` variant of `SubscriptionServiceLocationInput`. */
export type SubscriptionServiceLocationInputCustomerAddress = {
    /**
     * ID of a saved address of the subscription's customer. Flint copies the address. minLength:
     * 1. Example: "caddr_01KEZF7C00K2Q127FBJAXWB0FP".
     */
    "customer_address_id": string;
    /**
     * How the service location is given: a saved customer address or an inline address. Value
     * enum: "customer_address".
     */
    "type": "customer_address" | (string & {});
};
/** The `customer_address` variant of `SubscriptionServiceLocationInput`. */
export type SubscriptionServiceLocationInputCustomerAddressInput = {
    /**
     * ID of a saved address of the subscription's customer. Flint copies the address. minLength:
     * 1. Example: "caddr_01KEZF7C00K2Q127FBJAXWB0FP".
     */
    "customer_address_id": string;
    /**
     * How the service location is given: a saved customer address or an inline address. Value
     * enum: "customer_address".
     */
    "type": "customer_address";
};
export type SubscriptionServiceLocationPreviousAttributes = {
    /**
     * The address where the service is performed. Flint copies it when the subscription is
     * created, so later edits to the customer's saved address don't change it. anyOf[1] (Value):
     * {@link AddressPreviousAttributes}. anyOf[2] (Value): null.
     */
    "address"?: ((AddressPreviousAttributes) | (null));
    /**
     * ID of the saved customer address the location was copied from. Omitted when the location was
     * sent as an inline address. anyOf[1] (Value): string. ID of the saved customer address the
     * location was copied from. Omitted when the location was sent as an inline address. Example:
     * "caddr_01KEZF7C00K2Q127FBJAXWB0FP". anyOf[2] (Value): null.
     */
    "customer_address_id"?: ((string) | (null));
    /**
     * Customer that owns customer_address_id. Null when customer_address_id is absent or withheld
     * from the buyer projection. anyOf[1] (Value): string. Customer that owns customer_address_id.
     * Null when customer_address_id is absent or withheld from the buyer projection. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value): null.
     */
    "customer_id"?: ((string) | (null));
};
/**
 * Where a subscription's service is delivered: a saved customer address by ID, or a new address.
 */
export type SubscriptionServiceLocationRequest = ((SubscriptionServiceLocationInputCustomerAddress)
    | (SubscriptionServiceLocationInputAddress)
    | (Record<string, unknown>));
/**
 * Where a subscription's service is delivered: a saved customer address by ID, or a new address.
 */
export type SubscriptionServiceLocationRequestInput = ((SubscriptionServiceLocationInputCustomerAddressInput)
    | (SubscriptionServiceLocationInputAddressInput));
/**
 * Subscription settings: the default billing schedule owner, dunning retry days and end action,
 * and the backorder email.
 */
export type SubscriptionSettings = {
    /**
     * Who sets billing dates for a new subscription that doesn't send `billing_schedule`. Defaults
     * to `flint`. Value enum: "flint", "external".
     */
    "default_billing_schedule_owner"?: "flint" | "external" | (string & {});
    /**
     * What happens to a subscription that Flint bills when every payment retry has failed.
     * Defaults to `cancel`. Value enum: "cancel", "pause", "notify_only".
     */
    "dunning_end_action"?: "cancel" | "pause" | "notify_only" | (string & {});
    /**
     * Days automatic payment retries run after a renewal fails, from 1 to 90. Defaults to 16.
     * Format: int32. minimum: 1. maximum: 90. Default: 16.
     */
    "dunning_retry_days"?: number;
    /**
     * What happens to a subscription with an external billing schedule when every payment retry
     * has failed. Defaults to `notify_only`. Value enum: "cancel", "pause", "notify_only".
     */
    "external_dunning_end_action"?: "cancel" | "pause" | "notify_only" | (string & {});
    /** Whether Flint emails the buyer when a renewal waits on stock. Defaults to false. */
    "send_backordered_email"?: boolean;
};
/**
 * Subscription settings: the default billing schedule owner, dunning retry days and end action,
 * and the backorder email.
 */
export type SubscriptionSettingsRequestInput = {
    /**
     * Who sets billing dates for a new subscription that doesn't send `billing_schedule`. Defaults
     * to `flint`. Value enum: "flint", "external".
     */
    "default_billing_schedule_owner"?: "flint" | "external";
    /**
     * What happens to a subscription that Flint bills when every payment retry has failed.
     * Defaults to `cancel`. Value enum: "cancel", "pause", "notify_only".
     */
    "dunning_end_action"?: "cancel" | "pause" | "notify_only";
    /**
     * Days automatic payment retries run after a renewal fails, from 1 to 90. Defaults to 16.
     * Format: int32. minimum: 1. maximum: 90. Default: 16.
     */
    "dunning_retry_days"?: number;
    /**
     * What happens to a subscription with an external billing schedule when every payment retry
     * has failed. Defaults to `notify_only`. Value enum: "cancel", "pause", "notify_only".
     */
    "external_dunning_end_action"?: "cancel" | "pause" | "notify_only";
    /** Whether Flint emails the buyer when a renewal waits on stock. Defaults to false. */
    "send_backordered_email"?: boolean;
};
/**
 * The half-open period [period_start_at, period_end_at) includes its start and excludes its end.
 * Amounts and payments_count use currency; customer and subscription counts span currencies.
 */
export type SubscriptionSnapshotMetrics = {
    /**
     * Current mrr_money multiplied by 12, in currency, including active subscriptions scheduled to
     * cancel. Annualizes the current discounted rate without forecasting future charges or
     * discount expiration. Independent of the requested period. The half-open period
     * [period_start_at, period_end_at) includes its start and excludes its end. Amounts and
     * payments_count use currency; customer and subscription counts span currencies. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "arr_money": MoneyValue;
    /**
     * Monthly recurring merchandise revenue from active and past_due billing snapshots, including
     * active subscriptions scheduled to cancel and those on billing hold. Reflects frozen
     * promotions applicable to the next charged cycle, restricted to currency. Excludes tax,
     * shipping, setup fees, and one-time adjustments. Each subscription is normalized and rounded
     * separately after discounts. Independent of the requested period. The half-open period
     * [period_start_at, period_end_at) includes its start and excludes its end. Amounts and
     * payments_count use currency; customer and subscription counts span currencies. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "mrr_money": MoneyValue;
    /**
     * Current subscription counts by status across currencies; independent of the requested
     * period. The half-open period [period_start_at, period_end_at) includes its start and
     * excludes its end. Amounts and payments_count use currency; customer and subscription counts
     * span currencies. Counts of current subscriptions by status, across currencies.
     */
    "status_counts": SubscriptionStatusCounts;
};
/** Counts of current subscriptions by status, across currencies. */
export type SubscriptionStatusCounts = {
    /**
     * Current subscriptions with status active, across currencies, including those scheduled to
     * cancel or on a billing hold. Matches GET /v1/subscriptions?status=active. Format: int64.
     */
    "active_count": number;
    /**
     * Subset of active_count: active subscriptions across currencies with a billing_hold,
     * including those scheduled to cancel. A subscription can be in both this and canceling_count.
     * Not added to the status counts. Format: int64.
     */
    "billing_hold_count": number;
    /**
     * Current subscriptions with this status, across currencies. Selected by current subscription
     * status, independent of the requested half-open period. Format: int64.
     */
    "canceled_count": number;
    /**
     * Subset of active_count plus trialing_count: active or trialing subscriptions across
     * currencies that are scheduled to cancel at the end of their current period
     * (cancel_at_period_end). Not added to the status counts. Format: int64.
     */
    "canceling_count": number;
    /**
     * Current subscriptions with this status, across currencies. Selected by current subscription
     * status, independent of the requested half-open period. Format: int64.
     */
    "incomplete_count": number;
    /**
     * Current subscriptions with this status, across currencies. Selected by current subscription
     * status, independent of the requested half-open period. Format: int64.
     */
    "past_due_count": number;
    /**
     * Current subscriptions with this status, across currencies. Selected by current subscription
     * status, independent of the requested half-open period. Format: int64.
     */
    "paused_count": number;
    /**
     * Current subscriptions with this status, across currencies. Selected by current subscription
     * status, independent of the requested half-open period. Format: int64.
     */
    "scheduled_count": number;
    /**
     * Current subscriptions with status trialing, across currencies, including those scheduled to
     * cancel. Matches GET /v1/subscriptions?status=trialing. Format: int64.
     */
    "trialing_count": number;
};
/**
 * A proposed item swap for a buyer renewal preview: the subscription line item and the variant to
 * price in its place.
 */
export type SubscriptionSwapPreviewRequest = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * ID of the subscription line item to swap. minLength: 1. pattern:
     * ^sli_[0-9A-HJKMNP-TV-Z]{26}$. Example: "sli_01KEZF7C00PPWVJ2N321V84ASA".
     */
    "subscription_line_item_id": string;
    /**
     * ID of the variant to price in place of the line item's current variant. minLength: 1.
     * pattern: ^var_[0-9A-HJKMNP-TV-Z]{26}$. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id": string;
};
/**
 * A proposed item swap for a buyer renewal preview: the subscription line item and the variant to
 * price in its place.
 */
export type SubscriptionSwapPreviewRequestInput = SubscriptionSwapPreviewRequest;
/**
 * The tax the subscription's renewal, setup fee and plan change orders use. Returned only to
 * merchant credentials; omitted for buyer credentials.
 */
export type SubscriptionTax = {
    /**
     * How the subscription's orders calculate tax. `null` when they use `tax.default_calculation`
     * from your settings, where a `provided` default means automatic. anyOf[1] (Value): {@link
     * CheckoutTaxCalculation}. Replaced as a whole: send every field you want to keep. `automatic`
     * calculates tax through your tax connection. `external` takes the tax your tax calculation
     * callback returns, and requires `components_source: callback`, because Flint creates the
     * subscription's orders and nobody can send their components. anyOf[2] (Value): null.
     */
    "calculation": ((CheckoutTaxCalculation) | (null));
    /** Whether the subscription's orders calculate tax. */
    "enabled": boolean;
};
/**
 * Replaced as a whole: send every field you want to keep. `automatic` calculates tax through your
 * tax connection. `external` takes the tax your tax calculation callback returns, and requires
 * `components_source: callback`, because Flint creates the subscription's orders and nobody can
 * send their components.
 */
export type SubscriptionTaxCalculationRequestInput = {
    /**
     * Where external tax comes from. Only `callback` is accepted: Flint asks the tax calculation
     * callback selected in `tax.calculation_callback_id`. Required with mode `external`; not
     * allowed with `automatic`. Value enum: "callback".
     */
    "components_source"?: "callback";
    /** How the subscription's orders calculate tax. Value enum: "automatic", "external". */
    "mode": "automatic" | "external";
};
export type SubscriptionTaxPreviousAttributes = {
    /**
     * How the subscription's orders calculate tax. `null` when they use `tax.default_calculation`
     * from your settings, where a `provided` default means automatic. anyOf[1] (Value): {@link
     * CheckoutTaxCalculationPreviousAttributes}. anyOf[2] (Value): null.
     */
    "calculation"?: ((CheckoutTaxCalculationPreviousAttributes) | (null));
    /**
     * Whether the subscription's orders calculate tax. anyOf[1] (Value): boolean. Whether the
     * subscription's orders calculate tax. anyOf[2] (Value): null.
     */
    "enabled"?: ((boolean) | (null));
};
/** Replaced as a whole: send every field you want to keep. */
export type SubscriptionTaxRequest = {
    /**
     * How the subscription's orders calculate tax while `enabled` is `true`. Omit it, or send
     * `null`, to use `tax.default_calculation` from your settings, where a `provided` default
     * means automatic. Not allowed while `enabled` is `false`. anyOf[1] (Value): {@link
     * CheckoutTaxCalculation}. Replaced as a whole: send every field you want to keep. `automatic`
     * calculates tax through your tax connection. `external` takes the tax your tax calculation
     * callback returns, and requires `components_source: callback`, because Flint creates the
     * subscription's orders and nobody can send their components. anyOf[2] (Value): null.
     */
    "calculation"?: ((CheckoutTaxCalculation) | (null));
    /** Whether the subscription's orders calculate tax. */
    "enabled": boolean;
};
/** Replaced as a whole: send every field you want to keep. */
export type SubscriptionTaxRequestInput = {
    /**
     * How the subscription's orders calculate tax while `enabled` is `true`. Omit it, or send
     * `null`, to use `tax.default_calculation` from your settings, where a `provided` default
     * means automatic. Not allowed while `enabled` is `false`. anyOf[1] (Value): {@link
     * SubscriptionTaxCalculationRequestInput}. Replaced as a whole: send every field you want to
     * keep. `automatic` calculates tax through your tax connection. `external` takes the tax your
     * tax calculation callback returns, and requires `components_source: callback`, because Flint
     * creates the subscription's orders and nobody can send their components. anyOf[2] (Value):
     * null.
     */
    "calculation"?: ((SubscriptionTaxCalculationRequestInput) | (null));
    /** Whether the subscription's orders calculate tax. */
    "enabled": boolean;
};
/**
 * Subscription terms from either a subscription plan or subscription offers, selected by `type`.
 */
export type SubscriptionTermsRequest = ((SubscriptionPlanTermsRequest) | (SubscriptionOfferTermsRequest) | (Record<string, unknown>));
/**
 * Subscription terms from either a subscription plan or subscription offers, selected by `type`.
 */
export type SubscriptionTermsRequestInput = ((SubscriptionPlanTermsRequestInput) | (SubscriptionOfferTermsRequestInput));
export type SubscriptionTrialEndingEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookSubscription;
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "subscription.trial_ending";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookSubscription;
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "subscription.trial_ending";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "subscription.trial_ending";
});
/**
 * The `subscription.trial_ending` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type SubscriptionTrialEndingInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookSubscription}. The resource snapshot, without
     * expansions. Webhooks omit no additional fields.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /** The resource snapshot, without expansions. Webhooks omit no additional fields. */
        "object": WebhookSubscription;
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "subscription.trial_ending". */
    "event_type"?: "subscription.trial_ending";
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
 * The `subscription.trial_ending` webhook payload for the `merchant` event source. Fields shared
 * by merchant webhook payloads.
 */
export type SubscriptionTrialEndingMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookSubscription}. The resource snapshot, without
     * expansions. Webhooks omit no additional fields.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /** The resource snapshot, without expansions. Webhooks omit no additional fields. */
        "object": WebhookSubscription;
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "subscription.trial_ending". */
    "event_type"?: "subscription.trial_ending";
});
/**
 * A delivery problem detected for an upcoming renewal that will hold the subscription's delivery,
 * and who can fix it.
 */
export type SubscriptionUpcomingDeliveryHold = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "detected_at": string;
    /**
     * Who can clear the problem. `method_unavailable` problems are `buyer` when buyers can update
     * delivery and another offered method can serve the subscription. They are `merchant` when
     * your `customer_account.buyer_capabilities.can_update_delivery` is false, or when the method
     * was revoked and no other offered method can serve the subscription. Value enum: "buyer",
     * "merchant".
     */
    "fixable_by": "buyer" | "merchant" | (string & {});
    /**
     * Why the subscription's delivery needs attention. Value enum: "method_unavailable",
     * "destination_not_served", "rate_unavailable".
     */
    "reason": "method_unavailable" | "destination_not_served" | "rate_unavailable" | (string & {});
    /**
     * Time of the next renewal affected by this delivery issue. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "renewal_at": string;
};
export type SubscriptionUpcomingDeliveryHoldPreviousAttributes = {
    /**
     * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "detected_at"?: ((string) | (null));
    /**
     * Who can clear the problem. `method_unavailable` problems are `buyer` when buyers can update
     * delivery and another offered method can serve the subscription. They are `merchant` when
     * your `customer_account.buyer_capabilities.can_update_delivery` is false, or when the method
     * was revoked and no other offered method can serve the subscription. Value enum: "buyer",
     * "merchant". anyOf[1] (Value): string. Who can clear the problem. `method_unavailable`
     * problems are `buyer` when buyers can update delivery and another offered method can serve
     * the subscription. They are `merchant` when your
     * `customer_account.buyer_capabilities.can_update_delivery` is false, or when the method was
     * revoked and no other offered method can serve the subscription. Value enum: "buyer",
     * "merchant". anyOf[2] (Value): null.
     */
    "fixable_by"?: (("buyer" | "merchant" | (string & {})) | (null));
    /**
     * Why the subscription's delivery needs attention. Value enum: "method_unavailable",
     * "destination_not_served", "rate_unavailable". anyOf[1] (Value): string. Why the
     * subscription's delivery needs attention. Value enum: "method_unavailable",
     * "destination_not_served", "rate_unavailable". anyOf[2] (Value): null.
     */
    "reason"?: (("method_unavailable" | "destination_not_served" | "rate_unavailable" | (string & {})) | (null));
    /**
     * Time of the next renewal affected by this delivery issue. anyOf[1] (Value): string. Time of
     * the next renewal affected by this delivery issue. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "renewal_at"?: ((string) | (null));
};
export type SubscriptionUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookSubscription;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "billing_anchor_day"?: ((number) | (null));
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            "billing_interval_count"?: ((number) | (null));
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            "cancel_at_period_end"?: ((boolean) | (null));
            "canceled_at"?: ((string) | (null));
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            "checkout_session_id"?: ((string) | (null));
            "client_reference"?: ((string) | (null));
            "completed_cycles"?: ((number) | (null));
            "contract_end_at"?: ((string) | (null));
            "contract_start_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "current_period_end_at"?: ((string) | (null));
            "current_period_start_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deliveries_per_period"?: ((number) | (null));
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            "delivery_interval_count"?: ((number) | (null));
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            "expires_at"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "missed_billing_at"?: ((string) | (null));
            "next_billing_at"?: ((string) | (null));
            "next_delivery_at"?: ((string) | (null));
            "next_retry_at"?: ((string) | (null));
            "open_renewal_order_id"?: ((string) | (null));
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            "paused_at"?: ((string) | (null));
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            "payment_method_due_at"?: ((string) | (null));
            "payment_method_id"?: ((string) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "prorate_first_period"?: ((boolean) | (null));
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            "remaining_cycles"?: ((number) | (null));
            "remaining_prepaid_deliveries"?: ((number) | (null));
            "resume_requested_at"?: ((string) | (null));
            "scheduled_cancel_at"?: ((string) | (null));
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "scheduled_resume_at"?: ((string) | (null));
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            "starts_at"?: ((string) | (null));
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "trial_end_at"?: ((string) | (null));
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "subscription.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookSubscription;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "billing_anchor_day"?: ((number) | (null));
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            "billing_interval_count"?: ((number) | (null));
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            "cancel_at_period_end"?: ((boolean) | (null));
            "canceled_at"?: ((string) | (null));
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            "checkout_session_id"?: ((string) | (null));
            "client_reference"?: ((string) | (null));
            "completed_cycles"?: ((number) | (null));
            "contract_end_at"?: ((string) | (null));
            "contract_start_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "current_period_end_at"?: ((string) | (null));
            "current_period_start_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deliveries_per_period"?: ((number) | (null));
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            "delivery_interval_count"?: ((number) | (null));
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            "expires_at"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "missed_billing_at"?: ((string) | (null));
            "next_billing_at"?: ((string) | (null));
            "next_delivery_at"?: ((string) | (null));
            "next_retry_at"?: ((string) | (null));
            "open_renewal_order_id"?: ((string) | (null));
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            "paused_at"?: ((string) | (null));
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            "payment_method_due_at"?: ((string) | (null));
            "payment_method_id"?: ((string) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "prorate_first_period"?: ((boolean) | (null));
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            "remaining_cycles"?: ((number) | (null));
            "remaining_prepaid_deliveries"?: ((number) | (null));
            "resume_requested_at"?: ((string) | (null));
            "scheduled_cancel_at"?: ((string) | (null));
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "scheduled_resume_at"?: ((string) | (null));
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            "starts_at"?: ((string) | (null));
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "trial_end_at"?: ((string) | (null));
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "subscription.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "subscription.updated";
});
/**
 * The `subscription.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type SubscriptionUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookSubscription}. The resource snapshot, without
     * expansions. Webhooks omit no additional fields. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.billing_anchor_day (Optional): integer
     * or null. UTC day of the month used for monthly and yearly billing. Applies only to
     * Flint-owned schedules. previous_attributes.billing_anchor_day.anyOf[1] (Value): integer. UTC
     * day of the month used for monthly and yearly billing. Applies only to Flint-owned schedules.
     * Format: int32. minimum: 1. maximum: 31. previous_attributes.billing_anchor_day.anyOf[2]
     * (Value): null. previous_attributes.billing_hold (Optional): {@link
     * SubscriptionBillingHoldPreviousAttributes} or null. Why billing is delayed, and since when.
     * Not a card decline: payment recovery hasn't started. When Flint retries on its own,
     * next_retry_at holds the time. A short automatic retry after a temporary issue is not a
     * billing hold: the subscription keeps its status, with next_retry_at set. Cleared when
     * billing succeeds, the schedule is replaced, the subscription is paused or canceled, or a
     * card decline starts payment recovery. Customer-session responses use a separate billing_hold
     * shape with a buyer-safe reason. previous_attributes.billing_hold.anyOf[1] (Value): {@link
     * SubscriptionBillingHoldPreviousAttributes}. previous_attributes.billing_hold.anyOf[2]
     * (Value): null. previous_attributes.billing_interval (Optional): string or null. How often
     * the subscription bills now. Read with billing_interval_count: monthly with a count of 3
     * bills quarterly. A change applies from the next renewal that has not been paid;
     * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[1] (Value): string. How often the subscription
     * bills now. Read with billing_interval_count: monthly with a count of 3 bills quarterly. A
     * change applies from the next renewal that has not been paid; next_billing_at does not move.
     * Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_count (Optional): integer or null. Number of
     * billing_interval units between charges. Changes with billing_interval.
     * previous_attributes.billing_interval_count.anyOf[1] (Value): integer. Number of
     * billing_interval units between charges. Changes with billing_interval. Format: int32.
     * previous_attributes.billing_interval_count.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_options (Optional): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * previous_attributes.billing_interval_options.anyOf[1] (Value): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * maxItems: 12. uniqueItems: true. previous_attributes.billing_interval_options.anyOf[1][]
     * (Value): {@link SubscriptionIntervalOptionPreviousAttributes}.
     * previous_attributes.billing_interval_options.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_owner (Optional): string or null. Who supplies billing
     * dates: flint advances the schedule after each paid renewal; external uses dates you supply.
     * Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}. Value enum:
     * "flint", "external". previous_attributes.billing_schedule_owner.anyOf[1] (Value): string.
     * Who supplies billing dates: flint advances the schedule after each paid renewal; external
     * uses dates you supply. Change it with billing_schedule on PATCH
     * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
     * previous_attributes.billing_schedule_owner.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_waiting_started_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.billing_schedule_waiting_started_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.billing_schedule_waiting_started_at.anyOf[2] (Value): null.
     * previous_attributes.cancel_at_period_end (Optional): boolean or null. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[1] (Value): boolean. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[2] (Value): null.
     * previous_attributes.canceled_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.canceled_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.canceled_at.anyOf[2]
     * (Value): null. previous_attributes.cancellation_details (Optional): {@link
     * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when, and
     * why. Present once a cancellation is requested, whether it takes effect at the end of the
     * billing period or right away. Omitted when no one asked, and removed when a scheduled
     * cancellation is undone. See cancellation_reason for voluntary and payment-related
     * cancellations. previous_attributes.cancellation_details.anyOf[1] (Value): {@link
     * SubscriptionCancellationDetailsPreviousAttributes}.
     * previous_attributes.cancellation_details.anyOf[2] (Value): null.
     * previous_attributes.cancellation_reason (Optional): string or null. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[1] (Value): string. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_id (Optional): string or null. ID of the checkout
     * session that created this subscription. Null when the subscription was created directly or
     * before Flint recorded this link. previous_attributes.checkout_session_id.anyOf[1] (Value):
     * string. ID of the checkout session that created this subscription. Null when the
     * subscription was created directly or before Flint recorded this link. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_id.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * minLength: 1. maxLength: 255. previous_attributes.client_reference.anyOf[2] (Value): null.
     * previous_attributes.completed_cycles (Optional): integer or null. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one.
     * previous_attributes.completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
     * previous_attributes.completed_cycles.anyOf[2] (Value): null.
     * previous_attributes.contract_end_at (Optional): string or null. When the recorded contract
     * term ends. Does not move when the subscription pauses or changes plan. Flint does not stop
     * the buyer from canceling earlier. previous_attributes.contract_end_at.anyOf[1] (Value):
     * string. When the recorded contract term ends. Does not move when the subscription pauses or
     * changes plan. Flint does not stop the buyer from canceling earlier. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_end_at.anyOf[2] (Value): null.
     * previous_attributes.contract_start_at (Optional): string or null. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan.
     * previous_attributes.contract_start_at.anyOf[1] (Value): string. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_start_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.current_period_end_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.current_period_end_at.anyOf[1] (Value): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_end_at.anyOf[2] (Value): null.
     * previous_attributes.current_period_start_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_start_at.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Present only when `expand` includes `customer`; `null` when expanded and there is
     * no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The customer this
     * subscription bills. previous_attributes.customer_id.anyOf[1] (Value): string. The customer
     * this subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deliveries_per_period (Optional): integer or null. Deliveries paid for
     * by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of
     * lines that ship are per delivery. previous_attributes.deliveries_per_period.anyOf[1]
     * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when no
     * separate delivery cadence is set. Prices of lines that ship are per delivery. Format: int32.
     * minimum: 1. maximum: 24. previous_attributes.deliveries_per_period.anyOf[2] (Value): null.
     * previous_attributes.delivery (Optional): {@link SubscriptionDeliveryPreviousAttributes} or
     * null. Saved delivery preference with the current delivery method display. Write responses
     * use the same display as GET: fixed shipping reflects the current method configuration, and
     * quoted shipping shows the last paid shipping amount when available.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * SubscriptionDeliveryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_hold (Optional): {@link
     * SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery issue that blocks
     * collection. Mutually exclusive with upcoming_delivery_hold.
     * previous_attributes.delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionDeliveryHoldPreviousAttributes}. previous_attributes.delivery_hold.anyOf[2]
     * (Value): null. previous_attributes.delivery_interval (Optional): string or null. Delivery
     * cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is
     * made per billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
     * the plan. Null when no separate delivery cadence is set; one delivery is made per billing
     * period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[2] (Value): null.
     * previous_attributes.delivery_interval_count (Optional): integer or null. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set.
     * previous_attributes.delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set. Format: int32.
     * minimum: 1. previous_attributes.delivery_interval_count.anyOf[2] (Value): null.
     * previous_attributes.early_termination_fee_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The fee in the recorded contract terms. Present
     * whenever those terms include a fee. It applies only to a cancellation before
     * contract_end_at. Flint never charges it. Later plan changes do not change this fee.
     * previous_attributes.early_termination_fee_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.early_termination_fee_money.anyOf[2]
     * (Value): null. previous_attributes.end_after (Optional): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null) or null. Recorded automatic end condition.
     * Null when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1] (Value): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic end condition. Null
     * when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1].anyOf[1] (Value): {@link
     * SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end condition,
     * measured by charged billing cycles or a saved local calendar date.
     * previous_attributes.end_after.anyOf[1].anyOf[2] (Value): null.
     * previous_attributes.end_after.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Projected end under the current schedule and committed plan
     * changes, including an earlier scheduled cancellation. A date limit preserves already-paid
     * entitlement without requiring a future charge schedule. A reached cycle limit uses the last
     * paid period end, or current_period_end_at when no paid history exists; that fallback
     * includes any skip or pause extension. A cycle limit with cycles left needs a future charge
     * schedule unless a known scheduled cancellation determines the end. Paid deliveries extend
     * the end to the last paid delivery when it is later. An indefinite pause with paid deliveries
     * owed makes the end unknown. Null when the end cannot be determined or the subscription is
     * canceled. previous_attributes.expires_at.anyOf[1] (Value): string. Projected end under the
     * current schedule and committed plan changes, including an earlier scheduled cancellation. A
     * date limit preserves already-paid entitlement without requiring a future charge schedule. A
     * reached cycle limit uses the last paid period end, or current_period_end_at when no paid
     * history exists; that fallback includes any skip or pause extension. A cycle limit with
     * cycles left needs a future charge schedule unless a known scheduled cancellation determines
     * the end. Paid deliveries extend the end to the last paid delivery when it is later. An
     * indefinite pause with paid deliveries owed makes the end unknown. Null when the end cannot
     * be determined or the subscription is canceled. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.expires_at.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.gift_recipient (Optional): {@link
     * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this is a
     * gift subscription. customer_id stays the purchaser. Flint clears it when the subscription
     * ends and when the purchaser's data is erased. Null when the subscription isn't a gift.
     * previous_attributes.gift_recipient.anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientPreviousAttributes}. previous_attributes.gift_recipient.anyOf[2]
     * (Value): null. previous_attributes.idempotency_key (Optional): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_wait (Optional): {@link
     * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery waiting
     * for stock. Buyers receive only started_at. previous_attributes.inventory_wait.anyOf[1]
     * (Value): {@link SubscriptionInventoryWaitPreviousAttributes}.
     * previous_attributes.inventory_wait.anyOf[2] (Value): null.
     * previous_attributes.is_awaiting_billing_schedule (Optional): boolean or null. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure while
     * past_due. Omitted when the failed payment used a previous saved card. Buyer responses omit
     * merchant remediation and sensitive decline signals.
     * previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.line_items (Optional): Array of {@link
     * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do not
     * change it. Adding, changing or swapping a line takes that variant's current catalog price,
     * which then stays until the line changes again. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills.
     * Plan edits do not change it. Adding, changing or swapping a line takes that variant's
     * current catalog price, which then stays until the line changes again.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * SubscriptionLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.missed_billing_at (Optional): string or null. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due.
     * previous_attributes.missed_billing_at.anyOf[1] (Value): string. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.missed_billing_at.anyOf[2]
     * (Value): null. previous_attributes.next_billing_at (Optional): string or null. When Flint
     * next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
     * trialing or active subscription has a billing date and isn't set to cancel at the end of its
     * period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends
     * at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports
     * the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one
     * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
     * scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. previous_attributes.next_billing_at.anyOf[1] (Value): string.
     * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only
     * while a trialing or active subscription has a billing date and isn't set to cancel at the
     * end of its period. Absent when no renewal is scheduled: a subscription in its final billing
     * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due
     * one reports the failed billing date in missed_billing_at and retries at next_retry_at, an
     * incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to
     * cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_billing_at.anyOf[2] (Value): null.
     * previous_attributes.next_delivery_at (Optional): string or null. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled.
     * previous_attributes.next_delivery_at.anyOf[1] (Value): string. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.next_delivery_at.anyOf[2]
     * (Value): null. previous_attributes.next_retry_at (Optional): string or null. When Flint next
     * retries billing automatically: a failed payment's retry, a first payment's retry, a short
     * retry after a temporary issue, or a retry after a Flint review or restriction (see
     * billing_hold). Null when no automatic retry is scheduled.
     * previous_attributes.next_retry_at.anyOf[1] (Value): string. When Flint next retries billing
     * automatically: a failed payment's retry, a first payment's retry, a short retry after a
     * temporary issue, or a retry after a Flint review or restriction (see billing_hold). Null
     * when no automatic retry is scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_retry_at.anyOf[2] (Value): null.
     * previous_attributes.open_renewal_order_id (Optional): string or null. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists.
     * previous_attributes.open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.open_renewal_order_id.anyOf[2]
     * (Value): null. previous_attributes.outstanding_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Unpaid balance of the failed renewal order, including
     * tax, shipping and discounts, after payments and credits. Present only while status is
     * past_due and a positive balance remains. previous_attributes.outstanding_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.outstanding_money.anyOf[2] (Value): null.
     * previous_attributes.pause_reason (Optional): string or null. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[1] (Value): string. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[2] (Value): null. previous_attributes.paused_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.paused_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.paused_at.anyOf[2] (Value): null.
     * previous_attributes.paused_delivery_hold (Optional): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that expired
     * and paused the subscription. Null when no stored expiry reason exists, including a manual
     * pause during an active hold, or the subscription is no longer paused for delivery action.
     * previous_attributes.paused_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes}.
     * previous_attributes.paused_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The payment link that
     * started this subscription, when there was one. previous_attributes.payment_link_id.anyOf[1]
     * (Value): string. The payment link that started this subscription, when there was one.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_method (Optional): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_method`; `null` when expanded and there is no related payment method.
     * previous_attributes.payment_method.anyOf[1] (Value): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes}. previous_attributes.payment_method.anyOf[2]
     * (Value): null. previous_attributes.payment_method_due_at (Optional): string or null. First
     * charge boundary while no card is bound: the later of trial_end_at and next_billing_at during
     * a trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. previous_attributes.payment_method_due_at.anyOf[1] (Value): string. First charge
     * boundary while no card is bound: the later of trial_end_at and next_billing_at during a
     * trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.payment_method_due_at.anyOf[2] (Value): null.
     * previous_attributes.payment_method_id (Optional): string or null. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". previous_attributes.payment_method_id.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The active platform fee rule for the
     * subscription. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Recurring promotions applying to the next
     * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
     * apply; signup-only and exhausted promotions are excluded.
     * previous_attributes.promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next charged
     * cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none apply;
     * signup-only and exhausted promotions are excluded. previous_attributes.promotions.anyOf[1][]
     * (Value): {@link SubscriptionPromotionPreviousAttributes}.
     * previous_attributes.promotions.anyOf[2] (Value): null.
     * previous_attributes.prorate_first_period (Optional): boolean or null. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[1] (Value): boolean. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[2] (Value): null.
     * previous_attributes.recurring_subtotal_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. What one billing period's items cost before
     * discounts, shipping, and tax: each line's price with modifiers, times quantity. It changes
     * when items, quantity, or the plan change; editing the plan doesn't change it. For the next
     * charge, use a subscription preview in next_renewal mode. `null` when a cancellation succeeds
     * but Flint couldn't load the billing snapshot afterward, so the cancel response returns it as
     * null. Retrieve the subscription again to get it.
     * previous_attributes.recurring_subtotal_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.recurring_subtotal_money.anyOf[2]
     * (Value): null. previous_attributes.remaining_cycles (Optional): integer or null. Charges
     * left for a cycle limit, bounded by an earlier scheduled cancellation. Null when there is no
     * cycle limit or the subscription is canceled. previous_attributes.remaining_cycles.anyOf[1]
     * (Value): integer. Charges left for a cycle limit, bounded by an earlier scheduled
     * cancellation. Null when there is no cycle limit or the subscription is canceled. Format:
     * uint64. minimum: 0. previous_attributes.remaining_cycles.anyOf[2] (Value): null.
     * previous_attributes.remaining_prepaid_deliveries (Optional): integer or null. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. previous_attributes.remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. Format: int32. minimum: 0. maximum: 23.
     * previous_attributes.remaining_prepaid_deliveries.anyOf[2] (Value): null.
     * previous_attributes.resume_requested_at (Optional): string or null. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending.
     * previous_attributes.resume_requested_at.anyOf[1] (Value): string. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.resume_requested_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_cancel_at (Optional): string or null. When the scheduled
     * cancellation takes effect. This is trial_end_at while trialing, current_period_end_at while
     * active, or the automatic retry date that the cancellation replaced while past_due. Paid
     * deliveries extend it to the last paid delivery when it is later. Null when
     * cancel_at_period_end is false or no cancellation time is available.
     * previous_attributes.scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled
     * cancellation takes effect. This is trial_end_at while trialing, current_period_end_at while
     * active, or the automatic retry date that the cancellation replaced while past_due. Paid
     * deliveries extend it to the last paid delivery when it is later. Null when
     * cancel_at_period_end is false or no cancellation time is available. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.scheduled_cancel_at.anyOf[2] (Value):
     * null. previous_attributes.scheduled_plan_change (Optional): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the next
     * charged renewal. Null when no plan change is scheduled. Cancel with scheduled_plan_change:
     * null on PATCH; replace through change-plan.
     * previous_attributes.scheduled_plan_change.anyOf[1] (Value): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes}.
     * previous_attributes.scheduled_plan_change.anyOf[2] (Value): null.
     * previous_attributes.scheduled_promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle is
     * after the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
     * are scheduled. previous_attributes.scheduled_promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after the
     * next charged cycle, completed_cycles + 1. Always present; empty when no promotions are
     * scheduled. previous_attributes.scheduled_promotions.anyOf[1][] (Value): {@link
     * SubscriptionPromotionPreviousAttributes}. previous_attributes.scheduled_promotions.anyOf[2]
     * (Value): null. previous_attributes.scheduled_resume_at (Optional): string or null. When a
     * pause with a length (pause_duration_cycles) resumes on its own: that many delivery intervals
     * after paused_at on a prepaid subscription, or billing intervals otherwise. Null when the
     * subscription is not paused or the pause has no length, such as a pause until you resume it
     * or the pause Flint starts when a delivery hold runs out.
     * previous_attributes.scheduled_resume_at.anyOf[1] (Value): string. When a pause with a length
     * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at on
     * a prepaid subscription, or billing intervals otherwise. Null when the subscription is not
     * paused or the pause has no length, such as a pause until you resume it or the pause Flint
     * starts when a delivery hold runs out. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_resume_at.anyOf[2] (Value): null.
     * previous_attributes.service_location (Optional): {@link
     * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
     * credential that doesn't act for the customer the buyer verified.
     * previous_attributes.service_location.anyOf[1] (Value): {@link
     * SubscriptionServiceLocationPreviousAttributes}.
     * previous_attributes.service_location.anyOf[2] (Value): null. previous_attributes.starts_at
     * (Optional): string or null. When a scheduled start's first billing period begins. Present
     * only until that first payment succeeds. previous_attributes.starts_at.anyOf[1] (Value):
     * string. When a scheduled start's first billing period begins. Present only until that first
     * payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.starts_at.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Where the subscription is in its lifecycle. Each value says what it means.
     * Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
     * "scheduled". previous_attributes.status.anyOf[1] (Value): string. Where the subscription is
     * in its lifecycle. Each value says what it means. Value enum: "trialing", "active", "paused",
     * "past_due", "canceled", "incomplete", "scheduled". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.subscription_id (Optional): string or null. Stable
     * identifier of the subscription. previous_attributes.subscription_id.anyOf[1] (Value):
     * string. Stable identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
     * includes `subscription_plan`; `null` when expanded and there is no related subscription
     * plan. previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. Subscription plan ID.
     * Omitted when terms_type is subscription_offer.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. Subscription plan ID.
     * Omitted when terms_type is subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     * previous_attributes.subscription_plan_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Merchant actions
     * allowed by the subscription's state. A route can still refuse a listed action for a
     * transient reason, such as a renewal already in progress, with its own error. Always present
     * with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew",
     * "change_plan", "change_quantity". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Merchant actions allowed by the subscription's state. A route can still
     * refuse a listed action for a transient reason, such as a renewal already in progress, with
     * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
     * "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "cancel",
     * "pause", "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.tax
     * (Optional): {@link SubscriptionTaxPreviousAttributes} or null. The tax the subscription's
     * renewal, setup fee and plan change orders use. `null` when they follow `tax.default_enabled`
     * and `tax.default_calculation` from your settings. Returned only to merchant credentials;
     * omitted for buyer credentials. Always present with merchant credentials.
     * previous_attributes.tax.anyOf[1] (Value): {@link SubscriptionTaxPreviousAttributes}.
     * previous_attributes.tax.anyOf[2] (Value): null. previous_attributes.terms_type (Optional):
     * string or null. Terms come from the subscription plan in subscription_plan_id, or from
     * subscription offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[1] (Value):
     * string. Terms come from the subscription plan in subscription_plan_id, or from subscription
     * offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[2] (Value):
     * null. previous_attributes.test_clock_id (Optional): string or null. ID of the test clock the
     * subscription's customer was created on. The subscription bills at the clock's time. Present
     * only when the customer is on a test clock. Included only in merchant responses and omitted
     * from buyer responses. previous_attributes.test_clock_id.anyOf[1] (Value): string. ID of the
     * test clock the subscription's customer was created on. The subscription bills at the clock's
     * time. Present only when the customer is on a test clock. Included only in merchant responses
     * and omitted from buyer responses. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     * previous_attributes.test_clock_id.anyOf[2] (Value): null. previous_attributes.trial_end_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.trial_end_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.trial_end_at.anyOf[2] (Value): null.
     * previous_attributes.upcoming_delivery_hold (Optional): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for the
     * next renewal at renewal_at. Mutually exclusive with delivery_hold.
     * previous_attributes.upcoming_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes}.
     * previous_attributes.upcoming_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Goes up with every change to
     * the subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Goes up with every change to the
     * subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /** The resource snapshot, without expansions. Webhooks omit no additional fields. */
        "object": WebhookSubscription;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. billing_anchor_day (Optional): integer or null.
         * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
         * schedules. billing_anchor_day.anyOf[1] (Value): integer. UTC day of the month used for
         * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
         * minimum: 1. maximum: 31. billing_anchor_day.anyOf[2] (Value): null. billing_hold
         * (Optional): {@link SubscriptionBillingHoldPreviousAttributes} or null. Why billing is
         * delayed, and since when. Not a card decline: payment recovery hasn't started. When Flint
         * retries on its own, next_retry_at holds the time. A short automatic retry after a
         * temporary issue is not a billing hold: the subscription keeps its status, with
         * next_retry_at set. Cleared when billing succeeds, the schedule is replaced, the
         * subscription is paused or canceled, or a card decline starts payment recovery.
         * Customer-session responses use a separate billing_hold shape with a buyer-safe reason.
         * billing_hold.anyOf[1] (Value): {@link SubscriptionBillingHoldPreviousAttributes}.
         * billing_hold.anyOf[2] (Value): null. billing_interval (Optional): string or null. How
         * often the subscription bills now. Read with billing_interval_count: monthly with a count
         * of 3 bills quarterly. A change applies from the next renewal that has not been paid;
         * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
         * billing_interval.anyOf[1] (Value): string. How often the subscription bills now. Read
         * with billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
         * from the next renewal that has not been paid; next_billing_at does not move. Value enum:
         * "daily", "weekly", "monthly", "yearly". billing_interval.anyOf[2] (Value): null.
         * billing_interval_count (Optional): integer or null. Number of billing_interval units
         * between charges. Changes with billing_interval. billing_interval_count.anyOf[1] (Value):
         * integer. Number of billing_interval units between charges. Changes with
         * billing_interval. Format: int32. billing_interval_count.anyOf[2] (Value): null.
         * billing_interval_options (Optional): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs
         * the subscription can switch to. For a subscription on a plan, they follow the plan's
         * current billing_interval_options. A subscription that came from an offer keeps the pairs
         * the offer had at signup. Prices of lines that ship are per delivery. Each option charges
         * for all deliveries in its period. Changing the interval does not change the per-delivery
         * price. billing_interval_options.anyOf[1] (Value): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
         * subscription can switch to. For a subscription on a plan, they follow the plan's current
         * billing_interval_options. A subscription that came from an offer keeps the pairs the
         * offer had at signup. Prices of lines that ship are per delivery. Each option charges for
         * all deliveries in its period. Changing the interval does not change the per-delivery
         * price. maxItems: 12. uniqueItems: true. billing_interval_options.anyOf[1][] (Value):
         * {@link SubscriptionIntervalOptionPreviousAttributes}. billing_interval_options.anyOf[2]
         * (Value): null. billing_schedule_owner (Optional): string or null. Who supplies billing
         * dates: flint advances the schedule after each paid renewal; external uses dates you
         * supply. Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}.
         * Value enum: "flint", "external". billing_schedule_owner.anyOf[1] (Value): string. Who
         * supplies billing dates: flint advances the schedule after each paid renewal; external
         * uses dates you supply. Change it with billing_schedule on PATCH
         * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
         * billing_schedule_owner.anyOf[2] (Value): null. billing_schedule_waiting_started_at
         * (Optional): string or null. RFC3339 timestamp.
         * billing_schedule_waiting_started_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". billing_schedule_waiting_started_at.anyOf[2]
         * (Value): null. cancel_at_period_end (Optional): boolean or null. True when the
         * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[1] (Value): boolean. True when the subscription is
         * scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[2] (Value): null. canceled_at (Optional): string or
         * null. RFC3339 timestamp. canceled_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". canceled_at.anyOf[2] (Value): null.
         * cancellation_details (Optional): {@link
         * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when,
         * and why. Present once a cancellation is requested, whether it takes effect at the end of
         * the billing period or right away. Omitted when no one asked, and removed when a
         * scheduled cancellation is undone. See cancellation_reason for voluntary and
         * payment-related cancellations. cancellation_details.anyOf[1] (Value): {@link
         * SubscriptionCancellationDetailsPreviousAttributes}. cancellation_details.anyOf[2]
         * (Value): null. cancellation_reason (Optional): string or null. Why the subscription is
         * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
         * refund fully refunds the signup order, end_after_reached when the automatic ending
         * agreement is reached, cancellation_details.requested_by when recorded, payment_failed
         * for other canceled subscriptions without a requester, and other for a scheduled
         * cancellation without a requester. Omitted otherwise. Value enum: "buyer", "merchant",
         * "integration", "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[1] (Value): string. Why the subscription is canceled or
         * scheduled to cancel. Uses signup_order_refunded when an automatic inventory refund fully
         * refunds the signup order, end_after_reached when the automatic ending agreement is
         * reached, cancellation_details.requested_by when recorded, payment_failed for other
         * canceled subscriptions without a requester, and other for a scheduled cancellation
         * without a requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
         * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[2] (Value): null. checkout_session_id (Optional): string or
         * null. ID of the checkout session that created this subscription. Null when the
         * subscription was created directly or before Flint recorded this link.
         * checkout_session_id.anyOf[1] (Value): string. ID of the checkout session that created
         * this subscription. Null when the subscription was created directly or before Flint
         * recorded this link. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
         * checkout_session_id.anyOf[2] (Value): null. client_reference (Optional): string or null.
         * The signup order's client_reference, copied when Flint creates the subscription. Your
         * server sets this reference when it creates the checkout session or order. For checkout
         * started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. client_reference.anyOf[1] (Value):
         * string. The signup order's client_reference, copied when Flint creates the subscription.
         * Your server sets this reference when it creates the checkout session or order. For
         * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
         * client_reference.anyOf[2] (Value): null. completed_cycles (Optional): integer or null.
         * Billing cycles charged so far, including cycles imported with
         * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is this
         * number plus one. completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
         * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
         * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
         * completed_cycles.anyOf[2] (Value): null. contract_end_at (Optional): string or null.
         * When the recorded contract term ends. Does not move when the subscription pauses or
         * changes plan. Flint does not stop the buyer from canceling earlier.
         * contract_end_at.anyOf[1] (Value): string. When the recorded contract term ends. Does not
         * move when the subscription pauses or changes plan. Flint does not stop the buyer from
         * canceling earlier. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * contract_end_at.anyOf[2] (Value): null. contract_start_at (Optional): string or null.
         * When the recorded contract term started. Does not move when the subscription pauses or
         * changes plan. contract_start_at.anyOf[1] (Value): string. When the recorded contract
         * term started. Does not move when the subscription pauses or changes plan. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". contract_start_at.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. current_period_end_at (Optional): string or null.
         * RFC3339 timestamp. current_period_end_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". current_period_end_at.anyOf[2]
         * (Value): null. current_period_start_at (Optional): string or null. RFC3339 timestamp.
         * current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". current_period_start_at.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The customer
         * this subscription bills. customer_id.anyOf[1] (Value): string. The customer this
         * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2]
         * (Value): null. deliveries_per_period (Optional): integer or null. Deliveries paid for by
         * one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices
         * of lines that ship are per delivery. deliveries_per_period.anyOf[1] (Value): integer.
         * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
         * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
         * maximum: 24. deliveries_per_period.anyOf[2] (Value): null. delivery (Optional): {@link
         * SubscriptionDeliveryPreviousAttributes} or null. Saved delivery preference with the
         * current delivery method display. Write responses use the same display as GET: fixed
         * shipping reflects the current method configuration, and quoted shipping shows the last
         * paid shipping amount when available. delivery.anyOf[1] (Value): {@link
         * SubscriptionDeliveryPreviousAttributes}. delivery.anyOf[2] (Value): null. delivery_hold
         * (Optional): {@link SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery
         * issue that blocks collection. Mutually exclusive with upcoming_delivery_hold.
         * delivery_hold.anyOf[1] (Value): {@link SubscriptionDeliveryHoldPreviousAttributes}.
         * delivery_hold.anyOf[2] (Value): null. delivery_interval (Optional): string or null.
         * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set;
         * one delivery is made per billing period. Value enum: "daily", "weekly", "monthly",
         * "yearly", null. delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
         * the plan. Null when no separate delivery cadence is set; one delivery is made per
         * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
         * delivery_interval.anyOf[2] (Value): null. delivery_interval_count (Optional): integer or
         * null. Number of delivery intervals between deliveries. Null when no separate delivery
         * cadence is set. delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
         * intervals between deliveries. Null when no separate delivery cadence is set. Format:
         * int32. minimum: 1. delivery_interval_count.anyOf[2] (Value): null.
         * early_termination_fee_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * The fee in the recorded contract terms. Present whenever those terms include a fee. It
         * applies only to a cancellation before contract_end_at. Flint never charges it. Later
         * plan changes do not change this fee. early_termination_fee_money.anyOf[1] (Value):
         * {@link MoneyValuePreviousAttributes}. early_termination_fee_money.anyOf[2] (Value):
         * null. end_after (Optional): ({@link SubscriptionEndAfterPreviousAttributes} or null) or
         * null. Recorded automatic end condition. Null when no automatic end is set. Cycles count
         * charged billing periods, including imported completed_cycles. Pauses and skips do not
         * use cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
         * the end date, and cancellation waits for the last remaining delivery. Skipping defers a
         * delivery without consuming its entitlement. Ending never refunds. end_after.anyOf[1]
         * (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic
         * end condition. Null when no automatic end is set. Cycles count charged billing periods,
         * including imported completed_cycles. Pauses and skips do not use cycles. Already-paid
         * prepaid deliveries continue on their shifted dates, even beyond the end date, and
         * cancellation waits for the last remaining delivery. Skipping defers a delivery without
         * consuming its entitlement. Ending never refunds. end_after.anyOf[1].anyOf[1] (Value):
         * {@link SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end
         * condition, measured by charged billing cycles or a saved local calendar date.
         * end_after.anyOf[1].anyOf[2] (Value): null. end_after.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Projected end under the current schedule and committed plan
         * changes, including an earlier scheduled cancellation. A date limit preserves
         * already-paid entitlement without requiring a future charge schedule. A reached cycle
         * limit uses the last paid period end, or current_period_end_at when no paid history
         * exists; that fallback includes any skip or pause extension. A cycle limit with cycles
         * left needs a future charge schedule unless a known scheduled cancellation determines the
         * end. Paid deliveries extend the end to the last paid delivery when it is later. An
         * indefinite pause with paid deliveries owed makes the end unknown. Null when the end
         * cannot be determined or the subscription is canceled. expires_at.anyOf[1] (Value):
         * string. Projected end under the current schedule and committed plan changes, including
         * an earlier scheduled cancellation. A date limit preserves already-paid entitlement
         * without requiring a future charge schedule. A reached cycle limit uses the last paid
         * period end, or current_period_end_at when no paid history exists; that fallback includes
         * any skip or pause extension. A cycle limit with cycles left needs a future charge
         * schedule unless a known scheduled cancellation determines the end. Paid deliveries
         * extend the end to the last paid delivery when it is later. An indefinite pause with paid
         * deliveries owed makes the end unknown. Null when the end cannot be determined or the
         * subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at.anyOf[2] (Value): null. external_reference_id (Optional): string or null.
         * Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. gift_recipient (Optional): {@link
         * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this
         * is a gift subscription. customer_id stays the purchaser. Flint clears it when the
         * subscription ends and when the purchaser's data is erased. Null when the subscription
         * isn't a gift. gift_recipient.anyOf[1] (Value): {@link
         * SubscriptionGiftRecipientPreviousAttributes}. gift_recipient.anyOf[2] (Value): null.
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[2] (Value): null. inventory_wait (Optional): {@link
         * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery
         * waiting for stock. Buyers receive only started_at. inventory_wait.anyOf[1] (Value):
         * {@link SubscriptionInventoryWaitPreviousAttributes}. inventory_wait.anyOf[2] (Value):
         * null. is_awaiting_billing_schedule (Optional): boolean or null. True while an active or
         * trialing subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an active or trialing
         * subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[2] (Value): null. last_payment_error (Optional):
         * {@link PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure
         * while past_due. Omitted when the failed payment used a previous saved card. Buyer
         * responses omit merchant remediation and sensitive decline signals.
         * last_payment_error.anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
         * last_payment_error.anyOf[2] (Value): null. line_items (Optional): Array of {@link
         * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do
         * not change it. Adding, changing or swapping a line takes that variant's current catalog
         * price, which then stays until the line changes again. line_items.anyOf[1] (Value): Array
         * of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits
         * do not change it. Adding, changing or swapping a line takes that variant's current
         * catalog price, which then stays until the line changes again. line_items.anyOf[1][]
         * (Value): {@link SubscriptionLineItemPreviousAttributes}. line_items.anyOf[2] (Value):
         * null. merchant_id (Optional): string or null. ID of the merchant this resource belongs
         * to. merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. missed_billing_at (Optional): string or
         * null. The billing date whose payment failed, as an RFC3339 timestamp. Present only while
         * status is past_due. missed_billing_at.anyOf[1] (Value): string. The billing date whose
         * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". missed_billing_at.anyOf[2] (Value): null.
         * next_billing_at (Optional): string or null. When Flint next starts a scheduled renewal
         * charge, as an RFC3339 timestamp. Present only while a trialing or active subscription
         * has a billing date and isn't set to cancel at the end of its period. Absent when no
         * renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a
         * paused subscription resumes at scheduled_resume_at, a past_due one reports the failed
         * billing date in missed_billing_at and retries at next_retry_at, an incomplete one
         * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends
         * at scheduled_cancel_at, and an external schedule awaiting a date reports
         * is_awaiting_billing_schedule. next_billing_at.anyOf[1] (Value): string. When Flint next
         * starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
         * trialing or active subscription has a billing date and isn't set to cancel at the end of
         * its period. Absent when no renewal is scheduled: a subscription in its final billing
         * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
         * past_due one reports the failed billing date in missed_billing_at and retries at
         * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at
         * starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule
         * awaiting a date reports is_awaiting_billing_schedule. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_billing_at.anyOf[2] (Value): null. next_delivery_at
         * (Optional): string or null. When the next prepaid delivery order is due, shifted by a
         * timed pause. Null when the subscription has an indefinite pause, no delivery is
         * scheduled, or the subscription is canceled. next_delivery_at.anyOf[1] (Value): string.
         * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
         * subscription has an indefinite pause, no delivery is scheduled, or the subscription is
         * canceled. Format: date-time. Example: "2026-08-02T16:00:00Z". next_delivery_at.anyOf[2]
         * (Value): null. next_retry_at (Optional): string or null. When Flint next retries billing
         * automatically: a failed payment's retry, a first payment's retry, a short retry after a
         * temporary issue, or a retry after a Flint review or restriction (see billing_hold). Null
         * when no automatic retry is scheduled. next_retry_at.anyOf[1] (Value): string. When Flint
         * next retries billing automatically: a failed payment's retry, a first payment's retry, a
         * short retry after a temporary issue, or a retry after a Flint review or restriction (see
         * billing_hold). Null when no automatic retry is scheduled. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_retry_at.anyOf[2] (Value): null. open_renewal_order_id
         * (Optional): string or null. ID of the latest paid subscription order whose shipment has
         * not been dispatched, including a signup order created by subscription billing. The order
         * keeps its committed delivery destination after preference changes and cancellation.
         * Absent when no such order exists. open_renewal_order_id.anyOf[1] (Value): string. ID of
         * the latest paid subscription order whose shipment has not been dispatched, including a
         * signup order created by subscription billing. The order keeps its committed delivery
         * destination after preference changes and cancellation. Absent when no such order exists.
         * Example: "ord_01KEZF7C0054GQKJ142A8X367A". open_renewal_order_id.anyOf[2] (Value): null.
         * outstanding_money (Optional): {@link MoneyValuePreviousAttributes} or null. Unpaid
         * balance of the failed renewal order, including tax, shipping and discounts, after
         * payments and credits. Present only while status is past_due and a positive balance
         * remains. outstanding_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * outstanding_money.anyOf[2] (Value): null. pause_reason (Optional): string or null. Why
         * the subscription is paused: merchant for a pause made with your API key or dashboard,
         * buyer for the buyer's own pause, delivery_action_required for a pause during or after a
         * delivery hold, and payment_failed when renewal payment retries ran out and your dunning
         * settings pause the subscription. Omitted when the subscription is not paused. Value
         * enum: "buyer", "delivery_action_required", "merchant", "payment_failed".
         * pause_reason.anyOf[1] (Value): string. Why the subscription is paused: merchant for a
         * pause made with your API key or dashboard, buyer for the buyer's own pause,
         * delivery_action_required for a pause during or after a delivery hold, and payment_failed
         * when renewal payment retries ran out and your dunning settings pause the subscription.
         * Omitted when the subscription is not paused. Value enum: "buyer",
         * "delivery_action_required", "merchant", "payment_failed". pause_reason.anyOf[2] (Value):
         * null. paused_at (Optional): string or null. RFC3339 timestamp. paused_at.anyOf[1]
         * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * paused_at.anyOf[2] (Value): null. paused_delivery_hold (Optional): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that
         * expired and paused the subscription. Null when no stored expiry reason exists, including
         * a manual pause during an active hold, or the subscription is no longer paused for
         * delivery action. paused_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes}. paused_delivery_hold.anyOf[2]
         * (Value): null. payment_link_id (Optional): string or null. The payment link that started
         * this subscription, when there was one. payment_link_id.anyOf[1] (Value): string. The
         * payment link that started this subscription, when there was one. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_method
         * (Optional): {@link ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only
         * when `expand` includes `payment_method`; `null` when expanded and there is no related
         * payment method. payment_method.anyOf[1] (Value): {@link
         * ExpandedPaymentMethodSummaryPreviousAttributes}. payment_method.anyOf[2] (Value): null.
         * payment_method_due_at (Optional): string or null. First charge boundary while no card is
         * bound: the later of trial_end_at and next_billing_at during a trial, or the next billing
         * date for an imported period, even when that cycle's charge is zero. Recomputed when the
         * schedule changes. A trial still without a card at its boundary cancels without an order
         * or payment attempt. At that boundary, an imported subscription with a positive charge
         * that still has no card enters its normal dunning schedule without a payment attempt. For
         * an imported subscription, a zero charge completes the renewal without a card and the
         * deadline advances to the following boundary. Null when a card is bound, collection is
         * not scheduled (paused, canceled, or set to cancel at period end), an active or trialing
         * subscription is in its final end_after cycle, or an external schedule has no known
         * boundary. payment_method_due_at.anyOf[1] (Value): string. First charge boundary while no
         * card is bound: the later of trial_end_at and next_billing_at during a trial, or the next
         * billing date for an imported period, even when that cycle's charge is zero. Recomputed
         * when the schedule changes. A trial still without a card at its boundary cancels without
         * an order or payment attempt. At that boundary, an imported subscription with a positive
         * charge that still has no card enters its normal dunning schedule without a payment
         * attempt. For an imported subscription, a zero charge completes the renewal without a
         * card and the deadline advances to the following boundary. Null when a card is bound,
         * collection is not scheduled (paused, canceled, or set to cancel at period end), an
         * active or trialing subscription is in its final end_after cycle, or an external schedule
         * has no known boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * payment_method_due_at.anyOf[2] (Value): null. payment_method_id (Optional): string or
         * null. Saved payment method used for renewal charges. Null when no card is bound. Bind a
         * card to this subscription with PATCH; changing the customer's default alone does not
         * bind it. payment_method_id.anyOf[1] (Value): string. Saved payment method used for
         * renewal charges. Null when no card is bound. Bind a card to this subscription with
         * PATCH; changing the customer's default alone does not bind it. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". payment_method_id.anyOf[2] (Value): null.
         * platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes} or null. The
         * active platform fee rule for the subscription. platform_fee_rule.anyOf[1] (Value):
         * {@link PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null.
         * promotions (Optional): Array of {@link SubscriptionPromotionPreviousAttributes} or null.
         * Recurring promotions applying to the next charged cycle. Scheduled attachments are
         * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
         * promotions are excluded. promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
         * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
         * apply; signup-only and exhausted promotions are excluded. promotions.anyOf[1][] (Value):
         * {@link SubscriptionPromotionPreviousAttributes}. promotions.anyOf[2] (Value): null.
         * prorate_first_period (Optional): boolean or null. Whether this subscription was created
         * to prorate its first anchored paid period. Set at creation and never changes; starting
         * on the anchor day still bills a normal full period. prorate_first_period.anyOf[1]
         * (Value): boolean. Whether this subscription was created to prorate its first anchored
         * paid period. Set at creation and never changes; starting on the anchor day still bills a
         * normal full period. prorate_first_period.anyOf[2] (Value): null.
         * recurring_subtotal_money (Optional): {@link MoneyValuePreviousAttributes} or null. What
         * one billing period's items cost before discounts, shipping, and tax: each line's price
         * with modifiers, times quantity. It changes when items, quantity, or the plan change;
         * editing the plan doesn't change it. For the next charge, use a subscription preview in
         * next_renewal mode. `null` when a cancellation succeeds but Flint couldn't load the
         * billing snapshot afterward, so the cancel response returns it as null. Retrieve the
         * subscription again to get it. recurring_subtotal_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. recurring_subtotal_money.anyOf[2] (Value): null.
         * remaining_cycles (Optional): integer or null. Charges left for a cycle limit, bounded by
         * an earlier scheduled cancellation. Null when there is no cycle limit or the subscription
         * is canceled. remaining_cycles.anyOf[1] (Value): integer. Charges left for a cycle limit,
         * bounded by an earlier scheduled cancellation. Null when there is no cycle limit or the
         * subscription is canceled. Format: uint64. minimum: 0. remaining_cycles.anyOf[2] (Value):
         * null. remaining_prepaid_deliveries (Optional): integer or null. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. Format: int32. minimum: 0. maximum: 23. remaining_prepaid_deliveries.anyOf[2]
         * (Value): null. resume_requested_at (Optional): string or null. When Flint accepted a
         * pending resume request. Set only while paused with a resume Flint has not applied yet.
         * Clears when Flint resumes the subscription or refuses the request. `null` when the
         * subscription isn't paused or no resume request is pending. resume_requested_at.anyOf[1]
         * (Value): string. When Flint accepted a pending resume request. Set only while paused
         * with a resume Flint has not applied yet. Clears when Flint resumes the subscription or
         * refuses the request. `null` when the subscription isn't paused or no resume request is
         * pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * resume_requested_at.anyOf[2] (Value): null. scheduled_cancel_at (Optional): string or
         * null. When the scheduled cancellation takes effect. This is trial_end_at while trialing,
         * current_period_end_at while active, or the automatic retry date that the cancellation
         * replaced while past_due. Paid deliveries extend it to the last paid delivery when it is
         * later. Null when cancel_at_period_end is false or no cancellation time is available.
         * scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled cancellation takes
         * effect. This is trial_end_at while trialing, current_period_end_at while active, or the
         * automatic retry date that the cancellation replaced while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". scheduled_cancel_at.anyOf[2] (Value): null.
         * scheduled_plan_change (Optional): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the
         * next charged renewal. Null when no plan change is scheduled. Cancel with
         * scheduled_plan_change: null on PATCH; replace through change-plan.
         * scheduled_plan_change.anyOf[1] (Value): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes}. scheduled_plan_change.anyOf[2]
         * (Value): null. scheduled_promotions (Optional): Array of {@link
         * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle
         * is after the next charged cycle, completed_cycles + 1. Always present; empty when no
         * promotions are scheduled. scheduled_promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after
         * the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
         * are scheduled. scheduled_promotions.anyOf[1][] (Value): {@link
         * SubscriptionPromotionPreviousAttributes}. scheduled_promotions.anyOf[2] (Value): null.
         * scheduled_resume_at (Optional): string or null. When a pause with a length
         * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at
         * on a prepaid subscription, or billing intervals otherwise. Null when the subscription is
         * not paused or the pause has no length, such as a pause until you resume it or the pause
         * Flint starts when a delivery hold runs out. scheduled_resume_at.anyOf[1] (Value):
         * string. When a pause with a length (pause_duration_cycles) resumes on its own: that many
         * delivery intervals after paused_at on a prepaid subscription, or billing intervals
         * otherwise. Null when the subscription is not paused or the pause has no length, such as
         * a pause until you resume it or the pause Flint starts when a delivery hold runs out.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". scheduled_resume_at.anyOf[2]
         * (Value): null. service_location (Optional): {@link
         * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
         * credential that doesn't act for the customer the buyer verified.
         * service_location.anyOf[1] (Value): {@link
         * SubscriptionServiceLocationPreviousAttributes}. service_location.anyOf[2] (Value): null.
         * starts_at (Optional): string or null. When a scheduled start's first billing period
         * begins. Present only until that first payment succeeds. starts_at.anyOf[1] (Value):
         * string. When a scheduled start's first billing period begins. Present only until that
         * first payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * starts_at.anyOf[2] (Value): null. status (Optional): string or null. Where the
         * subscription is in its lifecycle. Each value says what it means. Value enum: "trialing",
         * "active", "paused", "past_due", "canceled", "incomplete", "scheduled". status.anyOf[1]
         * (Value): string. Where the subscription is in its lifecycle. Each value says what it
         * means. Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
         * "scheduled". status.anyOf[2] (Value): null. subscription_id (Optional): string or null.
         * Stable identifier of the subscription. subscription_id.anyOf[1] (Value): string. Stable
         * identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
         * subscription_id.anyOf[2] (Value): null. subscription_plan (Optional): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. Subscription plan ID. Omitted
         * when terms_type is subscription_offer. subscription_plan_id.anyOf[1] (Value): string.
         * Subscription plan ID. Omitted when terms_type is subscription_offer. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Merchant actions allowed by the
         * subscription's state. A route can still refuse a listed action for a transient reason,
         * such as a renewal already in progress, with its own error. Always present with merchant
         * credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[1] (Value): Array of string. Merchant actions
         * allowed by the subscription's state. A route can still refuse a listed action for a
         * transient reason, such as a renewal already in progress, with its own error. Always
         * present with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle",
         * "renew", "change_plan", "change_quantity". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * SubscriptionTaxPreviousAttributes} or null. The tax the subscription's renewal, setup
         * fee and plan change orders use. `null` when they follow `tax.default_enabled` and
         * `tax.default_calculation` from your settings. Returned only to merchant credentials;
         * omitted for buyer credentials. Always present with merchant credentials. tax.anyOf[1]
         * (Value): {@link SubscriptionTaxPreviousAttributes}. tax.anyOf[2] (Value): null.
         * terms_type (Optional): string or null. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[1] (Value): string. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[2] (Value): null. test_clock_id (Optional): string or null. ID of the
         * test clock the subscription's customer was created on. The subscription bills at the
         * clock's time. Present only when the customer is on a test clock. Included only in
         * merchant responses and omitted from buyer responses. test_clock_id.anyOf[1] (Value):
         * string. ID of the test clock the subscription's customer was created on. The
         * subscription bills at the clock's time. Present only when the customer is on a test
         * clock. Included only in merchant responses and omitted from buyer responses. Example:
         * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". test_clock_id.anyOf[2] (Value): null. trial_end_at
         * (Optional): string or null. RFC3339 timestamp. trial_end_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * trial_end_at.anyOf[2] (Value): null. upcoming_delivery_hold (Optional): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for
         * the next renewal at renewal_at. Mutually exclusive with delivery_hold.
         * upcoming_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. upcoming_delivery_hold.anyOf[2]
         * (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional): integer
         * or null. Goes up with every change to the subscription, including renewals and other
         * changes Flint makes. Send it as `expected_version` to apply an update only if nothing
         * changed. version.anyOf[1] (Value): integer. Goes up with every change to the
         * subscription, including renewals and other changes Flint makes. Send it as
         * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum:
         * 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * UTC day of the month used for monthly and yearly billing. Applies only to
             * Flint-owned schedules. anyOf[1] (Value): integer. UTC day of the month used for
             * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
             * minimum: 1. maximum: 31. anyOf[2] (Value): null.
             */
            "billing_anchor_day"?: ((number) | (null));
            /**
             * Why billing is delayed, and since when. Not a card decline: payment recovery hasn't
             * started. When Flint retries on its own, next_retry_at holds the time. A short
             * automatic retry after a temporary issue is not a billing hold: the subscription
             * keeps its status, with next_retry_at set. Cleared when billing succeeds, the
             * schedule is replaced, the subscription is paused or canceled, or a card decline
             * starts payment recovery. Customer-session responses use a separate billing_hold
             * shape with a buyer-safe reason. anyOf[1] (Value): {@link
             * SubscriptionBillingHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            /**
             * How often the subscription bills now. Read with billing_interval_count: monthly with
             * a count of 3 bills quarterly. A change applies from the next renewal that has not
             * been paid; next_billing_at does not move. Value enum: "daily", "weekly", "monthly",
             * "yearly". anyOf[1] (Value): string. How often the subscription bills now. Read with
             * billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
             * from the next renewal that has not been paid; next_billing_at does not move. Value
             * enum: "daily", "weekly", "monthly", "yearly". anyOf[2] (Value): null.
             */
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            /**
             * Number of billing_interval units between charges. Changes with billing_interval.
             * anyOf[1] (Value): integer. Number of billing_interval units between charges. Changes
             * with billing_interval. Format: int32. anyOf[2] (Value): null.
             */
            "billing_interval_count"?: ((number) | (null));
            /**
             * Billing interval and count pairs the subscription can switch to. For a subscription
             * on a plan, they follow the plan's current billing_interval_options. A subscription
             * that came from an offer keeps the pairs the offer had at signup. Prices of lines
             * that ship are per delivery. Each option charges for all deliveries in its period.
             * Changing the interval does not change the per-delivery price. anyOf[1] (Value):
             * Array of {@link SubscriptionIntervalOptionPreviousAttributes}. Billing interval and
             * count pairs the subscription can switch to. For a subscription on a plan, they
             * follow the plan's current billing_interval_options. A subscription that came from an
             * offer keeps the pairs the offer had at signup. Prices of lines that ship are per
             * delivery. Each option charges for all deliveries in its period. Changing the
             * interval does not change the per-delivery price. maxItems: 12. uniqueItems: true.
             * anyOf[1][] (Value): {@link SubscriptionIntervalOptionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            /**
             * Who supplies billing dates: flint advances the schedule after each paid renewal;
             * external uses dates you supply. Change it with billing_schedule on PATCH
             * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[1]
             * (Value): string. Who supplies billing dates: flint advances the schedule after each
             * paid renewal; external uses dates you supply. Change it with billing_schedule on
             * PATCH /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[2]
             * (Value): null.
             */
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            /**
             * True when the subscription is scheduled to cancel at scheduled_cancel_at. Schedule
             * with POST /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and
             * cancel_at_period_end false. anyOf[1] (Value): boolean. True when the subscription is
             * scheduled to cancel at scheduled_cancel_at. Schedule with POST
             * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
             * false. anyOf[2] (Value): null.
             */
            "cancel_at_period_end"?: ((boolean) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "canceled_at"?: ((string) | (null));
            /**
             * Who asked to cancel, when, and why. Present once a cancellation is requested,
             * whether it takes effect at the end of the billing period or right away. Omitted when
             * no one asked, and removed when a scheduled cancellation is undone. See
             * cancellation_reason for voluntary and payment-related cancellations. anyOf[1]
             * (Value): {@link SubscriptionCancellationDetailsPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            /**
             * Why the subscription is canceled or scheduled to cancel. Uses signup_order_refunded
             * when an automatic inventory refund fully refunds the signup order, end_after_reached
             * when the automatic ending agreement is reached, cancellation_details.requested_by
             * when recorded, payment_failed for other canceled subscriptions without a requester,
             * and other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[1] (Value): string. Why the
             * subscription is canceled or scheduled to cancel. Uses signup_order_refunded when an
             * automatic inventory refund fully refunds the signup order, end_after_reached when
             * the automatic ending agreement is reached, cancellation_details.requested_by when
             * recorded, payment_failed for other canceled subscriptions without a requester, and
             * other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[2] (Value): null.
             */
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            /**
             * ID of the checkout session that created this subscription. Null when the
             * subscription was created directly or before Flint recorded this link. anyOf[1]
             * (Value): string. ID of the checkout session that created this subscription. Null
             * when the subscription was created directly or before Flint recorded this link.
             * Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_id"?: ((string) | (null));
            /**
             * The signup order's client_reference, copied when Flint creates the subscription.
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. anyOf[1] (Value): string. The
             * signup order's client_reference, copied when Flint creates the subscription. Your
             * server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * Billing cycles charged so far, including cycles imported with
             * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is
             * this number plus one. anyOf[1] (Value): integer. Billing cycles charged so far,
             * including cycles imported with `billing_start.completed_cycles`. The next renewal
             * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "completed_cycles"?: ((number) | (null));
            /**
             * When the recorded contract term ends. Does not move when the subscription pauses or
             * changes plan. Flint does not stop the buyer from canceling earlier. anyOf[1]
             * (Value): string. When the recorded contract term ends. Does not move when the
             * subscription pauses or changes plan. Flint does not stop the buyer from canceling
             * earlier. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_end_at"?: ((string) | (null));
            /**
             * When the recorded contract term started. Does not move when the subscription pauses
             * or changes plan. anyOf[1] (Value): string. When the recorded contract term started.
             * Does not move when the subscription pauses or changes plan. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_start_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_end_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_start_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The customer this subscription bills. anyOf[1] (Value): string. The customer this
             * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value):
             * null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Deliveries paid for by one billing period, from 1 to 24. One when no separate
             * delivery cadence is set. Prices of lines that ship are per delivery. anyOf[1]
             * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when
             * no separate delivery cadence is set. Prices of lines that ship are per delivery.
             * Format: int32. minimum: 1. maximum: 24. anyOf[2] (Value): null.
             */
            "deliveries_per_period"?: ((number) | (null));
            /**
             * Saved delivery preference with the current delivery method display. Write responses
             * use the same display as GET: fixed shipping reflects the current method
             * configuration, and quoted shipping shows the last paid shipping amount when
             * available. anyOf[1] (Value): {@link SubscriptionDeliveryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            /**
             * Current delivery issue that blocks collection. Mutually exclusive with
             * upcoming_delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            /**
             * Delivery cadence frozen from the plan. Null when no separate delivery cadence is
             * set; one delivery is made per billing period. Value enum: "daily", "weekly",
             * "monthly", "yearly", null. anyOf[1] (Value): string. Delivery cadence frozen from
             * the plan. Null when no separate delivery cadence is set; one delivery is made per
             * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null. anyOf[2]
             * (Value): null.
             */
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            /**
             * Number of delivery intervals between deliveries. Null when no separate delivery
             * cadence is set. anyOf[1] (Value): integer. Number of delivery intervals between
             * deliveries. Null when no separate delivery cadence is set. Format: int32. minimum:
             * 1. anyOf[2] (Value): null.
             */
            "delivery_interval_count"?: ((number) | (null));
            /**
             * The fee in the recorded contract terms. Present whenever those terms include a fee.
             * It applies only to a cancellation before contract_end_at. Flint never charges it.
             * Later plan changes do not change this fee. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Recorded automatic end condition. Null when no automatic end is set. Cycles count
             * charged billing periods, including imported completed_cycles. Pauses and skips do
             * not use cycles. Already-paid prepaid deliveries continue on their shifted dates,
             * even beyond the end date, and cancellation waits for the last remaining delivery.
             * Skipping defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1] (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded
             * automatic end condition. Null when no automatic end is set. Cycles count charged
             * billing periods, including imported completed_cycles. Pauses and skips do not use
             * cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
             * the end date, and cancellation waits for the last remaining delivery. Skipping
             * defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1].anyOf[1] (Value): {@link SubscriptionEndAfterPreviousAttributes}. The
             * subscription's automatic end condition, measured by charged billing cycles or a
             * saved local calendar date. anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            /**
             * Projected end under the current schedule and committed plan changes, including an
             * earlier scheduled cancellation. A date limit preserves already-paid entitlement
             * without requiring a future charge schedule. A reached cycle limit uses the last paid
             * period end, or current_period_end_at when no paid history exists; that fallback
             * includes any skip or pause extension. A cycle limit with cycles left needs a future
             * charge schedule unless a known scheduled cancellation determines the end. Paid
             * deliveries extend the end to the last paid delivery when it is later. An indefinite
             * pause with paid deliveries owed makes the end unknown. Null when the end cannot be
             * determined or the subscription is canceled. anyOf[1] (Value): string. Projected end
             * under the current schedule and committed plan changes, including an earlier
             * scheduled cancellation. A date limit preserves already-paid entitlement without
             * requiring a future charge schedule. A reached cycle limit uses the last paid period
             * end, or current_period_end_at when no paid history exists; that fallback includes
             * any skip or pause extension. A cycle limit with cycles left needs a future charge
             * schedule unless a known scheduled cancellation determines the end. Paid deliveries
             * extend the end to the last paid delivery when it is later. An indefinite pause with
             * paid deliveries owed makes the end unknown. Null when the end cannot be determined
             * or the subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Who receives the gift, when this is a gift subscription. customer_id stays the
             * purchaser. Flint clears it when the subscription ends and when the purchaser's data
             * is erased. Null when the subscription isn't a gift. anyOf[1] (Value): {@link
             * SubscriptionGiftRecipientPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Renewal or prepaid delivery waiting for stock. Buyers receive only started_at.
             * anyOf[1] (Value): {@link SubscriptionInventoryWaitPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            /**
             * True while an active or trialing subscription on an external billing schedule has no
             * next billing date. anyOf[1] (Value): boolean. True while an active or trialing
             * subscription on an external billing schedule has no next billing date. anyOf[2]
             * (Value): null.
             */
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            /**
             * Latest renewal payment failure while past_due. Omitted when the failed payment used
             * a previous saved card. Buyer responses omit merchant remediation and sensitive
             * decline signals. anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * What each renewal bills. Plan edits do not change it. Adding, changing or swapping a
             * line takes that variant's current catalog price, which then stays until the line
             * changes again. anyOf[1] (Value): Array of {@link
             * SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits do not
             * change it. Adding, changing or swapping a line takes that variant's current catalog
             * price, which then stays until the line changes again. anyOf[1][] (Value): {@link
             * SubscriptionLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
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
             * The billing date whose payment failed, as an RFC3339 timestamp. Present only while
             * status is past_due. anyOf[1] (Value): string. The billing date whose payment failed,
             * as an RFC3339 timestamp. Present only while status is past_due. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "missed_billing_at"?: ((string) | (null));
            /**
             * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present
             * only while a trialing or active subscription has a billing date and isn't set to
             * cancel at the end of its period. Absent when no renewal is scheduled: a subscription
             * in its final billing cycle ends at expires_at, a paused subscription resumes at
             * scheduled_resume_at, a past_due one reports the failed billing date in
             * missed_billing_at and retries at next_retry_at, an incomplete one retries at
             * next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
             * scheduled_cancel_at, and an external schedule awaiting a date reports
             * is_awaiting_billing_schedule. anyOf[1] (Value): string. When Flint next starts a
             * scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or
             * active subscription has a billing date and isn't set to cancel at the end of its
             * period. Absent when no renewal is scheduled: a subscription in its final billing
             * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
             * past_due one reports the failed billing date in missed_billing_at and retries at
             * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins
             * at starts_at, one set to cancel ends at scheduled_cancel_at, and an external
             * schedule awaiting a date reports is_awaiting_billing_schedule. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_billing_at"?: ((string) | (null));
            /**
             * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
             * subscription has an indefinite pause, no delivery is scheduled, or the subscription
             * is canceled. anyOf[1] (Value): string. When the next prepaid delivery order is due,
             * shifted by a timed pause. Null when the subscription has an indefinite pause, no
             * delivery is scheduled, or the subscription is canceled. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_delivery_at"?: ((string) | (null));
            /**
             * When Flint next retries billing automatically: a failed payment's retry, a first
             * payment's retry, a short retry after a temporary issue, or a retry after a Flint
             * review or restriction (see billing_hold). Null when no automatic retry is scheduled.
             * anyOf[1] (Value): string. When Flint next retries billing automatically: a failed
             * payment's retry, a first payment's retry, a short retry after a temporary issue, or
             * a retry after a Flint review or restriction (see billing_hold). Null when no
             * automatic retry is scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "next_retry_at"?: ((string) | (null));
            /**
             * ID of the latest paid subscription order whose shipment has not been dispatched,
             * including a signup order created by subscription billing. The order keeps its
             * committed delivery destination after preference changes and cancellation. Absent
             * when no such order exists. anyOf[1] (Value): string. ID of the latest paid
             * subscription order whose shipment has not been dispatched, including a signup order
             * created by subscription billing. The order keeps its committed delivery destination
             * after preference changes and cancellation. Absent when no such order exists.
             * Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "open_renewal_order_id"?: ((string) | (null));
            /**
             * Unpaid balance of the failed renewal order, including tax, shipping and discounts,
             * after payments and credits. Present only while status is past_due and a positive
             * balance remains. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the subscription is paused: merchant for a pause made with your API key or
             * dashboard, buyer for the buyer's own pause, delivery_action_required for a pause
             * during or after a delivery hold, and payment_failed when renewal payment retries ran
             * out and your dunning settings pause the subscription. Omitted when the subscription
             * is not paused. Value enum: "buyer", "delivery_action_required", "merchant",
             * "payment_failed". anyOf[1] (Value): string. Why the subscription is paused: merchant
             * for a pause made with your API key or dashboard, buyer for the buyer's own pause,
             * delivery_action_required for a pause during or after a delivery hold, and
             * payment_failed when renewal payment retries ran out and your dunning settings pause
             * the subscription. Omitted when the subscription is not paused. Value enum: "buyer",
             * "delivery_action_required", "merchant", "payment_failed". anyOf[2] (Value): null.
             */
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paused_at"?: ((string) | (null));
            /**
             * The delivery hold that expired and paused the subscription. Null when no stored
             * expiry reason exists, including a manual pause during an active hold, or the
             * subscription is no longer paused for delivery action. anyOf[1] (Value): {@link
             * SubscriptionPausedDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            /**
             * The payment link that started this subscription, when there was one. anyOf[1]
             * (Value): string. The payment link that started this subscription, when there was
             * one. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `payment_method`; `null` when expanded and there
             * is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            /**
             * First charge boundary while no card is bound: the later of trial_end_at and
             * next_billing_at during a trial, or the next billing date for an imported period,
             * even when that cycle's charge is zero. Recomputed when the schedule changes. A trial
             * still without a card at its boundary cancels without an order or payment attempt. At
             * that boundary, an imported subscription with a positive charge that still has no
             * card enters its normal dunning schedule without a payment attempt. For an imported
             * subscription, a zero charge completes the renewal without a card and the deadline
             * advances to the following boundary. Null when a card is bound, collection is not
             * scheduled (paused, canceled, or set to cancel at period end), an active or trialing
             * subscription is in its final end_after cycle, or an external schedule has no known
             * boundary. anyOf[1] (Value): string. First charge boundary while no card is bound:
             * the later of trial_end_at and next_billing_at during a trial, or the next billing
             * date for an imported period, even when that cycle's charge is zero. Recomputed when
             * the schedule changes. A trial still without a card at its boundary cancels without
             * an order or payment attempt. At that boundary, an imported subscription with a
             * positive charge that still has no card enters its normal dunning schedule without a
             * payment attempt. For an imported subscription, a zero charge completes the renewal
             * without a card and the deadline advances to the following boundary. Null when a card
             * is bound, collection is not scheduled (paused, canceled, or set to cancel at period
             * end), an active or trialing subscription is in its final end_after cycle, or an
             * external schedule has no known boundary. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "payment_method_due_at"?: ((string) | (null));
            /**
             * Saved payment method used for renewal charges. Null when no card is bound. Bind a
             * card to this subscription with PATCH; changing the customer's default alone does not
             * bind it. anyOf[1] (Value): string. Saved payment method used for renewal charges.
             * Null when no card is bound. Bind a card to this subscription with PATCH; changing
             * the customer's default alone does not bind it. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * The active platform fee rule for the subscription. anyOf[1] (Value): {@link
             * PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Recurring promotions applying to the next charged cycle. Scheduled attachments are
             * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
             * promotions are excluded. anyOf[1] (Value): Array of {@link
             * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
             * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when
             * none apply; signup-only and exhausted promotions are excluded. anyOf[1][] (Value):
             * {@link SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * Whether this subscription was created to prorate its first anchored paid period. Set
             * at creation and never changes; starting on the anchor day still bills a normal full
             * period. anyOf[1] (Value): boolean. Whether this subscription was created to prorate
             * its first anchored paid period. Set at creation and never changes; starting on the
             * anchor day still bills a normal full period. anyOf[2] (Value): null.
             */
            "prorate_first_period"?: ((boolean) | (null));
            /**
             * What one billing period's items cost before discounts, shipping, and tax: each
             * line's price with modifiers, times quantity. It changes when items, quantity, or the
             * plan change; editing the plan doesn't change it. For the next charge, use a
             * subscription preview in next_renewal mode. `null` when a cancellation succeeds but
             * Flint couldn't load the billing snapshot afterward, so the cancel response returns
             * it as null. Retrieve the subscription again to get it. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Charges left for a cycle limit, bounded by an earlier scheduled cancellation. Null
             * when there is no cycle limit or the subscription is canceled. anyOf[1] (Value):
             * integer. Charges left for a cycle limit, bounded by an earlier scheduled
             * cancellation. Null when there is no cycle limit or the subscription is canceled.
             * Format: uint64. minimum: 0. anyOf[2] (Value): null.
             */
            "remaining_cycles"?: ((number) | (null));
            /**
             * Paid deliveries whose delivery order Flint hasn't created yet. A paid period starts
             * with deliveries_per_period minus one. When delivery_hold is present and this count
             * is positive, fixing delivery releases an already-paid delivery with shipping waived
             * and no new charge. A next_renewal preview still estimates the next paid billing
             * cycle. Skips, holds, and pauses consume none. Frozen on cancellation. An automatic
             * refund after customer deletion can cover prepaid deliveries from a charge Flint was
             * still recording when the subscription was canceled. anyOf[1] (Value): integer. Paid
             * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
             * deliveries_per_period minus one. When delivery_hold is present and this count is
             * positive, fixing delivery releases an already-paid delivery with shipping waived and
             * no new charge. A next_renewal preview still estimates the next paid billing cycle.
             * Skips, holds, and pauses consume none. Frozen on cancellation. An automatic refund
             * after customer deletion can cover prepaid deliveries from a charge Flint was still
             * recording when the subscription was canceled. Format: int32. minimum: 0. maximum:
             * 23. anyOf[2] (Value): null.
             */
            "remaining_prepaid_deliveries"?: ((number) | (null));
            /**
             * When Flint accepted a pending resume request. Set only while paused with a resume
             * Flint has not applied yet. Clears when Flint resumes the subscription or refuses the
             * request. `null` when the subscription isn't paused or no resume request is pending.
             * anyOf[1] (Value): string. When Flint accepted a pending resume request. Set only
             * while paused with a resume Flint has not applied yet. Clears when Flint resumes the
             * subscription or refuses the request. `null` when the subscription isn't paused or no
             * resume request is pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "resume_requested_at"?: ((string) | (null));
            /**
             * When the scheduled cancellation takes effect. This is trial_end_at while trialing,
             * current_period_end_at while active, or the automatic retry date that the
             * cancellation replaced while past_due. Paid deliveries extend it to the last paid
             * delivery when it is later. Null when cancel_at_period_end is false or no
             * cancellation time is available. anyOf[1] (Value): string. When the scheduled
             * cancellation takes effect. This is trial_end_at while trialing,
             * current_period_end_at while active, or the automatic retry date that the
             * cancellation replaced while past_due. Paid deliveries extend it to the last paid
             * delivery when it is later. Null when cancel_at_period_end is false or no
             * cancellation time is available. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "scheduled_cancel_at"?: ((string) | (null));
            /**
             * Frozen target terms for the next charged renewal. Null when no plan change is
             * scheduled. Cancel with scheduled_plan_change: null on PATCH; replace through
             * change-plan. anyOf[1] (Value): {@link
             * SubscriptionScheduledPlanChangePreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            /**
             * Attached promotions whose first_cycle is after the next charged cycle,
             * completed_cycles + 1. Always present; empty when no promotions are scheduled.
             * anyOf[1] (Value): Array of {@link SubscriptionPromotionPreviousAttributes}. Attached
             * promotions whose first_cycle is after the next charged cycle, completed_cycles + 1.
             * Always present; empty when no promotions are scheduled. anyOf[1][] (Value): {@link
             * SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * When a pause with a length (pause_duration_cycles) resumes on its own: that many
             * delivery intervals after paused_at on a prepaid subscription, or billing intervals
             * otherwise. Null when the subscription is not paused or the pause has no length, such
             * as a pause until you resume it or the pause Flint starts when a delivery hold runs
             * out. anyOf[1] (Value): string. When a pause with a length (pause_duration_cycles)
             * resumes on its own: that many delivery intervals after paused_at on a prepaid
             * subscription, or billing intervals otherwise. Null when the subscription is not
             * paused or the pause has no length, such as a pause until you resume it or the pause
             * Flint starts when a delivery hold runs out. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_resume_at"?: ((string) | (null));
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified. anyOf[1] (Value): {@link
             * SubscriptionServiceLocationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            /**
             * When a scheduled start's first billing period begins. Present only until that first
             * payment succeeds. anyOf[1] (Value): string. When a scheduled start's first billing
             * period begins. Present only until that first payment succeeds. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "starts_at"?: ((string) | (null));
            /**
             * Where the subscription is in its lifecycle. Each value says what it means. Value
             * enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
             * "scheduled". anyOf[1] (Value): string. Where the subscription is in its lifecycle.
             * Each value says what it means. Value enum: "trialing", "active", "paused",
             * "past_due", "canceled", "incomplete", "scheduled". anyOf[2] (Value): null.
             */
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            /**
             * Stable identifier of the subscription. anyOf[1] (Value): string. Stable identifier
             * of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value):
             * null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * Subscription plan ID. Omitted when terms_type is subscription_offer. anyOf[1]
             * (Value): string. Subscription plan ID. Omitted when terms_type is
             * subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value):
             * null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Merchant actions allowed by the subscription's state. A route can still refuse a
             * listed action for a transient reason, such as a renewal already in progress, with
             * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[1] (Value):
             * Array of string. Merchant actions allowed by the subscription's state. A route can
             * still refuse a listed action for a transient reason, such as a renewal already in
             * progress, with its own error. Always present with merchant credentials. [] enum:
             * "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
             * "change_quantity". anyOf[1][] (Value): string. Value enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            /**
             * The tax the subscription's renewal, setup fee and plan change orders use. `null`
             * when they follow `tax.default_enabled` and `tax.default_calculation` from your
             * settings. Returned only to merchant credentials; omitted for buyer credentials.
             * Always present with merchant credentials. anyOf[1] (Value): {@link
             * SubscriptionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            /**
             * Terms come from the subscription plan in subscription_plan_id, or from subscription
             * offers identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[1] (Value): string. Terms come from
             * the subscription plan in subscription_plan_id, or from subscription offers
             * identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[2] (Value): null.
             */
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            /**
             * ID of the test clock the subscription's customer was created on. The subscription
             * bills at the clock's time. Present only when the customer is on a test clock.
             * Included only in merchant responses and omitted from buyer responses. anyOf[1]
             * (Value): string. ID of the test clock the subscription's customer was created on.
             * The subscription bills at the clock's time. Present only when the customer is on a
             * test clock. Included only in merchant responses and omitted from buyer responses.
             * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". anyOf[2] (Value): null.
             */
            "test_clock_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "trial_end_at"?: ((string) | (null));
            /**
             * Delivery issue forecast for the next renewal at renewal_at. Mutually exclusive with
             * delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Goes up with every change to the subscription, including renewals and other changes
             * Flint makes. Send it as `expected_version` to apply an update only if nothing
             * changed. anyOf[1] (Value): integer. Goes up with every change to the subscription,
             * including renewals and other changes Flint makes. Send it as `expected_version` to
             * apply an update only if nothing changed. Format: uint64. minimum: 0. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "subscription.updated". */
    "event_type"?: "subscription.updated";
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
 * The `subscription.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type SubscriptionUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookSubscription}. The resource snapshot, without
     * expansions. Webhooks omit no additional fields. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.billing_anchor_day (Optional): integer
     * or null. UTC day of the month used for monthly and yearly billing. Applies only to
     * Flint-owned schedules. previous_attributes.billing_anchor_day.anyOf[1] (Value): integer. UTC
     * day of the month used for monthly and yearly billing. Applies only to Flint-owned schedules.
     * Format: int32. minimum: 1. maximum: 31. previous_attributes.billing_anchor_day.anyOf[2]
     * (Value): null. previous_attributes.billing_hold (Optional): {@link
     * SubscriptionBillingHoldPreviousAttributes} or null. Why billing is delayed, and since when.
     * Not a card decline: payment recovery hasn't started. When Flint retries on its own,
     * next_retry_at holds the time. A short automatic retry after a temporary issue is not a
     * billing hold: the subscription keeps its status, with next_retry_at set. Cleared when
     * billing succeeds, the schedule is replaced, the subscription is paused or canceled, or a
     * card decline starts payment recovery. Customer-session responses use a separate billing_hold
     * shape with a buyer-safe reason. previous_attributes.billing_hold.anyOf[1] (Value): {@link
     * SubscriptionBillingHoldPreviousAttributes}. previous_attributes.billing_hold.anyOf[2]
     * (Value): null. previous_attributes.billing_interval (Optional): string or null. How often
     * the subscription bills now. Read with billing_interval_count: monthly with a count of 3
     * bills quarterly. A change applies from the next renewal that has not been paid;
     * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[1] (Value): string. How often the subscription
     * bills now. Read with billing_interval_count: monthly with a count of 3 bills quarterly. A
     * change applies from the next renewal that has not been paid; next_billing_at does not move.
     * Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_count (Optional): integer or null. Number of
     * billing_interval units between charges. Changes with billing_interval.
     * previous_attributes.billing_interval_count.anyOf[1] (Value): integer. Number of
     * billing_interval units between charges. Changes with billing_interval. Format: int32.
     * previous_attributes.billing_interval_count.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_options (Optional): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * previous_attributes.billing_interval_options.anyOf[1] (Value): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * maxItems: 12. uniqueItems: true. previous_attributes.billing_interval_options.anyOf[1][]
     * (Value): {@link SubscriptionIntervalOptionPreviousAttributes}.
     * previous_attributes.billing_interval_options.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_owner (Optional): string or null. Who supplies billing
     * dates: flint advances the schedule after each paid renewal; external uses dates you supply.
     * Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}. Value enum:
     * "flint", "external". previous_attributes.billing_schedule_owner.anyOf[1] (Value): string.
     * Who supplies billing dates: flint advances the schedule after each paid renewal; external
     * uses dates you supply. Change it with billing_schedule on PATCH
     * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
     * previous_attributes.billing_schedule_owner.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_waiting_started_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.billing_schedule_waiting_started_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.billing_schedule_waiting_started_at.anyOf[2] (Value): null.
     * previous_attributes.cancel_at_period_end (Optional): boolean or null. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[1] (Value): boolean. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[2] (Value): null.
     * previous_attributes.canceled_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.canceled_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.canceled_at.anyOf[2]
     * (Value): null. previous_attributes.cancellation_details (Optional): {@link
     * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when, and
     * why. Present once a cancellation is requested, whether it takes effect at the end of the
     * billing period or right away. Omitted when no one asked, and removed when a scheduled
     * cancellation is undone. See cancellation_reason for voluntary and payment-related
     * cancellations. previous_attributes.cancellation_details.anyOf[1] (Value): {@link
     * SubscriptionCancellationDetailsPreviousAttributes}.
     * previous_attributes.cancellation_details.anyOf[2] (Value): null.
     * previous_attributes.cancellation_reason (Optional): string or null. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[1] (Value): string. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_id (Optional): string or null. ID of the checkout
     * session that created this subscription. Null when the subscription was created directly or
     * before Flint recorded this link. previous_attributes.checkout_session_id.anyOf[1] (Value):
     * string. ID of the checkout session that created this subscription. Null when the
     * subscription was created directly or before Flint recorded this link. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_id.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * minLength: 1. maxLength: 255. previous_attributes.client_reference.anyOf[2] (Value): null.
     * previous_attributes.completed_cycles (Optional): integer or null. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one.
     * previous_attributes.completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
     * previous_attributes.completed_cycles.anyOf[2] (Value): null.
     * previous_attributes.contract_end_at (Optional): string or null. When the recorded contract
     * term ends. Does not move when the subscription pauses or changes plan. Flint does not stop
     * the buyer from canceling earlier. previous_attributes.contract_end_at.anyOf[1] (Value):
     * string. When the recorded contract term ends. Does not move when the subscription pauses or
     * changes plan. Flint does not stop the buyer from canceling earlier. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_end_at.anyOf[2] (Value): null.
     * previous_attributes.contract_start_at (Optional): string or null. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan.
     * previous_attributes.contract_start_at.anyOf[1] (Value): string. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_start_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.current_period_end_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.current_period_end_at.anyOf[1] (Value): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_end_at.anyOf[2] (Value): null.
     * previous_attributes.current_period_start_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_start_at.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Present only when `expand` includes `customer`; `null` when expanded and there is
     * no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The customer this
     * subscription bills. previous_attributes.customer_id.anyOf[1] (Value): string. The customer
     * this subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deliveries_per_period (Optional): integer or null. Deliveries paid for
     * by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of
     * lines that ship are per delivery. previous_attributes.deliveries_per_period.anyOf[1]
     * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when no
     * separate delivery cadence is set. Prices of lines that ship are per delivery. Format: int32.
     * minimum: 1. maximum: 24. previous_attributes.deliveries_per_period.anyOf[2] (Value): null.
     * previous_attributes.delivery (Optional): {@link SubscriptionDeliveryPreviousAttributes} or
     * null. Saved delivery preference with the current delivery method display. Write responses
     * use the same display as GET: fixed shipping reflects the current method configuration, and
     * quoted shipping shows the last paid shipping amount when available.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * SubscriptionDeliveryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_hold (Optional): {@link
     * SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery issue that blocks
     * collection. Mutually exclusive with upcoming_delivery_hold.
     * previous_attributes.delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionDeliveryHoldPreviousAttributes}. previous_attributes.delivery_hold.anyOf[2]
     * (Value): null. previous_attributes.delivery_interval (Optional): string or null. Delivery
     * cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is
     * made per billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
     * the plan. Null when no separate delivery cadence is set; one delivery is made per billing
     * period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[2] (Value): null.
     * previous_attributes.delivery_interval_count (Optional): integer or null. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set.
     * previous_attributes.delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set. Format: int32.
     * minimum: 1. previous_attributes.delivery_interval_count.anyOf[2] (Value): null.
     * previous_attributes.early_termination_fee_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The fee in the recorded contract terms. Present
     * whenever those terms include a fee. It applies only to a cancellation before
     * contract_end_at. Flint never charges it. Later plan changes do not change this fee.
     * previous_attributes.early_termination_fee_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.early_termination_fee_money.anyOf[2]
     * (Value): null. previous_attributes.end_after (Optional): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null) or null. Recorded automatic end condition.
     * Null when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1] (Value): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic end condition. Null
     * when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1].anyOf[1] (Value): {@link
     * SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end condition,
     * measured by charged billing cycles or a saved local calendar date.
     * previous_attributes.end_after.anyOf[1].anyOf[2] (Value): null.
     * previous_attributes.end_after.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Projected end under the current schedule and committed plan
     * changes, including an earlier scheduled cancellation. A date limit preserves already-paid
     * entitlement without requiring a future charge schedule. A reached cycle limit uses the last
     * paid period end, or current_period_end_at when no paid history exists; that fallback
     * includes any skip or pause extension. A cycle limit with cycles left needs a future charge
     * schedule unless a known scheduled cancellation determines the end. Paid deliveries extend
     * the end to the last paid delivery when it is later. An indefinite pause with paid deliveries
     * owed makes the end unknown. Null when the end cannot be determined or the subscription is
     * canceled. previous_attributes.expires_at.anyOf[1] (Value): string. Projected end under the
     * current schedule and committed plan changes, including an earlier scheduled cancellation. A
     * date limit preserves already-paid entitlement without requiring a future charge schedule. A
     * reached cycle limit uses the last paid period end, or current_period_end_at when no paid
     * history exists; that fallback includes any skip or pause extension. A cycle limit with
     * cycles left needs a future charge schedule unless a known scheduled cancellation determines
     * the end. Paid deliveries extend the end to the last paid delivery when it is later. An
     * indefinite pause with paid deliveries owed makes the end unknown. Null when the end cannot
     * be determined or the subscription is canceled. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.expires_at.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.gift_recipient (Optional): {@link
     * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this is a
     * gift subscription. customer_id stays the purchaser. Flint clears it when the subscription
     * ends and when the purchaser's data is erased. Null when the subscription isn't a gift.
     * previous_attributes.gift_recipient.anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientPreviousAttributes}. previous_attributes.gift_recipient.anyOf[2]
     * (Value): null. previous_attributes.idempotency_key (Optional): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_wait (Optional): {@link
     * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery waiting
     * for stock. Buyers receive only started_at. previous_attributes.inventory_wait.anyOf[1]
     * (Value): {@link SubscriptionInventoryWaitPreviousAttributes}.
     * previous_attributes.inventory_wait.anyOf[2] (Value): null.
     * previous_attributes.is_awaiting_billing_schedule (Optional): boolean or null. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure while
     * past_due. Omitted when the failed payment used a previous saved card. Buyer responses omit
     * merchant remediation and sensitive decline signals.
     * previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.line_items (Optional): Array of {@link
     * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do not
     * change it. Adding, changing or swapping a line takes that variant's current catalog price,
     * which then stays until the line changes again. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills.
     * Plan edits do not change it. Adding, changing or swapping a line takes that variant's
     * current catalog price, which then stays until the line changes again.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * SubscriptionLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.missed_billing_at (Optional): string or null. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due.
     * previous_attributes.missed_billing_at.anyOf[1] (Value): string. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.missed_billing_at.anyOf[2]
     * (Value): null. previous_attributes.next_billing_at (Optional): string or null. When Flint
     * next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
     * trialing or active subscription has a billing date and isn't set to cancel at the end of its
     * period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends
     * at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports
     * the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one
     * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
     * scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. previous_attributes.next_billing_at.anyOf[1] (Value): string.
     * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only
     * while a trialing or active subscription has a billing date and isn't set to cancel at the
     * end of its period. Absent when no renewal is scheduled: a subscription in its final billing
     * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due
     * one reports the failed billing date in missed_billing_at and retries at next_retry_at, an
     * incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to
     * cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_billing_at.anyOf[2] (Value): null.
     * previous_attributes.next_delivery_at (Optional): string or null. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled.
     * previous_attributes.next_delivery_at.anyOf[1] (Value): string. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.next_delivery_at.anyOf[2]
     * (Value): null. previous_attributes.next_retry_at (Optional): string or null. When Flint next
     * retries billing automatically: a failed payment's retry, a first payment's retry, a short
     * retry after a temporary issue, or a retry after a Flint review or restriction (see
     * billing_hold). Null when no automatic retry is scheduled.
     * previous_attributes.next_retry_at.anyOf[1] (Value): string. When Flint next retries billing
     * automatically: a failed payment's retry, a first payment's retry, a short retry after a
     * temporary issue, or a retry after a Flint review or restriction (see billing_hold). Null
     * when no automatic retry is scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_retry_at.anyOf[2] (Value): null.
     * previous_attributes.open_renewal_order_id (Optional): string or null. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists.
     * previous_attributes.open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.open_renewal_order_id.anyOf[2]
     * (Value): null. previous_attributes.outstanding_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Unpaid balance of the failed renewal order, including
     * tax, shipping and discounts, after payments and credits. Present only while status is
     * past_due and a positive balance remains. previous_attributes.outstanding_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.outstanding_money.anyOf[2] (Value): null.
     * previous_attributes.pause_reason (Optional): string or null. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[1] (Value): string. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[2] (Value): null. previous_attributes.paused_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.paused_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.paused_at.anyOf[2] (Value): null.
     * previous_attributes.paused_delivery_hold (Optional): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that expired
     * and paused the subscription. Null when no stored expiry reason exists, including a manual
     * pause during an active hold, or the subscription is no longer paused for delivery action.
     * previous_attributes.paused_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes}.
     * previous_attributes.paused_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The payment link that
     * started this subscription, when there was one. previous_attributes.payment_link_id.anyOf[1]
     * (Value): string. The payment link that started this subscription, when there was one.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_method (Optional): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_method`; `null` when expanded and there is no related payment method.
     * previous_attributes.payment_method.anyOf[1] (Value): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes}. previous_attributes.payment_method.anyOf[2]
     * (Value): null. previous_attributes.payment_method_due_at (Optional): string or null. First
     * charge boundary while no card is bound: the later of trial_end_at and next_billing_at during
     * a trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. previous_attributes.payment_method_due_at.anyOf[1] (Value): string. First charge
     * boundary while no card is bound: the later of trial_end_at and next_billing_at during a
     * trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.payment_method_due_at.anyOf[2] (Value): null.
     * previous_attributes.payment_method_id (Optional): string or null. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". previous_attributes.payment_method_id.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The active platform fee rule for the
     * subscription. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Recurring promotions applying to the next
     * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
     * apply; signup-only and exhausted promotions are excluded.
     * previous_attributes.promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next charged
     * cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none apply;
     * signup-only and exhausted promotions are excluded. previous_attributes.promotions.anyOf[1][]
     * (Value): {@link SubscriptionPromotionPreviousAttributes}.
     * previous_attributes.promotions.anyOf[2] (Value): null.
     * previous_attributes.prorate_first_period (Optional): boolean or null. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[1] (Value): boolean. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[2] (Value): null.
     * previous_attributes.recurring_subtotal_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. What one billing period's items cost before
     * discounts, shipping, and tax: each line's price with modifiers, times quantity. It changes
     * when items, quantity, or the plan change; editing the plan doesn't change it. For the next
     * charge, use a subscription preview in next_renewal mode. `null` when a cancellation succeeds
     * but Flint couldn't load the billing snapshot afterward, so the cancel response returns it as
     * null. Retrieve the subscription again to get it.
     * previous_attributes.recurring_subtotal_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.recurring_subtotal_money.anyOf[2]
     * (Value): null. previous_attributes.remaining_cycles (Optional): integer or null. Charges
     * left for a cycle limit, bounded by an earlier scheduled cancellation. Null when there is no
     * cycle limit or the subscription is canceled. previous_attributes.remaining_cycles.anyOf[1]
     * (Value): integer. Charges left for a cycle limit, bounded by an earlier scheduled
     * cancellation. Null when there is no cycle limit or the subscription is canceled. Format:
     * uint64. minimum: 0. previous_attributes.remaining_cycles.anyOf[2] (Value): null.
     * previous_attributes.remaining_prepaid_deliveries (Optional): integer or null. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. previous_attributes.remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. Format: int32. minimum: 0. maximum: 23.
     * previous_attributes.remaining_prepaid_deliveries.anyOf[2] (Value): null.
     * previous_attributes.resume_requested_at (Optional): string or null. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending.
     * previous_attributes.resume_requested_at.anyOf[1] (Value): string. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.resume_requested_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_cancel_at (Optional): string or null. When the scheduled
     * cancellation takes effect. This is trial_end_at while trialing, current_period_end_at while
     * active, or the automatic retry date that the cancellation replaced while past_due. Paid
     * deliveries extend it to the last paid delivery when it is later. Null when
     * cancel_at_period_end is false or no cancellation time is available.
     * previous_attributes.scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled
     * cancellation takes effect. This is trial_end_at while trialing, current_period_end_at while
     * active, or the automatic retry date that the cancellation replaced while past_due. Paid
     * deliveries extend it to the last paid delivery when it is later. Null when
     * cancel_at_period_end is false or no cancellation time is available. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.scheduled_cancel_at.anyOf[2] (Value):
     * null. previous_attributes.scheduled_plan_change (Optional): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the next
     * charged renewal. Null when no plan change is scheduled. Cancel with scheduled_plan_change:
     * null on PATCH; replace through change-plan.
     * previous_attributes.scheduled_plan_change.anyOf[1] (Value): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes}.
     * previous_attributes.scheduled_plan_change.anyOf[2] (Value): null.
     * previous_attributes.scheduled_promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle is
     * after the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
     * are scheduled. previous_attributes.scheduled_promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after the
     * next charged cycle, completed_cycles + 1. Always present; empty when no promotions are
     * scheduled. previous_attributes.scheduled_promotions.anyOf[1][] (Value): {@link
     * SubscriptionPromotionPreviousAttributes}. previous_attributes.scheduled_promotions.anyOf[2]
     * (Value): null. previous_attributes.scheduled_resume_at (Optional): string or null. When a
     * pause with a length (pause_duration_cycles) resumes on its own: that many delivery intervals
     * after paused_at on a prepaid subscription, or billing intervals otherwise. Null when the
     * subscription is not paused or the pause has no length, such as a pause until you resume it
     * or the pause Flint starts when a delivery hold runs out.
     * previous_attributes.scheduled_resume_at.anyOf[1] (Value): string. When a pause with a length
     * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at on
     * a prepaid subscription, or billing intervals otherwise. Null when the subscription is not
     * paused or the pause has no length, such as a pause until you resume it or the pause Flint
     * starts when a delivery hold runs out. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_resume_at.anyOf[2] (Value): null.
     * previous_attributes.service_location (Optional): {@link
     * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
     * credential that doesn't act for the customer the buyer verified.
     * previous_attributes.service_location.anyOf[1] (Value): {@link
     * SubscriptionServiceLocationPreviousAttributes}.
     * previous_attributes.service_location.anyOf[2] (Value): null. previous_attributes.starts_at
     * (Optional): string or null. When a scheduled start's first billing period begins. Present
     * only until that first payment succeeds. previous_attributes.starts_at.anyOf[1] (Value):
     * string. When a scheduled start's first billing period begins. Present only until that first
     * payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.starts_at.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Where the subscription is in its lifecycle. Each value says what it means.
     * Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
     * "scheduled". previous_attributes.status.anyOf[1] (Value): string. Where the subscription is
     * in its lifecycle. Each value says what it means. Value enum: "trialing", "active", "paused",
     * "past_due", "canceled", "incomplete", "scheduled". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.subscription_id (Optional): string or null. Stable
     * identifier of the subscription. previous_attributes.subscription_id.anyOf[1] (Value):
     * string. Stable identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
     * includes `subscription_plan`; `null` when expanded and there is no related subscription
     * plan. previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. Subscription plan ID.
     * Omitted when terms_type is subscription_offer.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. Subscription plan ID.
     * Omitted when terms_type is subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     * previous_attributes.subscription_plan_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Merchant actions
     * allowed by the subscription's state. A route can still refuse a listed action for a
     * transient reason, such as a renewal already in progress, with its own error. Always present
     * with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew",
     * "change_plan", "change_quantity". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Merchant actions allowed by the subscription's state. A route can still
     * refuse a listed action for a transient reason, such as a renewal already in progress, with
     * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
     * "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "cancel",
     * "pause", "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.tax
     * (Optional): {@link SubscriptionTaxPreviousAttributes} or null. The tax the subscription's
     * renewal, setup fee and plan change orders use. `null` when they follow `tax.default_enabled`
     * and `tax.default_calculation` from your settings. Returned only to merchant credentials;
     * omitted for buyer credentials. Always present with merchant credentials.
     * previous_attributes.tax.anyOf[1] (Value): {@link SubscriptionTaxPreviousAttributes}.
     * previous_attributes.tax.anyOf[2] (Value): null. previous_attributes.terms_type (Optional):
     * string or null. Terms come from the subscription plan in subscription_plan_id, or from
     * subscription offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[1] (Value):
     * string. Terms come from the subscription plan in subscription_plan_id, or from subscription
     * offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[2] (Value):
     * null. previous_attributes.test_clock_id (Optional): string or null. ID of the test clock the
     * subscription's customer was created on. The subscription bills at the clock's time. Present
     * only when the customer is on a test clock. Included only in merchant responses and omitted
     * from buyer responses. previous_attributes.test_clock_id.anyOf[1] (Value): string. ID of the
     * test clock the subscription's customer was created on. The subscription bills at the clock's
     * time. Present only when the customer is on a test clock. Included only in merchant responses
     * and omitted from buyer responses. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     * previous_attributes.test_clock_id.anyOf[2] (Value): null. previous_attributes.trial_end_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.trial_end_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.trial_end_at.anyOf[2] (Value): null.
     * previous_attributes.upcoming_delivery_hold (Optional): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for the
     * next renewal at renewal_at. Mutually exclusive with delivery_hold.
     * previous_attributes.upcoming_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes}.
     * previous_attributes.upcoming_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Goes up with every change to
     * the subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Goes up with every change to the
     * subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /** The resource snapshot, without expansions. Webhooks omit no additional fields. */
        "object": WebhookSubscription;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. billing_anchor_day (Optional): integer or null.
         * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
         * schedules. billing_anchor_day.anyOf[1] (Value): integer. UTC day of the month used for
         * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
         * minimum: 1. maximum: 31. billing_anchor_day.anyOf[2] (Value): null. billing_hold
         * (Optional): {@link SubscriptionBillingHoldPreviousAttributes} or null. Why billing is
         * delayed, and since when. Not a card decline: payment recovery hasn't started. When Flint
         * retries on its own, next_retry_at holds the time. A short automatic retry after a
         * temporary issue is not a billing hold: the subscription keeps its status, with
         * next_retry_at set. Cleared when billing succeeds, the schedule is replaced, the
         * subscription is paused or canceled, or a card decline starts payment recovery.
         * Customer-session responses use a separate billing_hold shape with a buyer-safe reason.
         * billing_hold.anyOf[1] (Value): {@link SubscriptionBillingHoldPreviousAttributes}.
         * billing_hold.anyOf[2] (Value): null. billing_interval (Optional): string or null. How
         * often the subscription bills now. Read with billing_interval_count: monthly with a count
         * of 3 bills quarterly. A change applies from the next renewal that has not been paid;
         * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
         * billing_interval.anyOf[1] (Value): string. How often the subscription bills now. Read
         * with billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
         * from the next renewal that has not been paid; next_billing_at does not move. Value enum:
         * "daily", "weekly", "monthly", "yearly". billing_interval.anyOf[2] (Value): null.
         * billing_interval_count (Optional): integer or null. Number of billing_interval units
         * between charges. Changes with billing_interval. billing_interval_count.anyOf[1] (Value):
         * integer. Number of billing_interval units between charges. Changes with
         * billing_interval. Format: int32. billing_interval_count.anyOf[2] (Value): null.
         * billing_interval_options (Optional): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs
         * the subscription can switch to. For a subscription on a plan, they follow the plan's
         * current billing_interval_options. A subscription that came from an offer keeps the pairs
         * the offer had at signup. Prices of lines that ship are per delivery. Each option charges
         * for all deliveries in its period. Changing the interval does not change the per-delivery
         * price. billing_interval_options.anyOf[1] (Value): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
         * subscription can switch to. For a subscription on a plan, they follow the plan's current
         * billing_interval_options. A subscription that came from an offer keeps the pairs the
         * offer had at signup. Prices of lines that ship are per delivery. Each option charges for
         * all deliveries in its period. Changing the interval does not change the per-delivery
         * price. maxItems: 12. uniqueItems: true. billing_interval_options.anyOf[1][] (Value):
         * {@link SubscriptionIntervalOptionPreviousAttributes}. billing_interval_options.anyOf[2]
         * (Value): null. billing_schedule_owner (Optional): string or null. Who supplies billing
         * dates: flint advances the schedule after each paid renewal; external uses dates you
         * supply. Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}.
         * Value enum: "flint", "external". billing_schedule_owner.anyOf[1] (Value): string. Who
         * supplies billing dates: flint advances the schedule after each paid renewal; external
         * uses dates you supply. Change it with billing_schedule on PATCH
         * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
         * billing_schedule_owner.anyOf[2] (Value): null. billing_schedule_waiting_started_at
         * (Optional): string or null. RFC3339 timestamp.
         * billing_schedule_waiting_started_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". billing_schedule_waiting_started_at.anyOf[2]
         * (Value): null. cancel_at_period_end (Optional): boolean or null. True when the
         * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[1] (Value): boolean. True when the subscription is
         * scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[2] (Value): null. canceled_at (Optional): string or
         * null. RFC3339 timestamp. canceled_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". canceled_at.anyOf[2] (Value): null.
         * cancellation_details (Optional): {@link
         * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when,
         * and why. Present once a cancellation is requested, whether it takes effect at the end of
         * the billing period or right away. Omitted when no one asked, and removed when a
         * scheduled cancellation is undone. See cancellation_reason for voluntary and
         * payment-related cancellations. cancellation_details.anyOf[1] (Value): {@link
         * SubscriptionCancellationDetailsPreviousAttributes}. cancellation_details.anyOf[2]
         * (Value): null. cancellation_reason (Optional): string or null. Why the subscription is
         * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
         * refund fully refunds the signup order, end_after_reached when the automatic ending
         * agreement is reached, cancellation_details.requested_by when recorded, payment_failed
         * for other canceled subscriptions without a requester, and other for a scheduled
         * cancellation without a requester. Omitted otherwise. Value enum: "buyer", "merchant",
         * "integration", "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[1] (Value): string. Why the subscription is canceled or
         * scheduled to cancel. Uses signup_order_refunded when an automatic inventory refund fully
         * refunds the signup order, end_after_reached when the automatic ending agreement is
         * reached, cancellation_details.requested_by when recorded, payment_failed for other
         * canceled subscriptions without a requester, and other for a scheduled cancellation
         * without a requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
         * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[2] (Value): null. checkout_session_id (Optional): string or
         * null. ID of the checkout session that created this subscription. Null when the
         * subscription was created directly or before Flint recorded this link.
         * checkout_session_id.anyOf[1] (Value): string. ID of the checkout session that created
         * this subscription. Null when the subscription was created directly or before Flint
         * recorded this link. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
         * checkout_session_id.anyOf[2] (Value): null. client_reference (Optional): string or null.
         * The signup order's client_reference, copied when Flint creates the subscription. Your
         * server sets this reference when it creates the checkout session or order. For checkout
         * started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. client_reference.anyOf[1] (Value):
         * string. The signup order's client_reference, copied when Flint creates the subscription.
         * Your server sets this reference when it creates the checkout session or order. For
         * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
         * client_reference.anyOf[2] (Value): null. completed_cycles (Optional): integer or null.
         * Billing cycles charged so far, including cycles imported with
         * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is this
         * number plus one. completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
         * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
         * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
         * completed_cycles.anyOf[2] (Value): null. contract_end_at (Optional): string or null.
         * When the recorded contract term ends. Does not move when the subscription pauses or
         * changes plan. Flint does not stop the buyer from canceling earlier.
         * contract_end_at.anyOf[1] (Value): string. When the recorded contract term ends. Does not
         * move when the subscription pauses or changes plan. Flint does not stop the buyer from
         * canceling earlier. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * contract_end_at.anyOf[2] (Value): null. contract_start_at (Optional): string or null.
         * When the recorded contract term started. Does not move when the subscription pauses or
         * changes plan. contract_start_at.anyOf[1] (Value): string. When the recorded contract
         * term started. Does not move when the subscription pauses or changes plan. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". contract_start_at.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. current_period_end_at (Optional): string or null.
         * RFC3339 timestamp. current_period_end_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". current_period_end_at.anyOf[2]
         * (Value): null. current_period_start_at (Optional): string or null. RFC3339 timestamp.
         * current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". current_period_start_at.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The customer
         * this subscription bills. customer_id.anyOf[1] (Value): string. The customer this
         * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2]
         * (Value): null. deliveries_per_period (Optional): integer or null. Deliveries paid for by
         * one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices
         * of lines that ship are per delivery. deliveries_per_period.anyOf[1] (Value): integer.
         * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
         * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
         * maximum: 24. deliveries_per_period.anyOf[2] (Value): null. delivery (Optional): {@link
         * SubscriptionDeliveryPreviousAttributes} or null. Saved delivery preference with the
         * current delivery method display. Write responses use the same display as GET: fixed
         * shipping reflects the current method configuration, and quoted shipping shows the last
         * paid shipping amount when available. delivery.anyOf[1] (Value): {@link
         * SubscriptionDeliveryPreviousAttributes}. delivery.anyOf[2] (Value): null. delivery_hold
         * (Optional): {@link SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery
         * issue that blocks collection. Mutually exclusive with upcoming_delivery_hold.
         * delivery_hold.anyOf[1] (Value): {@link SubscriptionDeliveryHoldPreviousAttributes}.
         * delivery_hold.anyOf[2] (Value): null. delivery_interval (Optional): string or null.
         * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set;
         * one delivery is made per billing period. Value enum: "daily", "weekly", "monthly",
         * "yearly", null. delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
         * the plan. Null when no separate delivery cadence is set; one delivery is made per
         * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
         * delivery_interval.anyOf[2] (Value): null. delivery_interval_count (Optional): integer or
         * null. Number of delivery intervals between deliveries. Null when no separate delivery
         * cadence is set. delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
         * intervals between deliveries. Null when no separate delivery cadence is set. Format:
         * int32. minimum: 1. delivery_interval_count.anyOf[2] (Value): null.
         * early_termination_fee_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * The fee in the recorded contract terms. Present whenever those terms include a fee. It
         * applies only to a cancellation before contract_end_at. Flint never charges it. Later
         * plan changes do not change this fee. early_termination_fee_money.anyOf[1] (Value):
         * {@link MoneyValuePreviousAttributes}. early_termination_fee_money.anyOf[2] (Value):
         * null. end_after (Optional): ({@link SubscriptionEndAfterPreviousAttributes} or null) or
         * null. Recorded automatic end condition. Null when no automatic end is set. Cycles count
         * charged billing periods, including imported completed_cycles. Pauses and skips do not
         * use cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
         * the end date, and cancellation waits for the last remaining delivery. Skipping defers a
         * delivery without consuming its entitlement. Ending never refunds. end_after.anyOf[1]
         * (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic
         * end condition. Null when no automatic end is set. Cycles count charged billing periods,
         * including imported completed_cycles. Pauses and skips do not use cycles. Already-paid
         * prepaid deliveries continue on their shifted dates, even beyond the end date, and
         * cancellation waits for the last remaining delivery. Skipping defers a delivery without
         * consuming its entitlement. Ending never refunds. end_after.anyOf[1].anyOf[1] (Value):
         * {@link SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end
         * condition, measured by charged billing cycles or a saved local calendar date.
         * end_after.anyOf[1].anyOf[2] (Value): null. end_after.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Projected end under the current schedule and committed plan
         * changes, including an earlier scheduled cancellation. A date limit preserves
         * already-paid entitlement without requiring a future charge schedule. A reached cycle
         * limit uses the last paid period end, or current_period_end_at when no paid history
         * exists; that fallback includes any skip or pause extension. A cycle limit with cycles
         * left needs a future charge schedule unless a known scheduled cancellation determines the
         * end. Paid deliveries extend the end to the last paid delivery when it is later. An
         * indefinite pause with paid deliveries owed makes the end unknown. Null when the end
         * cannot be determined or the subscription is canceled. expires_at.anyOf[1] (Value):
         * string. Projected end under the current schedule and committed plan changes, including
         * an earlier scheduled cancellation. A date limit preserves already-paid entitlement
         * without requiring a future charge schedule. A reached cycle limit uses the last paid
         * period end, or current_period_end_at when no paid history exists; that fallback includes
         * any skip or pause extension. A cycle limit with cycles left needs a future charge
         * schedule unless a known scheduled cancellation determines the end. Paid deliveries
         * extend the end to the last paid delivery when it is later. An indefinite pause with paid
         * deliveries owed makes the end unknown. Null when the end cannot be determined or the
         * subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at.anyOf[2] (Value): null. external_reference_id (Optional): string or null.
         * Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. gift_recipient (Optional): {@link
         * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this
         * is a gift subscription. customer_id stays the purchaser. Flint clears it when the
         * subscription ends and when the purchaser's data is erased. Null when the subscription
         * isn't a gift. gift_recipient.anyOf[1] (Value): {@link
         * SubscriptionGiftRecipientPreviousAttributes}. gift_recipient.anyOf[2] (Value): null.
         * idempotency_key (Optional): string or null. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. Buyer sessions on routes shared with
         * merchants get `null`. `/v1/me` responses do not include this field.
         * idempotency_key.anyOf[2] (Value): null. inventory_wait (Optional): {@link
         * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery
         * waiting for stock. Buyers receive only started_at. inventory_wait.anyOf[1] (Value):
         * {@link SubscriptionInventoryWaitPreviousAttributes}. inventory_wait.anyOf[2] (Value):
         * null. is_awaiting_billing_schedule (Optional): boolean or null. True while an active or
         * trialing subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an active or trialing
         * subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[2] (Value): null. last_payment_error (Optional):
         * {@link PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure
         * while past_due. Omitted when the failed payment used a previous saved card. Buyer
         * responses omit merchant remediation and sensitive decline signals.
         * last_payment_error.anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
         * last_payment_error.anyOf[2] (Value): null. line_items (Optional): Array of {@link
         * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do
         * not change it. Adding, changing or swapping a line takes that variant's current catalog
         * price, which then stays until the line changes again. line_items.anyOf[1] (Value): Array
         * of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits
         * do not change it. Adding, changing or swapping a line takes that variant's current
         * catalog price, which then stays until the line changes again. line_items.anyOf[1][]
         * (Value): {@link SubscriptionLineItemPreviousAttributes}. line_items.anyOf[2] (Value):
         * null. merchant_id (Optional): string or null. ID of the merchant this resource belongs
         * to. merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. missed_billing_at (Optional): string or
         * null. The billing date whose payment failed, as an RFC3339 timestamp. Present only while
         * status is past_due. missed_billing_at.anyOf[1] (Value): string. The billing date whose
         * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". missed_billing_at.anyOf[2] (Value): null.
         * next_billing_at (Optional): string or null. When Flint next starts a scheduled renewal
         * charge, as an RFC3339 timestamp. Present only while a trialing or active subscription
         * has a billing date and isn't set to cancel at the end of its period. Absent when no
         * renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a
         * paused subscription resumes at scheduled_resume_at, a past_due one reports the failed
         * billing date in missed_billing_at and retries at next_retry_at, an incomplete one
         * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends
         * at scheduled_cancel_at, and an external schedule awaiting a date reports
         * is_awaiting_billing_schedule. next_billing_at.anyOf[1] (Value): string. When Flint next
         * starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
         * trialing or active subscription has a billing date and isn't set to cancel at the end of
         * its period. Absent when no renewal is scheduled: a subscription in its final billing
         * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
         * past_due one reports the failed billing date in missed_billing_at and retries at
         * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at
         * starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule
         * awaiting a date reports is_awaiting_billing_schedule. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_billing_at.anyOf[2] (Value): null. next_delivery_at
         * (Optional): string or null. When the next prepaid delivery order is due, shifted by a
         * timed pause. Null when the subscription has an indefinite pause, no delivery is
         * scheduled, or the subscription is canceled. next_delivery_at.anyOf[1] (Value): string.
         * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
         * subscription has an indefinite pause, no delivery is scheduled, or the subscription is
         * canceled. Format: date-time. Example: "2026-08-02T16:00:00Z". next_delivery_at.anyOf[2]
         * (Value): null. next_retry_at (Optional): string or null. When Flint next retries billing
         * automatically: a failed payment's retry, a first payment's retry, a short retry after a
         * temporary issue, or a retry after a Flint review or restriction (see billing_hold). Null
         * when no automatic retry is scheduled. next_retry_at.anyOf[1] (Value): string. When Flint
         * next retries billing automatically: a failed payment's retry, a first payment's retry, a
         * short retry after a temporary issue, or a retry after a Flint review or restriction (see
         * billing_hold). Null when no automatic retry is scheduled. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_retry_at.anyOf[2] (Value): null. open_renewal_order_id
         * (Optional): string or null. ID of the latest paid subscription order whose shipment has
         * not been dispatched, including a signup order created by subscription billing. The order
         * keeps its committed delivery destination after preference changes and cancellation.
         * Absent when no such order exists. open_renewal_order_id.anyOf[1] (Value): string. ID of
         * the latest paid subscription order whose shipment has not been dispatched, including a
         * signup order created by subscription billing. The order keeps its committed delivery
         * destination after preference changes and cancellation. Absent when no such order exists.
         * Example: "ord_01KEZF7C0054GQKJ142A8X367A". open_renewal_order_id.anyOf[2] (Value): null.
         * outstanding_money (Optional): {@link MoneyValuePreviousAttributes} or null. Unpaid
         * balance of the failed renewal order, including tax, shipping and discounts, after
         * payments and credits. Present only while status is past_due and a positive balance
         * remains. outstanding_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * outstanding_money.anyOf[2] (Value): null. pause_reason (Optional): string or null. Why
         * the subscription is paused: merchant for a pause made with your API key or dashboard,
         * buyer for the buyer's own pause, delivery_action_required for a pause during or after a
         * delivery hold, and payment_failed when renewal payment retries ran out and your dunning
         * settings pause the subscription. Omitted when the subscription is not paused. Value
         * enum: "buyer", "delivery_action_required", "merchant", "payment_failed".
         * pause_reason.anyOf[1] (Value): string. Why the subscription is paused: merchant for a
         * pause made with your API key or dashboard, buyer for the buyer's own pause,
         * delivery_action_required for a pause during or after a delivery hold, and payment_failed
         * when renewal payment retries ran out and your dunning settings pause the subscription.
         * Omitted when the subscription is not paused. Value enum: "buyer",
         * "delivery_action_required", "merchant", "payment_failed". pause_reason.anyOf[2] (Value):
         * null. paused_at (Optional): string or null. RFC3339 timestamp. paused_at.anyOf[1]
         * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * paused_at.anyOf[2] (Value): null. paused_delivery_hold (Optional): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that
         * expired and paused the subscription. Null when no stored expiry reason exists, including
         * a manual pause during an active hold, or the subscription is no longer paused for
         * delivery action. paused_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes}. paused_delivery_hold.anyOf[2]
         * (Value): null. payment_link_id (Optional): string or null. The payment link that started
         * this subscription, when there was one. payment_link_id.anyOf[1] (Value): string. The
         * payment link that started this subscription, when there was one. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_method
         * (Optional): {@link ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only
         * when `expand` includes `payment_method`; `null` when expanded and there is no related
         * payment method. payment_method.anyOf[1] (Value): {@link
         * ExpandedPaymentMethodSummaryPreviousAttributes}. payment_method.anyOf[2] (Value): null.
         * payment_method_due_at (Optional): string or null. First charge boundary while no card is
         * bound: the later of trial_end_at and next_billing_at during a trial, or the next billing
         * date for an imported period, even when that cycle's charge is zero. Recomputed when the
         * schedule changes. A trial still without a card at its boundary cancels without an order
         * or payment attempt. At that boundary, an imported subscription with a positive charge
         * that still has no card enters its normal dunning schedule without a payment attempt. For
         * an imported subscription, a zero charge completes the renewal without a card and the
         * deadline advances to the following boundary. Null when a card is bound, collection is
         * not scheduled (paused, canceled, or set to cancel at period end), an active or trialing
         * subscription is in its final end_after cycle, or an external schedule has no known
         * boundary. payment_method_due_at.anyOf[1] (Value): string. First charge boundary while no
         * card is bound: the later of trial_end_at and next_billing_at during a trial, or the next
         * billing date for an imported period, even when that cycle's charge is zero. Recomputed
         * when the schedule changes. A trial still without a card at its boundary cancels without
         * an order or payment attempt. At that boundary, an imported subscription with a positive
         * charge that still has no card enters its normal dunning schedule without a payment
         * attempt. For an imported subscription, a zero charge completes the renewal without a
         * card and the deadline advances to the following boundary. Null when a card is bound,
         * collection is not scheduled (paused, canceled, or set to cancel at period end), an
         * active or trialing subscription is in its final end_after cycle, or an external schedule
         * has no known boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * payment_method_due_at.anyOf[2] (Value): null. payment_method_id (Optional): string or
         * null. Saved payment method used for renewal charges. Null when no card is bound. Bind a
         * card to this subscription with PATCH; changing the customer's default alone does not
         * bind it. payment_method_id.anyOf[1] (Value): string. Saved payment method used for
         * renewal charges. Null when no card is bound. Bind a card to this subscription with
         * PATCH; changing the customer's default alone does not bind it. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". payment_method_id.anyOf[2] (Value): null.
         * platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes} or null. The
         * active platform fee rule for the subscription. platform_fee_rule.anyOf[1] (Value):
         * {@link PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null.
         * promotions (Optional): Array of {@link SubscriptionPromotionPreviousAttributes} or null.
         * Recurring promotions applying to the next charged cycle. Scheduled attachments are
         * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
         * promotions are excluded. promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
         * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
         * apply; signup-only and exhausted promotions are excluded. promotions.anyOf[1][] (Value):
         * {@link SubscriptionPromotionPreviousAttributes}. promotions.anyOf[2] (Value): null.
         * prorate_first_period (Optional): boolean or null. Whether this subscription was created
         * to prorate its first anchored paid period. Set at creation and never changes; starting
         * on the anchor day still bills a normal full period. prorate_first_period.anyOf[1]
         * (Value): boolean. Whether this subscription was created to prorate its first anchored
         * paid period. Set at creation and never changes; starting on the anchor day still bills a
         * normal full period. prorate_first_period.anyOf[2] (Value): null.
         * recurring_subtotal_money (Optional): {@link MoneyValuePreviousAttributes} or null. What
         * one billing period's items cost before discounts, shipping, and tax: each line's price
         * with modifiers, times quantity. It changes when items, quantity, or the plan change;
         * editing the plan doesn't change it. For the next charge, use a subscription preview in
         * next_renewal mode. `null` when a cancellation succeeds but Flint couldn't load the
         * billing snapshot afterward, so the cancel response returns it as null. Retrieve the
         * subscription again to get it. recurring_subtotal_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. recurring_subtotal_money.anyOf[2] (Value): null.
         * remaining_cycles (Optional): integer or null. Charges left for a cycle limit, bounded by
         * an earlier scheduled cancellation. Null when there is no cycle limit or the subscription
         * is canceled. remaining_cycles.anyOf[1] (Value): integer. Charges left for a cycle limit,
         * bounded by an earlier scheduled cancellation. Null when there is no cycle limit or the
         * subscription is canceled. Format: uint64. minimum: 0. remaining_cycles.anyOf[2] (Value):
         * null. remaining_prepaid_deliveries (Optional): integer or null. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. Format: int32. minimum: 0. maximum: 23. remaining_prepaid_deliveries.anyOf[2]
         * (Value): null. resume_requested_at (Optional): string or null. When Flint accepted a
         * pending resume request. Set only while paused with a resume Flint has not applied yet.
         * Clears when Flint resumes the subscription or refuses the request. `null` when the
         * subscription isn't paused or no resume request is pending. resume_requested_at.anyOf[1]
         * (Value): string. When Flint accepted a pending resume request. Set only while paused
         * with a resume Flint has not applied yet. Clears when Flint resumes the subscription or
         * refuses the request. `null` when the subscription isn't paused or no resume request is
         * pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * resume_requested_at.anyOf[2] (Value): null. scheduled_cancel_at (Optional): string or
         * null. When the scheduled cancellation takes effect. This is trial_end_at while trialing,
         * current_period_end_at while active, or the automatic retry date that the cancellation
         * replaced while past_due. Paid deliveries extend it to the last paid delivery when it is
         * later. Null when cancel_at_period_end is false or no cancellation time is available.
         * scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled cancellation takes
         * effect. This is trial_end_at while trialing, current_period_end_at while active, or the
         * automatic retry date that the cancellation replaced while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". scheduled_cancel_at.anyOf[2] (Value): null.
         * scheduled_plan_change (Optional): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the
         * next charged renewal. Null when no plan change is scheduled. Cancel with
         * scheduled_plan_change: null on PATCH; replace through change-plan.
         * scheduled_plan_change.anyOf[1] (Value): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes}. scheduled_plan_change.anyOf[2]
         * (Value): null. scheduled_promotions (Optional): Array of {@link
         * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle
         * is after the next charged cycle, completed_cycles + 1. Always present; empty when no
         * promotions are scheduled. scheduled_promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after
         * the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
         * are scheduled. scheduled_promotions.anyOf[1][] (Value): {@link
         * SubscriptionPromotionPreviousAttributes}. scheduled_promotions.anyOf[2] (Value): null.
         * scheduled_resume_at (Optional): string or null. When a pause with a length
         * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at
         * on a prepaid subscription, or billing intervals otherwise. Null when the subscription is
         * not paused or the pause has no length, such as a pause until you resume it or the pause
         * Flint starts when a delivery hold runs out. scheduled_resume_at.anyOf[1] (Value):
         * string. When a pause with a length (pause_duration_cycles) resumes on its own: that many
         * delivery intervals after paused_at on a prepaid subscription, or billing intervals
         * otherwise. Null when the subscription is not paused or the pause has no length, such as
         * a pause until you resume it or the pause Flint starts when a delivery hold runs out.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". scheduled_resume_at.anyOf[2]
         * (Value): null. service_location (Optional): {@link
         * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
         * credential that doesn't act for the customer the buyer verified.
         * service_location.anyOf[1] (Value): {@link
         * SubscriptionServiceLocationPreviousAttributes}. service_location.anyOf[2] (Value): null.
         * starts_at (Optional): string or null. When a scheduled start's first billing period
         * begins. Present only until that first payment succeeds. starts_at.anyOf[1] (Value):
         * string. When a scheduled start's first billing period begins. Present only until that
         * first payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * starts_at.anyOf[2] (Value): null. status (Optional): string or null. Where the
         * subscription is in its lifecycle. Each value says what it means. Value enum: "trialing",
         * "active", "paused", "past_due", "canceled", "incomplete", "scheduled". status.anyOf[1]
         * (Value): string. Where the subscription is in its lifecycle. Each value says what it
         * means. Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
         * "scheduled". status.anyOf[2] (Value): null. subscription_id (Optional): string or null.
         * Stable identifier of the subscription. subscription_id.anyOf[1] (Value): string. Stable
         * identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
         * subscription_id.anyOf[2] (Value): null. subscription_plan (Optional): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. Subscription plan ID. Omitted
         * when terms_type is subscription_offer. subscription_plan_id.anyOf[1] (Value): string.
         * Subscription plan ID. Omitted when terms_type is subscription_offer. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Merchant actions allowed by the
         * subscription's state. A route can still refuse a listed action for a transient reason,
         * such as a renewal already in progress, with its own error. Always present with merchant
         * credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[1] (Value): Array of string. Merchant actions
         * allowed by the subscription's state. A route can still refuse a listed action for a
         * transient reason, such as a renewal already in progress, with its own error. Always
         * present with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle",
         * "renew", "change_plan", "change_quantity". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * SubscriptionTaxPreviousAttributes} or null. The tax the subscription's renewal, setup
         * fee and plan change orders use. `null` when they follow `tax.default_enabled` and
         * `tax.default_calculation` from your settings. Returned only to merchant credentials;
         * omitted for buyer credentials. Always present with merchant credentials. tax.anyOf[1]
         * (Value): {@link SubscriptionTaxPreviousAttributes}. tax.anyOf[2] (Value): null.
         * terms_type (Optional): string or null. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[1] (Value): string. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[2] (Value): null. test_clock_id (Optional): string or null. ID of the
         * test clock the subscription's customer was created on. The subscription bills at the
         * clock's time. Present only when the customer is on a test clock. Included only in
         * merchant responses and omitted from buyer responses. test_clock_id.anyOf[1] (Value):
         * string. ID of the test clock the subscription's customer was created on. The
         * subscription bills at the clock's time. Present only when the customer is on a test
         * clock. Included only in merchant responses and omitted from buyer responses. Example:
         * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". test_clock_id.anyOf[2] (Value): null. trial_end_at
         * (Optional): string or null. RFC3339 timestamp. trial_end_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * trial_end_at.anyOf[2] (Value): null. upcoming_delivery_hold (Optional): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for
         * the next renewal at renewal_at. Mutually exclusive with delivery_hold.
         * upcoming_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. upcoming_delivery_hold.anyOf[2]
         * (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional): integer
         * or null. Goes up with every change to the subscription, including renewals and other
         * changes Flint makes. Send it as `expected_version` to apply an update only if nothing
         * changed. version.anyOf[1] (Value): integer. Goes up with every change to the
         * subscription, including renewals and other changes Flint makes. Send it as
         * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum:
         * 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * UTC day of the month used for monthly and yearly billing. Applies only to
             * Flint-owned schedules. anyOf[1] (Value): integer. UTC day of the month used for
             * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
             * minimum: 1. maximum: 31. anyOf[2] (Value): null.
             */
            "billing_anchor_day"?: ((number) | (null));
            /**
             * Why billing is delayed, and since when. Not a card decline: payment recovery hasn't
             * started. When Flint retries on its own, next_retry_at holds the time. A short
             * automatic retry after a temporary issue is not a billing hold: the subscription
             * keeps its status, with next_retry_at set. Cleared when billing succeeds, the
             * schedule is replaced, the subscription is paused or canceled, or a card decline
             * starts payment recovery. Customer-session responses use a separate billing_hold
             * shape with a buyer-safe reason. anyOf[1] (Value): {@link
             * SubscriptionBillingHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            /**
             * How often the subscription bills now. Read with billing_interval_count: monthly with
             * a count of 3 bills quarterly. A change applies from the next renewal that has not
             * been paid; next_billing_at does not move. Value enum: "daily", "weekly", "monthly",
             * "yearly". anyOf[1] (Value): string. How often the subscription bills now. Read with
             * billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
             * from the next renewal that has not been paid; next_billing_at does not move. Value
             * enum: "daily", "weekly", "monthly", "yearly". anyOf[2] (Value): null.
             */
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            /**
             * Number of billing_interval units between charges. Changes with billing_interval.
             * anyOf[1] (Value): integer. Number of billing_interval units between charges. Changes
             * with billing_interval. Format: int32. anyOf[2] (Value): null.
             */
            "billing_interval_count"?: ((number) | (null));
            /**
             * Billing interval and count pairs the subscription can switch to. For a subscription
             * on a plan, they follow the plan's current billing_interval_options. A subscription
             * that came from an offer keeps the pairs the offer had at signup. Prices of lines
             * that ship are per delivery. Each option charges for all deliveries in its period.
             * Changing the interval does not change the per-delivery price. anyOf[1] (Value):
             * Array of {@link SubscriptionIntervalOptionPreviousAttributes}. Billing interval and
             * count pairs the subscription can switch to. For a subscription on a plan, they
             * follow the plan's current billing_interval_options. A subscription that came from an
             * offer keeps the pairs the offer had at signup. Prices of lines that ship are per
             * delivery. Each option charges for all deliveries in its period. Changing the
             * interval does not change the per-delivery price. maxItems: 12. uniqueItems: true.
             * anyOf[1][] (Value): {@link SubscriptionIntervalOptionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            /**
             * Who supplies billing dates: flint advances the schedule after each paid renewal;
             * external uses dates you supply. Change it with billing_schedule on PATCH
             * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[1]
             * (Value): string. Who supplies billing dates: flint advances the schedule after each
             * paid renewal; external uses dates you supply. Change it with billing_schedule on
             * PATCH /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[2]
             * (Value): null.
             */
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            /**
             * True when the subscription is scheduled to cancel at scheduled_cancel_at. Schedule
             * with POST /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and
             * cancel_at_period_end false. anyOf[1] (Value): boolean. True when the subscription is
             * scheduled to cancel at scheduled_cancel_at. Schedule with POST
             * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
             * false. anyOf[2] (Value): null.
             */
            "cancel_at_period_end"?: ((boolean) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "canceled_at"?: ((string) | (null));
            /**
             * Who asked to cancel, when, and why. Present once a cancellation is requested,
             * whether it takes effect at the end of the billing period or right away. Omitted when
             * no one asked, and removed when a scheduled cancellation is undone. See
             * cancellation_reason for voluntary and payment-related cancellations. anyOf[1]
             * (Value): {@link SubscriptionCancellationDetailsPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            /**
             * Why the subscription is canceled or scheduled to cancel. Uses signup_order_refunded
             * when an automatic inventory refund fully refunds the signup order, end_after_reached
             * when the automatic ending agreement is reached, cancellation_details.requested_by
             * when recorded, payment_failed for other canceled subscriptions without a requester,
             * and other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[1] (Value): string. Why the
             * subscription is canceled or scheduled to cancel. Uses signup_order_refunded when an
             * automatic inventory refund fully refunds the signup order, end_after_reached when
             * the automatic ending agreement is reached, cancellation_details.requested_by when
             * recorded, payment_failed for other canceled subscriptions without a requester, and
             * other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[2] (Value): null.
             */
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            /**
             * ID of the checkout session that created this subscription. Null when the
             * subscription was created directly or before Flint recorded this link. anyOf[1]
             * (Value): string. ID of the checkout session that created this subscription. Null
             * when the subscription was created directly or before Flint recorded this link.
             * Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_id"?: ((string) | (null));
            /**
             * The signup order's client_reference, copied when Flint creates the subscription.
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. anyOf[1] (Value): string. The
             * signup order's client_reference, copied when Flint creates the subscription. Your
             * server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * Billing cycles charged so far, including cycles imported with
             * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is
             * this number plus one. anyOf[1] (Value): integer. Billing cycles charged so far,
             * including cycles imported with `billing_start.completed_cycles`. The next renewal
             * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "completed_cycles"?: ((number) | (null));
            /**
             * When the recorded contract term ends. Does not move when the subscription pauses or
             * changes plan. Flint does not stop the buyer from canceling earlier. anyOf[1]
             * (Value): string. When the recorded contract term ends. Does not move when the
             * subscription pauses or changes plan. Flint does not stop the buyer from canceling
             * earlier. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_end_at"?: ((string) | (null));
            /**
             * When the recorded contract term started. Does not move when the subscription pauses
             * or changes plan. anyOf[1] (Value): string. When the recorded contract term started.
             * Does not move when the subscription pauses or changes plan. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_start_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_end_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_start_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The customer this subscription bills. anyOf[1] (Value): string. The customer this
             * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value):
             * null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Deliveries paid for by one billing period, from 1 to 24. One when no separate
             * delivery cadence is set. Prices of lines that ship are per delivery. anyOf[1]
             * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when
             * no separate delivery cadence is set. Prices of lines that ship are per delivery.
             * Format: int32. minimum: 1. maximum: 24. anyOf[2] (Value): null.
             */
            "deliveries_per_period"?: ((number) | (null));
            /**
             * Saved delivery preference with the current delivery method display. Write responses
             * use the same display as GET: fixed shipping reflects the current method
             * configuration, and quoted shipping shows the last paid shipping amount when
             * available. anyOf[1] (Value): {@link SubscriptionDeliveryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            /**
             * Current delivery issue that blocks collection. Mutually exclusive with
             * upcoming_delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            /**
             * Delivery cadence frozen from the plan. Null when no separate delivery cadence is
             * set; one delivery is made per billing period. Value enum: "daily", "weekly",
             * "monthly", "yearly", null. anyOf[1] (Value): string. Delivery cadence frozen from
             * the plan. Null when no separate delivery cadence is set; one delivery is made per
             * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null. anyOf[2]
             * (Value): null.
             */
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            /**
             * Number of delivery intervals between deliveries. Null when no separate delivery
             * cadence is set. anyOf[1] (Value): integer. Number of delivery intervals between
             * deliveries. Null when no separate delivery cadence is set. Format: int32. minimum:
             * 1. anyOf[2] (Value): null.
             */
            "delivery_interval_count"?: ((number) | (null));
            /**
             * The fee in the recorded contract terms. Present whenever those terms include a fee.
             * It applies only to a cancellation before contract_end_at. Flint never charges it.
             * Later plan changes do not change this fee. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Recorded automatic end condition. Null when no automatic end is set. Cycles count
             * charged billing periods, including imported completed_cycles. Pauses and skips do
             * not use cycles. Already-paid prepaid deliveries continue on their shifted dates,
             * even beyond the end date, and cancellation waits for the last remaining delivery.
             * Skipping defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1] (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded
             * automatic end condition. Null when no automatic end is set. Cycles count charged
             * billing periods, including imported completed_cycles. Pauses and skips do not use
             * cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
             * the end date, and cancellation waits for the last remaining delivery. Skipping
             * defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1].anyOf[1] (Value): {@link SubscriptionEndAfterPreviousAttributes}. The
             * subscription's automatic end condition, measured by charged billing cycles or a
             * saved local calendar date. anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            /**
             * Projected end under the current schedule and committed plan changes, including an
             * earlier scheduled cancellation. A date limit preserves already-paid entitlement
             * without requiring a future charge schedule. A reached cycle limit uses the last paid
             * period end, or current_period_end_at when no paid history exists; that fallback
             * includes any skip or pause extension. A cycle limit with cycles left needs a future
             * charge schedule unless a known scheduled cancellation determines the end. Paid
             * deliveries extend the end to the last paid delivery when it is later. An indefinite
             * pause with paid deliveries owed makes the end unknown. Null when the end cannot be
             * determined or the subscription is canceled. anyOf[1] (Value): string. Projected end
             * under the current schedule and committed plan changes, including an earlier
             * scheduled cancellation. A date limit preserves already-paid entitlement without
             * requiring a future charge schedule. A reached cycle limit uses the last paid period
             * end, or current_period_end_at when no paid history exists; that fallback includes
             * any skip or pause extension. A cycle limit with cycles left needs a future charge
             * schedule unless a known scheduled cancellation determines the end. Paid deliveries
             * extend the end to the last paid delivery when it is later. An indefinite pause with
             * paid deliveries owed makes the end unknown. Null when the end cannot be determined
             * or the subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Who receives the gift, when this is a gift subscription. customer_id stays the
             * purchaser. Flint clears it when the subscription ends and when the purchaser's data
             * is erased. Null when the subscription isn't a gift. anyOf[1] (Value): {@link
             * SubscriptionGiftRecipientPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Renewal or prepaid delivery waiting for stock. Buyers receive only started_at.
             * anyOf[1] (Value): {@link SubscriptionInventoryWaitPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            /**
             * True while an active or trialing subscription on an external billing schedule has no
             * next billing date. anyOf[1] (Value): boolean. True while an active or trialing
             * subscription on an external billing schedule has no next billing date. anyOf[2]
             * (Value): null.
             */
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            /**
             * Latest renewal payment failure while past_due. Omitted when the failed payment used
             * a previous saved card. Buyer responses omit merchant remediation and sensitive
             * decline signals. anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * What each renewal bills. Plan edits do not change it. Adding, changing or swapping a
             * line takes that variant's current catalog price, which then stays until the line
             * changes again. anyOf[1] (Value): Array of {@link
             * SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits do not
             * change it. Adding, changing or swapping a line takes that variant's current catalog
             * price, which then stays until the line changes again. anyOf[1][] (Value): {@link
             * SubscriptionLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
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
             * The billing date whose payment failed, as an RFC3339 timestamp. Present only while
             * status is past_due. anyOf[1] (Value): string. The billing date whose payment failed,
             * as an RFC3339 timestamp. Present only while status is past_due. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "missed_billing_at"?: ((string) | (null));
            /**
             * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present
             * only while a trialing or active subscription has a billing date and isn't set to
             * cancel at the end of its period. Absent when no renewal is scheduled: a subscription
             * in its final billing cycle ends at expires_at, a paused subscription resumes at
             * scheduled_resume_at, a past_due one reports the failed billing date in
             * missed_billing_at and retries at next_retry_at, an incomplete one retries at
             * next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
             * scheduled_cancel_at, and an external schedule awaiting a date reports
             * is_awaiting_billing_schedule. anyOf[1] (Value): string. When Flint next starts a
             * scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or
             * active subscription has a billing date and isn't set to cancel at the end of its
             * period. Absent when no renewal is scheduled: a subscription in its final billing
             * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
             * past_due one reports the failed billing date in missed_billing_at and retries at
             * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins
             * at starts_at, one set to cancel ends at scheduled_cancel_at, and an external
             * schedule awaiting a date reports is_awaiting_billing_schedule. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_billing_at"?: ((string) | (null));
            /**
             * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
             * subscription has an indefinite pause, no delivery is scheduled, or the subscription
             * is canceled. anyOf[1] (Value): string. When the next prepaid delivery order is due,
             * shifted by a timed pause. Null when the subscription has an indefinite pause, no
             * delivery is scheduled, or the subscription is canceled. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_delivery_at"?: ((string) | (null));
            /**
             * When Flint next retries billing automatically: a failed payment's retry, a first
             * payment's retry, a short retry after a temporary issue, or a retry after a Flint
             * review or restriction (see billing_hold). Null when no automatic retry is scheduled.
             * anyOf[1] (Value): string. When Flint next retries billing automatically: a failed
             * payment's retry, a first payment's retry, a short retry after a temporary issue, or
             * a retry after a Flint review or restriction (see billing_hold). Null when no
             * automatic retry is scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "next_retry_at"?: ((string) | (null));
            /**
             * ID of the latest paid subscription order whose shipment has not been dispatched,
             * including a signup order created by subscription billing. The order keeps its
             * committed delivery destination after preference changes and cancellation. Absent
             * when no such order exists. anyOf[1] (Value): string. ID of the latest paid
             * subscription order whose shipment has not been dispatched, including a signup order
             * created by subscription billing. The order keeps its committed delivery destination
             * after preference changes and cancellation. Absent when no such order exists.
             * Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "open_renewal_order_id"?: ((string) | (null));
            /**
             * Unpaid balance of the failed renewal order, including tax, shipping and discounts,
             * after payments and credits. Present only while status is past_due and a positive
             * balance remains. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the subscription is paused: merchant for a pause made with your API key or
             * dashboard, buyer for the buyer's own pause, delivery_action_required for a pause
             * during or after a delivery hold, and payment_failed when renewal payment retries ran
             * out and your dunning settings pause the subscription. Omitted when the subscription
             * is not paused. Value enum: "buyer", "delivery_action_required", "merchant",
             * "payment_failed". anyOf[1] (Value): string. Why the subscription is paused: merchant
             * for a pause made with your API key or dashboard, buyer for the buyer's own pause,
             * delivery_action_required for a pause during or after a delivery hold, and
             * payment_failed when renewal payment retries ran out and your dunning settings pause
             * the subscription. Omitted when the subscription is not paused. Value enum: "buyer",
             * "delivery_action_required", "merchant", "payment_failed". anyOf[2] (Value): null.
             */
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paused_at"?: ((string) | (null));
            /**
             * The delivery hold that expired and paused the subscription. Null when no stored
             * expiry reason exists, including a manual pause during an active hold, or the
             * subscription is no longer paused for delivery action. anyOf[1] (Value): {@link
             * SubscriptionPausedDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            /**
             * The payment link that started this subscription, when there was one. anyOf[1]
             * (Value): string. The payment link that started this subscription, when there was
             * one. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `payment_method`; `null` when expanded and there
             * is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            /**
             * First charge boundary while no card is bound: the later of trial_end_at and
             * next_billing_at during a trial, or the next billing date for an imported period,
             * even when that cycle's charge is zero. Recomputed when the schedule changes. A trial
             * still without a card at its boundary cancels without an order or payment attempt. At
             * that boundary, an imported subscription with a positive charge that still has no
             * card enters its normal dunning schedule without a payment attempt. For an imported
             * subscription, a zero charge completes the renewal without a card and the deadline
             * advances to the following boundary. Null when a card is bound, collection is not
             * scheduled (paused, canceled, or set to cancel at period end), an active or trialing
             * subscription is in its final end_after cycle, or an external schedule has no known
             * boundary. anyOf[1] (Value): string. First charge boundary while no card is bound:
             * the later of trial_end_at and next_billing_at during a trial, or the next billing
             * date for an imported period, even when that cycle's charge is zero. Recomputed when
             * the schedule changes. A trial still without a card at its boundary cancels without
             * an order or payment attempt. At that boundary, an imported subscription with a
             * positive charge that still has no card enters its normal dunning schedule without a
             * payment attempt. For an imported subscription, a zero charge completes the renewal
             * without a card and the deadline advances to the following boundary. Null when a card
             * is bound, collection is not scheduled (paused, canceled, or set to cancel at period
             * end), an active or trialing subscription is in its final end_after cycle, or an
             * external schedule has no known boundary. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "payment_method_due_at"?: ((string) | (null));
            /**
             * Saved payment method used for renewal charges. Null when no card is bound. Bind a
             * card to this subscription with PATCH; changing the customer's default alone does not
             * bind it. anyOf[1] (Value): string. Saved payment method used for renewal charges.
             * Null when no card is bound. Bind a card to this subscription with PATCH; changing
             * the customer's default alone does not bind it. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * The active platform fee rule for the subscription. anyOf[1] (Value): {@link
             * PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Recurring promotions applying to the next charged cycle. Scheduled attachments are
             * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
             * promotions are excluded. anyOf[1] (Value): Array of {@link
             * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
             * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when
             * none apply; signup-only and exhausted promotions are excluded. anyOf[1][] (Value):
             * {@link SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * Whether this subscription was created to prorate its first anchored paid period. Set
             * at creation and never changes; starting on the anchor day still bills a normal full
             * period. anyOf[1] (Value): boolean. Whether this subscription was created to prorate
             * its first anchored paid period. Set at creation and never changes; starting on the
             * anchor day still bills a normal full period. anyOf[2] (Value): null.
             */
            "prorate_first_period"?: ((boolean) | (null));
            /**
             * What one billing period's items cost before discounts, shipping, and tax: each
             * line's price with modifiers, times quantity. It changes when items, quantity, or the
             * plan change; editing the plan doesn't change it. For the next charge, use a
             * subscription preview in next_renewal mode. `null` when a cancellation succeeds but
             * Flint couldn't load the billing snapshot afterward, so the cancel response returns
             * it as null. Retrieve the subscription again to get it. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Charges left for a cycle limit, bounded by an earlier scheduled cancellation. Null
             * when there is no cycle limit or the subscription is canceled. anyOf[1] (Value):
             * integer. Charges left for a cycle limit, bounded by an earlier scheduled
             * cancellation. Null when there is no cycle limit or the subscription is canceled.
             * Format: uint64. minimum: 0. anyOf[2] (Value): null.
             */
            "remaining_cycles"?: ((number) | (null));
            /**
             * Paid deliveries whose delivery order Flint hasn't created yet. A paid period starts
             * with deliveries_per_period minus one. When delivery_hold is present and this count
             * is positive, fixing delivery releases an already-paid delivery with shipping waived
             * and no new charge. A next_renewal preview still estimates the next paid billing
             * cycle. Skips, holds, and pauses consume none. Frozen on cancellation. An automatic
             * refund after customer deletion can cover prepaid deliveries from a charge Flint was
             * still recording when the subscription was canceled. anyOf[1] (Value): integer. Paid
             * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
             * deliveries_per_period minus one. When delivery_hold is present and this count is
             * positive, fixing delivery releases an already-paid delivery with shipping waived and
             * no new charge. A next_renewal preview still estimates the next paid billing cycle.
             * Skips, holds, and pauses consume none. Frozen on cancellation. An automatic refund
             * after customer deletion can cover prepaid deliveries from a charge Flint was still
             * recording when the subscription was canceled. Format: int32. minimum: 0. maximum:
             * 23. anyOf[2] (Value): null.
             */
            "remaining_prepaid_deliveries"?: ((number) | (null));
            /**
             * When Flint accepted a pending resume request. Set only while paused with a resume
             * Flint has not applied yet. Clears when Flint resumes the subscription or refuses the
             * request. `null` when the subscription isn't paused or no resume request is pending.
             * anyOf[1] (Value): string. When Flint accepted a pending resume request. Set only
             * while paused with a resume Flint has not applied yet. Clears when Flint resumes the
             * subscription or refuses the request. `null` when the subscription isn't paused or no
             * resume request is pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "resume_requested_at"?: ((string) | (null));
            /**
             * When the scheduled cancellation takes effect. This is trial_end_at while trialing,
             * current_period_end_at while active, or the automatic retry date that the
             * cancellation replaced while past_due. Paid deliveries extend it to the last paid
             * delivery when it is later. Null when cancel_at_period_end is false or no
             * cancellation time is available. anyOf[1] (Value): string. When the scheduled
             * cancellation takes effect. This is trial_end_at while trialing,
             * current_period_end_at while active, or the automatic retry date that the
             * cancellation replaced while past_due. Paid deliveries extend it to the last paid
             * delivery when it is later. Null when cancel_at_period_end is false or no
             * cancellation time is available. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "scheduled_cancel_at"?: ((string) | (null));
            /**
             * Frozen target terms for the next charged renewal. Null when no plan change is
             * scheduled. Cancel with scheduled_plan_change: null on PATCH; replace through
             * change-plan. anyOf[1] (Value): {@link
             * SubscriptionScheduledPlanChangePreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            /**
             * Attached promotions whose first_cycle is after the next charged cycle,
             * completed_cycles + 1. Always present; empty when no promotions are scheduled.
             * anyOf[1] (Value): Array of {@link SubscriptionPromotionPreviousAttributes}. Attached
             * promotions whose first_cycle is after the next charged cycle, completed_cycles + 1.
             * Always present; empty when no promotions are scheduled. anyOf[1][] (Value): {@link
             * SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * When a pause with a length (pause_duration_cycles) resumes on its own: that many
             * delivery intervals after paused_at on a prepaid subscription, or billing intervals
             * otherwise. Null when the subscription is not paused or the pause has no length, such
             * as a pause until you resume it or the pause Flint starts when a delivery hold runs
             * out. anyOf[1] (Value): string. When a pause with a length (pause_duration_cycles)
             * resumes on its own: that many delivery intervals after paused_at on a prepaid
             * subscription, or billing intervals otherwise. Null when the subscription is not
             * paused or the pause has no length, such as a pause until you resume it or the pause
             * Flint starts when a delivery hold runs out. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_resume_at"?: ((string) | (null));
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified. anyOf[1] (Value): {@link
             * SubscriptionServiceLocationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            /**
             * When a scheduled start's first billing period begins. Present only until that first
             * payment succeeds. anyOf[1] (Value): string. When a scheduled start's first billing
             * period begins. Present only until that first payment succeeds. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "starts_at"?: ((string) | (null));
            /**
             * Where the subscription is in its lifecycle. Each value says what it means. Value
             * enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
             * "scheduled". anyOf[1] (Value): string. Where the subscription is in its lifecycle.
             * Each value says what it means. Value enum: "trialing", "active", "paused",
             * "past_due", "canceled", "incomplete", "scheduled". anyOf[2] (Value): null.
             */
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            /**
             * Stable identifier of the subscription. anyOf[1] (Value): string. Stable identifier
             * of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value):
             * null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * Subscription plan ID. Omitted when terms_type is subscription_offer. anyOf[1]
             * (Value): string. Subscription plan ID. Omitted when terms_type is
             * subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value):
             * null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Merchant actions allowed by the subscription's state. A route can still refuse a
             * listed action for a transient reason, such as a renewal already in progress, with
             * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[1] (Value):
             * Array of string. Merchant actions allowed by the subscription's state. A route can
             * still refuse a listed action for a transient reason, such as a renewal already in
             * progress, with its own error. Always present with merchant credentials. [] enum:
             * "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
             * "change_quantity". anyOf[1][] (Value): string. Value enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            /**
             * The tax the subscription's renewal, setup fee and plan change orders use. `null`
             * when they follow `tax.default_enabled` and `tax.default_calculation` from your
             * settings. Returned only to merchant credentials; omitted for buyer credentials.
             * Always present with merchant credentials. anyOf[1] (Value): {@link
             * SubscriptionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            /**
             * Terms come from the subscription plan in subscription_plan_id, or from subscription
             * offers identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[1] (Value): string. Terms come from
             * the subscription plan in subscription_plan_id, or from subscription offers
             * identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[2] (Value): null.
             */
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            /**
             * ID of the test clock the subscription's customer was created on. The subscription
             * bills at the clock's time. Present only when the customer is on a test clock.
             * Included only in merchant responses and omitted from buyer responses. anyOf[1]
             * (Value): string. ID of the test clock the subscription's customer was created on.
             * The subscription bills at the clock's time. Present only when the customer is on a
             * test clock. Included only in merchant responses and omitted from buyer responses.
             * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". anyOf[2] (Value): null.
             */
            "test_clock_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "trial_end_at"?: ((string) | (null));
            /**
             * Delivery issue forecast for the next renewal at renewal_at. Mutually exclusive with
             * delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Goes up with every change to the subscription, including renewals and other changes
             * Flint makes. Send it as `expected_version` to apply an update only if nothing
             * changed. anyOf[1] (Value): integer. Goes up with every change to the subscription,
             * including renewals and other changes Flint makes. Send it as `expected_version` to
             * apply an update only if nothing changed. Format: uint64. minimum: 0. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "subscription.updated". */
    "event_type"?: "subscription.updated";
});
/**
 * The half-open period [period_start_at, period_end_at) includes its start and excludes its end.
 * Amounts and payments_count use currency; customer and subscription counts span currencies.
 */
export type SubscriptionWindowMetrics = {
    /**
     * Subscriptions selected by canceled_at in the period, across currencies. The half-open period
     * [period_start_at, period_end_at) includes its start and excludes its end. Amounts and
     * payments_count use currency; customer and subscription counts span currencies. Format:
     * int64.
     */
    "canceled_subscriptions_count": number;
    /**
     * Captured amounts for succeeded subscription payments in the period, including the initial
     * checkout payment, recurring charges, and setup fees, restricted to currency. Each payment is
     * counted once by capture time. The half-open period [period_start_at, period_end_at) includes
     * its start and excludes its end. Amounts and payments_count use currency; customer and
     * subscription counts span currencies. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "collected_money": MoneyValue;
    /**
     * Subscriptions selected by subscription created_at in the period whose current status is
     * trialing, active, paused, or past_due. Excludes incomplete and canceled subscriptions; past
     * counts can change with current status. Spans currencies. The half-open period
     * [period_start_at, period_end_at) includes its start and excludes its end. Amounts and
     * payments_count use currency; customer and subscription counts span currencies. Format:
     * int64.
     */
    "new_subscriptions_count": number;
};
export type SubscriptionsApplyPromotionParams = (InputValue<ApplySubscriptionPromotionRequestInput>)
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
export type SubscriptionsCancelParams = (InputValue<CancelSubscriptionRequestInput>
    | {
    "cancel_immediately"?: never;
    "cancellation_comment"?: never;
    "cancellation_reason_code"?: never;
    "expected_version"?: never;
    "initiated_by"?: never;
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
export type SubscriptionsChangePlanParams = (InputValue<ChangeSubscriptionPlanRequestInput>)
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
export type SubscriptionsChangeQuantityParams = (InputValue<ChangeSubscriptionQuantityRequestInput>)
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
export type SubscriptionsCreateAccessLinkParams = (InputValue<CreateSubscriptionAccessLinkRequestInput>
    | {
    "purpose"?: never;
    "return_url"?: never;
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
export type SubscriptionsCreateLineItemParams = (CreateSubscriptionLineItemRequestInput)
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
export type SubscriptionsCreateParams = (InputValue<CreateSubscriptionRequestInput>)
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
export type SubscriptionsCreatePaymentRetryParams = ImportsCancelParams;
export type SubscriptionsDeleteLineItemParams = {
    /**
     * Reject the deletion if the subscription version has changed. Format: uint64. minimum: 1.
     * maximum: 9007199254740991.
     */
    "expected_version"?: InputValue<number>;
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
export type SubscriptionsGetParams = {
    /**
     * Include related objects in the response. Supported expansions: customer, payment_method,
     * subscription_plan. Expansion requires commerce.subscriptions.read plus the read scope for
     * each expanded resource. Limits: at most 10 unique expand paths per request. Checkout session
     * credentials cannot use expand on this route. [] enum: "customer", "payment_method",
     * "subscription_plan". Value enum: "customer", "payment_method", "subscription_plan". anyOf[1]
     * (Value): Array of string. [] enum: "customer", "payment_method", "subscription_plan".
     * anyOf[1][] (Value): string. Value enum: "customer", "payment_method", "subscription_plan".
     * anyOf[2] (Value): string. Value enum: "customer", "payment_method", "subscription_plan".
     */
    "expand"?: InputValue<("customer" | "payment_method" | "subscription_plan")
        | readonly ("customer" | "payment_method" | "subscription_plan")[]>;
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
export type SubscriptionsGetPaymentRetryParams = DisputesAcceptParams;
export type SubscriptionsListLineItemsParams = CustomersListAddressesParams;
export type SubscriptionsListParams = {
    /**
     * Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is
     * exact and case-sensitive. Returns only resources created in your caller namespace, plus
     * resources created before caller scoping under the original key. Returns current authorized
     * resources, not the recorded response. A pending resource does not prove that the operation
     * succeeded, and an empty list does not prove that it had no effect. A match can show
     * `idempotency_key: null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * minLength: 1. maxLength: 255. pattern: ^[^\x00\r\n]*[^\x00\t\n\v\f\r ][^\x00\r\n]*$.
     */
    "idempotency_key"?: InputValue<string>;
    /**
     * Filter by where the subscription terms come from: a subscription plan or subscription
     * offers. Values are trimmed and deduplicated in first-seen order; empty or unknown entries
     * are rejected. Values within this filter are ORed; separate filters are ANDed. [] enum:
     * "subscription_plan", "subscription_offer". Value enum: "subscription_plan",
     * "subscription_offer". anyOf[1] (Value): Array of string. minItems: 1. [] enum:
     * "subscription_plan", "subscription_offer". anyOf[1][] (Value): string. Value enum:
     * "subscription_plan", "subscription_offer". anyOf[2] (Value): string. Value enum:
     * "subscription_plan", "subscription_offer".
     */
    "terms_type"?: InputValue<("subscription_plan" | "subscription_offer")
        | readonly ("subscription_plan" | "subscription_offer")[]>;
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
     * Filter by subscription status. Values are trimmed and deduplicated in first-seen order;
     * empty or unknown entries are rejected. Values within this filter are ORed; separate filters
     * are ANDed. [] enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
     * "scheduled". Value enum: "trialing", "active", "paused", "past_due", "canceled",
     * "incomplete", "scheduled". anyOf[1] (Value): Array of string. minItems: 1. [] enum:
     * "trialing", "active", "paused", "past_due", "canceled", "incomplete", "scheduled".
     * anyOf[1][] (Value): string. Value enum: "trialing", "active", "paused", "past_due",
     * "canceled", "incomplete", "scheduled". anyOf[2] (Value): string. Value enum: "trialing",
     * "active", "paused", "past_due", "canceled", "incomplete", "scheduled".
     */
    "status"?: InputValue<("trialing" | "active" | "paused" | "past_due" | "canceled" | "incomplete" | "scheduled")
        | readonly ("trialing" | "active" | "paused" | "past_due" | "canceled" | "incomplete" | "scheduled")[]>;
    /**
     * Filter by the system that supplies billing dates. Values are trimmed and deduplicated in
     * first-seen order; empty or unknown entries are rejected. Values within this filter are ORed;
     * separate filters are ANDed. [] enum: "flint", "external". Value enum: "flint", "external".
     * anyOf[1] (Value): Array of string. minItems: 1. [] enum: "flint", "external". anyOf[1][]
     * (Value): string. Value enum: "flint", "external". anyOf[2] (Value): string. Value enum:
     * "flint", "external".
     */
    "billing_schedule_owner"?: InputValue<("flint" | "external") | readonly ("flint" | "external")[]>;
    /** Filter external schedules by whether they need another billing date. */
    "is_awaiting_billing_schedule"?: InputValue<boolean>;
    /**
     * When true, returns subscriptions scheduled to cancel at the end of the current period that
     * are not yet canceled. When false, returns every other subscription.
     */
    "cancel_at_period_end"?: InputValue<boolean>;
    /**
     * Filter by Flint customer ID. pattern: ^cus_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: InputValue<string>;
    /**
     * Filter by the subscription's selected delivery method. pattern:
     * ^dmet_[0-9A-HJKMNP-TV-Z]{26}$. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
     */
    "delivery_method_id"?: InputValue<string>;
    /**
     * Filter by the reason of the current delivery_hold. Does not match upcoming delivery issues.
     * Values are trimmed and deduplicated in first-seen order; empty or unknown entries are
     * rejected. Values within this filter are ORed; separate filters are ANDed. [] enum:
     * "method_unavailable", "destination_not_served", "rate_unavailable". Value enum:
     * "method_unavailable", "destination_not_served", "rate_unavailable". anyOf[1] (Value): Array
     * of string. minItems: 1. [] enum: "method_unavailable", "destination_not_served",
     * "rate_unavailable". anyOf[1][] (Value): string. Value enum: "method_unavailable",
     * "destination_not_served", "rate_unavailable". anyOf[2] (Value): string. Value enum:
     * "method_unavailable", "destination_not_served", "rate_unavailable".
     */
    "hold_reason"?: InputValue<("method_unavailable" | "destination_not_served" | "rate_unavailable")
        | readonly ("method_unavailable" | "destination_not_served" | "rate_unavailable")[]>;
    /**
     * Filter by Flint subscription offer ID. pattern: ^soffer_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "soffer_01KEZF7C00KAA9Y1X1KM70YFAA".
     */
    "subscription_offer_id"?: InputValue<string>;
    /**
     * Filter by Flint subscription plan ID. pattern: ^plan_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id"?: InputValue<string>;
    /**
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /**
     * Sandbox only. Exact-match filter on `test_clock_id`. A live credential gets `403 FORBIDDEN`
     * with reason `test_mode_required`. minLength: 1. pattern: ^tclk_[0-9A-HJKMNP-TV-Z]{26}$.
     * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     */
    "test_clock_id"?: InputValue<string>;
    /**
     * Search across subscription ID, external reference ID, customer, and plan. Text fields match
     * any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from
     * the start and need the type prefix, such as sub_01.
     */
    "query"?: InputValue<string>;
    /**
     * Field to sort by. Defaults to created_at; ties are broken by subscription_id. Default:
     * "created_at". Value enum: "created_at", "updated_at", "next_billing_at".
     */
    "sort_by"?: InputValue<"created_at" | "updated_at" | "next_billing_at">;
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
     * Inclusive lower bound on next_billing_at. Format: date-time. Example:
     * "2026-03-17T14:30:00Z".
     */
    "next_billing_after"?: InputValue<string | globalThis.Date>;
    /**
     * Exclusive upper bound on next_billing_at. Format: date-time. Example:
     * "2026-03-17T14:30:00Z".
     */
    "next_billing_before"?: InputValue<string | globalThis.Date>;
    /**
     * True matches subscriptions with a delivery hold, an upcoming delivery hold, an inventory
     * wait, a billing hold, or a delivery-action-required pause, plus past_due subscriptions and
     * active or incomplete subscriptions whose billing date passed more than 24 hours ago without
     * payment. False is the exact complement. Other filters still apply.
     */
    "needs_attention"?: InputValue<boolean>;
    /**
     * Include related objects in the response. Supported expansions: customer, payment_method,
     * subscription_plan. Include the requested related resources using scoped batch reads for this
     * page. Each relationship requires its existing target read scopes. Expansion changes the
     * representation without changing pagination tokens. Limits: at most 10 unique expand paths
     * per request. [] enum: "customer", "payment_method", "subscription_plan". Value enum:
     * "customer", "payment_method", "subscription_plan". anyOf[1] (Value): Array of string. []
     * enum: "customer", "payment_method", "subscription_plan". anyOf[1][] (Value): string. Value
     * enum: "customer", "payment_method", "subscription_plan". anyOf[2] (Value): string. Value
     * enum: "customer", "payment_method", "subscription_plan".
     */
    "expand"?: InputValue<("customer" | "payment_method" | "subscription_plan")
        | readonly ("customer" | "payment_method" | "subscription_plan")[]>;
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
export type SubscriptionsListPaymentRetriesParams = CreditNotesListAllocationsParams;
export type SubscriptionsPauseParams = (InputValue<PauseSubscriptionRequestInput>
    | {
    "expected_version"?: never;
    "pause_duration_cycles"?: never;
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
export type SubscriptionsRemovePromotionsParams = (InputValue<RemoveSubscriptionPromotionsRequestInput>)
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
export type SubscriptionsRenewParams = (InputValue<RenewSubscriptionRequestInput> | {
    "expected_version"?: never;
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
export type SubscriptionsResumeParams = InvoicesMarkUncollectibleParams;
export type SubscriptionsSkipCycleParams = (InputValue<SkipSubscriptionCycleRequestInput>
    | {
    "expected_version"?: never;
    "initiated_by"?: never;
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
export type SubscriptionsUpdateLineItemParams = (InputValue<UpdateSubscriptionLineItemRequestInput>)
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
export type SubscriptionsUpdateParams = (InputValue<UpdateSubscriptionRequestInput>)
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
 * The tax calculated for one jurisdiction on an order, line item, or charge, with the taxable
 * amount, rate or flat amount, and tax.
 */
export type TaxBreakdown = ({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Value enum:
     * "percentage", "flat_amount".
     */
    "calculation_type": "percentage" | "flat_amount" | (string & {});
    /**
     * The fixed tax amount. Present on `flat_amount` rows. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "flat_money"?: MoneyValue;
    /**
     * ID of the delivery choice group whose delivery this row's tax covers. On a line item row,
     * the row taxes the share of the line item that group delivers. On a charge row, it taxes that
     * group's delivery charge. Set only on automatic tax rows outside the US, and only when
     * delivery was chosen from a delivery quote. A delivery charge's row gets it only when the
     * `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by
     * payment or by issuing an invoice keeps the value it had. A delivery charge priced with
     * `taxable_items_share` after its delivery choice is no longer available can carry the ID of
     * the fulfillment that holds the charge instead. Omitted on external tax rows and on every
     * other row. Example: "dcgrp_01KEZF7C00KYKJQ897HWM86AT8".
     */
    "fulfillment_choice_group_id"?: string;
    /**
     * The taxing authority this row's tax is owed to. A taxing jurisdiction with its level, such
     * as state or city, name, state, and country.
     */
    "jurisdiction": TaxJurisdiction;
    /**
     * ID of the location whose address was the seller origin for this row's tax: the location the
     * goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for
     * goods and charges that a fulfillment sends from one location. Separate shares of a line item
     * can have different origin locations. Omitted when the tax was sourced from the merchant's
     * legal origin, which covers services, goods with no fulfilling location yet, goods whose
     * fulfillments can't be split by location, a charge whose fulfillments leave from more than
     * one location, and every external tax row. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id"?: string;
    /**
     * ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax.
     * Example: "och_01KEZF7C00XX8AKACP0GHKFWWT".
     */
    "order_charge_id"?: string;
    /**
     * ID of the order this tax row belongs to, including the parent of any order_line_item_id or
     * order_charge_id reference. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax.
     * Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id"?: string;
    /**
     * Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%.
     * Present on `percentage` rows. minimum: 0. maximum: 100. multipleOf: 0.0001.
     */
    "percent"?: number;
    /**
     * Whether the price this row taxes already includes the tax. Value enum: "additive",
     * "inclusive".
     */
    "price_mode": "additive" | "inclusive" | (string & {});
    /**
     * ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax.
     * Example: "txb_01KEZF7C00SHMN8QWCA8PT1HSB".
     */
    "tax_breakdown_id": string;
    /**
     * The tax this row adds up to. Zero when the amount isn't taxable or the customer is
     * tax-exempt. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "tax_money": MoneyValue;
    /**
     * The kind of tax this row collects. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none".
     */
    "tax_type": "sales_tax"
        | "use_tax"
        | "retail_delivery_fee"
        | "vat"
        | "gst"
        | "hst"
        | "pst"
        | "qst"
        | "none"
        | (string & {});
    /**
     * Why the row's tax is what it is. Value enum: "standard_rated", "not_taxable",
     * "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete",
     * "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax".
     */
    "taxability_reason": "standard_rated"
        | "not_taxable"
        | "customer_exempt"
        | "tax_disabled"
        | "location_required"
        | "calculation_incomplete"
        | "reverse_charge"
        | "not_collecting"
        | "not_supported"
        | "not_subject_to_tax"
        | (string & {});
    /**
     * The amount this row's tax is based on. On an additive percentage row it is the price, on an
     * inclusive row it is the price minus the tax in it, and on a flat row it is the order's
     * taxable amount. Zero when the amount isn't taxable. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "taxable_money": MoneyValue;
})
    & ((Exclude<TaxBreakdownPercentage & object, readonly unknown[]>)
    | (Exclude<TaxBreakdownFlatAmount & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** The `flat_amount` variant of `TaxBreakdown`. */
export type TaxBreakdownFlatAmount = ({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Value enum:
     * "flat_amount".
     */
    "calculation_type": "flat_amount" | (string & {});
    /**
     * The fixed tax amount. Present on `flat_amount` rows. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "flat_money": MoneyValue;
    /**
     * ID of the delivery choice group whose delivery this row's tax covers. On a line item row,
     * the row taxes the share of the line item that group delivers. On a charge row, it taxes that
     * group's delivery charge. Set only on automatic tax rows outside the US, and only when
     * delivery was chosen from a delivery quote. A delivery charge's row gets it only when the
     * `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by
     * payment or by issuing an invoice keeps the value it had. A delivery charge priced with
     * `taxable_items_share` after its delivery choice is no longer available can carry the ID of
     * the fulfillment that holds the charge instead. Omitted on external tax rows and on every
     * other row. Example: "dcgrp_01KEZF7C00KYKJQ897HWM86AT8".
     */
    "fulfillment_choice_group_id"?: string;
    /**
     * The taxing authority this row's tax is owed to. A taxing jurisdiction with its level, such
     * as state or city, name, state, and country.
     */
    "jurisdiction": TaxJurisdiction;
    /**
     * ID of the location whose address was the seller origin for this row's tax: the location the
     * goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for
     * goods and charges that a fulfillment sends from one location. Separate shares of a line item
     * can have different origin locations. Omitted when the tax was sourced from the merchant's
     * legal origin, which covers services, goods with no fulfilling location yet, goods whose
     * fulfillments can't be split by location, a charge whose fulfillments leave from more than
     * one location, and every external tax row. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id"?: string;
    /**
     * ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax.
     * Example: "och_01KEZF7C00XX8AKACP0GHKFWWT".
     */
    "order_charge_id"?: string;
    /**
     * ID of the order this tax row belongs to, including the parent of any order_line_item_id or
     * order_charge_id reference. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax.
     * Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id"?: string;
    /**
     * Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%.
     * Present on `percentage` rows. minimum: 0. maximum: 100. multipleOf: 0.0001.
     */
    "percent"?: number;
    /**
     * Whether the price this row taxes already includes the tax. Value enum: "additive",
     * "inclusive".
     */
    "price_mode": "additive" | "inclusive" | (string & {});
    /**
     * ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax.
     * Example: "txb_01KEZF7C00SHMN8QWCA8PT1HSB".
     */
    "tax_breakdown_id": string;
    /**
     * The tax this row adds up to. Zero when the amount isn't taxable or the customer is
     * tax-exempt. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "tax_money": MoneyValue;
    /**
     * The kind of tax this row collects. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none".
     */
    "tax_type": "sales_tax"
        | "use_tax"
        | "retail_delivery_fee"
        | "vat"
        | "gst"
        | "hst"
        | "pst"
        | "qst"
        | "none"
        | (string & {});
    /**
     * Why the row's tax is what it is. Value enum: "standard_rated", "not_taxable",
     * "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete",
     * "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax".
     */
    "taxability_reason": "standard_rated"
        | "not_taxable"
        | "customer_exempt"
        | "tax_disabled"
        | "location_required"
        | "calculation_incomplete"
        | "reverse_charge"
        | "not_collecting"
        | "not_supported"
        | "not_subject_to_tax"
        | (string & {});
    /**
     * The amount this row's tax is based on. On an additive percentage row it is the price, on an
     * inclusive row it is the price minus the tax in it, and on a flat row it is the order's
     * taxable amount. Zero when the amount isn't taxable. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "taxable_money": MoneyValue;
})
    & (({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Value enum:
     * "flat_amount".
     */
    "calculation_type"?: "flat_amount" | (string & {});
    /**
     * The fixed tax amount. Present on `flat_amount` rows. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "flat_money": MoneyValue;
}));
export type TaxBreakdownFlatAmountPreviousAttributes = ({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Value enum:
     * "flat_amount". anyOf[1] (Value): string. How the tax is figured: a percentage of the taxable
     * amount, or a fixed amount. Value enum: "flat_amount". anyOf[2] (Value): null.
     */
    "calculation_type"?: (("flat_amount" | (string & {})) | (null));
    /**
     * The fixed tax amount. Present on `flat_amount` rows. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "flat_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * ID of the delivery choice group whose delivery this row's tax covers. On a line item row,
     * the row taxes the share of the line item that group delivers. On a charge row, it taxes that
     * group's delivery charge. Set only on automatic tax rows outside the US, and only when
     * delivery was chosen from a delivery quote. A delivery charge's row gets it only when the
     * `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by
     * payment or by issuing an invoice keeps the value it had. A delivery charge priced with
     * `taxable_items_share` after its delivery choice is no longer available can carry the ID of
     * the fulfillment that holds the charge instead. Omitted on external tax rows and on every
     * other row. anyOf[1] (Value): string. ID of the delivery choice group whose delivery this
     * row's tax covers. On a line item row, the row taxes the share of the line item that group
     * delivers. On a charge row, it taxes that group's delivery charge. Set only on automatic tax
     * rows outside the US, and only when delivery was chosen from a delivery quote. A delivery
     * charge's row gets it only when the `delivery_charge_tax_basis` setting applied as the row
     * was calculated, and a row frozen by payment or by issuing an invoice keeps the value it had.
     * A delivery charge priced with `taxable_items_share` after its delivery choice is no longer
     * available can carry the ID of the fulfillment that holds the charge instead. Omitted on
     * external tax rows and on every other row. Example: "dcgrp_01KEZF7C00KYKJQ897HWM86AT8".
     * anyOf[2] (Value): null.
     */
    "fulfillment_choice_group_id"?: ((string) | (null));
    /**
     * The taxing authority this row's tax is owed to. anyOf[1] (Value): {@link
     * TaxJurisdictionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "jurisdiction"?: ((TaxJurisdictionPreviousAttributes) | (null));
    /**
     * ID of the location whose address was the seller origin for this row's tax: the location the
     * goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for
     * goods and charges that a fulfillment sends from one location. Separate shares of a line item
     * can have different origin locations. Omitted when the tax was sourced from the merchant's
     * legal origin, which covers services, goods with no fulfilling location yet, goods whose
     * fulfillments can't be split by location, a charge whose fulfillments leave from more than
     * one location, and every external tax row. anyOf[1] (Value): string. ID of the location whose
     * address was the seller origin for this row's tax: the location the goods leave from, or the
     * pickup location. Set only on automatic tax rows outside the US, for goods and charges that a
     * fulfillment sends from one location. Separate shares of a line item can have different
     * origin locations. Omitted when the tax was sourced from the merchant's legal origin, which
     * covers services, goods with no fulfilling location yet, goods whose fulfillments can't be
     * split by location, a charge whose fulfillments leave from more than one location, and every
     * external tax row. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2] (Value): null.
     */
    "location_id"?: ((string) | (null));
    /**
     * ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax.
     * anyOf[1] (Value): string. ID of the order charge this row taxes. Absent on rows for a line
     * item or a flat order tax. Example: "och_01KEZF7C00XX8AKACP0GHKFWWT". anyOf[2] (Value): null.
     */
    "order_charge_id"?: ((string) | (null));
    /**
     * ID of the order this tax row belongs to, including the parent of any order_line_item_id or
     * order_charge_id reference. anyOf[1] (Value): string. ID of the order this tax row belongs
     * to, including the parent of any order_line_item_id or order_charge_id reference. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax.
     * anyOf[1] (Value): string. ID of the order line item this row taxes. Absent on rows for a
     * charge or a flat order tax. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value):
     * null.
     */
    "order_line_item_id"?: ((string) | (null));
    /**
     * Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%.
     * Present on `percentage` rows. anyOf[1] (Value): number. Tax rate in percentage points, from
     * 0 to 100 with up to four decimal places: `6.5` is 6.5%. Present on `percentage` rows.
     * minimum: 0. maximum: 100. multipleOf: 0.0001. anyOf[2] (Value): null.
     */
    "percent"?: ((number) | (null));
    /**
     * Whether the price this row taxes already includes the tax. Value enum: "additive",
     * "inclusive". anyOf[1] (Value): string. Whether the price this row taxes already includes the
     * tax. Value enum: "additive", "inclusive". anyOf[2] (Value): null.
     */
    "price_mode"?: (("additive" | "inclusive" | (string & {})) | (null));
    /**
     * ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax.
     * anyOf[1] (Value): string. ID of this tax row. A refund names it in `tax_breakdown_refunds`
     * to reverse this row's tax. Example: "txb_01KEZF7C00SHMN8QWCA8PT1HSB". anyOf[2] (Value):
     * null.
     */
    "tax_breakdown_id"?: ((string) | (null));
    /**
     * The tax this row adds up to. Zero when the amount isn't taxable or the customer is
     * tax-exempt. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "tax_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The kind of tax this row collects. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none". anyOf[1] (Value): string.
     * The kind of tax this row collects. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none". anyOf[2] (Value): null.
     */
    "tax_type"?: (("sales_tax"
        | "use_tax"
        | "retail_delivery_fee"
        | "vat"
        | "gst"
        | "hst"
        | "pst"
        | "qst"
        | "none"
        | (string & {}))
        | (null));
    /**
     * Why the row's tax is what it is. Value enum: "standard_rated", "not_taxable",
     * "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete",
     * "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax". anyOf[1] (Value):
     * string. Why the row's tax is what it is. Value enum: "standard_rated", "not_taxable",
     * "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete",
     * "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax". anyOf[2] (Value):
     * null.
     */
    "taxability_reason"?: (("standard_rated"
        | "not_taxable"
        | "customer_exempt"
        | "tax_disabled"
        | "location_required"
        | "calculation_incomplete"
        | "reverse_charge"
        | "not_collecting"
        | "not_supported"
        | "not_subject_to_tax"
        | (string & {}))
        | (null));
    /**
     * The amount this row's tax is based on. On an additive percentage row it is the price, on an
     * inclusive row it is the price minus the tax in it, and on a flat row it is the order's
     * taxable amount. Zero when the amount isn't taxable. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "taxable_money"?: ((MoneyValuePreviousAttributes) | (null));
})
    & ({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Value enum:
     * "flat_amount". anyOf[1] (Value): string. How the tax is figured: a percentage of the taxable
     * amount, or a fixed amount. Value enum: "flat_amount". anyOf[2] (Value): null.
     */
    "calculation_type"?: (("flat_amount" | (string & {})) | (null));
});
/** The `percentage` variant of `TaxBreakdown`. */
export type TaxBreakdownPercentage = ({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Value enum:
     * "percentage".
     */
    "calculation_type": "percentage" | (string & {});
    /**
     * The fixed tax amount. Present on `flat_amount` rows. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "flat_money"?: MoneyValue;
    /**
     * ID of the delivery choice group whose delivery this row's tax covers. On a line item row,
     * the row taxes the share of the line item that group delivers. On a charge row, it taxes that
     * group's delivery charge. Set only on automatic tax rows outside the US, and only when
     * delivery was chosen from a delivery quote. A delivery charge's row gets it only when the
     * `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by
     * payment or by issuing an invoice keeps the value it had. A delivery charge priced with
     * `taxable_items_share` after its delivery choice is no longer available can carry the ID of
     * the fulfillment that holds the charge instead. Omitted on external tax rows and on every
     * other row. Example: "dcgrp_01KEZF7C00KYKJQ897HWM86AT8".
     */
    "fulfillment_choice_group_id"?: string;
    /**
     * The taxing authority this row's tax is owed to. A taxing jurisdiction with its level, such
     * as state or city, name, state, and country.
     */
    "jurisdiction": TaxJurisdiction;
    /**
     * ID of the location whose address was the seller origin for this row's tax: the location the
     * goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for
     * goods and charges that a fulfillment sends from one location. Separate shares of a line item
     * can have different origin locations. Omitted when the tax was sourced from the merchant's
     * legal origin, which covers services, goods with no fulfilling location yet, goods whose
     * fulfillments can't be split by location, a charge whose fulfillments leave from more than
     * one location, and every external tax row. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id"?: string;
    /**
     * ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax.
     * Example: "och_01KEZF7C00XX8AKACP0GHKFWWT".
     */
    "order_charge_id"?: string;
    /**
     * ID of the order this tax row belongs to, including the parent of any order_line_item_id or
     * order_charge_id reference. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id": string;
    /**
     * ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax.
     * Example: "li_01KEZF7C008YPRCK7VDKTGWR31".
     */
    "order_line_item_id"?: string;
    /**
     * Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%.
     * Present on `percentage` rows. minimum: 0. maximum: 100. multipleOf: 0.0001.
     */
    "percent": number;
    /**
     * Whether the price this row taxes already includes the tax. Value enum: "additive",
     * "inclusive".
     */
    "price_mode": "additive" | "inclusive" | (string & {});
    /**
     * ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax.
     * Example: "txb_01KEZF7C00SHMN8QWCA8PT1HSB".
     */
    "tax_breakdown_id": string;
    /**
     * The tax this row adds up to. Zero when the amount isn't taxable or the customer is
     * tax-exempt. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "tax_money": MoneyValue;
    /**
     * The kind of tax this row collects. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none".
     */
    "tax_type": "sales_tax"
        | "use_tax"
        | "retail_delivery_fee"
        | "vat"
        | "gst"
        | "hst"
        | "pst"
        | "qst"
        | "none"
        | (string & {});
    /**
     * Why the row's tax is what it is. Value enum: "standard_rated", "not_taxable",
     * "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete",
     * "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax".
     */
    "taxability_reason": "standard_rated"
        | "not_taxable"
        | "customer_exempt"
        | "tax_disabled"
        | "location_required"
        | "calculation_incomplete"
        | "reverse_charge"
        | "not_collecting"
        | "not_supported"
        | "not_subject_to_tax"
        | (string & {});
    /**
     * The amount this row's tax is based on. On an additive percentage row it is the price, on an
     * inclusive row it is the price minus the tax in it, and on a flat row it is the order's
     * taxable amount. Zero when the amount isn't taxable. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "taxable_money": MoneyValue;
})
    & (({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Value enum:
     * "percentage".
     */
    "calculation_type"?: "percentage" | (string & {});
    /**
     * Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%.
     * Present on `percentage` rows. minimum: 0. maximum: 100. multipleOf: 0.0001.
     */
    "percent": number;
}));
export type TaxBreakdownPercentagePreviousAttributes = ({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Value enum:
     * "percentage". anyOf[1] (Value): string. How the tax is figured: a percentage of the taxable
     * amount, or a fixed amount. Value enum: "percentage". anyOf[2] (Value): null.
     */
    "calculation_type"?: (("percentage" | (string & {})) | (null));
    /**
     * The fixed tax amount. Present on `flat_amount` rows. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "flat_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * ID of the delivery choice group whose delivery this row's tax covers. On a line item row,
     * the row taxes the share of the line item that group delivers. On a charge row, it taxes that
     * group's delivery charge. Set only on automatic tax rows outside the US, and only when
     * delivery was chosen from a delivery quote. A delivery charge's row gets it only when the
     * `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by
     * payment or by issuing an invoice keeps the value it had. A delivery charge priced with
     * `taxable_items_share` after its delivery choice is no longer available can carry the ID of
     * the fulfillment that holds the charge instead. Omitted on external tax rows and on every
     * other row. anyOf[1] (Value): string. ID of the delivery choice group whose delivery this
     * row's tax covers. On a line item row, the row taxes the share of the line item that group
     * delivers. On a charge row, it taxes that group's delivery charge. Set only on automatic tax
     * rows outside the US, and only when delivery was chosen from a delivery quote. A delivery
     * charge's row gets it only when the `delivery_charge_tax_basis` setting applied as the row
     * was calculated, and a row frozen by payment or by issuing an invoice keeps the value it had.
     * A delivery charge priced with `taxable_items_share` after its delivery choice is no longer
     * available can carry the ID of the fulfillment that holds the charge instead. Omitted on
     * external tax rows and on every other row. Example: "dcgrp_01KEZF7C00KYKJQ897HWM86AT8".
     * anyOf[2] (Value): null.
     */
    "fulfillment_choice_group_id"?: ((string) | (null));
    /**
     * The taxing authority this row's tax is owed to. anyOf[1] (Value): {@link
     * TaxJurisdictionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "jurisdiction"?: ((TaxJurisdictionPreviousAttributes) | (null));
    /**
     * ID of the location whose address was the seller origin for this row's tax: the location the
     * goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for
     * goods and charges that a fulfillment sends from one location. Separate shares of a line item
     * can have different origin locations. Omitted when the tax was sourced from the merchant's
     * legal origin, which covers services, goods with no fulfilling location yet, goods whose
     * fulfillments can't be split by location, a charge whose fulfillments leave from more than
     * one location, and every external tax row. anyOf[1] (Value): string. ID of the location whose
     * address was the seller origin for this row's tax: the location the goods leave from, or the
     * pickup location. Set only on automatic tax rows outside the US, for goods and charges that a
     * fulfillment sends from one location. Separate shares of a line item can have different
     * origin locations. Omitted when the tax was sourced from the merchant's legal origin, which
     * covers services, goods with no fulfilling location yet, goods whose fulfillments can't be
     * split by location, a charge whose fulfillments leave from more than one location, and every
     * external tax row. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2] (Value): null.
     */
    "location_id"?: ((string) | (null));
    /**
     * ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax.
     * anyOf[1] (Value): string. ID of the order charge this row taxes. Absent on rows for a line
     * item or a flat order tax. Example: "och_01KEZF7C00XX8AKACP0GHKFWWT". anyOf[2] (Value): null.
     */
    "order_charge_id"?: ((string) | (null));
    /**
     * ID of the order this tax row belongs to, including the parent of any order_line_item_id or
     * order_charge_id reference. anyOf[1] (Value): string. ID of the order this tax row belongs
     * to, including the parent of any order_line_item_id or order_charge_id reference. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax.
     * anyOf[1] (Value): string. ID of the order line item this row taxes. Absent on rows for a
     * charge or a flat order tax. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value):
     * null.
     */
    "order_line_item_id"?: ((string) | (null));
    /**
     * Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%.
     * Present on `percentage` rows. anyOf[1] (Value): number. Tax rate in percentage points, from
     * 0 to 100 with up to four decimal places: `6.5` is 6.5%. Present on `percentage` rows.
     * minimum: 0. maximum: 100. multipleOf: 0.0001. anyOf[2] (Value): null.
     */
    "percent"?: ((number) | (null));
    /**
     * Whether the price this row taxes already includes the tax. Value enum: "additive",
     * "inclusive". anyOf[1] (Value): string. Whether the price this row taxes already includes the
     * tax. Value enum: "additive", "inclusive". anyOf[2] (Value): null.
     */
    "price_mode"?: (("additive" | "inclusive" | (string & {})) | (null));
    /**
     * ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax.
     * anyOf[1] (Value): string. ID of this tax row. A refund names it in `tax_breakdown_refunds`
     * to reverse this row's tax. Example: "txb_01KEZF7C00SHMN8QWCA8PT1HSB". anyOf[2] (Value):
     * null.
     */
    "tax_breakdown_id"?: ((string) | (null));
    /**
     * The tax this row adds up to. Zero when the amount isn't taxable or the customer is
     * tax-exempt. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "tax_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The kind of tax this row collects. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none". anyOf[1] (Value): string.
     * The kind of tax this row collects. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none". anyOf[2] (Value): null.
     */
    "tax_type"?: (("sales_tax"
        | "use_tax"
        | "retail_delivery_fee"
        | "vat"
        | "gst"
        | "hst"
        | "pst"
        | "qst"
        | "none"
        | (string & {}))
        | (null));
    /**
     * Why the row's tax is what it is. Value enum: "standard_rated", "not_taxable",
     * "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete",
     * "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax". anyOf[1] (Value):
     * string. Why the row's tax is what it is. Value enum: "standard_rated", "not_taxable",
     * "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete",
     * "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax". anyOf[2] (Value):
     * null.
     */
    "taxability_reason"?: (("standard_rated"
        | "not_taxable"
        | "customer_exempt"
        | "tax_disabled"
        | "location_required"
        | "calculation_incomplete"
        | "reverse_charge"
        | "not_collecting"
        | "not_supported"
        | "not_subject_to_tax"
        | (string & {}))
        | (null));
    /**
     * The amount this row's tax is based on. On an additive percentage row it is the price, on an
     * inclusive row it is the price minus the tax in it, and on a flat row it is the order's
     * taxable amount. Zero when the amount isn't taxable. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "taxable_money"?: ((MoneyValuePreviousAttributes) | (null));
})
    & ({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Value enum:
     * "percentage". anyOf[1] (Value): string. How the tax is figured: a percentage of the taxable
     * amount, or a fixed amount. Value enum: "percentage". anyOf[2] (Value): null.
     */
    "calculation_type"?: (("percentage" | (string & {})) | (null));
});
export type TaxBreakdownPreviousAttributes = ({
    /**
     * How the tax is figured: a percentage of the taxable amount, or a fixed amount. Value enum:
     * "percentage", "flat_amount". anyOf[1] (Value): string. How the tax is figured: a percentage
     * of the taxable amount, or a fixed amount. Value enum: "percentage", "flat_amount". anyOf[2]
     * (Value): null.
     */
    "calculation_type"?: (("percentage" | "flat_amount" | (string & {})) | (null));
    /**
     * The fixed tax amount. Present on `flat_amount` rows. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "flat_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * ID of the delivery choice group whose delivery this row's tax covers. On a line item row,
     * the row taxes the share of the line item that group delivers. On a charge row, it taxes that
     * group's delivery charge. Set only on automatic tax rows outside the US, and only when
     * delivery was chosen from a delivery quote. A delivery charge's row gets it only when the
     * `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by
     * payment or by issuing an invoice keeps the value it had. A delivery charge priced with
     * `taxable_items_share` after its delivery choice is no longer available can carry the ID of
     * the fulfillment that holds the charge instead. Omitted on external tax rows and on every
     * other row. anyOf[1] (Value): string. ID of the delivery choice group whose delivery this
     * row's tax covers. On a line item row, the row taxes the share of the line item that group
     * delivers. On a charge row, it taxes that group's delivery charge. Set only on automatic tax
     * rows outside the US, and only when delivery was chosen from a delivery quote. A delivery
     * charge's row gets it only when the `delivery_charge_tax_basis` setting applied as the row
     * was calculated, and a row frozen by payment or by issuing an invoice keeps the value it had.
     * A delivery charge priced with `taxable_items_share` after its delivery choice is no longer
     * available can carry the ID of the fulfillment that holds the charge instead. Omitted on
     * external tax rows and on every other row. Example: "dcgrp_01KEZF7C00KYKJQ897HWM86AT8".
     * anyOf[2] (Value): null.
     */
    "fulfillment_choice_group_id"?: ((string) | (null));
    /**
     * The taxing authority this row's tax is owed to. anyOf[1] (Value): {@link
     * TaxJurisdictionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "jurisdiction"?: ((TaxJurisdictionPreviousAttributes) | (null));
    /**
     * ID of the location whose address was the seller origin for this row's tax: the location the
     * goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for
     * goods and charges that a fulfillment sends from one location. Separate shares of a line item
     * can have different origin locations. Omitted when the tax was sourced from the merchant's
     * legal origin, which covers services, goods with no fulfilling location yet, goods whose
     * fulfillments can't be split by location, a charge whose fulfillments leave from more than
     * one location, and every external tax row. anyOf[1] (Value): string. ID of the location whose
     * address was the seller origin for this row's tax: the location the goods leave from, or the
     * pickup location. Set only on automatic tax rows outside the US, for goods and charges that a
     * fulfillment sends from one location. Separate shares of a line item can have different
     * origin locations. Omitted when the tax was sourced from the merchant's legal origin, which
     * covers services, goods with no fulfilling location yet, goods whose fulfillments can't be
     * split by location, a charge whose fulfillments leave from more than one location, and every
     * external tax row. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". anyOf[2] (Value): null.
     */
    "location_id"?: ((string) | (null));
    /**
     * ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax.
     * anyOf[1] (Value): string. ID of the order charge this row taxes. Absent on rows for a line
     * item or a flat order tax. Example: "och_01KEZF7C00XX8AKACP0GHKFWWT". anyOf[2] (Value): null.
     */
    "order_charge_id"?: ((string) | (null));
    /**
     * ID of the order this tax row belongs to, including the parent of any order_line_item_id or
     * order_charge_id reference. anyOf[1] (Value): string. ID of the order this tax row belongs
     * to, including the parent of any order_line_item_id or order_charge_id reference. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "order_id"?: ((string) | (null));
    /**
     * ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax.
     * anyOf[1] (Value): string. ID of the order line item this row taxes. Absent on rows for a
     * charge or a flat order tax. Example: "li_01KEZF7C008YPRCK7VDKTGWR31". anyOf[2] (Value):
     * null.
     */
    "order_line_item_id"?: ((string) | (null));
    /**
     * Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%.
     * Present on `percentage` rows. anyOf[1] (Value): number. Tax rate in percentage points, from
     * 0 to 100 with up to four decimal places: `6.5` is 6.5%. Present on `percentage` rows.
     * minimum: 0. maximum: 100. multipleOf: 0.0001. anyOf[2] (Value): null.
     */
    "percent"?: ((number) | (null));
    /**
     * Whether the price this row taxes already includes the tax. Value enum: "additive",
     * "inclusive". anyOf[1] (Value): string. Whether the price this row taxes already includes the
     * tax. Value enum: "additive", "inclusive". anyOf[2] (Value): null.
     */
    "price_mode"?: (("additive" | "inclusive" | (string & {})) | (null));
    /**
     * ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax.
     * anyOf[1] (Value): string. ID of this tax row. A refund names it in `tax_breakdown_refunds`
     * to reverse this row's tax. Example: "txb_01KEZF7C00SHMN8QWCA8PT1HSB". anyOf[2] (Value):
     * null.
     */
    "tax_breakdown_id"?: ((string) | (null));
    /**
     * The tax this row adds up to. Zero when the amount isn't taxable or the customer is
     * tax-exempt. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "tax_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The kind of tax this row collects. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none". anyOf[1] (Value): string.
     * The kind of tax this row collects. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none". anyOf[2] (Value): null.
     */
    "tax_type"?: (("sales_tax"
        | "use_tax"
        | "retail_delivery_fee"
        | "vat"
        | "gst"
        | "hst"
        | "pst"
        | "qst"
        | "none"
        | (string & {}))
        | (null));
    /**
     * Why the row's tax is what it is. Value enum: "standard_rated", "not_taxable",
     * "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete",
     * "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax". anyOf[1] (Value):
     * string. Why the row's tax is what it is. Value enum: "standard_rated", "not_taxable",
     * "customer_exempt", "tax_disabled", "location_required", "calculation_incomplete",
     * "reverse_charge", "not_collecting", "not_supported", "not_subject_to_tax". anyOf[2] (Value):
     * null.
     */
    "taxability_reason"?: (("standard_rated"
        | "not_taxable"
        | "customer_exempt"
        | "tax_disabled"
        | "location_required"
        | "calculation_incomplete"
        | "reverse_charge"
        | "not_collecting"
        | "not_supported"
        | "not_subject_to_tax"
        | (string & {}))
        | (null));
    /**
     * The amount this row's tax is based on. On an additive percentage row it is the price, on an
     * inclusive row it is the price minus the tax in it, and on a flat row it is the order's
     * taxable amount. Zero when the amount isn't taxable. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "taxable_money"?: ((MoneyValuePreviousAttributes) | (null));
})
    & (((Exclude<TaxBreakdownPercentagePreviousAttributes & object, readonly unknown[]>)
    | (Exclude<TaxBreakdownFlatAmountPreviousAttributes & object, readonly unknown[]>)
    | (Record<string, unknown>)));
/** An endpoint that supplies tax calculations. */
export type TaxCalculationCallback = {
    /**
     * Consecutive failed requests to the endpoint for the current revision. A valid response
     * resets it. minimum: 0.
     */
    "circuit_failure_count": number;
    /**
     * Whether Flint is calling the endpoint, for the current revision. - `closed`: Flint calls the
     * endpoint. - `open`: Flint stopped calling the endpoint after 30 consecutive failed requests.
     * - `half_open`: 30 seconds after opening, the next request is a probe: a valid response
     * closes the circuit, and a failure opens it again. Value enum: "closed", "open", "half_open".
     */
    "circuit_state": "closed" | "open" | "half_open" | (string & {});
    /**
     * The endpoint URL and request limits. Settings for a tax calculation callback: the endpoint
     * `url` Flint calls, request timeout, request and response size limits, and redirect policy.
     */
    "configuration": TaxCalculationCallbackConfiguration;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * ID of the callback's current revision, beginning with `tcbr_`. It changes whenever
     * `configuration` or `signing_methods` changes, and each revision has its own circuit.
     * Example: "tcbr_01KEZF7C00V2GHWCXVV2NCWX29".
     */
    "current_tax_calculation_callback_revision_id": string;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * ID of the HMAC signing key that goes with `secret`. Returned only in the response that
     * returns `secret`, so it is omitted on reads, lists, and updates, and for a JWT-only
     * callback. Example: "cbkey_00112233445566778899aabb".
     */
    "key_id"?: string;
    /** Your label for the callback. */
    "name": string;
    /** Initial HMAC shared secret, returned once when hmac is included in signing_methods. */
    "secret"?: string;
    /**
     * How Flint signs requests to your endpoint: `jwt` for a bearer JWT you verify with Flint's
     * public keys, `hmac` for a shared secret, or both. minItems: 1. uniqueItems: true. [] enum:
     * "jwt", "hmac". [] (Value): string. How Flint signs requests to this endpoint. Value enum:
     * "jwt", "hmac".
     */
    "signing_methods": Array<"jwt" | "hmac" | (string & {})>;
    /**
     * Whether the callback can be selected in `tax.calculation_callback_id`. - `inactive`: Not
     * selectable in settings. New callbacks start here. Connection checks and test deliveries
     * still run. - `active`: Can be selected in `tax.calculation_callback_id`. - `archived`:
     * Retired with `DELETE`. Still readable by ID, but it can't be changed, activated, or tested
     * again. Value enum: "inactive", "active", "archived".
     */
    "status": "inactive" | "active" | "archived" | (string & {});
    /**
     * Unique identifier for this tax calculation callback, prefixed `tcb_`. Example:
     * "tcb_01KEZF7C00N7SER74Y2E6D1ZGT".
     */
    "tax_calculation_callback_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Advances on every write. Send it as `expected_version` when you update `configuration` or
     * `signing_methods`. Format: uint64. minimum: 0.
     */
    "version": number;
};
export type TaxCalculationCallbackActivatedEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "circuit_failure_count": number;
            "circuit_state": "closed" | "open" | "half_open" | (string & {});
            "configuration": TaxCalculationCallbackConfiguration;
            "created_at": string;
            "current_tax_calculation_callback_revision_id": string;
            "external_reference_id"?: string;
            "key_id"?: string;
            "name": string;
            "secret"?: string;
            "signing_methods": Array<"jwt" | "hmac" | (string & {})>;
            "status": "inactive" | "active" | "archived" | (string & {});
            "tax_calculation_callback_id": string;
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "circuit_failure_count"?: ((number) | (null));
            "circuit_state"?: (("closed" | "open" | "half_open" | (string & {})) | (null));
            "configuration"?: ((TaxCalculationCallbackConfigurationPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "current_tax_calculation_callback_revision_id"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "key_id"?: ((string) | (null));
            "name"?: ((string) | (null));
            "secret"?: ((string) | (null));
            "signing_methods"?: ((Array<"jwt" | "hmac" | (string & {})>) | (null));
            "status"?: (("inactive" | "active" | "archived" | (string & {})) | (null));
            "tax_calculation_callback_id"?: ((string) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "tax_calculation_callback.activated";
})
    & {
    "event_type": "tax_calculation_callback.activated";
});
