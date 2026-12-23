<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read OrderGiftCardAllocationAcceptanceInput|array<array-key, mixed>|\stdClass $accepted_gift_card_allocation
 * @property-read string $action
 * @property-read array{'email'?: string, 'phone'?: string}|object $buyer_contact
 * @property-read string $client_action_type
 * @property-read string $completion_behavior
 * @property-read array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object $expected_checkout_buyer_inputs
 * @property-read array{'address'?: DeliveryAddressRequestInput|array<array-key, mixed>|\stdClass}|object $expected_delivery
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $expected_outstanding_money
 * @property-read int $expected_version
 * @property-read list<OrderPaymentIntentSelectionInput|array<array-key, mixed>|\stdClass> $payment_intents
 * @property-read string $payment_return_url
 * @property-read bool $save_payment_method
 * @property-read string $save_payment_method_consent_text
 * @property-read string $save_payment_method_phone
 * Presence-aware input; omitted fields throw when accessed. */
final class PayOrderRequestConfirmPaymentIntentsInput extends Model {
    /** @param array{'accepted_gift_card_allocation'?: OrderGiftCardAllocationAcceptanceInput|array<array-key, mixed>|\stdClass, 'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'client_action_type'?: string, 'completion_behavior'?: string, 'expected_checkout_buyer_inputs'?: array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object, 'expected_delivery'?: array{'address'?: DeliveryAddressRequestInput|array<array-key, mixed>|\stdClass}|object, 'expected_outstanding_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'expected_version'?: int, 'payment_intents': list<OrderPaymentIntentSelectionInput|array<array-key, mixed>|\stdClass>, 'payment_return_url'?: string, 'save_payment_method'?: bool, 'save_payment_method_consent_text'?: string, 'save_payment_method_phone'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PayOrderRequestConfirmPaymentIntentsInput')); }
    /** The gift card allocation to apply to this payment. Send `order_version`, `gift_cards`, `gift_card_money`, and `processor_money` as they appear in the order's current `gift_card_estimate`. Accept the exact gift_card_estimate returned on the current order, including all selected cards and both totals. Requires an Idempotency-Key. Gift card payments collect the full amount due and may use one processor payment intent for the processor_money remainder. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
     * @return OrderGiftCardAllocationAcceptanceInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When accepted_gift_card_allocation is omitted; use hasAcceptedGiftCardAllocation() or valueOrDefault().
     */
    public function getAcceptedGiftCardAllocation(): mixed { return $this->get('accepted_gift_card_allocation'); }
    public function hasAcceptedGiftCardAllocation(): bool { return $this->has('accepted_gift_card_allocation'); }
    /** Confirm payment intents you already created for the order. Value enum: "confirm_payment_intents".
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
    /** How to complete the authentication step. Flint's API returns a Stripe client secret only for client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with cancellation_reason payment_returned. The Stripe secret can also confirm the payment with another card, so use it only with handleNextAction. Reader credentials do not support url; omit client_action_type or send stripe for reader payments. Defaults to url for a new confirmation; omission on a continuation keeps the existing type. Default: "url". Value enum: "url", "stripe".
     * @return string
     * @throws SdkError When client_action_type is omitted; use hasClientActionType() or valueOrDefault().
     */
    public function getClientActionType(): string { return $this->get('client_action_type'); }
    public function hasClientActionType(): bool { return $this->has('client_action_type'); }
    /** What happens when the selected payment intents don't cover the balance. Defaults to complete_order. Value enum: "complete_order", "partial_payment".
     * @return string
     * @throws SdkError When completion_behavior is omitted; use hasCompletionBehavior() or valueOrDefault().
     */
    public function getCompletionBehavior(): string { return $this->get('completion_behavior'); }
    public function hasCompletionBehavior(): bool { return $this->has('completion_behavior'); }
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
    /** The payment intents to confirm, each with the credential to use. Send at least one. With a reader credential, send only one payment intent. minItems: 1. [] (Value): {@see OrderPaymentIntentSelectionInput}. Identifies a payment intent to confirm for an order, with an optional payment_source credential. Omit payment_source to use the attached source.
     * @return list<OrderPaymentIntentSelectionInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When payment_intents is omitted; use hasPaymentIntents() or valueOrDefault().
     */
    public function getPaymentIntents(): array { return $this->get('payment_intents'); }
    public function hasPaymentIntents(): bool { return $this->has('payment_intents'); }
    /** Where Flint sends the buyer after a redirect or authentication step, adding only payment_intent_id for a payment, or payment_method_id for a setup. The completion message uses type flint.payment_action.completed and exactly that one subject key. Without it, the step ends on a Flint page that tells the parent or opener the step completed. Accepts an absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript, data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a checkout credential on order pay, omit payment_return_url; checkout sessions use their own configured return URL. minLength: 1. maxLength: 2048.
     * @return string
     * @throws SdkError When payment_return_url is omitted; use hasPaymentReturnUrl() or valueOrDefault().
     */
    public function getPaymentReturnUrl(): string { return $this->get('payment_return_url'); }
    public function hasPaymentReturnUrl(): bool { return $this->has('payment_return_url'); }
    /** Saves the card this payment collects. The credential determines how it is saved. With an API key, partner token, or Dashboard session, saves the card for the order's customer with usage off_session, so you can charge it later without the buyer. Send true only when the buyer agreed to that on your page. Requires customer_id on the order and exactly one newly collected card, Apple Pay, or Google Pay credential: payment_source.stripe.confirmation_token created with setup_future_usage off_session, or payment_source.stripe.payment_method (credential_type stripe_payment_method). For confirm_payment_intents, send the credential in payment_intents[i].payment_source.stripe.confirmation_token or payment_intents[i].payment_source.stripe.payment_method. Other selected payments may use saved payment methods. API keys and partner tokens also need payments.payment_methods.write. Flint saves the card once the payment is approved, including an authorization awaiting capture, sends payment_method.activated, and sets payment_source.card.payment_method_id on the payment intent. If the bank asks the buyer to authenticate, that one authentication also covers the saved card. A resume keeps the choice the attempt started with. With the checkout session's own credential, records the buyer's choice to save the card they typed for faster checkout at this merchant. Send true only from the checkout session's own credential, when the session's can_save_payment_method is true, for one newly collected card sent as payment_source.stripe.confirmation_token, or payment_intents[i].payment_source.stripe.confirmation_token for a selected payment, created with setup_future_usage on_session. The card is saved with usage on_session once the payment succeeds, for the customer the checkout acts for: the customer the merchant created the session for, or the customer whose email the buyer confirmed in it. When save_payment_method_requires_verification is true, buyer_contact.email is required. The card is kept pending for the customer with that email, creating one if needed, and opens nothing until confirmed on the receipt within 24 hours. Without save_payment_method_phone, payment_method_save.email_confirmation_required is true and an emailed code confirms the save with purpose confirm_saved_payment_method and channel email. The code goes only to the email given with the payment. Subscription signup and setup still require email verification before collection when the email belongs to an existing customer. A checkout the buyer bound by a texted code saves the card with that number. A checkout whose buyer confirmed the customer's email can also send save_payment_method_phone, to save the card with a number the buyer confirms by text after paying. A checkout can send the buyer's choice with every payment button: Apple Pay, Google Pay, a bank account, or Affirm, in payment_source.stripe.confirmation_token created with no setup_future_usage, pays without the save, and the payment attempt's payment_method_save reports not_saved with reason payment_method_not_saveable. The session's save_payment_method_types lists what is saved. Send false or omit it when the buyer does not choose to save; payment_source.stripe.confirmation_token must then have no setup_future_usage, except for a subscription signup. Default: false.
     * @return bool
     * @throws SdkError When save_payment_method is omitted; use hasSavePaymentMethod() or valueOrDefault().
     */
    public function getSavePaymentMethod(): bool { return $this->get('save_payment_method'); }
    public function hasSavePaymentMethod(): bool { return $this->has('save_payment_method'); }
    /** The wording the buyer agreed to when saving this card. Send only when save_payment_method is true, using an API key or partner token with payments.payment_methods.write, or a Dashboard session. Flint trims surrounding whitespace and stores the remaining text exactly. The trimmed wording must contain 1 to 1,000 characters and cannot contain a null character. Checkout supplies its own wording and cannot send this field. minLength: 1. pattern: ^[\t-\r    -     　]*[^\x00\t-\r    -     　]([^\x00]{0,998}[^\x00\t-\r    -     　])?[\t-\r    -     　]*$.
     * @return string
     * @throws SdkError When save_payment_method_consent_text is omitted; use hasSavePaymentMethodConsentText() or valueOrDefault().
     */
    public function getSavePaymentMethodConsentText(): string { return $this->get('save_payment_method_consent_text'); }
    public function hasSavePaymentMethodConsentText(): bool { return $this->has('save_payment_method_consent_text'); }
    /** A US or Canadian mobile phone number in E.164 format, such as +14155552671, that confirms a card saved while the checkout acts for no customer, or for the customer whose email the buyer confirmed in it. Send it with save_payment_method: true only from the checkout session's own credential, when the session's can_save_payment_method_with_phone is true. The card is kept for the customer the checkout acts for, or else the merchant's customer with the buyer's email, once the payment succeeds, or once it is approved when the merchant captures later, but works for nothing until the buyer confirms it within 24 hours, with a code texted to this number or, when the customer's email is the email of the payment, emailed there instead: request the code with POST /v1/checkout-sessions/{checkout_session_id}/customer-verifications and purpose confirm_saved_payment_method, and read payment_method_save on the checkout session. A card saved with the number makes it the customer's saved number, and the cards saved with the number it replaces are removed. A card not confirmed in time is not saved. minLength: 1. maxLength: 16. pattern: ^\+1[2-9][0-9]{2}[2-9][0-9]{6}$.
     * @return string
     * @throws SdkError When save_payment_method_phone is omitted; use hasSavePaymentMethodPhone() or valueOrDefault().
     */
    public function getSavePaymentMethodPhone(): string { return $this->get('save_payment_method_phone'); }
    public function hasSavePaymentMethodPhone(): bool { return $this->has('save_payment_method_phone'); }
}
