<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $support_email Where the platform's merchants get support.
 * @property-read string|null $support_phone Support phone number in E.164 format, such as +14155550123. Optional.
 * @property-read string $website_url The platform's website, as an https URL.
 */
class PartnerAppPlatformContact extends \Flint\FlintObject
{
    protected const FIELDS = ['support_email', 'support_phone', 'website_url'];
}
