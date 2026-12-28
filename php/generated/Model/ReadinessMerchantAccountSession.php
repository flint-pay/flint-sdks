<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'upfront'|'incremental'|string $collection_strategy How onboarding collects requirements. upfront asks for everything the account will eventually need; incremental asks only for what is currently due.
 * @property-read list<'account_onboarding'|'account_management'|'payouts'|'balances'|'tax_documents'|'notification_banner'|'payments'|string> $components Flint components to request. Send this list as components in POST /v1/merchant-account-sessions.
 * @property-read 'omit'|'include'|string $future_requirements Whether onboarding also collects requirements the processor has scheduled for a future date. include collects them now; omit leaves them until they are due.
 * @property-read list<'additional_account_information'|'business_address'|'business_description'|'business_directors'|'business_executives'|'business_name'|'business_owners'|'business_phone'|'business_support_email'|'business_support_phone'|'business_support_url'|'business_tax_id'|'business_verification_document'|'business_website'|'identity_verification'|'merchant_category_code'|'owner_address'|'owner_additional_identity_document'|'owner_date_of_birth'|'owner_first_name'|'owner_identity_document'|'owner_last_name'|'owner_tax_id_last_four'|'payout_destination'|'payout_destination_ownership_document'|'representative_address'|'representative_additional_identity_document'|'representative_date_of_birth'|'representative_email'|'representative_first_name'|'representative_identity_document'|'representative_last_name'|'representative_phone'|'representative_tax_id'|'representative_tax_id_last_four'|'terms_acceptance'|'statement_descriptor'|string>|null $targeted_requirements Flint requirement codes. New codes can appear; treat an unknown code as additional_account_information.
 */
class ReadinessMerchantAccountSession extends \Flint\FlintObject
{
    protected const FIELDS = ['collection_strategy', 'components', 'future_requirements', 'targeted_requirements'];
}
