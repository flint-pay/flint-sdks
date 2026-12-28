<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CardDetails $card Brand, last four digits and expiry of the saved card.
 * @property-read string $flint_wallet_card_id Opaque handle for this card at this store. Handles differ across stores and cannot be used at another store.
 * @property-read string|null $store_payment_method_id The store's independent card copy. `null` when this store does not hold a copy. A pending copy still needs confirmation before use.
 */
class BuyerFlintWalletCard extends \Flint\FlintObject
{
    protected const FIELDS = ['card', 'flint_wallet_card_id', 'store_payment_method_id'];
    protected const TYPES = [
        'card' => \Flint\Model\CardDetails::class,
    ] + parent::TYPES;
}
