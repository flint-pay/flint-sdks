<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'tax_commitment_failed'|string $code tax_commitment_failed means Flint could not verify the order's recorded tax information. New codes may be added.
 * @property-read string $message Merchant-facing explanation and next step.
 * @property-read string $started_at When this outstanding tax issue was first recorded, in UTC.
 */
class OrderTaxAttention extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'message', 'started_at'];
}
