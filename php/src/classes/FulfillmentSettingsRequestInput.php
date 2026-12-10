<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $approval_required
 * @property-read AutomaticShipmentCompletionSettingsRequestInput|array<array-key, mixed>|\stdClass $automatic_shipment_completion
 * Presence-aware input; omitted fields throw when accessed. */
final class FulfillmentSettingsRequestInput extends Model {
    /** @param array{'approval_required'?: bool, 'automatic_shipment_completion'?: AutomaticShipmentCompletionSettingsRequestInput|array<array-key, mixed>|\stdClass}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('FulfillmentSettingsRequestInput')); }
    /** Whether a new fulfillment must be accepted before it can move into preparation, movement, or completion. Defaults to false.
     * @return bool
     * @throws SdkError When approval_required is omitted; use hasApprovalRequired() or valueOrDefault().
     */
    public function getApprovalRequired(): bool { return $this->get('approval_required'); }
    public function hasApprovalRequired(): bool { return $this->has('approval_required'); }
    /** Patch object: fields you send are applied, fields you omit are unchanged. Controls automatic completion of dispatched shipment fulfillments. Patch object: fields you send are applied, fields you omit are unchanged. Controls when Flint marks a dispatched shipment delivered automatically. minProperties: 1.
     * @return AutomaticShipmentCompletionSettingsRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When automatic_shipment_completion is omitted; use hasAutomaticShipmentCompletion() or valueOrDefault().
     */
    public function getAutomaticShipmentCompletion(): mixed { return $this->get('automatic_shipment_completion'); }
    public function hasAutomaticShipmentCompletion(): bool { return $this->has('automatic_shipment_completion'); }
}
