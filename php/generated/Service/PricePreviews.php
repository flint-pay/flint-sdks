<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type PricePreviewLineInput array{
 *   quantity: int, // The quantity to price on this line must be a whole number because fractional quantities are not supported.
 *   variant_id: string, // Flint catalog variant ID. Gift card variants are refused.
 * }
 * @phpstan-type CreatePricePreviewRequest array{
 *   customer_id?: string, // Customer whose prices to use. Omit to use the variants' default schedules.
 *   line_items: list<PricePreviewLineInput>, // Catalog variant lines to price independently. Repeated variant IDs are allowed.
 * }
 */
final class PricePreviews extends \Flint\Core\Service
{
    /**
     * Preview catalog prices
     *
     * @param CreatePricePreviewRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params): \Flint\Model\PricePreview
    {
        return $this->api->call('POST /v1/price-previews', [], $params, null);
    }
}
