<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $order_id
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyRewardPreviewRequestInput extends Model {
    /** @param array{'order_id': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyRewardPreviewRequestInput')); }
    /** The order to evaluate. minLength: 1. pattern: ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * @return string
     * @throws SdkError When order_id is omitted; use hasOrderId() or valueOrDefault().
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
}
