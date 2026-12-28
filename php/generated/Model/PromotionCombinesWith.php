<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $line_item Allow line item promotions, subject to the evaluation order on Promotion.
 * @property-read bool $order Allow order promotions, subject to the evaluation order on Promotion.
 * @property-read bool $service_charge Allow service charge promotions, subject to the evaluation order on Promotion.
 */
class PromotionCombinesWith extends \Flint\FlintObject
{
    protected const FIELDS = ['line_item', 'order', 'service_charge'];

    /** @return array{line_item: bool, order: bool, service_charge: bool} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
