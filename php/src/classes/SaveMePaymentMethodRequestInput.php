<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read PaymentSourceCredentialStripePaymentMethodInput|array<array-key, mixed>|\stdClass $payment_source
 * @property-read string $return_url
 * @property-read string $subscription_id
 * @property-read string $type
 * Presence-aware input; omitted fields throw when accessed. */
final class SaveMePaymentMethodRequestInput extends Model {
    /** @param array{'payment_source'?: PaymentSourceCredentialStripePaymentMethodInput|array<array-key, mixed>|\stdClass, 'return_url'?: string, 'subscription_id'?: string, 'type'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SaveMePaymentMethodRequestInput')); }
    /** A card collected on the merchant's Stripe account. Send credential_type stripe_payment_method and the ID returned by stripe.createPaymentMethod in stripe.payment_method. Flint refuses Stripe test aliases such as pm_card_visa on this route, including in a sandbox. Omit to get Stripe.js collection configuration. The `stripe_payment_method` variant of `PaymentSourceCredential`.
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
    /** The buyer's past-due subscription to attach the card to after setup succeeds. Requires payment_source. If the subscription is outside past_due at submission, Flint returns 409 ACTION_NOT_ALLOWED before saving the card. When Flint attempts attachment, it skips a canceled subscription or a confirmed card that is unavailable for renewals. It also skips attachment if the subscription's payment_method_id differs from the one recorded at submission and the new card is not already attached. Read payment_method_id to verify attachment. Starting a payment retry is a separate request. minLength: 1. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * @return string
     * @throws SdkError When subscription_id is omitted; use hasSubscriptionId() or valueOrDefault().
     */
    public function getSubscriptionId(): string { return $this->get('subscription_id'); }
    public function hasSubscriptionId(): bool { return $this->has('subscription_id'); }
    /** Kind of payment method to save. card is the only value and the default. Value enum: "card".
     * @return string
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
