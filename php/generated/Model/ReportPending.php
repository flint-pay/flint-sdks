<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $as_of_date Present only for receivables_aging_v1. The calendar date in timezone whose receivables are reported.
 * @property-read string $created_at When the report was requested.
 * @property-read string $currency Currency the report covers. A report never combines currencies. Uses ISO 4217 currency codes.
 * @property-read \Flint\Model\PublicDownload|null $download Link to download the generated report. Present only when status is succeeded.
 * @property-read 'generation_failed'|'data_unavailable'|'limit_exceeded'|'unsupported_activity'|string|null $failure_reason Why the report failed. Present only when status is failed: limit_exceeded when the report hit a size or time limit, data_unavailable when data it needs wasn't available yet, unsupported_activity when the report type can't represent activity in the interval, and generation_failed for other errors. Treat an unknown value like generation_failed.
 * @property-read string $interval_end_at Exclusive interval end instant. Each report type matches its own occurrence time.
 * @property-read string $interval_start_at Inclusive interval start instant. Each report type matches its own occurrence time.
 * @property-read string $report_id Stable identifier of the report.
 * @property-read 'receivables_aging_v1'|'invoices_itemized_v1'|'gift_card_liability_v1'|'orders_itemized_v1'|'orders_itemized_v2'|'payments_itemized_v1'|'balance_transactions_itemized_v1'|'payouts_itemized_v1'|'tax_itemized_v1'|'tax_summarized_v1'|'merchant_billing_itemized_v1'|'tax_transactions_itemized_v1'|'tax_transactions_itemized_v2'|'tax_transactions_summarized_v2'|string $report_type The report's type and column version. See the Reports guide for its columns.
 * @property-read 'pending'|string $status
 * @property-read string $timezone IANA timezone used for timestamps and date bucketing. A payout occurs at the start of its arrival_date in this timezone.
 */
class ReportPending extends \Flint\FlintObject
{
    protected const FIELDS = ['as_of_date', 'created_at', 'currency', 'download', 'failure_reason', 'interval_end_at', 'interval_start_at', 'report_id', 'report_type', 'status', 'timezone'];
    protected const TYPES = [
        'download' => \Flint\Model\PublicDownload::class,
    ] + parent::TYPES;
}
