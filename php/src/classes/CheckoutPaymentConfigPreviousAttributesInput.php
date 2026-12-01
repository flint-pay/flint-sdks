<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<string>|null $enabled_payment_options
 * @property-read bool|null $on_account_enabled
 * @property-read string|null $on_account_po_number_collection
 * @property-read string|null $payment_note
 * Presence-aware input; omitted fields throw when accessed. */
final class CheckoutPaymentConfigPreviousAttributesInput extends Model {
    /** @param array{'enabled_payment_options'?: list<string>|null, 'on_account_enabled'?: bool|null, 'on_account_po_number_collection'?: string|null, 'payment_note'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutPaymentConfigPreviousAttributesInput')); }
    /** Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list. [] enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit". anyOf[1] (Value): Array of string. Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list. [] enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit". anyOf[1][] (Value): string.  Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit". anyOf[2] (Value): null.
     * @return list<string>|null
     * @throws SdkError When enabled_payment_options is omitted; use hasEnabledPaymentOptions() or valueOrDefault().
     */
    public function getEnabledPaymentOptions(): mixed { return $this->get('enabled_payment_options'); }
    public function hasEnabledPaymentOptions(): bool { return $this->has('enabled_payment_options'); }
    /** Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off. anyOf[1] (Value): boolean. Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off. anyOf[2] (Value): null.
     * @return bool|null
     * @throws SdkError When on_account_enabled is omitted; use hasOnAccountEnabled() or valueOrDefault().
     */
    public function getOnAccountEnabled(): mixed { return $this->get('on_account_enabled'); }
    public function hasOnAccountEnabled(): bool { return $this->has('on_account_enabled'); }
    /** Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional. Value enum: "optional", "required". anyOf[1] (Value): string. Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional. Value enum: "optional", "required". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When on_account_po_number_collection is omitted; use hasOnAccountPoNumberCollection() or valueOrDefault().
     */
    public function getOnAccountPoNumberCollection(): mixed { return $this->get('on_account_po_number_collection'); }
    public function hasOnAccountPoNumberCollection(): bool { return $this->has('on_account_po_number_collection'); }
    /** A note shown to the buyer with the payment options. anyOf[1] (Value): string. A note shown to the buyer with the payment options. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When payment_note is omitted; use hasPaymentNote() or valueOrDefault().
     */
    public function getPaymentNote(): mixed { return $this->get('payment_note'); }
    public function hasPaymentNote(): bool { return $this->has('payment_note'); }
}
