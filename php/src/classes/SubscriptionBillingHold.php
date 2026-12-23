<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $reason
 * @property-read string $started_at
 * Presence-aware response; omitted optional fields return null. */
final class SubscriptionBillingHold extends Model {
    /** @param array{'reason': string, 'started_at': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SubscriptionBillingHold')); }
    /** Why subscription billing cannot proceed. Treat unrecognized values as other. Value enum: "configuration", "platform_review", "flint_restriction", "payment_account_disconnected", "automatic_tax_destination_unsupported", "other".
     * @return string
     */
    public function getReason(): string { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
    /** When this billing hold started. Format: date-time.
     * @return string
     */
    public function getStartedAt(): string { return $this->get('started_at'); }
    public function hasStartedAt(): bool { return $this->has('started_at'); }
}
