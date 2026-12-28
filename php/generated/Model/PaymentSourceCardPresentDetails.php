<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $application_id EMV application identifier (AID). Null when absent or outside the supported shape.
 * @property-read string|null $application_name Card application's label, such as VISA CREDIT. Null when absent or outside the supported shape.
 * @property-read string|null $authorization_code Issuer's authorization code. Null when absent or outside the supported shape.
 * @property-read 'pin'|'signature'|'consumer_device'|'none'|'other'|string $cardholder_verification How the buyer was verified. consumer_device means the phone verified the buyer. Unrecognized methods are other.
 * @property-read 'contactless'|'chip'|'swipe'|'swipe_fallback'|'other'|string $read_method How the card was read. swipe_fallback means a swipe after a failed chip read. Unrecognized methods are other.
 * @property-read 'apple_pay'|'google_pay'|'samsung_pay'|'other'|string|null $wallet Wallet used on the reader. Absent when a card was used; unrecognized wallets are other.
 */
class PaymentSourceCardPresentDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['application_id', 'application_name', 'authorization_code', 'cardholder_verification', 'read_method', 'wallet'];
}
