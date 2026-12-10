<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<string> $cc_emails
 * @property-read InvoiceCollectionRequestInput|array<array-key, mixed>|\stdClass $collection
 * @property-read int $expected_order_version
 * @property-read int $expected_version
 * @property-read string|null $external_reference_id
 * @property-read string|null $footer
 * @property-read string|null $memo
 * @property-read array<array-key, string|null>|\stdClass|null $metadata
 * @property-read InvoicePaymentDueRequestInput|array<array-key, mixed>|\stdClass $payment_due
 * @property-read array{'fixed_fee_money'?: array{'amount': string, 'currency': string}|object, 'maximum_fee_money'?: array{'amount': string, 'currency': string}|object, 'percent': int|float}|object|null $platform_fee_rule
 * @property-read string|null $po_number
 * @property-read UpdateInvoiceQuickPayRequestInput|array<array-key, mixed>|\stdClass $quick_pay
 * @property-read string|null $recipient_email
 * @property-read string|null $reference
 * @property-read bool $reminders_paused
 * @property-read AddressRequestInput|array<array-key, mixed>|\stdClass $remit_to_address
 * @property-read list<InvoiceScheduleEntryWriteInput|array<array-key, mixed>|\stdClass> $schedule_entries
 * @property-read string|\DateTimeInterface|null $scheduled_issue_at
 * @property-read string|null $service_date
 * Presence-aware input; omitted fields throw when accessed. */
final class InvoicesUpdateParams extends Model {
    /** @param array{'cc_emails'?: list<string>, 'collection'?: InvoiceCollectionRequestInput|array<array-key, mixed>|\stdClass, 'expected_order_version'?: int, 'expected_version'?: int, 'external_reference_id'?: string|null, 'footer'?: string|null, 'memo'?: string|null, 'metadata'?: array<array-key, string|null>|\stdClass|null, 'payment_due'?: InvoicePaymentDueRequestInput|array<array-key, mixed>|\stdClass, 'platform_fee_rule'?: array{'fixed_fee_money'?: array{'amount': string, 'currency': string}|object, 'maximum_fee_money'?: array{'amount': string, 'currency': string}|object, 'percent': int|float}|object|null, 'po_number'?: string|null, 'quick_pay'?: UpdateInvoiceQuickPayRequestInput|array<array-key, mixed>|\stdClass, 'recipient_email'?: string|null, 'reference'?: string|null, 'reminders_paused'?: bool, 'remit_to_address'?: AddressRequestInput|array<array-key, mixed>|\stdClass, 'schedule_entries'?: list<InvoiceScheduleEntryWriteInput|array<array-key, mixed>|\stdClass>, 'scheduled_issue_at'?: string|\DateTimeInterface|null, 'service_date'?: string|null, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('InvoicesUpdateParams')); }
    /** Additional addresses copied on the invoice email and every reminder. Send the complete list; [] removes every address. [] (Value): string. minLength: 1.
     * @return list<string>
     * @throws SdkError When cc_emails is omitted; use hasCcEmails() or valueOrDefault().
     */
    public function getCcEmails(): array { return $this->get('cc_emails'); }
    public function hasCcEmails(): bool { return $this->has('cc_emails'); }
    /** How the invoice is collected. Send the invoice's collection object back unchanged, or a new one. merchant_default resolves again from invoice settings when the draft is written. How an invoice is collected, used when creating or updating an invoice: a `mode`, an optional saved payment method, and a payment policy.
     * @return InvoiceCollectionRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When collection is omitted; use hasCollection() or valueOrDefault().
     */
    public function getCollection(): mixed { return $this->get('collection'); }
    public function hasCollection(): bool { return $this->has('collection'); }
    /** Optional version last read from the invoice's backing order. Send it with quick_pay to require that exact order version. Format: int64. minimum: 1.
     * @return int
     * @throws SdkError When expected_order_version is omitted; use hasExpectedOrderVersion() or valueOrDefault().
     */
    public function getExpectedOrderVersion(): int { return $this->get('expected_order_version'); }
    public function hasExpectedOrderVersion(): bool { return $this->has('expected_order_version'); }
    /** Invoice version last read. Required when schedule_entries, quick_pay, or platform_fee_rule is present. Format: int64. minimum: 1.
     * @return int
     * @throws SdkError When expected_version is omitted; use hasExpectedVersion() or valueOrDefault().
     */
    public function getExpectedVersion(): int { return $this->get('expected_version'); }
    public function hasExpectedVersion(): bool { return $this->has('expected_version'); }
    /** Caller-owned identifier for this resource in an external system. Use it as your sync key: it isn't printed on the invoice, and GET /v1/invoices filters on it by exact match. Send null to clear it. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     * @return string|null
     * @throws SdkError When external_reference_id is omitted; use hasExternalReferenceId() or valueOrDefault().
     */
    public function getExternalReferenceId(): string|null { return $this->get('external_reference_id'); }
    public function hasExternalReferenceId(): bool { return $this->has('external_reference_id'); }
    /** Fine print at the bottom of the invoice and PDF. Send null to clear it. minLength: 1. maxLength: 2048.
     * @return string|null
     * @throws SdkError When footer is omitted; use hasFooter() or valueOrDefault().
     */
    public function getFooter(): string|null { return $this->get('footer'); }
    public function hasFooter(): bool { return $this->has('footer'); }
    /** Message to the customer, printed on the invoice and PDF. Send null to clear it. minLength: 1. maxLength: 2048.
     * @return string|null
     * @throws SdkError When memo is omitted; use hasMemo() or valueOrDefault().
     */
    public function getMemo(): string|null { return $this->get('memo'); }
    public function hasMemo(): bool { return $this->has('memo'); }
    /** Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. anyOf[1] (Value): {@see MetadataPatchRequestInput}. Changes to a caller-owned metadata map. Omit the field to leave metadata unchanged. Each key sets a value, a null value deletes the key, and an empty object makes no change; send null for the whole field to clear all caller-owned metadata. The resulting map is limited the same way as MetadataInput: Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Deleting a key that does not exist is allowed, so the number of operations is not itself the stored-map limit. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. anyOf[2] (Value): null.
     * @return array<array-key, string|null>|\stdClass|null
     * @throws SdkError When metadata is omitted; use hasMetadata() or valueOrDefault().
     */
    public function getMetadata(): mixed { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** When the invoice is due. Send the invoice's payment_due object back unchanged, or a new one. Sending payment_terms captures the term's current revision again. When an invoice is due, used when creating or updating an invoice: no due date, a calendar date, payment terms, or a default.
     * @return InvoicePaymentDueRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When payment_due is omitted; use hasPaymentDue() or valueOrDefault().
     */
    public function getPaymentDue(): mixed { return $this->get('payment_due'); }
    public function hasPaymentDue(): bool { return $this->has('payment_due'); }
    /** Replace the whole rule or send null to remove it. Requires expected_version. Accepted while the invoice is draft, open, or partially paid. Only a partner app install token can set or remove a platform fee rule. anyOf[1] (Value): {@see PlatformFeeRuleRequestInput}. Replaced as a whole: send every field you want to keep. anyOf[2] (Value): null.
     * @return array{'fixed_fee_money'?: array{'amount': string, 'currency': string}|object, 'maximum_fee_money'?: array{'amount': string, 'currency': string}|object, 'percent': int|float}|object|null
     * @throws SdkError When platform_fee_rule is omitted; use hasPlatformFeeRule() or valueOrDefault().
     */
    public function getPlatformFeeRule(): mixed { return $this->get('platform_fee_rule'); }
    public function hasPlatformFeeRule(): bool { return $this->has('platform_fee_rule'); }
    /** The buyer's purchase order number, printed on the invoice and PDF. Send null to clear it. minLength: 1. maxLength: 255.
     * @return string|null
     * @throws SdkError When po_number is omitted; use hasPoNumber() or valueOrDefault().
     */
    public function getPoNumber(): string|null { return $this->get('po_number'); }
    public function hasPoNumber(): bool { return $this->has('po_number'); }
    /** Replace pricing on a Quick Pay draft with custom lines and no delivery, collection activity, charges, or tip. Recalculates the invoice and its backing order together. Omit to keep the pricing inputs. Replacement pricing inputs for a Quick Pay invoice draft.
     * @return UpdateInvoiceQuickPayRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When quick_pay is omitted; use hasQuickPay() or valueOrDefault().
     */
    public function getQuickPay(): mixed { return $this->get('quick_pay'); }
    public function hasQuickPay(): bool { return $this->has('quick_pay'); }
    /** Where Flint emails the invoice and its reminders. Defaults to the linked customer's email when omitted at creation. Send null to leave it unset at creation; PATCH null clears it. Required at issue when delivery resolves to email, and when you schedule the issue. Send null to clear it. minLength: 1.
     * @return string|null
     * @throws SdkError When recipient_email is omitted; use hasRecipientEmail() or valueOrDefault().
     */
    public function getRecipientEmail(): string|null { return $this->get('recipient_email'); }
    public function hasRecipientEmail(): bool { return $this->has('recipient_email'); }
    /** Your reference for the invoice, printed on the invoice and PDF. Put the buyer's purchase order number in po_number instead. Send null to clear it. minLength: 1. maxLength: 255.
     * @return string|null
     * @throws SdkError When reference is omitted; use hasReference() or valueOrDefault().
     */
    public function getReference(): string|null { return $this->get('reference'); }
    public function hasReference(): bool { return $this->has('reference'); }
    /** Pauses (true) or resumes (false) the automatic reminder cadence. Accepted only on an open or partially paid invoice with a balance remaining, alone or with expected_version and platform_fee_rule. While paused, manual send-reminder calls still work, and invoice.overdue and invoice.late_fee_due still fire. On resume, reminder times that passed while paused do not fire. Sending the current value succeeds without changing the invoice.
     * @return bool
     * @throws SdkError When reminders_paused is omitted; use hasRemindersPaused() or valueOrDefault().
     */
    public function getRemindersPaused(): bool { return $this->get('reminders_paused'); }
    public function hasRemindersPaused(): bool { return $this->has('reminders_paused'); }
    /** Where the buyer sends offline payments, printed on the invoice. Omit it to use the invoice settings remit-to address. A complete postal address. State and postal_code are required for US addresses and optional for other countries. Send null or omit line2, state, and postal_code when the address has none.
     * @return AddressRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When remit_to_address is omitted; use hasRemitToAddress() or valueOrDefault().
     */
    public function getRemitToAddress(): mixed { return $this->get('remit_to_address'); }
    public function hasRemitToAddress(): bool { return $this->has('remit_to_address'); }
    /** Complete draft payment schedule with at most 14 entries. With buyer_initiated or automatic collection, each schedule entry, including the final balance, must resolve to at least the card payment minimum for the invoice currency (USD 0.50 for USD invoices). External collection allows smaller positive entries. Validation errors identify the entry by index, such as schedule_entries[3].kind. Enum values are case-sensitive and must not contain surrounding whitespace. Omission preserves the current or default schedule; [] clears the authored schedule. Null is not accepted. On PATCH, include invoice_schedule_entry_id to retain an entry and expected_version to detect concurrent edits. maxItems: 14. [] (Value): {@see InvoiceScheduleEntryWriteInput}. One payment schedule entry you supply when creating or updating an invoice. Set its kind, how much it collects, and when it is due.
     * @return list<InvoiceScheduleEntryWriteInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When schedule_entries is omitted; use hasScheduleEntries() or valueOrDefault().
     */
    public function getScheduleEntries(): array { return $this->get('schedule_entries'); }
    public function hasScheduleEntries(): bool { return $this->has('schedule_entries'); }
    /** When Flint issues and delivers this draft, as an RFC 3339 timestamp in the future. A scheduled issue delivers by email, so the draft needs recipient_email. Clearing it cancels the scheduled issue. Send null to clear it. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface|null
     * @throws SdkError When scheduled_issue_at is omitted; use hasScheduledIssueAt() or valueOrDefault().
     */
    public function getScheduledIssueAt(): string|\DateTimeInterface|null { return $this->get('scheduled_issue_at'); }
    public function hasScheduledIssueAt(): bool { return $this->has('scheduled_issue_at'); }
    /** The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it as written, without timezone conversion. Send null to clear it. Format: date. minLength: 1. Example: "2026-08-02".
     * @return string|null
     * @throws SdkError When service_date is omitted; use hasServiceDate() or valueOrDefault().
     */
    public function getServiceDate(): string|null { return $this->get('service_date'); }
    public function hasServiceDate(): bool { return $this->has('service_date'); }
    /** Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string
     * @throws SdkError When Flint-Merchant-Id is omitted; use hasFlintMerchantId() or valueOrDefault().
     */
    public function getFlintMerchantId(): string { return $this->get('Flint-Merchant-Id'); }
    public function hasFlintMerchantId(): bool { return $this->has('Flint-Merchant-Id'); }
    /** Mode of the request context, live or test. Optional; it must match the credential's mode. Value enum: "test", "live".
     * @return string
     * @throws SdkError When Flint-Mode is omitted; use hasFlintMode() or valueOrDefault().
     */
    public function getFlintMode(): string { return $this->get('Flint-Mode'); }
    public function hasFlintMode(): bool { return $this->has('Flint-Mode'); }
    /** Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string
     * @throws SdkError When Flint-Sandbox-Id is omitted; use hasFlintSandboxId() or valueOrDefault().
     */
    public function getFlintSandboxId(): string { return $this->get('Flint-Sandbox-Id'); }
    public function hasFlintSandboxId(): bool { return $this->has('Flint-Sandbox-Id'); }
}
