<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool|null $accepts_marketing
 * @property-read string|null $company_name
 * @property-read string|null $email
 * @property-read bool|null $is_email_cleared
 * @property-read bool|null $is_phone_cleared
 * @property-read string|null $phone
 * @property-read string|null $updated_at
 * Presence-aware response; omitted optional fields return null. */
final class CheckoutBuyerContactPreviousAttributes extends Model {
    /** @param array{'accepts_marketing'?: mixed, 'company_name'?: mixed, 'email'?: mixed, 'is_email_cleared'?: mixed, 'is_phone_cleared'?: mixed, 'phone'?: mixed, 'updated_at'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutBuyerContactPreviousAttributes')); }
    /** Whether the buyer opted into marketing during checkout. On an order, this is the choice recorded when payment started. An omitted value in an older response means false. anyOf[1] (Value): boolean. Whether the buyer opted into marketing during checkout. On an order, this is the choice recorded when payment started. An omitted value in an older response means false. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getAcceptsMarketing(): bool|null { return $this->get('accepts_marketing'); }
    public function hasAcceptsMarketing(): bool { return $this->has('accepts_marketing'); }
    /** Company name saved in checkout or recorded when payment started. Null when no company name was saved. Older stored responses may omit it. anyOf[1] (Value): string. Company name saved in checkout or recorded when payment started. Null when no company name was saved. Older stored responses may omit it. maxLength: 255. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCompanyName(): string|null { return $this->get('company_name'); }
    public function hasCompanyName(): bool { return $this->has('company_name'); }
    /** Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. anyOf[1] (Value): string. Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. Format: email. maxLength: 255. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getEmail(): string|null { return $this->get('email'); }
    public function hasEmail(): bool { return $this->has('email'); }
    /** True when the buyer explicitly cleared the email, including before entering one. Saving an email resets it to false. Do not restore a prefilled email while true. anyOf[1] (Value): boolean. True when the buyer explicitly cleared the email, including before entering one. Saving an email resets it to false. Do not restore a prefilled email while true. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getIsEmailCleared(): bool|null { return $this->get('is_email_cleared'); }
    public function hasIsEmailCleared(): bool { return $this->has('is_email_cleared'); }
    /** True when the buyer explicitly cleared the phone, including before entering one. Saving a phone resets it to false. Do not restore a prefilled phone while true. anyOf[1] (Value): boolean. True when the buyer explicitly cleared the phone, including before entering one. Saving a phone resets it to false. Do not restore a prefilled phone while true. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getIsPhoneCleared(): bool|null { return $this->get('is_phone_cleared'); }
    public function hasIsPhoneCleared(): bool { return $this->has('is_phone_cleared'); }
    /** Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear. anyOf[1] (Value): string. Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear. pattern: ^\+[1-9][0-9]{1,14}$. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getPhone(): string|null { return $this->get('phone'); }
    public function hasPhone(): bool { return $this->has('phone'); }
    /** When the buyer last changed the saved checkout contact. Omitted on order buyer contact. anyOf[1] (Value): string. When the buyer last changed the saved checkout contact. Omitted on order buyer contact. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getUpdatedAt(): string|null { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
}
