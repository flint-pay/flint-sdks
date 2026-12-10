<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $code
 * @property-read list<mixed> $details
 * @property-read string $message
 * @property-read ?string $param
 * Presence-aware response; omitted optional fields return null. */
final class ImportEntryError extends Model {
    /** @param array{'code': string, 'details': list<mixed>, 'message': string, 'param'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportEntryError')); }
    /** The code for a failed import entry or a record kept during removal. Value enum: "ACTION_NOT_ALLOWED", "ALREADY_EXISTS", "API_VERSION_RETIRED", "AUTHENTICATION_REQUIRED", "CONCURRENT_MODIFICATION", "CUSTOMER_DELETION_BLOCKED", "CUSTOMER_EMAIL_REQUIRED", "DELIVERY_REQUOTE_REQUIRED", "ENTRY_REJECTED", "EXTERNAL_SERVICE_ERROR", "FORBIDDEN", "GIFT_CARD_CHALLENGE_REQUIRED", "IDEMPOTENCY_KEY_IN_PROGRESS", "IDEMPOTENCY_KEY_REUSED", "IDEMPOTENCY_OUTCOME_UNCONFIRMED", "IDEMPOTENCY_RECOVERY_REQUIRED", "IDENTITY_VERIFICATION_REQUIRED", "INSUFFICIENT_SCOPE", "INTERNAL_ERROR", "INVALID_CREDENTIAL", "INVALID_REQUEST", "INVENTORY_INSUFFICIENT", "LIMIT_EXCEEDED", "LIMIT_REACHED", "MERCHANT_NOT_READY", "METHOD_NOT_ALLOWED", "OPERATION_IN_PROGRESS", "PAYMENT_ATTEMPT_ACTIVE", "PAYMENT_OPTION_UNAVAILABLE", "PAYMENT_PROCESSING_UNAVAILABLE", "PAYMENT_PROCESSOR_REJECTED", "PAYMENT_REVIEW_OPEN", "PRODUCT_IN_ACTIVE_PLAN", "PRODUCT_IN_ACTIVE_SUBSCRIPTION", "PRODUCT_IN_OPEN_CHECKOUT_SESSION", "PRODUCT_IN_OPEN_INVOICE_PAYMENT_ATTEMPT", "PRODUCT_IN_OPEN_ORDER", "PRODUCT_IN_USE", "PROMOTION_DECLINED", "RATE_LIMIT_EXCEEDED", "REQUEST_BODY_TOO_LARGE", "REQUEST_CANCELED", "REQUEST_TIMEOUT", "RESOURCE_IN_USE", "RESOURCE_NOT_FOUND", "ROUTE_NOT_FOUND", "SERVICE_UNAVAILABLE", "UNSUPPORTED_CONTENT_TYPE", "VARIANT_IN_ACTIVE_BUNDLE", "VARIANT_IN_ACTIVE_PAYMENT_LINK", "VARIANT_IN_ACTIVE_SUBSCRIPTION", "VARIANT_IN_ACTIVE_SUBSCRIPTION_PLAN", "VARIANT_IN_OPEN_CHECKOUT_SESSION", "VARIANT_IN_OPEN_INVOICE_PAYMENT_ATTEMPT", "VARIANT_IN_OPEN_ORDER", "VERSION_CONFLICT".
     * @return string
     */
    public function getCode(): string { return $this->get('code'); }
    public function hasCode(): bool { return $this->has('code'); }
    /** Structured details about the failure. [] (Value): {@see ErrorDetail} or {@see ImportEntryRejectionDetail}. [].anyOf[1] (Value): {@see ErrorDetail}. One specific failure within an error, with a `code` and `message` plus fields that depend on the code, such as the `param`, resource, quantity, or amount involved. [].anyOf[2] (Value): {@see ImportEntryRejectionDetail}. The reason the caller gave for rejecting the row.
     * @return list<mixed>
     */
    public function getDetails(): array { return $this->get('details'); }
    public function hasDetails(): bool { return $this->has('details'); }
    /** A human-readable explanation of the failure.
     * @return string
     */
    public function getMessage(): string { return $this->get('message'); }
    public function hasMessage(): bool { return $this->has('message'); }
    /** The field that caused the error, relative to the entry.
     * @return ?string
     */
    public function getParam(): ?string { return $this->get('param'); }
    public function hasParam(): bool { return $this->has('param'); }
}
