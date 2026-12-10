<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<CapabilityReadinessPreviousAttributes>|null $capabilities
 * @property-read string|null $observed_at
 * @property-read ReadinessAxisPreviousAttributes|null $payments
 * @property-read ReadinessAxisPreviousAttributes|null $payouts
 * @property-read list<ReadinessRecommendationPreviousAttributes>|null $recommendations
 * @property-read ReadinessRequirementsPreviousAttributes|null $requirements
 * @property-read bool|null $review_blocks_captures
 * Presence-aware response; omitted optional fields return null. */
final class MerchantReadinessPreviousAttributes extends Model {
    /** @param array{'capabilities'?: mixed, 'observed_at'?: mixed, 'payments'?: mixed, 'payouts'?: mixed, 'recommendations'?: mixed, 'requirements'?: mixed, 'review_blocks_captures'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MerchantReadinessPreviousAttributes')); }
    /** Readiness of each payment and money movement capability, with its own status, requirements, and next actions. anyOf[1] (Value): Array of {@see CapabilityReadinessPreviousAttributes}. Readiness of each payment and money movement capability, with its own status, requirements, and next actions. anyOf[1][] (Value): {@see CapabilityReadinessPreviousAttributes}. anyOf[2] (Value): null.
     * @return list<CapabilityReadinessPreviousAttributes>|null
     */
    public function getCapabilities(): array|null { return $this->get('capabilities'); }
    public function hasCapabilities(): bool { return $this->has('capabilities'); }
    /** RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getObservedAt(): string|null { return $this->get('observed_at'); }
    public function hasObservedAt(): bool { return $this->has('observed_at'); }
    /** Readiness to accept payments. anyOf[1] (Value): {@see ReadinessAxisPreviousAttributes}. anyOf[2] (Value): null.
     * @return ReadinessAxisPreviousAttributes|null
     */
    public function getPayments(): ReadinessAxisPreviousAttributes|null { return $this->get('payments'); }
    public function hasPayments(): bool { return $this->has('payments'); }
    /** Readiness to receive payouts. anyOf[1] (Value): {@see ReadinessAxisPreviousAttributes}. anyOf[2] (Value): null.
     * @return ReadinessAxisPreviousAttributes|null
     */
    public function getPayouts(): ReadinessAxisPreviousAttributes|null { return $this->get('payouts'); }
    public function hasPayouts(): bool { return $this->has('payouts'); }
    /** Requirements the payment processor recommends but doesn't need to keep payments and payouts running. They never change readiness status. Empty when there are none. Each code appears once, with `identity_verification` first and the rest ordered by code. anyOf[1] (Value): Array of {@see ReadinessRecommendationPreviousAttributes}. Requirements the payment processor recommends but doesn't need to keep payments and payouts running. They never change readiness status. Empty when there are none. Each code appears once, with `identity_verification` first and the rest ordered by code. anyOf[1][] (Value): {@see ReadinessRecommendationPreviousAttributes}. anyOf[2] (Value): null.
     * @return list<ReadinessRecommendationPreviousAttributes>|null
     */
    public function getRecommendations(): array|null { return $this->get('recommendations'); }
    public function hasRecommendations(): bool { return $this->has('recommendations'); }
    /** Account information still needed, grouped by when it is due. Each capability also lists the requirements that affect it. anyOf[1] (Value): {@see ReadinessRequirementsPreviousAttributes}. anyOf[2] (Value): null.
     * @return ReadinessRequirementsPreviousAttributes|null
     */
    public function getRequirements(): ReadinessRequirementsPreviousAttributes|null { return $this->get('requirements'); }
    public function hasRequirements(): bool { return $this->has('requirements'); }
    /** Whether Flint's review prevents capturing authorized payments. Omitted when capture review status is unavailable. anyOf[1] (Value): boolean. Whether Flint's review prevents capturing authorized payments. Omitted when capture review status is unavailable. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getReviewBlocksCaptures(): bool|null { return $this->get('review_blocks_captures'); }
    public function hasReviewBlocksCaptures(): bool { return $this->has('review_blocks_captures'); }
}
