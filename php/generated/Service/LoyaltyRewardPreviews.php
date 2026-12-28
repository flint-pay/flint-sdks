<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type LoyaltyRewardPreviewRequest array{
 *   order_id: string, // The order to evaluate.
 * }
 */
final class LoyaltyRewardPreviews extends \Flint\Core\Service
{
    /**
     * Preview loyalty rewards
     *
     * @param LoyaltyRewardPreviewRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params): \Flint\Model\LoyaltyRewardPreview
    {
        return $this->api->call('POST /v1/loyalty-reward-previews', [], $params, null);
    }
}
