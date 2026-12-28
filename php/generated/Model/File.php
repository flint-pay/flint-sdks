<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'image/jpeg'|'image/png'|'image/webp'|string $content_type The stored image media type when ready; the declared upload media type otherwise.
 * @property-read string $created_at When the upload was created.
 * @property-read string|null $expires_at When this file expires if it stays in its current status. While awaiting_upload, equals upload.expires_at. While ready and unattached, 24 hours after processing or 7 days after its last detachment. Omitted while attached and in every other status.
 * @property-read 'image_unsupported'|'image_too_large'|'processing_failed'|string|null $failure_code A safe failure category, present only when failed. Unknown processing causes use processing_failed.
 * @property-read string $file_id The file's stable Flint ID.
 * @property-read int|null $height The stored image height in pixels, present only when ready.
 * @property-read 'product'|'product_variant'|'bundle'|'payment_link'|'subscription_plan'|'merchant_logo'|'merchant_icon'|string $purpose What the image is used for. Set when the file is created.
 * @property-read int $size_bytes The stored image size when ready; the declared upload size otherwise.
 * @property-read 'awaiting_upload'|'processing'|'ready'|'failed'|'expired'|string $status Where the file is in its lifecycle. Only a `ready` file can be attached.
 * @property-read list<'complete'|string> $supported_actions Lifecycle actions Flint accepts now. complete is offered while awaiting_upload or processing and remains accepted for completed files, returning the completed file. It can remain available after an attachment deadline expires until Flint removes the stored file. An in-progress completion can still return a transient refusal.
 * @property-read \Flint\Model\FileUpload|null $upload Present only in the create response while awaiting_upload. GET never returns upload credentials. PUT bytes before upload.expires_at, then complete the file.
 * @property-read string|null $url The canonical image URL, present when ready. It serves the image after the file is first attached. To preview before attaching, display the local image. Attach with images[].file_id or pass this URL as source_url.
 * @property-read int|null $width The stored image width in pixels, present only when ready.
 */
class File extends \Flint\FlintObject
{
    protected const FIELDS = ['content_type', 'created_at', 'expires_at', 'failure_code', 'file_id', 'height', 'purpose', 'size_bytes', 'status', 'supported_actions', 'upload', 'url', 'width'];
    protected const TYPES = [
        'upload' => \Flint\Model\FileUpload::class,
    ] + parent::TYPES;
}
