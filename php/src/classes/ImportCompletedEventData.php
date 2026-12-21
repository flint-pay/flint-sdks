<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?ReturnActor $actor
 * @property-read ImportCompletedEventDataObject $object
 * @property-read ?ImportCompletedEventDataPreviousAttributes $previous_attributes
 * Presence-aware response; omitted optional fields return null. */
final class ImportCompletedEventData extends Model {
    /** @param array{'actor'?: mixed, 'object': object{'canceled_at'?: string, 'canceled_count': int, 'completed_at'?: string, 'created_at': string, 'created_count': int, 'existing_count': int, 'expires_at'?: string, 'failed_count': int, 'import_id': string, 'import_type': string, 'kept_count'?: int, 'name': string|null, 'pending_count': int, 'pending_reason'?: string, 'pending_value_money'?: mixed, 'removal_status'?: string|null, 'removed_count'?: int, 'send_webhook_events': bool, 'started_at'?: string, 'status': string, 'supported_actions': list<string>, 'total_count': int, 'updated_at': string}, 'previous_attributes'?: object{'canceled_at'?: mixed, 'canceled_count'?: mixed, 'completed_at'?: mixed, 'created_at'?: mixed, 'created_count'?: mixed, 'existing_count'?: mixed, 'expires_at'?: mixed, 'failed_count'?: mixed, 'import_id'?: mixed, 'import_type'?: mixed, 'kept_count'?: mixed, 'name'?: mixed, 'pending_count'?: mixed, 'pending_reason'?: mixed, 'pending_value_money'?: mixed, 'removal_status'?: mixed, 'removed_count'?: mixed, 'send_webhook_events'?: mixed, 'started_at'?: mixed, 'status'?: mixed, 'supported_actions'?: mixed, 'total_count'?: mixed, 'updated_at'?: mixed}, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportCompletedEventData')); }
    /** Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID.
     * @return ?ReturnActor
     */
    public function getActor(): ?ReturnActor { return $this->get('actor'); }
    public function hasActor(): bool { return $this->has('actor'); }
    /** The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.
     * @return ImportCompletedEventDataObject
     */
    public function getObject(): ImportCompletedEventDataObject { return $this->get('object'); }
    public function hasObject(): bool { return $this->has('object'); }
    /** Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.
     * @return ?ImportCompletedEventDataPreviousAttributes
     */
    public function getPreviousAttributes(): ?ImportCompletedEventDataPreviousAttributes { return $this->get('previous_attributes'); }
    public function hasPreviousAttributes(): bool { return $this->has('previous_attributes'); }
}
