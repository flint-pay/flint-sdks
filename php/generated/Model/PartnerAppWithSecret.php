<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $client_secret One-time client secret returned when issued by create or PATCH. Null when this response did not issue a secret, including when secret authentication was already enabled. Returned only to the credential that created it, and omitted when another credential replays the request.
 */
class PartnerAppWithSecret extends \Flint\Model\PartnerApp
{
    protected const FIELDS = ['client_secret'];
}
