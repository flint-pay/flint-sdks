<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'apple_pay'|'google_pay'|string $payment_option The wallet this status is for.
 * @property-read 'active'|'inactive'|'unavailable'|string $status Whether this wallet's button can show on the hostname.
 */
class PaymentMethodDomainPaymentOptionStatus extends \Flint\FlintObject
{
    protected const FIELDS = ['payment_option', 'status'];
}
