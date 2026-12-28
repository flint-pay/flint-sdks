<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|string>|null $enabled_payment_options Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list.
 * @property-read bool|null $on_account_enabled Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off.
 * @property-read 'optional'|'required'|string|null $on_account_po_number_collection Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional.
 * @property-read string|null $payment_note A note shown to the buyer with the payment options.
 */
class CheckoutPaymentConfig extends \Flint\FlintObject
{
    protected const FIELDS = ['enabled_payment_options', 'on_account_enabled', 'on_account_po_number_collection', 'payment_note'];
}
