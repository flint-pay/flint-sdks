<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read string $order_id
 * @property-read array{'accepted_gift_card_allocation'?: mixed, 'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'buyer_ip_address'?: string, 'client_action_type'?: string, 'expected_checkout_buyer_inputs'?: array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object, 'expected_outstanding_money'?: mixed, 'expected_version'?: int, 'payment_return_url'?: string, 'payment_source'?: mixed, 'platform_fee'?: mixed, 'save_payment_method'?: bool, 'save_payment_method_consent_text'?: string, 'save_payment_method_phone'?: string, 'splits'?: list<mixed>}|object|array{'accepted_gift_card_allocation'?: mixed, 'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'client_action_type'?: string, 'completion_behavior'?: string, 'expected_checkout_buyer_inputs'?: array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object, 'expected_outstanding_money'?: mixed, 'expected_version'?: int, 'payment_intents': list<mixed>, 'payment_return_url'?: string, 'save_payment_method'?: bool, 'save_payment_method_consent_text'?: string, 'save_payment_method_phone'?: string}|object|array{'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'client_action_type'?: string, 'expected_checkout_buyer_inputs'?: array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object, 'expected_outstanding_money'?: mixed, 'expected_version'?: int, 'payment_return_url'?: string, 'setup_payment_source'?: mixed}|object|array{'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'client_action_type'?: string, 'expected_outstanding_money'?: mixed, 'order_payment_attempt_id': string, 'payment_return_url'?: string}|object $body
 * Presence-aware input; omitted fields throw when accessed. */
final class OrdersPayInput extends Model {
    /** @param array{'order_id': string, 'Flint-Buyer-Device'?: string, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string, 'body': array{'accepted_gift_card_allocation'?: mixed, 'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'buyer_ip_address'?: string, 'client_action_type'?: string, 'expected_checkout_buyer_inputs'?: array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object, 'expected_outstanding_money'?: mixed, 'expected_version'?: int, 'payment_return_url'?: string, 'payment_source'?: mixed, 'platform_fee'?: mixed, 'save_payment_method'?: bool, 'save_payment_method_consent_text'?: string, 'save_payment_method_phone'?: string, 'splits'?: list<mixed>}|object|array{'accepted_gift_card_allocation'?: mixed, 'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'client_action_type'?: string, 'completion_behavior'?: string, 'expected_checkout_buyer_inputs'?: array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object, 'expected_outstanding_money'?: mixed, 'expected_version'?: int, 'payment_intents': list<mixed>, 'payment_return_url'?: string, 'save_payment_method'?: bool, 'save_payment_method_consent_text'?: string, 'save_payment_method_phone'?: string}|object|array{'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'client_action_type'?: string, 'expected_checkout_buyer_inputs'?: array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object, 'expected_outstanding_money'?: mixed, 'expected_version'?: int, 'payment_return_url'?: string, 'setup_payment_source'?: mixed}|object|array{'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'client_action_type'?: string, 'expected_outstanding_money'?: mixed, 'order_payment_attempt_id': string, 'payment_return_url'?: string}|object}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrdersPayInput')); }
    /** Flint order ID. Must be a valid ID with prefix ord_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * @return string
     * @throws SdkError When order_id is omitted; use hasOrderId() or valueOrDefault().
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** A stable random device identifier, independent of the order or checkout session. Required for checkout-session gift card purchases. Keep it for subsequent purchases from the same device; it grants no access. pattern: ^[a-f0-9]{32}$.
     * @return string
     * @throws SdkError When Flint-Buyer-Device is omitted; use hasFlintBuyerDevice() or valueOrDefault().
     */
    public function getFlintBuyerDevice(): string { return $this->get('Flint-Buyer-Device'); }
    public function hasFlintBuyerDevice(): bool { return $this->has('Flint-Buyer-Device'); }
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
    /** The request body for: Pay order.
     * @return array{'accepted_gift_card_allocation'?: mixed, 'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'buyer_ip_address'?: string, 'client_action_type'?: string, 'expected_checkout_buyer_inputs'?: array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object, 'expected_outstanding_money'?: mixed, 'expected_version'?: int, 'payment_return_url'?: string, 'payment_source'?: mixed, 'platform_fee'?: mixed, 'save_payment_method'?: bool, 'save_payment_method_consent_text'?: string, 'save_payment_method_phone'?: string, 'splits'?: list<mixed>}|object|array{'accepted_gift_card_allocation'?: mixed, 'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'client_action_type'?: string, 'completion_behavior'?: string, 'expected_checkout_buyer_inputs'?: array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object, 'expected_outstanding_money'?: mixed, 'expected_version'?: int, 'payment_intents': list<mixed>, 'payment_return_url'?: string, 'save_payment_method'?: bool, 'save_payment_method_consent_text'?: string, 'save_payment_method_phone'?: string}|object|array{'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'client_action_type'?: string, 'expected_checkout_buyer_inputs'?: array{'company_name'?: string, 'custom_field_values'?: array<array-key, string>|\stdClass, 'marketing_opt_in'?: array{'accepted': bool, 'consent_text': string}|object}|object, 'expected_outstanding_money'?: mixed, 'expected_version'?: int, 'payment_return_url'?: string, 'setup_payment_source'?: mixed}|object|array{'action': string, 'buyer_contact'?: array{'email'?: string, 'phone'?: string}|object, 'client_action_type'?: string, 'expected_outstanding_money'?: mixed, 'order_payment_attempt_id': string, 'payment_return_url'?: string}|object
     * @throws SdkError When body is omitted; use hasBody() or valueOrDefault().
     */
    public function getBody(): mixed { return $this->get('body'); }
    public function hasBody(): bool { return $this->has('body'); }
}
