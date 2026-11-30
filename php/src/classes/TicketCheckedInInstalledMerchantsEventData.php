<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?TicketCheckedInInstalledMerchantsEventDataActor $actor
 * @property-read TicketCheckedInInstalledMerchantsEventDataObject $object
 * @property-read ?TicketCheckedInInstalledMerchantsEventDataPreviousAttributes $previous_attributes
 * Presence-aware response; omitted optional fields return null. */
final class TicketCheckedInInstalledMerchantsEventData extends Model {
    /** @param array{'actor'?: mixed, 'object': object{'admission_code'?: string, 'admission_code_last4': string, 'attendee_name': string|null, 'check_in_method': mixed, 'checked_in_at': string|null, 'created_at': string, 'order'?: mixed, 'order_id': string, 'order_line_item_id': string, 'payment_link_id': string, 'payment_link_line_item_key'?: string, 'status': string, 'supported_actions': list<string>, 'ticket_id': string, 'ticket_number': string, 'tier_name'?: string, 'updated_at': string, 'version': int, 'voided_at': string|null}, 'previous_attributes'?: object{'admission_code'?: mixed, 'admission_code_last4'?: mixed, 'attendee_name'?: mixed, 'check_in_method'?: mixed, 'checked_in_at'?: mixed, 'created_at'?: mixed, 'order'?: mixed, 'order_id'?: mixed, 'order_line_item_id'?: mixed, 'payment_link_id'?: mixed, 'payment_link_line_item_key'?: mixed, 'status'?: mixed, 'supported_actions'?: mixed, 'ticket_id'?: mixed, 'ticket_number'?: mixed, 'tier_name'?: mixed, 'updated_at'?: mixed, 'version'?: mixed, 'voided_at'?: mixed}, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('TicketCheckedInInstalledMerchantsEventData')); }
    /** Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID.
     * @return ?TicketCheckedInInstalledMerchantsEventDataActor
     */
    public function getActor(): ?TicketCheckedInInstalledMerchantsEventDataActor { return $this->get('actor'); }
    public function hasActor(): bool { return $this->has('actor'); }
    /** The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.
     * @return TicketCheckedInInstalledMerchantsEventDataObject
     */
    public function getObject(): TicketCheckedInInstalledMerchantsEventDataObject { return $this->get('object'); }
    public function hasObject(): bool { return $this->has('object'); }
    /** Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.
     * @return ?TicketCheckedInInstalledMerchantsEventDataPreviousAttributes
     */
    public function getPreviousAttributes(): ?TicketCheckedInInstalledMerchantsEventDataPreviousAttributes { return $this->get('previous_attributes'); }
    public function hasPreviousAttributes(): bool { return $this->has('previous_attributes'); }
}
