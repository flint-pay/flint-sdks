<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?ReturnActor $actor
 * @property-read LoyaltyProgramArchivedInstalledMerchantsEventDataObject $object
 * @property-read ?LoyaltyProgramArchivedInstalledMerchantsEventDataPreviousAttributes $previous_attributes
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyProgramArchivedInstalledMerchantsEventData extends Model {
    /** @param array{'actor'?: mixed, 'object': object{'automatic_enrollment_enabled': bool, 'created_at': string, 'earning_enabled': bool, 'earning_rules': list<mixed>, 'loyalty_program_id': string, 'metadata': mixed, 'name': string, 'points_name': mixed, 'redemption_enabled': bool, 'status': string, 'updated_at': string, 'version': int}, 'previous_attributes'?: object{'automatic_enrollment_enabled'?: mixed, 'created_at'?: mixed, 'earning_enabled'?: mixed, 'earning_rules'?: mixed, 'loyalty_program_id'?: mixed, 'metadata'?: mixed, 'name'?: mixed, 'points_name'?: mixed, 'redemption_enabled'?: mixed, 'status'?: mixed, 'updated_at'?: mixed, 'version'?: mixed}, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyProgramArchivedInstalledMerchantsEventData')); }
    /** Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID.
     * @return ?ReturnActor
     */
    public function getActor(): ?ReturnActor { return $this->get('actor'); }
    public function hasActor(): bool { return $this->has('actor'); }
    /** The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.
     * @return LoyaltyProgramArchivedInstalledMerchantsEventDataObject
     */
    public function getObject(): LoyaltyProgramArchivedInstalledMerchantsEventDataObject { return $this->get('object'); }
    public function hasObject(): bool { return $this->has('object'); }
    /** Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.
     * @return ?LoyaltyProgramArchivedInstalledMerchantsEventDataPreviousAttributes
     */
    public function getPreviousAttributes(): ?LoyaltyProgramArchivedInstalledMerchantsEventDataPreviousAttributes { return $this->get('previous_attributes'); }
    public function hasPreviousAttributes(): bool { return $this->has('previous_attributes'); }
}
