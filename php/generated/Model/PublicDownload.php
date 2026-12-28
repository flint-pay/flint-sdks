<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $expires_at When the download stops working: 24 hours after the report succeeded. The report keeps status succeeded and this download object afterward; create a new report to get the file again.
 * @property-read string $report_download_id Identifier of this download, the last segment of url.
 * @property-read string $url Flint API URL for the file, not the file itself. Call it with the same API key; Flint answers 307 with a redirect to a private file URL that works for a few minutes. Request url again each time you need the file.
 */
class PublicDownload extends \Flint\FlintObject
{
    protected const FIELDS = ['expires_at', 'report_download_id', 'url'];

    /** @return array{expires_at: string, report_download_id: string, url: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
