<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?list<string> $delivery_method_ids
 * @property-read string $mode
 * Presence-aware response; omitted optional fields return null. */
final class CheckoutSettingsDefaultDeliveryMethodsAllActive extends Model {
    /** @param array{'delivery_method_ids'?: list<string>, 'mode': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutSettingsDefaultDeliveryMethodsAllActive')); }
    /** Required in listed mode. Each delivery method and its dependencies must be active when added. minItems: 1. maxItems: 25. uniqueItems: true. [] (Value): string. minLength: 1. pattern: ^dmet_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return ?list<string>
     */
    public function getDeliveryMethodIds(): ?array { return $this->get('delivery_method_ids'); }
    public function hasDeliveryMethodIds(): bool { return $this->has('delivery_method_ids'); }
    /** Choose all_active or listed explicitly. Value enum: "all_active".
     * @return string
     */
    public function getMode(): string { return $this->get('mode'); }
    public function hasMode(): bool { return $this->has('mode'); }
}
