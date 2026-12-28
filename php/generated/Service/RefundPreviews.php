<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type RefundCharge array{
 *   amount_money?: Money, // Amount to refund from this charge. Omit it to refund the charge's full remaining amount.
 *   order_charge_id: string, // ID of the order charge to refund.
 * }
 * @phpstan-type OrderRefundPreviewLine array{
 *   amount_money?: Money, // Amount to refund for this line. Omit when specifying the number of units instead.
 *   order_line_item_id: string, // ID of the order line to refund.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 * }
 * @phpstan-type OrderRefundPreviewRequest array{
 *   amount_money?: Money, // The total to refund. Required for amount refunds and omitted for targets refunds.
 *   charges?: list<RefundCharge>, // Order charges to refund. For a targets refund, send at least one line item or charge. Omit for amount refunds.
 *   line_items?: list<OrderRefundPreviewLine>, // Order lines to refund. For a targets refund, send at least one line item or charge. Omit for amount refunds.
 *   order_id: string, // ID of the order to refund.
 *   refund_type: 'amount'|'targets', // How you specify what to refund.
 * }
 */
final class RefundPreviews extends \Flint\Core\Service
{
    /**
     * Preview an order refund
     *
     * @param OrderRefundPreviewRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params): \Flint\Model\OrderRefundPreview
    {
        return $this->api->call('POST /v1/refund-previews', [], $params, null);
    }
}
