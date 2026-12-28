<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Match the external reference ID exactly.
 *   query?: string, // Search across shop ID, name, description, and external reference ID. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as shop_01.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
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
 * @phpstan-type CheckoutCustomTextWriteConfig array{
 *   order_summary_message?: string, // Message shown near the order summary in checkout.
 *   shipping_address_label?: string, // Label shown for the shipping address in checkout.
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
 * @phpstan-type CheckoutLegalConfigInput array{
 *   contract_url?: string, // An `https://` URL of the contract the buyer agrees to, linked in checkout. The URL must not include a username or password.
 *   refund_policy_url?: string, // An `https://` URL of your refund policy, linked in checkout. The URL must not include a username or password.
 *   require_terms_of_service?: bool, // Whether the buyer must accept the terms of service before paying.
 *   shipping_policy_url?: string, // An `https://` URL of your shipping policy, linked in checkout. The URL must not include a username or password.
 *   terms_of_service_url?: string, // An `https://` URL of your terms of service, linked in checkout. The URL must not include a username or password.
 * }
 * @phpstan-type ShopListingInputProduct array{
 *   product_id: string, // Catalog product ID.
 *   type: 'product', // Selects the catalog item to list.
 * }
 * @phpstan-type ShopListingInputBundle array{
 *   bundle_id: string, // Catalog bundle ID.
 *   type: 'bundle', // Selects the catalog item to list.
 * }
 * @phpstan-type ShopListingInput ShopListingInputProduct|ShopListingInputBundle
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CheckoutPaymentConfigInput array{
 *   enabled_payment_options?: list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'>, // Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list.
 *   on_account_enabled?: bool, // Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave the option off.
 *   on_account_po_number_collection?: 'optional'|'required', // Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to make the PO number optional.
 *   payment_note?: string, // A note shown to the buyer with the payment options.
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
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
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
 * @phpstan-type CreateShopRequest array{
 *   buyer_fields?: CheckoutBuyerFieldsRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout buyer fields. Send null to remove every value you set in this section.
 *   checkout_session_expires_in_seconds?: int|null, // Checkout lifetime in seconds. Send null to clear it.
 *   custom_text?: CheckoutCustomTextWriteConfig|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout text. Send null to remove every value you set in this section.
 *   delivery_method_ids?: list<string>, // The complete selection. Send an empty array to follow checkout settings.
 *   description?: string|null, // Shop description. Send null to clear it.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   handle?: string, // A live shop handle. Use 3 to 40 lowercase letters or digits with optional single hyphens between words. Previous handles stay with the shop.
 *   image?: ImageInput|null, // Replaced as a whole: send every field you want to keep. Cover image. Send null to remove every value you set in this section.
 *   inactive_message?: string|null, // Inactive message. Send null to clear it.
 *   inventory_routing_source?: InventoryRoutingSourceInput|null, // Replaced as a whole: send every field you want to keep. Where the shop takes tracked stock. With no shop source, it uses the inventory default or the active Location that has had inventory allocation enabled the longest. Send null to remove every value you set in this section.
 *   legal?: CheckoutLegalConfigInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout legal configuration. Send null to remove every value you set in this section.
 *   listings?: list<ShopListingInput>, // The complete ordered collection of owned listings.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Shop name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   payments?: CheckoutPaymentConfigInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout payment configuration. Send null to remove every value you set in this section.
 *   promotion_config?: CheckoutPromotionConfigRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout promotion configuration. Send null to remove every value you set in this section.
 *   redirects?: CheckoutRedirectsInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout redirects. Send null to remove every value you set in this section.
 *   status?: 'active'|'inactive', // Initial shop availability.
 *   tax?: CheckoutTaxConfigRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout tax configuration. Send null to remove every value you set in this section.
 *   tip?: CheckoutTipConfigRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout tipping configuration. Send null to remove every value you set in this section.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Shop version last read by the caller.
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
 * @phpstan-type ShopListingPatchInputProduct array{
 *   product_id: string, // Catalog product ID.
 *   shop_listing_id?: string, // The existing listing ID, if supplied.
 *   type: 'product', // Selects the catalog item to list.
 * }
 * @phpstan-type ShopListingPatchInputBundle array{
 *   bundle_id: string, // Catalog bundle ID.
 *   shop_listing_id?: string, // The existing listing ID, if supplied.
 *   type: 'bundle', // Selects the catalog item to list.
 * }
 * @phpstan-type ShopListingPatchInput ShopListingPatchInputProduct|ShopListingPatchInputBundle
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type ShopPaymentPatchInput array{
 *   enabled_payment_options?: list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'>, // Payment options to show at checkout. For direct checkout session creation, every option must be enabled in effective checkout settings. Omit this field to use the settings list.
 *   on_account_enabled?: bool|null, // Whether checkout offers approved customers the option to place an order on account without paying. Omit to leave unchanged. Send null to remove the setting.
 *   on_account_po_number_collection?: 'optional'|'required'|null|null, // Whether a buyer who places the order on account must give a PO number. Applies when on_account_enabled is true. Omit to leave unchanged. Send null to remove the setting.
 *   payment_note?: string, // A note shown to the buyer with the payment options.
 * }
 * @phpstan-type UpdateShopRequest array{
 *   buyer_fields?: CheckoutBuyerFieldsPatchInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout buyer fields. Send null to remove every value you set in this section.
 *   checkout_session_expires_in_seconds?: int|null, // Checkout lifetime in seconds. Send null to clear it.
 *   custom_text?: CheckoutCustomTextWriteConfig|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout text. Send null to remove every value you set in this section.
 *   delivery_method_ids?: list<string>, // The complete selection. Send an empty array to follow checkout settings.
 *   description?: string|null, // Shop description. Send null to clear it.
 *   expected_version?: int, // Required when any of these fields is present: listings, delivery_method_ids.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   handle?: string, // A live shop handle. Use 3 to 40 lowercase letters or digits with optional single hyphens between words. Previous handles stay with the shop.
 *   image?: ImageInput|null, // Replaced as a whole: send every field you want to keep. Cover image. Send null to remove every value you set in this section.
 *   inactive_message?: string|null, // Inactive message. Send null to clear it.
 *   inventory_routing_source?: InventoryRoutingSourceInput|null, // Replaced as a whole: send every field you want to keep. Where the shop takes tracked stock. With no shop source, it uses the inventory default or the active Location that has had inventory allocation enabled the longest. Send null to remove every value you set in this section.
 *   legal?: CheckoutLegalConfigInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout legal configuration. Send null to remove every value you set in this section.
 *   listings?: list<ShopListingPatchInput>, // The complete ordered collection of owned listings.
 *   metadata?: MetadataPatchInput|null, // Merged by key. Send null for a key to remove it, or null for the map to clear caller-owned metadata.
 *   name?: string, // Shop name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   payments?: CheckoutPaymentConfigInput|ShopPaymentPatchInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout payment configuration. Send null to remove every value you set in this section.
 *   promotion_config?: CheckoutPromotionConfigRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout promotion configuration. Send null to remove every value you set in this section.
 *   redirects?: CheckoutRedirectsInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout redirects. Send null to remove every value you set in this section.
 *   status?: 'active'|'inactive', // Setting inactive closes open, unpaid checkouts. Payments in progress can finish.
 *   tax?: CheckoutTaxConfigRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout tax configuration. Send null to remove every value you set in this section.
 *   tip?: CheckoutTipConfigRequestInput|null, // Patch object: fields you send are applied, fields you omit are unchanged. Checkout tipping configuration. Send null to remove every value you set in this section.
 * }
 * @phpstan-type ListListingsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type GetListingPublicParams array{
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
 * @phpstan-type ResolveShopLineItemInput array{
 *   modifiers?: list<PublicCatalogModifierInput>, // Omit to apply defaults. Send an array to select exactly those modifiers.
 *   quantity?: int, // Quantity for this line. Defaults to 1, and fractional quantities are not supported.
 *   shop_listing_id: string, // Listing on this shop.
 *   variant_id?: string, // Required when the listing has several sellable variants. Omit for bundles.
 * }
 * @phpstan-type PaymentLinkResolvePrefillInput array{
 *   email?: string, // Email to fill in for the buyer, who can change it. It is not verified, so it never links the purchase to an existing customer. The local part before @ must be at most 64 octets (UTF-8 bytes).
 * }
 * @phpstan-type ResolveParams array{
 *   cart_key?: string, // Private random UUID version 4 shared by all checkout starts for one cart. Later resolves with the same lines reuse its open checkout across resolution contexts and idempotency keys. Changing the lines replaces the checkout only when its previous order can safely close unpaid. Use a fresh key for a new cart after the order is paid or placed.
 *   client_reference?: string, // Buyer or cart reference copied to the order and checkout session.
 *   line_items: list<ResolveShopLineItemInput>, // Cart lines in order. Lines may repeat a listing.
 *   prefill?: PaymentLinkResolvePrefillInput, // Buyer-editable email prefill.
 *   resolution_context: string, // Private resolution context from the public shop read.
 *   include_checkout?: bool, // Include the buyer checkout read fields and `checkout_order` when a new hosted session is created. The fields match a read with the issued checkout credential. Replays return the launch fields.
 * }
 */
final class Shops extends \Flint\Core\Service
{
    /**
     * List shops
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Shop>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/shops', [], $params, null);
    }

    /**
     * Create shop
     *
     * @param CreateShopRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Shop
    {
        return $this->api->call('POST /v1/shops', [], $params, $idempotencyKey);
    }

    /**
     * Archive shop
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $shopId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Shop
    {
        return $this->api->call('DELETE /v1/shops/{shop_id}', [$shopId], $params, $idempotencyKey);
    }

    /**
     * Get shop
     *
     * @throws \Flint\FlintException
     */
    public function get(string $shopId): \Flint\Model\Shop
    {
        return $this->api->call('GET /v1/shops/{shop_id}', [$shopId], null, null);
    }

    /**
     * Update shop
     *
     * @param UpdateShopRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $shopId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Shop
    {
        return $this->api->call('PATCH /v1/shops/{shop_id}', [$shopId], $params, $idempotencyKey);
    }

    /**
     * List shop listings
     *
     * @param ListListingsParams $params
     * @return \Flint\Page<\Flint\Model\ShopListing>
     * @throws \Flint\FlintException
     */
    public function listListings(string $shopId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/shops/{shop_id}/listings', [$shopId], $params, null);
    }

    /**
     * Get public shop listing
     *
     * @param GetListingPublicParams $params
     * @throws \Flint\FlintException
     */
    public function getListingPublic(string $shopId, string $shopListingId, #[\SensitiveParameter] array $params = []): \Flint\Model\PublicShopListing
    {
        return $this->api->call('GET /v1/shops/{shop_id}/listings/{shop_listing_id}/public', [$shopId, $shopListingId], $params, null);
    }

    /**
     * Get public shop
     *
     * @throws \Flint\FlintException
     */
    public function getPublic(string $shopId): \Flint\Model\PublicShopResult
    {
        return $this->api->call('GET /v1/shops/{shop_id}/public', [$shopId], null, null);
    }

    /**
     * Resolve shop
     *
     * @param ResolveParams $params
     * @throws \Flint\FlintException
     */
    public function resolve(string $shopId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ResolvedShopCheckout
    {
        return $this->api->call('POST /v1/shops/{shop_id}/resolve', [$shopId], $params, $idempotencyKey);
    }
}
