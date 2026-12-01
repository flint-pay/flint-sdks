<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $reason
 * Presence-aware response; omitted optional fields return null. */
final class BuyerSubscriptionBillingHold extends Model {
    /** @param object{'reason': string} $values */
    public function __construct(array|object $values, array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BuyerSubscriptionBillingHold')); }
    /** The reported cause of the billing hold. Value enum: "payment_account_disconnected", "billing_address_required", "other".
     * @return string
     */
    public function getReason(): string { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
}
