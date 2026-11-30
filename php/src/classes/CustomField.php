<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $custom_field_type
 * @property-read string $key
 * @property-read string $label
 * @property-read ?int $max_length
 * @property-read ?list<string> $options
 * @property-read ?string $placeholder
 * @property-read ?bool $required
 * Presence-aware response; omitted optional fields return null. */
final class CustomField extends Model {
    /** @param array{'custom_field_type': string, 'key': string, 'label': string, 'max_length'?: int, 'options'?: list<string>, 'placeholder'?: string, 'required'?: bool, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomField')); }
    /** What kind of answer the question collects. Value enum: "text", "dropdown", "checkbox", "textarea".
     * @return string
     */
    public function getCustomFieldType(): string { return $this->get('custom_field_type'); }
    public function hasCustomFieldType(): bool { return $this->has('custom_field_type'); }
    /** Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`. minLength: 1. maxLength: 243.
     * @return string
     */
    public function getKey(): string { return $this->get('key'); }
    public function hasKey(): bool { return $this->has('key'); }
    /** The question the buyer sees. minLength: 1. maxLength: 255.
     * @return string
     */
    public function getLabel(): string { return $this->get('label'); }
    public function hasLabel(): bool { return $this->has('label'); }
    /** Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted. Format: int32. minimum: 1. maximum: 4096.
     * @return ?int
     */
    public function getMaxLength(): ?int { return $this->get('max_length'); }
    public function hasMaxLength(): bool { return $this->has('max_length'); }
    /** Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace. [] (Value): string. minLength: 1. maxLength: 4096.
     * @return ?list<string>
     */
    public function getOptions(): ?array { return $this->get('options'); }
    public function hasOptions(): bool { return $this->has('options'); }
    /** Hint shown inside the answer input. maxLength: 500.
     * @return ?string
     */
    public function getPlaceholder(): ?string { return $this->get('placeholder'); }
    public function hasPlaceholder(): bool { return $this->has('placeholder'); }
    /** Whether the buyer must answer before paying. A required checkbox must be checked. Default: false.
     * @return ?bool
     */
    public function getRequired(): ?bool { return $this->get('required'); }
    public function hasRequired(): bool { return $this->has('required'); }
}
