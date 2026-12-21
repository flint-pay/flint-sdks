<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $reason
 * @property-read string $resolution_type
 * Presence-aware input; omitted fields throw when accessed. */
final class ReturnResolutionUnavailabilityInput extends Model {
    /** @param array{'reason': string, 'resolution_type': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ReturnResolutionUnavailabilityInput')); }
    /** Why the order cannot fund this resolution type. Value enum: "refund_unavailable", "payment_disputed", "bank_debit_returned", "store_credit_unavailable".
     * @return string
     * @throws SdkError When reason is omitted; use hasReason() or valueOrDefault().
     */
    public function getReason(): string { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
    /** The resolution type the order cannot fund. Value enum: "refund", "store_credit".
     * @return string
     * @throws SdkError When resolution_type is omitted; use hasResolutionType() or valueOrDefault().
     */
    public function getResolutionType(): string { return $this->get('resolution_type'); }
    public function hasResolutionType(): bool { return $this->has('resolution_type'); }
}
