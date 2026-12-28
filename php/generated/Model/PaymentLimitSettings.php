<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, \Flint\Model\Money>|null $effective_max_amounts Enforced maximum USD amounts for every supported exact payment_option.surface selector. Only returned by GET /v1/settings/effective. Includes merchant limits and Flint support approvals; the approval map is private.
 * @property-read array<string, \Flint\Model\Money>|null $effective_min_amounts Enforced minimum USD amounts for every supported exact payment_option.surface selector. Only returned by GET /v1/settings/effective. Includes merchant limits and Flint's payment-option floors.
 * @property-read array<string, \Flint\Model\Money>|null $max_amounts Maximum USD amounts keyed by default, surface, or an exact payment_option.surface selector. Merchant settings cannot raise Flint's policy ceiling.
 * @property-read array<string, \Flint\Model\Money>|null $min_amounts Minimum USD amounts keyed by default, surface, or an exact payment_option.surface selector. Merchant settings cannot lower Flint's payment-option floor.
 */
class PaymentLimitSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['effective_max_amounts', 'effective_min_amounts', 'max_amounts', 'min_amounts'];
    protected const TYPES = [
        'effective_max_amounts' => ['*' => \Flint\Model\Money::class],
        'effective_min_amounts' => ['*' => \Flint\Model\Money::class],
        'max_amounts' => ['*' => \Flint\Model\Money::class],
        'min_amounts' => ['*' => \Flint\Model\Money::class],
    ] + parent::TYPES;
}
