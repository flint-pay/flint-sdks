<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?ReturnActor $actor
 * @property-read LoyaltyAccountArchivedInstalledMerchantsEventDataObject $object
 * @property-read ?LoyaltyAccountArchivedInstalledMerchantsEventDataPreviousAttributes $previous_attributes
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyAccountArchivedInstalledMerchantsEventData extends Model {
    /** @param array{'actor'?: mixed, 'object': object{'archived_reason': string|null, 'available_points': int, 'created_at': string, 'customer_id': string, 'enrolled_at': string, 'last_activity_at': string|null, 'lifetime_points': int, 'loyalty_account_id': string, 'loyalty_program_id': string, 'metadata': mixed, 'points_balance': int, 'reserved_points': int, 'status': string, 'updated_at': string, 'version': int}, 'previous_attributes'?: object{'archived_reason'?: mixed, 'available_points'?: mixed, 'created_at'?: mixed, 'customer_id'?: mixed, 'enrolled_at'?: mixed, 'last_activity_at'?: mixed, 'lifetime_points'?: mixed, 'loyalty_account_id'?: mixed, 'loyalty_program_id'?: mixed, 'metadata'?: mixed, 'points_balance'?: mixed, 'reserved_points'?: mixed, 'status'?: mixed, 'updated_at'?: mixed, 'version'?: mixed}, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyAccountArchivedInstalledMerchantsEventData')); }
    /** Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID.
     * @return ?ReturnActor
     */
    public function getActor(): ?ReturnActor { return $this->get('actor'); }
    public function hasActor(): bool { return $this->has('actor'); }
    /** The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.
     * @return LoyaltyAccountArchivedInstalledMerchantsEventDataObject
     */
    public function getObject(): LoyaltyAccountArchivedInstalledMerchantsEventDataObject { return $this->get('object'); }
    public function hasObject(): bool { return $this->has('object'); }
    /** Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.
     * @return ?LoyaltyAccountArchivedInstalledMerchantsEventDataPreviousAttributes
     */
    public function getPreviousAttributes(): ?LoyaltyAccountArchivedInstalledMerchantsEventDataPreviousAttributes { return $this->get('previous_attributes'); }
    public function hasPreviousAttributes(): bool { return $this->has('previous_attributes'); }
}
