<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\ContextSummary> $contexts The contexts the user can use in this session, each a merchant and environment they approved. Contexts that were removed or that the user can no longer access are left out. At most 100.
 * @property-read string $oauth_session_id ID of the CLI session that holds these contexts. Token responses for the session carry the same ID.
 */
class CLIContextsResponse extends \Flint\FlintObject
{
    protected const FIELDS = ['contexts', 'oauth_session_id'];
    protected const TYPES = [
        'contexts' => [\Flint\Model\ContextSummary::class],
    ] + parent::TYPES;
}
