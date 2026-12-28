<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   report_type?: list<'receivables_aging_v1'|'invoices_itemized_v1'|'gift_card_liability_v1'|'orders_itemized_v1'|'orders_itemized_v2'|'payments_itemized_v1'|'balance_transactions_itemized_v1'|'payouts_itemized_v1'|'tax_itemized_v1'|'tax_summarized_v1'|'merchant_billing_itemized_v1'|'tax_transactions_itemized_v1'|'tax_transactions_itemized_v2'|'tax_transactions_summarized_v2'>, // Return reports with any of these report types. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'pending'|'succeeded'|'failed'>, // Return reports in any of these statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type CreateIntervalReportRequest array{
 *   as_of_date?: string, // Required only for receivables_aging_v1. Calendar date in timezone, YYYY-MM-DD, no later than today. Balances are measured at the earlier of the end of that day and report creation.
 *   currency: string, // The currency to include in the report. Use USD, the supported currency for new reports. Uses ISO 4217 currency codes.
 *   interval_end_at: string|\DateTimeInterface, // Exclusive report interval end instant. Each report type matches its own occurrence time. At most the same local time 366 calendar days after interval_start_at in timezone. Must not be in the future.
 *   interval_start_at: string|\DateTimeInterface, // Inclusive report interval start instant. Each report type matches its own occurrence time.
 *   report_type: 'invoices_itemized_v1'|'gift_card_liability_v1'|'orders_itemized_v1'|'orders_itemized_v2'|'payments_itemized_v1'|'balance_transactions_itemized_v1'|'payouts_itemized_v1'|'tax_itemized_v1'|'tax_summarized_v1'|'merchant_billing_itemized_v1'|'tax_transactions_itemized_v1'|'tax_transactions_itemized_v2'|'tax_transactions_summarized_v2', // Which report to generate. The value names the row and the column version, such as payments_itemized_v1. The Reports guide lists each type's rows, interval matching, and columns.
 *   timezone?: string, // IANA timezone used for timestamps and date bucketing. A payout occurs at the start of its arrival_date in this timezone. Defaults to the merchant's timezone, then UTC, and is saved on the report at creation.
 * }
 * @phpstan-type CreateReceivablesAgingReportRequest array{
 *   as_of_date: string, // Required only for receivables_aging_v1. Calendar date in timezone, YYYY-MM-DD, no later than today. Balances are measured at the earlier of the end of that day and report creation.
 *   currency: string, // The currency to include in the report. Use USD, the supported currency for new reports. Uses ISO 4217 currency codes.
 *   interval_end_at?: string|\DateTimeInterface, // Exclusive report interval end instant. Each report type matches its own occurrence time. At most the same local time 366 calendar days after interval_start_at in timezone. Must not be in the future.
 *   interval_start_at?: string|\DateTimeInterface, // Inclusive report interval start instant. Each report type matches its own occurrence time.
 *   report_type: 'receivables_aging_v1', // Which report to generate. The value names the row and the column version, such as payments_itemized_v1. The Reports guide lists each type's rows, interval matching, and columns.
 *   timezone?: string, // IANA timezone used for timestamps and date bucketing. A payout occurs at the start of its arrival_date in this timezone. Defaults to the merchant's timezone, then UTC, and is saved on the report at creation.
 * }
 * @phpstan-type CreateReportRequest CreateIntervalReportRequest|CreateReceivablesAgingReportRequest
 */
final class Reports extends \Flint\Core\Service
{
    /**
     * List reports
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\ReportFailed|\Flint\Model\ReportPending|\Flint\Model\ReportSucceeded>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/reports', [], $params, null);
    }

    /**
     * Create a report
     *
     * @param CreateReportRequest $params
     * @return \Flint\Model\ReportFailed|\Flint\Model\ReportPending|\Flint\Model\ReportSucceeded
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\FlintObject
    {
        return $this->api->call('POST /v1/reports', [], $params, $idempotencyKey);
    }

    /**
     * Get a report
     *
     * @return \Flint\Model\ReportFailed|\Flint\Model\ReportPending|\Flint\Model\ReportSucceeded
     * @throws \Flint\FlintException
     */
    public function get(string $reportId): \Flint\FlintObject
    {
        return $this->api->call('GET /v1/reports/{report_id}', [$reportId], null, null);
    }
}
