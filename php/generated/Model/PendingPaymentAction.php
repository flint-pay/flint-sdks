<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'payment_authentication'|'payment_method_authentication'|'card_presentment'|string $action_type Product-level action type. payment_authentication applies to a payment leg; payment_method_authentication applies to saving a future-billing payment method. card_presentment means present the card on the Tap to Pay reader in your app.
 * @property-read \Flint\Model\PaymentClientActionStripe|\Flint\Model\PaymentClientActionURL $client_action How to finish this step before continuing through Flint. Flint's API returns a Stripe client secret only for client_action_type stripe. The url branch carries a bearer URL; Stripe's authentication page receives what it needs to run the challenge.
 * @property-read string $expires_at When this step stops working. For a standalone payment intent, 12 hours after the step was created; for an order payment, when its attempt is canceled.
 * @property-read string $pending_action_id Stable Flint action ID. Use this to deduplicate a repeated action projection while resuming an attempt.
 * @property-read \Flint\Model\PendingPaymentActionSubject $subject The attempt subject that requires client action. Exactly one of payment_intent or setup_payment_source is present.
 */
class PendingPaymentAction extends \Flint\FlintObject
{
    protected const FIELDS = ['action_type', 'client_action', 'expires_at', 'pending_action_id', 'subject'];
    protected const TYPES = [
        'client_action' => ['type' => ['stripe' => \Flint\Model\PaymentClientActionStripe::class, 'url' => \Flint\Model\PaymentClientActionURL::class]],
        'subject' => \Flint\Model\PendingPaymentActionSubject::class,
    ] + parent::TYPES;
}
