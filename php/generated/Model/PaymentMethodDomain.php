<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $domain_name The registered hostname, trimmed and lowercased. ASCII only, at least two labels, each up to 63 characters, 253 characters in total; no scheme, path, port, IP address, or wildcard.
 * @property-read string $payment_method_domain_id Flint payment method domain ID, starting with pmdom_.
 * @property-read list<\Flint\Model\PaymentMethodDomainPaymentOptionStatus> $payment_option_statuses Availability and validation status of each payment option on this domain.
 * @property-read 'active'|'inactive'|string $status Whether wallet buttons are on for the hostname. Change it with `PATCH`.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read 'active'|'action_required'|'unavailable'|string $validation_status Whether the hostname passed the checks wallets need, summarizing `payment_option_statuses`.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class PaymentMethodDomain extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'domain_name', 'payment_method_domain_id', 'payment_option_statuses', 'status', 'updated_at', 'validation_status', 'version'];
    protected const TYPES = [
        'payment_option_statuses' => [\Flint\Model\PaymentMethodDomainPaymentOptionStatus::class],
    ] + parent::TYPES;
}
