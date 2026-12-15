<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $amount_money
 * @property-read string|\DateTimeInterface $opened_at
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $reversed_money
 * @property-read string $status
 * Presence-aware input; omitted fields throw when accessed. */
final class PaymentDisputeOutcomeInput extends Model {
    /** @param array{'amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'opened_at': string|\DateTimeInterface, 'reversed_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentDisputeOutcomeInput')); }
    /** Principal disputed or returned in this case, in the case currency. Excludes fees. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When amount_money is omitted; use hasAmountMoney() or valueOrDefault().
     */
    public function getAmountMoney(): mixed { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** When the payment provider recorded the case, including any inquiry it escalated from. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When opened_at is omitted; use hasOpenedAt() or valueOrDefault().
     */
    public function getOpenedAt(): string|\DateTimeInterface { return $this->get('opened_at'); }
    public function hasOpenedAt(): bool { return $this->has('opened_at'); }
    /** Confirmed net principal finally reversed in this case, after any reinstatement of principal. Excludes fees and refunds. Zero means the confirmed net reversal is zero. Omitted when the net amount is not yet known. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When reversed_money is omitted; use hasReversedMoney() or valueOrDefault().
     */
    public function getReversedMoney(): mixed { return $this->get('reversed_money'); }
    public function hasReversedMoney(): bool { return $this->has('reversed_money'); }
    /** The issuer's case status, independent of the amount reversed. New values may be added. Read reversed_money for any confirmed amount. Value enum: "open", "won", "lost", "bank_return", "prevented", "other".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
