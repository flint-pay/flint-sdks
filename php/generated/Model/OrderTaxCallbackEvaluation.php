<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $evaluated_at When Flint saved your callback's answer for the order's current inputs. A change that recalculates tax with identical inputs after the 15-minute cache updates it; a payment that confirms an unchanged answer doesn't. Payment calls your callback again when it is more than 24 hours old.
 * @property-read string $tax_calculation_evaluation_id The evaluation ID (`tce_...`) Flint sent your callback as `tax_calculation_evaluation_id` and `webhook-id`. Identical inputs keep the same ID.
 */
class OrderTaxCallbackEvaluation extends \Flint\FlintObject
{
    protected const FIELDS = ['evaluated_at', 'tax_calculation_evaluation_id'];

    /** @return array{evaluated_at: string, tax_calculation_evaluation_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
