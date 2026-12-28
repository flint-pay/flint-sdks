<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $order_id ID of the original purchase order whose line item sold the gift card.
 * @property-read string $order_line_item_id ID of the order line item that sold the gift card.
 * @property-read string $original_gift_card_id ID of the gift card the purchase first issued, whose value a purchase refund or reversal removed.
 * @property-read string $original_gift_card_load_id ID of the load on the original card that the refund or reversal removed value from.
 * @property-read string $purchase_refund_allocation_id ID of the purchase refund entry on the original load whose removed value this load restores.
 * @property-read int $unit_ordinal Which unit of the line item's quantity the card was issued for, starting at 1.
 */
class GiftCardPurchaseRestoration extends \Flint\FlintObject
{
    protected const FIELDS = ['order_id', 'order_line_item_id', 'original_gift_card_id', 'original_gift_card_load_id', 'purchase_refund_allocation_id', 'unit_ordinal'];

    /** @return array{order_id: string, order_line_item_id: string, original_gift_card_id: string, original_gift_card_load_id: string, purchase_refund_allocation_id: string, unit_ordinal: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
