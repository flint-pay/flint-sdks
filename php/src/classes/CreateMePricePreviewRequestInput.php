<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<PricePreviewLineRequestInput|array<array-key, mixed>|\stdClass> $line_items
 * Presence-aware input; omitted fields throw when accessed. */
final class CreateMePricePreviewRequestInput extends Model {
    /** @param array{'line_items': list<PricePreviewLineRequestInput|array<array-key, mixed>|\stdClass>}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateMePricePreviewRequestInput')); }
    /** Catalog variant lines to price independently. Repeated variant IDs are allowed. minItems: 1. maxItems: 100. [] (Value): {@see PricePreviewLineRequestInput}. One variant and quantity to price.
     * @return list<PricePreviewLineRequestInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When line_items is omitted; use hasLineItems() or valueOrDefault().
     */
    public function getLineItems(): array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
}
