<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Delivery charge committed by this selection.
 * @property-read \Flint\Model\DeliveryBuyerLocationResourceAddress|\Flint\Model\DeliveryBuyerLocationResourceCoordinate|null $buyer_location Buyer location snapshot used to evaluate pickup proximity. Returned with an API key or dashboard credential.
 * @property-read string|null $calculation_expires_at Deadline after which calculated pricing evidence is no longer valid. Always present with an API key or dashboard credential.
 * @property-read string|null $checkout_session_id Checkout session that owns the selection. Always present with an API key or dashboard credential.
 * @property-read list<\Flint\Model\DeliverySelectionChoiceResource> $choices One chosen option for each required choice group.
 * @property-read string|null $created_at Time the selection was created. Always present with an API key or dashboard credential.
 * @property-read string $delivery_quote_id Quote from which this selection was made.
 * @property-read string $delivery_selection_id Stable delivery selection ID.
 * @property-read \Flint\Model\Address|null $destination_address Destination address snapshot used for delivery evaluation. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string $expires_at Deadline after which this provisional selection can no longer be committed.
 * @property-read list<\Flint\Model\DeliveryInputRequirement> $input_requirements Inputs this selection still needs before payment: each destination_address member a chosen shipment or local delivery needs that the stored address lacks (line1, city, and country, plus state and postal_code in the US), and each recipient field a chosen option requires that the selection does not include. Each entry repeats the quote's requirement for that option, with the same delivery_input_requirement_id. Payment fails with ACTION_NOT_ALLOWED, reason configuration_required, and the delivery_selection reference until a new delivery selection includes them. Empty when nothing is missing, and always empty unless status is selected.
 * @property-read string|null $instructions Buyer-provided delivery instructions. Returned with an API key or dashboard credential.
 * @property-read list<\Flint\Model\DeliverySelectionLifecycleEventResource>|null $lifecycle_events Ordered lifecycle events recorded for this selection.
 * @property-read string|null $lifecycle_updated_at Time the selection lifecycle last changed. Always present with an API key or dashboard credential.
 * @property-read 'selection_guarantee_expiry'|'calculation_expiry'|'selection_maximum_lifetime'|string|null $limiting_deadline_reason The deadline that set expires_at: the earliest of the chosen options' guarantee, the calculation expiry, and the maximum selection lifetime. A tie between the calculation and the guarantee reports calculation_expiry. Always present with an API key or dashboard credential. - `selection_guarantee_expiry`: The earliest guarantee among the chosen options and delivery windows comes first. When the selection holds stock, the hold ends at this deadline too. - `calculation_expiry`: The calculation the selection was priced against expires first. It ends no later than the checkout session's expires_at, and earlier when an applied promotion ends first. - `selection_maximum_lifetime`: The selection reaches the longest a provisional selection can last, 24 hours after it was created.
 * @property-read string|null $order_id Order affected by the selection. Always present with an API key or dashboard credential.
 * @property-read 'available'|'redacted'|string|null $private_data_status Availability state of merchant-private selection evidence.
 * @property-read \Flint\Model\DeliveryRecipientResource|null $recipient Recipient details captured with the selection. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string|null $redacted_at Time merchant-private selection evidence was redacted.
 * @property-read 'selected'|'locked_for_payment'|'committed'|'superseded'|'expired'|'released'|string $status Current selection lifecycle status. - `selected`: These choices are provisional and can be replaced before payment. - `locked_for_payment`: A payment attempt owns these choices. They are frozen until payment finishes. - `committed`: Payment fixed these choices on the order. - `superseded`: A newer selection replaced these choices. - `expired`: The selection is no longer usable because its deadline passed. - `released`: These choices were withdrawn. Create a new selection before paying for delivery.
 * @property-read list<'release'|string> $supported_actions Contains release while status is selected and the selection belongs to a checkout session: POST /v1/delivery-selections/{delivery_selection_id}/release clears it from the checkout. Empty in every other status. Independent of caller permissions.
 */
class DeliverySelection extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'buyer_location', 'calculation_expires_at', 'checkout_session_id', 'choices', 'created_at', 'delivery_quote_id', 'delivery_selection_id', 'destination_address', 'expires_at', 'input_requirements', 'instructions', 'lifecycle_events', 'lifecycle_updated_at', 'limiting_deadline_reason', 'order_id', 'private_data_status', 'recipient', 'redacted_at', 'status', 'supported_actions'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'buyer_location' => ['type' => ['address' => \Flint\Model\DeliveryBuyerLocationResourceAddress::class, 'coordinate' => \Flint\Model\DeliveryBuyerLocationResourceCoordinate::class]],
        'choices' => [\Flint\Model\DeliverySelectionChoiceResource::class],
        'destination_address' => \Flint\Model\Address::class,
        'input_requirements' => [\Flint\Model\DeliveryInputRequirement::class],
        'lifecycle_events' => [\Flint\Model\DeliverySelectionLifecycleEventResource::class],
        'recipient' => \Flint\Model\DeliveryRecipientResource::class,
    ] + parent::TYPES;
}
