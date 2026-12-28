<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type PromotionRefInputPromotionID array{
 *   promotion_code?: string, // Human-entered promotion code to apply.
 *   promotion_id: string, // Promotion to apply by ID, including a code-gated promotion applied without a code. Counts only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
 * }
 * @phpstan-type PromotionRefInputPromotionCode array{
 *   promotion_code: string, // Human-entered promotion code to apply.
 *   promotion_id?: string, // Promotion to apply by ID, including a code-gated promotion applied without a code. Counts only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
 * }
 * @phpstan-type PromotionRefInput PromotionRefInputPromotionID|PromotionRefInputPromotionCode
 * @phpstan-type DiscountPreviewRequest array{
 *   discount?: array{
 *   promotion: PromotionRefInput, // The promotion to evaluate for the order.
 * }, // Promotion to preview. Manual discounts are not supported.
 *   order_id: string, // The order to evaluate. Checkout session credentials can use only their own order.
 * }
 */
final class DiscountPreviews extends \Flint\Core\Service
{
    /**
     * Create discount preview
     *
     * @param DiscountPreviewRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params): \Flint\Model\DiscountPreview
    {
        return $this->api->call('POST /v1/discount-previews', [], $params, null);
    }
}
