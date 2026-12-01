<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $original_gift_card_money
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $original_payment_money
 * Presence-aware input; omitted fields throw when accessed. */
final class OrderRefundPreviewInput extends Model {
    /** @param array{'original_gift_card_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'original_payment_money': MoneyValueInput|array<array-key, mixed>|\stdClass, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderRefundPreviewInput')); }
    /** The total that would return to the original gift cards. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When original_gift_card_money is omitted; use hasOriginalGiftCardMoney() or valueOrDefault().
     */
    public function getOriginalGiftCardMoney(): mixed { return $this->get('original_gift_card_money'); }
    public function hasOriginalGiftCardMoney(): bool { return $this->has('original_gift_card_money'); }
    /** The total that would return to the original payments. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When original_payment_money is omitted; use hasOriginalPaymentMoney() or valueOrDefault().
     */
    public function getOriginalPaymentMoney(): mixed { return $this->get('original_payment_money'); }
    public function hasOriginalPaymentMoney(): bool { return $this->has('original_payment_money'); }
}
