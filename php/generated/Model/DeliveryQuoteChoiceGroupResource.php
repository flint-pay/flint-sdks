<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\DeliveryAddressAdvisoryResource>|null $address_advisories Buyer-actionable address verification results that affected this choice group. A suggested_address is an explicit correction the buyer may confirm; Flint does not apply it silently.
 * @property-read list<string>|null $allowed_types Delivery types permitted by this group's items.
 * @property-read 'ready'|'needs_input'|'unavailable'|string $availability_status Whether this group has a delivery option the buyer can choose.
 * @property-read array<string, \Flint\Model\DeliveryCandidateOutcomeResourceAvailable|\Flint\Model\DeliveryCandidateOutcomeResourceCannotCalculate|\Flint\Model\DeliveryCandidateOutcomeResourceInputRequired|\Flint\Model\DeliveryCandidateOutcomeResourceRequiresCheckoutContext|\Flint\Model\DeliveryCandidateOutcomeResourceUnavailable>|null $candidate_outcomes Evaluation result for each candidate delivery method, keyed by its method ID.
 * @property-read string $delivery_choice_group_id Identifier used to choose one option for this group.
 * @property-read 'complete'|'incomplete'|'degraded'|string $evaluation_status How completely Flint evaluated the group's candidate delivery methods.
 * @property-read list<\Flint\Model\DeliveryQuoteExecutionLegResource>|null $execution_legs Where the group's items leave from, one leg per origin Location, when all of its methods leave from the same Locations. Omitted when the origin depends on the chosen method, such as shipping from a warehouse or picking up at a store. Each option then lists its own execution_legs.
 * @property-read list<\Flint\Model\DeliveryInputRequirement> $input_requirements Inputs this group's delivery methods need before they can be priced or selected.
 * @property-read list<\Flint\Model\DeliveryQuoteLineItemResource> $line_items Order line items, or bundle components, this group covers, with the quantity covered.
 * @property-read list<'shipment'|'pickup'|'local_delivery'|string> $method_types Types of the delivery methods that can serve this group's items, each listed once, in the order the methods display. A type is listed before its options are priced, such as a local delivery that waits for the buyer's address, and stays listed while its methods need more input or cannot serve the current input. options lists what the buyer can choose now. A method whose type these items do not allow is left out, and the list is empty when no method can serve them.
 * @property-read list<\Flint\Model\DeliveryOptionProjection> $options Delivery options the buyer can choose now.
 * @property-read bool|null $pickup_unavailable The requested pickup Location or the order's fixed inventory Location cannot be served by this group's pickup methods.
 * @property-read string|null $previously_selected_delivery_method_id Method chosen for this group in the previous selection. Omitted when there is none.
 * @property-read string $stable_key Identifies the same group across quotes for the same delivery demands and compatible delivery types. It can change when the grouping inputs change.
 */
class DeliveryQuoteChoiceGroupResource extends \Flint\FlintObject
{
    protected const FIELDS = ['address_advisories', 'allowed_types', 'availability_status', 'candidate_outcomes', 'delivery_choice_group_id', 'evaluation_status', 'execution_legs', 'input_requirements', 'line_items', 'method_types', 'options', 'pickup_unavailable', 'previously_selected_delivery_method_id', 'stable_key'];
    protected const TYPES = [
        'address_advisories' => [\Flint\Model\DeliveryAddressAdvisoryResource::class],
        'candidate_outcomes' => ['*' => ['type' => ['available' => \Flint\Model\DeliveryCandidateOutcomeResourceAvailable::class, 'cannot_calculate' => \Flint\Model\DeliveryCandidateOutcomeResourceCannotCalculate::class, 'input_required' => \Flint\Model\DeliveryCandidateOutcomeResourceInputRequired::class, 'requires_checkout_context' => \Flint\Model\DeliveryCandidateOutcomeResourceRequiresCheckoutContext::class, 'unavailable' => \Flint\Model\DeliveryCandidateOutcomeResourceUnavailable::class]]],
        'execution_legs' => [\Flint\Model\DeliveryQuoteExecutionLegResource::class],
        'input_requirements' => [\Flint\Model\DeliveryInputRequirement::class],
        'line_items' => [\Flint\Model\DeliveryQuoteLineItemResource::class],
        'options' => [\Flint\Model\DeliveryOptionProjection::class],
    ] + parent::TYPES;
}
