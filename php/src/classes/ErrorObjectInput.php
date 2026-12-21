<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $code
 * @property-read list<ErrorDetailInput|array<array-key, mixed>|\stdClass> $details
 * @property-read string $doc_url
 * @property-read string $error_source
 * @property-read string $message
 * @property-read string $param
 * @property-read ErrorRemediationInput|array<array-key, mixed>|\stdClass $remediation
 * @property-read string $request_id
 * @property-read string $request_log_url
 * @property-read string $type
 * Presence-aware input; omitted fields throw when accessed. */
final class ErrorObjectInput extends Model {
    /** @param array{'code': string, 'details'?: list<ErrorDetailInput|array<array-key, mixed>|\stdClass>, 'doc_url': string, 'error_source': string, 'message': string, 'param'?: string, 'remediation': ErrorRemediationInput|array<array-key, mixed>|\stdClass, 'request_id': string, 'request_log_url'?: string, 'type': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ErrorObjectInput')); }
    /** Stable Flint error code from the closed vocabulary for this API version. Each operation lists its codes in x-flint-error-codes, and each error response lists the codes it can carry at that status. Value enum: "ACTION_NOT_ALLOWED", "ALREADY_EXISTS", "API_VERSION_RETIRED", "AUTHENTICATION_REQUIRED", "CONCURRENT_MODIFICATION", "CUSTOMER_EMAIL_REQUIRED", "DELIVERY_REQUOTE_REQUIRED", "EXTERNAL_SERVICE_ERROR", "FORBIDDEN", "GIFT_CARD_CHALLENGE_REQUIRED", "IDEMPOTENCY_KEY_IN_PROGRESS", "IDEMPOTENCY_KEY_REUSED", "IDEMPOTENCY_OUTCOME_UNCONFIRMED", "IDEMPOTENCY_RECOVERY_REQUIRED", "IDENTITY_VERIFICATION_REQUIRED", "INSUFFICIENT_SCOPE", "INTERNAL_ERROR", "INVALID_CREDENTIAL", "INVALID_REQUEST", "INVENTORY_INSUFFICIENT", "LIMIT_EXCEEDED", "LIMIT_REACHED", "MERCHANT_NOT_READY", "METHOD_NOT_ALLOWED", "OPERATION_IN_PROGRESS", "PAYMENT_ATTEMPT_ACTIVE", "PAYMENT_OPTION_UNAVAILABLE", "PAYMENT_PROCESSING_UNAVAILABLE", "PAYMENT_PROCESSOR_REJECTED", "PAYMENT_REVIEW_OPEN", "PROMOTION_DECLINED", "RATE_LIMIT_EXCEEDED", "REQUEST_BODY_TOO_LARGE", "REQUEST_CANCELED", "REQUEST_TIMEOUT", "RESOURCE_IN_USE", "RESOURCE_NOT_FOUND", "ROUTE_NOT_FOUND", "SERVICE_UNAVAILABLE", "UNSUPPORTED_CONTENT_TYPE", "VERSION_CONFLICT".
     * @return string
     * @throws SdkError When code is omitted; use hasCode() or valueOrDefault().
     */
    public function getCode(): string { return $this->get('code'); }
    public function hasCode(): bool { return $this->has('code'); }
    /** Individual failures belonging to this error. Present on every validation error and every error carrying facts. On non-validation errors the first item repeats the top-level code and param. Facts appear only in typed detail fields; param contains public request field paths. [] (Value): {@see ErrorDetailInput}. One specific failure within an error, with a `code` and `message` plus fields that depend on the code, such as the `param`, resource, quantity, or amount involved.
     * @return list<ErrorDetailInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When details is omitted; use hasDetails() or valueOrDefault().
     */
    public function getDetails(): array { return $this->get('details'); }
    public function hasDetails(): bool { return $this->has('details'); }
    /** Error reference at https://developers.withflintpay.com/docs/errors# followed by the lowercase error code.
     * @return string
     * @throws SdkError When doc_url is omitted; use hasDocUrl() or valueOrDefault().
     */
    public function getDocUrl(): string { return $this->get('doc_url'); }
    public function hasDocUrl(): bool { return $this->has('doc_url'); }
    /** Who must act before the request can succeed. It depends only on code and details[0].reason; the errors reference lists the value for each. Use it to route the failure, and code and details[0].reason for the fix. Value enum: "caller", "merchant", "merchant_endpoint", "flint".
     * @return string
     * @throws SdkError When error_source is omitted; use hasErrorSource() or valueOrDefault().
     */
    public function getErrorSource(): string { return $this->get('error_source'); }
    public function hasErrorSource(): bool { return $this->has('error_source'); }
    /** Human-readable explanation for your logs. The wording can change, so branch on code, and do not show it to buyers as is.
     * @return string
     * @throws SdkError When message is omitted; use hasMessage() or valueOrDefault().
     */
    public function getMessage(): string { return $this->get('message'); }
    public function hasMessage(): bool { return $this->has('message'); }
    /** Path of the one input to change: a body path such as line_items[0].name or metadata.order_ref, a path or query parameter name, a header name such as Idempotency-Key, or body for the whole body. Present on every validation error and whenever one input is responsible.
     * @return string
     * @throws SdkError When param is omitted; use hasParam() or valueOrDefault().
     */
    public function getParam(): string { return $this->get('param'); }
    public function hasParam(): bool { return $this->has('param'); }
    /** Recovery guidance: whether retrying can succeed and what to do next. Recovery guidance for an error: whether and how to `retry`, plus next steps and suggested actions.
     * @return ErrorRemediationInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When remediation is omitted; use hasRemediation() or valueOrDefault().
     */
    public function getRemediation(): mixed { return $this->get('remediation'); }
    public function hasRemediation(): bool { return $this->has('remediation'); }
    /** ID of this request, also sent in the X-Request-Id response header. Include it when you ask Flint for help at https://help.withflintpay.com. maxLength: 128. pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     * @return string
     * @throws SdkError When request_id is omitted; use hasRequestId() or valueOrDefault().
     */
    public function getRequestId(): string { return $this->get('request_id'); }
    public function hasRequestId(): bool { return $this->has('request_id'); }
    /** Path of this request's log in the request-logs API, present when the credential can read it. The detail endpoint waits up to three seconds for a recent request log to become available.
     * @return string
     * @throws SdkError When request_log_url is omitted; use hasRequestLogUrl() or valueOrDefault().
     */
    public function getRequestLogUrl(): string { return $this->get('request_log_url'); }
    public function hasRequestLogUrl(): bool { return $this->has('request_log_url'); }
    /** Coarse category determined by the HTTP status. 400: validation_error; 401: authentication_error; 403: authorization_error; 404: not_found_error; 405, 410, 413, 415, 499: protocol_error; 409: conflict_error; 429: rate_limit_error; 502: external_service_error; 503: unavailable_error; 504: timeout_error. All other error statuses: internal_error. Value enum: "authentication_error", "authorization_error", "validation_error", "not_found_error", "conflict_error", "rate_limit_error", "external_service_error", "timeout_error", "unavailable_error", "internal_error", "protocol_error".
     * @return string
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
