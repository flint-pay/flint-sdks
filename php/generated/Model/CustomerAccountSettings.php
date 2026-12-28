<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BuyerCapabilities|null $buyer_capabilities Replaced as a whole: send every field you want to keep. What buyers may do to their own subscriptions in Flint's buyer account or through a customer session, in either mode. Merchant credentials are not bound by it. Buyers can always cancel. Written as a whole: an update that includes buyer_capabilities replaces the stored value, and each field it omits takes its default. Effective settings include every default.
 * @property-read string|null $merchant_account_url Your customer account page's URL, when you host it. `null` when you don't host the account.
 * @property-read 'flint_hosted'|'merchant_hosted'|string|null $mode Who hosts the customer account where buyers see their orders, subscriptions, returns, and invoices.
 * @property-read \Flint\Model\CustomerAccountPresentation|null $presentation Patch object: fields you send are applied, fields you omit are unchanged.
 * @property-read \Flint\Model\CustomerAccountRouteTemplates|null $route_templates Patch object: fields you send are applied, fields you omit are unchanged.
 */
class CustomerAccountSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_capabilities', 'merchant_account_url', 'mode', 'presentation', 'route_templates'];
    protected const TYPES = [
        'buyer_capabilities' => \Flint\Model\BuyerCapabilities::class,
        'presentation' => \Flint\Model\CustomerAccountPresentation::class,
        'route_templates' => \Flint\Model\CustomerAccountRouteTemplates::class,
    ] + parent::TYPES;
}
