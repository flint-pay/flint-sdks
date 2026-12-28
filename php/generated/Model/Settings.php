<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BrandingSettings|null $branding Colors, font, and corner radius of hosted checkout, receipts, and links. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read \Flint\Model\CheckoutSettings $checkout Defaults for hosted checkout, including the delivery method mode.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\CustomerAccountSettings|null $customer_account The customer account where buyers manage their orders, subscriptions, returns, and invoices. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read \Flint\Model\CustomerEmailDeliverySettings|null $customer_email_delivery Whether Flint or you send each kind of buyer email. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read \Flint\Model\FulfillmentSettings|null $fulfillment Fulfillment workflow settings. Always includes the automatic shipment completion settings, with defaults for any values you have not set.
 * @property-read \Flint\Model\InventorySettings|null $inventory Inventory defaults, such as the low stock threshold and what happens when stock can't cover a paid order. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read \Flint\Model\InvoiceSettings|null $invoices Defaults and policies for the invoices you issue. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read \Flint\Model\LegalSettings|null $legal Legal links and terms acceptance that checkout shows. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read \Flint\Model\PaymentLimitSettings|null $payment_limits Your own lower and upper limits on payment amounts. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read \Flint\Model\PaymentSettings|null $payments Statement text for new payments and Stripe's current decision about the card statement name.
 * @property-read \Flint\Model\PromotionSettings|null $promotions Whether automatic promotions and promotion codes apply, and how many discounts one order can stack. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read \Flint\Model\ReceiptSettings|null $receipts Merchant-provided text on payment receipt emails and PDFs. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read string $settings_id Unique identifier for this settings, prefixed `set_`.
 * @property-read \Flint\Model\SubscriptionSettings|null $subscriptions Subscription billing behavior, such as what happens when payment retries run out. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read \Flint\Model\TaxSettings|null $tax Default tax behavior for new checkouts and orders. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read \Flint\Model\TaxIdentity|null $tax_identity The merchant's legal identity, printed on invoices, credit notes, and receipts. `null` when none is set.
 * @property-read \Flint\Model\TippingSettings|null $tipping How tips work at checkout. Omitted until you save a value in this section; effective settings fill in Flint's defaults.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class Settings extends \Flint\FlintObject
{
    protected const FIELDS = ['branding', 'checkout', 'created_at', 'customer_account', 'customer_email_delivery', 'fulfillment', 'inventory', 'invoices', 'legal', 'merchant_id', 'metadata', 'payment_limits', 'payments', 'promotions', 'receipts', 'settings_id', 'subscriptions', 'tax', 'tax_identity', 'tipping', 'updated_at', 'version'];
    protected const TYPES = [
        'branding' => \Flint\Model\BrandingSettings::class,
        'checkout' => \Flint\Model\CheckoutSettings::class,
        'customer_account' => \Flint\Model\CustomerAccountSettings::class,
        'customer_email_delivery' => \Flint\Model\CustomerEmailDeliverySettings::class,
        'fulfillment' => \Flint\Model\FulfillmentSettings::class,
        'inventory' => \Flint\Model\InventorySettings::class,
        'invoices' => \Flint\Model\InvoiceSettings::class,
        'legal' => \Flint\Model\LegalSettings::class,
        'metadata' => ['*' => null],
        'payment_limits' => \Flint\Model\PaymentLimitSettings::class,
        'payments' => \Flint\Model\PaymentSettings::class,
        'promotions' => \Flint\Model\PromotionSettings::class,
        'receipts' => \Flint\Model\ReceiptSettings::class,
        'subscriptions' => \Flint\Model\SubscriptionSettings::class,
        'tax' => \Flint\Model\TaxSettings::class,
        'tax_identity' => \Flint\Model\TaxIdentity::class,
        'tipping' => \Flint\Model\TippingSettings::class,
    ] + parent::TYPES;
}
