<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read array{'bind_subscription_id'?: string, 'payment_source'?: mixed, 'return_url'?: string, 'stripe_payment_method'?: string, 'subscription_id'?: string, 'type'?: string}|object $body
 * Presence-aware input; omitted fields throw when accessed. */
final class MeCreatePaymentMethodInput extends Model {
    /** @param array{'body'?: array{'bind_subscription_id'?: string, 'payment_source'?: mixed, 'return_url'?: string, 'stripe_payment_method'?: string, 'subscription_id'?: string, 'type'?: string}|object}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MeCreatePaymentMethodInput')); }
    /** The request body for: Create a payment method for the current buyer. Example: {"type":"card"}.
     * @return array{'bind_subscription_id'?: string, 'payment_source'?: mixed, 'return_url'?: string, 'stripe_payment_method'?: string, 'subscription_id'?: string, 'type'?: string}|object
     * @throws SdkError When body is omitted; use hasBody() or valueOrDefault().
     */
    public function getBody(): array|object { return $this->get('body'); }
    public function hasBody(): bool { return $this->has('body'); }
}
