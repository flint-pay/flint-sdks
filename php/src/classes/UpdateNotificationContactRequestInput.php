<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $order_emails
 * Presence-aware input; omitted fields throw when accessed. */
final class UpdateNotificationContactRequestInput extends Model {
    /** @param array{'order_emails'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('UpdateNotificationContactRequestInput')); }
    /** How often the address gets new-order emails once confirmed. Changes apply to new-order emails Flint has yet to send, including queued emails. This setting changes only new-order emails. Flint sends account alerts (paused payments or payouts, verification deadlines, disputes, and failed payouts), orders held for payment review, and the daily subscription shipment email to every confirmed contact whatever its value. Flint never emails test-mode orders. Value enum: "each_order", "daily_summary", "off".
     * @return string
     * @throws SdkError When order_emails is omitted; use hasOrderEmails() or valueOrDefault().
     */
    public function getOrderEmails(): string { return $this->get('order_emails'); }
    public function hasOrderEmails(): bool { return $this->has('order_emails'); }
}
