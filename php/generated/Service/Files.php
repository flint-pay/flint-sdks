<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type CreateFileRequest array{
 *   content_type: 'image/jpeg'|'image/png'|'image/webp', // Media type of the image you will upload.
 *   purpose: 'product'|'product_variant'|'bundle'|'payment_link'|'subscription_plan'|'merchant_logo'|'merchant_icon', // What the image will be used for. Creating or completing merchant_logo and merchant_icon files changes shared branding and requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required. Partner install tokens need the purpose's scope too; merchant_logo and merchant_icon need merchants.profile.write and a live install token.
 *   size_bytes: int, // Size of the image you will upload, in bytes, from 1 to 5,242,880 (5 MiB).
 * }
 * @phpstan-type CompleteParams array{
 * }
 */
final class Files extends \Flint\Core\Service
{
    /**
     * Create a file
     *
     * @param CreateFileRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\File
    {
        return $this->api->call('POST /v1/files', [], $params, $idempotencyKey);
    }

    /**
     * Get a file
     *
     * @throws \Flint\FlintException
     */
    public function get(string $fileId): \Flint\Model\File
    {
        return $this->api->call('GET /v1/files/{file_id}', [$fileId], null, null);
    }

    /**
     * Complete a file
     *
     * @param CompleteParams $params
     * @throws \Flint\FlintException
     */
    public function complete(string $fileId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\File
    {
        return $this->api->call('POST /v1/files/{file_id}/complete', [$fileId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
