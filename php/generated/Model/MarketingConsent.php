<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $checkout_session_id The session where the buyer opted in. Present for checkout grants.
 * @property-read string $consent_text The words the buyer agreed to.
 * @property-read string $email The address covered by this grant. Later changes to the customer's address leave this value unchanged.
 * @property-read string $granted_at When the buyer started payment with the box ticked or when they gave consent recorded by the merchant.
 * @property-read 'checkout'|'merchant'|string $source Where the consent was collected.
 * @property-read 'granted'|'withdrawn'|string $status Send marketing email only while this is granted.
 * @property-read 'buyer'|'merchant'|string|null $withdrawal_source Who withdrew this grant. Present after withdrawal.
 * @property-read string|null $withdrawn_at When the buyer or merchant withdrew this grant. Present after withdrawal.
 */
class MarketingConsent extends \Flint\FlintObject
{
    protected const FIELDS = ['checkout_session_id', 'consent_text', 'email', 'granted_at', 'source', 'status', 'withdrawal_source', 'withdrawn_at'];
}
