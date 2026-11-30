<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?string $checkout_session_id
 * @property-read string $consent_text
 * @property-read string $email
 * @property-read string $granted_at
 * @property-read string $source
 * @property-read string $status
 * @property-read ?string $withdrawal_source
 * @property-read ?string $withdrawn_at
 * Presence-aware response; omitted optional fields return null. */
final class MarketingConsent extends Model {
    /** @param array{'checkout_session_id'?: string, 'consent_text': string, 'email': string, 'granted_at': string, 'source': string, 'status': string, 'withdrawal_source'?: string, 'withdrawn_at'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MarketingConsent')); }
    /** The session where the buyer opted in. Present for checkout grants.
     * @return ?string
     */
    public function getCheckoutSessionId(): ?string { return $this->get('checkout_session_id'); }
    public function hasCheckoutSessionId(): bool { return $this->has('checkout_session_id'); }
    /** The words the buyer agreed to.
     * @return string
     */
    public function getConsentText(): string { return $this->get('consent_text'); }
    public function hasConsentText(): bool { return $this->has('consent_text'); }
    /** The address covered by this grant. Later changes to the customer's address leave this value unchanged. Format: email.
     * @return string
     */
    public function getEmail(): string { return $this->get('email'); }
    public function hasEmail(): bool { return $this->has('email'); }
    /** When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. Format: date-time.
     * @return string
     */
    public function getGrantedAt(): string { return $this->get('granted_at'); }
    public function hasGrantedAt(): bool { return $this->has('granted_at'); }
    /** Where the consent was collected. Value enum: "checkout", "merchant".
     * @return string
     */
    public function getSource(): string { return $this->get('source'); }
    public function hasSource(): bool { return $this->has('source'); }
    /** Send marketing email only while this is granted. Value enum: "granted", "withdrawn".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Who withdrew this grant. Present after withdrawal. Value enum: "buyer", "merchant".
     * @return ?string
     */
    public function getWithdrawalSource(): ?string { return $this->get('withdrawal_source'); }
    public function hasWithdrawalSource(): bool { return $this->has('withdrawal_source'); }
    /** When the buyer or merchant withdrew this grant. Present after withdrawal. Format: date-time.
     * @return ?string
     */
    public function getWithdrawnAt(): ?string { return $this->get('withdrawn_at'); }
    public function hasWithdrawnAt(): bool { return $this->has('withdrawn_at'); }
}
