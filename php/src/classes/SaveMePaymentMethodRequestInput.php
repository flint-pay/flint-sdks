<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $return_url
 * @property-read string $stripe_payment_method
 * @property-read string $type
 * Presence-aware input; omitted fields throw when accessed. */
final class SaveMePaymentMethodRequestInput extends Model {
    /** @param array{'return_url'?: string, 'stripe_payment_method'?: string, 'type'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SaveMePaymentMethodRequestInput')); }
    /** HTTPS URL to return the buyer to after issuer authentication. minLength: 1.
     * @return string
     * @throws SdkError When return_url is omitted; use hasReturnUrl() or valueOrDefault().
     */
    public function getReturnUrl(): string { return $this->get('return_url'); }
    public function hasReturnUrl(): bool { return $this->has('return_url'); }
    /** A card PaymentMethod collected on the merchant's Stripe account. Omit to prepare the Stripe.js collection configuration. minLength: 1.
     * @return string
     * @throws SdkError When stripe_payment_method is omitted; use hasStripePaymentMethod() or valueOrDefault().
     */
    public function getStripePaymentMethod(): string { return $this->get('stripe_payment_method'); }
    public function hasStripePaymentMethod(): bool { return $this->has('stripe_payment_method'); }
    /** Kind of payment method to save. card is the only value and the default. Value enum: "card".
     * @return string
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
