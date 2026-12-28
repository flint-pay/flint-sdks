<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'customer_agreement'|'jurisdiction_specific_rule'|'merchant_policy'|'customer_request'|'restocking_policy'|'manual_tax_correction'|'other'|string $code Why the adjustment was made.
 * @property-read string|null $description Note explaining the reason, up to 1,024 characters. Required when `code` is `other`.
 */
class RefundAdjustmentReason extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'description'];
}
