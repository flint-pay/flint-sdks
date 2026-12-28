<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type CreateDemoSessionRequest array{
 *   template?: 'quickstart', // Omit to use quickstart. An explicit empty or unsupported template is invalid.
 * }
 * @phpstan-type ResetDemoSessionRequest array{
 *   template?: 'quickstart', // Omit to use quickstart. An explicit empty or unsupported template is invalid.
 * }
 */
final class DemoSessions extends \Flint\Core\Service
{
    /**
     * Create demo session
     *
     * @param CreateDemoSessionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\DemoSession
    {
        return $this->api->call('POST /v1/demo-sessions', [], func_num_args() > 0 ? $params : null, $idempotencyKey);
    }

    /**
     * Reset demo session
     *
     * @param ResetDemoSessionRequest $params
     * @throws \Flint\FlintException
     */
    public function reset(string $demoSessionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\DemoSession
    {
        return $this->api->call('POST /v1/demo-sessions/{demo_session_id}/reset', [$demoSessionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
