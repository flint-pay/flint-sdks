<?php
declare(strict_types=1);
namespace Flint;
/** Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyEarningRulePreviousAttributesInput extends Model {
    /** @param LoyaltySpendEarningRulePreviousAttributesInput|array<array-key, mixed>|\stdClass|LoyaltyOrderEarningRulePreviousAttributesInput|array<array-key, mixed>|\stdClass|LoyaltyItemEarningRulePreviousAttributesInput|array<array-key, mixed>|\stdClass|LoyaltyEnrollmentEarningRulePreviousAttributesInput|array<array-key, mixed>|\stdClass $values */
    public function __construct(mixed $values, array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyEarningRulePreviousAttributesInput')); }
}
