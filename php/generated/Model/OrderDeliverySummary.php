<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_method_id Method used by governing_delivery_selection_id.
 * @property-read \Flint\Model\DeliveryRecipientResource|null $recipient Name, email and phone of the recipient recorded by the governing selection.
 * @property-read 'shipment'|'local_delivery'|string $type How the governing selection delivers this order.
 */
class OrderDeliverySummary extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_method_id', 'recipient', 'type'];
    protected const TYPES = [
        'recipient' => \Flint\Model\DeliveryRecipientResource::class,
    ] + parent::TYPES;
}
