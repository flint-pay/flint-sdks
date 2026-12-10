<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<string> $delivery_method_ids
 * @property-read string $mode
 * Presence-aware input; omitted fields throw when accessed. */
final class CheckoutDefaultDeliveryMethodsRequestInput extends Model {
    /** @param array{'delivery_method_ids'?: list<string>, 'mode': string}|object|array{'delivery_method_ids': list<string>, 'mode': string}|object $values */
    public function __construct(mixed $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutDefaultDeliveryMethodsRequestInput')); }
    /** Required in listed mode. Each delivery method and its dependencies must be active when added. minItems: 1. maxItems: 25. uniqueItems: true. [] (Value): string. minLength: 1. pattern: ^dmet_[0-9A-HJKMNP-TV-Z]{26}$. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
     * @return list<string>
     * @throws SdkError When delivery_method_ids is omitted; use hasDeliveryMethodIds() or valueOrDefault().
     */
    public function getDeliveryMethodIds(): array { return $this->get('delivery_method_ids'); }
    public function hasDeliveryMethodIds(): bool { return $this->has('delivery_method_ids'); }
    /** Choose all_active or listed explicitly. Value enum: "all_active", "listed".
     * @return string
     * @throws SdkError When mode is omitted; use hasMode() or valueOrDefault().
     */
    public function getMode(): string { return $this->get('mode'); }
    public function hasMode(): bool { return $this->has('mode'); }
}
