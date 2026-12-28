<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   status?: list<'ready'|'advancing'|'failed'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CreateTestClockRequest array{
 *   frozen_at?: string|\DateTimeInterface, // The time the clock starts at. Defaults to now. It can be up to 5 years ahead, and no more than an hour behind now, to allow for clock skew on your side. Fractional seconds are truncated.
 *   name?: string, // Your label for the test clock. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional version most recently read. A stale value fails with `VERSION_CONFLICT` and the current version.
 * }
 * @phpstan-type AdvanceTestClockRequest array{
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   frozen_at: string|\DateTimeInterface, // The time to move the clock to. It must be later than the clock's current `frozen_at`, and no later than two years after it or two billing intervals of any subscription on the clock that isn't canceled, whichever is earlier. Fractional seconds are truncated.
 * }
 */
final class TestClocks extends \Flint\Core\Service
{
    /**
     * List test clocks
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\TestClock>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/test-clocks', [], $params, null);
    }

    /**
     * Create a test clock
     *
     * @param CreateTestClockRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\TestClock
    {
        return $this->api->call('POST /v1/test-clocks', [], func_num_args() > 0 ? $params : null, $idempotencyKey);
    }

    /**
     * Archive a test clock
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $testClockId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\TestClock
    {
        return $this->api->call('DELETE /v1/test-clocks/{test_clock_id}', [$testClockId], $params, $idempotencyKey);
    }

    /**
     * Get a test clock
     *
     * @throws \Flint\FlintException
     */
    public function get(string $testClockId): \Flint\Model\TestClock
    {
        return $this->api->call('GET /v1/test-clocks/{test_clock_id}', [$testClockId], null, null);
    }

    /**
     * Advance a test clock
     *
     * @param AdvanceTestClockRequest $params
     * @throws \Flint\FlintException
     */
    public function advance(string $testClockId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\TestClock
    {
        return $this->api->call('POST /v1/test-clocks/{test_clock_id}/advance', [$testClockId], $params, $idempotencyKey);
    }
}
