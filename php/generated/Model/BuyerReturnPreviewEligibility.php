<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BuyerReturnEligibilityPreview $eligibility The eligibility check. Present when `mode` is `eligibility`.
 * @property-read 'eligibility'|string $mode Which preview to run.
 * @property-read \Flint\Model\BuyerReturnResolutionPreview|null $resolution The priced resolution. Present when `mode` is `resolution`.
 */
class BuyerReturnPreviewEligibility extends \Flint\FlintObject
{
    protected const FIELDS = ['eligibility', 'mode', 'resolution'];
    protected const TYPES = [
        'eligibility' => \Flint\Model\BuyerReturnEligibilityPreview::class,
        'resolution' => \Flint\Model\BuyerReturnResolutionPreview::class,
    ] + parent::TYPES;
}
