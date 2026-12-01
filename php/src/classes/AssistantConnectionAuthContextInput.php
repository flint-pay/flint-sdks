<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $access
 * @property-read string $auth_type
 * @property-read string $client_id
 * @property-read string $client_name
 * @property-read string $merchant_id
 * @property-read string $mode
 * @property-read string $oauth_grant_id
 * @property-read string $oauth_session_id
 * @property-read string $sandbox_id
 * @property-read list<string> $scopes
 * @property-read string $user_id
 * Presence-aware input; omitted fields throw when accessed. */
final class AssistantConnectionAuthContextInput extends Model {
    /** @param array{'access': string, 'auth_type': string, 'client_id': string, 'client_name': string, 'merchant_id': string, 'mode': string, 'oauth_grant_id': string, 'oauth_session_id': string, 'sandbox_id'?: string, 'scopes': list<string>, 'user_id': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('AssistantConnectionAuthContextInput')); }
    /** Access level; scoped tokens always have restricted access. Value enum: "restricted".
     * @return string
     * @throws SdkError When access is omitted; use hasAccess() or valueOrDefault().
     */
    public function getAccess(): string { return $this->get('access'); }
    public function hasAccess(): bool { return $this->has('access'); }
    /** Credential type that selects this object's fields. Value enum: "assistant_connection".
     * @return string
     * @throws SdkError When auth_type is omitted; use hasAuthType() or valueOrDefault().
     */
    public function getAuthType(): string { return $this->get('auth_type'); }
    public function hasAuthType(): bool { return $this->has('auth_type'); }
    /** Registered OAuth client ID for the assistant. Example: "https://claude.ai/oauth/mcp-oauth-client-metadata".
     * @return string
     * @throws SdkError When client_id is omitted; use hasClientId() or valueOrDefault().
     */
    public function getClientId(): string { return $this->get('client_id'); }
    public function hasClientId(): bool { return $this->has('client_id'); }
    /** Flint’s display name for the assistant.
     * @return string
     * @throws SdkError When client_name is omitted; use hasClientName() or valueOrDefault().
     */
    public function getClientName(): string { return $this->get('client_name'); }
    public function hasClientName(): bool { return $this->has('client_name'); }
    /** Merchant the credential acts for. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * @return string
     * @throws SdkError When merchant_id is omitted; use hasMerchantId() or valueOrDefault().
     */
    public function getMerchantId(): string { return $this->get('merchant_id'); }
    public function hasMerchantId(): bool { return $this->has('merchant_id'); }
    /** Whether the credential acts in test or live mode. Value enum: "test", "live".
     * @return string
     * @throws SdkError When mode is omitted; use hasMode() or valueOrDefault().
     */
    public function getMode(): string { return $this->get('mode'); }
    public function hasMode(): bool { return $this->has('mode'); }
    /** ID of the authorization grant backing the CLI login or assistant connection. Example: "clg_01KEZF7C00F8Q8XM1TZ6Y1GB31".
     * @return string
     * @throws SdkError When oauth_grant_id is omitted; use hasOauthGrantId() or valueOrDefault().
     */
    public function getOauthGrantId(): string { return $this->get('oauth_grant_id'); }
    public function hasOauthGrantId(): bool { return $this->has('oauth_grant_id'); }
    /** Stable ID of the CLI session or assistant connection. It matches oauth_session_id in the token response. Example: "session_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa".
     * @return string
     * @throws SdkError When oauth_session_id is omitted; use hasOauthSessionId() or valueOrDefault().
     */
    public function getOauthSessionId(): string { return $this->get('oauth_session_id'); }
    public function hasOauthSessionId(): bool { return $this->has('oauth_session_id'); }
    /** Sandbox the credential is bound to, present only in test mode. Example: "test_01KEZF7C00JC77HTMTB2XHNPE0".
     * @return string
     * @throws SdkError When sandbox_id is omitted; use hasSandboxId() or valueOrDefault().
     */
    public function getSandboxId(): string { return $this->get('sandbox_id'); }
    public function hasSandboxId(): bool { return $this->has('sandbox_id'); }
    /** Current granted API scopes, resolved at request time for full and read_only keys. [] (Value): string.
     * @return list<string>
     * @throws SdkError When scopes is omitted; use hasScopes() or valueOrDefault().
     */
    public function getScopes(): array { return $this->get('scopes'); }
    public function hasScopes(): bool { return $this->has('scopes'); }
    /** User the session acts for. Example: "usr_01KEZF7C00YC8757ZYP9727JM0".
     * @return string
     * @throws SdkError When user_id is omitted; use hasUserId() or valueOrDefault().
     */
    public function getUserId(): string { return $this->get('user_id'); }
    public function hasUserId(): bool { return $this->has('user_id'); }
}
