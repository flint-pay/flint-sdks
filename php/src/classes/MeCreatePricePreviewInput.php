<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read array{'line_items': list<mixed>}|object $body
 * Presence-aware input; omitted fields throw when accessed. */
final class MeCreatePricePreviewInput extends Model {
    /** @param array{'body': array{'line_items': list<mixed>}|object}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MeCreatePricePreviewInput')); }
    /** Catalog lines to price for the customer named by the session. Example: {"line_items":[{"quantity":12,"variant_id":"var_01KF6WM5S9T0Y2B4PV3D1X8ZQC"}]}.
     * @return array{'line_items': list<mixed>}|object
     * @throws SdkError When body is omitted; use hasBody() or valueOrDefault().
     */
    public function getBody(): array|object { return $this->get('body'); }
    public function hasBody(): bool { return $this->has('body'); }
}
