<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $access_token The access token. Send it as a bearer token. Assistant tokens start with `fmat_`, CLI tokens with `fcat_`, partner app tokens with `fpat_`, and workload identity tokens with `fwat_`.
 * @property-read string|null $context_id ID of the CLI context the access token is for.
 * @property-read string|null $environment_grant_id ID of the grant that authorizes the partner app in this environment, from a code exchange. Each mode has its own grant.
 * @property-read int $expires_in Seconds until the access token expires, from 1 to 86400. Partner app tokens last 900 and workload identity tokens at most 3600.
 * @property-read 'urn:ietf:params:oauth:token-type:access_token'|string|null $issued_token_type Present for workload identity token exchange. Identifies the issued credential as an access token.
 * @property-read string|null $merchant_id Merchant the token acts for. Present for assistant connections, merchant-bound partner app tokens, and workload identity tokens. An app-level partner token names the merchant on each request.
 * @property-read 'test'|'live'|string|null $mode The token's mode, live or test. Present for partner app tokens, assistant connections, and workload access tokens.
 * @property-read string|null $oauth_session_id ID of the CLI OAuth session or assistant connection. It stays the same through every refresh.
 * @property-read string|null $partner_app_id ID of the partner app the token was issued to.
 * @property-read string|null $partner_app_install_id ID of the partner app's install on this merchant, from a code exchange.
 * @property-read string|null $refresh_token Rotating refresh token for flint-cli or an assistant connection. Absent for partner app tokens and workload access tokens.
 * @property-read string|null $sandbox_id Present exactly when mode is test, except for partner app tokens from client_credentials, which use each merchant's test grant.
 * @property-read string|null $scope Space-separated granted scope. Partner code exchanges return permission IDs. The Flint CLI, assistant connections, and workload identities return API scope names. Assistant responses can also include offline_access. Empty when the merchant granted no permissions or a workload identity has no scopes. Absent from client_credentials responses, because a partner app token's scopes are each install's grant.
 * @property-read 'Bearer'|string $token_type The token type, as RFC 6749 defines it.
 * @property-read string|null $workload_identity_id Workload identity that authorized the token exchange. Present only for workload access tokens.
 */
class OAuthTokenResponse extends \Flint\FlintObject
{
    protected const FIELDS = ['access_token', 'context_id', 'environment_grant_id', 'expires_in', 'issued_token_type', 'merchant_id', 'mode', 'oauth_session_id', 'partner_app_id', 'partner_app_install_id', 'refresh_token', 'sandbox_id', 'scope', 'token_type', 'workload_identity_id'];
}
