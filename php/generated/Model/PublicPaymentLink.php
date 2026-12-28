<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $completed_count Number of paid checkout sessions started from this link.
 * @property-read list<\Flint\Model\PaymentLinkCustomField>|null $custom_fields Questions buyers answer before paying. Answers are recorded on the order and checkout session in `custom_field_answers`.
 * @property-read \Flint\Model\CheckoutCustomTextConfig|null $custom_text Custom text for checkouts started from this link.
 * @property-read string|null $description Text about what the link sells, returned to buyers when they open it.
 * @property-read \Flint\Model\Money|null $donation_max_amount_money Largest amount a buyer can give on a donation link. Must be greater than zero and greater than or equal to donation_min_amount_money. Omit on create for no maximum.
 * @property-read \Flint\Model\Money|null $donation_min_amount_money Smallest amount a buyer can give on a donation link.
 * @property-read list<\Flint\Model\Money>|null $donation_suggested_amount_money_options Amounts a donation link offers as one-tap choices. Use the same currency for all suggested amounts and both bounds.
 * @property-read \Flint\Model\PaymentLinkEventConfig|null $event_config Event details for an `event` link: when and where it takes place and how many tickets it sells.
 * @property-read \Flint\Model\Image|null $image Image shown to buyers with the link.
 * @property-read string|null $inactive_message Message to show the buyer when the link is inactive.
 * @property-read \Flint\Model\CheckoutLegalConfig|null $legal The terms and policy links checkouts started from this link show the buyer.
 * @property-read list<\Flint\Model\PaymentLinkLineItemBundle|\Flint\Model\PaymentLinkLineItemCustomFixed|\Flint\Model\PaymentLinkLineItemCustomVariable|\Flint\Model\PaymentLinkLineItemVariant>|null $line_items What the link sells.
 * @property-read int|null $max_completions Most payments the link accepts, counted by `completed_count`. Absent means no limit. Once the limit is reached, resolving the link fails with a request error. It can't be set below `completed_count`.
 * @property-read string $name Name of the payment link.
 * @property-read string $payment_link_id ID of the payment link.
 * @property-read 'standard'|'donation'|'event'|string|null $payment_link_type What kind of link this is.
 * @property-read \Flint\Model\CheckoutPaymentConfig|null $payments Payment options for checkouts started from this link.
 * @property-read string|null $sales_end_at RFC3339 timestamp after which the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own, except that an event link without sales_end_at stops selling at event_config.event_at. A checkout opened before the end can still start payment for up to 15 minutes after it.
 * @property-read string|null $sales_start_at RFC3339 timestamp when buyers can first start a checkout from this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end, including the event start when no explicit end is set.
 * @property-read 'active'|'inactive'|string $status Whether the link can start new checkouts.
 * @property-read string|null $subscription_plan_id ID of the subscription plan the link sells.
 * @property-read \Flint\Model\ThemeConfig|null $theme The title and colors for checkouts started from this link, over your branding settings.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class PublicPaymentLink extends \Flint\FlintObject
{
    protected const FIELDS = ['completed_count', 'custom_fields', 'custom_text', 'description', 'donation_max_amount_money', 'donation_min_amount_money', 'donation_suggested_amount_money_options', 'event_config', 'image', 'inactive_message', 'legal', 'line_items', 'max_completions', 'name', 'payment_link_id', 'payment_link_type', 'payments', 'sales_end_at', 'sales_start_at', 'status', 'subscription_plan_id', 'theme', 'version'];
    protected const TYPES = [
        'custom_fields' => [\Flint\Model\PaymentLinkCustomField::class],
        'custom_text' => \Flint\Model\CheckoutCustomTextConfig::class,
        'donation_max_amount_money' => \Flint\Model\Money::class,
        'donation_min_amount_money' => \Flint\Model\Money::class,
        'donation_suggested_amount_money_options' => [\Flint\Model\Money::class],
        'event_config' => \Flint\Model\PaymentLinkEventConfig::class,
        'image' => \Flint\Model\Image::class,
        'legal' => \Flint\Model\CheckoutLegalConfig::class,
        'line_items' => [['type' => ['bundle' => \Flint\Model\PaymentLinkLineItemBundle::class, 'custom_fixed' => \Flint\Model\PaymentLinkLineItemCustomFixed::class, 'custom_variable' => \Flint\Model\PaymentLinkLineItemCustomVariable::class, 'variant' => \Flint\Model\PaymentLinkLineItemVariant::class]]],
        'payments' => \Flint\Model\CheckoutPaymentConfig::class,
        'theme' => \Flint\Model\ThemeConfig::class,
    ] + parent::TYPES;
}
