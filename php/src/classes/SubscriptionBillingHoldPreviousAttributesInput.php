<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $reason
 * @property-read string|\DateTimeInterface|null $started_at
 * Presence-aware input; omitted fields throw when accessed. */
final class SubscriptionBillingHoldPreviousAttributesInput extends Model {
    /** @param array{'reason'?: string|null, 'started_at'?: string|\DateTimeInterface|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SubscriptionBillingHoldPreviousAttributesInput')); }
    /** Why subscription billing cannot proceed. Treat unrecognized values as other. Value enum: "configuration", "platform_review", "flint_restriction", "payment_account_disconnected", "automatic_tax_destination_unsupported", "other". anyOf[1] (Value): string. Why subscription billing cannot proceed. Treat unrecognized values as other. Value enum: "configuration", "platform_review", "flint_restriction", "payment_account_disconnected", "automatic_tax_destination_unsupported", "other". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When reason is omitted; use hasReason() or valueOrDefault().
     */
    public function getReason(): mixed { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
    /** When this billing hold started. anyOf[1] (Value): string. When this billing hold started. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     * @return string|\DateTimeInterface|null
     * @throws SdkError When started_at is omitted; use hasStartedAt() or valueOrDefault().
     */
    public function getStartedAt(): mixed { return $this->get('started_at'); }
    public function hasStartedAt(): bool { return $this->has('started_at'); }
}
