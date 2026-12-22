<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $reason
 * @property-read string|null $started_at
 * Presence-aware response; omitted optional fields return null. */
final class SubscriptionBillingHoldPreviousAttributes extends Model {
    /** @param array{'reason'?: mixed, 'started_at'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SubscriptionBillingHoldPreviousAttributes')); }
    /** Why subscription billing cannot proceed. Treat unrecognized values as other. Value enum: "configuration", "platform_review", "flint_restriction", "payment_account_disconnected", "automatic_tax_destination_unsupported", "other". anyOf[1] (Value): string. Why subscription billing cannot proceed. Treat unrecognized values as other. Value enum: "configuration", "platform_review", "flint_restriction", "payment_account_disconnected", "automatic_tax_destination_unsupported", "other". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getReason(): string|null { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
    /** When this billing hold started. anyOf[1] (Value): string. When this billing hold started. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getStartedAt(): string|null { return $this->get('started_at'); }
    public function hasStartedAt(): bool { return $this->has('started_at'); }
}
