<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<string> $attendee_names
 * @property-read string $client_reference
 * @property-read array<array-key, string>|\stdClass $custom_field_values
 * @property-read array<array-key, ResolvePaymentLinkLineItemModifiersInput|array<array-key, mixed>|\stdClass>|\stdClass $modifiers
 * @property-read PaymentLinkResolvePrefillRequestInput|array<array-key, mixed>|\stdClass $prefill
 * @property-read array<array-key, int>|\stdClass $quantity_overrides
 * @property-read string $resolution_context
 * @property-read CheckoutSubscriptionTermsRequestInput|array<array-key, mixed>|\stdClass $subscription_terms
 * @property-read array<array-key, array{'amount': string, 'currency': string}|object>|\stdClass $unit_price_overrides
 * @property-read array<array-key, string>|\stdClass $variant_selections
 * @property-read bool $include_checkout
 * Presence-aware input; omitted fields throw when accessed. */
final class PaymentLinksResolveParams extends Model {
    /** @param array{'attendee_names'?: list<string>, 'client_reference'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'modifiers'?: array<array-key, ResolvePaymentLinkLineItemModifiersInput|array<array-key, mixed>|\stdClass>|\stdClass, 'prefill'?: PaymentLinkResolvePrefillRequestInput|array<array-key, mixed>|\stdClass, 'quantity_overrides'?: array<array-key, int>|\stdClass, 'resolution_context': string, 'subscription_terms'?: CheckoutSubscriptionTermsRequestInput|array<array-key, mixed>|\stdClass, 'unit_price_overrides'?: array<array-key, array{'amount': string, 'currency': string}|object>|\stdClass, 'variant_selections'?: array<array-key, string>|\stdClass, 'include_checkout'?: bool}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentLinksResolveParams')); }
    /** One attendee name per ticket on an event payment link, in line_items order: each tier's tickets in turn, skipping tiers with quantity 0. The count must equal the tickets being bought. Required when event_config.collect_attendee_names is true, and optional otherwise. Flint trims each name, which must then be 1 to 200 characters. Duplicate names are allowed. Flint copies the names onto the tickets when the order is paid, as each ticket's attendee_name, and never stores them in metadata. minItems: 1. [] (Value): string. minLength: 1.
     * @return list<string>
     * @throws SdkError When attendee_names is omitted; use hasAttendeeNames() or valueOrDefault().
     */
    public function getAttendeeNames(): array { return $this->get('attendee_names'); }
    public function hasAttendeeNames(): bool { return $this->has('attendee_names'); }
    /** Your reference for the buyer or cart this checkout is for, such as your user ID. It cannot contain the NUL character. Copied to the checkout session and order, preserving all characters exactly. Anyone with the link can change it, so do not use it as proof of who paid. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When client_reference is omitted; use hasClientReference() or valueOrDefault().
     */
    public function getClientReference(): string { return $this->get('client_reference'); }
    public function hasClientReference(): bool { return $this->has('client_reference'); }
    /** Buyer answers keyed by custom field key. Checkbox answers must be exactly true or false as strings, and a required checkbox must be true. Text answers must be one line without line breaks or control characters. Text and textarea answers cannot contain Unicode bidirectional embedding, override, or isolate characters. Text and textarea answers containing card numbers return INVALID_REQUEST. Flint records the answers on the order and checkout session in `custom_field_answers`; omitted and empty answers to optional fields are not recorded. * (Value): string. minLength: 1.
     * @return array<array-key, string>|\stdClass
     * @throws SdkError When custom_field_values is omitted; use hasCustomFieldValues() or valueOrDefault().
     */
    public function getCustomFieldValues(): array|object { return $this->get('custom_field_values'); }
    public function hasCustomFieldValues(): bool { return $this->has('custom_field_values'); }
    /** Modifier choices keyed by line item key, for catalog items. * (Value): {@see ResolvePaymentLinkLineItemModifiersInput}. The modifier selections for one payment link line item when resolving a payment link.
     * @return array<array-key, ResolvePaymentLinkLineItemModifiersInput|array<array-key, mixed>|\stdClass>|\stdClass
     * @throws SdkError When modifiers is omitted; use hasModifiers() or valueOrDefault().
     */
    public function getModifiers(): array|object { return $this->get('modifiers'); }
    public function hasModifiers(): bool { return $this->has('modifiers'); }
    /** Email to fill in on the next checkout step. The buyer can change it; it never links an existing customer. Buyer-editable email prefill for payment-link checkout. It never identifies a customer.
     * @return PaymentLinkResolvePrefillRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When prefill is omitted; use hasPrefill() or valueOrDefault().
     */
    public function getPrefill(): mixed { return $this->get('prefill'); }
    public function hasPrefill(): bool { return $this->has('prefill'); }
    /** Quantities keyed by line item key (line_items[].key), each within that item's min_quantity and max_quantity. Event tiers accept 0. Whole-number quantities; fractional quantities are not supported. * (Value): integer. Whole-number quantity value; fractional quantities are not supported. Format: int32.
     * @return array<array-key, int>|\stdClass
     * @throws SdkError When quantity_overrides is omitted; use hasQuantityOverrides() or valueOrDefault().
     */
    public function getQuantityOverrides(): array|object { return $this->get('quantity_overrides'); }
    public function hasQuantityOverrides(): bool { return $this->has('quantity_overrides'); }
    /** Private resolution context returned by GET /v1/payment-links/{payment_link_id}/public. Send it unchanged when resolving the same link; read the link again after checkout_start_due_at. minLength: 1.
     * @return string
     * @throws SdkError When resolution_context is omitted; use hasResolutionContext() or valueOrDefault().
     */
    public function getResolutionContext(): string { return $this->get('resolution_context'); }
    public function hasResolutionContext(): bool { return $this->has('resolution_context'); }
    /** Buyer choices for a subscription plan link. Line quantities must obey the plan line adjustment policy exposed by subscription_preview.line_items. Subscription choices for a checkout session: billing interval, interval count, line quantities, and gift recipient.
     * @return CheckoutSubscriptionTermsRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When subscription_terms is omitted; use hasSubscriptionTerms() or valueOrDefault().
     */
    public function getSubscriptionTerms(): mixed { return $this->get('subscription_terms'); }
    public function hasSubscriptionTerms(): bool { return $this->has('subscription_terms'); }
    /** Positive prices keyed by line item key, for items with allow_unit_price_adjustment, between min_unit_price_money and max_unit_price_money. A donation link has one line item, keyed donation. * (Value): object. *.amount (Required): integer string. Positive amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 1. *.currency (Required): string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     * @return array<array-key, array{'amount': string, 'currency': string}|object>|\stdClass
     * @throws SdkError When unit_price_overrides is omitted; use hasUnitPriceOverrides() or valueOrDefault().
     */
    public function getUnitPriceOverrides(): array|object { return $this->get('unit_price_overrides'); }
    public function hasUnitPriceOverrides(): bool { return $this->has('unit_price_overrides'); }
    /** Variant IDs keyed by line item key (line_items[].key), for lines with variant_ids. Each selection must be offered by that line and priced in its current currency. Omit a key to use default_variant_id; a line without a default requires a selection. Null is not accepted. * (Value): string. minLength: 1. pattern: ^var_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return array<array-key, string>|\stdClass
     * @throws SdkError When variant_selections is omitted; use hasVariantSelections() or valueOrDefault().
     */
    public function getVariantSelections(): array|object { return $this->get('variant_selections'); }
    public function hasVariantSelections(): bool { return $this->has('variant_selections'); }
    /** Include the buyer checkout read fields when a new hosted session is created. `can_identify_customer` and `can_apply_customer_prices` match a read with the issued checkout credential. Replays return the launch fields.
     * @return bool
     * @throws SdkError When include_checkout is omitted; use hasIncludeCheckout() or valueOrDefault().
     */
    public function getIncludeCheckout(): bool { return $this->get('include_checkout'); }
    public function hasIncludeCheckout(): bool { return $this->has('include_checkout'); }
}
