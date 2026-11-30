<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $customer_id
 * @property-read list<PricePreviewLine> $line_items
 * Presence-aware response; omitted optional fields return null. */
final class PricePreview extends Model {
    /** @param array{'customer_id': string|null, 'line_items': list<mixed>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PricePreview')); }
    /** The requested customer ID. Null when the request omits it.
     * @return string|null
     */
    public function getCustomerId(): string|null { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** The priced lines in request order. [] (Value): {@see PricePreviewLine}. The price and source for one catalog line.
     * @return list<PricePreviewLine>
     */
    public function getLineItems(): array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
}
