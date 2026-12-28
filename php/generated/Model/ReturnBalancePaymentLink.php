<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $expires_at When the link expires.
 * @property-read string|null $url The hosted exchange payment link to share with the buyer. Omitted when another credential replays the request.
 */
class ReturnBalancePaymentLink extends \Flint\FlintObject
{
    protected const FIELDS = ['expires_at', 'url'];
}
