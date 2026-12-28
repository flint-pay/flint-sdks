<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'>, // Filter by payment link status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search across payment link ID, external reference ID, name, and description. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as pl_01.
 *   payment_link_type?: list<'standard'|'donation'|'event'>, // Filter by payment link type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   has_subscription_plan?: bool, // Filter by whether the payment link references a subscription plan.
 *   sort_by?: 'created_at'|'updated_at', // Field to sort by. Defaults to created_at; ties are broken by payment_link_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expand?: list<'sales_summary'|'subscription_plan'>, // Include related objects in the response. Supported expansions: sales_summary, subscription_plan. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type CheckoutMarketingOptIn array{
 *   consent_text?: string, // The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts.
 *   enabled?: bool, // Show the checkbox, initially unchecked.
 * }
 * @phpstan-type CheckoutBuyerFieldsRequestInput array{
 *   address_autocomplete_enabled?: bool, // Whether checkout offers address suggestions while the buyer enters an address.
 *   company_name_collection?: 'off'|'optional'|'required', // Whether checkout asks for the buyer’s company name.
 *   marketing_opt_in?: CheckoutMarketingOptIn, // Whether checkout shows the buyer an optional marketing opt-in.
 *   require_billing_address?: bool, // Whether checkout requires the buyer's billing address.
 *   require_email?: bool, // Whether checkout requires the buyer's email address. Subscription plan sessions always require email, so only true is allowed with type: subscription_plan.
 *   require_phone?: bool, // Whether checkout requires the buyer's phone number.
 * }
 * @phpstan-type PaymentLinkCustomFieldInput array{
 *   custom_field_type: 'text'|'dropdown'|'checkbox'|'textarea', // What kind of answer the field collects.
 *   key: string, // Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`.
 *   label: string, // Question shown to the buyer.
 *   max_length?: int, // Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted.
 *   options?: list<string>, // Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace.
 *   placeholder?: string, // Hint text shown inside the empty field.
 *   position?: int, // Display order among the link's custom fields. Lower numbers come first.
 *   required?: bool, // Whether the buyer must answer before paying.
 * }
 * @phpstan-type PaymentLinkCustomTextConfig array{
 *   order_summary_message?: string, // Message shown near the order summary in checkout.
 *   shipping_address_label?: string, // Label shown for the shipping address in checkout.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type PaymentLinkEventConfigInput array{
 *   collect_attendee_names?: bool, // Whether resolving the link requires `attendee_names`, one name per ticket. Flint copies the names onto the tickets when the order is paid. Defaults to false.
 *   event_at: string|\DateTimeInterface, // RFC3339 timestamp.
 *   max_total_quantity?: int|null, // Most tickets the event sells across all orders. `null` when the event has no ticket limit. On update, send null to remove the limit; a value below the tickets already sold or held by payments in progress fails with `LIMIT_EXCEEDED`. Whole-number quantity; fractional quantities are not supported.
 *   send_ticket_emails?: bool, // Whether Flint emails tickets to buyers after they pay.
 *   ticket_prefix?: string, // Prefix for ticket numbers, up to 5 characters. It cannot change after the event has issued tickets.
 *   timezone: string, // IANA time zone of the event venue, used to show `event_at` as venue time.
 *   venue?: string, // Where the event takes place.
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
 * @phpstan-type PaymentLinkLegalConfig array{
 *   contract_url?: string, // An `https://` URL of the contract the buyer agrees to, linked in checkout. The URL must not include a username or password.
 *   refund_policy_url?: string, // An `https://` URL of your refund policy, linked in checkout. The URL must not include a username or password.
 *   require_terms_of_service?: bool, // Whether the buyer must accept the terms of service before paying.
 *   shipping_policy_url?: string, // An `https://` URL of your shipping policy, linked in checkout. The URL must not include a username or password.
 *   terms_of_service_url?: string, // An `https://` URL of your terms of service, linked in checkout. The URL must not include a username or password.
 * }
 * @phpstan-type OrderLineItemTaxInput array{
 *   line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission', // Flint line-item tax category. A bundle line takes the stored category shared by all component variants when added; all must also share taxability. Unset uses the merchant default and equals only another unset category.
 *   taxable?: bool, // Whether the line is subject to tax. A bundle line takes the taxability shared by all component variants when added; they must also share their stored tax category.
 * }
 * @phpstan-type PaymentLinkLineItemInputVariant array{
 *   allow_quantity_adjustment?: bool, // Whether the buyer can change the quantity in checkout.
 *   allow_unit_price_adjustment?: bool, // Whether the buyer sets the unit price. Only `custom_variable` lines allow it.
 *   bundle_id?: string, // ID of the catalog bundle a `bundle` line sells.
 *   default_variant_id?: string, // Variant selected when the page opens and used at resolve when the buyer omits a selection. Must be in variant_ids. Omit it to require a buyer selection.
 *   description?: string, // Description of an ad hoc line item.
 *   key?: string, // Keys the resolve override maps. Stable line item key used in checkout overrides. Must not have leading or trailing whitespace. Assigned as line_item_1, line_item_2, and so on when omitted, skipping numbers already used by explicit keys; retained for an existing line item when omitted on update.
 *   max_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   max_total_quantity?: int, // Optional whole-number admission capacity across all orders for an event tier; fractional quantities are not supported. Must be at least 1 and cannot exceed event_config.max_total_quantity when the event is capped. Omit for no tier cap; omitting it in a line_items replacement removes an existing cap.
 *   max_unit_price_money?: Money, // Highest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Must be greater than zero and greater than or equal to min_unit_price_money. Omit for no maximum.
 *   min_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   min_unit_price_money?: Money, // Lowest unit price the buyer can enter when `allow_unit_price_adjustment` is true.
 *   name?: string, // Name of an ad hoc line item. Catalog lines take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Whole-number default quantity; fractional quantities are not supported. Omission uses 1. Must be at least 1 for standard links; event tiers also accept 0.
 *   suggested_unit_price_money_options?: list<Money>, // Unit prices offered as one-tap choices when the buyer sets the price. Use the same currency for the price, bounds, and suggested prices.
 *   tax?: OrderLineItemTaxInput, // Tax settings for an ad hoc line item. Catalog lines use the catalog's.
 *   type: 'variant', // How the line item is defined.
 *   unit_price_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Price of one unit of a `custom_fixed` line item.
 *   variant_id?: string, // ID of the catalog variant a `variant` line sells.
 *   variant_ids?: list<string>, // Variant IDs buyers may choose from, in the order offered. Contains 1 to 100 unique, active, sellable variants of one product in one currency. Available only on standard payment links. Mutually exclusive with variant_id, bundle_id, and ad hoc line item fields.
 * }
 * @phpstan-type PaymentLinkLineItemInputBundle array{
 *   allow_quantity_adjustment?: bool, // Whether the buyer can change the quantity in checkout.
 *   allow_unit_price_adjustment?: bool, // Whether the buyer sets the unit price. Only `custom_variable` lines allow it.
 *   bundle_id: string, // ID of the catalog bundle a `bundle` line sells.
 *   default_variant_id?: string, // Variant selected when the page opens and used at resolve when the buyer omits a selection. Must be in variant_ids. Omit it to require a buyer selection.
 *   description?: string, // Description of an ad hoc line item.
 *   key?: string, // Keys the resolve override maps. Stable line item key used in checkout overrides. Must not have leading or trailing whitespace. Assigned as line_item_1, line_item_2, and so on when omitted, skipping numbers already used by explicit keys; retained for an existing line item when omitted on update.
 *   max_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   max_total_quantity?: int, // Optional whole-number admission capacity across all orders for an event tier; fractional quantities are not supported. Must be at least 1 and cannot exceed event_config.max_total_quantity when the event is capped. Omit for no tier cap; omitting it in a line_items replacement removes an existing cap.
 *   max_unit_price_money?: Money, // Highest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Must be greater than zero and greater than or equal to min_unit_price_money. Omit for no maximum.
 *   min_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   min_unit_price_money?: Money, // Lowest unit price the buyer can enter when `allow_unit_price_adjustment` is true.
 *   name?: string, // Name of an ad hoc line item. Catalog lines take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Whole-number default quantity; fractional quantities are not supported. Omission uses 1. Must be at least 1 for standard links; event tiers also accept 0.
 *   suggested_unit_price_money_options?: list<Money>, // Unit prices offered as one-tap choices when the buyer sets the price. Use the same currency for the price, bounds, and suggested prices.
 *   tax?: OrderLineItemTaxInput, // Tax settings for an ad hoc line item. Catalog lines use the catalog's.
 *   type: 'bundle', // How the line item is defined.
 *   unit_price_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Price of one unit of a `custom_fixed` line item.
 *   variant_id?: string, // ID of the catalog variant a `variant` line sells.
 *   variant_ids?: list<string>, // Variant IDs buyers may choose from, in the order offered. Contains 1 to 100 unique, active, sellable variants of one product in one currency. Available only on standard payment links. Mutually exclusive with variant_id, bundle_id, and ad hoc line item fields.
 * }
 * @phpstan-type PaymentLinkLineItemInputCustomFixed array{
 *   allow_quantity_adjustment?: bool, // Whether the buyer can change the quantity in checkout.
 *   allow_unit_price_adjustment?: bool, // Whether the buyer sets the unit price. Only `custom_variable` lines allow it.
 *   bundle_id?: string, // ID of the catalog bundle a `bundle` line sells.
 *   default_variant_id?: string, // Variant selected when the page opens and used at resolve when the buyer omits a selection. Must be in variant_ids. Omit it to require a buyer selection.
 *   description?: string, // Description of an ad hoc line item.
 *   key?: string, // Keys the resolve override maps. Stable line item key used in checkout overrides. Must not have leading or trailing whitespace. Assigned as line_item_1, line_item_2, and so on when omitted, skipping numbers already used by explicit keys; retained for an existing line item when omitted on update.
 *   max_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   max_total_quantity?: int, // Optional whole-number admission capacity across all orders for an event tier; fractional quantities are not supported. Must be at least 1 and cannot exceed event_config.max_total_quantity when the event is capped. Omit for no tier cap; omitting it in a line_items replacement removes an existing cap.
 *   max_unit_price_money?: Money, // Highest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Must be greater than zero and greater than or equal to min_unit_price_money. Omit for no maximum.
 *   min_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   min_unit_price_money?: Money, // Lowest unit price the buyer can enter when `allow_unit_price_adjustment` is true.
 *   name: string, // Name of an ad hoc line item. Catalog lines take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Whole-number default quantity; fractional quantities are not supported. Omission uses 1. Must be at least 1 for standard links; event tiers also accept 0.
 *   suggested_unit_price_money_options?: list<Money>, // Unit prices offered as one-tap choices when the buyer sets the price. Use the same currency for the price, bounds, and suggested prices.
 *   tax?: OrderLineItemTaxInput, // Tax settings for an ad hoc line item. Catalog lines use the catalog's.
 *   type: 'custom_fixed', // How the line item is defined.
 *   unit_price_money: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Price of one unit of a `custom_fixed` line item.
 *   variant_id?: string, // ID of the catalog variant a `variant` line sells.
 *   variant_ids?: list<string>, // Variant IDs buyers may choose from, in the order offered. Contains 1 to 100 unique, active, sellable variants of one product in one currency. Available only on standard payment links. Mutually exclusive with variant_id, bundle_id, and ad hoc line item fields.
 * }
 * @phpstan-type PaymentLinkLineItemInputCustomVariable array{
 *   allow_quantity_adjustment?: bool, // Whether the buyer can change the quantity in checkout.
 *   allow_unit_price_adjustment: bool, // Whether the buyer sets the unit price. Only `custom_variable` lines allow it.
 *   bundle_id?: string, // ID of the catalog bundle a `bundle` line sells.
 *   default_variant_id?: string, // Variant selected when the page opens and used at resolve when the buyer omits a selection. Must be in variant_ids. Omit it to require a buyer selection.
 *   description?: string, // Description of an ad hoc line item.
 *   key?: string, // Keys the resolve override maps. Stable line item key used in checkout overrides. Must not have leading or trailing whitespace. Assigned as line_item_1, line_item_2, and so on when omitted, skipping numbers already used by explicit keys; retained for an existing line item when omitted on update.
 *   max_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   max_total_quantity?: int, // Optional whole-number admission capacity across all orders for an event tier; fractional quantities are not supported. Must be at least 1 and cannot exceed event_config.max_total_quantity when the event is capped. Omit for no tier cap; omitting it in a line_items replacement removes an existing cap.
 *   max_unit_price_money?: Money, // Highest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Must be greater than zero and greater than or equal to min_unit_price_money. Omit for no maximum.
 *   min_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   min_unit_price_money?: Money, // Lowest unit price the buyer can enter when `allow_unit_price_adjustment` is true.
 *   name: string, // Name of an ad hoc line item. Catalog lines take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Whole-number default quantity; fractional quantities are not supported. Omission uses 1. Must be at least 1 for standard links; event tiers also accept 0.
 *   suggested_unit_price_money_options?: list<Money>, // Unit prices offered as one-tap choices when the buyer sets the price. Use the same currency for the price, bounds, and suggested prices.
 *   tax?: OrderLineItemTaxInput, // Tax settings for an ad hoc line item. Catalog lines use the catalog's.
 *   type: 'custom_variable', // How the line item is defined.
 *   unit_price_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Price of one unit of a `custom_fixed` line item.
 *   variant_id?: string, // ID of the catalog variant a `variant` line sells.
 *   variant_ids?: list<string>, // Variant IDs buyers may choose from, in the order offered. Contains 1 to 100 unique, active, sellable variants of one product in one currency. Available only on standard payment links. Mutually exclusive with variant_id, bundle_id, and ad hoc line item fields.
 * }
 * @phpstan-type PaymentLinkLineItemInput PaymentLinkLineItemInputVariant|PaymentLinkLineItemInputBundle|PaymentLinkLineItemInputCustomFixed|PaymentLinkLineItemInputCustomVariable
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type PaymentLinkPaymentConfig array{
 *   enabled_payment_options?: list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'>, // Payment options for this payment link. Checkout offers only the options that are also enabled in settings.checkout.enabled_payment_options; omit the list to use that setting.
 *   on_account_enabled?: bool, // Whether checkout offers approved customers the option to place an order on account without paying. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to leave the option off.
 *   on_account_po_number_collection?: 'optional'|'required', // Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to make the PO number optional.
 *   payment_note?: string, // A note shown to the buyer with the payment options.
 * }
 * @phpstan-type PlatformFeeRuleInput array{
 *   fixed_fee_money?: Money, // The fixed amount per payment.
 *   maximum_fee_money?: Money, // The maximum fee per payment, at least the fixed amount.
 *   percent: int|float, // Percent of the amount collected. Zero requires fixed_fee_money.
 * }
 * @phpstan-type CheckoutPromotionConfigRequestInput array{
 *   automatic_enabled?: bool, // Whether automatic promotions apply to this checkout. Send false to stop them here. True can't turn them back on when your promotion settings have them off.
 *   codes_enabled?: bool|null, // Object-level override for whether this checkout's buyer can apply promotion codes, hosted or headless. Omit to inherit the payment link and checkout.promotion_codes_enabled. When all are unset, hosted checkout offers code entry only while an active code promotion exists in this environment; read can_apply_promotion_code on the session. True allows codes when the merchant's promotion settings allow them; false blocks them for this checkout. `null` when this checkout inherits checkout.promotion_codes_enabled.
 * }
 * @phpstan-type CheckoutRedirectsInput array{
 *   cancel_url?: string, // Where the buyer goes when they leave checkout without paying. The session stays open until it expires. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters.
 *   expired_url?: string, // Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees Flint's expired-checkout page. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters.
 *   success_url?: string, // Where the buyer goes after paying. Flint adds checkout_session_id and order_id query parameters, replacing any with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or by reading the session. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters.
 * }
 * @phpstan-type CheckoutTaxCalculationInput array{
 *   components_source?: 'callback', // Where external tax comes from. Only `callback` is accepted, because Flint creates the order and nobody can send its components: Flint asks the tax calculation callback selected in `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
 *   mode: 'automatic'|'external', // `automatic` calculates tax through your tax connection. `external` takes the tax your tax calculation callback returns, and requires `components_source: callback`.
 * }
 * @phpstan-type CheckoutTaxConfigRequestInput array{
 *   calculation?: CheckoutTaxCalculationInput, // How the order Flint creates calculates tax while tax is enabled. Omitted when it follows `tax.default_calculation` from your settings, where a `provided` default means automatic. On a payment link update, send null to follow your settings again.
 *   enabled?: bool, // Whether Flint calculates tax on the order it creates for this checkout. Omit to use tax.default_enabled from your settings.
 * }
 * @phpstan-type PaymentLinkThemeConfig array{
 *   accent_color?: string, // Accent color of the checkout, such as #1A73E8.
 *   primary_color?: string, // Primary color of the checkout, such as #1A73E8.
 *   title?: string, // Title shown in place of the merchant’s business name. Use one line without line breaks, tabs, invisible control characters, links, phone numbers, email addresses, an @ sign, or angle brackets. Choose a name distinct from Flint Pay and its teams, including look-alike spellings.
 * }
 * @phpstan-type CheckoutTipConfigRequestInput array{
 *   custom_tip_enabled?: bool, // Whether buyers can enter a custom tip amount.
 *   default_smart_tip_money?: Money, // The preselected fixed tip, with a positive amount in the same currency as smart_tip_money_options. Its amount and currency must match one of the effective smart_tip_money_options: the ones sent here, or else the ones inherited from tipping settings. An inherited preselection that isn't one of the effective options is dropped.
 *   default_tip_percent?: int|float, // The preselected tip percent, from 1 through 100 with at most four decimal places. Must match one of the effective tip_percent_options: the ones sent here, or else the ones inherited from tipping settings. An inherited preselection that isn't one of the effective options is dropped, and checkout preselects no tip.
 *   enabled?: bool, // Whether checkout offers a tip. Omit it to follow the merchant's tipping settings. Subscription signups don't inherit that setting or its preselected tip: they offer a tip only when this is true, and the tip is collected once, with the signup payment. A signup with nothing due today, such as a free trial, offers none. Renewals don't include it.
 *   smart_tip_money_options?: list<Money>, // Three fixed tips to offer, each with a positive amount. On a checkout session they must use the session's currency. On a payment link they must share one currency, and a checkout opened from the link offers only those in its currency.
 *   smart_tips_enabled?: bool, // Whether checkout offers fixed tip amounts instead of tip percentages.
 *   tip_percent_options?: list<int|float>, // Three tip percents to offer, each from 1 through 100 with at most four decimal places.
 * }
 * @phpstan-type CreatePaymentLinkRequest array{
 *   buyer_fields?: CheckoutBuyerFieldsRequestInput, // What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here.
 *   checkout_session_expires_in_seconds?: int, // Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that.
 *   custom_fields?: list<PaymentLinkCustomFieldInput>, // Questions buyers answer before paying. Answers are recorded on the order and checkout session in `custom_field_answers`.
 *   custom_text?: PaymentLinkCustomTextConfig, // Custom text for checkouts started from this link.
 *   delivery_method_ids?: list<string>, // Complete delivery method selection for the link. A link without delivery methods offers settings.checkout.default_delivery_methods when its order has items to deliver. Send an empty array to clear the selection. Omit it on PATCH to leave the selection unchanged. Null and duplicate IDs are not accepted. Create, activation, and edits to items, delivery methods, or inventory routing require explicit methods or checkout defaults to cover the items' delivery profiles; otherwise ACTION_NOT_ALLOWED with reason configuration_required is returned.
 *   description?: string, // Text about what the link sells, returned to buyers when they open it.
 *   donation_max_amount_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Largest amount a buyer can give on a donation link. Must be greater than zero and greater than or equal to donation_min_amount_money. Omit on create for no maximum.
 *   donation_min_amount_money?: Money, // Smallest amount a buyer can give on a donation link.
 *   donation_suggested_amount_money_options?: list<array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }>, // Amounts a donation link offers as one-tap choices. Use the same currency for all suggested amounts and both bounds.
 *   event_config?: PaymentLinkEventConfigInput, // Event details for an `event` link: when and where it takes place and how many tickets it sells.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   image?: ImageInput, // Image shown to buyers with the link.
 *   inactive_message?: string, // Message to show the buyer when the link is inactive.
 *   inventory_routing_source?: InventoryRoutingSourceInput, // Routing source for tracked demand. When omitted, Flint stores settings.inventory.default_routing_source if set. Otherwise, Flint uses the active Location in the current environment that has had inventory allocation enabled the longest. The link resolves that fallback again each time it is used. If no Location is eligible, send a routing source or configure the merchant default. Create, activation, and sellability edits require at least one active routing location with inventory_allocation_enabled; temporary stock shortages do not prevent these writes.
 *   legal?: PaymentLinkLegalConfig, // The terms and policy links checkouts started from this link show the buyer.
 *   line_items?: list<PaymentLinkLineItemInput>, // What the link sells.
 *   max_completions?: int, // Most payments the link accepts, counted by `completed_count`. Absent means no limit. Once the limit is reached, resolving the link fails with a request error. It can't be set below `completed_count`.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. At most 44 pairs, because Flint reserves 6 of the order's 50 metadata pairs. Metadata keys and values plus Flint's metadata must fit within 32768 UTF-8 bytes. Custom fields don't count toward either limit. These limits apply to standard and plan links and are checked against the merged configuration on update.
 *   name: string, // Name of the payment link. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   payment_link_type?: 'standard'|'donation'|'event', // Payment link type. Omit to use standard. Explicit values must be standard, donation, or event; empty or padded values are invalid.
 *   payments?: PaymentLinkPaymentConfig, // Payment options for checkouts started from this link.
 *   platform_fee_rule?: PlatformFeeRuleInput, // The platform fee rule copied to checkouts started from this link. Only a partner app install token can set or remove a platform fee rule.
 *   promotion_config?: CheckoutPromotionConfigRequestInput, // Whether automatic promotions apply to checkouts started from this link and whether buyers can enter promotion codes.
 *   redirects?: CheckoutRedirectsInput, // Where checkout sessions started from this payment link send the buyer after payment, cancellation, or expiration.
 *   sales_end_at?: string|\DateTimeInterface, // RFC3339 timestamp after which the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own, except that an event link without sales_end_at stops selling at event_config.event_at. A checkout opened before the end can still start payment for up to 15 minutes after it.
 *   sales_start_at?: string|\DateTimeInterface, // RFC3339 timestamp when buyers can first start a checkout from this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end, including the event start when no explicit end is set.
 *   subscription_plan_id?: string, // ID of the subscription plan the link sells. The plan must be active. Omit it for a link that doesn't sell a subscription. It can't be changed after the link is created.
 *   tax?: CheckoutTaxConfigRequestInput, // Tax settings for checkouts started from this link.
 *   theme?: PaymentLinkThemeConfig, // The title and colors for checkouts started from this link, over your branding settings.
 *   tip?: CheckoutTipConfigRequestInput, // Tip options for checkouts started from this link.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'sales_summary'|'subscription_plan'>, // Include related objects in the response. Supported expansions: sales_summary, subscription_plan. sales_summary requires checkouts.payment_links.read and is also available to dashboard sessions. subscription_plan additionally requires commerce.subscription_plans.read. sales_summary is supported only on this get route. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type CheckoutMarketingOptInPatchInput array{
 *   consent_text?: string|null, // The exact wording shown beside the checkbox and recorded with the consent. Send null to use Flint’s default wording with your business name in new sessions.
 *   enabled?: bool, // Show the checkbox, initially unchecked.
 * }
 * @phpstan-type CheckoutBuyerFieldsPatchInput array{
 *   address_autocomplete_enabled?: bool, // Whether checkout offers address suggestions while the buyer enters an address.
 *   company_name_collection?: 'off'|'optional'|'required', // Whether checkout asks for the buyer’s company name.
 *   marketing_opt_in?: CheckoutMarketingOptInPatchInput, // Changes to the checkout marketing opt-in checkbox. Send enabled, consent_text, or both.
 *   require_billing_address?: bool, // Whether checkout requires the buyer's billing address.
 *   require_email?: bool, // Whether checkout requires the buyer's email address. Subscription plan sessions always require email, so only true is allowed with type: subscription_plan.
 *   require_phone?: bool, // Whether checkout requires the buyer's phone number.
 * }
 * @phpstan-type PaymentLinkCustomFieldPatchInput array{
 *   custom_field_type: 'text'|'dropdown'|'checkbox'|'textarea', // What kind of answer the field collects.
 *   key: string, // Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`.
 *   label: string, // Question shown to the buyer.
 *   max_length?: int, // Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted.
 *   options?: list<string>, // Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace.
 *   payment_link_custom_field_id?: string, // Stable ID of an existing custom field. Omit it to create a new custom field.
 *   placeholder?: string, // Hint text shown inside the empty field.
 *   position?: int, // Display order among the link's custom fields. Lower numbers come first.
 *   required?: bool, // Whether the buyer must answer before paying.
 * }
 * @phpstan-type PaymentLinkCustomTextPatchInput array{
 *   order_summary_message?: string|null, // Send null to clear it.
 *   shipping_address_label?: string|null, // Send null to clear it.
 * }
 * @phpstan-type PaymentLinkEventConfigPatchInput array{
 *   collect_attendee_names?: bool, // Whether resolving the link requires `attendee_names`, one name per ticket. Flint copies the names onto the tickets when the order is paid. Defaults to false.
 *   event_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   max_total_quantity?: int|null, // Most tickets the event sells across all orders. `null` when the event has no ticket limit. On update, send null to remove the limit; a value below the tickets already sold or held by payments in progress fails with `LIMIT_EXCEEDED`. Whole-number quantity; fractional quantities are not supported.
 *   send_ticket_emails?: bool, // Whether Flint emails tickets to buyers after they pay.
 *   ticket_prefix?: string|null, // Prefix for ticket numbers, up to 5 characters. It cannot change after the event has issued tickets. Send null to clear it.
 *   timezone?: string, // IANA time zone of the event venue, used to show `event_at` as venue time.
 *   venue?: string|null, // Send null to clear it.
 * }
 * @phpstan-type PaymentLinkLegalPatchInput array{
 *   contract_url?: string|null, // Use an HTTPS URL without a username or password. Send null to clear it.
 *   refund_policy_url?: string|null, // Use an HTTPS URL without a username or password. Send null to clear it.
 *   require_terms_of_service?: bool, // Whether the buyer must accept the terms of service before paying.
 *   shipping_policy_url?: string|null, // Use an HTTPS URL without a username or password. Send null to clear it.
 *   terms_of_service_url?: string|null, // Use an HTTPS URL without a username or password. Send null to clear it.
 * }
 * @phpstan-type PaymentLinkLineItemPatchInputVariant array{
 *   allow_quantity_adjustment?: bool, // Whether the buyer can change the quantity in checkout.
 *   allow_unit_price_adjustment?: bool, // Whether the buyer sets the unit price. Only `custom_variable` lines allow it.
 *   bundle_id?: string, // ID of the catalog bundle a `bundle` line sells.
 *   default_variant_id?: string|null, // Variant selected when the page opens and used at resolve when the buyer omits a selection. Must be in variant_ids. Omit it to require a buyer selection. Send null to clear it.
 *   description?: string, // Description of an ad hoc line item.
 *   key?: string, // Keys the resolve override maps. Stable line item key used in checkout overrides. Must not have leading or trailing whitespace. Assigned as line_item_1, line_item_2, and so on when omitted, skipping numbers already used by explicit keys; retained for an existing line item when omitted on update.
 *   max_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   max_total_quantity?: int, // Optional whole-number admission capacity across all orders for an event tier; fractional quantities are not supported. Must be at least 1 and cannot exceed event_config.max_total_quantity when the event is capped. Omit for no tier cap; omitting it in a line_items replacement removes an existing cap.
 *   max_unit_price_money?: Money, // Highest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Must be greater than zero and greater than or equal to min_unit_price_money. Omit for no maximum.
 *   min_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   min_unit_price_money?: Money, // Lowest unit price the buyer can enter when `allow_unit_price_adjustment` is true.
 *   name?: string, // Name of an ad hoc line item. Catalog lines take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   payment_link_line_item_id?: string, // Stable ID of an existing line item. Omit it to create a new line item.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Whole-number default quantity; fractional quantities are not supported. Omission uses 1. Must be at least 1 for standard links; event tiers also accept 0.
 *   suggested_unit_price_money_options?: list<Money>, // Unit prices offered as one-tap choices when the buyer sets the price. Use the same currency for the price, bounds, and suggested prices.
 *   tax?: OrderLineItemTaxInput, // Tax settings for an ad hoc line item. Catalog lines use the catalog's.
 *   type: 'variant', // How the line item is defined.
 *   unit_price_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Price of one unit of a `custom_fixed` line item.
 *   variant_id?: string, // ID of the catalog variant a `variant` line sells.
 *   variant_ids?: list<string>, // Variant IDs buyers may choose from, in the order offered. Contains 1 to 100 unique, active, sellable variants of one product in one currency. Available only on standard payment links. Mutually exclusive with variant_id, bundle_id, and ad hoc line item fields.
 * }
 * @phpstan-type PaymentLinkLineItemPatchInputBundle array{
 *   allow_quantity_adjustment?: bool, // Whether the buyer can change the quantity in checkout.
 *   allow_unit_price_adjustment?: bool, // Whether the buyer sets the unit price. Only `custom_variable` lines allow it.
 *   bundle_id: string, // ID of the catalog bundle a `bundle` line sells.
 *   default_variant_id?: string|null, // Variant selected when the page opens and used at resolve when the buyer omits a selection. Must be in variant_ids. Omit it to require a buyer selection. Send null to clear it.
 *   description?: string, // Description of an ad hoc line item.
 *   key?: string, // Keys the resolve override maps. Stable line item key used in checkout overrides. Must not have leading or trailing whitespace. Assigned as line_item_1, line_item_2, and so on when omitted, skipping numbers already used by explicit keys; retained for an existing line item when omitted on update.
 *   max_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   max_total_quantity?: int, // Optional whole-number admission capacity across all orders for an event tier; fractional quantities are not supported. Must be at least 1 and cannot exceed event_config.max_total_quantity when the event is capped. Omit for no tier cap; omitting it in a line_items replacement removes an existing cap.
 *   max_unit_price_money?: Money, // Highest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Must be greater than zero and greater than or equal to min_unit_price_money. Omit for no maximum.
 *   min_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   min_unit_price_money?: Money, // Lowest unit price the buyer can enter when `allow_unit_price_adjustment` is true.
 *   name?: string, // Name of an ad hoc line item. Catalog lines take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   payment_link_line_item_id?: string, // Stable ID of an existing line item. Omit it to create a new line item.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Whole-number default quantity; fractional quantities are not supported. Omission uses 1. Must be at least 1 for standard links; event tiers also accept 0.
 *   suggested_unit_price_money_options?: list<Money>, // Unit prices offered as one-tap choices when the buyer sets the price. Use the same currency for the price, bounds, and suggested prices.
 *   tax?: OrderLineItemTaxInput, // Tax settings for an ad hoc line item. Catalog lines use the catalog's.
 *   type: 'bundle', // How the line item is defined.
 *   unit_price_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Price of one unit of a `custom_fixed` line item.
 *   variant_id?: string, // ID of the catalog variant a `variant` line sells.
 *   variant_ids?: list<string>, // Variant IDs buyers may choose from, in the order offered. Contains 1 to 100 unique, active, sellable variants of one product in one currency. Available only on standard payment links. Mutually exclusive with variant_id, bundle_id, and ad hoc line item fields.
 * }
 * @phpstan-type PaymentLinkLineItemPatchInputCustomFixed array{
 *   allow_quantity_adjustment?: bool, // Whether the buyer can change the quantity in checkout.
 *   allow_unit_price_adjustment?: bool, // Whether the buyer sets the unit price. Only `custom_variable` lines allow it.
 *   bundle_id?: string, // ID of the catalog bundle a `bundle` line sells.
 *   default_variant_id?: string|null, // Variant selected when the page opens and used at resolve when the buyer omits a selection. Must be in variant_ids. Omit it to require a buyer selection. Send null to clear it.
 *   description?: string, // Description of an ad hoc line item.
 *   key?: string, // Keys the resolve override maps. Stable line item key used in checkout overrides. Must not have leading or trailing whitespace. Assigned as line_item_1, line_item_2, and so on when omitted, skipping numbers already used by explicit keys; retained for an existing line item when omitted on update.
 *   max_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   max_total_quantity?: int, // Optional whole-number admission capacity across all orders for an event tier; fractional quantities are not supported. Must be at least 1 and cannot exceed event_config.max_total_quantity when the event is capped. Omit for no tier cap; omitting it in a line_items replacement removes an existing cap.
 *   max_unit_price_money?: Money, // Highest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Must be greater than zero and greater than or equal to min_unit_price_money. Omit for no maximum.
 *   min_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   min_unit_price_money?: Money, // Lowest unit price the buyer can enter when `allow_unit_price_adjustment` is true.
 *   name: string, // Name of an ad hoc line item. Catalog lines take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   payment_link_line_item_id?: string, // Stable ID of an existing line item. Omit it to create a new line item.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Whole-number default quantity; fractional quantities are not supported. Omission uses 1. Must be at least 1 for standard links; event tiers also accept 0.
 *   suggested_unit_price_money_options?: list<Money>, // Unit prices offered as one-tap choices when the buyer sets the price. Use the same currency for the price, bounds, and suggested prices.
 *   tax?: OrderLineItemTaxInput, // Tax settings for an ad hoc line item. Catalog lines use the catalog's.
 *   type: 'custom_fixed', // How the line item is defined.
 *   unit_price_money: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Price of one unit of a `custom_fixed` line item.
 *   variant_id?: string, // ID of the catalog variant a `variant` line sells.
 *   variant_ids?: list<string>, // Variant IDs buyers may choose from, in the order offered. Contains 1 to 100 unique, active, sellable variants of one product in one currency. Available only on standard payment links. Mutually exclusive with variant_id, bundle_id, and ad hoc line item fields.
 * }
 * @phpstan-type PaymentLinkLineItemPatchInputCustomVariable array{
 *   allow_quantity_adjustment?: bool, // Whether the buyer can change the quantity in checkout.
 *   allow_unit_price_adjustment: bool, // Whether the buyer sets the unit price. Only `custom_variable` lines allow it.
 *   bundle_id?: string, // ID of the catalog bundle a `bundle` line sells.
 *   default_variant_id?: string|null, // Variant selected when the page opens and used at resolve when the buyer omits a selection. Must be in variant_ids. Omit it to require a buyer selection. Send null to clear it.
 *   description?: string, // Description of an ad hoc line item.
 *   key?: string, // Keys the resolve override maps. Stable line item key used in checkout overrides. Must not have leading or trailing whitespace. Assigned as line_item_1, line_item_2, and so on when omitted, skipping numbers already used by explicit keys; retained for an existing line item when omitted on update.
 *   max_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   max_total_quantity?: int, // Optional whole-number admission capacity across all orders for an event tier; fractional quantities are not supported. Must be at least 1 and cannot exceed event_config.max_total_quantity when the event is capped. Omit for no tier cap; omitting it in a line_items replacement removes an existing cap.
 *   max_unit_price_money?: Money, // Highest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Must be greater than zero and greater than or equal to min_unit_price_money. Omit for no maximum.
 *   min_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   min_unit_price_money?: Money, // Lowest unit price the buyer can enter when `allow_unit_price_adjustment` is true.
 *   name: string, // Name of an ad hoc line item. Catalog lines take the catalog name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   payment_link_line_item_id?: string, // Stable ID of an existing line item. Omit it to create a new line item.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Whole-number default quantity; fractional quantities are not supported. Omission uses 1. Must be at least 1 for standard links; event tiers also accept 0.
 *   suggested_unit_price_money_options?: list<Money>, // Unit prices offered as one-tap choices when the buyer sets the price. Use the same currency for the price, bounds, and suggested prices.
 *   tax?: OrderLineItemTaxInput, // Tax settings for an ad hoc line item. Catalog lines use the catalog's.
 *   type: 'custom_variable', // How the line item is defined.
 *   unit_price_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Price of one unit of a `custom_fixed` line item.
 *   variant_id?: string, // ID of the catalog variant a `variant` line sells.
 *   variant_ids?: list<string>, // Variant IDs buyers may choose from, in the order offered. Contains 1 to 100 unique, active, sellable variants of one product in one currency. Available only on standard payment links. Mutually exclusive with variant_id, bundle_id, and ad hoc line item fields.
 * }
 * @phpstan-type PaymentLinkLineItemPatchInput PaymentLinkLineItemPatchInputVariant|PaymentLinkLineItemPatchInputBundle|PaymentLinkLineItemPatchInputCustomFixed|PaymentLinkLineItemPatchInputCustomVariable
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type PaymentLinkPaymentPatchInput array{
 *   enabled_payment_options?: list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'>, // Payment options for this payment link. Checkout offers only the options that are also enabled in settings.checkout.enabled_payment_options; omit the list to use that setting.
 *   on_account_enabled?: bool|null, // Whether checkout offers approved customers the option to place an order on account without paying. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to leave unchanged. Send null to remove the setting.
 *   on_account_po_number_collection?: 'optional'|'required'|null|null, // Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Flint rejects enabling on-account checkout on donation links, event links, and links with a subscription plan. Omit to leave unchanged. Send null to remove the setting.
 *   payment_note?: string|null, // Send null to clear it.
 * }
 * @phpstan-type PaymentLinkRedirectsPatchInput array{
 *   cancel_url?: string|null, // Where the buyer goes when they leave checkout without paying. The session stays open until it expires. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Send null to clear it.
 *   expired_url?: string|null, // Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees Flint's expired-checkout page. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Send null to clear it.
 *   success_url?: string|null, // Where the buyer goes after paying. Flint adds checkout_session_id and order_id query parameters, replacing any with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or by reading the session. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Send null to clear it.
 * }
 * @phpstan-type PaymentLinkThemePatchInput array{
 *   accent_color?: string|null, // Send null to clear it.
 *   primary_color?: string|null, // Send null to clear it.
 *   title?: string|null, // Title shown in place of the merchant’s business name. Use one line without line breaks, tabs, invisible control characters, links, phone numbers, email addresses, an @ sign, or angle brackets. Choose a name distinct from Flint Pay and its teams, including look-alike spellings. Send null to clear it.
 * }
 * @phpstan-type UpdatePaymentLinkRequest array{
 *   buyer_fields?: CheckoutBuyerFieldsPatchInput, // What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here.
 *   checkout_session_expires_in_seconds?: int, // Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that.
 *   custom_fields?: list<PaymentLinkCustomFieldPatchInput>, // Replaces all custom fields atomically. Include an existing payment_link_custom_field_id to retain that member, omit the ID to create a member, and omit a previous member to remove it. Send an empty array to clear all custom fields, omit custom_fields to leave it unchanged, and do not send null.
 *   custom_text?: PaymentLinkCustomTextPatchInput, // Custom text for checkouts started from this link.
 *   delivery_method_ids?: list<string>, // Complete delivery method selection for the link. A link without delivery methods offers settings.checkout.default_delivery_methods when its order has items to deliver. Send an empty array to clear the selection. Omit it on PATCH to leave the selection unchanged. Null and duplicate IDs are not accepted. Create, activation, and edits to items, delivery methods, or inventory routing require explicit methods or checkout defaults to cover the items' delivery profiles; otherwise ACTION_NOT_ALLOWED with reason configuration_required is returned.
 *   description?: string|null, // Text about what the link sells, returned to buyers when they open it. Send null to clear.
 *   donation_max_amount_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }|null, // Maximum donation amount. Must be greater than zero and greater than or equal to donation_min_amount_money. Send null to clear the maximum.
 *   donation_min_amount_money?: Money|null, // Minimum donation amount. Send null to clear the minimum. Send null to clear.
 *   donation_suggested_amount_money_options?: list<array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }>, // Suggested donation amounts. Send an empty array to clear suggested amounts.
 *   event_config?: PaymentLinkEventConfigPatchInput, // Event configuration patch. Omit to leave unchanged. The whole configuration cannot be cleared; null is not accepted.
 *   expected_version?: int, // Payment link version last read by the caller. Required when line_items, custom_fields, delivery_method_ids, or platform_fee_rule is present.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear.
 *   image?: ImageInput|null, // Image shown to buyers with the link. Send null to clear.
 *   inactive_message?: string|null, // Message to show the buyer when the link is inactive. Send null to clear.
 *   inventory_routing_source?: InventoryRoutingSourceInput, // Routing source for tracked demand. When omitted, Flint stores settings.inventory.default_routing_source if set. Otherwise, Flint uses the active Location in the current environment that has had inventory allocation enabled the longest. The link resolves that fallback again each time it is used. If no Location is eligible, send a routing source or configure the merchant default. Create, activation, and sellability edits require at least one active routing location with inventory_allocation_enabled; temporary stock shortages do not prevent these writes.
 *   legal?: PaymentLinkLegalPatchInput, // The terms and policy links checkouts started from this link show the buyer.
 *   line_items?: list<PaymentLinkLineItemPatchInput>, // Replaces all line items atomically. Include an existing payment_link_line_item_id to retain that member, omit the ID to create a member, and omit a previous member to remove it. Omit line_items to leave it unchanged. Null is not accepted.
 *   max_completions?: int|null, // Most payments the link accepts, counted by `completed_count`. Absent means no limit. Once the limit is reached, resolving the link fails with a request error. It can't be set below `completed_count`. Send null to clear.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Send null to clear. At most 44 pairs, because Flint reserves 6 of the order's 50 metadata pairs. Metadata keys and values plus Flint's metadata must fit within 32768 UTF-8 bytes. Custom fields don't count toward either limit. These limits apply to standard and plan links and are checked against the merged configuration on update. This operation also limits the metadata object you send, before merging: at most 50 keys, counting null deletions, each key 1 to 256 Unicode code points, and at most 32768 UTF-8 bytes of keys plus values.
 *   name?: string, // Name of the payment link. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   payments?: PaymentLinkPaymentPatchInput, // Payment options for checkouts started from this link.
 *   platform_fee_rule?: PlatformFeeRuleInput|null, // Replace the whole rule or send null to remove it. Requires expected_version. Only a partner app install token can set or remove a platform fee rule.
 *   promotion_config?: CheckoutPromotionConfigRequestInput, // Whether automatic promotions apply to checkouts started from this link and whether buyers can enter promotion codes.
 *   redirects?: PaymentLinkRedirectsPatchInput, // Where checkout sessions started from this payment link send the buyer after payment, cancellation, or expiration.
 *   sales_end_at?: string|\DateTimeInterface|null, // RFC3339 timestamp after which the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own, except that an event link without sales_end_at stops selling at event_config.event_at. A checkout opened before the end can still start payment for up to 15 minutes after it. Send null to clear it.
 *   sales_start_at?: string|\DateTimeInterface|null, // RFC3339 timestamp when buyers can first start a checkout from this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end, including the event start when no explicit end is set. Send null to clear it.
 *   status?: 'active'|'inactive', // Whether the link can start new checkouts.
 *   tax?: CheckoutTaxConfigRequestInput, // Tax settings for checkouts started from this link.
 *   theme?: PaymentLinkThemePatchInput, // The title and colors for checkouts started from this link, over your branding settings.
 *   tip?: CheckoutTipConfigRequestInput, // Tip options for checkouts started from this link.
 * }
 * @phpstan-type GetPublicParams array{
 *   sale_price_quantity?: int, // Quantity for an additional automatic sale price preview. Defaults to the listing or link line's starting quantity.
 * }
 * @phpstan-type PublicCatalogTextModifierInput array{
 *   modifier_group_id: string, // ID of the text modifier group the buyer answered.
 *   value: string, // The text the buyer entered.
 * }
 * @phpstan-type PublicCatalogModifierInputCatalog array{
 *   modifier_id: string, // ID of the modifier option the buyer chose. Required for `type: catalog`; omit for `type: text`.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   text?: PublicCatalogTextModifierInput, // The text the buyer entered for a text modifier group. Required for `type: text`; omit for `type: catalog`.
 *   type: 'catalog', // Selects a catalog modifier or a text modifier.
 * }
 * @phpstan-type PublicCatalogModifierInputText array{
 *   modifier_id?: string, // ID of the modifier option the buyer chose. Required for `type: catalog`; omit for `type: text`.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   text: PublicCatalogTextModifierInput, // The text the buyer entered for a text modifier group. Required for `type: text`; omit for `type: catalog`.
 *   type: 'text', // Selects a catalog modifier or a text modifier.
 * }
 * @phpstan-type PublicCatalogModifierInput PublicCatalogModifierInputCatalog|PublicCatalogModifierInputText
 * @phpstan-type ResolvePaymentLinkLineItemModifiers array{
 *   modifiers?: list<PublicCatalogModifierInput>, // The buyer's modifier selections for the line item. Required, and `null` is not accepted. Send an empty array when the buyer chose none.
 * }
 * @phpstan-type PaymentLinkResolvePrefillInput array{
 *   email?: string, // Email to fill in for the buyer, who can change it. It is not verified, so it never links the purchase to an existing customer. The local part before @ must be at most 64 octets (UTF-8 bytes).
 * }
 * @phpstan-type SubscriptionGiftRecipientInput array{
 *   email: string, // The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   message?: string|null, // A note from the purchaser, shown in the recipient's gift notice. Up to 200 characters. Omit it or send null for none.
 *   name?: string|null, // The recipient's name, shown in their gift emails. Omit it or send null for none. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   sender_name?: string, // Name to show as the sender in gift emails, when provided.
 * }
 * @phpstan-type SubscriptionPlanChangeLineItemInput array{
 *   quantity: int, // Quantity of this target line. Whole-number quantity; fractional quantities are not supported.
 *   subscription_plan_line_item_id: string, // A line in the target subscription plan.
 * }
 * @phpstan-type CheckoutSubscriptionTermsInput array{
 *   billing_interval?: 'daily'|'weekly'|'monthly'|'yearly', // Unit of the billing period the buyer chose from `subscription_terms.billing_interval_options`. Send it with `billing_interval_count`; omit both to keep the interval the session already has.
 *   billing_interval_count?: int, // Number of `billing_interval` units between charges. Send it with `billing_interval`.
 *   gift_recipient?: SubscriptionGiftRecipientInput|null, // Who receives the gift, when subscription_terms.gifts_enabled is true. Replaces the whole recipient; send null to clear it. The buyer stays the purchaser.
 *   line_items?: list<SubscriptionPlanChangeLineItemInput>, // Partial quantities for distinct frozen plan lines. Omitted lines keep their quantities. Checkout credentials may set only the adjustable line, within min_quantity and max_quantity (defaults 1 and 9,999). Merchant credentials may set any line to 1 through 9,999.
 * }
 * @phpstan-type ResolveParams array{
 *   attendee_names?: list<string>, // One attendee name per ticket on an event payment link, in line_items order: each tier's tickets in turn, skipping tiers with quantity 0. The count must equal the tickets being bought. Required when event_config.collect_attendee_names is true, and optional otherwise. Flint trims each name, which must then be 1 to 200 characters. Duplicate names are allowed. Flint copies the names onto the tickets when the order is paid, as each ticket's attendee_name, and never stores them in metadata.
 *   client_reference?: string, // Your reference for the buyer or cart this checkout is for, such as your user ID. It cannot contain the NUL character. Copied to the checkout session and order, preserving all characters exactly. Anyone with the link can change it, so do not use it as proof of who paid.
 *   custom_field_values?: array<string, string>, // Buyer answers keyed by custom field key. Checkbox answers must be exactly true or false as strings, and a required checkbox must be true. Text answers must be one line without line breaks or control characters. Text and textarea answers cannot contain Unicode bidirectional embedding, override, or isolate characters. Text and textarea answers containing card numbers return INVALID_REQUEST. Flint records the answers on the order and checkout session in `custom_field_answers`; omitted and empty answers to optional fields are not recorded.
 *   modifiers?: array<string, ResolvePaymentLinkLineItemModifiers>, // Modifier choices keyed by line item key, for catalog items.
 *   prefill?: PaymentLinkResolvePrefillInput, // Email to fill in on the next checkout step. The buyer can change it; it never links an existing customer.
 *   quantity_overrides?: array<string, int>, // Quantities keyed by line item key (line_items[].key), each within that item's min_quantity and max_quantity. Event tiers accept 0. Whole-number quantities; fractional quantities are not supported.
 *   resolution_context: string, // Private resolution context returned by GET /v1/payment-links/{payment_link_id}/public. Send it unchanged when resolving the same link; read the link again after checkout_start_due_at.
 *   subscription_terms?: CheckoutSubscriptionTermsInput, // Buyer choices for a subscription plan link. Line quantities must obey the plan line adjustment policy exposed by subscription_preview.line_items.
 *   unit_price_overrides?: array<string, array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }>, // Positive prices keyed by line item key, for items with allow_unit_price_adjustment, between min_unit_price_money and max_unit_price_money. A donation link has one line item, keyed donation.
 *   variant_selections?: array<string, string>, // Variant IDs keyed by line item key (line_items[].key), for lines with variant_ids. Each selection must be offered by that line and priced in its current currency. Omit a key to use default_variant_id; a line without a default requires a selection. Null is not accepted.
 *   include_checkout?: bool, // Include the buyer checkout read fields when a new hosted session is created. `can_identify_customer` and `can_apply_customer_prices` match a read with the issued checkout credential. Replays return the launch fields.
 * }
 */
final class PaymentLinks extends \Flint\Core\Service
{
    /**
     * List payment links
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PaymentLink>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/payment-links', [], $params, null);
    }

    /**
     * Create payment link
     *
     * @param CreatePaymentLinkRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PaymentLink
    {
        return $this->api->call('POST /v1/payment-links', [], $params, $idempotencyKey);
    }

    /**
     * Get payment link
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $paymentLinkId, #[\SensitiveParameter] array $params = []): \Flint\Model\PaymentLink
    {
        return $this->api->call('GET /v1/payment-links/{payment_link_id}', [$paymentLinkId], $params, null);
    }

    /**
     * Update payment link
     *
     * @param UpdatePaymentLinkRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $paymentLinkId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PaymentLink
    {
        return $this->api->call('PATCH /v1/payment-links/{payment_link_id}', [$paymentLinkId], $params, $idempotencyKey);
    }

    /**
     * Get public payment link
     *
     * @param GetPublicParams $params
     * @throws \Flint\FlintException
     */
    public function getPublic(string $paymentLinkId, #[\SensitiveParameter] array $params = []): \Flint\Model\PublicPaymentLinkResult
    {
        return $this->api->call('GET /v1/payment-links/{payment_link_id}/public', [$paymentLinkId], $params, null);
    }

    /**
     * Resolve payment link
     *
     * @param ResolveParams $params
     * @throws \Flint\FlintException
     */
    public function resolve(string $paymentLinkId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ResolvedPaymentLinkCheckout
    {
        return $this->api->call('POST /v1/payment-links/{payment_link_id}/resolve', [$paymentLinkId], $params, $idempotencyKey);
    }
}
