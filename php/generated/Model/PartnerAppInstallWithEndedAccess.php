<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $deleted_webhook_endpoint_ids Webhook endpoints this request deleted because they were linked to this install. Sandbox endpoints stop receiving events immediately and are removed within seconds. Empty when no endpoints ended.
 * @property-read list<string> $revoked_api_key_ids API keys this request revoked because they were linked to this install, live keys first. Empty when no keys ended or a previous request already revoked them.
 */
class PartnerAppInstallWithEndedAccess extends \Flint\Model\PartnerAppInstall
{
    protected const FIELDS = ['deleted_webhook_endpoint_ids', 'revoked_api_key_ids'];
}
