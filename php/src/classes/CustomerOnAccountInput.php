<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read array{'amount': string, 'currency': string}|object|null $credit_limit_money
 * @property-read bool $enabled
 * Presence-aware input; omitted fields throw when accessed. */
final class CustomerOnAccountInput extends Model {
    /** @param array{'credit_limit_money': array{'amount': string, 'currency': string}|object|null, 'enabled': bool, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomerOnAccountInput')); }
    /** The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. anyOf[1] (Value): {@see MoneyValueInput}. Monetary amount represented as integer minor units plus an ISO 4217 currency code. anyOf[2] (Value): null.
     * @return array{'amount': string, 'currency': string}|object|null
     * @throws SdkError When credit_limit_money is omitted; use hasCreditLimitMoney() or valueOrDefault().
     */
    public function getCreditLimitMoney(): mixed { return $this->get('credit_limit_money'); }
    public function hasCreditLimitMoney(): bool { return $this->has('credit_limit_money'); }
    /** Whether this customer can place orders on account at checkouts that offer it.
     * @return bool
     * @throws SdkError When enabled is omitted; use hasEnabled() or valueOrDefault().
     */
    public function getEnabled(): bool { return $this->get('enabled'); }
    public function hasEnabled(): bool { return $this->has('enabled'); }
}
