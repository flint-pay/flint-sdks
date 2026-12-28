<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type SellerTaxAttestationInput array{
 *   disclosure_version: string, // Current disclosure version from GET /v1/tax-connection. Send only after the seller agrees to every rendered statement.
 * }
 * @phpstan-type ConnectTaxConnectionRequest array{
 *   expected_version?: int, // Resource version last read by the caller. Omit to apply the change to the current resource.
 *   legal_address?: AddressInput, // Test mode only. Business address to use as the sandbox tax origin, overriding verified live details or the merchant profile on initial setup. Omit to use those defaults. Retries and reconnects retain the attested address; after the tax account exists, an explicit address must match it. Live mode rejects this field with INVALID_REQUEST.
 *   seller_attestation: SellerTaxAttestationInput, // Presence records the seller's agreement to the named disclosure version.
 * }
 * @phpstan-type DisconnectTaxConnectionRequest array{
 *   expected_version?: int, // Resource version last read by the caller. Omit to apply the change to the current resource.
 *   tax_default_behavior: 'turn_off'|'keep', // Choose turn_off to stop adding tax to new orders that inherit the default, or keep to leave the default unchanged. Keep refuses those orders and holds subscription renewals until automatic tax is reconnected or the default is turned off. Neither choice turns tax on.
 * }
 * @phpstan-type ListTaxRegistrationsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 100.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'pending'|'scheduled'|'active'|'ended'|'rejected'|'removed'>, // Return registrations with these statuses. Removed registrations never list. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   state?: list<'BC'|'MB'|'QC'|'SK'|'AL'|'AK'|'AZ'|'AR'|'CA'|'CO'|'CT'|'DC'|'FL'|'GA'|'HI'|'ID'|'IL'|'IN'|'IA'|'KS'|'KY'|'LA'|'ME'|'MD'|'MA'|'MI'|'MN'|'MS'|'MO'|'NE'|'NV'|'NJ'|'NM'|'NY'|'NC'|'ND'|'OH'|'OK'|'PA'|'RI'|'SC'|'SD'|'TN'|'TX'|'UT'|'VT'|'VA'|'WA'|'WV'|'WI'|'WY'>, // Return registrations in these US states, given by two-letter ISO 3166-2 code without the `US-` prefix. Values match case-sensitively and intersect the status filter. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type CreateTaxRegistrationRequest array{
 *   country?: 'US'|'CA'|'EU'|'GB'|'AU'|'NZ', // Country of registration. Omit for US. Use EU for a non-Union OSS registration, which covers all 27 member states. Uses ISO 3166-1 alpha-2 country codes.
 *   end_date?: string|null, // Last day the registration applies, inclusive. Must be on or after start_date and today (UTC). Send null to clear the end date before the registration has ended.
 *   registration_number: string, // Seller's tax registration number as issued: letters and digits with optional spaces, hyphens, periods or slashes. The original format is stored; separators are omitted when confirming with the tax account. For EU, the non-Union OSS number: EU followed by nine digits. Write-only; responses return only its last four characters.
 *   start_date: string, // First day the registration applies, inclusive. Flint checks it against each sale's local date. Status and validation use the UTC date. May be up to 365 days in the future.
 *   state?: 'BC'|'MB'|'QC'|'SK'|'AL'|'AK'|'AZ'|'AR'|'CA'|'CO'|'CT'|'DC'|'FL'|'GA'|'HI'|'ID'|'IL'|'IN'|'IA'|'KS'|'KY'|'LA'|'ME'|'MD'|'MA'|'MI'|'MN'|'MS'|'MO'|'NE'|'NV'|'NJ'|'NM'|'NY'|'NC'|'ND'|'OH'|'OK'|'PA'|'RI'|'SC'|'SD'|'TN'|'TX'|'UT'|'VT'|'VA'|'WA'|'WV'|'WI'|'WY', // US state code or DC. For CA, omit for federal GST/HST, or use BC, MB, QC or SK for provincial tax. Omit for EU, GB, AU and NZ. Uses the US postal abbreviation from ISO 3166-2:US (without the US- prefix).
 * }
 * @phpstan-type DeleteTaxRegistrationParams array{
 *   expected_version?: int, // Registration version last read by the caller. Omit to delete the current registration.
 * }
 * @phpstan-type UpdateTaxRegistrationRequest array{
 *   end_date?: string|null, // Last day the registration applies, inclusive. Must be on or after start_date and today (UTC). Send null to clear the end date before the registration has ended.
 *   expected_version?: int, // Resource version last read by the caller. Omit to apply the change to the current resource.
 *   registration_number?: string, // Seller's tax registration number as issued: letters and digits with optional spaces, hyphens, periods or slashes. The original format is stored; separators are omitted when confirming with the tax account. For EU, the non-Union OSS number: EU followed by nine digits. Write-only; responses return only its last four characters.
 *   start_date?: string, // First day the registration applies, inclusive. Flint checks it against each sale's local date. Status and validation use the UTC date. May be up to 365 days in the future.
 * }
 */
final class TaxConnection extends \Flint\Core\Service
{
    /**
     * Get the automatic tax connection
     *
     * @throws \Flint\FlintException
     */
    public function get(): \Flint\Model\TaxConnection
    {
        return $this->api->call('GET /v1/tax-connection', [], null, null);
    }

    /**
     * Connect automatic tax
     *
     * @param ConnectTaxConnectionRequest $params
     * @throws \Flint\FlintException
     */
    public function connect(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\TaxConnection
    {
        return $this->api->call('POST /v1/tax-connection/connect', [], $params, $idempotencyKey);
    }

    /**
     * Disconnect automatic tax
     *
     * @param DisconnectTaxConnectionRequest $params
     * @throws \Flint\FlintException
     */
    public function disconnect(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DisconnectTaxConnectionResult
    {
        return $this->api->call('POST /v1/tax-connection/disconnect', [], $params, $idempotencyKey);
    }

    /**
     * List tax registrations
     *
     * @param ListTaxRegistrationsParams $params
     * @return \Flint\Page<\Flint\Model\TaxRegistration>
     * @throws \Flint\FlintException
     */
    public function listTaxRegistrations(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/tax-connection/registrations', [], $params, null);
    }

    /**
     * Create a tax registration
     *
     * @param CreateTaxRegistrationRequest $params
     * @throws \Flint\FlintException
     */
    public function createTaxRegistration(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\TaxRegistration
    {
        return $this->api->call('POST /v1/tax-connection/registrations', [], $params, $idempotencyKey);
    }

    /**
     * Delete a tax registration
     *
     * @param DeleteTaxRegistrationParams $params
     * @throws \Flint\FlintException
     */
    public function deleteTaxRegistration(string $taxRegistrationId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\TaxRegistration
    {
        return $this->api->call('DELETE /v1/tax-connection/registrations/{tax_registration_id}', [$taxRegistrationId], $params, $idempotencyKey);
    }

    /**
     * Get a tax registration
     *
     * @throws \Flint\FlintException
     */
    public function getTaxRegistration(string $taxRegistrationId): \Flint\Model\TaxRegistration
    {
        return $this->api->call('GET /v1/tax-connection/registrations/{tax_registration_id}', [$taxRegistrationId], null, null);
    }

    /**
     * Update a tax registration
     *
     * @param UpdateTaxRegistrationRequest $params
     * @throws \Flint\FlintException
     */
    public function updateTaxRegistration(string $taxRegistrationId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\TaxRegistration
    {
        return $this->api->call('PATCH /v1/tax-connection/registrations/{tax_registration_id}', [$taxRegistrationId], $params, $idempotencyKey);
    }
}
