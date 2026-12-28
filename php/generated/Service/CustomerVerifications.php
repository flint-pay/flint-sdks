<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   customer_id: string, // Required exact customer ID. An unknown or inaccessible customer returns an empty page.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CreateCustomerVerificationRequest array{
 *   channel?: 'email', // Defaults to email when omitted. Explicit null and an empty value are not accepted.
 *   customer_id: string, // ID of the customer whose email to verify. The code goes to this customer's current email.
 *   purpose: 'link_guest_purchases', // What the verification is for. It can only be used for that purpose.
 * }
 * @phpstan-type ConfirmCustomerVerificationRequest array{
 *   code: string, // The six-digit code Flint sent to the customer's email.
 * }
 */
final class CustomerVerifications extends \Flint\Core\Service
{
    /**
     * List customer verifications
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\CustomerVerification>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params): \Flint\Page
    {
        return $this->api->call('GET /v1/customer-verifications', [], $params, null);
    }

    /**
     * Create a customer email verification
     *
     * @param CreateCustomerVerificationRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerVerification
    {
        return $this->api->call('POST /v1/customer-verifications', [], $params, $idempotencyKey);
    }

    /**
     * Get a customer verification
     *
     * @throws \Flint\FlintException
     */
    public function get(string $customerVerificationId): \Flint\Model\CustomerVerification
    {
        return $this->api->call('GET /v1/customer-verifications/{customer_verification_id}', [$customerVerificationId], null, null);
    }

    /**
     * Confirm a customer email verification
     *
     * @param ConfirmCustomerVerificationRequest $params
     * @throws \Flint\FlintException
     */
    public function confirm(string $customerVerificationId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerVerification
    {
        return $this->api->call('POST /v1/customer-verifications/{customer_verification_id}/confirm', [$customerVerificationId], $params, $idempotencyKey);
    }
}
