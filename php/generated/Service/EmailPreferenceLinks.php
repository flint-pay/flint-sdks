<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type EmailPreferenceLinkRequest array{
 *   token: string, // The signed token from the email's preference link, as the `flint_email_preference_token` the hosted preference page receives. It points to one sent email, which fixes the email address, the preference, the merchant, and the mode. A token that is malformed, unrecognized, from a closed sandbox, or from another merchant or mode than the calling key returns 404.
 * }
 */
final class EmailPreferenceLinks extends \Flint\Core\Service
{
    /**
     * Look up an email preference link
     *
     * @param EmailPreferenceLinkRequest $params
     * @throws \Flint\FlintException
     */
    public function lookup(#[\SensitiveParameter] array $params): \Flint\Model\EmailPreferenceLink
    {
        return $this->api->call('POST /v1/email-preference-links/lookup', [], $params, null);
    }

    /**
     * Unsubscribe an email preference link
     *
     * @param EmailPreferenceLinkRequest $params
     * @throws \Flint\FlintException
     */
    public function unsubscribe(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\EmailPreferenceLink
    {
        return $this->api->call('POST /v1/email-preference-links/unsubscribe', [], $params, $idempotencyKey);
    }
}
