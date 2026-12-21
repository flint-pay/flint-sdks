<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<string> $capabilities
 * @property-read string $customer_id
 * @property-read int $expires_in_seconds
 * @property-read int $refresh_expires_in_seconds
 * @property-read list<string> $scopes
 * Presence-aware input; omitted fields throw when accessed. */
final class CreateCustomerSessionRequestInput extends Model {
    /** @param array{'capabilities'?: list<string>, 'customer_id': string, 'expires_in_seconds'?: int, 'refresh_expires_in_seconds'?: int, 'scopes'?: list<string>}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateCustomerSessionRequestInput')); }
    /** Operation capabilities granted to this session. Omit for full access; an empty list grants no operations except self-revocation. Refresh preserves this list. uniqueItems: true. [] enum: "account.read", "account.manage", "account.delete", "orders.read", "returns.read", "returns.create", "subscriptions.read", "subscriptions.manage", "payments.create", "payment_methods.read", "payment_methods.manage", "addresses.read", "addresses.manage", "gift_cards.read", "gift_cards.manage", "license_keys.read", "license_keys.manage". [] (Value): string.  Value enum: "account.read", "account.manage", "account.delete", "orders.read", "returns.read", "returns.create", "subscriptions.read", "subscriptions.manage", "payments.create", "payment_methods.read", "payment_methods.manage", "addresses.read", "addresses.manage", "gift_cards.read", "gift_cards.manage", "license_keys.read", "license_keys.manage".
     * @return list<string>
     * @throws SdkError When capabilities is omitted; use hasCapabilities() or valueOrDefault().
     */
    public function getCapabilities(): array { return $this->get('capabilities'); }
    public function hasCapabilities(): bool { return $this->has('capabilities'); }
    /** ID of the customer the session acts as. Calls made with the session's secret see only this customer's data. minLength: 1. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * @return string
     * @throws SdkError When customer_id is omitted; use hasCustomerId() or valueOrDefault().
     */
    public function getCustomerId(): string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** How long the secret authenticates account calls, in seconds. Defaults to 3600 (one hour). Refreshing issues a new secret with a new window. Format: int64. minimum: 300. maximum: 86400.
     * @return int
     * @throws SdkError When expires_in_seconds is omitted; use hasExpiresInSeconds() or valueOrDefault().
     */
    public function getExpiresInSeconds(): int { return $this->get('expires_in_seconds'); }
    public function hasExpiresInSeconds(): bool { return $this->has('expires_in_seconds'); }
    /** How long the refresh token can be exchanged for a new secret, in seconds. Defaults to 604800 (seven days). Format: int64. minimum: 3600. maximum: 2592000.
     * @return int
     * @throws SdkError When refresh_expires_in_seconds is omitted; use hasRefreshExpiresInSeconds() or valueOrDefault().
     */
    public function getRefreshExpiresInSeconds(): int { return $this->get('refresh_expires_in_seconds'); }
    public function hasRefreshExpiresInSeconds(): bool { return $this->has('refresh_expires_in_seconds'); }
    /** Operation capabilities granted to this session. Omit for full access; an empty list grants no operations except self-revocation. Refresh preserves this list. uniqueItems: true. [] enum: "account.read", "account.manage", "account.delete", "orders.read", "returns.read", "returns.create", "subscriptions.read", "subscriptions.manage", "payments.create", "payment_methods.read", "payment_methods.manage", "addresses.read", "addresses.manage", "gift_cards.read", "gift_cards.manage", "license_keys.read", "license_keys.manage". [] (Value): string.  Value enum: "account.read", "account.manage", "account.delete", "orders.read", "returns.read", "returns.create", "subscriptions.read", "subscriptions.manage", "payments.create", "payment_methods.read", "payment_methods.manage", "addresses.read", "addresses.manage", "gift_cards.read", "gift_cards.manage", "license_keys.read", "license_keys.manage".
     * @return list<string>
     * @throws SdkError When scopes is omitted; use hasScopes() or valueOrDefault().
     */
    public function getScopes(): array { return $this->get('scopes'); }
    public function hasScopes(): bool { return $this->has('scopes'); }
}
