<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\ReaderConnectionSessionClientSession $client_session What the Stripe Terminal SDK takes. Appears only in this response, never on the reader, in lists or in webhooks.
 * @property-read string $location_id The reader's Flint location.
 * @property-read string $reader_id The Tap to Pay reader the session is for.
 */
class ReaderConnectionSession extends \Flint\FlintObject
{
    protected const FIELDS = ['client_session', 'location_id', 'reader_id'];
    protected const TYPES = [
        'client_session' => \Flint\Model\ReaderConnectionSessionClientSession::class,
    ] + parent::TYPES;
}
