<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $custom_field_type
 * @property-read string $key
 * @property-read string $label
 * @property-read string $payment_link_custom_field_id
 * @property-read string|bool $value
 * Presence-aware input; omitted fields throw when accessed. */
final class CustomFieldAnswerTextareaInput extends Model {
    /** @param array{'custom_field_type': string, 'key': string, 'label': string, 'payment_link_custom_field_id'?: string, 'value': string|bool, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomFieldAnswerTextareaInput')); }
    /** The kind of field answered, which determines the type of `value`. Value enum: "textarea".
     * @return string
     * @throws SdkError When custom_field_type is omitted; use hasCustomFieldType() or valueOrDefault().
     */
    public function getCustomFieldType(): string { return $this->get('custom_field_type'); }
    public function hasCustomFieldType(): bool { return $this->has('custom_field_type'); }
    /** The field's `key` when checkout started. minLength: 1. maxLength: 243.
     * @return string
     * @throws SdkError When key is omitted; use hasKey() or valueOrDefault().
     */
    public function getKey(): string { return $this->get('key'); }
    public function hasKey(): bool { return $this->has('key'); }
    /** The question the buyer saw: the field's `label` when checkout started. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When label is omitted; use hasLabel() or valueOrDefault().
     */
    public function getLabel(): string { return $this->get('label'); }
    public function hasLabel(): bool { return $this->has('label'); }
    /** Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. pattern: ^plcf_[0-9A-HJKMNP-TV-Z]{26}$. Example: "plcf_01KEZF7C00JBQMP98WBXZA3RHS".
     * @return string
     * @throws SdkError When payment_link_custom_field_id is omitted; use hasPaymentLinkCustomFieldId() or valueOrDefault().
     */
    public function getPaymentLinkCustomFieldId(): string { return $this->get('payment_link_custom_field_id'); }
    public function hasPaymentLinkCustomFieldId(): bool { return $this->has('payment_link_custom_field_id'); }
    /** The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible. minLength: 1. maxLength: 4096. anyOf[1] (Value): string. minLength: 1. maxLength: 4096. anyOf[2] (Value): boolean.
     * @return string|bool
     * @throws SdkError When value is omitted; use hasValue() or valueOrDefault().
     */
    public function getValue(): mixed { return $this->get('value'); }
    public function hasValue(): bool { return $this->has('value'); }
}
