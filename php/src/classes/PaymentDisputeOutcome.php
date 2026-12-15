<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValue $amount_money
 * @property-read string $opened_at
 * @property-read ?MoneyValue $reversed_money
 * @property-read string $status
 * Presence-aware response; omitted optional fields return null. */
final class PaymentDisputeOutcome extends Model {
    /** @param array{'amount_money': mixed, 'opened_at': string, 'reversed_money'?: mixed, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentDisputeOutcome')); }
    /** Principal disputed or returned in this case, in the case currency. Excludes fees. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getAmountMoney(): MoneyValue { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** When the payment provider recorded the case, including any inquiry it escalated from. Format: date-time.
     * @return string
     */
    public function getOpenedAt(): string { return $this->get('opened_at'); }
    public function hasOpenedAt(): bool { return $this->has('opened_at'); }
    /** Confirmed net principal finally reversed in this case, after any reinstatement of principal. Excludes fees and refunds. Zero means the confirmed net reversal is zero. Omitted when the net amount is not yet known. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getReversedMoney(): ?MoneyValue { return $this->get('reversed_money'); }
    public function hasReversedMoney(): bool { return $this->has('reversed_money'); }
    /** The issuer's case status, independent of the amount reversed. New values may be added. Read reversed_money for any confirmed amount. Value enum: "open", "won", "lost", "bank_return", "prevented", "other".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
