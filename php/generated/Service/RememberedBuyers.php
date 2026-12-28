<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type RememberedBuyerTokenRequest array{
 *   remembered_buyer_token: string, // Token returned by a successful confirmation with remember_buyer. Send it only in the body.
 * }
 */
final class RememberedBuyers extends \Flint\Core\Service
{
    /**
     * Look up a remembered buyer
     *
     * @param RememberedBuyerTokenRequest $params
     * @throws \Flint\FlintException
     */
    public function lookup(#[\SensitiveParameter] array $params): \Flint\Model\RememberedBuyer
    {
        return $this->api->call('POST /v1/remembered-buyers/lookup', [], $params, null);
    }

    /**
     * Forget a remembered buyer
     *
     * @param RememberedBuyerTokenRequest $params
     * @throws \Flint\FlintException
     */
    public function revoke(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\RememberedBuyer
    {
        return $this->api->call('POST /v1/remembered-buyers/revoke', [], $params, $idempotencyKey);
    }
}
