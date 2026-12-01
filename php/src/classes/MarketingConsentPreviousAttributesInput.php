<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $checkout_session_id
 * @property-read string|null $consent_text
 * @property-read string|null $email
 * @property-read string|\DateTimeInterface|null $granted_at
 * @property-read string|null $source
 * @property-read string|null $status
 * @property-read string|null $withdrawal_source
 * @property-read string|\DateTimeInterface|null $withdrawn_at
 * Presence-aware input; omitted fields throw when accessed. */
final class MarketingConsentPreviousAttributesInput extends Model {
    /** @param array{'checkout_session_id'?: string|null, 'consent_text'?: string|null, 'email'?: string|null, 'granted_at'?: string|\DateTimeInterface|null, 'source'?: string|null, 'status'?: string|null, 'withdrawal_source'?: string|null, 'withdrawn_at'?: string|\DateTimeInterface|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MarketingConsentPreviousAttributesInput')); }
    /** The session where the buyer opted in. Present for checkout grants. anyOf[1] (Value): string. The session where the buyer opted in. Present for checkout grants. Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When checkout_session_id is omitted; use hasCheckoutSessionId() or valueOrDefault().
     */
    public function getCheckoutSessionId(): mixed { return $this->get('checkout_session_id'); }
    public function hasCheckoutSessionId(): bool { return $this->has('checkout_session_id'); }
    /** The words the buyer agreed to. anyOf[1] (Value): string. The words the buyer agreed to. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When consent_text is omitted; use hasConsentText() or valueOrDefault().
     */
    public function getConsentText(): mixed { return $this->get('consent_text'); }
    public function hasConsentText(): bool { return $this->has('consent_text'); }
    /** The address covered by this grant. Later changes to the customer's address leave this value unchanged. anyOf[1] (Value): string. The address covered by this grant. Later changes to the customer's address leave this value unchanged. Format: email. Example: "buyer@example.com". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When email is omitted; use hasEmail() or valueOrDefault().
     */
    public function getEmail(): mixed { return $this->get('email'); }
    public function hasEmail(): bool { return $this->has('email'); }
    /** When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. anyOf[1] (Value): string. When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     * @return string|\DateTimeInterface|null
     * @throws SdkError When granted_at is omitted; use hasGrantedAt() or valueOrDefault().
     */
    public function getGrantedAt(): mixed { return $this->get('granted_at'); }
    public function hasGrantedAt(): bool { return $this->has('granted_at'); }
    /** Where the consent was collected. Value enum: "checkout", "merchant". anyOf[1] (Value): string. Where the consent was collected. Value enum: "checkout", "merchant". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When source is omitted; use hasSource() or valueOrDefault().
     */
    public function getSource(): mixed { return $this->get('source'); }
    public function hasSource(): bool { return $this->has('source'); }
    /** Send marketing email only while this is granted. Value enum: "granted", "withdrawn". anyOf[1] (Value): string. Send marketing email only while this is granted. Value enum: "granted", "withdrawn". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): mixed { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Who withdrew this grant. Present after withdrawal. Value enum: "buyer", "merchant". anyOf[1] (Value): string. Who withdrew this grant. Present after withdrawal. Value enum: "buyer", "merchant". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When withdrawal_source is omitted; use hasWithdrawalSource() or valueOrDefault().
     */
    public function getWithdrawalSource(): mixed { return $this->get('withdrawal_source'); }
    public function hasWithdrawalSource(): bool { return $this->has('withdrawal_source'); }
    /** When the buyer or merchant withdrew this grant. Present after withdrawal. anyOf[1] (Value): string. When the buyer or merchant withdrew this grant. Present after withdrawal. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     * @return string|\DateTimeInterface|null
     * @throws SdkError When withdrawn_at is omitted; use hasWithdrawnAt() or valueOrDefault().
     */
    public function getWithdrawnAt(): mixed { return $this->get('withdrawn_at'); }
    public function hasWithdrawnAt(): bool { return $this->has('withdrawn_at'); }
}
