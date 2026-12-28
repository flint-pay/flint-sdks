<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $expires_at When the signed upload URL expires, 15 minutes after creation. Create a new file if it expires.
 * @property-read array<string, string> $headers Headers to send verbatim with the upload.
 * @property-read 'PUT'|string $method HTTP method to upload the bytes with.
 * @property-read string|null $url A signed upload target. Send the bytes with method and headers verbatim; keep the URL out of logs. Returned only to the credential that created it, and omitted when another credential replays the request.
 */
class FileUpload extends \Flint\FlintObject
{
    protected const FIELDS = ['expires_at', 'headers', 'method', 'url'];
    protected const TYPES = [
        'headers' => ['*' => null],
    ] + parent::TYPES;
}
