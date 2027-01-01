<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $bundle_component_id ID of this component in the catalog bundle.
 * @property-read \Flint\Model\OrderLineItemFulfillmentProfile|null $profile Whether the component needs fulfillment and which types it allows. Null when no profile is available.
 */
class QuoteFulfillmentComponent extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_component_id', 'profile'];
    protected const TYPES = [
        'profile' => \Flint\Model\OrderLineItemFulfillmentProfile::class,
    ] + parent::TYPES;
}
