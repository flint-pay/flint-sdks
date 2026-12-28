<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CardDetails|null $card Brand, expiry and last four digits. Present when `type` is `card`.
 * @property-read \Flint\Model\PaymentMethodConsent|null $consent Recorded consent for the card save. Null when Flint has no recorded wording for this card.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $customer_id Customer this payment method belongs to.
 * @property-read bool $is_default Whether this is the customer's default payment method, the one BuyerCustomer.default_payment_method_id names. Change it with default_payment_method_id on PATCH /v1/me. Existing subscriptions keep their payment_method_id.
 * @property-read bool $is_removing Removal is in progress. Show this card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment, subscription, or default. Flint retries abandoned removals automatically.
 * @property-read \Flint\Model\BuyerPaymentErrorSummary|null $last_payment_error The reason a card setup failed, when Flint has recorded it.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read string $payment_method_id Unique identifier for this payment method, prefixed `pm_`.
 * @property-read 'flint'|'store'|string|null $saved_with Where the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values.
 * @property-read 'pending'|'active'|'expired'|'archived'|'failed'|'locked'|string $status The saved card lifecycle. Offer the card for a new payment only when status is active and is_removing is false. Treat any other status as not chargeable, including values added later.
 * @property-read 'card'|string $type Kind of payment method.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read 'on_session'|'off_session'|string $usage When Flint may charge the payment method. off_session payment methods can pay subscriptions, automatic invoices, and other charges without the buyer, and can be a customer's default. on_session payment methods were saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only in checkouts the buyer completes and refuses them for any charge without the buyer and as a default. Payment methods saved before usage existed are off_session.
 */
class BuyerPaymentMethod extends \Flint\FlintObject
{
    protected const FIELDS = ['card', 'consent', 'created_at', 'customer_id', 'is_default', 'is_removing', 'last_payment_error', 'merchant_id', 'payment_method_id', 'saved_with', 'status', 'type', 'updated_at', 'usage'];
    protected const TYPES = [
        'card' => \Flint\Model\CardDetails::class,
        'consent' => \Flint\Model\PaymentMethodConsent::class,
        'last_payment_error' => \Flint\Model\BuyerPaymentErrorSummary::class,
    ] + parent::TYPES;
}
