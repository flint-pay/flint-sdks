<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\SignedMoney $available_credit_effect_money Signed change in available billing credit. credit_issued increases it; credit_applied and credit_refunded decrease it. Other entry types do not change it.
 * @property-read string|null $balance_transaction_id Balance transaction for this collection or collection reversal, when present. A custom_domain_collection paid from your Flint balance gets it when the balance transaction posts, usually within a few minutes of the entry, and it never changes after that. One paid by card never has it.
 * @property-read string $created_at When Flint inserted the entry. Never changes and is never backdated from occurred_at. Overlap created_after passes by a few minutes and deduplicate by merchant_billing_entry_id to pick up late commits.
 * @property-read string $description Human-readable description of the billing event.
 * @property-read string|null $dispute_id Related dispute, when the entry is associated with a dispute.
 * @property-read 'bank_verification'|'failed_ach_payment'|'ach_dispute'|'card_dispute'|'card_dispute_countered'|'external_paid_order_overage'|string|null $event_fee_type Event fee category. Present only for event_fee entries. card_dispute and card_dispute_countered apply only when Flint paid the processor's dispute fee; a fee already deducted from your balance is recorded on the dispute balance transaction instead.
 * @property-read string $merchant_billing_entry_id Stable entry ID. Re-reading an entry returns the same values, except that balance_transaction_id can be added once to a custom_domain_collection.
 * @property-read string|null $merchant_billing_invoice_id Related invoice issued by Flint, when applicable.
 * @property-read \Flint\Model\SignedMoney $net_billing_effect_money Signed outstanding effect minus the available credit effect. Charges and collection_reversal are positive; credit_issued, collection, custom_domain_collection, and write_off are negative; credit_refunded is positive; credit_applied is zero; correction may be positive or negative.
 * @property-read string $occurred_at When the billing event happened. An entry can be recorded after entries that occurred later.
 * @property-read \Flint\Model\SignedMoney $outstanding_effect_money Signed change in the amount owed Flint. Charges (event_fee, invoice, custom_domain) and collection_reversal increase it; credit_applied, collection, custom_domain_collection, and write_off decrease it; correction may increase or decrease it. Credit issuance and refund do not change it.
 * @property-read string|null $payment_intent_id Related payment intent, when the entry is associated with a payment.
 * @property-read string|null $related_merchant_billing_entry_id Entry corrected, credited, collected, reversed, or written off by this entry, when applicable.
 * @property-read 'event_fee'|'invoice'|'custom_domain'|'custom_domain_collection'|'correction'|'credit_issued'|'credit_applied'|'credit_refunded'|'collection'|'collection_reversal'|'write_off'|string $type The billing event represented by this entry.
 */
class MerchantBillingEntry extends \Flint\FlintObject
{
    protected const FIELDS = ['available_credit_effect_money', 'balance_transaction_id', 'created_at', 'description', 'dispute_id', 'event_fee_type', 'merchant_billing_entry_id', 'merchant_billing_invoice_id', 'net_billing_effect_money', 'occurred_at', 'outstanding_effect_money', 'payment_intent_id', 'related_merchant_billing_entry_id', 'type'];
    protected const TYPES = [
        'available_credit_effect_money' => \Flint\Model\SignedMoney::class,
        'net_billing_effect_money' => \Flint\Model\SignedMoney::class,
        'outstanding_effect_money' => \Flint\Model\SignedMoney::class,
    ] + parent::TYPES;
}
