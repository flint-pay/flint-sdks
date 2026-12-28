<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $can_pay Whether this allocation can be used for payment. False when a selected card needs authorization or the allocation cannot cover the balance while satisfying the processor minimum.
 * @property-read \Flint\Model\Money $gift_card_money Order balance allocated to the selected gift cards.
 * @property-read list<\Flint\Model\OrderGiftCardAllocation> $gift_cards The gift cards the estimate draws from, each with the amount it covers.
 * @property-read bool $is_reserved Whether this estimate reserves gift-card funds. Estimates currently return false.
 * @property-read int $order_version Order version used to calculate this gift card allocation. Read the order again if its version changed.
 * @property-read \Flint\Model\Money $processor_money Order balance remaining for the payment processor.
 */
class OrderGiftCardEstimate extends \Flint\FlintObject
{
    protected const FIELDS = ['can_pay', 'gift_card_money', 'gift_cards', 'is_reserved', 'order_version', 'processor_money'];
    protected const TYPES = [
        'gift_card_money' => \Flint\Model\Money::class,
        'gift_cards' => [\Flint\Model\OrderGiftCardAllocation::class],
        'processor_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
