<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValuePreviousAttributes|null $credit_limit_money
 * @property-read bool|null $enabled
 * Presence-aware response; omitted optional fields return null. */
final class CustomerOnAccountPreviousAttributes extends Model {
    /** @param array{'credit_limit_money'?: mixed, 'enabled'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomerOnAccountPreviousAttributes')); }
    /** The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. anyOf[1] (Value): {@see MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributes|null
     */
    public function getCreditLimitMoney(): MoneyValuePreviousAttributes|null { return $this->get('credit_limit_money'); }
    public function hasCreditLimitMoney(): bool { return $this->has('credit_limit_money'); }
    /** Whether this customer can place orders on account at checkouts that offer it. anyOf[1] (Value): boolean. Whether this customer can place orders on account at checkouts that offer it. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getEnabled(): bool|null { return $this->get('enabled'); }
    public function hasEnabled(): bool { return $this->has('enabled'); }
}
