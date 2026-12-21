<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $reason
 * @property-read string $resolution_type
 * Presence-aware response; omitted optional fields return null. */
final class CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibilityUnavailableResolutionTypesItem extends Model {
    /** @param array{'reason': string, 'resolution_type': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibilityUnavailableResolutionTypesItem')); }
    /** Why the order cannot fund this resolution type. Value enum: "refund_unavailable", "payment_disputed", "bank_debit_returned", "store_credit_unavailable".
     * @return string
     */
    public function getReason(): string { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
    /** The resolution type the order cannot fund. Value enum: "refund", "store_credit".
     * @return string
     */
    public function getResolutionType(): string { return $this->get('resolution_type'); }
    public function hasResolutionType(): bool { return $this->has('resolution_type'); }
}
