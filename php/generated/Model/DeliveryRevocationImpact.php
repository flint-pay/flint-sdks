<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $active_quote_count Number of active delivery quotes that depended on the target at revocation creation. This recorded count does not change afterward.
 * @property-read int $current_selection_count Number of provisional delivery selections that depended on the target at revocation creation. Payment-owned and committed selections are excluded; this recorded count does not change afterward.
 */
class DeliveryRevocationImpact extends \Flint\FlintObject
{
    protected const FIELDS = ['active_quote_count', 'current_selection_count'];

    /** @return array{active_quote_count: int, current_selection_count: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
