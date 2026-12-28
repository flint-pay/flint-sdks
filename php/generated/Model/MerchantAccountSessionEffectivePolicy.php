<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'upfront'|'incremental'|string|null $collection_strategy How the session collects requirements. Omitted when `targeting` is `none`.
 * @property-read 'omit'|'include'|string|null $future_requirements Whether the session also collects requirements that will apply later. Omitted when `targeting` is `none`.
 * @property-read 'none'|'all'|'all_due'|'targeted'|string $targeting Which requirements the session's policy-aware components collect.
 */
class MerchantAccountSessionEffectivePolicy extends \Flint\FlintObject
{
    protected const FIELDS = ['collection_strategy', 'future_requirements', 'targeting'];
}
