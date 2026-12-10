<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read BuyerCancelActionOptionsInput|array<array-key, mixed>|\stdClass $cancel
 * @property-read string|\DateTimeInterface $due_at
 * @property-read bool $is_available
 * @property-read bool $is_required
 * @property-read string $kind
 * @property-read BuyerPauseActionOptionsInput|array<array-key, mixed>|\stdClass $pause
 * @property-read BuyerPayBalanceActionOptionsInput|array<array-key, mixed>|\stdClass $pay_balance
 * @property-read BuyerRetryPaymentActionOptionsInput|array<array-key, mixed>|\stdClass $retry_payment
 * @property-read string $unavailable_reason
 * Presence-aware input; omitted fields throw when accessed. */
final class BuyerActionInput extends Model {
    /** @param array{'cancel'?: BuyerCancelActionOptionsInput|array<array-key, mixed>|\stdClass, 'due_at'?: string|\DateTimeInterface, 'is_available': bool, 'is_required': bool, 'kind': string, 'pause'?: BuyerPauseActionOptionsInput|array<array-key, mixed>|\stdClass, 'pay_balance'?: BuyerPayBalanceActionOptionsInput|array<array-key, mixed>|\stdClass, 'retry_payment'?: BuyerRetryPaymentActionOptionsInput|array<array-key, mixed>|\stdClass, 'unavailable_reason'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BuyerActionInput')); }
    /** Present only on an available cancel action. The cancellation choices this subscription accepts from its buyer.
     * @return BuyerCancelActionOptionsInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When cancel is omitted; use hasCancel() or valueOrDefault().
     */
    public function getCancel(): mixed { return $this->get('cancel'); }
    public function hasCancel(): bool { return $this->has('cancel'); }
    /** When the buyer needs to act by. Omitted when the action has no deadline, or when the resource's state or the store's policy doesn't allow it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When due_at is omitted; use hasDueAt() or valueOrDefault().
     */
    public function getDueAt(): string|\DateTimeInterface { return $this->get('due_at'); }
    public function hasDueAt(): bool { return $this->has('due_at'); }
    /** Whether this session can take the action now.
     * @return bool
     * @throws SdkError When is_available is omitted; use hasIsAvailable() or valueOrDefault().
     */
    public function getIsAvailable(): bool { return $this->get('is_available'); }
    public function hasIsAvailable(): bool { return $this->has('is_available'); }
    /** Whether the store needs the buyer to take the action, such as paying a due invoice. It stays true when the only thing in the way is signing in.
     * @return bool
     * @throws SdkError When is_required is omitted; use hasIsRequired() or valueOrDefault().
     */
    public function getIsRequired(): bool { return $this->get('is_required'); }
    public function hasIsRequired(): bool { return $this->has('is_required'); }
    /** What the action is. Each resource lists its own kinds in a fixed order. New kinds may be added. Ignore kinds you don't recognize. Value enum: "start_return", "resend_receipt", "cancel", "pause", "resume", "reactivate", "update_payment_method", "pay", "withdraw", "ship_items", "pay_balance", "retry_payment", "update_delivery", "skip", "update_billing_interval", "update_quantity", "swap_items", "renew", "change_plan", "cancel_plan_change", "resend", "release".
     * @return string
     * @throws SdkError When kind is omitted; use hasKind() or valueOrDefault().
     */
    public function getKind(): string { return $this->get('kind'); }
    public function hasKind(): bool { return $this->has('kind'); }
    /** Present only on an available pause action. The pause lengths this subscription accepts from its buyer.
     * @return BuyerPauseActionOptionsInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When pause is omitted; use hasPause() or valueOrDefault().
     */
    public function getPause(): mixed { return $this->get('pause'); }
    public function hasPause(): bool { return $this->has('pause'); }
    /** Present only on an available pay_balance action. The return resolutions the buyer can pay now.
     * @return BuyerPayBalanceActionOptionsInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When pay_balance is omitted; use hasPayBalance() or valueOrDefault().
     */
    public function getPayBalance(): mixed { return $this->get('pay_balance'); }
    public function hasPayBalance(): bool { return $this->has('pay_balance'); }
    /** How many payment retries the buyer has left this billing period, and the retry that is running. Present while the subscription is past due, including when the action is unavailable. How many payment retries the buyer has left this billing period, and the retry that is running.
     * @return BuyerRetryPaymentActionOptionsInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When retry_payment is omitted; use hasRetryPayment() or valueOrDefault().
     */
    public function getRetryPayment(): mixed { return $this->get('retry_payment'); }
    public function hasRetryPayment(): bool { return $this->has('retry_payment'); }
    /** Why the action can't be taken now. Present exactly when is_available is false. New reasons may be added; show a general message for a reason you don't recognize. Value enum: "sign_in_required", "store_policy", "not_in_state", "window_closed", "nothing_to_return", "collection_unavailable", "limit_reached", "delivery_hold", "in_progress", "store_unavailable", "bank_payments_unavailable".
     * @return string
     * @throws SdkError When unavailable_reason is omitted; use hasUnavailableReason() or valueOrDefault().
     */
    public function getUnavailableReason(): string { return $this->get('unavailable_reason'); }
    public function hasUnavailableReason(): bool { return $this->has('unavailable_reason'); }
}
