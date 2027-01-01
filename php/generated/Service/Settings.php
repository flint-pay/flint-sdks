<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type BrandingSettingsInput array{
 *   accent_color?: string|null, // A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it.
 *   background_color?: string|null, // A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it.
 *   corner_radius?: int, // Corner radius in pixels, from 0 to 32. 0 is a square corner.
 *   font_family?: 'instrument_sans'|'system_sans'|'system_serif'|'monospace'|null|null, // Typeface of hosted checkout and buyer pages. Without one, Flint uses `instrument_sans`. Send null to clear it.
 *   header_style?: 'icon_and_name'|'logo'|null|null, // How hosted checkout, payment links, and shops show the merchant in the header. Send null to clear it.
 *   primary_color?: string|null, // A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it.
 *   text_color?: string|null, // A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it.
 * }
 * @phpstan-type CheckoutDefaultDeliveryMethodsAllActiveInput array{
 *   delivery_method_ids?: list<string>, // Required in listed mode. Each delivery method and its dependencies must be active when added.
 *   mode: 'all_active', // Choose all_active or listed explicitly.
 * }
 * @phpstan-type CheckoutDefaultDeliveryMethodsListedInput array{
 *   delivery_method_ids: list<string>, // Required in listed mode. Each delivery method and its dependencies must be active when added.
 *   mode: 'listed', // Choose all_active or listed explicitly.
 * }
 * @phpstan-type CheckoutDefaultDeliveryMethodsInput CheckoutDefaultDeliveryMethodsAllActiveInput|CheckoutDefaultDeliveryMethodsListedInput
 * @phpstan-type CheckoutRecoveryEmailSettingsRequestInput array{
 *   delay_seconds?: int, // Seconds to wait after the buyer last changed their email or phone before sending the reminder. Must be a multiple of 60. Defaults to 3600.
 *   enabled?: bool, // Whether Flint sends checkout reminders. Turning them on requires a business address on the merchant, which the reminder prints; without one the update returns ACTION_NOT_ALLOWED with reason configuration_required and the merchant reference.
 * }
 * @phpstan-type CheckoutSavedPaymentDetailsSettingsRequestInput array{
 *   enabled?: bool, // Whether hosted checkout shows buyers an unchecked option to save the card they type. A card is saved only when the buyer checks it and the payment succeeds, with usage on_session: Flint charges it only in checkouts the buyer completes, never for subscriptions, automatic invoices, or other charges without the buyer. Checkout never shows the option when customer accounts are merchant hosted, or for invoice, subscription, and return checkouts.
 * }
 * @phpstan-type CheckoutSettingsRequestInput array{
 *   default_delivery_methods?: CheckoutDefaultDeliveryMethodsInput, // Replaced as a whole: send every field you want to keep. Default delivery methods for checkout sessions, payment links, shops, and subscription plans and offers without their own list. Each new checkout pins its assigned methods. Merchant scope only.
 *   default_expires_in_seconds?: int, // Default lifetime in seconds for generic checkout sessions. Defaults to 86400. Invoice checkout sessions instead use the fixed deadline of the active invoice public-link generation.
 *   enabled_payment_options?: list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'>, // Payment options checkout offers by default. Effective settings fill in card, apple_pay, and google_pay when unset; an explicit empty list stays empty. Adding ach_debit in merchant settings requests ACH Direct Debit for your payment account; Flint refuses it before the account is set up, for a payment account outside the US, and in location or device settings. Each option shows only when it is available for the payment account and order.
 *   home_shop_id?: string|null, // The live shop to open at the root of your checkout hostname. Send null to clear it.
 *   promotion_codes_enabled?: bool, // Merchant default for whether a checkout session's buyer can apply promotion codes, hosted or headless; when unset, hosted checkout offers code entry only while an active code promotion exists in this environment. Read can_apply_promotion_code on the session. Object-level promotion_config.codes_enabled can override it for a session or payment link.
 *   recovery_email?: CheckoutRecoveryEmailSettingsRequestInput, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder email: one email to a buyer who entered an email address in hosted checkout and left without paying. Merchant scope only. Effective settings default it to off with a 3600 second delay.
 *   require_billing_address?: bool, // Whether hosted checkout requires the buyer's billing address before payment. Defaults to false; a payment option can still require billing details. A checkout session or payment link can override it with `buyer_fields`.
 *   require_email?: bool, // Whether hosted checkout requires the buyer's email address before payment. Defaults to true for checkout sessions, payment links, and shops. Set `buyer_fields.require_email` on a session, link, or shop to override this setting. Subscription plan and event checkout always require email.
 *   require_phone?: bool, // Whether hosted checkout requires the buyer's phone number before payment. Defaults to false. A checkout session or payment link can override it with `buyer_fields`.
 *   saved_payment_details?: CheckoutSavedPaymentDetailsSettingsRequestInput, // Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted checkout offers buyers the option to save the card they type for faster checkout at this merchant. Merchant scope only. Effective settings default it to on.
 * }
 * @phpstan-type BuyerPauseCapability array{
 *   enabled?: bool, // Whether buyers may pause. When false, a buyer's pause returns 409 ACTION_NOT_ALLOWED with reason not_offered.
 *   max_cycles?: int, // The longest pause a buyer may choose, in billing periods. When set, a buyer's pause must send pause_duration_cycles from 1 to this value. Omit it for no limit, which also lets a buyer pause until they resume.
 * }
 * @phpstan-type BuyerRetentionOfferInput array{
 *   kind?: 'none'|'pause_instead', // none: no offer. pause_instead: offer to pause for pause_cycles billing periods instead of canceling. pause_instead needs pausing turned on.
 *   pause_cycles?: int, // Billing periods the offered pause lasts. Required when kind is pause_instead, and at most pause.max_cycles when that is set. Not allowed with kind none.
 * }
 * @phpstan-type BuyerSkipCapability array{
 *   enabled?: bool, // Whether buyers may skip a renewal. Merchant credentials may always skip an eligible cycle.
 *   max_consecutive_skips?: int, // Maximum consecutive cycles a buyer may skip. Omit it for no limit. The count resets after a paid renewal.
 * }
 * @phpstan-type BuyerCapabilitiesInput array{
 *   can_update_delivery?: bool, // Whether buyers may change the shipping address and delivery method of their physical subscriptions.
 *   cancellation_reasons?: list<'too_expensive'|'missing_features'|'switched_service'|'unused'|'customer_service'|'too_complex'|'low_quality'|'other'>, // Reasons a buyer can choose from when canceling, in the order shown. A buyer must omit cancellation_reason_code when the list is empty.
 *   cancellation_timing?: 'end_of_period'|'buyer_chooses', // When a subscription a buyer cancels ends. end_of_period: at trial_end_at while trialing, current_period_end_at while active, or next_retry_at while past_due. buyer_chooses: the buyer picks the scheduled time or right away. When no scheduled cancellation time is available, including scheduled, incomplete, paused, and past_due without next_retry_at, the buyer may send cancel_immediately: true under either policy.
 *   pause?: BuyerPauseCapability, // Replaced as a whole: send every field you want to keep. Whether buyers may pause, and for how long. Omit it to let buyers pause with no limit.
 *   retention_offer?: BuyerRetentionOfferInput, // Replaced as a whole: send every field you want to keep. The offer a buyer sees before canceling. The buyer can always decline it and cancel. Omit it for no offer.
 *   skip?: BuyerSkipCapability, // Replaced as a whole: send every field you want to keep. Whether buyers may skip renewals. Omit it to allow skipping with no consecutive limit.
 * }
 * @phpstan-type CustomerAccountPresentationRequestInput array{
 *   account_name?: string|null, // Name shown at the top of the Flint-hosted customer account, up to 100 characters. `null` when none is set, so the account shows your business name. Send null to clear it.
 * }
 * @phpstan-type CustomerAccountRouteTemplatesRequestInput array{
 *   email_preferences?: string|null, // Path under `merchant_account_url` for the email preferences page, with no placeholder. `null` when no template is set, so links land on `merchant_account_url`. Send null to clear it.
 *   invoice?: string|null, // Path under `merchant_account_url` for an invoice page, containing `{resource_id}` once. `null` when no template is set, so links land on `merchant_account_url`. Send null to clear it.
 *   order?: string|null, // Path under `merchant_account_url` for an order page, containing `{resource_id}` once. `null` when no template is set, so links land on `merchant_account_url`. Send null to clear it.
 *   return?: string|null, // Path under `merchant_account_url` for a return page, containing `{resource_id}` once. `null` when no template is set, so links land on `merchant_account_url`. Send null to clear it.
 *   subscription?: string|null, // Path under `merchant_account_url` for a subscription page, containing `{resource_id}` once. `null` when no template is set, so links land on `merchant_account_url`. Send null to clear it.
 * }
 * @phpstan-type CustomerAccountSettingsRequestInput array{
 *   buyer_capabilities?: BuyerCapabilitiesInput, // Replaced as a whole: send every field you want to keep. What buyers may do to their own subscriptions in Flint's buyer account or through a customer session, in either mode. Merchant credentials are not bound by it. Buyers can always cancel. Written as a whole: an update that includes buyer_capabilities replaces the stored value, and each field it omits takes its default. Send at least one field.
 *   merchant_account_url?: string|null, // Your customer account page's URL, when you host it. Send null to clear it.
 *   mode?: 'flint_hosted'|'merchant_hosted', // Who hosts the customer account where buyers see their orders, subscriptions, returns, and invoices.
 *   presentation?: CustomerAccountPresentationRequestInput, // Patch object: fields you send are applied, fields you omit are unchanged.
 *   route_templates?: CustomerAccountRouteTemplatesRequestInput, // Patch object: fields you send are applied, fields you omit are unchanged.
 * }
 * @phpstan-type CustomerEmailDeliverySettingsRequestInput array{
 *   dunning?: 'flint_sends'|'merchant_sends', // Who sends the buyer emails when a subscription becomes past due or a payment retry fails. When you send them, use the `subscription.past_due` and `subscription_payment_retry.failed` webhook events.
 *   fulfillment_updates?: 'flint_sends'|'merchant_sends', // Who sends the buyer updates when a fulfillment, shipment, or package changes, and when a paid line's `expected_ship_date` changes. When you send them, use the `fulfillment.*`, `shipment.*`, and `package.*` webhook events, and `order.updated` for ship date changes.
 *   invoices?: 'flint_sends'|'merchant_sends', // Who sends quote and invoice emails, reminders, late fee notices, credit note emails, and failed bank debit notices for invoice payments. Explicit email issue and scheduling require flint_sends. When you send these emails, use invoice.*, invoice_delivery_attempt.*, and invoice_payment_attempt.* webhook events.
 *   order_receipts?: 'flint_sends'|'merchant_sends', // Who sends payment and refund receipts for orders, invoices, and payments without an order, plus failed bank debit notices for orders. When you send them, use order.paid (or payment_intent.succeeded for payments without an order), refund.succeeded, and refund.partially_succeeded. For failed bank debits on orders, use payment_intent.payment_failed.
 *   returns?: 'flint_sends'|'merchant_sends', // Who sends the buyer emails as a return is created, decided, canceled, reopened, or completed. When you send them, use the `return.*` webhook events.
 *   subscription_lifecycle?: 'flint_sends'|'merchant_sends', // Who sends the buyer emails when a subscription is created, activated, paused, resumed, canceled, or changes plan, and for its trial ending and skipped cycles. When you send them, use the `subscription.*` webhook events.
 * }
 * @phpstan-type AutomaticShipmentCompletionSettingsRequestInput array{
 *   enabled?: bool, // Whether Flint completes dispatched shipment fulfillments automatically. Flint skips shipments with a carrier exception, delivery attempt, or return to sender.
 *   grace_period_days?: int, // Number of 24-hour days to wait after the delivery estimate. Set to 0 to make the shipment due at the estimate. Changes apply to shipments already dispatched.
 * }
 * @phpstan-type FulfillmentSettingsRequestInput array{
 *   approval_required?: bool, // Whether a new fulfillment must be accepted before it can move into preparation, movement, or completion. Defaults to false.
 *   automatic_shipment_completion?: AutomaticShipmentCompletionSettingsRequestInput, // Patch object: fields you send are applied, fields you omit are unchanged. Controls automatic completion of dispatched shipment fulfillments.
 * }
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
 * @phpstan-type InventoryOriginPolicyRequestInput array{
 *   post_payment_inventory_failure_action?: 'exception_state'|'auto_refund', // What Flint does when it can't deduct stock for an order after the order is paid.
 *   subscription_inventory_block_action?: 'inventory_blocked_open_invoice'|'past_due', // What happens when a subscription renewal cannot get stock. inventory_blocked_open_invoice creates an open invoice with collection_block_status inventory_blocked, external collection, caller-managed delivery, and no due date. past_due moves the subscription to past due.
 * }
 * @phpstan-type InventorySettingsRequestInput array{
 *   default_routing_source?: InventoryRoutingSourceInput|null, // Where tracked demand is routed when a request omits `inventory_routing_source`: a fixed Location, an allocation policy, or one policy revision. It applies to orders, line items added to orders, quick pay invoices, payment links, subscription plans, inventory reservations, delivery previews, and shops. Orders, payment links, plans, and reservations store a default they used when created, so changing or clearing the default preserves their routing. A shop with no source uses the current settings. An explicit source always wins. When the default is null, orders, payment links, plans, and shops use the active Location in the current environment that has had inventory allocation enabled the longest. Links, plans, and shops resolve this Location again when used. If no Location is eligible, set a source or configure the default. Send null to clear it.
 *   low_stock_threshold?: int, // Available quantity your team treats as low stock, zero or greater. The Dashboard shows this setting. It does not change allocation, filter API results, or send events.
 *   origin_policies?: array<string, InventoryOriginPolicyRequestInput>, // Map replaced as a whole: the keys you send become the full map. Inventory failure handling keyed by order source: checkout, payment_link, shop, api, subscription, virtual_terminal, or default. The source-specific entry wins; default applies to the rest.
 * }
 * @phpstan-type InvoiceAutopayRetryPolicy array{
 *   retry_day_offsets: list<int>, // Days after the due date to retry, from 1 to 30, in strictly increasing order, at most 5.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type InvoicePaymentOptionLimitInput array{
 *   max_total_money: Money, // The largest invoice total, in this currency, for which Flint offers the option.
 *   payment_option: 'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit', // The payment option this cap applies to.
 * }
 * @phpstan-type InvoicePaymentPolicyInput array{
 *   enabled_payment_options: list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'>, // The payment options the buyer can use on the hosted invoice page. Send at least one.
 *   payment_option_limits?: list<InvoicePaymentOptionLimitInput>, // Caps by payment option and currency. Flint doesn't offer an option when the invoice total in that currency is above its max_total_money.
 *   show_cost_comparison?: bool, // Whether the buyer's invoice shows the estimated savings of a lower-cost payment option. Requires ach_debit and at least one of card, apple_pay, or google_pay.
 * }
 * @phpstan-type InvoiceReminderRule array{
 *   days_from_due: int, // Calendar days from the due date in the invoice timezone. Negative values send before it, zero sends on it, and positive values send after it.
 * }
 * @phpstan-type InvoiceReminderPolicy array{
 *   rules: list<InvoiceReminderRule>, // Reminder dates relative to the invoice due date. At most 20 rules; [] disables scheduled reminders.
 * }
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type InvoiceSettingsPatch array{
 *   autopay_retry_policy?: InvoiceAutopayRetryPolicy|null, // Replaced as a whole: send every field you want to keep.
 *   credit_note_number_prefix?: string|null, // Up to 12 ASCII letters, digits, underscores, or hyphens. Counted before normalization. Send null to clear it.
 *   default_collection_mode?: 'buyer_initiated'|'automatic'|'external'|null|null, // How new invoices that ask for `merchant_default` collection are collected. Defaults to `buyer_initiated`.
 *   default_footer?: string|null, // Limited to 4096 characters (Unicode code points), counted before normalization. Send null to clear it.
 *   default_invoice_payment_term_id?: string|null, // ID of the invoice payment term that applies to your invoices created with `payment_due.type` set to `merchant_default`.
 *   default_memo?: string|null, // Limited to 4096 characters (Unicode code points), counted before normalization. Send null to clear it.
 *   invoice_number_prefix?: string|null, // Up to 12 ASCII letters, digits, underscores, or hyphens. Counted before normalization. Send null to clear it.
 *   payment_policy?: InvoicePaymentPolicyInput|null, // Replaced as a whole: send every field you want to keep.
 *   reminder_policy?: InvoiceReminderPolicy|null, // Replaced as a whole: send every field you want to keep.
 *   remit_to_address?: AddressInput|null, // Replaced as a whole: send every field you want to keep.
 *   reply_to_email?: string|null, // Limited to 255 characters (Unicode code points), counted before normalization. Send null to clear it. The local part before @ must be at most 64 octets (UTF-8 bytes).
 * }
 * @phpstan-type LegalSettingsInput array{
 *   contract_url?: string|null, // An `https://` URL of at most 2,048 bytes without a username or password. Send null to clear it.
 *   refund_policy_url?: string|null, // An `https://` URL of at most 2,048 bytes without a username or password. Send null to clear it.
 *   require_terms_of_service?: bool, // Whether the buyer must accept the terms of service before paying.
 *   shipping_policy_url?: string|null, // An `https://` URL of at most 2,048 bytes without a username or password. Send null to clear it.
 *   terms_of_service_url?: string|null, // An `https://` URL of at most 2,048 bytes without a username or password. Send null to clear it.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type PaymentLimitSettingsPatch array{
 *   max_amounts?: array<string, array{
 *   amount: int, // The limit in the currency's minor unit, such as cents for USD.
 *   currency: 'USD', // Currency of the limit. Only USD is accepted. Uses ISO 4217 currency codes.
 * }>|null, // Map replaced as a whole: the keys you send become the full map. Replaces this merchant limit map. Keys are default, a surface, payment_option.default, or payment_option.surface. Amounts must satisfy Flint's existing selector bounds and effective minimum/maximum range. Send null to clear this map; reads then omit it.
 *   min_amounts?: array<string, array{
 *   amount: int, // The limit in the currency's minor unit, such as cents for USD.
 *   currency: 'USD', // Currency of the limit. Only USD is accepted. Uses ISO 4217 currency codes.
 * }>|null, // Map replaced as a whole: the keys you send become the full map. Replaces this merchant limit map. Keys are default, a surface, payment_option.default, or payment_option.surface. Amounts must satisfy Flint's existing selector bounds and effective minimum/maximum range. Send null to clear this map; reads then omit it.
 * }
 * @phpstan-type PaymentSettingsPatch array{
 *   statement_descriptor?: string|null, // Static text for new payments: 5 to 22 Latin characters, including at least one letter, without < > \ ' " * or control characters. Omit to leave unchanged. Send null to restore the provider default.
 * }
 * @phpstan-type PromotionSettingsRequestInput array{
 *   automatic_enabled?: bool, // Whether automatic promotions apply to this merchant's orders, checkout sessions and payment links. Omitted means true. Explicit false stops them everywhere, and a checkout session or payment link can't turn them back on.
 *   codes_enabled?: bool, // Merchant promotion code redemption policy. Explicit false rejects promotion-code application even when a checkout or payment link asks to show code entry.
 *   max_promotions_per_order?: int, // Maximum promotion discounts on an order, from 1 to 10, default 2. Manual discounts do not count. See Promotion for the evaluation order.
 * }
 * @phpstan-type ReceiptSettingsPatch array{
 *   footer_text?: string|null, // Optional merchant-provided plain text shown on payment receipt emails and PDFs, including manual resends and downloads. Up to 500 Unicode code points. Send null to remove the text. Omit to keep it. Flint does not verify the statement or assert nonprofit status.
 * }
 * @phpstan-type SubscriptionSettingsRequestInput array{
 *   default_billing_schedule_owner?: 'flint'|'external', // Who sets billing dates for a new subscription that doesn't send `billing_schedule`. Defaults to `flint`.
 *   dunning_end_action?: 'cancel'|'pause'|'notify_only', // What happens to a subscription that Flint bills when every payment retry has failed. Defaults to `cancel`.
 *   dunning_retry_days?: int, // Days automatic payment retries run after a renewal fails, from 1 to 90. Defaults to 16.
 *   external_dunning_end_action?: 'cancel'|'pause'|'notify_only', // What happens to a subscription with an external billing schedule when every payment retry has failed. Defaults to `notify_only`.
 *   send_backordered_email?: bool, // Whether Flint emails the buyer when a renewal waits on stock. Defaults to false.
 * }
 * @phpstan-type TaxDefaultCalculationRequestInput array{
 *   components_source?: 'provided'|'callback', // Where an external order's components come from: `provided` (the default) when you send them, or `callback` when Flint asks the selected tax calculation callback. Present only with mode `external`.
 *   mode: 'automatic'|'external', // `automatic` calculates tax through the tax connection. `external` uses tax components from `components_source`.
 * }
 * @phpstan-type TaxSettingsInput array{
 *   calculation_callback_id?: string|null, // The active tax calculation callback selected for this merchant and environment. Switching IDs is atomic. Omit to preserve the selection; send null to clear it.
 *   default_calculation?: TaxDefaultCalculationRequestInput|null, // Replaced as a whole: send every field you want to keep. The calculation an order uses when nothing sets its own: an order created with `POST /v1/orders` without `tax.calculation`, and the orders of checkout sessions, payment links, and subscriptions that set none. A `provided` default applies only to orders you create; the orders Flint creates use automatic tax under it. Send null to clear it, which means automatic. While `default_enabled` is on, a `callback` default needs a selected tax calculation callback, and clearing `calculation_callback_id` is refused; any other default needs an active tax connection.
 *   default_delivery_tax_category?: 'service_fee'|'shipping'|'delivery'|'handling'|'surcharge'|null|null, // Charge category inherited by delivery methods that omit charge_tax_category. `null` when no default is set; the category then follows the method type: shipping for shipments, delivery for local delivery, and service_fee for pickup. Send null to clear it.
 *   default_delivery_taxable?: bool, // Taxability of delivery charges for delivery methods that don't set `taxable`. Defaults to true.
 *   default_enabled?: bool, // Whether new checkouts and orders calculate tax by default. This does not decide whether an individual line item or delivery charge is taxable. Turning it on, or changing the default calculation while it is on, needs what the default calculation uses: a selected tax calculation callback for an external `callback` default, and an active tax connection for any other, because the orders Flint creates use automatic tax under an automatic or `provided` default.
 *   default_line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission'|null|null, // Flint line-item tax category. Effective settings return general when unset, matching the tax engine fallback. Send null to clear it.
 *   default_price_mode?: 'additive'|'inclusive', // Price mode an order takes when it starts calculating tax without its own tax.calculation: when it is created, from a checkout session or payment link, or when tax is turned on later. additive (the default) adds tax to prices, and inclusive treats every line item and charge price as including its tax. Subscription orders, including renewals, stay additive, and orders that already calculate tax keep their mode.
 *   delivery_charge_tax_basis?: 'full_charge'|'taxable_items_share', // Automatic tax basis for delivery-method charges. Defaults to full_charge. taxable_items_share taxes the charge in proportion to discounted gross taxable merchandise in its fulfillment group, rounded half up. Explicit taxable:false wins. Direct order charges and external tax are unchanged. Open orders use the setting at their next calculation; committed tax keeps its basis.
 * }
 * @phpstan-type DocumentTaxIDRequestInput array{
 *   country: string, // Two-letter ISO 3166-1 alpha-2 country code.
 *   document_tax_id?: string, // Server-generated identity of an existing entry. Omit when adding an entry.
 *   identifier_type: string, // Provider-independent identifier type, for example vat, gst, or ein. This is an open vocabulary.
 *   region?: string, // State or province of the country, when the ID applies to one region only. Omitted for IDs that apply to the whole country.
 *   value: string, // Full identifier printed on documents. Not verified by Flint.
 * }
 * @phpstan-type TaxIdentityPatch array{
 *   legal_name?: string|null, // The merchant's legal name, printed on invoices and credit notes.
 *   registered_address?: AddressInput|null, // Replaced as a whole: send every field you want to keep. The merchant's registered business address, printed on invoices and credit notes.
 *   tax_ids?: list<DocumentTaxIDRequestInput>, // Tax IDs printed on invoices and credit notes, in display order. The list you send replaces the stored one: keep an entry by sending its `document_tax_id`, add one by omitting it, and remove one by leaving the entry out. Send `[]` to remove every tax ID.
 * }
 * @phpstan-type TippingSettingsPatch array{
 *   custom_tip_enabled?: bool, // Whether buyers can enter a custom tip amount.
 *   default_enabled?: bool, // Whether hosted checkout offers tips when a checkout session or payment link doesn't set its own `tip`. Defaults to false.
 *   default_smart_tip_money?: Money|null, // Replaced as a whole: send every field you want to keep. Omit to preserve the current value. Send null to clear the preselection and use Flint's default. When replacing presets, explicitly replace or clear a preselection that is no longer offered.
 *   default_tip_percent?: int|float|null, // Omit to preserve the current value. Send null to clear the preselection and use Flint's default. When replacing presets, explicitly replace or clear a preselection that is no longer offered.
 *   smart_tip_money_options?: list<Money>, // Three fixed tip amounts to offer.
 *   smart_tips_enabled?: bool, // Whether checkout offers fixed tip amounts instead of tip percentages.
 *   tip_percent_options?: list<int|float>, // Three tip percents to offer, each from 1 through 100 with at most four decimal places.
 * }
 * @phpstan-type UpdateSettingsRequest array{
 *   branding?: BrandingSettingsInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 *   checkout?: CheckoutSettingsRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 *   customer_account?: CustomerAccountSettingsRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. Flint then serves the default Flint-hosted account, and GET /v1/settings omits customer_account.
 *   customer_email_delivery?: CustomerEmailDeliverySettingsRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 *   expected_version?: int, // The Settings.version last read by the caller. Required when tax_identity is present, including null. Stale versions return VERSION_CONFLICT.
 *   fulfillment?: FulfillmentSettingsRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 *   inventory?: InventorySettingsRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 *   invoices?: InvoiceSettingsPatch|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 *   legal?: LegalSettingsInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 *   metadata?: MetadataPatchInput|null, // Merged by key. Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   payment_limits?: PaymentLimitSettingsPatch|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. Clearing merchant limits preserves Flint support approvals. Cleared maps are omitted from reads.
 *   payments?: PaymentSettingsPatch, // Patch object: fields you send are applied, fields you omit are unchanged. Changes the statement text for new payments.
 *   promotions?: PromotionSettingsRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 *   receipts?: ReceiptSettingsPatch|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 *   subscriptions?: SubscriptionSettingsRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 *   tax?: TaxSettingsInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 *   tax_identity?: TaxIdentityPatch|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section. Legal identity displayed on invoices, credit notes, and receipts. Requires expected_version whenever present.
 *   tipping?: TippingSettingsPatch|null, // Patch object: fields you send are applied, fields you omit are unchanged. Send null to remove every value you set in this section.
 * }
 */
final class Settings extends \Flint\Core\Service
{
    /**
     * Get merchant settings
     *
     * @throws \Flint\FlintException
     */
    public function get(): \Flint\Model\Settings
    {
        return $this->api->call('GET /v1/settings', [], null, null);
    }

    /**
     * Update merchant settings
     *
     * @param UpdateSettingsRequest $params
     * @throws \Flint\FlintException
     */
    public function update(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Settings
    {
        return $this->api->call('PATCH /v1/settings', [], $params, $idempotencyKey);
    }

    /**
     * Get effective settings
     *
     * @throws \Flint\FlintException
     */
    public function getEffective(): \Flint\Model\Settings
    {
        return $this->api->call('GET /v1/settings/effective', [], null, null);
    }
}
