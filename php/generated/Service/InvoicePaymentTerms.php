<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search across invoice payment term ID, external reference ID, and name. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as ipt_01.
 * }
 * @phpstan-type InvoicePaymentTermCalculationOnReceiptInput array{
 *   day?: int, // Day of the month. Later days clamp to the last day of the month.
 *   days?: int, // Calendar days after issue for net_days, or after the issue month's last day for days_after_month_end. Required only for those types.
 *   type: 'on_receipt', // How issue calculates the invoice's due date in the invoice timezone.
 * }
 * @phpstan-type InvoicePaymentTermCalculationNetDaysInput array{
 *   day?: int, // Day of the month. Later days clamp to the last day of the month.
 *   days: int, // Calendar days after issue for net_days, or after the issue month's last day for days_after_month_end. Required only for those types.
 *   type: 'net_days', // How issue calculates the invoice's due date in the invoice timezone.
 * }
 * @phpstan-type InvoicePaymentTermCalculationDaysAfterMonthEndInput array{
 *   day?: int, // Day of the month. Later days clamp to the last day of the month.
 *   days: int, // Calendar days after issue for net_days, or after the issue month's last day for days_after_month_end. Required only for those types.
 *   type: 'days_after_month_end', // How issue calculates the invoice's due date in the invoice timezone.
 * }
 * @phpstan-type InvoicePaymentTermCalculationDayOfMonthInput array{
 *   day: int, // Day of the month. Later days clamp to the last day of the month.
 *   days?: int, // Calendar days after issue for net_days, or after the issue month's last day for days_after_month_end. Required only for those types.
 *   type: 'day_of_month', // How issue calculates the invoice's due date in the invoice timezone.
 * }
 * @phpstan-type InvoicePaymentTermCalculationDayOfNextMonthInput array{
 *   day: int, // Day of the month. Later days clamp to the last day of the month.
 *   days?: int, // Calendar days after issue for net_days, or after the issue month's last day for days_after_month_end. Required only for those types.
 *   type: 'day_of_next_month', // How issue calculates the invoice's due date in the invoice timezone.
 * }
 * @phpstan-type InvoicePaymentTermCalculationInput InvoicePaymentTermCalculationOnReceiptInput|InvoicePaymentTermCalculationNetDaysInput|InvoicePaymentTermCalculationDaysAfterMonthEndInput|InvoicePaymentTermCalculationDayOfMonthInput|InvoicePaymentTermCalculationDayOfNextMonthInput
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type InvoiceLateFeePolicyFixedInput array{
 *   amount_money: Money, // Fixed fee in the invoice currency. Required for fixed and omitted for percentage.
 *   application_mode?: 'manual'|'automatic', // Whether Flint applies the one-time fee automatically after the grace period. Omission defaults to manual. Frozen when the invoice is issued.
 *   grace_period_days: int, // Calendar days from the start of due_date in the invoice timezone (UTC when absent) before a late fee is eligible. Never eligible before the due date ends. An on_receipt term requires at least 1 day.
 *   percent?: int|float, // Percentage applied to the fee base_outstanding_money.
 *   type: 'fixed', // How the one-time late fee is calculated.
 * }
 * @phpstan-type InvoiceLateFeePolicyPercentageInput array{
 *   amount_money?: Money, // Fixed fee in the invoice currency. Required for fixed and omitted for percentage.
 *   application_mode?: 'manual'|'automatic', // Whether Flint applies the one-time fee automatically after the grace period. Omission defaults to manual. Frozen when the invoice is issued.
 *   grace_period_days: int, // Calendar days from the start of due_date in the invoice timezone (UTC when absent) before a late fee is eligible. Never eligible before the due date ends. An on_receipt term requires at least 1 day.
 *   percent: int|float, // Percentage applied to the fee base_outstanding_money.
 *   type: 'percentage', // How the one-time late fee is calculated.
 * }
 * @phpstan-type InvoiceLateFeePolicyInput InvoiceLateFeePolicyFixedInput|InvoiceLateFeePolicyPercentageInput
 * @phpstan-type CreateInvoicePaymentTermRequest array{
 *   calculation: InvoicePaymentTermCalculationInput, // Rule used to calculate the invoice's due date when it is issued. Required on create; omit it on update to preserve the current rule.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   late_fee_policy?: InvoiceLateFeePolicyInput, // One-time late fee policy for unpaid invoices using this term. Omit it to use no late fee on create or preserve the current policy on update; send null on update to remove it.
 *   name: string, // Name of the payment term shown on invoices. Required on create; omit it on update to preserve the current name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional version last read by the caller.
 * }
 * @phpstan-type UpdateInvoicePaymentTermRequest array{
 *   calculation?: InvoicePaymentTermCalculationInput, // Rule used to calculate the invoice's due date when it is issued. Required on create; omit it on update to preserve the current rule.
 *   expected_version?: int, // Optional version last read by the caller.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   late_fee_policy?: InvoiceLateFeePolicyInput|null, // One-time late fee policy for unpaid invoices using this term. Omit it to use no late fee on create or preserve the current policy on update; send null on update to remove it.
 *   name?: string, // Name of the payment term shown on invoices. Required on create; omit it on update to preserve the current name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 */
final class InvoicePaymentTerms extends \Flint\Core\Service
{
    /**
     * List invoice payment terms
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\InvoicePaymentTerm>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/invoice-payment-terms', [], $params, null);
    }

    /**
     * Create invoice payment term
     *
     * @param CreateInvoicePaymentTermRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InvoicePaymentTerm
    {
        return $this->api->call('POST /v1/invoice-payment-terms', [], $params, $idempotencyKey);
    }

    /**
     * Retire invoice payment term
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $invoicePaymentTermId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\InvoicePaymentTerm
    {
        return $this->api->call('DELETE /v1/invoice-payment-terms/{invoice_payment_term_id}', [$invoicePaymentTermId], $params, $idempotencyKey);
    }

    /**
     * Get invoice payment term
     *
     * @throws \Flint\FlintException
     */
    public function get(string $invoicePaymentTermId): \Flint\Model\InvoicePaymentTerm
    {
        return $this->api->call('GET /v1/invoice-payment-terms/{invoice_payment_term_id}', [$invoicePaymentTermId], null, null);
    }

    /**
     * Update invoice payment term
     *
     * @param UpdateInvoicePaymentTermRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $invoicePaymentTermId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InvoicePaymentTerm
    {
        return $this->api->call('PATCH /v1/invoice-payment-terms/{invoice_payment_term_id}', [$invoicePaymentTermId], $params, $idempotencyKey);
    }
}
