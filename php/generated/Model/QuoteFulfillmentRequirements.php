<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\QuoteFulfillmentComponent> $components Components the seller supplied or the bundle contains, as defined by the enclosing object.
 */
class QuoteFulfillmentRequirements extends \Flint\FlintObject
{
    protected const FIELDS = ['components'];
    protected const TYPES = [
        'components' => [\Flint\Model\QuoteFulfillmentComponent::class],
    ] + parent::TYPES;
}
