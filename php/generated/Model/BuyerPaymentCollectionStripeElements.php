<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $amount_money Amount and currency used to initialize the payment form.
 * @property-read 'manual'|string|null $capture_method Present on payments that use manual capture. Pass this value as captureMethod when you create Stripe Elements.
 * @property-read list<string>|null $digital_wallets Deprecated: use payment_options. Digital wallets that the payment form can offer. Removed in a later release.
 * @property-read 'payment'|'setup'|string $mode Whether Elements is collecting a payment source for an immediate payment or a setup source for future use.
 * @property-read 'collect_setup_payment_source'|'create_confirmation_token'|string $next_step Browser collection operation to perform before calling submit_to.
 * @property-read 'manual'|string $payment_method_creation Stripe Elements payment method creation mode. Follow next_step: payment collection creates a ConfirmationToken, and setup collection creates a PaymentMethod.
 * @property-read array<string, mixed>|null $payment_method_options Payment method settings passed to the payment form.
 * @property-read list<string> $payment_method_types Deprecated: use payment_options. Processor payment method types that the payment form can offer. Removed in a later release.
 * @property-read list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|string> $payment_options Payment options the payment form can offer, in display order. Skip values you don't recognize. Stripe Elements takes processor payment method types: pass card for card, apple_pay, and google_pay; us_bank_account for ach_debit; and affirm for affirm. Set the Payment Element's wallets option so it shows only the wallets listed.
 * @property-read list<\Flint\Model\BuyerSelectableOrderPaymentIntent>|null $selectable_payment_intents Order payment intents that the buyer can select for collection.
 * @property-read 'pay_order'|'confirm_payment_intent'|string $submit_to Flint operation that accepts the result of next_step.
 */
class BuyerPaymentCollectionStripeElements extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'capture_method', 'digital_wallets', 'mode', 'next_step', 'payment_method_creation', 'payment_method_options', 'payment_method_types', 'payment_options', 'selectable_payment_intents', 'submit_to'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'payment_method_options' => ['*' => null],
        'selectable_payment_intents' => [\Flint\Model\BuyerSelectableOrderPaymentIntent::class],
    ] + parent::TYPES;
}
