<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'sandbox'|'live'|string $environment Deprecated: use mode. sandbox corresponds to test, and live corresponds to live.
 * @property-read string $id ID of the context. Name it as `context_id` when you refresh a token.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read 'test'|'live'|string $mode Whether this context uses test or live data.
 * @property-read string $name Name of the context.
 * @property-read string|null $sandbox_id ID of the sandbox this resource belongs to.
 */
class ContextSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['environment', 'id', 'merchant_id', 'mode', 'name', 'sandbox_id'];
}
