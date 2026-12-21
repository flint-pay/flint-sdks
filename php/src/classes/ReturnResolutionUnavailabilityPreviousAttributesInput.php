<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $reason
 * @property-read string|null $resolution_type
 * Presence-aware input; omitted fields throw when accessed. */
final class ReturnResolutionUnavailabilityPreviousAttributesInput extends Model {
    /** @param array{'reason'?: string|null, 'resolution_type'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ReturnResolutionUnavailabilityPreviousAttributesInput')); }
    /** Why the order cannot fund this resolution type. Value enum: "refund_unavailable", "payment_disputed", "bank_debit_returned", "store_credit_unavailable". anyOf[1] (Value): string. Why the order cannot fund this resolution type. Value enum: "refund_unavailable", "payment_disputed", "bank_debit_returned", "store_credit_unavailable". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When reason is omitted; use hasReason() or valueOrDefault().
     */
    public function getReason(): mixed { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
    /** The resolution type the order cannot fund. Value enum: "refund", "store_credit". anyOf[1] (Value): string. The resolution type the order cannot fund. Value enum: "refund", "store_credit". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When resolution_type is omitted; use hasResolutionType() or valueOrDefault().
     */
    public function getResolutionType(): mixed { return $this->get('resolution_type'); }
    public function hasResolutionType(): bool { return $this->has('resolution_type'); }
}
