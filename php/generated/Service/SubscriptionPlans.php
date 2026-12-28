<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search across subscription plan ID, external reference ID, name, and description. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as plan_01.
 *   sort_by?: 'name'|'created_at'|'updated_at', // Field to sort by. Defaults to created_at; ties are broken by subscription_plan_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type SubscriptionIntervalOptionInput array{
 *   billing_interval: 'daily'|'weekly'|'monthly'|'yearly', // Unit of the billing period. Together with billing_interval_count it sets the period one charge covers.
 *   billing_interval_count: int, // Number of interval units per billing period, from 1 to 365. It doesn't change the price of one delivery. With a delivery cadence, it changes how many deliveries one charge covers; without one, it doesn't change the charge.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type SubscriptionEndAfterCyclesInput array{
 *   cycle_count: int, // Total charged billing cycles, including imported completed cycles.
 *   type: 'cycles', // How this automatic end is measured.
 * }
 * @phpstan-type ImageInputSourceURL array{
 *   alt?: string, // Alternative text describing the image for accessibility.
 *   file_id?: string, // The ID of a ready file uploaded with POST /v1/files. Send exactly one of source_url or file_id.
 *   source_reference?: string, // An opaque reference for this attachment, unique within its gallery. Whitespace and case are preserved.
 *   source_url: string, // A public image URL for Flint to fetch, or an untransformed canonical image.url returned by Flint. Send exactly one of source_url or file_id. Canonical Flint URLs attach without another fetch. Flint doesn't download a source_url again while the image it produced is still in this field.
 * }
 * @phpstan-type ImageInputFile array{
 *   alt?: string, // Alternative text describing the image for accessibility.
 *   file_id: string, // The ID of a ready file uploaded with POST /v1/files. Send exactly one of source_url or file_id.
 *   source_reference?: string, // An opaque reference for this attachment, unique within its gallery. Whitespace and case are preserved.
 *   source_url?: string, // A public image URL for Flint to fetch, or an untransformed canonical image.url returned by Flint. Send exactly one of source_url or file_id. Canonical Flint URLs attach without another fetch. Flint doesn't download a source_url again while the image it produced is still in this field.
 * }
 * @phpstan-type ImageInput ImageInputSourceURL|ImageInputFile
 * @phpstan-type InventoryRoutingSourceInputFixedLocation array{
 *   location_id: string, // ID of the fixed Location that serves all demand.
 *   type: 'fixed_location', // How Flint routes demand to Locations.
 * }
 * @phpstan-type InventoryRoutingSourceInputPolicy array{
 *   inventory_allocation_policy_id: string, // ID of the allocation policy that routes demand.
 *   type: 'policy', // How Flint routes demand to Locations.
 * }
 * @phpstan-type InventoryRoutingSourceInputPolicyRevision array{
 *   inventory_allocation_policy_revision_id: string, // ID of the allocation policy revision that routes demand.
 *   type: 'policy_revision', // How Flint routes demand to Locations.
 * }
 * @phpstan-type InventoryRoutingSourceInput InventoryRoutingSourceInputFixedLocation|InventoryRoutingSourceInputPolicy|InventoryRoutingSourceInputPolicyRevision
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type TextModifierInput array{
 *   modifier_group_id: string, // Identifier of the text modifier group. For a group a modifier set owns (source: inline), read it through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it.
 *   value: string, // Text the buyer entered. Flint trims surrounding whitespace, then checks the length in UTF-8 bytes against the group's `text.min_length` and `text.max_length`. Line breaks are allowed only when the group's `text.multiline` is true.
 * }
 * @phpstan-type OrderLineItemModifierInputCatalogInput array{
 *   metadata?: MetadataInput, // Caller-owned metadata for this selection, returned on the order line item's modifier. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifier_id: string, // ID of the existing modifier. Treated as an opaque resource reference; accepted spellings follow resource ID validation. Its resolved price and the resulting line subtotal must satisfy the order money ceiling. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   order_line_item_modifier_id?: string, // Existing selection ID to retain during replacement.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   text?: TextModifierInput, // The text to use. Send it with a `text` modifier.
 *   type: 'catalog', // Selects the type branch.
 * }
 * @phpstan-type OrderLineItemModifierInputTextInput array{
 *   metadata?: MetadataInput, // Caller-owned metadata for this selection, returned on the order line item's modifier. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifier_id?: string, // ID of the existing modifier. Treated as an opaque resource reference; accepted spellings follow resource ID validation. Its resolved price and the resulting line subtotal must satisfy the order money ceiling. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   order_line_item_modifier_id?: string, // Existing selection ID to retain during replacement.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   text: TextModifierInput, // The text to use. Send it with a `text` modifier.
 *   type: 'text', // Selects the type branch.
 * }
 * @phpstan-type OrderLineItemModifierRequestInput OrderLineItemModifierInputCatalogInput|OrderLineItemModifierInputTextInput
 * @phpstan-type OrderLineItemTaxInput array{
 *   line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission', // Flint line-item tax category. A bundle line takes the stored category shared by all component variants when added; all must also share taxability. Unset uses the merchant default and equals only another unset category.
 *   taxable?: bool, // Whether the line is subject to tax. A bundle line takes the taxability shared by all component variants when added; they must also share their stored tax category.
 * }
 * @phpstan-type SubscriptionPlanLineItemInputVariant array{
 *   allow_quantity_adjustment?: bool, // Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment.
 *   bundle_id?: string, // ID of the catalog bundle to sell on this line. Send it with `type` bundle and without `variant_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the bundle.
 *   description?: string, // Description of the line. Optional on a custom line, and not allowed on a variant or bundle line, which take the catalog description.
 *   max_quantity?: int, // Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported.
 *   min_quantity?: int, // Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Modifiers to apply to a variant or bundle line. Omit to apply the catalog item's default modifiers; send an empty array to skip the defaults. Not allowed on a custom line, and `null` is rejected.
 *   name?: string, // Name of the line. Required for a custom line, and not allowed on a variant or bundle line, which take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   swap_variant_ids?: list<string>, // Variants a subscriber can swap this line to. Only for a variant line. At most 25, with no repeats, none equal to the line's own variant, and all from the same product. Omit for none.
 *   tax?: OrderLineItemTaxInput, // Whether the line is taxable and its tax category. A custom line needs `taxable` when it sends `tax`. Not allowed on a variant or bundle line, which take the catalog tax settings.
 *   type: 'variant', // The kind of line to add. It must match the other fields: `variant` needs `variant_id`, `bundle` needs `bundle_id`, and `custom` needs `name` and `unit_price_money`.
 *   unit_price_money?: Money, // Price of one unit, in the plan's currency. Required for a custom line, with an amount above zero, and not allowed on a variant or bundle line, which take the catalog price.
 *   variant_id: string, // ID of the catalog variant to sell on this line. Send it with `type` variant and without `bundle_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the variant.
 * }
 * @phpstan-type SubscriptionPlanLineItemInputBundle array{
 *   allow_quantity_adjustment?: bool, // Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment.
 *   bundle_id: string, // ID of the catalog bundle to sell on this line. Send it with `type` bundle and without `variant_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the bundle.
 *   description?: string, // Description of the line. Optional on a custom line, and not allowed on a variant or bundle line, which take the catalog description.
 *   max_quantity?: int, // Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported.
 *   min_quantity?: int, // Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Modifiers to apply to a variant or bundle line. Omit to apply the catalog item's default modifiers; send an empty array to skip the defaults. Not allowed on a custom line, and `null` is rejected.
 *   name?: string, // Name of the line. Required for a custom line, and not allowed on a variant or bundle line, which take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   swap_variant_ids?: list<string>, // Variants a subscriber can swap this line to. Only for a variant line. At most 25, with no repeats, none equal to the line's own variant, and all from the same product. Omit for none.
 *   tax?: OrderLineItemTaxInput, // Whether the line is taxable and its tax category. A custom line needs `taxable` when it sends `tax`. Not allowed on a variant or bundle line, which take the catalog tax settings.
 *   type: 'bundle', // The kind of line to add. It must match the other fields: `variant` needs `variant_id`, `bundle` needs `bundle_id`, and `custom` needs `name` and `unit_price_money`.
 *   unit_price_money?: Money, // Price of one unit, in the plan's currency. Required for a custom line, with an amount above zero, and not allowed on a variant or bundle line, which take the catalog price.
 *   variant_id?: string, // ID of the catalog variant to sell on this line. Send it with `type` variant and without `bundle_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the variant.
 * }
 * @phpstan-type SubscriptionPlanLineItemInputCustom array{
 *   allow_quantity_adjustment?: bool, // Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment.
 *   bundle_id?: string, // ID of the catalog bundle to sell on this line. Send it with `type` bundle and without `variant_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the bundle.
 *   description?: string, // Description of the line. Optional on a custom line, and not allowed on a variant or bundle line, which take the catalog description.
 *   max_quantity?: int, // Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported.
 *   min_quantity?: int, // Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Modifiers to apply to a variant or bundle line. Omit to apply the catalog item's default modifiers; send an empty array to skip the defaults. Not allowed on a custom line, and `null` is rejected.
 *   name: string, // Name of the line. Required for a custom line, and not allowed on a variant or bundle line, which take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   swap_variant_ids?: list<string>, // Variants a subscriber can swap this line to. Only for a variant line. At most 25, with no repeats, none equal to the line's own variant, and all from the same product. Omit for none.
 *   tax?: OrderLineItemTaxInput, // Whether the line is taxable and its tax category. A custom line needs `taxable` when it sends `tax`. Not allowed on a variant or bundle line, which take the catalog tax settings.
 *   type: 'custom', // The kind of line to add. It must match the other fields: `variant` needs `variant_id`, `bundle` needs `bundle_id`, and `custom` needs `name` and `unit_price_money`.
 *   unit_price_money: Money, // Price of one unit, in the plan's currency. Required for a custom line, with an amount above zero, and not allowed on a variant or bundle line, which take the catalog price.
 *   variant_id?: string, // ID of the catalog variant to sell on this line. Send it with `type` variant and without `bundle_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the variant.
 * }
 * @phpstan-type SubscriptionPlanLineItemInput SubscriptionPlanLineItemInputVariant|SubscriptionPlanLineItemInputBundle|SubscriptionPlanLineItemInputCustom
 * @phpstan-type SubscriptionPlanChangeOptionInput array{
 *   billing_starts: 'now'|'next_renewal'|'period_end'|'prorated_now', // The store's billing timing for this target: now collects a new period with unused-time credit; next_renewal changes the plan now and keeps the current paid period and next billing date; period_end keeps the current plan until the next charged renewal; prorated_now charges the difference for the rest of the current period and keeps the period and anchor. Neither plan may require delivery when billing_starts is prorated_now.
 *   subscription_plan_id: string, // The target subscription plan offered for buyer plan changes.
 * }
 * @phpstan-type CreateSubscriptionPlanRequest array{
 *   billing_interval: 'daily'|'weekly'|'monthly'|'yearly', // Unit of the plan's default billing period. Read with `billing_interval_count`: monthly with a count of 3 bills every three months. Add other choices with `billing_interval_options`.
 *   billing_interval_count: int, // Number of `billing_interval` units between charges on the plan's default pair, up to 365.
 *   billing_interval_options?: list<SubscriptionIntervalOptionInput>, // Offered billing interval and count pairs, including the plan's default pair. Prices of lines that ship are per delivery. Each option charges for all deliveries in its period. Use separate plans or promotions for different prices per interval.
 *   contract_term_months?: int, // A commitment period you agree with the buyer, 1 to 120 months. Flint shows it at checkout and records it on each new subscription (contract_start_at, contract_end_at). Flint does not stop the buyer from canceling earlier.
 *   currency: string, // ISO 4217 currency code.
 *   delivery_interval?: 'daily'|'weekly'|'monthly'|'yearly'|null|null, // Delivery cadence, set together with delivery_interval_count. Null when no separate delivery cadence is set; one delivery is made per billing period. Each billing option must be a whole multiple in the same unit family (days/weeks or months/years), with 1 to 24 deliveries per period. Existing subscriptions keep their frozen cadence. Omit both fields on PATCH to keep the cadence; send both as null to clear it.
 *   delivery_interval_count?: int|null, // Positive number of delivery intervals between deliveries. Set or clear together with delivery_interval. Null when no separate delivery cadence is set; one delivery is made per billing period.
 *   description?: string, // Description of the plan, up to 2,048 characters. Omit for none.
 *   early_termination_fee_money?: Money, // A fee you agree the buyer owes for canceling before the contract term ends. Flint shows it at checkout and records it on each new subscription, but never charges it. To collect it, charge the buyer yourself, for example with an order on their saved payment method. Requires contract_term_months.
 *   end_after?: SubscriptionEndAfterCyclesInput|null, // Default automatic end for new subscriptions. Counts charged billing cycles, from 1 to 1200. Send null for no automatic end. Existing subscriptions keep their recorded condition. Null when no default automatic end is set.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   gifts_enabled?: bool, // Whether checkout buyers can name a gift recipient. Checkout sessions freeze it when they are created. Defaults to false. You can set gift_recipient on a subscription through the API either way.
 *   images?: list<ImageInput>, // The complete desired gallery in display order. The first image is primary. Send [] to clear the gallery.
 *   inventory_routing_source?: InventoryRoutingSourceInput, // Where tracked demand from this plan is routed: a fixed Location, an allocation policy, or an immutable policy revision. When omitted for tracked demand, Flint stores settings.inventory.default_routing_source if set. Otherwise, Flint uses the active Location in the current environment that has had inventory allocation enabled the longest. The plan resolves that fallback again each time it is used. If no Location is eligible, send a routing source or configure the merchant default. New subscriptions and payment links for the plan copy an explicit or stored default source, unless the payment link sends its own.
 *   line_items: list<SubscriptionPlanLineItemInput>, // The lines a subscription on this plan bills each period. At least one. Each line sells a catalog variant, a catalog bundle, or a custom item you price yourself.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Name of the plan. Buyers see it at checkout and on their subscription. Required, and can't be empty. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   plan_change_options?: list<SubscriptionPlanChangeOptionInput>, // Plans subscribers may switch to, in display order, with the billing timing for each target. Empty means plan changes are off. Omission on PATCH keeps the options; an array replaces them and requires expected_version. Send [] to clear. Null is invalid.
 *   setup_fee_money?: Money, // One-time fee charged with the first payment of a new subscription, except one that continues an imported paid period. Must be above zero and in the plan's currency. Omit for no setup fee.
 *   status?: 'active'|'inactive', // Active plans accept new signups. Inactive plans refuse new signups with ACTION_NOT_ALLOWED while existing subscriptions keep renewing. Archived plans are read-only and their status is set only by DELETE /v1/subscription-plans/{subscription_plan_id}.
 *   subscription_delivery_method_ids?: list<string>, // IDs of the delivery methods a subscriber can choose for this plan's lines that ship. Omit to use the delivery methods in your checkout settings.
 *   trial_period_days?: int, // Days of free trial before the first charge, from 0 to 365; 0 means no trial. Not allowed on plans with lines that ship.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional subscription plan version last read by the caller.
 * }
 * @phpstan-type UpdateSubscriptionPlanLineItemInputVariant array{
 *   allow_quantity_adjustment?: bool, // Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment.
 *   bundle_id?: string, // ID of the catalog bundle to sell on this line. Send it with `type` bundle and without `variant_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the bundle. Changing it on a retained line needs `modifiers`.
 *   description?: string, // Description of the line. Optional on a custom line, and not allowed on a variant or bundle line, which take the catalog description.
 *   max_quantity?: int, // Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported.
 *   min_quantity?: int, // Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Modifiers for a variant or bundle line. On a new line, omit to apply the catalog item's default modifiers. On a retained line with the same variant or bundle, omit to keep its recorded choices. Changing `variant_id` or `bundle_id` requires `modifiers`. Not allowed on a custom line, and `null` is rejected.
 *   name?: string, // Name of the line. Required for a custom line, and not allowed on a variant or bundle line, which take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported. Omission uses 1.
 *   subscription_plan_line_item_id?: string, // ID of an existing item on this plan to retain. Omit for a new item. Duplicate IDs and IDs from other plans are rejected.
 *   swap_variant_ids?: list<string>, // Variants a subscriber can swap this line to. Only for a variant line. At most 25, with no repeats, none equal to the line's own variant, and all from the same product. On a retained line with the same variant, omit to keep its current choices.
 *   tax?: OrderLineItemTaxInput, // Whether the line is taxable and its tax category. A custom line needs `taxable` when it sends `tax`. Not allowed on a variant or bundle line, which take the catalog tax settings.
 *   type: 'variant', // The kind of line to keep or add. It must match the other fields: `variant` needs `variant_id`, `bundle` needs `bundle_id`, and `custom` needs `name` and `unit_price_money`.
 *   unit_price_money?: Money, // Price of one unit, in the plan's currency. Required for a custom line, with an amount above zero, and not allowed on a variant or bundle line, which take the catalog price.
 *   variant_id: string, // ID of the catalog variant to sell on this line. Send it with `type` variant and without `bundle_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the variant. Changing it on a retained line needs `modifiers`.
 * }
 * @phpstan-type UpdateSubscriptionPlanLineItemInputBundle array{
 *   allow_quantity_adjustment?: bool, // Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment.
 *   bundle_id: string, // ID of the catalog bundle to sell on this line. Send it with `type` bundle and without `variant_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the bundle. Changing it on a retained line needs `modifiers`.
 *   description?: string, // Description of the line. Optional on a custom line, and not allowed on a variant or bundle line, which take the catalog description.
 *   max_quantity?: int, // Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported.
 *   min_quantity?: int, // Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Modifiers for a variant or bundle line. On a new line, omit to apply the catalog item's default modifiers. On a retained line with the same variant or bundle, omit to keep its recorded choices. Changing `variant_id` or `bundle_id` requires `modifiers`. Not allowed on a custom line, and `null` is rejected.
 *   name?: string, // Name of the line. Required for a custom line, and not allowed on a variant or bundle line, which take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported. Omission uses 1.
 *   subscription_plan_line_item_id?: string, // ID of an existing item on this plan to retain. Omit for a new item. Duplicate IDs and IDs from other plans are rejected.
 *   swap_variant_ids?: list<string>, // Variants a subscriber can swap this line to. Only for a variant line. At most 25, with no repeats, none equal to the line's own variant, and all from the same product. On a retained line with the same variant, omit to keep its current choices.
 *   tax?: OrderLineItemTaxInput, // Whether the line is taxable and its tax category. A custom line needs `taxable` when it sends `tax`. Not allowed on a variant or bundle line, which take the catalog tax settings.
 *   type: 'bundle', // The kind of line to keep or add. It must match the other fields: `variant` needs `variant_id`, `bundle` needs `bundle_id`, and `custom` needs `name` and `unit_price_money`.
 *   unit_price_money?: Money, // Price of one unit, in the plan's currency. Required for a custom line, with an amount above zero, and not allowed on a variant or bundle line, which take the catalog price.
 *   variant_id?: string, // ID of the catalog variant to sell on this line. Send it with `type` variant and without `bundle_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the variant. Changing it on a retained line needs `modifiers`.
 * }
 * @phpstan-type UpdateSubscriptionPlanLineItemInputCustom array{
 *   allow_quantity_adjustment?: bool, // Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment.
 *   bundle_id?: string, // ID of the catalog bundle to sell on this line. Send it with `type` bundle and without `variant_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the bundle. Changing it on a retained line needs `modifiers`.
 *   description?: string, // Description of the line. Optional on a custom line, and not allowed on a variant or bundle line, which take the catalog description.
 *   max_quantity?: int, // Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported.
 *   min_quantity?: int, // Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Modifiers for a variant or bundle line. On a new line, omit to apply the catalog item's default modifiers. On a retained line with the same variant or bundle, omit to keep its recorded choices. Changing `variant_id` or `bundle_id` requires `modifiers`. Not allowed on a custom line, and `null` is rejected.
 *   name: string, // Name of the line. Required for a custom line, and not allowed on a variant or bundle line, which take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported. Omission uses 1.
 *   subscription_plan_line_item_id?: string, // ID of an existing item on this plan to retain. Omit for a new item. Duplicate IDs and IDs from other plans are rejected.
 *   swap_variant_ids?: list<string>, // Variants a subscriber can swap this line to. Only for a variant line. At most 25, with no repeats, none equal to the line's own variant, and all from the same product. On a retained line with the same variant, omit to keep its current choices.
 *   tax?: OrderLineItemTaxInput, // Whether the line is taxable and its tax category. A custom line needs `taxable` when it sends `tax`. Not allowed on a variant or bundle line, which take the catalog tax settings.
 *   type: 'custom', // The kind of line to keep or add. It must match the other fields: `variant` needs `variant_id`, `bundle` needs `bundle_id`, and `custom` needs `name` and `unit_price_money`.
 *   unit_price_money: Money, // Price of one unit, in the plan's currency. Required for a custom line, with an amount above zero, and not allowed on a variant or bundle line, which take the catalog price.
 *   variant_id?: string, // ID of the catalog variant to sell on this line. Send it with `type` variant and without `bundle_id`, `name`, `unit_price_money`, `description`, or `tax`: Flint takes those from the variant. Changing it on a retained line needs `modifiers`.
 * }
 * @phpstan-type UpdateSubscriptionPlanLineItemInput UpdateSubscriptionPlanLineItemInputVariant|UpdateSubscriptionPlanLineItemInputBundle|UpdateSubscriptionPlanLineItemInputCustom
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateSubscriptionPlanRequest array{
 *   billing_interval?: 'daily'|'weekly'|'monthly'|'yearly', // New unit of the plan's default billing period. Omit to keep it. A plan with its own `billing_interval_options` must list the new default pair among them, so send options that include it unless they already do. Existing subscriptions keep the interval they already bill on.
 *   billing_interval_count?: int, // New number of `billing_interval` units between charges on the plan's default pair, up to 365. Omit to keep it. The same rule about `billing_interval_options` applies.
 *   billing_interval_options?: list<SubscriptionIntervalOptionInput>, // Omission leaves the choices unchanged. Send [] to reset to the plan's default billing interval and count. Null is invalid. Prices of lines that ship are per delivery. Each option charges for all deliveries in its period. Use separate plans or promotions for different prices per interval.
 *   contract_term_months?: int, // A commitment period you agree with the buyer, 1 to 120 months. Flint shows it at checkout and records it on each new subscription (contract_start_at, contract_end_at). Flint does not stop the buyer from canceling earlier.
 *   delivery_interval?: 'daily'|'weekly'|'monthly'|'yearly'|null|null, // Delivery cadence, set together with delivery_interval_count. Null when no separate delivery cadence is set; one delivery is made per billing period. Each billing option must be a whole multiple in the same unit family (days/weeks or months/years), with 1 to 24 deliveries per period. Existing subscriptions keep their frozen cadence. Omit both fields on PATCH to keep the cadence; send both as null to clear it.
 *   delivery_interval_count?: int|null, // Positive number of delivery intervals between deliveries. Set or clear together with delivery_interval. Null when no separate delivery cadence is set; one delivery is made per billing period.
 *   description?: string|null, // Omission leaves this field unchanged. Null clears it.
 *   early_termination_fee_money?: Money, // A fee you agree the buyer owes for canceling before the contract term ends. Flint shows it at checkout and records it on each new subscription, but never charges it. To collect it, charge the buyer yourself, for example with an order on their saved payment method. Requires contract_term_months.
 *   end_after?: SubscriptionEndAfterCyclesInput|null, // Default automatic end for new subscriptions. Counts charged billing cycles, from 1 to 1200. Send null for no automatic end. Existing subscriptions keep their recorded condition. Null when no default automatic end is set.
 *   expected_version?: int, // Resource version last read by the caller. Required when replacing an owned collection. Required when any of these fields is present: images, line_items, plan_change_options.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Omission leaves this field unchanged. Null clears it.
 *   gifts_enabled?: bool, // Whether checkout buyers can name a gift recipient. Checkout sessions that are already open keep the setting they were created with.
 *   images?: list<ImageInput>, // The complete desired gallery in display order. The first image is primary. Send [] to clear the gallery.
 *   inventory_routing_source?: InventoryRoutingSourceInput, // Replaces the plan's routing source. Subscriptions and payment links that already exist keep the source they copied. It can't be cleared.
 *   line_items?: list<UpdateSubscriptionPlanLineItemInput>, // Replaces all owned plan line items atomically. Requires expected_version. Omission leaves items unchanged; an empty array or null is invalid. Include subscription_plan_line_item_id to retain an item; omit it for a new server-generated ID. Omitted members are removed. Existing subscriptions keep their snapshots. Retained catalog items with the same source keep their catalog snapshot; omitted modifiers keep their recorded choices.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. This operation also limits the metadata object you send, before merging: at most 50 keys, counting null deletions, each key 1 to 256 Unicode code points, and at most 32768 UTF-8 bytes of keys plus values.
 *   name?: string, // New name of the plan. Omit to keep it. Can't be empty. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   plan_change_options?: list<SubscriptionPlanChangeOptionInput>, // Plans subscribers may switch to, in display order, with the billing timing for each target. Empty means plan changes are off. Omission on PATCH keeps the options; an array replaces them and requires expected_version. Send [] to clear. Null is invalid.
 *   setup_fee_money?: Money, // New one-time fee charged with the first payment of a new subscription, except one that continues an imported paid period. Must be above zero and in the plan's currency. Omit to keep it; send `null` to remove it.
 *   status?: 'active'|'inactive', // Active plans accept new signups. Inactive plans refuse new signups with ACTION_NOT_ALLOWED while existing subscriptions keep renewing. Archived plans are read-only and their status is set only by DELETE /v1/subscription-plans/{subscription_plan_id}.
 *   subscription_delivery_method_ids?: list<string>, // Omission leaves the delivery methods unchanged. Send [] to remove all delivery methods. Null is invalid.
 *   trial_period_days?: int, // Days of free trial before the first charge, from 0 to 365; 0 means no trial. Send 0 to remove the trial. Not allowed on plans with lines that ship.
 * }
 */
final class SubscriptionPlans extends \Flint\Core\Service
{
    /**
     * List subscription plans
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\SubscriptionPlan>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/subscription-plans', [], $params, null);
    }

    /**
     * Create subscription plan
     *
     * @param CreateSubscriptionPlanRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\SubscriptionPlan
    {
        return $this->api->call('POST /v1/subscription-plans', [], $params, $idempotencyKey);
    }

    /**
     * Archive a subscription plan
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $subscriptionPlanId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\SubscriptionPlan
    {
        return $this->api->call('DELETE /v1/subscription-plans/{subscription_plan_id}', [$subscriptionPlanId], $params, $idempotencyKey);
    }

    /**
     * Get subscription plan
     *
     * @throws \Flint\FlintException
     */
    public function get(string $subscriptionPlanId): \Flint\Model\SubscriptionPlan
    {
        return $this->api->call('GET /v1/subscription-plans/{subscription_plan_id}', [$subscriptionPlanId], null, null);
    }

    /**
     * Update subscription plan
     *
     * @param UpdateSubscriptionPlanRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $subscriptionPlanId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\SubscriptionPlan
    {
        return $this->api->call('PATCH /v1/subscription-plans/{subscription_plan_id}', [$subscriptionPlanId], $params, $idempotencyKey);
    }
}
