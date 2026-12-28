<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\ReadinessAction> $next_actions Actions to complete this recommendation. Empty when no action is available. On merchant-owned accounts, the merchant uses the provider dashboard. On Flint-owned accounts, follow the action to create a merchant account session or complete verification in the Flint Dashboard. A session for `additional_account_information` collects current and future requirements without targeting specific fields.
 * @property-read 'additional_account_information'|'business_address'|'business_description'|'business_directors'|'business_executives'|'business_name'|'business_owners'|'business_phone'|'business_support_email'|'business_support_phone'|'business_support_url'|'business_tax_id'|'business_verification_document'|'business_website'|'identity_verification'|'merchant_category_code'|'owner_address'|'owner_additional_identity_document'|'owner_date_of_birth'|'owner_first_name'|'owner_identity_document'|'owner_last_name'|'owner_tax_id_last_four'|'payout_destination'|'payout_destination_ownership_document'|'representative_address'|'representative_additional_identity_document'|'representative_date_of_birth'|'representative_email'|'representative_first_name'|'representative_identity_document'|'representative_last_name'|'representative_phone'|'representative_tax_id'|'representative_tax_id_last_four'|'terms_acceptance'|'statement_descriptor'|string $requirement Flint requirement code. `identity_verification` means the person responsible for the account can verify their identity with the payment processor. New codes can appear. Treat an unknown code as `additional_account_information`.
 */
class ReadinessRecommendation extends \Flint\FlintObject
{
    protected const FIELDS = ['next_actions', 'requirement'];
    protected const TYPES = [
        'next_actions' => [\Flint\Model\ReadinessAction::class],
    ] + parent::TYPES;
}
