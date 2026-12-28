<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $name DNS name at which to publish this record.
 * @property-read 'cname'|'txt'|string $type DNS record type to publish, such as cname or txt.
 * @property-read string $value DNS record value to publish at name.
 */
class CustomDomainDNSRecord extends \Flint\FlintObject
{
    protected const FIELDS = ['name', 'type', 'value'];
}
