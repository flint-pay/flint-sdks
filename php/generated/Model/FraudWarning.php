<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\Dispute|null $dispute Present only when `expand` includes `dispute`; `null` when expanded and there is no related dispute.
 * @property-read string|null $dispute_id The dispute that opened on this payment after the warning. `null` when no dispute has opened.
 * @property-read 'card_never_received'|'fraudulent_card_application'|'made_with_counterfeit_card'|'made_with_lost_card'|'made_with_stolen_card'|'unauthorized_use_of_card'|'other'|string $fraud_type The kind of fraud the card network reported.
 * @property-read string $fraud_warning_id Unique identifier for this fraud warning, prefixed `frw_`.
 * @property-read bool $is_actionable true until the payment is refunded in full, a dispute opens on it, or the card network marks the warning resolved; after that it stays false. A partial refund doesn't change it.
 * @property-read \Flint\Model\ExpandedPaymentIntentSummary|null $payment_intent Present only when `expand` includes `payment_intent`; `null` when expanded and there is no related payment intent.
 * @property-read string $payment_intent_id ID of the payment the warning is about.
 * @property-read \Flint\Model\FraudWarningPaymentSummary $payment_summary The payment's amount, buyer email, and card, for recognizing it.
 * @property-read string $reported_at RFC3339 timestamp.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class FraudWarning extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'dispute', 'dispute_id', 'fraud_type', 'fraud_warning_id', 'is_actionable', 'payment_intent', 'payment_intent_id', 'payment_summary', 'reported_at', 'updated_at'];
    protected const TYPES = [
        'dispute' => \Flint\Model\Dispute::class,
        'payment_intent' => \Flint\Model\ExpandedPaymentIntentSummary::class,
        'payment_summary' => \Flint\Model\FraudWarningPaymentSummary::class,
    ] + parent::TYPES;
}
