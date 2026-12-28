<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|string> $enabled_payment_options The payment options the buyer can use on the hosted invoice page. Send at least one.
 * @property-read list<\Flint\Model\InvoicePaymentOptionLimit>|null $payment_option_limits Caps by payment option and currency. Flint doesn't offer an option when the invoice total in that currency is above its max_total_money.
 * @property-read bool|null $show_cost_comparison Whether the buyer's invoice shows the estimated savings of a lower-cost payment option. Requires ach_debit and at least one of card, apple_pay, or google_pay.
 */
class InvoicePaymentPolicy extends \Flint\FlintObject
{
    protected const FIELDS = ['enabled_payment_options', 'payment_option_limits', 'show_cost_comparison'];
    protected const TYPES = [
        'payment_option_limits' => [\Flint\Model\InvoicePaymentOptionLimit::class],
    ] + parent::TYPES;
}
