<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $client_secret Newly issued client secret, returned only once after rotation. Returned only to the credential that created it, and omitted when another credential replays the request.
 */
class PartnerAppWithRotatedSecret extends \Flint\Model\PartnerApp
{
    protected const FIELDS = ['client_secret'];
}
