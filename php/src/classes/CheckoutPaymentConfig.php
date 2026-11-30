<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?list<string> $enabled_payment_options
 * @property-read ?string $payment_note
 * Presence-aware response; omitted optional fields return null. */
final class CheckoutPaymentConfig extends Model {
    /** @param array{'enabled_payment_options'?: list<string>, 'payment_note'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutPaymentConfig')); }
    /** Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list. [] enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit". [] (Value): string.  Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit".
     * @return ?list<string>
     */
    public function getEnabledPaymentOptions(): ?array { return $this->get('enabled_payment_options'); }
    public function hasEnabledPaymentOptions(): bool { return $this->has('enabled_payment_options'); }
    /** A note shown to the buyer with the payment options.
     * @return ?string
     */
    public function getPaymentNote(): ?string { return $this->get('payment_note'); }
    public function hasPaymentNote(): bool { return $this->has('payment_note'); }
}
