<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Settings $settings Merchant settings, as returned by GET /v1/settings.
 * @property-read \Flint\Model\TaxConnection $tax_connection The connection changed by this operation. Its version is the expected_version target.
 */
class DisconnectTaxConnectionResult extends \Flint\FlintObject
{
    protected const FIELDS = ['settings', 'tax_connection'];
    protected const TYPES = [
        'settings' => \Flint\Model\Settings::class,
        'tax_connection' => \Flint\Model\TaxConnection::class,
    ] + parent::TYPES;
}
