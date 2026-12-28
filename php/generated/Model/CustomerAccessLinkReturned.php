<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'link' $delivery
 * @property-read string $expires_at When a returned link expires.
 * @property-read 'customer_account'|'payment_method_setup'|string $purpose What the returned or emailed link opens. New purposes may be added.
 * @property-read string|null $recipient_email Masked customer address receiving the account link. No credential is returned with email delivery.
 * @property-read string|null $return_url The return_url from the request. Null when the request omitted it.
 * @property-read true|null $sent True when Flint accepted the email into its durable delivery queue. Provider delivery runs asynchronously.
 * @property-read string|null $url The single-use bearer URL, present only with link delivery. Returned only to the credential that created it, and omitted when another credential replays the request.
 */
class CustomerAccessLinkReturned extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery', 'expires_at', 'purpose', 'recipient_email', 'return_url', 'sent', 'url'];
}
