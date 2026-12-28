<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CheckoutDefaultDeliveryMethodsAllActive|\Flint\Model\CheckoutDefaultDeliveryMethodsListed $default_delivery_methods Replaced as a whole: send every field you want to keep. Default delivery methods for checkout sessions, payment links, shops, and subscription plans and offers without their own list. Each new checkout pins its assigned methods. Merchant scope only.
 * @property-read int|null $default_expires_in_seconds Default lifetime in seconds for generic checkout sessions. Defaults to 86400. Invoice checkout sessions instead use the fixed deadline of the active invoice public-link generation.
 * @property-read list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|string>|null $enabled_payment_options Payment options checkout offers by default. Effective settings fill in card, apple_pay, and google_pay when unset; an explicit empty list stays empty. Adding ach_debit in merchant settings requests ACH Direct Debit for your payment account; Flint refuses it before the account is set up, for a payment account outside the US, and in location or device settings. Each option shows only when it is available for the payment account and order.
 * @property-read string|null $home_shop_id The live shop that opens at the root of your checkout hostname. Null when none is selected.
 * @property-read bool|null $promotion_codes_enabled Merchant default for whether a checkout session's buyer can apply promotion codes, hosted or headless; when unset, hosted checkout offers code entry only while an active code promotion exists in this environment. Read can_apply_promotion_code on the session. Object-level promotion_config.codes_enabled can override it for a session or payment link.
 * @property-read \Flint\Model\CheckoutRecoveryEmailSettings|null $recovery_email Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder email: one email to a buyer who entered an email address in hosted checkout and left without paying. Merchant scope only. Effective settings default it to off with a 3600 second delay.
 * @property-read bool|null $require_billing_address Whether hosted checkout requires the buyer's billing address before payment. Defaults to false; a payment option can still require billing details. A checkout session or payment link can override it with `buyer_fields`.
 * @property-read bool|null $require_email Whether hosted checkout requires the buyer's email address before payment. Defaults to true for checkout sessions, payment links, and shops. Set `buyer_fields.require_email` on a session, link, or shop to override this setting. Subscription plan and event checkout always require email.
 * @property-read bool|null $require_phone Whether hosted checkout requires the buyer's phone number before payment. Defaults to false. A checkout session or payment link can override it with `buyer_fields`.
 * @property-read \Flint\Model\CheckoutSavedPaymentDetailsSettings|null $saved_payment_details Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted checkout offers buyers the option to save the card they type for faster checkout at this merchant. Merchant scope only. Effective settings default it to on.
 */
class CheckoutSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['default_delivery_methods', 'default_expires_in_seconds', 'enabled_payment_options', 'home_shop_id', 'promotion_codes_enabled', 'recovery_email', 'require_billing_address', 'require_email', 'require_phone', 'saved_payment_details'];
    protected const TYPES = [
        'default_delivery_methods' => ['mode' => ['all_active' => \Flint\Model\CheckoutDefaultDeliveryMethodsAllActive::class, 'listed' => \Flint\Model\CheckoutDefaultDeliveryMethodsListed::class]],
        'recovery_email' => \Flint\Model\CheckoutRecoveryEmailSettings::class,
        'saved_payment_details' => \Flint\Model\CheckoutSavedPaymentDetailsSettings::class,
    ] + parent::TYPES;
}
