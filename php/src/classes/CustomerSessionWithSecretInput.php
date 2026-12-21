<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<string> $capabilities
 * @property-read string|\DateTimeInterface $created_at
 * @property-read string $customer_id
 * @property-read string $customer_session_id
 * @property-read string|\DateTimeInterface $expires_at
 * @property-read string|\DateTimeInterface $refresh_token_expires_at
 * @property-read string|\DateTimeInterface $revoked_at
 * @property-read list<string> $scopes
 * @property-read string $status
 * @property-read list<string> $supported_actions
 * @property-read string $refresh_token
 * @property-read string $secret
 * Presence-aware input; omitted fields throw when accessed. */
final class CustomerSessionWithSecretInput extends Model {
    /** @param array{'capabilities'?: list<string>, 'created_at': string|\DateTimeInterface, 'customer_id': string, 'customer_session_id': string, 'expires_at': string|\DateTimeInterface, 'refresh_token_expires_at': string|\DateTimeInterface, 'revoked_at'?: string|\DateTimeInterface, 'scopes'?: list<string>, 'status': string, 'supported_actions': list<string>, 'refresh_token'?: string, 'secret'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomerSessionWithSecretInput')); }
    /** Granted operation capabilities. Default sessions report the full capability catalog. Refresh never widens an explicit grant. [] (Value): string.
     * @return list<string>
     * @throws SdkError When capabilities is omitted; use hasCapabilities() or valueOrDefault().
     */
    public function getCapabilities(): array { return $this->get('capabilities'); }
    public function hasCapabilities(): bool { return $this->has('capabilities'); }
    /** When the session was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): string|\DateTimeInterface { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** ID of the customer the session acts as. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * @return string
     * @throws SdkError When customer_id is omitted; use hasCustomerId() or valueOrDefault().
     */
    public function getCustomerId(): string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** ID of this session. Use it to tell sessions apart; it is not a credential. Example: "cses_01KEZF7C00FBVRP25FZTW7KWZV".
     * @return string
     * @throws SdkError When customer_session_id is omitted; use hasCustomerSessionId() or valueOrDefault().
     */
    public function getCustomerSessionId(): string { return $this->get('customer_session_id'); }
    public function hasCustomerSessionId(): bool { return $this->has('customer_session_id'); }
    /** When the current secret stops authenticating account calls. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When expires_at is omitted; use hasExpiresAt() or valueOrDefault().
     */
    public function getExpiresAt(): string|\DateTimeInterface { return $this->get('expires_at'); }
    public function hasExpiresAt(): bool { return $this->has('expires_at'); }
    /** When the refresh token expires. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When refresh_token_expires_at is omitted; use hasRefreshTokenExpiresAt() or valueOrDefault().
     */
    public function getRefreshTokenExpiresAt(): string|\DateTimeInterface { return $this->get('refresh_token_expires_at'); }
    public function hasRefreshTokenExpiresAt(): bool { return $this->has('refresh_token_expires_at'); }
    /** When the session was first revoked. Present exactly when status is revoked. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When revoked_at is omitted; use hasRevokedAt() or valueOrDefault().
     */
    public function getRevokedAt(): string|\DateTimeInterface { return $this->get('revoked_at'); }
    public function hasRevokedAt(): bool { return $this->has('revoked_at'); }
    /** Granted operation scopes. Default sessions report the full scope catalog. Refresh never widens an explicit grant. uniqueItems: true. [] enum: "account.read", "account.manage", "account.delete", "orders.read", "returns.read", "returns.create", "subscriptions.read", "subscriptions.manage", "payments.create", "payment_methods.read", "payment_methods.manage", "addresses.read", "addresses.manage", "gift_cards.read", "gift_cards.manage", "license_keys.read", "license_keys.manage". [] (Value): string.  Value enum: "account.read", "account.manage", "account.delete", "orders.read", "returns.read", "returns.create", "subscriptions.read", "subscriptions.manage", "payments.create", "payment_methods.read", "payment_methods.manage", "addresses.read", "addresses.manage", "gift_cards.read", "gift_cards.manage", "license_keys.read", "license_keys.manage".
     * @return list<string>
     * @throws SdkError When scopes is omitted; use hasScopes() or valueOrDefault().
     */
    public function getScopes(): array { return $this->get('scopes'); }
    public function hasScopes(): bool { return $this->has('scopes'); }
    /** active means the session can be refreshed and its secret works until expires_at; revoked means none of its credentials work. Value enum: "active", "revoked".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains revoke for active and revoked sessions because repeating a revocation succeeds. [] enum: "revoke". [] (Value): string.  Value enum: "revoke".
     * @return list<string>
     * @throws SdkError When supported_actions is omitted; use hasSupportedActions() or valueOrDefault().
     */
    public function getSupportedActions(): array { return $this->get('supported_actions'); }
    public function hasSupportedActions(): bool { return $this->has('supported_actions'); }
    /** Single-use refresh token. Returned only on create and refresh; retry rotation with the same Idempotency-Key. Returned only to the credential that created it, and omitted when another credential replays the request.
     * @return string
     * @throws SdkError When refresh_token is omitted; use hasRefreshToken() or valueOrDefault().
     */
    public function getRefreshToken(): string { return $this->get('refresh_token'); }
    public function hasRefreshToken(): bool { return $this->has('refresh_token'); }
    /** Current server-held customer session secret. Returned only on create and refresh. Returned only to the credential that created it, and omitted when another credential replays the request.
     * @return string
     * @throws SdkError When secret is omitted; use hasSecret() or valueOrDefault().
     */
    public function getSecret(): string { return $this->get('secret'); }
    public function hasSecret(): bool { return $this->has('secret'); }
}
