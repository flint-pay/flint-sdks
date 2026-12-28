<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $address_autocomplete_enabled Whether checkout offers address suggestions while the buyer enters an address.
 * @property-read 'off'|'optional'|'required'|string|null $company_name_collection Whether checkout asks for the buyer’s company name.
 * @property-read \Flint\Model\CheckoutMarketingOptIn|null $marketing_opt_in Whether checkout shows the buyer an optional marketing opt-in.
 * @property-read bool|null $require_billing_address Whether checkout requires the buyer's billing address.
 * @property-read bool|null $require_email Whether checkout requires the buyer's email address. Subscription plan sessions always require email, so only true is allowed with type: subscription_plan.
 * @property-read bool|null $require_phone Whether checkout requires the buyer's phone number.
 */
class CheckoutBuyerFields extends \Flint\FlintObject
{
    protected const FIELDS = ['address_autocomplete_enabled', 'company_name_collection', 'marketing_opt_in', 'require_billing_address', 'require_email', 'require_phone'];
    protected const TYPES = [
        'marketing_opt_in' => \Flint\Model\CheckoutMarketingOptIn::class,
    ] + parent::TYPES;
}
