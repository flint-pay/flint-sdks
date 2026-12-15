<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $bind_subscription_id
 * @property-read string $return_url
 * @property-read string $stripe_payment_method
 * @property-read string $type
 * Presence-aware input; omitted fields throw when accessed. */
final class SaveMePaymentMethodRequestInput extends Model {
    /** @param array{'bind_subscription_id'?: string, 'return_url'?: string, 'stripe_payment_method'?: string, 'type'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SaveMePaymentMethodRequestInput')); }
    /** The buyer's past-due subscription to attach the collected card to after setup succeeds. Flint skips binding if the subscription is not past due when requested, is canceled before binding, has a newer card choice, or the confirmed card is unavailable for renewals. Starting a payment retry is a separate request. minLength: 1. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * @return string
     * @throws SdkError When bind_subscription_id is omitted; use hasBindSubscriptionId() or valueOrDefault().
     */
    public function getBindSubscriptionId(): string { return $this->get('bind_subscription_id'); }
    public function hasBindSubscriptionId(): bool { return $this->has('bind_subscription_id'); }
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
