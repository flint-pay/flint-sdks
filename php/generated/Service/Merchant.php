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
 * @phpstan-type ImageInputSourceURL array{
 *   alt?: string, // Alternative text describing the image for accessibility.
 *   file_id?: string, // The ID of a ready file uploaded with POST /v1/files. Send exactly one of source_url or file_id.
 *   source_reference?: string, // An opaque reference for this attachment, unique within its gallery. Whitespace and case are preserved.
 *   source_url: string, // A public image URL for Flint to fetch, or an untransformed canonical image.url returned by Flint. Send exactly one of source_url or file_id. Canonical Flint URLs attach without another fetch. Flint doesn't download a source_url again while the image it produced is still in this field.
 * }
 * @phpstan-type ImageInputFile array{
 *   alt?: string, // Alternative text describing the image for accessibility.
 *   file_id: string, // The ID of a ready file uploaded with POST /v1/files. Send exactly one of source_url or file_id.
 *   source_reference?: string, // An opaque reference for this attachment, unique within its gallery. Whitespace and case are preserved.
 *   source_url?: string, // A public image URL for Flint to fetch, or an untransformed canonical image.url returned by Flint. Send exactly one of source_url or file_id. Canonical Flint URLs attach without another fetch. Flint doesn't download a source_url again while the image it produced is still in this field.
 * }
 * @phpstan-type ImageInput ImageInputSourceURL|ImageInputFile
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateMerchantRequest array{
 *   address?: AddressInput, // This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   api_version?: string, // Set the merchant default to any supported API version using a live-mode credential or a Dashboard session. Omit to leave it unchanged. Null is not accepted. An upgrade offers a rollback for 30 days. The default is shared across live and test environments. Requests with Flint-Version use that header instead. This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   business_name?: string, // Business name buyers see. Limited to 120 characters (Unicode code points) before trimming surrounding whitespace. The trimmed name must not be empty. Use a single line without links, phone numbers, email addresses, an @ sign, or angle brackets. Choose a name distinct from Flint Pay and its teams, including look-alike spellings. The name cannot be cleared. This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   email?: string|null, // One bare email address with no display name or whitespace, a valid host, and at most 320 characters. Send null to clear it. This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   expected_api_version?: string, // Requires api_version in the same request. The merchant’s current API version must match this value; otherwise returns VERSION_CONFLICT with current_api_version. It guards only api_version, which is shared across live and all sandboxes. Writing api_version requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required.
 *   expected_version?: int, // Merchant profile version last read. A different current version returns 409 VERSION_CONFLICT. Send this value when saving a logo or icon to detect concurrent profile edits.
 *   icon?: ImageInput|null, // A square image, at least 128 by 128 pixels, shown where the store needs a small mark: browser tabs and compact headers. This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   logo?: ImageInput|null, // This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   metadata?: MetadataPatchInput|null, // This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   phone?: string|null, // Send null to clear it. This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   support_email?: string|null, // One bare support email address with no display name or whitespace, a valid host, and at most 320 characters. Use your own support address. withflintpay.com and its subdomains are reserved for Flint. Send null to clear it. This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   support_phone?: string|null, // Support phone in E.164 format, for example +12125551234. Send null to clear it. This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   support_url?: string|null, // Send null to clear it. This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   timezone?: string, // Business IANA time zone, such as America/New_York. Defaults for new invoice deadlines, locations, notifications, and reporting use this zone unless a request supplies one. Existing resources keep their saved time zone. Omit to leave unchanged; null and empty values are not accepted. This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 *   website_url?: string|null, // Send null to clear it. This field is shared across live and all sandboxes. Writing it requires a live-mode credential or a Dashboard session in any selected environment. Test credentials receive 403 FORBIDDEN with reason live_mode_required, including for nulls and metadata changes.
 * }
 * @phpstan-type SimulateMerchantRequest array{
 *   outcome: 'payment_account_disconnected'|'payment_account_reconnected', // The payment account state to simulate in this sandbox.
 * }
 */
final class Merchant extends \Flint\Core\Service
{
    /**
     * Get merchant
     *
     * @throws \Flint\FlintException
     */
    public function get(): \Flint\Model\Merchant
    {
        return $this->api->call('GET /v1/merchant', [], null, null);
    }

    /**
     * Update merchant
     *
     * @param UpdateMerchantRequest $params
     * @throws \Flint\FlintException
     */
    public function update(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Merchant
    {
        return $this->api->call('PATCH /v1/merchant', [], $params, $idempotencyKey);
    }

    /**
     * Simulate a payment account disconnect or reconnect
     *
     * @param SimulateMerchantRequest $params
     * @throws \Flint\FlintException
     */
    public function simulate(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Merchant
    {
        return $this->api->call('POST /v1/merchant/simulate', [], $params, $idempotencyKey);
    }
}
