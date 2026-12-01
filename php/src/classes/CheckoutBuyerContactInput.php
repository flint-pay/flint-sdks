<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $accepts_marketing
 * @property-read string|null $company_name
 * @property-read string|null $email
 * @property-read bool $is_email_cleared
 * @property-read bool $is_phone_cleared
 * @property-read string|null $phone
 * @property-read string|\DateTimeInterface $updated_at
 * Presence-aware input; omitted fields throw when accessed. */
final class CheckoutBuyerContactInput extends Model {
    /** @param array{'accepts_marketing'?: bool, 'company_name'?: string|null, 'email': string|null, 'is_email_cleared': bool, 'is_phone_cleared': bool, 'phone': string|null, 'updated_at'?: string|\DateTimeInterface, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutBuyerContactInput')); }
    /** Whether the buyer opted into marketing during checkout. On an order, this is the choice recorded when payment started. An omitted value in an older response means false.
     * @return bool
     * @throws SdkError When accepts_marketing is omitted; use hasAcceptsMarketing() or valueOrDefault().
     */
    public function getAcceptsMarketing(): bool { return $this->get('accepts_marketing'); }
    public function hasAcceptsMarketing(): bool { return $this->has('accepts_marketing'); }
    /** Company name saved in checkout or recorded when payment started. Null when no company name was saved. Older stored responses may omit it. maxLength: 255.
     * @return string|null
     * @throws SdkError When company_name is omitted; use hasCompanyName() or valueOrDefault().
     */
    public function getCompanyName(): string|null { return $this->get('company_name'); }
    public function hasCompanyName(): bool { return $this->has('company_name'); }
    /** Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. Format: email. maxLength: 255. Example: "buyer@example.com".
     * @return string|null
     * @throws SdkError When email is omitted; use hasEmail() or valueOrDefault().
     */
    public function getEmail(): string|null { return $this->get('email'); }
    public function hasEmail(): bool { return $this->has('email'); }
    /** True when the buyer explicitly cleared the email, including before entering one. Saving an email resets it to false. Do not restore a prefilled email while true.
     * @return bool
     * @throws SdkError When is_email_cleared is omitted; use hasIsEmailCleared() or valueOrDefault().
     */
    public function getIsEmailCleared(): bool { return $this->get('is_email_cleared'); }
    public function hasIsEmailCleared(): bool { return $this->has('is_email_cleared'); }
    /** True when the buyer explicitly cleared the phone, including before entering one. Saving a phone resets it to false. Do not restore a prefilled phone while true.
     * @return bool
     * @throws SdkError When is_phone_cleared is omitted; use hasIsPhoneCleared() or valueOrDefault().
     */
    public function getIsPhoneCleared(): bool { return $this->get('is_phone_cleared'); }
    public function hasIsPhoneCleared(): bool { return $this->has('is_phone_cleared'); }
    /** Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear. pattern: ^\+[1-9][0-9]{1,14}$.
     * @return string|null
     * @throws SdkError When phone is omitted; use hasPhone() or valueOrDefault().
     */
    public function getPhone(): string|null { return $this->get('phone'); }
    public function hasPhone(): bool { return $this->has('phone'); }
    /** When the buyer last changed the saved checkout contact. Omitted on order buyer contact. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When updated_at is omitted; use hasUpdatedAt() or valueOrDefault().
     */
    public function getUpdatedAt(): string|\DateTimeInterface { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
}
