<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null $expected_outstanding_money
 * @property-read PaymentCollectionStripePreviousAttributesInput|array<array-key, mixed>|\stdClass|null $stripe
 * Presence-aware input; omitted fields throw when accessed. */
final class PaymentCollectionPreviousAttributesInput extends Model {
    /** @param array{'expected_outstanding_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'stripe'?: PaymentCollectionStripePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentCollectionPreviousAttributesInput')); }
    /** Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share. anyOf[1] (Value): {@see MoneyValuePreviousAttributesInput}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When expected_outstanding_money is omitted; use hasExpectedOutstandingMoney() or valueOrDefault().
     */
    public function getExpectedOutstandingMoney(): mixed { return $this->get('expected_outstanding_money'); }
    public function hasExpectedOutstandingMoney(): bool { return $this->has('expected_outstanding_money'); }
    /** Client configuration for collecting the payment through Stripe. anyOf[1] (Value): {@see PaymentCollectionStripePreviousAttributesInput}. anyOf[2] (Value): null.
     * @return PaymentCollectionStripePreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When stripe is omitted; use hasStripe() or valueOrDefault().
     */
    public function getStripe(): mixed { return $this->get('stripe'); }
    public function hasStripe(): bool { return $this->has('stripe'); }
}
