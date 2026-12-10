<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $email
 * @property-read string $first_name
 * @property-read string $last_name
 * Presence-aware input; omitted fields throw when accessed. */
final class MerchantSignupOwnerRequestInput extends Model {
    /** @param array{'email': string, 'first_name': string, 'last_name': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MerchantSignupOwnerRequestInput')); }
    /** The owner's email address, lowercased, at most 254 characters. Flint emails the code here, and it becomes the new merchant's account email and the owner's Flint login. Use the business owner's own address for their signup. To test before Flint approves your app, use an active team member's verified Flint sign-in email. The local part before @ must be at most 64 octets (UTF-8 bytes). Format: email. minLength: 3. maxLength: 254. Example: "buyer@example.com".
     * @return string
     * @throws SdkError When email is omitted; use hasEmail() or valueOrDefault().
     */
    public function getEmail(): string { return $this->get('email'); }
    public function hasEmail(): bool { return $this->has('email'); }
    /** The owner's first name, 1 to 100 characters, without links or email addresses: the code email shows it. minLength: 1. maxLength: 100.
     * @return string
     * @throws SdkError When first_name is omitted; use hasFirstName() or valueOrDefault().
     */
    public function getFirstName(): string { return $this->get('first_name'); }
    public function hasFirstName(): bool { return $this->has('first_name'); }
    /** The owner's last name, 1 to 100 characters, without links or email addresses: the code email shows it. minLength: 1. maxLength: 100.
     * @return string
     * @throws SdkError When last_name is omitted; use hasLastName() or valueOrDefault().
     */
    public function getLastName(): string { return $this->get('last_name'); }
    public function hasLastName(): bool { return $this->has('last_name'); }
}
