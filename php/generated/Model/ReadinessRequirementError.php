<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'statement_descriptor_mismatch'|'statement_descriptor_rejected'|'tax_id_mismatch'|'identity_mismatch'|'document_unreadable'|'document_expired'|'document_mismatch'|'document_rejected'|'invalid_value'|'terms_reacceptance_required'|'profile_field_rejected'|'verification_failed'|string $code Flint verification failure code. New codes may be added; use message and resolution for unknown codes.
 * @property-read string $message What could not be verified.
 * @property-read 'additional_account_information'|'business_address'|'business_description'|'business_directors'|'business_executives'|'business_name'|'business_owners'|'business_phone'|'business_support_email'|'business_support_phone'|'business_support_url'|'business_tax_id'|'business_verification_document'|'business_website'|'identity_verification'|'merchant_category_code'|'owner_address'|'owner_additional_identity_document'|'owner_date_of_birth'|'owner_first_name'|'owner_identity_document'|'owner_last_name'|'owner_tax_id_last_four'|'payout_destination'|'payout_destination_ownership_document'|'representative_address'|'representative_additional_identity_document'|'representative_date_of_birth'|'representative_email'|'representative_first_name'|'representative_identity_document'|'representative_last_name'|'representative_phone'|'representative_tax_id'|'representative_tax_id_last_four'|'terms_acceptance'|'statement_descriptor'|string $requirement Flint requirement codes. New codes can appear; treat an unknown code as additional_account_information.
 * @property-read string $resolution What the merchant should do to resolve the requirement.
 */
class ReadinessRequirementError extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'message', 'requirement', 'resolution'];
}
