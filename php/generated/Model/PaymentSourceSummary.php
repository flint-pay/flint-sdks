<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\PaymentSourceAchDebitSummary|null $ach_debit Bank account details. Present when type is ach_debit.
 * @property-read \Flint\Model\PaymentSourceCardSummary|null $card Card details. Present when type is card.
 * @property-read 'card'|'ach_debit'|'affirm'|string $type Funding-method family. Wallet payment options use card because their underlying funding source is a card.
 */
class PaymentSourceSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['ach_debit', 'card', 'type'];
    protected const TYPES = [
        'ach_debit' => \Flint\Model\PaymentSourceAchDebitSummary::class,
        'card' => \Flint\Model\PaymentSourceCardSummary::class,
    ] + parent::TYPES;
}
