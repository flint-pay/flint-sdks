<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'destination_address'|'buyer_location'|string $role Which address the advisory is about.
 * @property-read \Flint\Model\Address|null $suggested_address Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read 'needs_review'|'unverifiable'|string $verification_state How far address verification got.
 */
class DeliveryAddressAdvisoryResource extends \Flint\FlintObject
{
    protected const FIELDS = ['role', 'suggested_address', 'verification_state'];
    protected const TYPES = [
        'suggested_address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}
