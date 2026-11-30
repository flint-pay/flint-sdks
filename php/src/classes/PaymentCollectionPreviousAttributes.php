<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValuePreviousAttributes|null $expected_outstanding_money
 * @property-read PaymentCollectionStripePreviousAttributes|null $stripe
 * Presence-aware response; omitted optional fields return null. */
final class PaymentCollectionPreviousAttributes extends Model {
    /** @param array{'expected_outstanding_money'?: mixed, 'stripe'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentCollectionPreviousAttributes')); }
    /** Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share. anyOf[1] (Value): {@see MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributes|null
     */
    public function getExpectedOutstandingMoney(): MoneyValuePreviousAttributes|null { return $this->get('expected_outstanding_money'); }
    public function hasExpectedOutstandingMoney(): bool { return $this->has('expected_outstanding_money'); }
    /** Client configuration for collecting the payment through Stripe. anyOf[1] (Value): {@see PaymentCollectionStripePreviousAttributes}. anyOf[2] (Value): null.
     * @return PaymentCollectionStripePreviousAttributes|null
     */
    public function getStripe(): PaymentCollectionStripePreviousAttributes|null { return $this->get('stripe'); }
    public function hasStripe(): bool { return $this->has('stripe'); }
}
