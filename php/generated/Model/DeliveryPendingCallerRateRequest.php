<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_choice_group_id Choice group that needs a rate.
 * @property-read string $delivery_method_id Method that needs a rate.
 * @property-read string $delivery_method_revision_id Revision of that method.
 */
class DeliveryPendingCallerRateRequest extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_choice_group_id', 'delivery_method_id', 'delivery_method_revision_id'];

    /** @return array{delivery_choice_group_id: string, delivery_method_id: string, delivery_method_revision_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
