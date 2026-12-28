<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $bundle_id ID of the bundle to add. A catalog line item sends this or `variant_id`; a custom line item sends neither.
 * @property-read string|null $description Description of the item as it appears on the order.
 * @property-read \Flint\Model\LineItemFulfillmentInput $fulfillment Required on line items without variant_id or bundle_id, and rejected on catalog lines, which use the catalog's delivery settings. Send {"requirement": "none"} when nothing is delivered. For manual digital or service delivery, send requirement required, resolution_mode manual, and allowed_types containing digital or service.
 * @property-read \Flint\Model\GiftCardPurchaseInput|null $gift_card_purchase Buyer-selected face value and recipient for a gift_card variant. The server freezes the offer and resolves consideration per unit. Omit to purchase the reference denomination without a recipient.
 * @property-read \Flint\Model\ImageReferenceInput|null $image Image of the item as it appears on the order.
 * @property-read list<\Flint\Model\OrderDraftLineItemInventoryDemandInput>|null $inventory_demands Inventory items and quantities each unit of the line takes from stock.
 * @property-read array<string, string>|null $metadata Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * @property-read list<\Flint\Model\CreateOrderLineItemCustomModifiersItem>|null $modifiers Modifiers sold with the item, each chosen from the catalog or typed as text.
 * @property-read string $name Name of the item as it appears on the order.
 * @property-read string|null $product_id Parent product of variant_id, resolved by the preview. Required for variant lines; absent on bundle and custom lines, which have no parent product.
 * @property-read 'physical'|'service'|'fee'|'digital'|string|null $product_type Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 * @property-read int|null $quantity Number of units, from 1 through 9999. The extended line subtotal, including modifiers, must satisfy the order money ceiling.
 * @property-read \Flint\Model\SubscribedLineInput|null $subscription Selected recurring terms for this variant. Lines with the same cadence start one subscription after payment.
 * @property-read \Flint\Model\OrderDraftLineItemTaxInput|null $tax How tax applies to this line item.
 * @property-read 'custom' $type Selects the type branch.
 * @property-read \Flint\Model\Dimensions|null $unit_dimensions Dimensions of one unit. Accepted only for custom lines without variant_id or bundle_id.
 * @property-read \Flint\Model\Money $unit_price_money Price of one unit. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 * @property-read \Flint\Model\Weight|null $unit_weight Weight of one unit. Accepted only for custom lines without variant_id or bundle_id.
 * @property-read string|null $variant_id ID of the product variant to add. A catalog line item sends this or `bundle_id`; a custom line item sends neither.
 */
class CreateOrderLineItemCustom extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_id', 'description', 'fulfillment', 'gift_card_purchase', 'image', 'inventory_demands', 'metadata', 'modifiers', 'name', 'product_id', 'product_type', 'quantity', 'subscription', 'tax', 'type', 'unit_dimensions', 'unit_price_money', 'unit_weight', 'variant_id'];
    protected const TYPES = [
        'fulfillment' => \Flint\Model\LineItemFulfillmentInput::class,
        'gift_card_purchase' => \Flint\Model\GiftCardPurchaseInput::class,
        'image' => \Flint\Model\ImageReferenceInput::class,
        'inventory_demands' => [\Flint\Model\OrderDraftLineItemInventoryDemandInput::class],
        'metadata' => ['*' => null],
        'modifiers' => [\Flint\Model\CreateOrderLineItemCustomModifiersItem::class],
        'subscription' => \Flint\Model\SubscribedLineInput::class,
        'tax' => \Flint\Model\OrderDraftLineItemTaxInput::class,
        'unit_dimensions' => \Flint\Model\Dimensions::class,
        'unit_price_money' => \Flint\Model\Money::class,
        'unit_weight' => \Flint\Model\Weight::class,
    ] + parent::TYPES;
}
