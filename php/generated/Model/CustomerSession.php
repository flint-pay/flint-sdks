<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at When the session was created.
 * @property-read string $customer_id ID of the customer the session acts as.
 * @property-read string $customer_session_id ID of this session. Use it to tell sessions apart; it is not a credential.
 * @property-read string $expires_at When the current secret stops authenticating account calls.
 * @property-read string $refresh_token_expires_at When the refresh token expires.
 * @property-read string|null $revoked_at When the session was first revoked. Present exactly when status is revoked.
 * @property-read list<'account.read'|'account.manage'|'account.delete'|'orders.read'|'returns.read'|'returns.create'|'subscriptions.read'|'subscriptions.manage'|'payments.create'|'payment_methods.read'|'payment_methods.manage'|'addresses.read'|'addresses.manage'|'gift_cards.read'|'gift_cards.manage'|'license_keys.read'|'license_keys.manage'|string> $scopes Granted operation scopes. Default sessions report every scope. Refresh never widens an explicit grant.
 * @property-read 'active'|'revoked'|string $status active means the session can be refreshed and its secret works until expires_at; revoked means none of its credentials work.
 * @property-read list<'revoke'|string> $supported_actions Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains revoke for active and revoked sessions because repeating a revocation succeeds.
 */
class CustomerSession extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'customer_id', 'customer_session_id', 'expires_at', 'refresh_token_expires_at', 'revoked_at', 'scopes', 'status', 'supported_actions'];
}
