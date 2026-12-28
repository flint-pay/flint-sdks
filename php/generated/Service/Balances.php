<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   currency?: string, // Optional 3-letter currency filter.
 * }
 */
final class Balances extends \Flint\Core\Service
{
    /**
     * List balances
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Balance>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/balances', [], $params, null);
    }
}
