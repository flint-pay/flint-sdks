<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $approval_required Whether a new fulfillment must be accepted before it can move into preparation, movement, or completion. Defaults to false.
 * @property-read \Flint\Model\AutomaticShipmentCompletionSettings|null $automatic_shipment_completion Patch object: fields you send are applied, fields you omit are unchanged. Controls automatic completion of dispatched shipment fulfillments.
 */
class FulfillmentSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['approval_required', 'automatic_shipment_completion'];
    protected const TYPES = [
        'automatic_shipment_completion' => \Flint\Model\AutomaticShipmentCompletionSettings::class,
    ] + parent::TYPES;
}
