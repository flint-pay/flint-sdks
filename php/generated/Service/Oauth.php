<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type AuthorizeUrlParams array{
 *   response_type: 'code', // OAuth response type. Must be code.
 *   client_id: string, // Registered OAuth client ID.
 *   redirect_uri: string, // Registered redirect URI for the client.
 *   mode?: 'test'|'live', // Required for partner installs only. Flint ignores it for assistant clients. The merchant chooses a mode on the assistant consent screen.
 *   code_challenge: string, // Base64url-encoded SHA-256 hash of your code_verifier, without padding (RFC 7636).
 *   code_challenge_method: 'S256', // PKCE challenge method.
 *   scope?: string, // Space-separated partner permission IDs or assistant API scope names. Assistant clients can also request offline_access, which Flint echoes in the token response. Omit scope to use the partner manifest defaults or the assistant scope ceiling. Sending only offline_access requests the full assistant scope ceiling.
 *   sandbox_id?: string, // Optional active merchant sandbox ID for partner installs in test mode. When omitted in test mode, Flint uses the merchant's default sandbox. Flint ignores it for assistant clients. The merchant chooses a sandbox on the assistant consent screen.
 *   merchant_id?: string, // Optional merchant to preselect for a partner install when the person can access several merchants. Flint ignores it for assistant clients. The person chooses the merchant on the assistant consent screen.
 *   resource?: string, // The Flint MCP resource URL. Assistant clients can omit it, and Flint then uses the MCP URL. Any other value returns invalid_target.
 *   state?: string, // Opaque value echoed in the callback. Required for partner apps.
 * }
 * @phpstan-type PreviewPartnerInstallAuthorizationParams array{
 *   response_type?: 'code', // OAuth response type. Must be code.
 *   client_id: string, // Partner app client ID.
 *   redirect_uri: string, // Registered redirect URI for the partner app.
 *   mode: 'test'|'live', // Install mode.
 *   code_challenge?: string, // Base64url-encoded SHA-256 hash of your code_verifier, without padding (RFC 7636).
 *   code_challenge_method?: 'S256', // PKCE challenge method.
 *   scope?: string, // Space-separated permission IDs from your app's permission manifest. Omit to request default_requested_permissions. Required permissions are always granted.
 *   sandbox_id?: string, // Optional active merchant sandbox ID, accepted only with mode=test. When omitted in test mode, Flint uses the merchant's default sandbox.
 *   state?: string, // Opaque state value returned to the partner callback.
 * }
 * @phpstan-type CLIContextsRequest array{
 *   client_id: 'flint-cli', // The public client ID, always `flint-cli`. The client has no secret: a client_secret field or an Authorization header returns invalid_client.
 *   refresh_token: string, // The session's current refresh token. This request reads the session and doesn't rotate the token. An unknown, expired, or revoked token returns invalid_grant.
 * }
 * @phpstan-type CLIDeviceRequest array{
 *   client_id: 'flint-cli', // The public client ID, always `flint-cli`. The client has no secret: a client_secret field or an Authorization header returns invalid_client.
 *   device_name?: string, // Optional compatibility field for the computer name sent by released Flint CLI versions. Accepted and ignored.
 *   merchant_id?: string, // ID of the merchant this resource belongs to.
 *   mode?: 'test'|'live', // Environment used for this resource or request.
 *   platform?: string, // Optional compatibility field for the operating system sent by released Flint CLI versions. Accepted and ignored.
 *   sandbox_id?: string, // ID of the sandbox this resource belongs to.
 *   scope: string, // Required space-separated public API scope names. Only requested scopes approved in the browser are granted. Request the scopes the CLI needs from x-flint-cli-allowed-scopes. Unsupported scopes return invalid_scope.
 *   session_mode?: 'contexts', // Creates a session with selectable merchant and environment contexts. Defaults to contexts when omitted.
 * }
 * @phpstan-type CLIReauthorizeRequest array{
 *   client_id: 'flint-cli', // The public client ID, always `flint-cli`. The client has no secret: a client_secret field or an Authorization header returns invalid_client.
 *   context_id?: string, // ID of one of the session's contexts, from the `id` of an entry in the contexts list. An ID that isn't in the session returns invalid_context. Required with scope_mode.
 *   device_name?: string, // Optional compatibility field for the computer name sent by released Flint CLI versions. Accepted and ignored.
 *   merchant_id?: string, // ID of the merchant this resource belongs to.
 *   mode?: 'test'|'live', // Environment used for this resource or request.
 *   platform?: string, // Optional compatibility field for the operating system sent by released Flint CLI versions. Accepted and ignored.
 *   refresh_token: string, // The session's current refresh token. This request reads the session and doesn't rotate the token. An unknown, expired, or revoked token returns invalid_grant.
 *   sandbox_id?: string, // ID of the sandbox this resource belongs to.
 *   scope: string, // Required space-separated public API scope names. Only requested scopes approved in the browser are granted. Request the scopes the CLI needs from x-flint-cli-allowed-scopes. Unsupported scopes return invalid_scope.
 *   scope_mode?: 'additive'|'preserve', // Set to `additive` to ask for more scopes in the one context named by context_id. The approved scopes are added to the scopes the context already has, and the session's other contexts are kept. Set to `preserve` to review every context starting from its current permissions; scopes can be retained only in the same active context. Requires context_id.
 *   session_mode: 'contexts', // Required, and must be `contexts`. Unless scope_mode is `additive`, the contexts the user approves become the session's contexts: any other context is removed and its tokens stop working.
 * }
 * @phpstan-type OAuthRevokeRequest array{
 *   client_assertion?: string, // Signed RFC 7523 JWT for partner or ChatGPT client authentication. Send client_id and client_assertion_type, without HTTP Basic or client_secret.
 *   client_assertion_type?: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer', // Required with client_assertion for private_key_jwt authentication.
 *   client_id?: string, // Partner client ID for client_secret_post, or the registered ID for a CLI or assistant client.
 *   client_secret?: string, // Partner client secret for client_secret_post. Omit when using HTTP Basic; flint-cli never sends a secret.
 *   token: string, // Partner app token, or a CLI or assistant access or refresh token, to revoke.
 *   token_type_hint?: 'refresh_token'|'access_token', // Optional token lookup hint.
 * }
 * @phpstan-type OAuthTokenRequestAuthorizationCode array{
 *   client_assertion?: string, // Signed RFC 7523 JWT for partner or ChatGPT client authentication. Send client_id and client_assertion_type, without HTTP Basic or client_secret.
 *   client_assertion_type?: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer', // Required with client_assertion for private_key_jwt authentication.
 *   client_id?: string, // Partner app client ID when using client_secret_post. CLI and assistant clients send their registered client ID. Omit when HTTP Basic supplies the partner client ID. Forbidden for workload identity token exchange.
 *   client_secret?: string, // Partner app secret for client_secret_post. Omit when using HTTP Basic. flint-cli never sends a secret. Forbidden for workload identity token exchange.
 *   code: string, // Partner or assistant authorization code, required for authorization_code.
 *   code_verifier: string, // PKCE verifier for the S256 challenge, required for authorization_code.
 *   context_id?: string, // flint-cli only.
 *   device_code?: string, // flint-cli device code, required for the device_code grant.
 *   grant_type: 'authorization_code', // OAuth grant to exchange. Partner apps use client_credentials or authorization_code. Assistant clients use authorization_code or refresh_token. The Flint CLI uses device_code or refresh_token. Workload identities use token-exchange.
 *   merchant_id?: string, // Binds the minted partner app token to this merchant, for client_credentials. Omit for an app-level token that names the merchant in Flint-Merchant-Id on each request. Flint checks only the ID's format here.
 *   mode?: 'test'|'live', // Mode of the partner app token to mint, test or live. Required for client_credentials. Each token is for one mode.
 *   redirect_uri?: string, // The redirect URI the authorization request used, character for character. Required for an assistant code or a partner code from the consent screen. Omit it for a code from a merchant signup, which had no authorization request: a signup code sent with one, or a consent-screen code sent without one, returns invalid_grant.
 *   refresh_token?: string, // CLI or assistant refresh token, required for refresh_token. Partner apps don't receive refresh tokens; a partner client that sends this grant gets unauthorized_client.
 *   requested_token_type?: 'urn:ietf:params:oauth:token-type:access_token', // Optional requested credential type for token exchange. Only access tokens are supported.
 *   resource?: string, // The Flint MCP resource URL. Optional for assistant clients: when omitted, Flint uses the MCP URL. A trailing slash is accepted.
 *   scope?: string, // CLI, assistant, and workload tokens can request a subset of the authorized API scopes. Assistant refresh requests can include offline_access. Sending only offline_access keeps all approved API scopes. Partner apps omit this field. Partner app tokens carry each install's granted permissions, and client_credentials returns invalid_scope if scope is sent.
 *   subject_token?: string, // JWT from the workload identity's external issuer. Required for token exchange.
 *   subject_token_type?: 'urn:ietf:params:oauth:token-type:jwt'|'urn:ietf:params:oauth:token-type:id_token', // Format of subject_token. Required for token exchange.
 *   workload_identity_id?: string, // Configured workload identity to match against the verified subject token. Required for token exchange.
 * }
 * @phpstan-type OAuthTokenRequestClientCredentials array{
 *   client_assertion?: string, // Signed RFC 7523 JWT for partner or ChatGPT client authentication. Send client_id and client_assertion_type, without HTTP Basic or client_secret.
 *   client_assertion_type?: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer', // Required with client_assertion for private_key_jwt authentication.
 *   client_id?: string, // Partner app client ID when using client_secret_post. CLI and assistant clients send their registered client ID. Omit when HTTP Basic supplies the partner client ID. Forbidden for workload identity token exchange.
 *   client_secret?: string, // Partner app secret for client_secret_post. Omit when using HTTP Basic. flint-cli never sends a secret. Forbidden for workload identity token exchange.
 *   code?: string, // Partner or assistant authorization code, required for authorization_code.
 *   code_verifier?: string, // PKCE verifier for the S256 challenge, required for authorization_code.
 *   context_id?: string, // flint-cli only.
 *   device_code?: string, // flint-cli device code, required for the device_code grant.
 *   grant_type: 'client_credentials', // OAuth grant to exchange. Partner apps use client_credentials or authorization_code. Assistant clients use authorization_code or refresh_token. The Flint CLI uses device_code or refresh_token. Workload identities use token-exchange.
 *   merchant_id?: string, // Binds the minted partner app token to this merchant, for client_credentials. Omit for an app-level token that names the merchant in Flint-Merchant-Id on each request. Flint checks only the ID's format here.
 *   mode: 'test'|'live', // Mode of the partner app token to mint, test or live. Required for client_credentials. Each token is for one mode.
 *   redirect_uri?: string, // The redirect URI the authorization request used, character for character. Required for an assistant code or a partner code from the consent screen. Omit it for a code from a merchant signup, which had no authorization request: a signup code sent with one, or a consent-screen code sent without one, returns invalid_grant.
 *   refresh_token?: string, // CLI or assistant refresh token, required for refresh_token. Partner apps don't receive refresh tokens; a partner client that sends this grant gets unauthorized_client.
 *   requested_token_type?: 'urn:ietf:params:oauth:token-type:access_token', // Optional requested credential type for token exchange. Only access tokens are supported.
 *   resource?: string, // The Flint MCP resource URL. Optional for assistant clients: when omitted, Flint uses the MCP URL. A trailing slash is accepted.
 *   scope?: string, // CLI, assistant, and workload tokens can request a subset of the authorized API scopes. Assistant refresh requests can include offline_access. Sending only offline_access keeps all approved API scopes. Partner apps omit this field. Partner app tokens carry each install's granted permissions, and client_credentials returns invalid_scope if scope is sent.
 *   subject_token?: string, // JWT from the workload identity's external issuer. Required for token exchange.
 *   subject_token_type?: 'urn:ietf:params:oauth:token-type:jwt'|'urn:ietf:params:oauth:token-type:id_token', // Format of subject_token. Required for token exchange.
 *   workload_identity_id?: string, // Configured workload identity to match against the verified subject token. Required for token exchange.
 * }
 * @phpstan-type OAuthTokenRequestRefreshToken array{
 *   client_assertion?: string, // Signed RFC 7523 JWT for partner or ChatGPT client authentication. Send client_id and client_assertion_type, without HTTP Basic or client_secret.
 *   client_assertion_type?: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer', // Required with client_assertion for private_key_jwt authentication.
 *   client_id?: string, // Partner app client ID when using client_secret_post. CLI and assistant clients send their registered client ID. Omit when HTTP Basic supplies the partner client ID. Forbidden for workload identity token exchange.
 *   client_secret?: string, // Partner app secret for client_secret_post. Omit when using HTTP Basic. flint-cli never sends a secret. Forbidden for workload identity token exchange.
 *   code?: string, // Partner or assistant authorization code, required for authorization_code.
 *   code_verifier?: string, // PKCE verifier for the S256 challenge, required for authorization_code.
 *   context_id?: string, // flint-cli only.
 *   device_code?: string, // flint-cli device code, required for the device_code grant.
 *   grant_type: 'refresh_token', // OAuth grant to exchange. Partner apps use client_credentials or authorization_code. Assistant clients use authorization_code or refresh_token. The Flint CLI uses device_code or refresh_token. Workload identities use token-exchange.
 *   merchant_id?: string, // Binds the minted partner app token to this merchant, for client_credentials. Omit for an app-level token that names the merchant in Flint-Merchant-Id on each request. Flint checks only the ID's format here.
 *   mode?: 'test'|'live', // Mode of the partner app token to mint, test or live. Required for client_credentials. Each token is for one mode.
 *   redirect_uri?: string, // The redirect URI the authorization request used, character for character. Required for an assistant code or a partner code from the consent screen. Omit it for a code from a merchant signup, which had no authorization request: a signup code sent with one, or a consent-screen code sent without one, returns invalid_grant.
 *   refresh_token: string, // CLI or assistant refresh token, required for refresh_token. Partner apps don't receive refresh tokens; a partner client that sends this grant gets unauthorized_client.
 *   requested_token_type?: 'urn:ietf:params:oauth:token-type:access_token', // Optional requested credential type for token exchange. Only access tokens are supported.
 *   resource?: string, // The Flint MCP resource URL. Optional for assistant clients: when omitted, Flint uses the MCP URL. A trailing slash is accepted.
 *   scope?: string, // CLI, assistant, and workload tokens can request a subset of the authorized API scopes. Assistant refresh requests can include offline_access. Sending only offline_access keeps all approved API scopes. Partner apps omit this field. Partner app tokens carry each install's granted permissions, and client_credentials returns invalid_scope if scope is sent.
 *   subject_token?: string, // JWT from the workload identity's external issuer. Required for token exchange.
 *   subject_token_type?: 'urn:ietf:params:oauth:token-type:jwt'|'urn:ietf:params:oauth:token-type:id_token', // Format of subject_token. Required for token exchange.
 *   workload_identity_id?: string, // Configured workload identity to match against the verified subject token. Required for token exchange.
 * }
 * @phpstan-type OAuthTokenRequestDeviceCode array{
 *   client_assertion?: string, // Signed RFC 7523 JWT for partner or ChatGPT client authentication. Send client_id and client_assertion_type, without HTTP Basic or client_secret.
 *   client_assertion_type?: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer', // Required with client_assertion for private_key_jwt authentication.
 *   client_id?: string, // Partner app client ID when using client_secret_post. CLI and assistant clients send their registered client ID. Omit when HTTP Basic supplies the partner client ID. Forbidden for workload identity token exchange.
 *   client_secret?: string, // Partner app secret for client_secret_post. Omit when using HTTP Basic. flint-cli never sends a secret. Forbidden for workload identity token exchange.
 *   code?: string, // Partner or assistant authorization code, required for authorization_code.
 *   code_verifier?: string, // PKCE verifier for the S256 challenge, required for authorization_code.
 *   context_id?: string, // flint-cli only.
 *   device_code: string, // flint-cli device code, required for the device_code grant.
 *   grant_type: 'urn:ietf:params:oauth:grant-type:device_code', // OAuth grant to exchange. Partner apps use client_credentials or authorization_code. Assistant clients use authorization_code or refresh_token. The Flint CLI uses device_code or refresh_token. Workload identities use token-exchange.
 *   merchant_id?: string, // Binds the minted partner app token to this merchant, for client_credentials. Omit for an app-level token that names the merchant in Flint-Merchant-Id on each request. Flint checks only the ID's format here.
 *   mode?: 'test'|'live', // Mode of the partner app token to mint, test or live. Required for client_credentials. Each token is for one mode.
 *   redirect_uri?: string, // The redirect URI the authorization request used, character for character. Required for an assistant code or a partner code from the consent screen. Omit it for a code from a merchant signup, which had no authorization request: a signup code sent with one, or a consent-screen code sent without one, returns invalid_grant.
 *   refresh_token?: string, // CLI or assistant refresh token, required for refresh_token. Partner apps don't receive refresh tokens; a partner client that sends this grant gets unauthorized_client.
 *   requested_token_type?: 'urn:ietf:params:oauth:token-type:access_token', // Optional requested credential type for token exchange. Only access tokens are supported.
 *   resource?: string, // The Flint MCP resource URL. Optional for assistant clients: when omitted, Flint uses the MCP URL. A trailing slash is accepted.
 *   scope?: string, // CLI, assistant, and workload tokens can request a subset of the authorized API scopes. Assistant refresh requests can include offline_access. Sending only offline_access keeps all approved API scopes. Partner apps omit this field. Partner app tokens carry each install's granted permissions, and client_credentials returns invalid_scope if scope is sent.
 *   subject_token?: string, // JWT from the workload identity's external issuer. Required for token exchange.
 *   subject_token_type?: 'urn:ietf:params:oauth:token-type:jwt'|'urn:ietf:params:oauth:token-type:id_token', // Format of subject_token. Required for token exchange.
 *   workload_identity_id?: string, // Configured workload identity to match against the verified subject token. Required for token exchange.
 * }
 * @phpstan-type OAuthTokenRequestTokenExchange array{
 *   client_assertion?: string, // Signed RFC 7523 JWT for partner or ChatGPT client authentication. Send client_id and client_assertion_type, without HTTP Basic or client_secret.
 *   client_assertion_type?: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer', // Required with client_assertion for private_key_jwt authentication.
 *   client_id?: string, // Partner app client ID when using client_secret_post. CLI and assistant clients send their registered client ID. Omit when HTTP Basic supplies the partner client ID. Forbidden for workload identity token exchange.
 *   client_secret?: string, // Partner app secret for client_secret_post. Omit when using HTTP Basic. flint-cli never sends a secret. Forbidden for workload identity token exchange.
 *   code?: string, // Partner or assistant authorization code, required for authorization_code.
 *   code_verifier?: string, // PKCE verifier for the S256 challenge, required for authorization_code.
 *   context_id?: string, // flint-cli only.
 *   device_code?: string, // flint-cli device code, required for the device_code grant.
 *   grant_type: 'urn:ietf:params:oauth:grant-type:token-exchange', // OAuth grant to exchange. Partner apps use client_credentials or authorization_code. Assistant clients use authorization_code or refresh_token. The Flint CLI uses device_code or refresh_token. Workload identities use token-exchange.
 *   merchant_id?: string, // Binds the minted partner app token to this merchant, for client_credentials. Omit for an app-level token that names the merchant in Flint-Merchant-Id on each request. Flint checks only the ID's format here.
 *   mode?: 'test'|'live', // Mode of the partner app token to mint, test or live. Required for client_credentials. Each token is for one mode.
 *   redirect_uri?: string, // The redirect URI the authorization request used, character for character. Required for an assistant code or a partner code from the consent screen. Omit it for a code from a merchant signup, which had no authorization request: a signup code sent with one, or a consent-screen code sent without one, returns invalid_grant.
 *   refresh_token?: string, // CLI or assistant refresh token, required for refresh_token. Partner apps don't receive refresh tokens; a partner client that sends this grant gets unauthorized_client.
 *   requested_token_type?: 'urn:ietf:params:oauth:token-type:access_token', // Optional requested credential type for token exchange. Only access tokens are supported.
 *   resource?: string, // The Flint MCP resource URL. Optional for assistant clients: when omitted, Flint uses the MCP URL. A trailing slash is accepted.
 *   scope?: string, // CLI, assistant, and workload tokens can request a subset of the authorized API scopes. Assistant refresh requests can include offline_access. Sending only offline_access keeps all approved API scopes. Partner apps omit this field. Partner app tokens carry each install's granted permissions, and client_credentials returns invalid_scope if scope is sent.
 *   subject_token: string, // JWT from the workload identity's external issuer. Required for token exchange.
 *   subject_token_type: 'urn:ietf:params:oauth:token-type:jwt'|'urn:ietf:params:oauth:token-type:id_token', // Format of subject_token. Required for token exchange.
 *   workload_identity_id: string, // Configured workload identity to match against the verified subject token. Required for token exchange.
 * }
 * @phpstan-type OAuthTokenRequest OAuthTokenRequestAuthorizationCode|OAuthTokenRequestClientCredentials|OAuthTokenRequestRefreshToken|OAuthTokenRequestDeviceCode|OAuthTokenRequestTokenExchange
 */
final class Oauth extends \Flint\Core\Service
{
    /**
     * Authorize an OAuth client
     *
     * @param AuthorizeUrlParams $params
     */
    public function authorizeUrl(#[\SensitiveParameter] array $params): string
    {
        return $this->api->call('GET /v1/oauth/authorize', [], $params, null);
    }

    /**
     * Preview partner install
     *
     * @param PreviewPartnerInstallAuthorizationParams $params
     * @throws \Flint\FlintException
     */
    public function previewPartnerInstallAuthorization(#[\SensitiveParameter] array $params): \Flint\Model\PartnerAuthorizePreview
    {
        return $this->api->call('GET /v1/oauth/authorize/preview', [], $params, null);
    }

    /**
     * List authorized CLI contexts
     *
     * @param CLIContextsRequest $params
     * @throws \Flint\FlintException
     */
    public function listCLIContexts(#[\SensitiveParameter] array $params): \Flint\Model\CLIContextsResponse
    {
        return $this->api->call('POST /v1/oauth/contexts', [], $params, null);
    }

    /**
     * Start CLI browser login
     *
     * @param CLIDeviceRequest $params
     * @throws \Flint\FlintException
     */
    public function authorizeCLIDevice(#[\SensitiveParameter] array $params): \Flint\Model\CLIDeviceResponse
    {
        return $this->api->call('POST /v1/oauth/device/authorize', [], $params, null);
    }

    /**
     * Review CLI session consent
     *
     * @param CLIReauthorizeRequest $params
     * @throws \Flint\FlintException
     */
    public function reauthorizeCLIDevice(#[\SensitiveParameter] array $params): \Flint\Model\CLIDeviceResponse
    {
        return $this->api->call('POST /v1/oauth/device/reauthorize', [], $params, null);
    }

    /**
     * Revoke an OAuth token
     *
     * @param OAuthRevokeRequest $params
     * @throws \Flint\FlintException
     */
    public function revokeToken(#[\SensitiveParameter] array $params): \Flint\Response
    {
        return $this->api->call('POST /v1/oauth/revoke', [], $params, null);
    }

    /**
     * Exchange an OAuth token
     *
     * @param OAuthTokenRequest $params
     * @throws \Flint\FlintException
     */
    public function exchangeToken(#[\SensitiveParameter] array $params): \Flint\Model\OAuthTokenResponse
    {
        return $this->api->call('POST /v1/oauth/token', [], $params, null);
    }
}
