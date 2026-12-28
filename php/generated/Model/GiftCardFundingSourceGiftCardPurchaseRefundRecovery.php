<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $customer_id ID of the customer the funding is attributed to. Required for `external_payment` and `flint_manual_payment`; optional for `import`.
 * @property-read string $external_reference_id Your reference for the payment or import record that funded this value, such as a POS sale ID. Required; 1 to 255 characters.
 * @property-read 'gift_card_purchase_refund_recovery' $funding_source_type Where the value came from.
 * @property-read string|null $order_id ID of the order that funded the value. Required for `flint_manual_payment` and `store_credit`; not accepted for `external_payment` or `import`.
 * @property-read string|null $order_manual_payment_id ID of the manual payment on the order that funded the value. Required for `flint_manual_payment`.
 * @property-read string|null $payment_intent_id The original payment for flint_payment or store_credit value. For standalone paid funding, use a captured payment intent without an order_id. Order-linked payments fund purchased cards or store credit through their order.
 * @property-read string|null $refund_id Refund that issued this value. Present only when funding_source_type is store_credit.
 */
class GiftCardFundingSourceGiftCardPurchaseRefundRecovery extends \Flint\FlintObject
{
    protected const FIELDS = ['customer_id', 'external_reference_id', 'funding_source_type', 'order_id', 'order_manual_payment_id', 'payment_intent_id', 'refund_id'];
}
