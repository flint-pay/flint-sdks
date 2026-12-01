<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<BuyerPricePreviewLine> $line_items
 * Presence-aware response; omitted optional fields return null. */
final class BuyerPricePreview extends Model {
    /** @param array{'line_items': list<mixed>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BuyerPricePreview')); }
    /** The priced lines in request order. [] (Value): {@see BuyerPricePreviewLine}. The buyer's price for one catalog line.
     * @return list<BuyerPricePreviewLine>
     */
    public function getLineItems(): array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
}
