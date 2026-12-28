<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CheckoutBuyerFields|null $buyer_fields What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here.
 * @property-read int|null $checkout_session_expires_in_seconds Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that.
 * @property-read int $completed_count Number of paid checkout sessions started from this link.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read list<\Flint\Model\PaymentLinkCustomField>|null $custom_fields Questions buyers answer before paying. Answers are recorded on the order and checkout session in `custom_field_answers`.
 * @property-read \Flint\Model\CheckoutCustomTextConfig|null $custom_text Custom text for checkouts started from this link.
 * @property-read list<string> $delivery_method_ids Delivery methods the link offers. Empty when the link has none, and then its checkouts offer settings.checkout.default_delivery_methods when the order has items to deliver.
 * @property-read string|null $description Text about what the link sells, returned to buyers when they open it.
 * @property-read \Flint\Model\Money|null $donation_max_amount_money Largest amount a buyer can give on a donation link. Must be greater than zero and greater than or equal to donation_min_amount_money. Omit on create for no maximum.
 * @property-read \Flint\Model\Money|null $donation_min_amount_money Smallest amount a buyer can give on a donation link.
 * @property-read list<\Flint\Model\Money>|null $donation_suggested_amount_money_options Amounts a donation link offers as one-tap choices. Use the same currency for all suggested amounts and both bounds.
 * @property-read \Flint\Model\PaymentLinkEventConfig|null $event_config Event details for an `event` link: when and where it takes place and how many tickets it sells.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read \Flint\Model\ImageAttachment|null $image Image shown to buyers with the link.
 * @property-read string|null $inactive_message Message to show the buyer when the link is inactive.
 * @property-read \Flint\Model\InventoryRoutingSource|null $inventory_routing_source The inventory location or routing policy that supplies stock for the link's catalog lines. Absent when using the implicit single-Location fallback, which is evaluated again on use.
 * @property-read bool|null $is_sold_out True when event capacity is exhausted, every event tier is sold out, or a required catalog line cannot be bought at its minimum. A choice line is sold out when every offered variant is sold out. Evaluated independently of status and the sales window on reads and when Flint renders a webhook. Omitted when stock could not be read and on write responses.
 * @property-read \Flint\Model\CheckoutLegalConfig|null $legal The terms and policy links checkouts started from this link show the buyer.
 * @property-read list<\Flint\Model\PaymentLinkLineItemBundle|\Flint\Model\PaymentLinkLineItemCustomFixed|\Flint\Model\PaymentLinkLineItemCustomVariable|\Flint\Model\PaymentLinkLineItemVariant>|null $line_items What the link sells.
 * @property-read int|null $max_completions Most payments the link accepts, counted by `completed_count`. Absent means no limit. Once the limit is reached, resolving the link fails with a request error. It can't be set below `completed_count`.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $name Name of the payment link.
 * @property-read string $payment_link_id Unique identifier for this payment link, prefixed `pl_`.
 * @property-read 'standard'|'donation'|'event'|string|null $payment_link_type What kind of link this is.
 * @property-read \Flint\Model\CheckoutPaymentConfig|null $payments Payment options for checkouts started from this link.
 * @property-read \Flint\Model\PlatformFeeRule|null $platform_fee_rule The platform fee rule copied to checkouts started from this link.
 * @property-read \Flint\Model\CheckoutPromotionConfig|null $promotion_config Whether automatic promotions apply to checkouts started from this link and whether buyers can enter promotion codes.
 * @property-read \Flint\Model\CheckoutRedirects|null $redirects Where checkout sessions started from this payment link send the buyer after payment, cancellation, or expiration.
 * @property-read string|null $sales_end_at RFC3339 timestamp after which the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own, except that an event link without sales_end_at stops selling at event_config.event_at. A checkout opened before the end can still start payment for up to 15 minutes after it.
 * @property-read string|null $sales_start_at RFC3339 timestamp when buyers can first start a checkout from this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end, including the event start when no explicit end is set.
 * @property-read \Flint\Model\PaymentLinkSalesSummary|null $sales_summary Present only with expand=sales_summary on GET /v1/payment-links or GET /v1/payment-links/{payment_link_id}. Available to merchant callers, including dashboard sessions and API keys with checkouts.payment_links.read. Uses the same paid-order definition as the merchant sales summary.
 * @property-read 'active'|'inactive'|string $status Whether the link can start new checkouts.
 * @property-read \Flint\Model\ExpandedSubscriptionPlanSummary|null $subscription_plan Present only when `expand` includes `subscription_plan`; `null` when expanded and there is no related subscription plan.
 * @property-read string|null $subscription_plan_id ID of the subscription plan the link sells. Absent for a link that doesn't sell a subscription.
 * @property-read \Flint\Model\CheckoutTaxConfig|null $tax Tax settings for checkouts started from this link.
 * @property-read \Flint\Model\ThemeConfig|null $theme The title and colors for checkouts started from this link, over your branding settings.
 * @property-read \Flint\Model\CheckoutTipConfig|null $tip Tip options for checkouts started from this link.
 * @property-read int $total_quantity_sold Whole-number quantity; fractional quantities are not supported.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read string $url URL buyers open to use the link.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class PaymentLink extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_fields', 'checkout_session_expires_in_seconds', 'completed_count', 'created_at', 'custom_fields', 'custom_text', 'delivery_method_ids', 'description', 'donation_max_amount_money', 'donation_min_amount_money', 'donation_suggested_amount_money_options', 'event_config', 'external_reference_id', 'image', 'inactive_message', 'inventory_routing_source', 'is_sold_out', 'legal', 'line_items', 'max_completions', 'merchant_id', 'metadata', 'name', 'payment_link_id', 'payment_link_type', 'payments', 'platform_fee_rule', 'promotion_config', 'redirects', 'sales_end_at', 'sales_start_at', 'sales_summary', 'status', 'subscription_plan', 'subscription_plan_id', 'tax', 'theme', 'tip', 'total_quantity_sold', 'updated_at', 'url', 'version'];
    protected const TYPES = [
        'buyer_fields' => \Flint\Model\CheckoutBuyerFields::class,
        'custom_fields' => [\Flint\Model\PaymentLinkCustomField::class],
        'custom_text' => \Flint\Model\CheckoutCustomTextConfig::class,
        'donation_max_amount_money' => \Flint\Model\Money::class,
        'donation_min_amount_money' => \Flint\Model\Money::class,
        'donation_suggested_amount_money_options' => [\Flint\Model\Money::class],
        'event_config' => \Flint\Model\PaymentLinkEventConfig::class,
        'image' => \Flint\Model\ImageAttachment::class,
        'inventory_routing_source' => \Flint\Model\InventoryRoutingSource::class,
        'legal' => \Flint\Model\CheckoutLegalConfig::class,
        'line_items' => [['type' => ['bundle' => \Flint\Model\PaymentLinkLineItemBundle::class, 'custom_fixed' => \Flint\Model\PaymentLinkLineItemCustomFixed::class, 'custom_variable' => \Flint\Model\PaymentLinkLineItemCustomVariable::class, 'variant' => \Flint\Model\PaymentLinkLineItemVariant::class]]],
        'metadata' => ['*' => null],
        'payments' => \Flint\Model\CheckoutPaymentConfig::class,
        'platform_fee_rule' => \Flint\Model\PlatformFeeRule::class,
        'promotion_config' => \Flint\Model\CheckoutPromotionConfig::class,
        'redirects' => \Flint\Model\CheckoutRedirects::class,
        'sales_summary' => \Flint\Model\PaymentLinkSalesSummary::class,
        'subscription_plan' => \Flint\Model\ExpandedSubscriptionPlanSummary::class,
        'tax' => \Flint\Model\CheckoutTaxConfig::class,
        'theme' => \Flint\Model\ThemeConfig::class,
        'tip' => \Flint\Model\CheckoutTipConfig::class,
    ] + parent::TYPES;
}
