<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $group Exact, case-sensitive group name, 1 to 100 characters after trimming.
 * @property-read int $priority Higher priority wins. Equal priorities favor the larger standalone discount, then the earlier created_at, then the lower promotion_id.
 */
class PromotionExclusivity extends \Flint\FlintObject
{
    protected const FIELDS = ['group', 'priority'];

    /** @return array{group: string, priority: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
