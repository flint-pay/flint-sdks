<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $action
 * @property-read array{'email'?: string, 'phone'?: string}|object $buyer_contact
 * @property-read string $buyer_ip_address
 * @property-read string $client_action_type
 * @property-read array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object $expected_checkout_buyer_inputs
 * @property-read array{'address'?: DeliveryAddressRequestInput|array<array-key, mixed>|\stdClass}|object $expected_delivery
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $expected_outstanding_money
 * @property-read int $expected_version
 * @property-read string $payment_return_url
 * @property-read PaymentSourceCredentialStripePaymentMethodInput|array<array-key, mixed>|\stdClass $setup_payment_source
 * Presence-aware input; omitted fields throw when accessed. */
final class PayOrderRequestSetupInput extends Model {
    /** @param array{'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'buyer_ip_address'?: string, 'client_action_type'?: string, 'expected_checkout_buyer_inputs'?: array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object, 'expected_delivery'?: array{'address'?: DeliveryAddressRequestInput|array<array-key, mixed>|\stdClass}|object, 'expected_outstanding_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'expected_version'?: int, 'payment_return_url'?: string, 'setup_payment_source'?: PaymentSourceCredentialStripePaymentMethodInput|array<array-key, mixed>|\stdClass}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PayOrderRequestSetupInput')); }
    /** Save a payment method on an order with no balance, without charging it. Send setup_payment_source to start; omit it to continue the same setup attempt after the buyer finishes its pending action. Value enum: "setup".
     * @return string
     * @throws SdkError When action is omitted; use hasAction() or valueOrDefault().
     */
    public function getAction(): string { return $this->get('action'); }
    public function hasAction(): bool { return $this->has('action'); }
    /** Buyer email and phone recorded on the order. A checkout session payment uses the session's saved contact for omitted fields. Email and phone cannot be null. Buyer contact to supply with payment or save during checkout. Send at least one field. Values are stored exactly as sent, so an email with surrounding spaces is rejected. Checkout session updates keep omitted fields and accept null to clear a field. Payment requests do not accept null. minProperties: 1. email (Optional): (string or null) and string. Email for the buyer, such as buyer@example.com. On checkout session updates, null clears the saved email. The local part before @ must be at most 64 octets (UTF-8 bytes). Format: email. minLength: 1. maxLength: 255. Example: "buyer@example.com". minLength: 1. phone (Optional): (string or null) and string. Phone for the buyer, in E.164 format, such as +14155551234. On checkout session updates, null clears the saved phone. minLength: 1. pattern: ^\+[1-9][0-9]{1,14}$. minLength: 1.
     * @return array{'email'?: string, 'phone'?: string}|object
     * @throws SdkError When buyer_contact is omitted; use hasBuyerContact() or valueOrDefault().
     */
    public function getBuyerContact(): array|object { return $this->get('buyer_contact'); }
    public function hasBuyerContact(): bool { return $this->has('buyer_contact'); }
    /** The buyer's IP address for card-attempt limits. Send it with an API key or partner token when your server starts card setup on the buyer's behalf. minLength: 1. maxLength: 64.
     * @return string
     * @throws SdkError When buyer_ip_address is omitted; use hasBuyerIpAddress() or valueOrDefault().
     */
    public function getBuyerIpAddress(): string { return $this->get('buyer_ip_address'); }
    public function hasBuyerIpAddress(): bool { return $this->has('buyer_ip_address'); }
    /** How to complete the authentication step. Flint's API returns a Stripe client secret only for client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with cancellation_reason payment_returned. The Stripe secret can also confirm the payment with another card, so use it only with handleNextAction. Reader credentials do not support url; omit client_action_type or send stripe for reader payments. Defaults to url for a new confirmation; omission on a continuation keeps the existing type. Default: "url". Value enum: "url", "stripe".
     * @return string
     * @throws SdkError When client_action_type is omitted; use hasClientActionType() or valueOrDefault().
     */
    public function getClientActionType(): string { return $this->get('client_action_type'); }
    public function hasClientActionType(): bool { return $this->has('client_action_type'); }
    /** The answers and choices the buyer reviewed. Send with the checkout session's own credential. If they differ from the saved checkout details, payment does not start and Flint returns VERSION_CONFLICT. company_name (Optional): string. The company name the buyer saw. Omit when it was blank or the field was not shown. minLength: 1. custom_field_values (Optional): Map of string. Answers by question key. Omit blank answers. Send true or false as a string for each checkbox, including unchecked ones. custom_field_values.* (Value): string. minLength: 1. marketing_opt_in (Optional): object. The wording shown and the choice the buyer made. Omit if the checkbox was not shown. marketing_opt_in.accepted (Required): boolean. Whether the buyer selected the marketing opt-in checkbox. marketing_opt_in.consent_text (Required): string. The exact consent wording shown to the buyer. minLength: 1.
     * @return array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object
     * @throws SdkError When expected_checkout_buyer_inputs is omitted; use hasExpectedCheckoutBuyerInputs() or valueOrDefault().
     */
    public function getExpectedCheckoutBuyerInputs(): array|object { return $this->get('expected_checkout_buyer_inputs'); }
    public function hasExpectedCheckoutBuyerInputs(): bool { return $this->has('expected_checkout_buyer_inputs'); }
    /** The delivery address the buyer reviewed. Send an empty object for pickup. Requires expected_version. Payment does not start if the order is priced for a different address. address (Optional): {@see DeliveryAddressRequestInput}. Destination address the buyer reviewed. Omit for pickup. A partial address for delivery quotes, previews, and buyer locations. Country is required when any member is present.
     * @return array{'address'?: DeliveryAddressRequestInput|array<array-key, mixed>|\stdClass}|object
     * @throws SdkError When expected_delivery is omitted; use hasExpectedDelivery() or valueOrDefault().
     */
    public function getExpectedDelivery(): array|object { return $this->get('expected_delivery'); }
    public function hasExpectedDelivery(): bool { return $this->has('expected_delivery'); }
    /** The amount the buyer approved for this payment. For a new invoice checkout payment, use payment_collection.stripe.elements.amount_money from the order read plus gift_card_estimate.gift_card_money if the buyer approved that allocation. When approved gift cards cover the whole collection, use gift_card_estimate.gift_card_money alone. Required with checkout credentials, and with an API key or partner token when the order has an open checkout session. Optional otherwise. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When expected_outstanding_money is omitted; use hasExpectedOutstandingMoney() or valueOrDefault().
     */
    public function getExpectedOutstandingMoney(): mixed { return $this->get('expected_outstanding_money'); }
    public function hasExpectedOutstandingMoney(): bool { return $this->has('expected_outstanding_money'); }
    /** Version from the order you reviewed. Required when you send expected_delivery. A mismatch returns VERSION_CONFLICT, even when the outstanding amount is unchanged. Starting a payment advances the order's version. After a declined or failed attempt, use the order returned in the pay response or read the order again before retrying. When accepted_gift_card_allocation is sent, its order_version must match this value. Format: int64. minimum: 1.
     * @return int
     * @throws SdkError When expected_version is omitted; use hasExpectedVersion() or valueOrDefault().
     */
    public function getExpectedVersion(): int { return $this->get('expected_version'); }
    public function hasExpectedVersion(): bool { return $this->has('expected_version'); }
    /** Where Flint sends the buyer after a redirect or authentication step, adding only payment_intent_id for a payment, or payment_method_id for a setup. The completion message uses type flint.payment_action.completed and exactly that one subject key. Without it, the step ends on a Flint page that tells the parent or opener the step completed. Accepts an absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript, data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a checkout credential on order pay, omit payment_return_url; checkout sessions use their own configured return URL. minLength: 1. maxLength: 2048.
     * @return string
     * @throws SdkError When payment_return_url is omitted; use hasPaymentReturnUrl() or valueOrDefault().
     */
    public function getPaymentReturnUrl(): string { return $this->get('payment_return_url'); }
    public function hasPaymentReturnUrl(): bool { return $this->has('payment_return_url'); }
    /** The credential for the payment method to save. Nothing is charged. Required to start a setup. Omit it only to continue a setup attempt in requires_action with a pending setup step; continuation reuses that attempt. If no setup exists, omission returns 400 INVALID_REQUEST with detail REQUIRED and param setup_payment_source. A terminal or replaced setup returns 409 ACTION_NOT_ALLOWED naming the attempt and its status. The `stripe_payment_method` variant of `PaymentSourceCredential`.
     * @return PaymentSourceCredentialStripePaymentMethodInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When setup_payment_source is omitted; use hasSetupPaymentSource() or valueOrDefault().
     */
    public function getSetupPaymentSource(): mixed { return $this->get('setup_payment_source'); }
    public function hasSetupPaymentSource(): bool { return $this->has('setup_payment_source'); }
}
