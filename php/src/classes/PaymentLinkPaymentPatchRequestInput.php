<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<string> $enabled_payment_options
 * @property-read bool|null $on_account_enabled
 * @property-read string|null $on_account_po_number_collection
 * @property-read string|null $payment_note
 * Presence-aware input; omitted fields throw when accessed. */
final class PaymentLinkPaymentPatchRequestInput extends Model {
    /** @param array{'enabled_payment_options'?: list<string>, 'on_account_enabled'?: bool|null, 'on_account_po_number_collection'?: string|null, 'payment_note'?: string|null}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentLinkPaymentPatchRequestInput')); }
    /** Payment options for this payment link. Checkout offers only the options that are also enabled in settings.checkout.enabled_payment_options; omit the list to use that setting. [] enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit". [] (Value): string.  Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit".
     * @return list<string>
     * @throws SdkError When enabled_payment_options is omitted; use hasEnabledPaymentOptions() or valueOrDefault().
     */
    public function getEnabledPaymentOptions(): array { return $this->get('enabled_payment_options'); }
    public function hasEnabledPaymentOptions(): bool { return $this->has('enabled_payment_options'); }
    /** Whether checkout offers approved customers the option to place an order on account without paying. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to leave unchanged. Send null to remove the setting.
     * @return bool|null
     * @throws SdkError When on_account_enabled is omitted; use hasOnAccountEnabled() or valueOrDefault().
     */
    public function getOnAccountEnabled(): bool|null { return $this->get('on_account_enabled'); }
    public function hasOnAccountEnabled(): bool { return $this->has('on_account_enabled'); }
    /** Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to leave unchanged. Send null to remove the setting. Value enum: "optional", "required", null.
     * @return string|null
     * @throws SdkError When on_account_po_number_collection is omitted; use hasOnAccountPoNumberCollection() or valueOrDefault().
     */
    public function getOnAccountPoNumberCollection(): string|null { return $this->get('on_account_po_number_collection'); }
    public function hasOnAccountPoNumberCollection(): bool { return $this->has('on_account_po_number_collection'); }
    /** Send null to clear it. minLength: 1. maxLength: 500.
     * @return string|null
     * @throws SdkError When payment_note is omitted; use hasPaymentNote() or valueOrDefault().
     */
    public function getPaymentNote(): string|null { return $this->get('payment_note'); }
    public function hasPaymentNote(): bool { return $this->has('payment_note'); }
}
