<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $actor_id ID of the actor, when one exists. Merchant reads only.
 * @property-read 'buyer'|'merchant'|'integration'|'system'|string $actor_type What kind of actor acted.
 */
class ReturnActor extends \Flint\FlintObject
{
    protected const FIELDS = ['actor_id', 'actor_type'];
}
