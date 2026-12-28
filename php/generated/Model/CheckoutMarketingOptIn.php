<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $consent_text The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts.
 * @property-read bool|null $enabled Show the checkbox, initially unchecked.
 */
class CheckoutMarketingOptIn extends \Flint\FlintObject
{
    protected const FIELDS = ['consent_text', 'enabled'];
}
