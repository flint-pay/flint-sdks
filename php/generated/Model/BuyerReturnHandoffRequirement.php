<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BuyerReturnHandoffDestination $destination Where the buyer sends the merchandise.
 * @property-read string|null $expires_at RFC3339 timestamp.
 * @property-read string|null $instructions Instructions for the buyer on sending the merchandise.
 * @property-read list<\Flint\Model\ReturnHandoffRequirementLineItem> $line_items Return lines and the quantities still expected.
 * @property-read int|null $shipment_count Reserved. Flint doesn't set it today, so it's always omitted.
 * @property-read 'pending'|'in_progress'|string $status Whether the buyer has started sending merchandise back. A requirement leaves handoff_requirements entirely once it is satisfied, so there is no terminal status and an empty array means nothing is waiting on the buyer.
 */
class BuyerReturnHandoffRequirement extends \Flint\FlintObject
{
    protected const FIELDS = ['destination', 'expires_at', 'instructions', 'line_items', 'shipment_count', 'status'];
    protected const TYPES = [
        'destination' => \Flint\Model\BuyerReturnHandoffDestination::class,
        'line_items' => [\Flint\Model\ReturnHandoffRequirementLineItem::class],
    ] + parent::TYPES;
}
