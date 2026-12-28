<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   location_id?: string, // Exact match on the reader's Flint location ID.
 *   device_id?: string, // Exact match on the reader's Flint device ID.
 *   type?: list<'smart_reader'|'tap_to_pay'>, // Exact match on the reader's type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateSmartReaderRequest array{
 *   device_id?: string, // The register, kiosk or phone the reader takes payments for. Needs `accounts.devices.read` as well. When the device has a location, it must be the reader's. A device holds at most one active Tap to Pay reader.
 *   location_id: string, // An active location with a complete US address (`line1`, `city`, `state`, `postal_code`, `country: US`). Stripe requires every reader to have one.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Your label for the reader. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   registration_code: string, // The pairing code the reader shows under Settings. In a sandbox, `simulated-s700` registers a simulated Stripe Reader S700. Never returned. A code works once, so send an `Idempotency-Key` and retry with it.
 *   type: 'smart_reader', // `smart_reader`.
 * }
 * @phpstan-type CreateTapToPayReaderRequest array{
 *   device_id?: string, // The register, kiosk or phone the reader takes payments for. Needs `accounts.devices.read` as well. When the device has a location, it must be the reader's. A device holds at most one active Tap to Pay reader.
 *   location_id: string, // An active location with a complete US address (`line1`, `city`, `state`, `postal_code`, `country: US`). Stripe requires every reader to have one.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Your label for the reader. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   type: 'tap_to_pay', // `tap_to_pay`.
 * }
 * @phpstan-type CreateReaderRequest CreateSmartReaderRequest|CreateTapToPayReaderRequest
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional version most recently read. A stale value fails with `VERSION_CONFLICT` and the current version.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateReaderRequest array{
 *   device_id?: string|null, // The device the reader takes payments for. `null` clears it. Naming a device needs `accounts.devices.read` as well.
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   metadata?: MetadataPatchInput|null, // Keys to set, merged into the reader's metadata. A key with an empty value is removed; `null` clears all metadata.
 *   name?: string, // Your label for the reader. Can't be null. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type SimulateReaderRequest array{
 *   card_brand?: 'visa'|'mastercard'|'amex'|'discover', // The brand of the test card to present. Defaults to `visa`. Declines present Visa test cards whatever brand you send.
 *   outcome: 'approved'|'declined'|'insufficient_funds', // The buyer's and issuer's decision.
 *   tip_money?: Money, // The tip the buyer picks, when the payment was sent with the tip screen on. USD only.
 * }
 */
final class Readers extends \Flint\Core\Service
{
    /**
     * List readers
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Reader>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/readers', [], $params, null);
    }

    /**
     * Register a reader
     *
     * @param CreateReaderRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Reader
    {
        return $this->api->call('POST /v1/readers', [], $params, $idempotencyKey);
    }

    /**
     * Archive a reader
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $readerId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Reader
    {
        return $this->api->call('DELETE /v1/readers/{reader_id}', [$readerId], $params, $idempotencyKey);
    }

    /**
     * Get a reader
     *
     * @throws \Flint\FlintException
     */
    public function get(string $readerId): \Flint\Model\Reader
    {
        return $this->api->call('GET /v1/readers/{reader_id}', [$readerId], null, null);
    }

    /**
     * Update a reader
     *
     * @param UpdateReaderRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $readerId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Reader
    {
        return $this->api->call('PATCH /v1/readers/{reader_id}', [$readerId], $params, $idempotencyKey);
    }

    /**
     * Create a reader connection session
     *
     * @throws \Flint\FlintException
     */
    public function createConnectionSession(string $readerId, ?string $idempotencyKey = null): \Flint\Model\ReaderConnectionSession
    {
        return $this->api->call('POST /v1/readers/{reader_id}/connection-sessions', [$readerId], null, $idempotencyKey);
    }

    /**
     * Simulate a card on a reader
     *
     * @param SimulateReaderRequest $params
     * @throws \Flint\FlintException
     */
    public function simulate(string $readerId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Reader
    {
        return $this->api->call('POST /v1/readers/{reader_id}/simulate', [$readerId], $params, $idempotencyKey);
    }
}
