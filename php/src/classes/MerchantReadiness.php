<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<CapabilityReadiness> $capabilities
 * @property-read string $observed_at
 * @property-read ReadinessAxis $payments
 * @property-read ReadinessAxis $payouts
 * @property-read ?list<ReadinessRecommendation> $recommendations
 * @property-read ReadinessRequirements $requirements
 * @property-read ?bool $review_blocks_captures
 * Presence-aware response; omitted optional fields return null. */
final class MerchantReadiness extends Model {
    /** @param array{'capabilities': list<mixed>, 'observed_at': string, 'payments': mixed, 'payouts': mixed, 'recommendations'?: list<mixed>, 'requirements': mixed, 'review_blocks_captures'?: bool, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MerchantReadiness')); }
    /** Readiness of each payment and money movement capability, with its own status, requirements, and next actions. [] (Value): {@see CapabilityReadiness}. Merchant capability readiness for a payment or money movement capability.
     * @return list<CapabilityReadiness>
     */
    public function getCapabilities(): array { return $this->get('capabilities'); }
    public function hasCapabilities(): bool { return $this->has('capabilities'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getObservedAt(): string { return $this->get('observed_at'); }
    public function hasObservedAt(): bool { return $this->has('observed_at'); }
    /** Readiness to accept payments. Readiness for one area of a merchant account, with its `status`, the reason for it, and the actions that would advance it.
     * @return ReadinessAxis
     */
    public function getPayments(): ReadinessAxis { return $this->get('payments'); }
    public function hasPayments(): bool { return $this->has('payments'); }
    /** Readiness to receive payouts. Readiness for one area of a merchant account, with its `status`, the reason for it, and the actions that would advance it.
     * @return ReadinessAxis
     */
    public function getPayouts(): ReadinessAxis { return $this->get('payouts'); }
    public function hasPayouts(): bool { return $this->has('payouts'); }
    /** Requirements the payment processor recommends but doesn't need to keep payments and payouts running. They never change readiness status. Empty when there are none. Each code appears once, with `identity_verification` first and the rest ordered by code. [] (Value): {@see ReadinessRecommendation}. An optional payment processor recommendation and the actions available to complete it.
     * @return ?list<ReadinessRecommendation>
     */
    public function getRecommendations(): ?array { return $this->get('recommendations'); }
    public function hasRecommendations(): bool { return $this->has('recommendations'); }
    /** Account information still needed, grouped by when it is due. Each capability also lists the requirements that affect it. Account information requirements for a merchant, grouped as currently due, eventually due, past due, and pending verification.
     * @return ReadinessRequirements
     */
    public function getRequirements(): ReadinessRequirements { return $this->get('requirements'); }
    public function hasRequirements(): bool { return $this->has('requirements'); }
    /** Whether Flint's review prevents capturing authorized payments. Omitted when capture review status is unavailable.
     * @return ?bool
     */
    public function getReviewBlocksCaptures(): ?bool { return $this->get('review_blocks_captures'); }
    public function hasReviewBlocksCaptures(): bool { return $this->has('review_blocks_captures'); }
}
