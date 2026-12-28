<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $environment_grant_id The grant authorizing delivery from this merchant environment.
 * @property-read string $merchant_id The merchant the event concerns.
 * @property-read 'test'|'live'|string|null $mode Whether the installed merchant event came from live mode or a sandbox.
 * @property-read string $partner_app_install_id The install connecting the merchant to the partner app.
 * @property-read string|null $sandbox_id The sandbox the event came from, present only in test mode.
 */
class WebhookEventSource extends \Flint\FlintObject
{
    protected const FIELDS = ['environment_grant_id', 'merchant_id', 'mode', 'partner_app_install_id', 'sandbox_id'];
}
