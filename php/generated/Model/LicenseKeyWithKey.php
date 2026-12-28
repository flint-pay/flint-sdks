<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $key The full key. Omitted when another credential replays the request, the recovery window has ended, or a rotation is replayed after the resource version changed.
 */
class LicenseKeyWithKey extends \Flint\Model\LicenseKey
{
    protected const FIELDS = ['key'];
}
