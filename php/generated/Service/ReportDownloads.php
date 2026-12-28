<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

final class ReportDownloads extends \Flint\Core\Service
{
    /**
     * Download a report
     *
     * @throws \Flint\FlintException
     */
    public function get(string $reportDownloadId): \Flint\Download
    {
        return $this->api->call('GET /v1/report-downloads/{report_download_id}', [$reportDownloadId], null, null);
    }
}
