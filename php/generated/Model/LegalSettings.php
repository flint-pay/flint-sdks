<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $contract_url An `https://` URL of at most 2,048 bytes.
 * @property-read string|null $refund_policy_url An `https://` URL of at most 2,048 bytes.
 * @property-read bool|null $require_terms_of_service Whether the buyer must accept the terms of service before paying.
 * @property-read string|null $shipping_policy_url An `https://` URL of at most 2,048 bytes.
 * @property-read string|null $terms_of_service_url An `https://` URL of at most 2,048 bytes.
 */
class LegalSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['contract_url', 'refund_policy_url', 'require_terms_of_service', 'shipping_policy_url', 'terms_of_service_url'];
}
