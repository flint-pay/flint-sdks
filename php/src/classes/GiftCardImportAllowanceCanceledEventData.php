<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?ReturnActor $actor
 * @property-read GiftCardImportAllowanceCanceledEventDataObject $object
 * @property-read ?GiftCardImportAllowanceCanceledEventDataPreviousAttributes $previous_attributes
 * Presence-aware response; omitted optional fields return null. */
final class GiftCardImportAllowanceCanceledEventData extends Model {
    /** @param array{'actor'?: mixed, 'object': object{'amount_money': mixed, 'approved_by_user_id': string, 'canceled_at'?: string, 'canceled_by_user_id'?: string, 'created_at': string, 'expires_at': string, 'gift_card_import_allowance_id': string, 'import_id'?: string, 'remaining_money': mixed, 'status': string, 'used_money': mixed, 'used_up_at'?: string}, 'previous_attributes'?: object{'amount_money'?: mixed, 'approved_by_user_id'?: mixed, 'canceled_at'?: mixed, 'canceled_by_user_id'?: mixed, 'created_at'?: mixed, 'expires_at'?: mixed, 'gift_card_import_allowance_id'?: mixed, 'import_id'?: mixed, 'remaining_money'?: mixed, 'status'?: mixed, 'used_money'?: mixed, 'used_up_at'?: mixed}, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('GiftCardImportAllowanceCanceledEventData')); }
    /** Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID.
     * @return ?ReturnActor
     */
    public function getActor(): ?ReturnActor { return $this->get('actor'); }
    public function hasActor(): bool { return $this->has('actor'); }
    /** The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.
     * @return GiftCardImportAllowanceCanceledEventDataObject
     */
    public function getObject(): GiftCardImportAllowanceCanceledEventDataObject { return $this->get('object'); }
    public function hasObject(): bool { return $this->has('object'); }
    /** Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.
     * @return ?GiftCardImportAllowanceCanceledEventDataPreviousAttributes
     */
    public function getPreviousAttributes(): ?GiftCardImportAllowanceCanceledEventDataPreviousAttributes { return $this->get('previous_attributes'); }
    public function hasPreviousAttributes(): bool { return $this->has('previous_attributes'); }
}
