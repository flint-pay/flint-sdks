<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $accepts_marketing
 * @property-read string|null $company_name
 * @property-read string|null $email
 * @property-read string|null $phone
 * Presence-aware input; omitted fields throw when accessed. */
final class CheckoutSessionBuyerContactRequestInput extends Model {
    /** @param array{'accepts_marketing'?: bool, 'company_name'?: string|null, 'email'?: string|null, 'phone'?: string|null}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutSessionBuyerContactRequestInput')); }
    /** Whether the buyer checked the marketing box. Sending true requires an enabled marketing opt-in on this session.
     * @return bool
     * @throws SdkError When accepts_marketing is omitted; use hasAcceptsMarketing() or valueOrDefault().
     */
    public function getAcceptsMarketing(): bool { return $this->get('accepts_marketing'); }
    public function hasAcceptsMarketing(): bool { return $this->has('accepts_marketing'); }
    /** Company name the buyer supplies. Send null to clear it. Accepted only when this session collects a company name. minLength: 1. maxLength: 255.
     * @return string|null
     * @throws SdkError When company_name is omitted; use hasCompanyName() or valueOrDefault().
     */
    public function getCompanyName(): string|null { return $this->get('company_name'); }
    public function hasCompanyName(): bool { return $this->has('company_name'); }
    /** Email for the buyer, such as buyer@example.com. On checkout session updates, null clears the saved email. The local part before @ must be at most 64 octets (UTF-8 bytes). Format: email. minLength: 1. maxLength: 255. Example: "buyer@example.com".
     * @return string|null
     * @throws SdkError When email is omitted; use hasEmail() or valueOrDefault().
     */
    public function getEmail(): string|null { return $this->get('email'); }
    public function hasEmail(): bool { return $this->has('email'); }
    /** Phone for the buyer, in E.164 format, such as +14155551234. On checkout session updates, null clears the saved phone. minLength: 1. pattern: ^\+[1-9][0-9]{1,14}$.
     * @return string|null
     * @throws SdkError When phone is omitted; use hasPhone() or valueOrDefault().
     */
    public function getPhone(): string|null { return $this->get('phone'); }
    public function hasPhone(): bool { return $this->has('phone'); }
}
