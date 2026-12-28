<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'open'|'paid'|'partially_paid'|'expired'|'closed'|'invalidated'|'placed'>, // Filter by the status each session has when read. A session past expires_at lists as expired even before its stored status is updated, unless payment work keeps it open, in which case it lists as open. A page can hold fewer sessions than page_size. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   order_id?: string, // Filter by Flint order ID.
 *   shop_id?: string, // Filter by Flint shop ID.
 *   payment_link_id?: string, // Filter by Flint payment link ID.
 *   customer_id?: string, // Filter by Flint customer ID.
 *   subscription_plan_id?: string, // Exact match on the Flint subscription plan ID.
 *   invoice_id?: string, // Exact match on the Flint invoice ID.
 *   surface?: list<'hosted'|'headless'|'embedded'>, // Filter by checkout surface. Sessions created before surfaces existed are hosted. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   type?: list<'order'|'quick_pay'|'subscription_plan'|'invoice'|'payment_link'|'shop'>, // Filter by checkout session type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search across checkout session ID, external reference ID, metadata, and payment notes. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as cs_01.
 *   sort_by?: 'created_at'|'updated_at', // Field to sort by. Defaults to created_at; ties are broken by checkout_session_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expires_after?: string|\DateTimeInterface, // Inclusive lower bound on expires_at.
 *   expires_before?: string|\DateTimeInterface, // Exclusive upper bound on expires_at.
 *   expand?: list<'customer'|'invoice'|'order'|'payment_link'>, // Include related objects in the response. Supported expansions: customer, invoice, order, payment_link. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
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
 * @phpstan-type CustomFieldInput array{
 *   custom_field_type: 'text'|'dropdown'|'checkbox'|'textarea', // What kind of answer the question collects.
 *   key: string, // Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`.
 *   label: string, // The question the buyer sees.
 *   max_length?: int, // Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted.
 *   options?: list<string>, // Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace.
 *   placeholder?: string, // Hint shown inside the answer input.
 *   required?: bool, // Whether the buyer must answer before paying. A required checkbox must be checked.
 * }
 * @phpstan-type CheckoutCustomTextWriteConfig array{
 *   order_summary_message?: string, // Message shown near the order summary in checkout.
 *   shipping_address_label?: string, // Label shown for the shipping address in checkout.
 * }
 * @phpstan-type CheckoutLegalConfigInput array{
 *   contract_url?: string, // An `https://` URL of the contract the buyer agrees to, linked in checkout. The URL must not include a username or password.
 *   refund_policy_url?: string, // An `https://` URL of your refund policy, linked in checkout. The URL must not include a username or password.
 *   require_terms_of_service?: bool, // Whether the buyer must accept the terms of service before paying.
 *   shipping_policy_url?: string, // An `https://` URL of your shipping policy, linked in checkout. The URL must not include a username or password.
 *   terms_of_service_url?: string, // An `https://` URL of your terms of service, linked in checkout. The URL must not include a username or password.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CheckoutPaymentConfigInput array{
 *   enabled_payment_options?: list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'>, // Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list.
 *   on_account_enabled?: bool, // Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off.
 *   on_account_po_number_collection?: 'optional'|'required', // Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional.
 *   payment_note?: string, // A note shown to the buyer with the payment options.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type PlatformFeeInput array{
 *   amount_money: Money, // The fee, at least 1 minor unit, in the payment's currency. A fixed amount: compute any percentage yourself. Omit platform_fee when creating a payment without a fee.
 * }
 * @phpstan-type PlatformFeeRuleInput array{
 *   fixed_fee_money?: Money, // The fixed amount per payment.
 *   maximum_fee_money?: Money, // The maximum fee per payment, at least the fixed amount.
 *   percent: int|float, // Percent of the amount collected. Zero requires fixed_fee_money.
 * }
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type CheckoutPrefillInput array{
 *   billing_address?: AddressInput, // The billing address to fill in.
 *   email?: string, // The buyer's email address to fill in.
 *   phone?: string, // The buyer's phone number to fill in.
 *   shipping_address?: AddressInput, // The shipping address to fill in.
 *   shipping_recipient_name?: string, // The name of the person receiving the delivery, to fill in with the shipping address.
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
 * @phpstan-type ThemeConfigInput array{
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
 * @phpstan-type CreateCheckoutSessionOrder array{
 *   buyer_fields?: CheckoutBuyerFieldsRequestInput, // What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here.
 *   client_reference?: string, // Your reference for the buyer or cart. Requires an API key or partner app token. Send 1 to 255 characters without a NUL character. Flint preserves every character, and the reference cannot change after creation. Allowed with order, quick_pay, and subscription_plan. When Flint creates the order, it copies the reference and metadata from the session. An existing order keeps its own reference and metadata.
 *   custom_fields?: list<CustomFieldInput>, // Questions owned by this session, in display order. Keys must be unique. Allowed for order, quick_pay and subscription_plan sessions. Orders from payment links already have the link’s answers. To change an order session’s questions, replace the session.
 *   custom_text?: CheckoutCustomTextWriteConfig, // Custom text for this session's checkout: an order summary message and a shipping address label.
 *   delivery_method_ids?: list<string>, // Immutable delivery method assignment for this checkout, 1 to 25 unique IDs. Omit it to use settings.checkout.default_delivery_methods when the order has items to deliver; otherwise no methods are assigned. Empty arrays and null are rejected.
 *   expires_in_seconds?: int, // Seconds the session stays open, from 60 to 86,400. Omit it to use settings.checkout.default_expires_in_seconds, or 24 hours.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   inventory_reservation_ids?: list<string>, // Merchant-created cart holds this session may adopt during delivery selection. Only with type: order and a merchant credential. At most 100 unique IDs; exceeding the cap returns INVALID_REQUEST with param inventory_reservation_ids. Immutable after creation. Buyer quotes credit still-eligible bound holds and buyer selections adopt matching units without supplying IDs. Merchant delivery requests that omit IDs also use this binding; explicit IDs, including an empty array, replace it for that request. First adopter wins when sessions share a hold. Unused units remain held until released or expired. Unknown or ineligible IDs at creation return 404. Invalidated or otherwise ended sessions cannot use the binding, and replacement sessions never inherit it.
 *   legal?: CheckoutLegalConfigInput, // The terms and policy links this session shows the buyer, and whether the buyer must accept the terms.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id: string, // The order to collect. It must be open and not collected by an invoice or a return resolution.
 *   page_origin?: string, // Origin of your checkout page, such as https://shop.example.com. Required for embedded checkout and optional for headless checkout. Embedded checkout sends messages and returns the buyer only to this origin. Headless checkout uses it for the gift card challenge. Use HTTPS and a lowercase ASCII DNS hostname without a path, query, fragment, or default port. Use Punycode for internationalized hostnames. For embedded checkout, use a different host from your Checkout custom domain. In test mode, localhost, names ending in .localhost, and 127.0.0.1 also work over HTTP or HTTPS.
 *   payment_return_url?: string, // Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters.
 *   payments?: CheckoutPaymentConfigInput, // Payment settings for this session: the payment options it offers and a note shown with them. Omit `enabled_payment_options` to use the merchant's `settings.checkout.enabled_payment_options`. Not allowed when `type` is `return_resolution` or `invoice`.
 *   platform_fee?: PlatformFeeInput, // A platform fee your partner app charges on the payment the session collects, checked once against the order total when the session is created. Each payment the session creates carries its own fee, lowered to the cap for its amount. Only a partner app install token can send it; from any other credential it is INVALID_REQUEST with NOT_ALLOWED on platform_fee. A subscription_plan checkout session, or an order whose payment starts or renews a subscription, refuses it with INVALID_REQUEST and NOT_ALLOWED on platform_fee, because Flint's billing creates the renewals. Set platform_fee_rule on the subscription or its checkout session. amount_money.amount must be at least 1 minor unit; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money.amount. Omit platform_fee to charge no fee. The fee must be in the payment's currency, at most the platform fee cap the merchant approved for this amount, and below the amount; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money, with maximum_money when the cap or the amount bounds it. Without an approved cap in this currency it is ACTION_NOT_ALLOWED with reason platform_fee_consent_required. In live mode the partner app's platform_fees capability must be active; otherwise ACTION_NOT_ALLOWED with capability platform_fees and the reason the app's platform status gives. Test mode never checks the capability. Flint lowers the fee, or cancels it, when the cap or Flint's own fees leave less at confirm or capture, so the payment never fails because of it. Part of the request fingerprint. See [Platform fees](/docs/guides/platform-fees).
 *   platform_fee_rule?: PlatformFeeRuleInput, // The platform fee rule for payments the session creates. Only a partner app install token can set it when creating an order, quick_pay, or subscription_plan session. Use replace_checkout_session_id to inherit the original session's rule. Once created, a session's rule cannot be changed or removed.
 *   prefill?: CheckoutPrefillInput, // Contact details and addresses to fill in for the buyer, who can change them. For a customer with saved addresses, Flint fills in any address you leave out, and reads include it. With quick_pay or subscription_plan and automatic tax on, a prefilled address sets the order's tax location. Not changed by what the buyer types; for that, read buyer_contact. customer_prefill is what the checkout credential reads from the customer record.
 *   promotion_config?: CheckoutPromotionConfigRequestInput, // Whether automatic promotions apply to this session and whether the buyer can enter promotion codes.
 *   redirects?: CheckoutRedirectsInput, // Where Flint Checkout sends the buyer. For embedded checkout, only success_url is accepted and it must be on page_origin. Embedded checkout reports cancel and expiry to the opening page through events. For headless checkout, use payment_return_url.
 *   replace_checkout_session_id?: string, // Expected checkout session for an atomic replacement. Allowed only with type: order. The named session must belong to the same merchant, environment, and order. Active payment work fails with `OPERATION_IN_PROGRESS`.
 *   surface?: 'hosted'|'headless'|'embedded', // Defaults to hosted. Use headless for your own checkout UI. Embedded checkout opens Flint Checkout from your page and requires page_origin. Only order, quick_pay and subscription_plan support embedded, and writes require Flint to enable the surface.
 *   theme?: ThemeConfigInput, // The title and colors for this session's checkout. Fields you omit come from your branding settings.
 *   tip?: CheckoutTipConfigRequestInput, // Tip options for this session. Fields you omit follow your tipping settings.
 *   type: 'order', // What the checkout collects payment for. order: an order you created; send order_id. quick_pay: one named amount; send quick_pay_item, and Flint creates the order. subscription_plan: a signup for an active plan; send subscription_plan_id, and Flint creates the order and, once the buyer pays, the subscription. return_resolution: the buyer's balance on a return resolution; send return_resolution_id. invoice: what is due now on an open invoice; send invoice_id. The order, quick_pay and subscription_plan types need checkouts.checkout_sessions.write; return_resolution needs commerce.returns.resolutions.write; invoice needs commerce.invoices.write.
 * }
 * @phpstan-type PromotionRefInputPromotionID array{
 *   promotion_code?: string, // Human-entered promotion code to apply.
 *   promotion_id: string, // Promotion to apply by ID, including a code-gated promotion applied without a code. Counts only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
 * }
 * @phpstan-type PromotionRefInputPromotionCode array{
 *   promotion_code: string, // Human-entered promotion code to apply.
 *   promotion_id?: string, // Promotion to apply by ID, including a code-gated promotion applied without a code. Counts only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
 * }
 * @phpstan-type PromotionRefInput PromotionRefInputPromotionID|PromotionRefInputPromotionCode
 * @phpstan-type CreateCheckoutSessionDiscount array{
 *   promotion: PromotionRefInput, // The promotion selected by ID or code, subject to your account promotion settings.
 * }
 * @phpstan-type OrderLineItemTaxInput array{
 *   line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission', // Flint line-item tax category. A bundle line takes the stored category shared by all component variants when added; all must also share taxability. Unset uses the merchant default and equals only another unset category.
 *   taxable?: bool, // Whether the line is subject to tax. A bundle line takes the taxability shared by all component variants when added; they must also share their stored tax category.
 * }
 * @phpstan-type CheckoutQuickPayItemInput array{
 *   amount_money: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Positive price for the quick-pay item.
 *   name: string, // Name shown for the item. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of the item for ACH debit. Physical and digital items are goods. A service classifies the payment as services. A fee alone cannot use ACH. Omit to leave the item unclassified.
 *   tax?: OrderLineItemTaxInput, // Tax settings for the item.
 * }
 * @phpstan-type CheckoutTaxCalculationInput array{
 *   components_source?: 'callback', // Where external tax comes from. Only `callback` is accepted, because Flint creates the order and nobody can send its components: Flint asks the tax calculation callback selected in `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
 *   mode: 'automatic'|'external', // `automatic` calculates tax through your tax connection. `external` takes the tax your tax calculation callback returns, and requires `components_source: callback`.
 * }
 * @phpstan-type CheckoutTaxConfigRequestInput array{
 *   calculation?: CheckoutTaxCalculationInput, // How the order Flint creates calculates tax while tax is enabled. Omitted when it follows `tax.default_calculation` from your settings, where a `provided` default means automatic. On a payment link update, send null to follow your settings again.
 *   enabled?: bool, // Whether Flint calculates tax on the order it creates for this checkout. Omit to use tax.default_enabled from your settings.
 * }
 * @phpstan-type CreateCheckoutSessionQuickPay array{
 *   buyer_fields?: CheckoutBuyerFieldsRequestInput, // What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here.
 *   client_reference?: string, // Your reference for the buyer or cart. Requires an API key or partner app token. Send 1 to 255 characters without a NUL character. Flint preserves every character, and the reference cannot change after creation. Allowed with order, quick_pay, and subscription_plan. When Flint creates the order, it copies the reference and metadata from the session. An existing order keeps its own reference and metadata.
 *   custom_fields?: list<CustomFieldInput>, // Questions owned by this session, in display order. Keys must be unique. Allowed for order, quick_pay and subscription_plan sessions. Orders from payment links already have the link’s answers. To change an order session’s questions, replace the session.
 *   custom_text?: CheckoutCustomTextWriteConfig, // Custom text for this session's checkout: an order summary message and a shipping address label.
 *   customer_id?: string, // Existing customer to link to the order Flint creates. Not allowed with type: order: the session uses the order's customer, so set customer_id on the order first.
 *   delivery_method_ids?: list<string>, // Immutable delivery method assignment for this checkout, 1 to 25 unique IDs. Omit it to use settings.checkout.default_delivery_methods when the order has items to deliver; otherwise no methods are assigned. Empty arrays and null are rejected.
 *   discounts?: list<CreateCheckoutSessionDiscount>, // Promotions to apply to the order Flint creates, using your account promotion settings. Only for quick_pay and subscription_plan. A ranking loss returns a promotion_declined warning; an unredeemable promotion fails the request. Read the result on order.discounts, or order.deferred_promotions for a trial.
 *   expires_in_seconds?: int, // Seconds the session stays open, from 60 to 86,400. Omit it to use settings.checkout.default_expires_in_seconds, or 24 hours.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   legal?: CheckoutLegalConfigInput, // The terms and policy links this session shows the buyer, and whether the buyer must accept the terms.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   page_origin?: string, // Origin of your checkout page, such as https://shop.example.com. Required for embedded checkout and optional for headless checkout. Embedded checkout sends messages and returns the buyer only to this origin. Headless checkout uses it for the gift card challenge. Use HTTPS and a lowercase ASCII DNS hostname without a path, query, fragment, or default port. Use Punycode for internationalized hostnames. For embedded checkout, use a different host from your Checkout custom domain. In test mode, localhost, names ending in .localhost, and 127.0.0.1 also work over HTTP or HTTPS.
 *   payment_return_url?: string, // Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters.
 *   payments?: CheckoutPaymentConfigInput, // Payment settings for this session: the payment options it offers and a note shown with them. Omit `enabled_payment_options` to use the merchant's `settings.checkout.enabled_payment_options`. Not allowed when `type` is `return_resolution` or `invoice`.
 *   platform_fee?: PlatformFeeInput, // A platform fee your partner app charges on the payment the session collects, checked once against the order total when the session is created. Each payment the session creates carries its own fee, lowered to the cap for its amount. Only a partner app install token can send it; from any other credential it is INVALID_REQUEST with NOT_ALLOWED on platform_fee. A subscription_plan checkout session, or an order whose payment starts or renews a subscription, refuses it with INVALID_REQUEST and NOT_ALLOWED on platform_fee, because Flint's billing creates the renewals. Set platform_fee_rule on the subscription or its checkout session. amount_money.amount must be at least 1 minor unit; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money.amount. Omit platform_fee to charge no fee. The fee must be in the payment's currency, at most the platform fee cap the merchant approved for this amount, and below the amount; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money, with maximum_money when the cap or the amount bounds it. Without an approved cap in this currency it is ACTION_NOT_ALLOWED with reason platform_fee_consent_required. In live mode the partner app's platform_fees capability must be active; otherwise ACTION_NOT_ALLOWED with capability platform_fees and the reason the app's platform status gives. Test mode never checks the capability. Flint lowers the fee, or cancels it, when the cap or Flint's own fees leave less at confirm or capture, so the payment never fails because of it. Part of the request fingerprint. See [Platform fees](/docs/guides/platform-fees).
 *   platform_fee_rule?: PlatformFeeRuleInput, // The platform fee rule for payments the session creates. Only a partner app install token can set it when creating an order, quick_pay, or subscription_plan session. Use replace_checkout_session_id to inherit the original session's rule. Once created, a session's rule cannot be changed or removed.
 *   prefill?: CheckoutPrefillInput, // Contact details and addresses to fill in for the buyer, who can change them. For a customer with saved addresses, Flint fills in any address you leave out, and reads include it. With quick_pay or subscription_plan and automatic tax on, a prefilled address sets the order's tax location. Not changed by what the buyer types; for that, read buyer_contact. customer_prefill is what the checkout credential reads from the customer record.
 *   promotion_config?: CheckoutPromotionConfigRequestInput, // Whether automatic promotions apply to this session and whether the buyer can enter promotion codes.
 *   quick_pay_item: CheckoutQuickPayItemInput, // The one named amount to collect. Flint creates the order from it. Required when `type` is `quick_pay`.
 *   redirects?: CheckoutRedirectsInput, // Where Flint Checkout sends the buyer. For embedded checkout, only success_url is accepted and it must be on page_origin. Embedded checkout reports cancel and expiry to the opening page through events. For headless checkout, use payment_return_url.
 *   surface?: 'hosted'|'headless'|'embedded', // Defaults to hosted. Use headless for your own checkout UI. Embedded checkout opens Flint Checkout from your page and requires page_origin. Only order, quick_pay and subscription_plan support embedded, and writes require Flint to enable the surface.
 *   tax?: CheckoutTaxConfigRequestInput, // Automatic tax settings for the order Flint creates from quick_pay_item or subscription_plan_id. With order_id, set tax on the order; sending tax returns INVALID_REQUEST with a NOT_ALLOWED detail. Read order.tax for the resulting tax settings and status.
 *   theme?: ThemeConfigInput, // The title and colors for this session's checkout. Fields you omit come from your branding settings.
 *   tip?: CheckoutTipConfigRequestInput, // Tip options for this session. Fields you omit follow your tipping settings.
 *   type: 'quick_pay', // What the checkout collects payment for. order: an order you created; send order_id. quick_pay: one named amount; send quick_pay_item, and Flint creates the order. subscription_plan: a signup for an active plan; send subscription_plan_id, and Flint creates the order and, once the buyer pays, the subscription. return_resolution: the buyer's balance on a return resolution; send return_resolution_id. invoice: what is due now on an open invoice; send invoice_id. The order, quick_pay and subscription_plan types need checkouts.checkout_sessions.write; return_resolution needs commerce.returns.resolutions.write; invoice needs commerce.invoices.write.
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
 * @phpstan-type CreateCheckoutSessionSubscriptionPlan array{
 *   buyer_fields?: CheckoutBuyerFieldsRequestInput, // What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here.
 *   client_reference?: string, // Your reference for the buyer or cart. Requires an API key or partner app token. Send 1 to 255 characters without a NUL character. Flint preserves every character, and the reference cannot change after creation. Allowed with order, quick_pay, and subscription_plan. When Flint creates the order, it copies the reference and metadata from the session. An existing order keeps its own reference and metadata.
 *   custom_fields?: list<CustomFieldInput>, // Questions owned by this session, in display order. Keys must be unique. Allowed for order, quick_pay and subscription_plan sessions. Orders from payment links already have the link’s answers. To change an order session’s questions, replace the session.
 *   custom_text?: CheckoutCustomTextWriteConfig, // Custom text for this session's checkout: an order summary message and a shipping address label.
 *   customer_id?: string, // Existing customer to link to the order Flint creates. Not allowed with type: order: the session uses the order's customer, so set customer_id on the order first.
 *   delivery_method_ids?: list<string>, // Immutable delivery method assignment for this checkout, 1 to 25 unique IDs. Omit it to use settings.checkout.default_delivery_methods when the order has items to deliver; otherwise no methods are assigned. Empty arrays and null are rejected.
 *   discounts?: list<CreateCheckoutSessionDiscount>, // Promotions to apply to the order Flint creates, using your account promotion settings. Only for quick_pay and subscription_plan. A ranking loss returns a promotion_declined warning; an unredeemable promotion fails the request. Read the result on order.discounts, or order.deferred_promotions for a trial.
 *   expires_in_seconds?: int, // Seconds the session stays open, from 60 to 86,400. Omit it to use settings.checkout.default_expires_in_seconds, or 24 hours.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   legal?: CheckoutLegalConfigInput, // The terms and policy links this session shows the buyer, and whether the buyer must accept the terms.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   page_origin?: string, // Origin of your checkout page, such as https://shop.example.com. Required for embedded checkout and optional for headless checkout. Embedded checkout sends messages and returns the buyer only to this origin. Headless checkout uses it for the gift card challenge. Use HTTPS and a lowercase ASCII DNS hostname without a path, query, fragment, or default port. Use Punycode for internationalized hostnames. For embedded checkout, use a different host from your Checkout custom domain. In test mode, localhost, names ending in .localhost, and 127.0.0.1 also work over HTTP or HTTPS.
 *   payment_return_url?: string, // Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters.
 *   payments?: CheckoutPaymentConfigInput, // Payment settings for this session: the payment options it offers and a note shown with them. Omit `enabled_payment_options` to use the merchant's `settings.checkout.enabled_payment_options`. Not allowed when `type` is `return_resolution` or `invoice`.
 *   platform_fee?: PlatformFeeInput, // A platform fee your partner app charges on the payment the session collects, checked once against the order total when the session is created. Each payment the session creates carries its own fee, lowered to the cap for its amount. Only a partner app install token can send it; from any other credential it is INVALID_REQUEST with NOT_ALLOWED on platform_fee. A subscription_plan checkout session, or an order whose payment starts or renews a subscription, refuses it with INVALID_REQUEST and NOT_ALLOWED on platform_fee, because Flint's billing creates the renewals. Set platform_fee_rule on the subscription or its checkout session. amount_money.amount must be at least 1 minor unit; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money.amount. Omit platform_fee to charge no fee. The fee must be in the payment's currency, at most the platform fee cap the merchant approved for this amount, and below the amount; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money, with maximum_money when the cap or the amount bounds it. Without an approved cap in this currency it is ACTION_NOT_ALLOWED with reason platform_fee_consent_required. In live mode the partner app's platform_fees capability must be active; otherwise ACTION_NOT_ALLOWED with capability platform_fees and the reason the app's platform status gives. Test mode never checks the capability. Flint lowers the fee, or cancels it, when the cap or Flint's own fees leave less at confirm or capture, so the payment never fails because of it. Part of the request fingerprint. See [Platform fees](/docs/guides/platform-fees).
 *   platform_fee_rule?: PlatformFeeRuleInput, // The platform fee rule for payments the session creates. Only a partner app install token can set it when creating an order, quick_pay, or subscription_plan session. Use replace_checkout_session_id to inherit the original session's rule. Once created, a session's rule cannot be changed or removed.
 *   prefill?: CheckoutPrefillInput, // Contact details and addresses to fill in for the buyer, who can change them. For a customer with saved addresses, Flint fills in any address you leave out, and reads include it. With quick_pay or subscription_plan and automatic tax on, a prefilled address sets the order's tax location. Not changed by what the buyer types; for that, read buyer_contact. customer_prefill is what the checkout credential reads from the customer record.
 *   promotion_config?: CheckoutPromotionConfigRequestInput, // Whether automatic promotions apply to this session and whether the buyer can enter promotion codes.
 *   redirects?: CheckoutRedirectsInput, // Where Flint Checkout sends the buyer. For embedded checkout, only success_url is accepted and it must be on page_origin. Embedded checkout reports cancel and expiry to the opening page through events. For headless checkout, use payment_return_url.
 *   subscription_plan_id: string, // An active plan.
 *   subscription_terms?: CheckoutSubscriptionTermsInput, // The billing interval, line quantities, and gift recipient for a `subscription_plan` session. Other types refuse it, and `null` is invalid. Omit it to use the plan's default billing interval and line quantities. The billing interval must be one the plan offers in `billing_interval_options`.
 *   surface?: 'hosted'|'headless'|'embedded', // Defaults to hosted. Use headless for your own checkout UI. Embedded checkout opens Flint Checkout from your page and requires page_origin. Only order, quick_pay and subscription_plan support embedded, and writes require Flint to enable the surface.
 *   tax?: CheckoutTaxConfigRequestInput, // Automatic tax settings for the order Flint creates from quick_pay_item or subscription_plan_id. With order_id, set tax on the order; sending tax returns INVALID_REQUEST with a NOT_ALLOWED detail. Read order.tax for the resulting tax settings and status.
 *   theme?: ThemeConfigInput, // The title and colors for this session's checkout. Fields you omit come from your branding settings.
 *   tip?: CheckoutTipConfigRequestInput, // Tip options for this session. Fields you omit follow your tipping settings.
 *   type: 'subscription_plan', // What the checkout collects payment for. order: an order you created; send order_id. quick_pay: one named amount; send quick_pay_item, and Flint creates the order. subscription_plan: a signup for an active plan; send subscription_plan_id, and Flint creates the order and, once the buyer pays, the subscription. return_resolution: the buyer's balance on a return resolution; send return_resolution_id. invoice: what is due now on an open invoice; send invoice_id. The order, quick_pay and subscription_plan types need checkouts.checkout_sessions.write; return_resolution needs commerce.returns.resolutions.write; invoice needs commerce.invoices.write.
 * }
 * @phpstan-type CreateCheckoutSessionReturnResolution array{
 *   page_origin?: string, // Origin of your checkout page, such as https://shop.example.com. Required for embedded checkout and optional for headless checkout. Embedded checkout sends messages and returns the buyer only to this origin. Headless checkout uses it for the gift card challenge. Use HTTPS and a lowercase ASCII DNS hostname without a path, query, fragment, or default port. Use Punycode for internationalized hostnames. For embedded checkout, use a different host from your Checkout custom domain. In test mode, localhost, names ending in .localhost, and 127.0.0.1 also work over HTTP or HTTPS.
 *   payment_return_url?: string, // Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters.
 *   redirects?: CheckoutRedirectsInput, // Where Flint Checkout sends the buyer. For embedded checkout, only success_url is accepted and it must be on page_origin. Embedded checkout reports cancel and expiry to the opening page through events. For headless checkout, use payment_return_url.
 *   return_resolution_id: string, // The return resolution whose buyer balance this checkout collects. Required when type is return_resolution, and not allowed otherwise. The resolution must have a buyer payment pending on its replacement order. An open session with the same surface is reused and returned with 200.
 *   return_url?: string, // Where the checkout sends the buyer after paying, such as the invoice's or Return's page in the customer account. Limited to 2048 characters (Unicode code points) before trimming surrounding whitespace. It must be an HTTPS address of the merchant's customer account: /{merchant_id} on Flint's account host, the merchant's active custom account domain, or the host of customer_account.merchant_account_url when the merchant hosts the account. In test mode, any URL on localhost or a loopback IP address (such as 127.0.0.1 or [::1]) is also accepted, over HTTP or HTTPS and on any port. Anything else returns 400 INVALID_REQUEST with an INVALID_VALUE detail on return_url. An alias for redirects.success_url on hosted checkout or payment_return_url on headless checkout; keep them consistent when sending both. Only with type return_resolution or invoice.
 *   surface?: 'hosted'|'headless'|'embedded', // Defaults to hosted. Use headless for your own checkout UI. Embedded checkout opens Flint Checkout from your page and requires page_origin. Only order, quick_pay and subscription_plan support embedded, and writes require Flint to enable the surface.
 *   type: 'return_resolution', // What the checkout collects payment for. order: an order you created; send order_id. quick_pay: one named amount; send quick_pay_item, and Flint creates the order. subscription_plan: a signup for an active plan; send subscription_plan_id, and Flint creates the order and, once the buyer pays, the subscription. return_resolution: the buyer's balance on a return resolution; send return_resolution_id. invoice: what is due now on an open invoice; send invoice_id. The order, quick_pay and subscription_plan types need checkouts.checkout_sessions.write; return_resolution needs commerce.returns.resolutions.write; invoice needs commerce.invoices.write.
 * }
 * @phpstan-type CreateCheckoutSessionInvoice array{
 *   invoice_id: string, // The open invoice whose balance due now this checkout collects. An open session for the invoice's current collection is reused and returned with 200. Required when type is invoice, and not allowed otherwise.
 *   invoice_schedule_entry_id?: string, // Optional. The schedule entry to collect. Only the earliest entry that is due and still has an outstanding balance can be collected; omit it to collect that entry. Not allowed on an invoice without a schedule. Only with type invoice.
 *   page_origin?: string, // Origin of your checkout page, such as https://shop.example.com. Required for embedded checkout and optional for headless checkout. Embedded checkout sends messages and returns the buyer only to this origin. Headless checkout uses it for the gift card challenge. Use HTTPS and a lowercase ASCII DNS hostname without a path, query, fragment, or default port. Use Punycode for internationalized hostnames. For embedded checkout, use a different host from your Checkout custom domain. In test mode, localhost, names ending in .localhost, and 127.0.0.1 also work over HTTP or HTTPS.
 *   payment_return_url?: string, // Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters.
 *   redirects?: CheckoutRedirectsInput, // Where Flint Checkout sends the buyer. For embedded checkout, only success_url is accepted and it must be on page_origin. Embedded checkout reports cancel and expiry to the opening page through events. For headless checkout, use payment_return_url.
 *   return_url?: string, // Where the checkout sends the buyer after paying, such as the invoice's or Return's page in the customer account. Limited to 2048 characters (Unicode code points) before trimming surrounding whitespace. It must be an HTTPS address of the merchant's customer account: /{merchant_id} on Flint's account host, the merchant's active custom account domain, or the host of customer_account.merchant_account_url when the merchant hosts the account. In test mode, any URL on localhost or a loopback IP address (such as 127.0.0.1 or [::1]) is also accepted, over HTTP or HTTPS and on any port. Anything else returns 400 INVALID_REQUEST with an INVALID_VALUE detail on return_url. An alias for redirects.success_url on hosted checkout or payment_return_url on headless checkout; keep them consistent when sending both. Only with type return_resolution or invoice.
 *   surface?: 'hosted'|'headless'|'embedded', // Defaults to hosted. Use headless for your own checkout UI. Embedded checkout opens Flint Checkout from your page and requires page_origin. Only order, quick_pay and subscription_plan support embedded, and writes require Flint to enable the surface.
 *   type: 'invoice', // What the checkout collects payment for. order: an order you created; send order_id. quick_pay: one named amount; send quick_pay_item, and Flint creates the order. subscription_plan: a signup for an active plan; send subscription_plan_id, and Flint creates the order and, once the buyer pays, the subscription. return_resolution: the buyer's balance on a return resolution; send return_resolution_id. invoice: what is due now on an open invoice; send invoice_id. The order, quick_pay and subscription_plan types need checkouts.checkout_sessions.write; return_resolution needs commerce.returns.resolutions.write; invoice needs commerce.invoices.write.
 * }
 * @phpstan-type CreateCheckoutSessionRequest CreateCheckoutSessionOrder|CreateCheckoutSessionQuickPay|CreateCheckoutSessionSubscriptionPlan|CreateCheckoutSessionReturnResolution|CreateCheckoutSessionInvoice
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'|'invoice'|'order'|'payment_intents'|'payment_link'>, // Include related objects in the response. Supported expansions: customer, invoice, order, payment_intents, payment_link. Expansion requires checkouts.checkout_sessions.read plus the read scope for each expanded resource. Limits: at most 10 unique expand paths per request. To-many expansions are capped at 20 related objects per path. Checkout session credentials cannot use expand on this route.
 * }
 * @phpstan-type CheckoutSessionBuyerContactInput array{
 *   accepts_marketing?: bool, // Whether the buyer checked the marketing box. Sending true requires an enabled marketing opt-in on this session.
 *   company_name?: string|null, // Company name the buyer supplies. Send null to clear it. Accepted only when this session collects a company name.
 *   email?: string|null, // Email for the buyer, such as buyer@example.com. On checkout session updates, null clears the saved email. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   phone?: string|null, // Phone for the buyer, in E.164 format, such as +14155551234. On checkout session updates, null clears the saved phone.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateCheckoutSessionRequest array{
 *   buyer_contact?: CheckoutSessionBuyerContactInput, // Checkout session credentials only. Saves the buyer’s contact and marketing choice while the session is open. Omitted fields are unchanged. Send null to clear email, phone, or company_name. A merchant credential that sends buyer_contact fails with `INVALID_REQUEST` and a `NOT_ALLOWED` detail on `buyer_contact`.
 *   custom_field_values?: array<string, string|null>, // Merged by key. Send a non-empty string to save an answer or null to remove that key. Checkbox answers are exactly true or false as strings. An empty object leaves all answers unchanged. Text answers must be one line without line breaks or control characters. Text and textarea answers cannot contain Unicode bidirectional embedding, override, or isolate characters. Text and textarea answers containing card numbers return INVALID_REQUEST. Only the session’s own checkout credential can save answers, while the session is open and no payment is in progress.
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Omit to leave unchanged; send null to clear.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   subscription_terms?: CheckoutSubscriptionTermsInput, // Subscription plan sessions only. The billing interval and line quantities the buyer chose from the frozen subscription_terms, and the gift recipient when subscription_terms.gifts_enabled is true. Send billing_interval and billing_interval_count together. Accepted from your API key or the checkout credential.
 *   timezone?: string, // Checkout credentials only. A valid IANA timezone, such as America/Toronto, used for Flint-sent receipts. Omission keeps the previous observation; null is invalid.
 * }
 * @phpstan-type CloseCheckoutSessionRequest array{
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   reason_message?: string, // Your note explaining why you are closing the checkout session. It is not shown to the buyer.
 * }
 * @phpstan-type ListCustomerVerificationsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CreateCheckoutSessionGiftCardPurchaseVerificationRequest array{
 *   channel?: 'email', // How Flint delivers the code.
 *   email: string, // Email the buyer typed, with no surrounding spaces. Customers are matched by email without regard to case. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   purpose: 'gift_card_purchase', // What the buyer is confirming their email or number for.
 * }
 * @phpstan-type CreateCheckoutSessionIdentifyCustomerVerificationRequest array{
 *   channel?: 'email', // How Flint delivers the code.
 *   email: string, // Email the buyer typed, with no surrounding spaces. Customers are matched by email without regard to case. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   purpose: 'identify_customer', // What the buyer is confirming their email or number for.
 * }
 * @phpstan-type CreateCheckoutSessionSavePaymentMethodVerificationRequest array{
 *   channel?: 'email'|'auto', // How Flint delivers the code.
 *   email: string, // Email the buyer typed, with no surrounding spaces. Customers are matched by email without regard to case. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   purpose: 'save_payment_method', // What the buyer is confirming their email or number for.
 * }
 * @phpstan-type CreateCheckoutSessionUseSavedPaymentMethodsByEmailRequest array{
 *   channel?: 'email'|'sms'|'auto', // How Flint delivers the code.
 *   email: string, // Email the buyer typed, with no surrounding spaces. Customers are matched by email without regard to case. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   purpose: 'use_saved_payment_methods', // What the buyer is confirming their email or number for.
 * }
 * @phpstan-type CreateCheckoutSessionUseSavedPaymentMethodsByRememberedBuyerRequest array{
 *   channel?: 'email'|'sms'|'auto', // How Flint delivers the code.
 *   purpose: 'use_saved_payment_methods', // What the buyer is confirming their email or number for.
 *   remembered_buyer_token: string, // Use this remembered identity instead of email, only with purpose use_saved_payment_methods. It never opens saved cards without a right code.
 * }
 * @phpstan-type CreateCheckoutSessionUseSavedPaymentMethodsVerificationRequest CreateCheckoutSessionUseSavedPaymentMethodsByEmailRequest|CreateCheckoutSessionUseSavedPaymentMethodsByRememberedBuyerRequest
 * @phpstan-type CreateCheckoutSessionPayToNewAddressVerificationRequest array{
 *   purpose: 'pay_to_new_address', // What the buyer is confirming their email or number for.
 * }
 * @phpstan-type CreateCheckoutSessionConfirmSavedPaymentMethodVerificationRequest array{
 *   channel: 'email'|'sms', // How Flint delivers the code.
 *   purpose: 'confirm_saved_payment_method', // What the buyer is confirming their email or number for.
 * }
 * @phpstan-type CreateCheckoutSessionCustomerVerificationRequest CreateCheckoutSessionGiftCardPurchaseVerificationRequest|CreateCheckoutSessionIdentifyCustomerVerificationRequest|CreateCheckoutSessionSavePaymentMethodVerificationRequest|CreateCheckoutSessionUseSavedPaymentMethodsVerificationRequest|CreateCheckoutSessionPayToNewAddressVerificationRequest|CreateCheckoutSessionConfirmSavedPaymentMethodVerificationRequest
 * @phpstan-type ConfirmCheckoutSessionCustomerVerificationRequest array{
 *   code: string, // The six-digit code from the email or the text.
 *   remember_buyer?: bool, // Remember this buyer after a right code. Defaults to false. Accepted without issuing a token until the required notice email is configured.
 *   remembered_buyer_token?: string, // Token this device already holds, if any. A right code for the same email resets its unconfirmed steps; a different email ends it. With remember_buyer, Flint returns a replacement token.
 * }
 * @phpstan-type CreateCheckoutSessionMountTokenRequest array{
 *   mount_secret: string, // The mount secret returned when the embedded checkout session was created.
 *   page_url?: string, // The page opening Checkout. Use the session's page_origin and omit credentials, query parameters, and fragments.
 * }
 * @phpstan-type PlaceCheckoutSessionOnAccountRequest array{
 *   expected_outstanding_money?: Money, // The outstanding amount the buyer approved. If the amount or currency has changed, refresh the order before trying again.
 *   expected_version?: int, // Apply the placement only if the checkout session still has this version.
 *   po_number?: string, // The buyer's purchase order number. Omit it to use the checkout's po_number custom field answer, if present.
 * }
 */
final class CheckoutSessions extends \Flint\Core\Service
{
    /**
     * List checkout sessions
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\CheckoutSession>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/checkout-sessions', [], $params, null);
    }

    /**
     * Create checkout session
     *
     * @param CreateCheckoutSessionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CheckoutSessionLaunch
    {
        return $this->api->call('POST /v1/checkout-sessions', [], $params, $idempotencyKey);
    }

    /**
     * Get checkout session
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $checkoutSessionId, #[\SensitiveParameter] array $params = []): \Flint\Model\CheckoutSession
    {
        return $this->api->call('GET /v1/checkout-sessions/{checkout_session_id}', [$checkoutSessionId], $params, null);
    }

    /**
     * Update checkout session
     *
     * @param UpdateCheckoutSessionRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $checkoutSessionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CheckoutSession
    {
        return $this->api->call('PATCH /v1/checkout-sessions/{checkout_session_id}', [$checkoutSessionId], $params, $idempotencyKey);
    }

    /**
     * Close checkout session
     *
     * @param CloseCheckoutSessionRequest $params
     * @throws \Flint\FlintException
     */
    public function close(string $checkoutSessionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\CheckoutSession
    {
        return $this->api->call('POST /v1/checkout-sessions/{checkout_session_id}/close', [$checkoutSessionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List checkout verification code requests
     *
     * @param ListCustomerVerificationsParams $params
     * @return \Flint\Page<\Flint\Model\CheckoutSessionCustomerVerification>
     * @throws \Flint\FlintException
     */
    public function listCustomerVerifications(string $checkoutSessionId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/checkout-sessions/{checkout_session_id}/customer-verifications', [$checkoutSessionId], $params, null);
    }

    /**
     * Send a checkout verification code
     *
     * @param CreateCheckoutSessionCustomerVerificationRequest $params
     * @throws \Flint\FlintException
     */
    public function createCustomerVerification(string $checkoutSessionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CheckoutSessionCustomerVerification
    {
        return $this->api->call('POST /v1/checkout-sessions/{checkout_session_id}/customer-verifications', [$checkoutSessionId], $params, $idempotencyKey);
    }

    /**
     * Get a checkout verification code request
     *
     * @throws \Flint\FlintException
     */
    public function getCustomerVerification(string $checkoutSessionId, string $checkoutSessionCustomerVerificationId): \Flint\Model\CheckoutSessionCustomerVerification
    {
        return $this->api->call('GET /v1/checkout-sessions/{checkout_session_id}/customer-verifications/{checkout_session_customer_verification_id}', [$checkoutSessionId, $checkoutSessionCustomerVerificationId], null, null);
    }

    /**
     * Confirm a checkout verification code
     *
     * @param ConfirmCheckoutSessionCustomerVerificationRequest $params
     * @throws \Flint\FlintException
     */
    public function confirmCustomerVerification(string $checkoutSessionId, string $checkoutSessionCustomerVerificationId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CheckoutSessionWithSecret
    {
        return $this->api->call('POST /v1/checkout-sessions/{checkout_session_id}/customer-verifications/{checkout_session_customer_verification_id}/confirm', [$checkoutSessionId, $checkoutSessionCustomerVerificationId], $params, $idempotencyKey);
    }

    /**
     * Create a checkout mount token
     *
     * @param CreateCheckoutSessionMountTokenRequest $params
     * @throws \Flint\FlintException
     */
    public function createMountToken(string $checkoutSessionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CreateCheckoutSessionMountTokenResult
    {
        return $this->api->call('POST /v1/checkout-sessions/{checkout_session_id}/mount-tokens', [$checkoutSessionId], $params, $idempotencyKey);
    }

    /**
     * Place checkout session on account
     *
     * @param PlaceCheckoutSessionOnAccountRequest $params
     * @throws \Flint\FlintException
     */
    public function placeOnAccount(string $checkoutSessionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\CheckoutSession
    {
        return $this->api->call('POST /v1/checkout-sessions/{checkout_session_id}/place-on-account', [$checkoutSessionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
