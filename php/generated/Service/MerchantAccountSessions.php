<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type MerchantAccountSessionRefreshRequest array{
 *   launch_token: string, // The `launch_token` of the session to refresh. The response carries a new token to use for the next refresh.
 * }
 * @phpstan-type MerchantAccountSessionCreateRequest array{
 *   collection_strategy?: 'upfront'|'incremental', // Which requirements the session collects. If omitted, `incremental` for an account that hasn't finished onboarding, otherwise `upfront`. Only `account_onboarding` and `account_management` take it.
 *   components: list<'account_onboarding'|'account_management'|'payouts'|'balances'|'tax_documents'|'notification_banner'|'payments'>, // The embedded components the session opens, such as `account_onboarding`. Send each component once. A partner app install token can open only `account_onboarding` and `notification_banner`; another component returns `400 INVALID_REQUEST` with detail `NOT_ALLOWED`. With an API key or CLI login, `payments` also requires `payments.payment_intents.read` and `payments.disputes.write`; without them the request returns `403 INSUFFICIENT_SCOPE`.
 *   future_requirements?: 'omit'|'include', // Whether the session also collects requirements that will apply later. If omitted, `omit` while onboarding isn't finished or while something is due, otherwise `include`. Only `account_onboarding` and `account_management` take it.
 *   targeted_requirements?: list<'additional_account_information'|'business_address'|'business_description'|'business_directors'|'business_executives'|'business_name'|'business_owners'|'business_phone'|'business_support_email'|'business_support_phone'|'business_support_url'|'business_tax_id'|'business_verification_document'|'business_website'|'identity_verification'|'merchant_category_code'|'owner_address'|'owner_additional_identity_document'|'owner_date_of_birth'|'owner_first_name'|'owner_identity_document'|'owner_last_name'|'owner_tax_id_last_four'|'payout_destination'|'payout_destination_ownership_document'|'representative_address'|'representative_additional_identity_document'|'representative_date_of_birth'|'representative_email'|'representative_first_name'|'representative_identity_document'|'representative_last_name'|'representative_phone'|'representative_tax_id'|'representative_tax_id_last_four'|'terms_acceptance'|'statement_descriptor'>, // Flint requirement codes. New codes can appear; treat an unknown code as additional_account_information. At most 100 codes, each up to 255 UTF-8 bytes after trimming surrounding whitespace. Only `account_onboarding` takes them.
 * }
 */
final class MerchantAccountSessions extends \Flint\Core\Service
{
    /**
     * Refresh merchant account session
     *
     * @param MerchantAccountSessionRefreshRequest $params
     * @throws \Flint\FlintException
     */
    public function refresh(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\MerchantAccountSession
    {
        return $this->api->call('POST /v1/merchant-account-session-refreshes', [], $params, $idempotencyKey);
    }

    /**
     * Create merchant account session
     *
     * @param MerchantAccountSessionCreateRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\MerchantAccountSession
    {
        return $this->api->call('POST /v1/merchant-account-sessions', [], $params, $idempotencyKey);
    }
}
