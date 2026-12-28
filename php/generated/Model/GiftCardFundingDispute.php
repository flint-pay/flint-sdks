<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $dispute_id The dispute on the payment that funded this load.
 * @property-read bool $requires_resolution true when the dispute is lost and no funding disposition exists for it yet. Create one with POST /v1/gift-card-funding-dispositions.
 * @property-read \Flint\Model\GiftCardFundingLossResolution|null $resolution The funding disposition recorded for this lost dispute. `null` when you have not created one yet.
 * @property-read 'open'|'won'|'lost'|string $status Where the dispute on the funding payment stands. Spending of the value it funded stays restricted while it is `open` or `lost`.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class GiftCardFundingDispute extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'dispute_id', 'requires_resolution', 'resolution', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'resolution' => \Flint\Model\GiftCardFundingLossResolution::class,
    ] + parent::TYPES;
}
