<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\OrderRefundPreviewLineAmount>|null $line_items The amount for each line item in the request, in request order. Present when the request names line items.
 * @property-read list<\Flint\Model\RefundTenderEstimateGiftCardRedemption|\Flint\Model\RefundTenderEstimatePaymentIntent> $tender_estimates The estimated amount for each original payment intent and gift card, in refund order. Their amounts add up to the refund total. Sum by tender_type for the totals that would return to the original payments and to the original gift cards.
 */
class OrderRefundPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['line_items', 'tender_estimates'];
    protected const TYPES = [
        'line_items' => [\Flint\Model\OrderRefundPreviewLineAmount::class],
        'tender_estimates' => [['tender_type' => ['gift_card_redemption' => \Flint\Model\RefundTenderEstimateGiftCardRedemption::class, 'payment_intent' => \Flint\Model\RefundTenderEstimatePaymentIntent::class]]],
    ] + parent::TYPES;
}
