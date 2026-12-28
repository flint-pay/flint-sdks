<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type LookupEmailPreferencesRequest array{
 *   email: string, // Email address to look up. Matched after trimming surrounding whitespace and ignoring case, the way Flint matches unsubscribes.
 * }
 */
final class EmailPreferences extends \Flint\Core\Service
{
    /**
     * Look up email preferences
     *
     * @param LookupEmailPreferencesRequest $params
     * @throws \Flint\FlintException
     */
    public function lookup(#[\SensitiveParameter] array $params): \Flint\Model\CustomerEmailPreferences
    {
        return $this->api->call('POST /v1/email-preferences/lookup', [], $params, null);
    }
}
