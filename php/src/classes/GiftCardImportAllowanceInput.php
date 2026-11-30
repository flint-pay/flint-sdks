<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $amount_money
 * @property-read string $approved_by_user_id
 * @property-read string|\DateTimeInterface $canceled_at
 * @property-read string $canceled_by_user_id
 * @property-read string|\DateTimeInterface $created_at
 * @property-read string|\DateTimeInterface $expires_at
 * @property-read string $gift_card_import_allowance_id
 * @property-read string $import_id
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $remaining_money
 * @property-read string $status
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $used_money
 * @property-read string|\DateTimeInterface $used_up_at
 * Presence-aware input; omitted fields throw when accessed. */
final class GiftCardImportAllowanceInput extends Model {
    /** @param array{'amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'approved_by_user_id': string, 'canceled_at'?: string|\DateTimeInterface, 'canceled_by_user_id'?: string, 'created_at': string|\DateTimeInterface, 'expires_at': string|\DateTimeInterface, 'gift_card_import_allowance_id': string, 'import_id'?: string, 'remaining_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'status': string, 'used_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'used_up_at'?: string|\DateTimeInterface, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('GiftCardImportAllowanceInput')); }
    /** The amount approved, in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When amount_money is omitted; use hasAmountMoney() or valueOrDefault().
     */
    public function getAmountMoney(): mixed { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** The Dashboard user who approved the allowance. Example: "usr_01KEZF7C00YC8757ZYP9727JM0".
     * @return string
     * @throws SdkError When approved_by_user_id is omitted; use hasApprovedByUserId() or valueOrDefault().
     */
    public function getApprovedByUserId(): string { return $this->get('approved_by_user_id'); }
    public function hasApprovedByUserId(): bool { return $this->has('approved_by_user_id'); }
    /** When the allowance was canceled or replaced. Present when status is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When canceled_at is omitted; use hasCanceledAt() or valueOrDefault().
     */
    public function getCanceledAt(): string|\DateTimeInterface { return $this->get('canceled_at'); }
    public function hasCanceledAt(): bool { return $this->has('canceled_at'); }
    /** The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. Example: "usr_01KEZF7C00YC8757ZYP9727JM0".
     * @return string
     * @throws SdkError When canceled_by_user_id is omitted; use hasCanceledByUserId() or valueOrDefault().
     */
    public function getCanceledByUserId(): string { return $this->get('canceled_by_user_id'); }
    public function hasCanceledByUserId(): bool { return $this->has('canceled_by_user_id'); }
    /** When the allowance was approved and became available. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): string|\DateTimeInterface { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The exclusive end of the approved window. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When expires_at is omitted; use hasExpiresAt() or valueOrDefault().
     */
    public function getExpiresAt(): string|\DateTimeInterface { return $this->get('expires_at'); }
    public function hasExpiresAt(): bool { return $this->has('expires_at'); }
    /** The unique ID of this approval. Example: "gcia_01KEZF7C00BNW626J5KDAZ1886".
     * @return string
     * @throws SdkError When gift_card_import_allowance_id is omitted; use hasGiftCardImportAllowanceId() or valueOrDefault().
     */
    public function getGiftCardImportAllowanceId(): string { return $this->get('gift_card_import_allowance_id'); }
    public function hasGiftCardImportAllowanceId(): bool { return $this->has('gift_card_import_allowance_id'); }
    /** The waiting import this allowance was approved for, when present. Example: "imp_01KEZF7C001SNC628JC5FXZ3KT".
     * @return string
     * @throws SdkError When import_id is omitted; use hasImportId() or valueOrDefault().
     */
    public function getImportId(): string { return $this->get('import_id'); }
    public function hasImportId(): bool { return $this->has('import_id'); }
    /** The unused amount in USD while active. Zero after the allowance ends. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When remaining_money is omitted; use hasRemainingMoney() or valueOrDefault().
     */
    public function getRemainingMoney(): mixed { return $this->get('remaining_money'); }
    public function hasRemainingMoney(): bool { return $this->has('remaining_money'); }
    /** The current status. The allowance reads as expired once its window ends. Value enum: "active", "used_up", "expired", "canceled".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** The value already drawn from this allowance, in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When used_money is omitted; use hasUsedMoney() or valueOrDefault().
     */
    public function getUsedMoney(): mixed { return $this->get('used_money'); }
    public function hasUsedMoney(): bool { return $this->has('used_money'); }
    /** When the allowance was fully drawn. Present when status is used_up. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When used_up_at is omitted; use hasUsedUpAt() or valueOrDefault().
     */
    public function getUsedUpAt(): string|\DateTimeInterface { return $this->get('used_up_at'); }
    public function hasUsedUpAt(): bool { return $this->has('used_up_at'); }
}
