<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type GetSpecParams array{
 *   version?: string, // Supported API version in YYYY-MM-DD format, for tools and direct links that can't send Flint-Version. When both are valid, this selects the returned specification. An invalid Flint-Version header still returns an error.
 * }
 */
final class Openapi extends \Flint\Core\Service
{
    /**
     * Get OpenAPI spec
     *
     * @param GetSpecParams $params
     * @throws \Flint\FlintException
     */
    public function getSpec(#[\SensitiveParameter] array $params = []): \Flint\FlintObject
    {
        return $this->api->call('GET /v1/openapi.json', [], $params, null);
    }
}
