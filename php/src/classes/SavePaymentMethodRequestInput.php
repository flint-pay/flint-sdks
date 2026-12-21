<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $customer_id
 * @property-read PaymentSourceCredentialStripePaymentMethodInput|array<array-key, mixed>|\stdClass $payment_source
 * @property-read string $return_url
 * @property-read string $stripe_payment_method
 * @property-read string $type
 * Presence-aware input; omitted fields throw when accessed. */
final class SavePaymentMethodRequestInput extends Model {
    /** @param array{'customer_id': string, 'payment_source'?: PaymentSourceCredentialStripePaymentMethodInput|array<array-key, mixed>|\stdClass, 'return_url'?: string, 'stripe_payment_method'?: string, 'type'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SavePaymentMethodRequestInput')); }
    /** The customer to save the payment method for. minLength: 1. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * @return string
     * @throws SdkError When customer_id is omitted; use hasCustomerId() or valueOrDefault().
     */
    public function getCustomerId(): string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** The `stripe_payment_method` variant of `PaymentSourceCredential`.
     * @return PaymentSourceCredentialStripePaymentMethodInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When payment_source is omitted; use hasPaymentSource() or valueOrDefault().
     */
    public function getPaymentSource(): mixed { return $this->get('payment_source'); }
    public function hasPaymentSource(): bool { return $this->has('payment_source'); }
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
