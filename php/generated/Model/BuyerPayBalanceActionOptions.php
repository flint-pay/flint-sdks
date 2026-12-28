<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $return_resolution_ids Payable resolutions in creation order. Read each amount with GET /v1/me/return-resolutions/{return_resolution_id}, then create its checkout session with POST /v1/me/checkout-sessions and type return_resolution.
 */
class BuyerPayBalanceActionOptions extends \Flint\FlintObject
{
    protected const FIELDS = ['return_resolution_ids'];
}
