<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null $credit_limit_money
 * @property-read bool|null $enabled
 * Presence-aware input; omitted fields throw when accessed. */
final class CustomerOnAccountPreviousAttributesInput extends Model {
    /** @param array{'credit_limit_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'enabled'?: bool|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomerOnAccountPreviousAttributesInput')); }
    /** The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. anyOf[1] (Value): {@see MoneyValuePreviousAttributesInput}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When credit_limit_money is omitted; use hasCreditLimitMoney() or valueOrDefault().
     */
    public function getCreditLimitMoney(): mixed { return $this->get('credit_limit_money'); }
    public function hasCreditLimitMoney(): bool { return $this->has('credit_limit_money'); }
    /** Whether this customer can place orders on account at checkouts that offer it. anyOf[1] (Value): boolean. Whether this customer can place orders on account at checkouts that offer it. anyOf[2] (Value): null.
     * @return bool|null
     * @throws SdkError When enabled is omitted; use hasEnabled() or valueOrDefault().
     */
    public function getEnabled(): mixed { return $this->get('enabled'); }
    public function hasEnabled(): bool { return $this->has('enabled'); }
}
