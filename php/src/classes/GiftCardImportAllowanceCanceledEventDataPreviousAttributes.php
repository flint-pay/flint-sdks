<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValuePreviousAttributes|null $amount_money
 * @property-read string|null $approved_by_user_id
 * @property-read string|null $canceled_at
 * @property-read string|null $canceled_by_user_id
 * @property-read string|null $created_at
 * @property-read string|null $expires_at
 * @property-read string|null $gift_card_import_allowance_id
 * @property-read string|null $import_id
 * @property-read MoneyValuePreviousAttributes|null $remaining_money
 * @property-read string|null $status
 * @property-read MoneyValuePreviousAttributes|null $used_money
 * @property-read string|null $used_up_at
 * Presence-aware response; omitted optional fields return null. */
final class GiftCardImportAllowanceCanceledEventDataPreviousAttributes extends Model {
    /** @param array{'amount_money'?: mixed, 'approved_by_user_id'?: mixed, 'canceled_at'?: mixed, 'canceled_by_user_id'?: mixed, 'created_at'?: mixed, 'expires_at'?: mixed, 'gift_card_import_allowance_id'?: mixed, 'import_id'?: mixed, 'remaining_money'?: mixed, 'status'?: mixed, 'used_money'?: mixed, 'used_up_at'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('GiftCardImportAllowanceCanceledEventDataPreviousAttributes')); }
    /** The amount approved, in USD. anyOf[1] (Value): {@see MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributes|null
     */
    public function getAmountMoney(): MoneyValuePreviousAttributes|null { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** The Dashboard user who approved the allowance. anyOf[1] (Value): string. The Dashboard user who approved the allowance. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getApprovedByUserId(): string|null { return $this->get('approved_by_user_id'); }
    public function hasApprovedByUserId(): bool { return $this->has('approved_by_user_id'); }
    /** When the allowance was canceled or replaced. Present when status is canceled. anyOf[1] (Value): string. When the allowance was canceled or replaced. Present when status is canceled. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCanceledAt(): string|null { return $this->get('canceled_at'); }
    public function hasCanceledAt(): bool { return $this->has('canceled_at'); }
    /** The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. anyOf[1] (Value): string. The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCanceledByUserId(): string|null { return $this->get('canceled_by_user_id'); }
    public function hasCanceledByUserId(): bool { return $this->has('canceled_by_user_id'); }
    /** When the allowance was approved and became available. anyOf[1] (Value): string. When the allowance was approved and became available. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCreatedAt(): string|null { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The exclusive end of the approved window. anyOf[1] (Value): string. The exclusive end of the approved window. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getExpiresAt(): string|null { return $this->get('expires_at'); }
    public function hasExpiresAt(): bool { return $this->has('expires_at'); }
    /** The unique ID of this approval. anyOf[1] (Value): string. The unique ID of this approval. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getGiftCardImportAllowanceId(): string|null { return $this->get('gift_card_import_allowance_id'); }
    public function hasGiftCardImportAllowanceId(): bool { return $this->has('gift_card_import_allowance_id'); }
    /** The waiting import this allowance was approved for, when present. anyOf[1] (Value): string. The waiting import this allowance was approved for, when present. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getImportId(): string|null { return $this->get('import_id'); }
    public function hasImportId(): bool { return $this->has('import_id'); }
    /** The unused amount in USD while active. Zero after the allowance ends. anyOf[1] (Value): {@see MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributes|null
     */
    public function getRemainingMoney(): MoneyValuePreviousAttributes|null { return $this->get('remaining_money'); }
    public function hasRemainingMoney(): bool { return $this->has('remaining_money'); }
    /** The current status. The allowance reads as expired once its window ends. Value enum: "active", "used_up", "expired", "canceled". anyOf[1] (Value): string. The current status. The allowance reads as expired once its window ends. Value enum: "active", "used_up", "expired", "canceled". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getStatus(): string|null { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** The value already drawn from this allowance, in USD. anyOf[1] (Value): {@see MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributes|null
     */
    public function getUsedMoney(): MoneyValuePreviousAttributes|null { return $this->get('used_money'); }
    public function hasUsedMoney(): bool { return $this->has('used_money'); }
    /** When the allowance was fully drawn. Present when status is used_up. anyOf[1] (Value): string. When the allowance was fully drawn. Present when status is used_up. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getUsedUpAt(): string|null { return $this->get('used_up_at'); }
    public function hasUsedUpAt(): bool { return $this->has('used_up_at'); }
}
