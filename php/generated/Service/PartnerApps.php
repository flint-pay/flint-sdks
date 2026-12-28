<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type PartnerAppPaymentSplitsInput array{
 *   seller_terms_url: string, // The marketplace's terms for its sellers, as an HTTPS URL of at most 2,048 characters. The consent screen links it.
 * }
 * @phpstan-type PartnerAppPermissionManifestEntryRequestInput array{
 *   description: string, // What the permission lets the app do, shown to merchants when they approve the install.
 *   optional?: bool, // Whether the merchant can decline this permission when they approve the install. Defaults to false: the permission is required and is always granted.
 *   permission_id: string, // The permission's ID, which you choose and which must be unique within the manifest. Authorization requests name permissions by this ID in scope, and the code exchange returns the granted IDs as its scope.
 *   required_scopes: list<string>, // The Flint API scopes the permission grants, at least one. Each must be a scope partner installs allow; the scope catalog lists them. Duplicates are dropped.
 *   title: string, // A short name for the permission, shown to merchants when they approve the install. It can't contain a link or an email address.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type PlatformFeeCapInput array{
 *   fixed_fee_currency_options?: array<string, Money>, // The fixed part of the cap per payment, keyed by currency code, added to the percentage part: 30 USD minor units with percent 1 is 1% + 0.30 USD. Optional. Each is from 1 minor unit to the same currency's maximum, and a currency needs a maximum to have one; otherwise INVALID_REQUEST with INVALID_VALUE on the entry. Each key must equal its Money's currency. Only USD today.
 *   maximum_fee_currency_options: array<string, Money>, // The maximum fee on one payment, keyed by currency code: from 1 to 1,000,000 minor units ($0.01 to $10,000.00). Each key must equal its Money's currency. Only USD today.
 *   percent: int|float, // The percentage part of the cap, in percent: from 0 to 25, with up to four decimal places. 2.5 means 2.5%. 0 needs a fixed part in every currency with a maximum, so the cap is a flat fee per payment; otherwise INVALID_REQUEST with INVALID_VALUE on the maximum of the currency without one.
 * }
 * @phpstan-type PartnerAppPlatformProfileInput array{
 *   estimated_merchant_count: int, // Merchants the platform expects to serve on Flint in the next 12 months, from 1 to 1,000,000.
 *   estimated_monthly_volume_money: Money, // Monthly payment volume the platform expects across those merchants in 12 months. Above zero, in USD.
 *   merchant_description: string, // The kinds of merchants the platform serves, in 1 to 500 characters.
 *   merchant_onboarding_description: string, // How the platform onboards and monitors its merchants, in 1 to 2,000 characters.
 *   product_description: string, // What the platform's product does, in 1 to 1,000 characters.
 *   support_email: string, // Where the platform's merchants get support. Use your own support address. withflintpay.com and its subdomains are reserved for Flint. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   support_phone?: string, // Support phone number in E.164 format, such as +14155550123. Optional.
 *   website_url: string, // The platform's website, as an https URL.
 * }
 * @phpstan-type CreatePartnerAppRequest array{
 *   api_version?: string, // API version for requests the app makes with its install tokens that send no Flint-Version header. Defaults to the version of this request. Any supported version is accepted.
 *   client_secret_enabled?: bool, // Defaults to false: no client secret is generated. Register a public key, JWKS URL, or workload identity to authenticate with a client assertion. Set true explicitly to issue a client secret at creation.
 *   default_requested_permissions?: list<string>, // IDs of the permissions requested when an authorization request sends no scope. Each must be in permission_manifest. Defaults to every permission that isn't optional.
 *   merchant_action_url?: string, // Where Flint sends an owner of a merchant this app created through a merchant signup when an email asks them to act, such as to finish verification. An absolute `https` URL of at most 2,048 characters, without userinfo or a fragment. It may have a query: Flint adds `flint_*` query parameters and replaces any it already has. Once the app has a `platform_profile`, its registrable domain must equal that of `platform_profile.website_url`, or the write fails with 400 `INVALID_VALUE` at the field written. Setting it requests the `create_merchants` platform capability. After Flint first approves or limits the platform, a change to another registrable domain routes after 72 hours, and every change is emailed to the owning merchant's owners and admins. Optional; set it now or later with PATCH.
 *   name: string, // The app's name, shown to merchants on the consent screen and in Flint's emails, at most 100 characters, without links or email addresses. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   payment_splits?: PartnerAppPaymentSplitsInput, // Declares that the app's owner sends splits of the payments it collects to sellers that install the app, with the seller terms sellers approve on the consent screen. Optional. Setting it doesn't need platform approval, so test installs can use it right away; it requests the payment_splits platform capability, which live splits need.
 *   permission_manifest: list<PartnerAppPermissionManifestEntryRequestInput>, // Permissions the app can request from merchants. At least one is required. Each lists the Flint scopes it grants.
 *   platform_fee_cap?: PlatformFeeCapInput, // The most a platform fee can take from one payment the app creates with a partner app token. Merchants see it on the consent screen and approve it when they install the app. Optional. Setting it doesn't need platform approval, so test installs can use it right away.
 *   platform_profile?: PartnerAppPlatformProfileInput, // The platform profile Flint reviews before it approves the app as a platform. Optional; set it now or later with PATCH. support_email, website_url and support_phone are shown to merchants on the consent screen and install resource.
 *   redirect_uris: list<string>, // Redirect URIs the app can use after authorization. Each must be an absolute HTTPS URL, or HTTP on localhost or a loopback address, with no fragment. At least one is required.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Apply only if the app has this version.
 * }
 * @phpstan-type UpdatePartnerAppRequest array{
 *   api_version?: string, // The API version to use for requests the app's tokens make without a Flint-Version header, as a supported release date. A retired or unknown version is rejected, and `null` is rejected. An upgrade offers a rollback through api_version_previous for 30 days. You can set any supported version after that. Send expected_api_version to apply the change only if the current version is the one you read.
 *   client_secret_enabled?: bool, // Set true to issue a client secret when secret authentication is disabled. The response returns the secret once; setting true when already enabled does not rotate or reveal it. Set false to end current and previous secrets immediately.
 *   default_requested_permissions?: list<string>, // Replaces the default requested permission IDs. Each ID must exist in the manifest.
 *   expected_api_version?: string, // Apply api_version only if this matches the resource's current api_version. A mismatch returns HTTP 409. Requires api_version; null is not accepted.
 *   expected_version?: int, // Apply only if this matches the app’s current version. Required with permission_manifest, platform_fee_cap, merchant_action_url and payment_splits; a mismatch returns HTTP 409 VERSION_CONFLICT.
 *   merchant_action_url?: string|null, // Where Flint sends an owner of a merchant this app created through a merchant signup when an email asks them to act, such as to finish verification. An absolute `https` URL of at most 2,048 characters, without userinfo or a fragment. It may have a query: Flint adds `flint_*` query parameters and replaces any it already has. Once the app has a `platform_profile`, its registrable domain must equal that of `platform_profile.website_url`, or the write fails with 400 `INVALID_VALUE` at the field written. Setting it requests the `create_merchants` platform capability. After Flint first approves or limits the platform, a change to another registrable domain routes after 72 hours, and every change is emailed to the owning merchant's owners and admins. Requires expected_version, because it decides where every merchant the app created is sent from Flint's emails. Send null to clear it: emails then lead to Flint, and new merchant signups are refused until you set it again.
 *   name?: string, // The app's name, shown to merchants on the consent screen and in Flint's emails, at most 100 characters, without links or email addresses. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   payment_splits?: PartnerAppPaymentSplitsInput|null, // Replaces the whole payment_splits declaration. Sellers that already approved keep the seller terms they approved; merchants that authorize afterwards approve the new seller_terms_url. Send null to remove it, which ends every seller's approval at once: a seller must authorize the app again after you declare it again. Requires expected_version. Setting it doesn't need platform approval, and an unchanged declaration changes nothing.
 *   permission_manifest?: list<PartnerAppPermissionManifestEntryRequestInput>, // Replaces the whole manifest. Existing permissions can drop scopes but cannot gain them; existing grants narrow immediately. Requires expected_version.
 *   platform_fee_cap?: PlatformFeeCapInput|null, // Replaces the whole platform fee cap. Lowering percent or a maximum, or removing a currency, lowers the cap every merchant approved at once. Raising either, or adding a currency, changes no install: each merchant must authorize the app again to approve the higher cap. Send null to remove the cap from the app and every install. Requires expected_version. Setting it doesn't need platform approval, and an unchanged cap changes nothing.
 *   platform_profile?: PartnerAppPlatformProfileInput|null, // Replaces the whole platform profile, which Flint reviews before it approves the app as a platform. support_email, website_url and support_phone are shown to merchants on the consent screen and install resource. Every field is validated together. Send null to remove it while platform.status is not_started; afterwards null returns 400 INVALID_REQUEST with detail NOT_ALLOWED, and edits are recorded for Flint's review without changing platform.status. An unchanged profile changes nothing.
 *   redirect_uris?: list<string>, // Replaces the entire list of registered redirect URIs.
 * }
 * @phpstan-type AcceptPartnerAppPlatformTermsRequest array{
 *   expected_version?: int, // Accept only if this matches the app's current version. A mismatch returns HTTP 409 VERSION_CONFLICT.
 *   platform_terms_version: string, // The platform terms version you accept: the app's platform.current_terms.platform_terms_version. Any other value returns 400 INVALID_REQUEST with detail INVALID_VALUE.
 * }
 * @phpstan-type ListCredentialsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type PartnerAppCredentialPublicKeyInput array{
 *   jwk: array<string, mixed>, // A public JSON Web Key. Private key and symmetric key members are rejected.
 * }
 * @phpstan-type CreatePartnerAppCredentialPublicKeyRequest array{
 *   modes?: list<'live'|'test'>, // Modes this credential can mint partner app tokens for, with grant_type=client_credentials or an authorization code exchange. Defaults to ["live", "test"]. Send ["test"] for a staging or CI deployment so its key can't mint live tokens. A mint for another mode returns 400 unauthorized_client. Can't be changed after creation.
 *   name?: string, // Optional name to identify this credential. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   public_key: PartnerAppCredentialPublicKeyInput, // The public JSON Web Key to register. Required when type is public_key and not accepted otherwise.
 *   type: 'public_key', // Credential type.
 * }
 * @phpstan-type PartnerAppCredentialJWKSURLInput array{
 *   url: string, // HTTPS URL with a DNS host, optional port 443, no userinfo or fragment, and an optional query. Flint API hosts and nonpublic destinations are rejected. The URL must serve a JSON Web Key Set with 1 to 10 supported public signing keys; unusable keys are ignored and don't count.
 * }
 * @phpstan-type CreatePartnerAppCredentialJWKSURLRequest array{
 *   jwks_url: PartnerAppCredentialJWKSURLInput, // The JSON Web Key Set URL to register. Required when type is jwks_url and not accepted otherwise.
 *   modes?: list<'live'|'test'>, // Modes this credential can mint partner app tokens for, with grant_type=client_credentials or an authorization code exchange. Defaults to ["live", "test"]. Send ["test"] for a staging or CI deployment so its key can't mint live tokens. A mint for another mode returns 400 unauthorized_client. Can't be changed after creation.
 *   name?: string, // Optional name to identify this credential. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   type: 'jwks_url', // Credential type.
 * }
 * @phpstan-type WorkloadIdentityClaimConditionInput array{
 *   claim: string, // Literal top-level scalar claim name. Registered JWT claims are reserved.
 *   match?: 'exact'|'glob', // How `value` is compared with the claim. Defaults to exact.
 *   value: string, // The value the claim must have, not empty. Strings compare as sent, booleans as `true` or `false`, and numbers as canonical decimal text. A claim that is missing, `null`, an array, or an object never matches.
 * }
 * @phpstan-type PartnerAppCredentialWorkloadIdentityInput array{
 *   audience?: string, // Token audience. Defaults to Flint's configured issuer URL when omitted.
 *   claim_conditions?: list<WorkloadIdentityClaimConditionInput>, // Bounded value array of at most 10 top-level scalar claim conditions. Defaults to []. A glob requires an exact condition; shared issuers require tenant pinning.
 *   issuer: string, // Immutable public HTTPS issuer with a DNS host, optional port 443, and no userinfo, query, or fragment. Compared exactly. Must publish valid OIDC discovery metadata.
 *   subject: string, // Exact token subject. Google Cloud subjects must be numeric.
 * }
 * @phpstan-type CreatePartnerAppCredentialWorkloadIdentityRequest array{
 *   modes?: list<'live'|'test'>, // Modes this credential can mint partner app tokens for, with grant_type=client_credentials or an authorization code exchange. Defaults to ["live", "test"]. Send ["test"] for a staging or CI deployment so its key can't mint live tokens. A mint for another mode returns 400 unauthorized_client. Can't be changed after creation.
 *   name?: string, // Optional name to identify this credential. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   type: 'workload_identity', // Credential type.
 *   workload_identity: PartnerAppCredentialWorkloadIdentityInput, // The external OIDC identity to register. Required when type is workload_identity and not accepted otherwise.
 * }
 * @phpstan-type CreatePartnerAppCredentialRequest CreatePartnerAppCredentialPublicKeyRequest|CreatePartnerAppCredentialJWKSURLRequest|CreatePartnerAppCredentialWorkloadIdentityRequest
 * @phpstan-type ListInstallsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   merchant_id?: string, // Filter by installed merchant ID.
 *   status?: list<'pending_exchange'|'active'|'revoked'>, // Filter by install status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type RotatePartnerAppSecretRequest array{
 *   expected_version?: int, // Rotate only if this matches the app's current version. A mismatch returns HTTP 409 VERSION_CONFLICT.
 *   expire_previous_secret_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 * }
 */
final class PartnerApps extends \Flint\Core\Service
{
    /**
     * List partner apps
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PartnerApp>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/partner-apps', [], $params, null);
    }

    /**
     * Create partner app
     *
     * @param CreatePartnerAppRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PartnerAppWithSecret
    {
        return $this->api->call('POST /v1/partner-apps', [], $params, $idempotencyKey);
    }

    /**
     * Delete partner app
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $partnerAppId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PartnerApp
    {
        return $this->api->call('DELETE /v1/partner-apps/{partner_app_id}', [$partnerAppId], $params, $idempotencyKey);
    }

    /**
     * Get partner app
     *
     * @throws \Flint\FlintException
     */
    public function get(string $partnerAppId): \Flint\Model\PartnerApp
    {
        return $this->api->call('GET /v1/partner-apps/{partner_app_id}', [$partnerAppId], null, null);
    }

    /**
     * Update partner app
     *
     * @param UpdatePartnerAppRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $partnerAppId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PartnerAppWithSecret
    {
        return $this->api->call('PATCH /v1/partner-apps/{partner_app_id}', [$partnerAppId], $params, $idempotencyKey);
    }

    /**
     * Accept platform terms
     *
     * @param AcceptPartnerAppPlatformTermsRequest $params
     * @throws \Flint\FlintException
     */
    public function acceptPlatformTerms(string $partnerAppId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PartnerApp
    {
        return $this->api->call('POST /v1/partner-apps/{partner_app_id}/accept-platform-terms', [$partnerAppId], $params, $idempotencyKey);
    }

    /**
     * List partner app credentials
     *
     * @param ListCredentialsParams $params
     * @return \Flint\Page<\Flint\Model\PartnerAppCredential>
     * @throws \Flint\FlintException
     */
    public function listCredentials(string $partnerAppId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/partner-apps/{partner_app_id}/credentials', [$partnerAppId], $params, null);
    }

    /**
     * Create partner app credential
     *
     * @param CreatePartnerAppCredentialRequest $params
     * @throws \Flint\FlintException
     */
    public function createCredential(string $partnerAppId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PartnerAppCredential
    {
        return $this->api->call('POST /v1/partner-apps/{partner_app_id}/credentials', [$partnerAppId], $params, $idempotencyKey);
    }

    /**
     * Remove partner app credential
     *
     * @throws \Flint\FlintException
     */
    public function deleteCredential(string $partnerAppId, string $partnerAppCredentialId, ?string $idempotencyKey = null): \Flint\Model\PartnerAppCredential
    {
        return $this->api->call('DELETE /v1/partner-apps/{partner_app_id}/credentials/{partner_app_credential_id}', [$partnerAppId, $partnerAppCredentialId], null, $idempotencyKey);
    }

    /**
     * Get partner app credential
     *
     * @throws \Flint\FlintException
     */
    public function getCredential(string $partnerAppId, string $partnerAppCredentialId): \Flint\Model\PartnerAppCredential
    {
        return $this->api->call('GET /v1/partner-apps/{partner_app_id}/credentials/{partner_app_credential_id}', [$partnerAppId, $partnerAppCredentialId], null, null);
    }

    /**
     * List partner app installs
     *
     * @param ListInstallsParams $params
     * @return \Flint\Page<\Flint\Model\PartnerAppInstall>
     * @throws \Flint\FlintException
     */
    public function listInstalls(string $partnerAppId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/partner-apps/{partner_app_id}/installs', [$partnerAppId], $params, null);
    }

    /**
     * Get partner app install
     *
     * @throws \Flint\FlintException
     */
    public function getInstall(string $partnerAppId, string $partnerAppInstallId): \Flint\Model\PartnerAppInstall
    {
        return $this->api->call('GET /v1/partner-apps/{partner_app_id}/installs/{partner_app_install_id}', [$partnerAppId, $partnerAppInstallId], null, null);
    }

    /**
     * Revoke environment grant
     *
     * @throws \Flint\FlintException
     */
    public function revokeEnvironmentGrant(string $partnerAppId, string $partnerAppInstallId, string $environmentGrantId, ?string $idempotencyKey = null): \Flint\Model\PartnerAppInstallWithEndedAccess
    {
        return $this->api->call('POST /v1/partner-apps/{partner_app_id}/installs/{partner_app_install_id}/environment-grants/{environment_grant_id}/revoke', [$partnerAppId, $partnerAppInstallId, $environmentGrantId], null, $idempotencyKey);
    }

    /**
     * Revoke partner app install
     *
     * @throws \Flint\FlintException
     */
    public function revokeInstall(string $partnerAppId, string $partnerAppInstallId, ?string $idempotencyKey = null): \Flint\Model\PartnerAppInstallWithEndedAccess
    {
        return $this->api->call('POST /v1/partner-apps/{partner_app_id}/installs/{partner_app_install_id}/revoke', [$partnerAppId, $partnerAppInstallId], null, $idempotencyKey);
    }

    /**
     * Rotate partner app secret
     *
     * @param RotatePartnerAppSecretRequest $params
     * @throws \Flint\FlintException
     */
    public function rotateSecret(string $partnerAppId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PartnerAppWithRotatedSecret
    {
        return $this->api->call('POST /v1/partner-apps/{partner_app_id}/rotate-secret', [$partnerAppId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
