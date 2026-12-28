<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\OrderLineItemFulfillmentComponent>|null $components Fulfillment requirements for each bundle component. Present for bundle lines.
 * @property-read \Flint\Model\OrderLineItemFulfillmentProfile|null $direct Fulfillment requirements for a single item. Present for non-bundle lines.
 */
class OrderLineItemFulfillmentRequirements extends \Flint\FlintObject
{
    protected const FIELDS = ['components', 'direct'];
    protected const TYPES = [
        'components' => [\Flint\Model\OrderLineItemFulfillmentComponent::class],
        'direct' => \Flint\Model\OrderLineItemFulfillmentProfile::class,
    ] + parent::TYPES;
}
