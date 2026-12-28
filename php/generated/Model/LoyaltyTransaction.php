<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at When the resource was created.
 * @property-read string $customer_id The Flint ID of the customer.
 * @property-read string|null $description Description shown to the buyer. Null when no description is recorded.
 * @property-read list<\Flint\Model\LoyaltyTransactionEarning>|null $earnings Points per earning rule for program earns and earn reversals. Null when no program earning rules contributed to the posting.
 * @property-read string $loyalty_account_id The Flint ID of the account.
 * @property-read string $loyalty_program_id The Flint ID of the program.
 * @property-read string|null $loyalty_reward_id The related reward ID for a redemption or redemption reversal. Null when the posting has no associated reward. The reward must belong to the account's program.
 * @property-read string $loyalty_transaction_id The Flint ID of the transaction.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string|null $order_id The related order ID. Null when the posting has no associated order. On an API posting this labels the transaction without affecting order earning.
 * @property-read 'program'|'api'|string $origin Whether Flint or an API caller posted this entry.
 * @property-read int $points The signed change to the account's balance. Always nonzero.
 * @property-read 'earn'|'earn_reversal'|'redeem'|'redeem_reversal'|'adjustment'|'forfeiture'|string $transaction_type Why points were added or removed.
 */
class LoyaltyTransaction extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'customer_id', 'description', 'earnings', 'loyalty_account_id', 'loyalty_program_id', 'loyalty_reward_id', 'loyalty_transaction_id', 'metadata', 'order_id', 'origin', 'points', 'transaction_type'];
    protected const TYPES = [
        'earnings' => [\Flint\Model\LoyaltyTransactionEarning::class],
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}
