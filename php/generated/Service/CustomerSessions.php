<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type CreateCustomerSessionRequest array{
 *   customer_id: string, // ID of the customer the session acts as. Calls made with the session's secret see only this customer's data.
 *   expires_in_seconds?: int, // How long the secret authenticates account calls, in seconds. Defaults to 3600 (one hour). Refreshing issues a new secret with a new window.
 *   refresh_expires_in_seconds?: int, // How long the refresh token can be exchanged for a new secret, in seconds. Defaults to 604800 (seven days).
 *   scopes?: list<'account.read'|'account.manage'|'account.delete'|'orders.read'|'returns.read'|'returns.create'|'subscriptions.read'|'subscriptions.manage'|'payments.create'|'payment_methods.read'|'payment_methods.manage'|'addresses.read'|'addresses.manage'|'gift_cards.read'|'gift_cards.manage'|'license_keys.read'|'license_keys.manage'>, // Operation scopes granted to this session. Omit for full access; an empty list grants no operations except self-revocation. Refresh preserves this list.
 * }
 * @phpstan-type RefreshCustomerSessionRequest array{
 *   refresh_token: string, // The `refresh_token` returned when the session was created or last refreshed. It works once; the response carries the next one.
 * }
 */
final class CustomerSessions extends \Flint\Core\Service
{
    /**
     * Create a customer session
     *
     * @param CreateCustomerSessionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerSessionWithSecret
    {
        return $this->api->call('POST /v1/customer-sessions', [], $params, $idempotencyKey);
    }

    /**
     * Refresh a customer session
     *
     * @param RefreshCustomerSessionRequest $params
     * @throws \Flint\FlintException
     */
    public function refresh(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\CustomerSessionWithSecret
    {
        return $this->api->call('POST /v1/customer-sessions/refresh', [], $params, $idempotencyKey);
    }

    /**
     * Revoke a customer session
     *
     * @throws \Flint\FlintException
     */
    public function revoke(string $customerSessionId, ?string $idempotencyKey = null): \Flint\Model\CustomerSession
    {
        return $this->api->call('POST /v1/customer-sessions/{customer_session_id}/revoke', [$customerSessionId], null, $idempotencyKey);
    }
}
