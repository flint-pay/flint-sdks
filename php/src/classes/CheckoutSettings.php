<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read CheckoutSettingsDefaultDeliveryMethodsAllActive|CheckoutSettingsDefaultDeliveryMethodsListed|\stdClass|null $default_delivery_methods
 * @property-read ?int $default_expires_in_seconds
 * @property-read ?list<string> $enabled_payment_options
 * @property-read string|null $home_shop_id
 * @property-read ?bool $promotion_codes_enabled
 * @property-read ?CheckoutRecoveryEmailSettings $recovery_email
 * @property-read ?bool $require_billing_address
 * @property-read ?bool $require_email
 * @property-read ?bool $require_phone
 * @property-read ?CheckoutSavedPaymentDetailsSettings $saved_payment_details
 * Presence-aware response; omitted optional fields return null. */
final class CheckoutSettings extends Model {
    /** @param array{'default_delivery_methods'?: mixed, 'default_expires_in_seconds'?: int, 'enabled_payment_options'?: list<string>, 'home_shop_id'?: string|null, 'promotion_codes_enabled'?: bool, 'recovery_email'?: mixed, 'require_billing_address'?: bool, 'require_email'?: bool, 'require_phone'?: bool, 'saved_payment_details'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutSettings')); }
    /** Replaced as a whole: send every field you want to keep. Default delivery methods for checkout sessions, payment links, shops, and subscription plans and offers without their own list. Each new checkout pins its assigned methods. Merchant scope only. Replaced as a whole: send every field you want to keep. Omit the object on PATCH to leave it unchanged.
     * @return CheckoutSettingsDefaultDeliveryMethodsAllActive|CheckoutSettingsDefaultDeliveryMethodsListed|\stdClass|null
     */
    public function getDefaultDeliveryMethods(): CheckoutSettingsDefaultDeliveryMethodsAllActive|CheckoutSettingsDefaultDeliveryMethodsListed|\stdClass|null { return $this->get('default_delivery_methods'); }
    public function hasDefaultDeliveryMethods(): bool { return $this->has('default_delivery_methods'); }
    /** Default lifetime in seconds for generic checkout sessions. Defaults to 86400. Invoice checkout sessions instead use the fixed deadline of the active invoice public-link generation. Format: int64. minimum: 60. maximum: 86400.
     * @return ?int
     */
    public function getDefaultExpiresInSeconds(): ?int { return $this->get('default_expires_in_seconds'); }
    public function hasDefaultExpiresInSeconds(): bool { return $this->has('default_expires_in_seconds'); }
    /** Payment options checkout offers by default. Effective settings fill in card, apple_pay, and google_pay when unset; an explicit empty list stays empty. Adding ach_debit in merchant settings requests ACH Direct Debit for your payment account; Flint refuses it before the account is set up, for a payment account outside the US, and in location or device settings. Each option shows only when it is available for the payment account and order. [] enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit". [] (Value): string. minLength: 1. Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit".
     * @return ?list<string>
     */
    public function getEnabledPaymentOptions(): ?array { return $this->get('enabled_payment_options'); }
    public function hasEnabledPaymentOptions(): bool { return $this->has('enabled_payment_options'); }
    /** The live shop that opens at the root of your checkout hostname. Null when none is selected. pattern: ^shop_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string|null
     */
    public function getHomeShopId(): string|null { return $this->get('home_shop_id'); }
    public function hasHomeShopId(): bool { return $this->has('home_shop_id'); }
    /** Merchant default for whether a checkout session's buyer can apply promotion codes, hosted or headless; when unset, hosted checkout offers code entry only while an active code promotion exists in this environment. Read can_apply_promotion_code on the session. Object-level promotion_config.codes_enabled can override it for a session or payment link.
     * @return ?bool
     */
    public function getPromotionCodesEnabled(): ?bool { return $this->get('promotion_codes_enabled'); }
    public function hasPromotionCodesEnabled(): bool { return $this->has('promotion_codes_enabled'); }
    /** Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder email: one email to a buyer who entered an email address in hosted checkout and left without paying. Merchant scope only. Effective settings default it to off with a 3600 second delay. Checkout reminder email settings. On update, an omitted field keeps its value.
     * @return ?CheckoutRecoveryEmailSettings
     */
    public function getRecoveryEmail(): ?CheckoutRecoveryEmailSettings { return $this->get('recovery_email'); }
    public function hasRecoveryEmail(): bool { return $this->has('recovery_email'); }
    /** Whether hosted checkout requires the buyer's billing address before payment. Defaults to false; a payment option can still require billing details. A checkout session or payment link can override it with `buyer_fields`.
     * @return ?bool
     */
    public function getRequireBillingAddress(): ?bool { return $this->get('require_billing_address'); }
    public function hasRequireBillingAddress(): bool { return $this->has('require_billing_address'); }
    /** Whether hosted checkout requires the buyer's email address before payment. Defaults to true for checkout sessions, payment links, and shops. Set `buyer_fields.require_email` on a session, link, or shop to override this setting. Subscription plan and event checkout always require email.
     * @return ?bool
     */
    public function getRequireEmail(): ?bool { return $this->get('require_email'); }
    public function hasRequireEmail(): bool { return $this->has('require_email'); }
    /** Whether hosted checkout requires the buyer's phone number before payment. Defaults to false. A checkout session or payment link can override it with `buyer_fields`.
     * @return ?bool
     */
    public function getRequirePhone(): ?bool { return $this->get('require_phone'); }
    public function hasRequirePhone(): bool { return $this->has('require_phone'); }
    /** Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted checkout offers buyers the option to save the card they type for faster checkout at this merchant. Merchant scope only. Effective settings default it to on. Saved payment details settings for hosted checkout. On update, an omitted field keeps its value.
     * @return ?CheckoutSavedPaymentDetailsSettings
     */
    public function getSavedPaymentDetails(): ?CheckoutSavedPaymentDetailsSettings { return $this->get('saved_payment_details'); }
    public function hasSavedPaymentDetails(): bool { return $this->has('saved_payment_details'); }
}
