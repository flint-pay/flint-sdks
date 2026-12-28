<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DisputeResponseSessionClientSession $client_session The browser session for the response component. It appears only in this response, never on the dispute, in lists, or in webhooks.
 * @property-read string $dispute_id ID of the dispute the session is for.
 */
class DisputeResponseSession extends \Flint\FlintObject
{
    protected const FIELDS = ['client_session', 'dispute_id'];
    protected const TYPES = [
        'client_session' => \Flint\Model\DisputeResponseSessionClientSession::class,
    ] + parent::TYPES;
}
