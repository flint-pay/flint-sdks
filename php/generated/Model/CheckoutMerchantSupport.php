<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $email Support email address.
 * @property-read string|null $phone Support phone number.
 * @property-read string|null $url Support page, as an absolute http or https URL.
 */
class CheckoutMerchantSupport extends \Flint\FlintObject
{
    protected const FIELDS = ['email', 'phone', 'url'];
}
