<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'restricted' $access
 * @property-read 'assistant_connection'|string $auth_type Credential type that selects this object's fields.
 * @property-read string $client_id Registered OAuth client ID for the assistant.
 * @property-read string $client_name Flint’s display name for the assistant.
 * @property-read string $merchant_id Merchant the credential acts for.
 * @property-read 'test'|'live'|string $mode Whether the credential acts in test or live mode.
 * @property-read string $oauth_grant_id ID of the authorization grant backing the CLI login or assistant connection.
 * @property-read string $oauth_session_id Stable ID of the CLI session or assistant connection. It matches oauth_session_id in the token response.
 * @property-read string|null $sandbox_id Sandbox the credential is bound to, present only in test mode.
 * @property-read list<string> $scopes Current granted API scopes, resolved at request time for full and read_only keys.
 * @property-read string $user_id User the session acts for.
 */
class AssistantConnectionAuthContext extends \Flint\FlintObject
{
    protected const FIELDS = ['access', 'auth_type', 'client_id', 'client_name', 'merchant_id', 'mode', 'oauth_grant_id', 'oauth_session_id', 'sandbox_id', 'scopes', 'user_id'];
}
