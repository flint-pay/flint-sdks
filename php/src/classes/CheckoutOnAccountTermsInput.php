<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $due_date
 * @property-read string|null $invoice_number
 * @property-read string|null $invoice_public_url
 * @property-read string $payment_term_name
 * @property-read string|null $po_number
 * @property-read string $recipient_email
 * Presence-aware input; omitted fields throw when accessed. */
final class CheckoutOnAccountTermsInput extends Model {
    /** @param array{'due_date': string, 'invoice_number': string|null, 'invoice_public_url': string|null, 'payment_term_name': string, 'po_number'?: string|null, 'recipient_email': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutOnAccountTermsInput')); }
    /** The date an invoice issued now would be due, in the merchant's invoice timezone. Format: date. Example: "2026-08-02".
     * @return string
     * @throws SdkError When due_date is omitted; use hasDueDate() or valueOrDefault().
     */
    public function getDueDate(): string { return $this->get('due_date'); }
    public function hasDueDate(): bool { return $this->has('due_date'); }
    /** The invoice number. Null when the order has yet to be placed.
     * @return string|null
     * @throws SdkError When invoice_number is omitted; use hasInvoiceNumber() or valueOrDefault().
     */
    public function getInvoiceNumber(): string|null { return $this->get('invoice_number'); }
    public function hasInvoiceNumber(): bool { return $this->has('invoice_number'); }
    /** The URL where the buyer can view the invoice. Null when the order has yet to be placed. Format: uri. Example: "https://example.com/receipt".
     * @return string|null
     * @throws SdkError When invoice_public_url is omitted; use hasInvoicePublicUrl() or valueOrDefault().
     */
    public function getInvoicePublicUrl(): string|null { return $this->get('invoice_public_url'); }
    public function hasInvoicePublicUrl(): bool { return $this->has('invoice_public_url'); }
    /** Name of the invoice payment term that applies to this order.
     * @return string
     * @throws SdkError When payment_term_name is omitted; use hasPaymentTermName() or valueOrDefault().
     */
    public function getPaymentTermName(): string { return $this->get('payment_term_name'); }
    public function hasPaymentTermName(): bool { return $this->has('payment_term_name'); }
    /** The PO number on the invoice this order was placed with. Null when the invoice has no PO number or the order has yet to be placed.
     * @return string|null
     * @throws SdkError When po_number is omitted; use hasPoNumber() or valueOrDefault().
     */
    public function getPoNumber(): string|null { return $this->get('po_number'); }
    public function hasPoNumber(): bool { return $this->has('po_number'); }
    /** Email address where the invoice will go.
     * @return string
     * @throws SdkError When recipient_email is omitted; use hasRecipientEmail() or valueOrDefault().
     */
    public function getRecipientEmail(): string { return $this->get('recipient_email'); }
    public function hasRecipientEmail(): bool { return $this->has('recipient_email'); }
}
