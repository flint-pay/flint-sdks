<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $address_autocomplete_enabled
 * @property-read string $company_name_collection
 * @property-read CheckoutMarketingOptInPatchRequestInput|array<array-key, mixed>|\stdClass $marketing_opt_in
 * @property-read bool $require_billing_address
 * @property-read bool $require_email
 * @property-read bool $require_phone
 * Presence-aware input; omitted fields throw when accessed. */
final class CheckoutBuyerFieldsPatchRequestInput extends Model {
    /** @param array{'address_autocomplete_enabled'?: bool, 'company_name_collection'?: string, 'marketing_opt_in'?: CheckoutMarketingOptInPatchRequestInput|array<array-key, mixed>|\stdClass, 'require_billing_address'?: bool, 'require_email'?: bool, 'require_phone'?: bool}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutBuyerFieldsPatchRequestInput')); }
    /** Whether checkout offers address suggestions while the buyer enters an address.
     * @return bool
     * @throws SdkError When address_autocomplete_enabled is omitted; use hasAddressAutocompleteEnabled() or valueOrDefault().
     */
    public function getAddressAutocompleteEnabled(): bool { return $this->get('address_autocomplete_enabled'); }
    public function hasAddressAutocompleteEnabled(): bool { return $this->has('address_autocomplete_enabled'); }
    /** Whether checkout asks for the buyer’s company name. Default: "off". Value enum: "off", "optional", "required".
     * @return string
     * @throws SdkError When company_name_collection is omitted; use hasCompanyNameCollection() or valueOrDefault().
     */
    public function getCompanyNameCollection(): string { return $this->get('company_name_collection'); }
    public function hasCompanyNameCollection(): bool { return $this->has('company_name_collection'); }
    /** Changes to the checkout marketing opt-in checkbox. Send enabled, consent_text, or both. Patch object: fields you send are applied, fields you omit are unchanged. Send enabled, consent_text, or both. minProperties: 1.
     * @return CheckoutMarketingOptInPatchRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When marketing_opt_in is omitted; use hasMarketingOptIn() or valueOrDefault().
     */
    public function getMarketingOptIn(): mixed { return $this->get('marketing_opt_in'); }
    public function hasMarketingOptIn(): bool { return $this->has('marketing_opt_in'); }
    /** Whether checkout requires the buyer's billing address.
     * @return bool
     * @throws SdkError When require_billing_address is omitted; use hasRequireBillingAddress() or valueOrDefault().
     */
    public function getRequireBillingAddress(): bool { return $this->get('require_billing_address'); }
    public function hasRequireBillingAddress(): bool { return $this->has('require_billing_address'); }
    /** Whether checkout requires the buyer's email address. Subscription plan sessions always require email, so only true is allowed with type: subscription_plan.
     * @return bool
     * @throws SdkError When require_email is omitted; use hasRequireEmail() or valueOrDefault().
     */
    public function getRequireEmail(): bool { return $this->get('require_email'); }
    public function hasRequireEmail(): bool { return $this->has('require_email'); }
    /** Whether checkout requires the buyer's phone number.
     * @return bool
     * @throws SdkError When require_phone is omitted; use hasRequirePhone() or valueOrDefault().
     */
    public function getRequirePhone(): bool { return $this->get('require_phone'); }
    public function hasRequirePhone(): bool { return $this->has('require_phone'); }
}
