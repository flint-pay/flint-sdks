<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $custom_field_type
 * @property-read string|null $key
 * @property-read string|null $label
 * @property-read int|null $max_length
 * @property-read list<string>|null $options
 * @property-read string|null $placeholder
 * @property-read bool|null $required
 * Presence-aware response; omitted optional fields return null. */
final class CustomFieldPreviousAttributes extends Model {
    /** @param array{'custom_field_type'?: mixed, 'key'?: mixed, 'label'?: mixed, 'max_length'?: mixed, 'options'?: mixed, 'placeholder'?: mixed, 'required'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomFieldPreviousAttributes')); }
    /** What kind of answer the question collects. Value enum: "text", "dropdown", "checkbox", "textarea". anyOf[1] (Value): string. What kind of answer the question collects. Value enum: "text", "dropdown", "checkbox", "textarea". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCustomFieldType(): string|null { return $this->get('custom_field_type'); }
    public function hasCustomFieldType(): bool { return $this->has('custom_field_type'); }
    /** Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`. anyOf[1] (Value): string. Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`. minLength: 1. maxLength: 243. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getKey(): string|null { return $this->get('key'); }
    public function hasKey(): bool { return $this->has('key'); }
    /** The question the buyer sees. anyOf[1] (Value): string. The question the buyer sees. minLength: 1. maxLength: 255. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getLabel(): string|null { return $this->get('label'); }
    public function hasLabel(): bool { return $this->has('label'); }
    /** Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted. anyOf[1] (Value): integer. Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted. Format: int32. minimum: 1. maximum: 4096. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getMaxLength(): int|null { return $this->get('max_length'); }
    public function hasMaxLength(): bool { return $this->has('max_length'); }
    /** Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace. anyOf[1] (Value): Array of string. Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace. anyOf[1][] (Value): string. minLength: 1. maxLength: 4096. anyOf[2] (Value): null.
     * @return list<string>|null
     */
    public function getOptions(): array|null { return $this->get('options'); }
    public function hasOptions(): bool { return $this->has('options'); }
    /** Hint shown inside the answer input. anyOf[1] (Value): string. Hint shown inside the answer input. maxLength: 500. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getPlaceholder(): string|null { return $this->get('placeholder'); }
    public function hasPlaceholder(): bool { return $this->has('placeholder'); }
    /** Whether the buyer must answer before paying. A required checkbox must be checked. anyOf[1] (Value): boolean. Whether the buyer must answer before paying. A required checkbox must be checked. Default: false. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getRequired(): bool|null { return $this->get('required'); }
    public function hasRequired(): bool { return $this->has('required'); }
}
