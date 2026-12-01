<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $checkout_session_id
 * @property-read string $consent_text
 * @property-read string $email
 * @property-read string|\DateTimeInterface $granted_at
 * @property-read string $source
 * @property-read string $status
 * @property-read string $withdrawal_source
 * @property-read string|\DateTimeInterface $withdrawn_at
 * Presence-aware input; omitted fields throw when accessed. */
final class MarketingConsentInput extends Model {
    /** @param array{'checkout_session_id'?: string, 'consent_text': string, 'email': string, 'granted_at': string|\DateTimeInterface, 'source': string, 'status': string, 'withdrawal_source'?: string, 'withdrawn_at'?: string|\DateTimeInterface, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MarketingConsentInput')); }
    /** The session where the buyer opted in. Present for checkout grants. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     * @return string
     * @throws SdkError When checkout_session_id is omitted; use hasCheckoutSessionId() or valueOrDefault().
     */
    public function getCheckoutSessionId(): string { return $this->get('checkout_session_id'); }
    public function hasCheckoutSessionId(): bool { return $this->has('checkout_session_id'); }
    /** The words the buyer agreed to.
     * @return string
     * @throws SdkError When consent_text is omitted; use hasConsentText() or valueOrDefault().
     */
    public function getConsentText(): string { return $this->get('consent_text'); }
    public function hasConsentText(): bool { return $this->has('consent_text'); }
    /** The address covered by this grant. Later changes to the customer's address leave this value unchanged. Format: email. Example: "buyer@example.com".
     * @return string
     * @throws SdkError When email is omitted; use hasEmail() or valueOrDefault().
     */
    public function getEmail(): string { return $this->get('email'); }
    public function hasEmail(): bool { return $this->has('email'); }
    /** When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When granted_at is omitted; use hasGrantedAt() or valueOrDefault().
     */
    public function getGrantedAt(): string|\DateTimeInterface { return $this->get('granted_at'); }
    public function hasGrantedAt(): bool { return $this->has('granted_at'); }
    /** Where the consent was collected. Value enum: "checkout", "merchant".
     * @return string
     * @throws SdkError When source is omitted; use hasSource() or valueOrDefault().
     */
    public function getSource(): string { return $this->get('source'); }
    public function hasSource(): bool { return $this->has('source'); }
    /** Send marketing email only while this is granted. Value enum: "granted", "withdrawn".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Who withdrew this grant. Present after withdrawal. Value enum: "buyer", "merchant".
     * @return string
     * @throws SdkError When withdrawal_source is omitted; use hasWithdrawalSource() or valueOrDefault().
     */
    public function getWithdrawalSource(): string { return $this->get('withdrawal_source'); }
    public function hasWithdrawalSource(): bool { return $this->has('withdrawal_source'); }
    /** When the buyer or merchant withdrew this grant. Present after withdrawal. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When withdrawn_at is omitted; use hasWithdrawnAt() or valueOrDefault().
     */
    public function getWithdrawnAt(): string|\DateTimeInterface { return $this->get('withdrawn_at'); }
    public function hasWithdrawnAt(): bool { return $this->has('withdrawn_at'); }
}
