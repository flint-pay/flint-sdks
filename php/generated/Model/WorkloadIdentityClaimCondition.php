<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $claim Literal top-level scalar claim name. Registered JWT claims are reserved.
 * @property-read 'exact'|'glob'|string $match How `value` is compared with the claim. Defaults to exact.
 * @property-read string $value The value the claim must have, not empty. Strings compare as sent, booleans as `true` or `false`, and numbers as canonical decimal text. A claim that is missing, `null`, an array, or an object never matches.
 */
class WorkloadIdentityClaimCondition extends \Flint\FlintObject
{
    protected const FIELDS = ['claim', 'match', 'value'];
}
