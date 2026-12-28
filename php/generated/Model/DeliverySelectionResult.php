<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CheckoutSession $checkout_session The checkout session after the selection.
 * @property-read \Flint\Model\DeliverySelection $delivery_selection The selection now on the checkout.
 * @property-read \Flint\Model\DeliveryInventoryReservationSummary|null $inventory_reservation The stock held for this selection for up to two minutes. If the hold expires before payment, Flint checks stock again. Omitted when the order holds no stock reservation, and for checkout credentials.
 * @property-read \Flint\Model\DeliverySelectionOrder $order The order after the selection, with delivery charges applied and tax recalculated. Render totals from it instead of reading the order again. When tax still needs input, order.tax.status says so.
 */
class DeliverySelectionResult extends \Flint\FlintObject
{
    protected const FIELDS = ['checkout_session', 'delivery_selection', 'inventory_reservation', 'order'];
    protected const TYPES = [
        'checkout_session' => \Flint\Model\CheckoutSession::class,
        'delivery_selection' => \Flint\Model\DeliverySelection::class,
        'inventory_reservation' => \Flint\Model\DeliveryInventoryReservationSummary::class,
        'order' => \Flint\Model\DeliverySelectionOrder::class,
    ] + parent::TYPES;
}
