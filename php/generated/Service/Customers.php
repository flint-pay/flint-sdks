<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   origin?: 'flint'|'imported', // Exact match on the customer origin.
 *   status?: list<'active'|'deletion_processing'|'deleted'>, // Filter by status. Omitted, the list leaves out deleted rows; name deleted to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search across customer_id, name, email, phone number, and external_reference_id. With four or more digits, phone searches ignore spaces, dashes, dots, parentheses, and a leading plus sign. For example, 555-0141 matches +14155550141. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as cus_01.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   email?: string, // Exact whole-address match after trimming surrounding whitespace. Case is ignored and accents are kept: `Ana@example.com` matches `ana@example.com`, but `josé@example.com` doesn't match `jose@example.com`.
 *   price_list_id?: string, // Only return customers assigned directly to this price list.
 *   segment?: string, // Byte-sensitive whole-value match on the opaque customer segment. Whitespace, casing, Unicode, and commas are literal.
 *   is_merchant_verified?: bool, // Filter by merchant verification, independently of email verification.
 *   phone?: string, // Exact match on a full E.164 phone number, such as `+14155551234`. The leading plus is required.
 *   test_clock_id?: string, // Sandbox only. Exact-match filter on `test_clock_id`. A live credential gets `403 FORBIDDEN` with reason `test_mode_required`.
 *   sort_by?: 'name'|'email'|'created_at'|'updated_at'|'purchases.net_collected_money'|'purchases.paid_order_count'|'purchases.last_purchase_at', // Field to sort by. Defaults to created_at. Ties use customer_id in the same direction. Customers with no paid order sort as zero for purchases.net_collected_money and purchases.paid_order_count. For purchases.last_purchase_at, nulls sort first ascending and last descending.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   last_purchase_after?: string|\DateTimeInterface, // Inclusive lower bound on purchases.last_purchase_at. Customers with no paid order never match.
 *   last_purchase_before?: string|\DateTimeInterface, // Exclusive upper bound on purchases.last_purchase_at. Customers with no paid order never match.
 *   subscription_status?: list<'trialing'|'active'|'paused'|'past_due'|'canceled'|'incomplete'|'scheduled'>, // Only customers with at least one subscription currently in one of these statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   expand?: list<'default_payment_method'|'purchases'|'receivables'>, // Include related objects in the response. Supported expansions: default_payment_method, purchases, receivables. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type CreateCustomerAddressRequest array{
 *   address: AddressInput, // The postal address to save.
 *   is_default_billing?: bool, // Set true to make this the default billing address and remove that default from any other saved address. Defaults to false.
 *   is_default_shipping?: bool, // Set true to make this the default shipping address and remove that default from any other saved address. Defaults to false.
 *   label?: string, // Limited to 100 characters (Unicode code points), counted before surrounding whitespace is trimmed.
 *   phone?: string, // E.164 phone number. Limited to 30 characters (Unicode code points), counted before surrounding whitespace is trimmed.
 *   recipient_name: string, // Limited to 255 characters (Unicode code points), counted before surrounding whitespace is trimmed.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CustomerOnAccountInput array{
 *   credit_limit_money?: array{
 *   amount: int, // Positive amount in minor currency units.
 *   currency: string, // Three-letter ISO 4217 currency code.
 * }|null, // The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. Send null to clear it.
 *   enabled?: bool, // Whether this customer can place orders on account at checkouts that offer it.
 * }
 * @phpstan-type DocumentTaxIDRequestInput array{
 *   country: string, // Two-letter ISO 3166-1 alpha-2 country code.
 *   document_tax_id?: string, // Server-generated identity of an existing entry. Omit when adding an entry.
 *   identifier_type: string, // Provider-independent identifier type, for example vat, gst, or ein. This is an open vocabulary.
 *   region?: string, // State or province of the country, when the ID applies to one region only. Omitted for IDs that apply to the whole country.
 *   value: string, // Full identifier printed on documents. Not verified by Flint.
 * }
 * @phpstan-type TaxIdentityInput array{
 *   legal_name?: string|null, // The merchant's legal name, printed on invoices and credit notes.
 *   registered_address?: AddressInput|null, // Replaced as a whole: send every field you want to keep. The merchant's registered business address, printed on invoices and credit notes.
 *   tax_ids?: list<DocumentTaxIDRequestInput>, // Tax IDs printed on invoices and credit notes, in display order. The list you send replaces the stored one: keep an entry by sending its `document_tax_id`, add one by omitting it, and remove one by leaving the entry out. Send `[]` to remove every tax ID.
 * }
 * @phpstan-type CreateCustomerRequest array{
 *   addresses?: list<CreateCustomerAddressRequest>, // Initial saved addresses, created atomically with the customer. Each entry uses the address-book create shape. At most one entry may be the billing default and one the shipping default. Defaults populate billing_address and shipping_address. Omit or send [] for none. When on_email_conflict is return_existing, an existing customer and its addresses stay unchanged.
 *   customer_since_at?: string|\DateTimeInterface|null, // When this person became your customer. Send an RFC 3339 timestamp at or before the current time. Flint stores the instant in UTC at second precision. Omit or send null to leave it unset.
 *   default_invoice_payment_term_id?: string, // ID of the invoice payment term that applies to this customer's invoices created with `payment_due.type` set to `customer_default`.
 *   email?: string, // Customer email, unique among the environment's customers. Required when `on_email_conflict` is `return_existing`. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   internal_note?: string, // Internal note about this customer. Not returned to customer sessions. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   is_merchant_verified?: bool, // Flag you set on the customer, for example after checking ID in store. Promotion and delivery rules can match it. Flint does not set it; it is unrelated to customer verifications, which prove a buyer controls an email address.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Customer name, up to 255 characters (Unicode code points) after trimming surrounding whitespace. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Joiners and left-to-right and right-to-left marks are allowed. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   on_account?: CustomerOnAccountInput, // Approval and an optional credit limit for orders placed on account.
 *   on_email_conflict?: 'error'|'return_existing', // What to do when an active customer in this environment already has `email`. `error` returns `409 ALREADY_EXISTS` naming that customer. `return_existing` returns that customer unchanged with `200` instead of creating one; it requires `email`. Emails match case-insensitively.
 *   phone?: string, // Customer phone number in E.164 format: a leading `+`, then the country code and number as digits only, such as `+14155551234`, matching `^\+[1-9][0-9]{1,14}$`. Flint trims surrounding whitespace but rejects spaces, hyphens, dots, and parentheses inside the number, so send `+14155550100`, not `+1 (415) 555-0100`. Leave out a national trunk prefix: send `+442079460958`, not `+4402079460958`.
 *   price_list_id?: string|null, // ID of a wholesale price list in this merchant environment. An inactive list can be assigned but does not apply. An archived list returns 409 ACTION_NOT_ALLOWED; a missing list returns 404 RESOURCE_NOT_FOUND. Omit or send null for no direct list.
 *   segment?: string, // Free-form label you assign, such as wholesale, so promotion and delivery rules can match groups of customers. It is not an ID; Flint does not check it against any resource.
 *   tax_exempt?: bool, // Whether Flint treats this customer as exempt from tax on their orders, so it skips tax calculation for them. Defaults to `false`.
 *   tax_identity?: TaxIdentityInput, // Legal name, registered address and tax IDs printed on this customer's invoices and credit notes.
 *   test_clock_id?: string, // Sandbox only. ID of a test clock to create the customer on. The customer, and every subscription created for it, read the clock's time instead of real time. A customer can't be moved to another clock or taken off one. A live credential gets `403 FORBIDDEN` with reason `test_mode_required`.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'default_payment_method'|'purchases'|'receivables'>, // Include related objects in the response. Supported expansions: default_payment_method, purchases, receivables. Expanding the default payment method requires customers.read plus payments.payment_methods.read. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type MarketingConsentGrantInput array{
 *   consent_text: string, // The exact words the buyer agreed to.
 *   granted_at?: string|\DateTimeInterface, // When the buyer gave consent. Defaults to the current time. Future timestamps are invalid.
 *   status: 'granted', // Whether to record a grant or withdraw the current grant.
 * }
 * @phpstan-type MarketingConsentWithdrawalInput array{
 *   status: 'withdrawn', // Whether to record a grant or withdraw the current grant.
 * }
 * @phpstan-type MarketingConsentInput MarketingConsentGrantInput|MarketingConsentWithdrawalInput
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type TaxIdentityPatch array{
 *   legal_name?: string|null, // The merchant's legal name, printed on invoices and credit notes.
 *   registered_address?: AddressInput|null, // Replaced as a whole: send every field you want to keep. The merchant's registered business address, printed on invoices and credit notes.
 *   tax_ids?: list<DocumentTaxIDRequestInput>, // Tax IDs printed on invoices and credit notes, in display order. The list you send replaces the stored one: keep an entry by sending its `document_tax_id`, add one by omitting it, and remove one by leaving the entry out. Send `[]` to remove every tax ID.
 * }
 * @phpstan-type UpdateCustomerRequest array{
 *   customer_since_at?: string|\DateTimeInterface|null, // When this person became your customer. Send an RFC 3339 timestamp at or before the current time. Flint stores the instant in UTC at second precision. Omit to leave it unchanged. Send null to clear it.
 *   default_invoice_payment_term_id?: string|null, // Default payment term for this customer's invoices. Send null to clear it.
 *   default_payment_method_id?: string|null, // The active off_session payment method to use by default. Existing subscriptions keep their payment_method_id. Omit to leave unchanged; null clears it. A change sends customer.updated.
 *   email?: string|null, // The customer's email. Omit to leave unchanged; null clears it. In `flint_hosted` mode, you can set, correct, or clear the email until the buyer authenticates or verifies ownership of it. Existing identities with unknown sign-in history remain protected and require a buyer-confirmed change. In `merchant_hosted` mode, you can set, change, or clear it. An email change ends customer sessions and access links for the old address. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   expected_version?: int, // Required when tax_identity is null or tax_identity.tax_ids is present. Stale versions return a conflict.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Omit to leave unchanged; null clears it.
 *   internal_note?: string|null, // Internal note about this customer. Omit to leave unchanged; null clears it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   is_merchant_verified?: bool, // Flag you set on the customer, for example after checking ID in store. Promotion and delivery rules can match it. Flint does not set it; it is unrelated to customer verifications, which prove a buyer controls an email address.
 *   marketing_consent?: MarketingConsentInput, // Replaced as a whole: send every field you want to keep. A grant uses the customer’s email after this update. A withdrawal keeps the original grant evidence. Omit to leave unchanged.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. This operation also limits the metadata object you send, before merging: at most 50 keys, counting null deletions, each key 1 to 256 Unicode code points, and at most 32768 UTF-8 bytes of keys plus values.
 *   name?: string|null, // Customer name, up to 255 characters (Unicode code points) after trimming surrounding whitespace. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Joiners and left-to-right and right-to-left marks are allowed. Omit to leave unchanged. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   on_account?: CustomerOnAccountInput, // Changes the customer’s approval or credit limit for orders placed on account.
 *   phone?: string|null, // Customer phone number in E.164 format: a leading `+`, then the country code and number as digits only, such as `+14155551234`, matching `^\+[1-9][0-9]{1,14}$`. Flint trims surrounding whitespace but rejects spaces, hyphens, dots, and parentheses inside the number, so send `+14155550100`, not `+1 (415) 555-0100`. Leave out a national trunk prefix: send `+442079460958`, not `+4402079460958`. Omit to leave unchanged; null clears it.
 *   price_list_id?: string|null, // ID of a wholesale price list in this merchant environment. Omit to leave unchanged; null clears it. An inactive list can be assigned but does not apply. An archived list returns 409 ACTION_NOT_ALLOWED; a missing list returns 404 RESOURCE_NOT_FOUND.
 *   segment?: string|null, // Free-form label you assign, such as wholesale, so promotion and delivery rules can match groups of customers. It is not an ID; Flint does not check it against any resource. Omit to leave unchanged; null clears it.
 *   tax_exempt?: bool, // Whether Flint treats this customer as exempt from tax on their orders, so it skips tax calculation for them. Omit to leave unchanged; `null` is not accepted.
 *   tax_identity?: TaxIdentityPatch|null, // Legal name, registered address and tax IDs printed on this customer's invoices and credit notes. Omit to leave unchanged; null clears it.
 * }
 * @phpstan-type CreateCustomerAccessLinkRequest array{
 *   delivery?: 'link'|'email', // link returns the credential for your server to relay. email asks Flint to enqueue a store-branded email to the customer's current address and returns only a delivery acknowledgement and masked recipient.
 *   expires_in_seconds?: 900|259200, // 900 (15 minutes) or 259200 (72 hours). Omission keeps 900 for link delivery; email delivery always uses 259200. Both links are single-use. An idempotent replay keeps the original expiry.
 *   purpose?: 'customer_account'|'payment_method_setup', // customer_account opens the account home. payment_method_setup opens Add card for your store and uses a card request email with email delivery.
 *   return_url?: string, // Where the buyer can return to on your site. Kept for the browser session this link starts, until sign-out or session end. Absolute HTTPS URL without credentials; test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Query strings and fragments are allowed. Omit it for no return destination.
 * }
 * @phpstan-type ListAddressesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type DeleteAddressParams array{
 *   expected_version?: int, // Optional address version last read by the caller.
 * }
 * @phpstan-type UpdateCustomerAddressRequest array{
 *   address?: AddressInput, // Replaces the whole postal address. Send every field you want to keep; omitted optional fields such as line2 are removed.
 *   expected_version?: int, // The `version` of the saved address you last read. The update fails with a conflict if the address has changed since.
 *   is_default_billing?: bool, // Set true to make this the default billing address and remove that default from any other saved address. Set false to clear this default if this address holds it; no other address becomes the default.
 *   is_default_shipping?: bool, // Set true to make this the default shipping address and remove that default from any other saved address. Set false to clear this default if this address holds it; no other address becomes the default.
 *   label?: string|null, // Limited to 100 characters (Unicode code points), counted before surrounding whitespace is trimmed. Send null to clear it.
 *   phone?: string|null, // E.164 phone number. Limited to 30 characters (Unicode code points), counted before surrounding whitespace is trimmed. Send null to clear it.
 *   recipient_name?: string, // Limited to 255 characters (Unicode code points), counted before surrounding whitespace is trimmed.
 * }
 * @phpstan-type ListEmailChangeRequestsParams array{
 *   status?: list<'pending'|'confirmed'|'canceled'|'expired'>, // Only return requests in these statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CreateEmailChangeRequest array{
 *   new_email: string, // The address to change the email to. Flint emails a six-digit code to it. The local part before @ must be at most 64 octets (UTF-8 bytes).
 * }
 * @phpstan-type LinkCustomerGuestPurchasesRequest array{
 *   customer_verification_id: string, // ID of a confirmed customer verification with purpose `link_guest_purchases`. Linking uses it up.
 * }
 * @phpstan-type ListTaxExemptionsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'scheduled'|'active'|'expired'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type CustomerTaxExemptionCoverageAllStatesInput array{
 *   country: 'US', // Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country codes.
 *   states?: list<'AL'|'AK'|'AZ'|'AR'|'CA'|'CO'|'CT'|'DE'|'DC'|'FL'|'GA'|'HI'|'ID'|'IL'|'IN'|'IA'|'KS'|'KY'|'LA'|'ME'|'MD'|'MA'|'MI'|'MN'|'MS'|'MO'|'MT'|'NE'|'NV'|'NH'|'NJ'|'NM'|'NY'|'NC'|'ND'|'OH'|'OK'|'OR'|'PA'|'RI'|'SC'|'SD'|'TN'|'TX'|'UT'|'VT'|'VA'|'WA'|'WV'|'WI'|'WY'>, // US postal state codes or DC. Required for states and forbidden for all_states.
 *   type: 'all_states', // Choose all_states or states explicitly.
 * }
 * @phpstan-type CustomerTaxExemptionCoverageStatesInput array{
 *   country: 'US', // Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country codes.
 *   states: list<'AL'|'AK'|'AZ'|'AR'|'CA'|'CO'|'CT'|'DE'|'DC'|'FL'|'GA'|'HI'|'ID'|'IL'|'IN'|'IA'|'KS'|'KY'|'LA'|'ME'|'MD'|'MA'|'MI'|'MN'|'MS'|'MO'|'MT'|'NE'|'NV'|'NH'|'NJ'|'NM'|'NY'|'NC'|'ND'|'OH'|'OK'|'OR'|'PA'|'RI'|'SC'|'SD'|'TN'|'TX'|'UT'|'VT'|'VA'|'WA'|'WV'|'WI'|'WY'>, // US postal state codes or DC. Required for states and forbidden for all_states.
 *   type: 'states', // Choose all_states or states explicitly.
 * }
 * @phpstan-type CustomerTaxExemptionCoverageInput CustomerTaxExemptionCoverageAllStatesInput|CustomerTaxExemptionCoverageStatesInput
 * @phpstan-type CreateCustomerTaxExemptionRequest array{
 *   certificate_number?: string|null, // Merchant's exemption certificate number. Null when none is recorded.
 *   coverage: CustomerTaxExemptionCoverageInput, // Replaced as a whole: send every field you want to keep.
 *   description?: string|null, // Explanation of the exemption. Required for other. Null when none is recorded.
 *   end_date?: string|null, // Last day of the exemption, inclusive, in YYYY-MM-DD format. Null when the exemption has no end date.
 *   evidence_reference?: string|null, // Merchant-only reference to the supporting document. Never shown to buyers or printed on buyer documents. Null when none is recorded.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   reason: 'federal_government'|'state_or_local_government'|'tribal_government'|'foreign_diplomat'|'charitable_organization'|'religious_organization'|'educational_organization'|'resale'|'agricultural_production'|'industrial_production'|'direct_pay_permit'|'direct_mail'|'other', // Exemption reason. Other requires a description.
 *   start_date: string, // First day of the exemption, inclusive, in YYYY-MM-DD format. May be up to 365 days in the future.
 * }
 * @phpstan-type DeleteTaxExemptionParams array{
 *   expected_version?: int, // Resource version last read by the caller. Omit to archive the current record.
 * }
 * @phpstan-type UpdateCustomerTaxExemptionRequest array{
 *   certificate_number?: string|null, // Merchant's exemption certificate number. Null when none is recorded. Send null to clear it.
 *   coverage?: CustomerTaxExemptionCoverageInput, // Replaced as a whole: send every field you want to keep. Requires expected_version when present.
 *   description?: string|null, // Explanation of the exemption. Required for other. Null when none is recorded. Send null to clear it.
 *   end_date?: string|null, // Last day of the exemption, inclusive, in YYYY-MM-DD format. Null when the exemption has no end date. Send null to clear it.
 *   evidence_reference?: string|null, // Merchant-only reference to the supporting document. Never shown to buyers or printed on buyer documents. Null when none is recorded. Send null to clear it.
 *   expected_version?: int, // Resource version last read by the caller. Required when replacing coverage; optional for other changes.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   reason?: 'federal_government'|'state_or_local_government'|'tribal_government'|'foreign_diplomat'|'charitable_organization'|'religious_organization'|'educational_organization'|'resale'|'agricultural_production'|'industrial_production'|'direct_pay_permit'|'direct_mail'|'other', // Exemption reason. Other requires a description.
 *   start_date?: string, // First day of the exemption, inclusive, in YYYY-MM-DD format. May be up to 365 days in the future.
 * }
 */
final class Customers extends \Flint\Core\Service
{
    /**
     * List customers
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Customer>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/customers', [], $params, null);
    }

    /**
     * Create customer
     *
     * @param CreateCustomerRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Customer
    {
        return $this->api->call('POST /v1/customers', [], func_num_args() > 0 ? $params : null, $idempotencyKey);
    }

    /**
     * Get customer
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $customerId, #[\SensitiveParameter] array $params = []): \Flint\Model\Customer
    {
        return $this->api->call('GET /v1/customers/{customer_id}', [$customerId], $params, null);
    }

    /**
     * Update customer
     *
     * @param UpdateCustomerRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $customerId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Customer
    {
        return $this->api->call('PATCH /v1/customers/{customer_id}', [$customerId], $params, $idempotencyKey);
    }

    /**
     * Create a customer access link
     *
     * @param CreateCustomerAccessLinkRequest $params
     * @return \Flint\Model\CustomerAccessLinkEmailed|\Flint\Model\CustomerAccessLinkReturned
     * @throws \Flint\FlintException
     */
    public function createAccessLink(string $customerId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\FlintObject
    {
        return $this->api->call('POST /v1/customers/{customer_id}/access-links', [$customerId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List customer addresses
     *
     * @param ListAddressesParams $params
     * @return \Flint\Page<\Flint\Model\CustomerAddress>
     * @throws \Flint\FlintException
     */
    public function listAddresses(string $customerId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/customers/{customer_id}/addresses', [$customerId], $params, null);
    }

    /**
     * Create a customer address
     *
     * @param CreateCustomerAddressRequest $params
     * @throws \Flint\FlintException
     */
    public function createAddress(string $customerId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerAddress
    {
        return $this->api->call('POST /v1/customers/{customer_id}/addresses', [$customerId], $params, $idempotencyKey);
    }

    /**
     * Delete a customer address
     *
     * @param DeleteAddressParams $params
     * @throws \Flint\FlintException
     */
    public function deleteAddress(string $customerId, string $customerAddressId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\CustomerAddress
    {
        return $this->api->call('DELETE /v1/customers/{customer_id}/addresses/{customer_address_id}', [$customerId, $customerAddressId], $params, $idempotencyKey);
    }

    /**
     * Get a customer address
     *
     * @throws \Flint\FlintException
     */
    public function getAddress(string $customerId, string $customerAddressId): \Flint\Model\CustomerAddress
    {
        return $this->api->call('GET /v1/customers/{customer_id}/addresses/{customer_address_id}', [$customerId, $customerAddressId], null, null);
    }

    /**
     * Update a customer address
     *
     * @param UpdateCustomerAddressRequest $params
     * @throws \Flint\FlintException
     */
    public function updateAddress(string $customerId, string $customerAddressId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerAddress
    {
        return $this->api->call('PATCH /v1/customers/{customer_id}/addresses/{customer_address_id}', [$customerId, $customerAddressId], $params, $idempotencyKey);
    }

    /**
     * List customer email change requests
     *
     * @param ListEmailChangeRequestsParams $params
     * @return \Flint\Page<\Flint\Model\EmailChangeRequest>
     * @throws \Flint\FlintException
     */
    public function listEmailChangeRequests(string $customerId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/customers/{customer_id}/email-change-requests', [$customerId], $params, null);
    }

    /**
     * Request a customer email change
     *
     * @param CreateEmailChangeRequest $params
     * @throws \Flint\FlintException
     */
    public function createEmailChangeRequest(string $customerId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\EmailChangeRequest
    {
        return $this->api->call('POST /v1/customers/{customer_id}/email-change-requests', [$customerId], $params, $idempotencyKey);
    }

    /**
     * Get a customer email change request
     *
     * @throws \Flint\FlintException
     */
    public function getEmailChangeRequest(string $customerId, string $emailChangeRequestId): \Flint\Model\EmailChangeRequest
    {
        return $this->api->call('GET /v1/customers/{customer_id}/email-change-requests/{email_change_request_id}', [$customerId, $emailChangeRequestId], null, null);
    }

    /**
     * Cancel a customer email change request
     *
     * @throws \Flint\FlintException
     */
    public function cancelEmailChangeRequest(string $customerId, string $emailChangeRequestId, ?string $idempotencyKey = null): \Flint\Model\EmailChangeRequest
    {
        return $this->api->call('POST /v1/customers/{customer_id}/email-change-requests/{email_change_request_id}/cancel', [$customerId, $emailChangeRequestId], null, $idempotencyKey);
    }

    /**
     * Get a customer's email preferences
     *
     * @throws \Flint\FlintException
     */
    public function getEmailPreferences(string $customerId): \Flint\Model\CustomerEmailPreferences
    {
        return $this->api->call('GET /v1/customers/{customer_id}/email-preferences', [$customerId], null, null);
    }

    /**
     * Link guest purchases to a customer
     *
     * @param LinkCustomerGuestPurchasesRequest $params
     * @throws \Flint\FlintException
     */
    public function linkGuestPurchases(string $customerId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\GuestPurchaseLink
    {
        return $this->api->call('POST /v1/customers/{customer_id}/link-guest-purchases', [$customerId], $params, $idempotencyKey);
    }

    /**
     * Revoke a customer's sessions
     *
     * @throws \Flint\FlintException
     */
    public function revokeSessions(string $customerId, ?string $idempotencyKey = null): \Flint\Model\CustomerSessionsRevocation
    {
        return $this->api->call('POST /v1/customers/{customer_id}/sessions/revoke', [$customerId], null, $idempotencyKey);
    }

    /**
     * List customer tax exemptions
     *
     * @param ListTaxExemptionsParams $params
     * @return \Flint\Page<\Flint\Model\CustomerTaxExemption>
     * @throws \Flint\FlintException
     */
    public function listTaxExemptions(string $customerId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/customers/{customer_id}/tax-exemptions', [$customerId], $params, null);
    }

    /**
     * Create a customer tax exemption
     *
     * @param CreateCustomerTaxExemptionRequest $params
     * @throws \Flint\FlintException
     */
    public function createTaxExemption(string $customerId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerTaxExemption
    {
        return $this->api->call('POST /v1/customers/{customer_id}/tax-exemptions', [$customerId], $params, $idempotencyKey);
    }

    /**
     * Archive a customer tax exemption
     *
     * @param DeleteTaxExemptionParams $params
     * @throws \Flint\FlintException
     */
    public function deleteTaxExemption(string $customerId, string $customerTaxExemptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\CustomerTaxExemption
    {
        return $this->api->call('DELETE /v1/customers/{customer_id}/tax-exemptions/{customer_tax_exemption_id}', [$customerId, $customerTaxExemptionId], $params, $idempotencyKey);
    }

    /**
     * Get a customer tax exemption
     *
     * @throws \Flint\FlintException
     */
    public function getTaxExemption(string $customerId, string $customerTaxExemptionId): \Flint\Model\CustomerTaxExemption
    {
        return $this->api->call('GET /v1/customers/{customer_id}/tax-exemptions/{customer_tax_exemption_id}', [$customerId, $customerTaxExemptionId], null, null);
    }

    /**
     * Update a customer tax exemption
     *
     * @param UpdateCustomerTaxExemptionRequest $params
     * @throws \Flint\FlintException
     */
    public function updateTaxExemption(string $customerId, string $customerTaxExemptionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerTaxExemption
    {
        return $this->api->call('PATCH /v1/customers/{customer_id}/tax-exemptions/{customer_tax_exemption_id}', [$customerId, $customerTaxExemptionId], $params, $idempotencyKey);
    }
}
