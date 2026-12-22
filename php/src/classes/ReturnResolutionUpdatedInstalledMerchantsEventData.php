<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?ReturnActor $actor
 * @property-read ReturnResolutionUpdatedInstalledMerchantsEventDataObject $object
 * @property-read ?ReturnResolutionUpdatedInstalledMerchantsEventDataPreviousAttributes $previous_attributes
 * Presence-aware response; omitted optional fields return null. */
final class ReturnResolutionUpdatedInstalledMerchantsEventData extends Model {
    /** @param array{'actor'?: mixed, 'object': \stdClass, 'previous_attributes'?: object{'action_reason'?: mixed, 'action_required_by'?: mixed, 'adjustments'?: mixed, 'buyer_payment_amount_money'?: mixed, 'buyer_refund_amount_money'?: mixed, 'canceled_at'?: mixed, 'canceled_by'?: mixed, 'cancellation_reason'?: mixed, 'cancellation_reason_message'?: mixed, 'confirmed_at'?: mixed, 'confirmed_by'?: mixed, 'corrects_return_resolution_id'?: mixed, 'created_at'?: mixed, 'created_by'?: mixed, 'credit_adjustment_money'?: mixed, 'deduction_money'?: mixed, 'execution_blockers'?: mixed, 'external_reference_id'?: mixed, 'failure_code'?: mixed, 'failure_message'?: mixed, 'fulfilled_at'?: mixed, 'gift_card_refund_destination'?: mixed, 'line_items'?: mixed, 'metadata'?: mixed, 'payment_intent_ids'?: mixed, 'payment_intents'?: mixed, 'pricing_basis'?: mixed, 'refund_ids'?: mixed, 'refunds'?: mixed, 'replacement_line_items'?: mixed, 'replacement_order'?: mixed, 'replacement_order_id'?: mixed, 'replacement_total_money'?: mixed, 'resolution_type'?: mixed, 'return_id'?: mixed, 'return_policy_id'?: mixed, 'return_policy_revision_id'?: mixed, 'return_resolution_id'?: mixed, 'returned_total_money'?: mixed, 'status'?: mixed, 'supported_actions'?: mixed, 'updated_at'?: mixed, 'version'?: mixed}, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ReturnResolutionUpdatedInstalledMerchantsEventData')); }
    /** Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID.
     * @return ?ReturnActor
     */
    public function getActor(): ?ReturnActor { return $this->get('actor'); }
    public function hasActor(): bool { return $this->has('actor'); }
    /** The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `dispute_covered_money`.
     * @return ReturnResolutionUpdatedInstalledMerchantsEventDataObject
     */
    public function getObject(): ReturnResolutionUpdatedInstalledMerchantsEventDataObject { return $this->get('object'); }
    public function hasObject(): bool { return $this->has('object'); }
    /** Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.
     * @return ?ReturnResolutionUpdatedInstalledMerchantsEventDataPreviousAttributes
     */
    public function getPreviousAttributes(): ?ReturnResolutionUpdatedInstalledMerchantsEventDataPreviousAttributes { return $this->get('previous_attributes'); }
    public function hasPreviousAttributes(): bool { return $this->has('previous_attributes'); }
}
