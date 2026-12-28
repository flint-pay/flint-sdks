<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'each'|'across'|string|null $allocation How the effect is applied across the matched items or charges. each applies the effect to every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken from each item. across applies the effect once to the matched set as a whole: a fixed amount_off is the whole amount one time (10 USD off the group total, not prorated per item), and a percent_off is taken from the combined subtotal. For percent_off the two produce the same total and differ only in how the discount is attributed to individual line items; for amount_off they differ by the number of matched items, so set it deliberately. Defaults to each for line_item and service_charge promotions and across for order promotions. max_discounted_quantity requires each.
 * @property-read \Flint\Model\Money $amount_off_money Positive fixed discount in the primary currency. allocation determines whether it applies to each matched item or once across the matched set.
 * @property-read 'subtotal_pre_tax'|'subtotal_post_tax'|string|null $calculation_basis What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`.
 * @property-read array<string, \Flint\Model\Money>|null $currency_options Alternative positive fixed discounts, keyed by currency code. Each Money currency must match its key.
 * @property-read \Flint\FlintObject|null $discounted_item_rules Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field.
 * @property-read \Flint\Model\PromotionRecurrenceForever|\Flint\Model\PromotionRecurrenceOnce|\Flint\Model\PromotionRecurrenceRepeating|null $recurrence Optional recurrence for subscription payments: once applies to the first charged payment, repeating applies for period_count charged payments, and forever applies to every payment. One-time orders apply the promotion once.
 * @property-read 'amount_off'|string $type Selects the amount_off discount effect and its allowed fields.
 */
class PromotionAmountOffMethod extends \Flint\FlintObject
{
    protected const FIELDS = ['allocation', 'amount_off_money', 'calculation_basis', 'currency_options', 'discounted_item_rules', 'recurrence', 'type'];
    protected const TYPES = [
        'amount_off_money' => \Flint\Model\Money::class,
        'currency_options' => ['*' => \Flint\Model\Money::class],
        'recurrence' => ['type' => ['forever' => \Flint\Model\PromotionRecurrenceForever::class, 'once' => \Flint\Model\PromotionRecurrenceOnce::class, 'repeating' => \Flint\Model\PromotionRecurrenceRepeating::class]],
    ] + parent::TYPES;
}
