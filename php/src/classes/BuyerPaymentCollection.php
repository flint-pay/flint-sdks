<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?MoneyValue $expected_outstanding_money
 * @property-read ?BuyerPaymentCollectionStripe $stripe
 * Presence-aware response; omitted optional fields return null. */
final class BuyerPaymentCollection extends Model {
    /** @param array{'expected_outstanding_money'?: mixed, 'stripe'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BuyerPaymentCollection')); }
    /** Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getExpectedOutstandingMoney(): ?MoneyValue { return $this->get('expected_outstanding_money'); }
    public function hasExpectedOutstandingMoney(): bool { return $this->has('expected_outstanding_money'); }
    /** Client configuration for collecting the payment through Stripe. Stripe values for collecting payment on a buyer's order: the account ID, publishable key, return URL, and Elements settings.
     * @return ?BuyerPaymentCollectionStripe
     */
    public function getStripe(): ?BuyerPaymentCollectionStripe { return $this->get('stripe'); }
    public function hasStripe(): bool { return $this->has('stripe'); }
}
