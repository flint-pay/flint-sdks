<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $last_seen_at When the reader last reached Stripe. Omitted when it never has.
 * @property-read string $observed_at When Flint observed this.
 * @property-read 'online'|'offline'|string $status Whether the reader was reaching Stripe when Flint last observed it.
 */
class ReaderConnectivity extends \Flint\FlintObject
{
    protected const FIELDS = ['last_seen_at', 'observed_at', 'status'];
}
