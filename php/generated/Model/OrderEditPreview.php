<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\OrderEditPreviewAddition> $add_line_items The requested additions, in request order, priced and taxed. Empty when the request adds nothing.
 * @property-read \Flint\Model\Money $added_total_money The cost of the added lines: the sum of add_line_items[].total_money.
 * @property-read \Flint\Model\Money $amount_due_money What the added lines cost beyond the removed value and released charges. At most one of refund_money and amount_due_money is above zero, and refund_money minus amount_due_money equals removed_total_money plus the charges' amount_money minus added_total_money, plus any balance under the payment minimum that Flint waives, which is negative when the edit reverses an earlier waiver. An edit with an amount due can't be committed yet.
 * @property-read int $based_on_order_version The order version this calculation read. Eligibility and the refundable amount can change afterward, so calculate again before relying on it.
 * @property-read string $calculated_at When this preview was calculated.
 * @property-read list<\Flint\Model\OrderEditChargeRefund> $charge_refunds The charges that would be released, with the value and refund for each. Empty when the request lists no charges.
 * @property-read string $order_id The order evaluated by the preview.
 * @property-read \Flint\Model\Money $refund_money Money that would go back to the buyer. The removed value and released charges pay for added lines first, removals in request order and then charges, and the rest is refunded.
 * @property-read list<\Flint\Model\OrderEditRemoval> $remove_line_items The requested removals, in request order, each with its value and refund.
 * @property-read \Flint\Model\Money $removed_total_money The value of the removed units: the sum of remove_line_items[].total_money.
 */
class OrderEditPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['add_line_items', 'added_total_money', 'amount_due_money', 'based_on_order_version', 'calculated_at', 'charge_refunds', 'order_id', 'refund_money', 'remove_line_items', 'removed_total_money'];
    protected const TYPES = [
        'add_line_items' => [\Flint\Model\OrderEditPreviewAddition::class],
        'added_total_money' => \Flint\Model\Money::class,
        'amount_due_money' => \Flint\Model\Money::class,
        'charge_refunds' => [\Flint\Model\OrderEditChargeRefund::class],
        'refund_money' => \Flint\Model\Money::class,
        'remove_line_items' => [\Flint\Model\OrderEditRemoval::class],
        'removed_total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
