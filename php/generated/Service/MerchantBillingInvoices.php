<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   status?: list<'open'|'paid'|'written_off'>, // Filter by one or more merchant billing invoice statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 */
final class MerchantBillingInvoices extends \Flint\Core\Service
{
    /**
     * List merchant billing invoices
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\MerchantBillingInvoice>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/merchant-billing-invoices', [], $params, null);
    }

    /**
     * Get a merchant billing invoice
     *
     * @throws \Flint\FlintException
     */
    public function get(string $merchantBillingInvoiceId): \Flint\Model\MerchantBillingInvoice
    {
        return $this->api->call('GET /v1/merchant-billing-invoices/{merchant_billing_invoice_id}', [$merchantBillingInvoiceId], null, null);
    }
}
