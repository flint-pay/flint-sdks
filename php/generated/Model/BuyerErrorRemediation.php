<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $next_steps What to change or check before attempting the operation again.
 * @property-read 'same_request'|'after_refresh'|'none'|string $retry Whether sending this request again can succeed, and how. It depends only on code and details[0].reason; the errors reference lists the value for each.
 */
class BuyerErrorRemediation extends \Flint\FlintObject
{
    protected const FIELDS = ['next_steps', 'retry'];
}
