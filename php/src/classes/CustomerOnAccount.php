<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValue|null $credit_limit_money
 * @property-read bool $enabled
 * Presence-aware response; omitted optional fields return null. */
final class CustomerOnAccount extends Model {
    /** @param array{'credit_limit_money': mixed, 'enabled': bool, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomerOnAccount')); }
    /** The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. anyOf[1] (Value): {@see MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency code. anyOf[2] (Value): null.
     * @return MoneyValue|null
     */
    public function getCreditLimitMoney(): MoneyValue|null { return $this->get('credit_limit_money'); }
    public function hasCreditLimitMoney(): bool { return $this->has('credit_limit_money'); }
    /** Whether this customer can place orders on account at checkouts that offer it.
     * @return bool
     */
    public function getEnabled(): bool { return $this->get('enabled'); }
    public function hasEnabled(): bool { return $this->has('enabled'); }
}
