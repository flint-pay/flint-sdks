<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $checkout_session_id
 * @property-read string|null $consent_text
 * @property-read string|null $email
 * @property-read string|null $granted_at
 * @property-read string|null $source
 * @property-read string|null $status
 * @property-read string|null $withdrawal_source
 * @property-read string|null $withdrawn_at
 * Presence-aware response; omitted optional fields return null. */
final class MarketingConsentPreviousAttributes extends Model {
    /** @param array{'checkout_session_id'?: mixed, 'consent_text'?: mixed, 'email'?: mixed, 'granted_at'?: mixed, 'source'?: mixed, 'status'?: mixed, 'withdrawal_source'?: mixed, 'withdrawn_at'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MarketingConsentPreviousAttributes')); }
    /** The session where the buyer opted in. Present for checkout grants. anyOf[1] (Value): string. The session where the buyer opted in. Present for checkout grants. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCheckoutSessionId(): string|null { return $this->get('checkout_session_id'); }
    public function hasCheckoutSessionId(): bool { return $this->has('checkout_session_id'); }
    /** The words the buyer agreed to. anyOf[1] (Value): string. The words the buyer agreed to. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getConsentText(): string|null { return $this->get('consent_text'); }
    public function hasConsentText(): bool { return $this->has('consent_text'); }
    /** The address covered by this grant. Later changes to the customer's address leave this value unchanged. anyOf[1] (Value): string. The address covered by this grant. Later changes to the customer's address leave this value unchanged. Format: email. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getEmail(): string|null { return $this->get('email'); }
    public function hasEmail(): bool { return $this->has('email'); }
    /** When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. anyOf[1] (Value): string. When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getGrantedAt(): string|null { return $this->get('granted_at'); }
    public function hasGrantedAt(): bool { return $this->has('granted_at'); }
    /** Where the consent was collected. Value enum: "checkout", "merchant". anyOf[1] (Value): string. Where the consent was collected. Value enum: "checkout", "merchant". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getSource(): string|null { return $this->get('source'); }
    public function hasSource(): bool { return $this->has('source'); }
    /** Send marketing email only while this is granted. Value enum: "granted", "withdrawn". anyOf[1] (Value): string. Send marketing email only while this is granted. Value enum: "granted", "withdrawn". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getStatus(): string|null { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Who withdrew this grant. Present after withdrawal. Value enum: "buyer", "merchant". anyOf[1] (Value): string. Who withdrew this grant. Present after withdrawal. Value enum: "buyer", "merchant". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getWithdrawalSource(): string|null { return $this->get('withdrawal_source'); }
    public function hasWithdrawalSource(): bool { return $this->has('withdrawal_source'); }
    /** When the buyer or merchant withdrew this grant. Present after withdrawal. anyOf[1] (Value): string. When the buyer or merchant withdrew this grant. Present after withdrawal. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getWithdrawnAt(): string|null { return $this->get('withdrawn_at'); }
    public function hasWithdrawnAt(): bool { return $this->has('withdrawn_at'); }
}
