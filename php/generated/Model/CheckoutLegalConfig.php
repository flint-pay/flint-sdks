<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $contract_url An `https://` URL of the contract the buyer agrees to, linked in checkout. The URL must not include a username or password.
 * @property-read string|null $refund_policy_url An `https://` URL of your refund policy, linked in checkout. The URL must not include a username or password.
 * @property-read bool|null $require_terms_of_service Whether the buyer must accept the terms of service before paying.
 * @property-read string|null $shipping_policy_url An `https://` URL of your shipping policy, linked in checkout. The URL must not include a username or password.
 * @property-read string|null $terms_of_service_url An `https://` URL of your terms of service, linked in checkout. The URL must not include a username or password.
 */
class CheckoutLegalConfig extends \Flint\FlintObject
{
    protected const FIELDS = ['contract_url', 'refund_policy_url', 'require_terms_of_service', 'shipping_policy_url', 'terms_of_service_url'];
}
