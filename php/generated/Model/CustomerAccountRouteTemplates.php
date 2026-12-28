<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $email_preferences Path under `merchant_account_url` for the email preferences page, with no placeholder. `null` when no template is set, so links land on `merchant_account_url`. Send null to clear it.
 * @property-read string|null $invoice Path under `merchant_account_url` for an invoice page, containing `{resource_id}` once. `null` when no template is set, so links land on `merchant_account_url`. Send null to clear it.
 * @property-read string|null $order Path under `merchant_account_url` for an order page, containing `{resource_id}` once. `null` when no template is set, so links land on `merchant_account_url`. Send null to clear it.
 * @property-read string|null $return Path under `merchant_account_url` for a return page, containing `{resource_id}` once. `null` when no template is set, so links land on `merchant_account_url`. Send null to clear it.
 * @property-read string|null $subscription Path under `merchant_account_url` for a subscription page, containing `{resource_id}` once. `null` when no template is set, so links land on `merchant_account_url`. Send null to clear it.
 */
class CustomerAccountRouteTemplates extends \Flint\FlintObject
{
    protected const FIELDS = ['email_preferences', 'invoice', 'order', 'return', 'subscription'];
}
