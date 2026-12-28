<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $outstanding_money Money still owed on the bill, never below zero. Refunds return money already collected and do not add to it.
 * @property-read \Flint\Model\Money $paid_money Money collected toward the bill, net of reversed payments. Excludes written-off debt. On orders, dispute losses do not reduce this amount.
 * @property-read \Flint\Model\Money $refunded_money Money returned to the buyer from what was collected toward the bill. On orders, this counts successful refunds.
 * @property-read \Flint\Model\Money $written_off_money Owed money waived as uncollectible. Reduces outstanding_money without increasing paid_money or net_collected_money. Cannot be refunded or used to fund an exchange.
 */
class SettlementAmounts extends \Flint\FlintObject
{
    protected const FIELDS = ['outstanding_money', 'paid_money', 'refunded_money', 'written_off_money'];
    protected const TYPES = [
        'outstanding_money' => \Flint\Model\Money::class,
        'paid_money' => \Flint\Model\Money::class,
        'refunded_money' => \Flint\Model\Money::class,
        'written_off_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
