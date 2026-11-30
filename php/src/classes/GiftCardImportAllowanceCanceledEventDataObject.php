<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValue $amount_money
 * @property-read string $approved_by_user_id
 * @property-read ?string $canceled_at
 * @property-read ?string $canceled_by_user_id
 * @property-read string $created_at
 * @property-read string $expires_at
 * @property-read string $gift_card_import_allowance_id
 * @property-read ?string $import_id
 * @property-read MoneyValue $remaining_money
 * @property-read string $status
 * @property-read MoneyValue $used_money
 * @property-read ?string $used_up_at
 * Presence-aware response; omitted optional fields return null. */
final class GiftCardImportAllowanceCanceledEventDataObject extends Model {
    /** @param array{'amount_money': mixed, 'approved_by_user_id': string, 'canceled_at'?: string, 'canceled_by_user_id'?: string, 'created_at': string, 'expires_at': string, 'gift_card_import_allowance_id': string, 'import_id'?: string, 'remaining_money': mixed, 'status': string, 'used_money': mixed, 'used_up_at'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('GiftCardImportAllowanceCanceledEventDataObject')); }
    /** The amount approved, in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getAmountMoney(): MoneyValue { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** The Dashboard user who approved the allowance.
     * @return string
     */
    public function getApprovedByUserId(): string { return $this->get('approved_by_user_id'); }
    public function hasApprovedByUserId(): bool { return $this->has('approved_by_user_id'); }
    /** When the allowance was canceled or replaced. Present when status is canceled. Format: date-time.
     * @return ?string
     */
    public function getCanceledAt(): ?string { return $this->get('canceled_at'); }
    public function hasCanceledAt(): bool { return $this->has('canceled_at'); }
    /** The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled.
     * @return ?string
     */
    public function getCanceledByUserId(): ?string { return $this->get('canceled_by_user_id'); }
    public function hasCanceledByUserId(): bool { return $this->has('canceled_by_user_id'); }
    /** When the allowance was approved and became available. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The exclusive end of the approved window. Format: date-time.
     * @return string
     */
    public function getExpiresAt(): string { return $this->get('expires_at'); }
    public function hasExpiresAt(): bool { return $this->has('expires_at'); }
    /** The unique ID of this approval.
     * @return string
     */
    public function getGiftCardImportAllowanceId(): string { return $this->get('gift_card_import_allowance_id'); }
    public function hasGiftCardImportAllowanceId(): bool { return $this->has('gift_card_import_allowance_id'); }
    /** The waiting import this allowance was approved for, when present.
     * @return ?string
     */
    public function getImportId(): ?string { return $this->get('import_id'); }
    public function hasImportId(): bool { return $this->has('import_id'); }
    /** The unused amount in USD while active. Zero after the allowance ends. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getRemainingMoney(): MoneyValue { return $this->get('remaining_money'); }
    public function hasRemainingMoney(): bool { return $this->has('remaining_money'); }
    /** The current status. The allowance reads as expired once its window ends. Value enum: "active", "used_up", "expired", "canceled".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** The value already drawn from this allowance, in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getUsedMoney(): MoneyValue { return $this->get('used_money'); }
    public function hasUsedMoney(): bool { return $this->has('used_money'); }
    /** When the allowance was fully drawn. Present when status is used_up. Format: date-time.
     * @return ?string
     */
    public function getUsedUpAt(): ?string { return $this->get('used_up_at'); }
    public function hasUsedUpAt(): bool { return $this->has('used_up_at'); }
}
