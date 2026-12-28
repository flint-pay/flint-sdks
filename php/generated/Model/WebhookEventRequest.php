<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $id Request ID of the request that caused the event.
 * @property-read string|null $idempotency_key The Idempotency-Key the originating request sent. Absent when it sent none.
 */
class WebhookEventRequest extends \Flint\FlintObject
{
    protected const FIELDS = ['id', 'idempotency_key'];
}
