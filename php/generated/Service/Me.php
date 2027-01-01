<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type MarketingConsentWithdrawalInput array{
 *   status: 'withdrawn', // Whether to record a grant or withdraw the current grant.
 * }
 * @phpstan-type UpdateMeRequest array{
 *   default_payment_method_id?: string|null, // The active off_session payment method to use by default. Omit to leave unchanged; null clears it.
 *   expected_version?: int, // The customer version you read. A different version refuses the update.
 *   marketing_consent?: MarketingConsentWithdrawalInput, // Replaced as a whole: send every field you want to keep. Send status withdrawn to stop marketing email from this merchant. A withdrawal keeps the original grant evidence.
 *   name?: string|null, // Customer name, up to 255 characters (Unicode code points) after trimming surrounding whitespace. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Joiners and left-to-right and right-to-left marks are allowed. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   phone?: string|null, // E.164 phone number. Send null to remove it.
 * }
 * @phpstan-type ListAddressesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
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
 * @phpstan-type CheckoutRedirectsInput array{
 *   cancel_url?: string, // Where the buyer goes when they leave checkout without paying. The session stays open until it expires. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters.
 *   expired_url?: string, // Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees Flint's expired-checkout page. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters.
 *   success_url?: string, // Where the buyer goes after paying. Flint adds checkout_session_id and order_id query parameters, replacing any with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or by reading the session. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters.
 * }
 * @phpstan-type CreateMeCheckoutSessionReturnResolution array{
 *   invoice_id?: string, // The open invoice whose balance due now this checkout collects. An open session for the invoice's current collection is reused and returned with 200. With an invoice access token, it must be the token's invoice; another invoice returns 404 RESOURCE_NOT_FOUND, and an invalid, expired or revoked token returns 401 INVALID_CREDENTIAL. With a customer session, it must be one of the buyer's invoices.
 *   invoice_schedule_entry_id?: string, // Optional. The schedule entry to collect. Only the earliest entry that is due and still has an outstanding balance can be collected; omit it to collect that entry. Not allowed on an invoice without a schedule.
 *   page_origin?: string, // Origin of the page where you render this headless checkout, such as https://shop.example.com. Only this origin can show the checkout's gift card challenge and receive its result. It does not let the browser call the Flint API. Accepted only when surface is headless. Use HTTPS and a lowercase DNS hostname. Do not include a path, query, fragment, or default port. In test mode, localhost, names ending in .localhost, and 127.0.0.1 also work over HTTP or HTTPS.
 *   payment_return_url?: string, // Headless sessions only. Absolute HTTPS URL on your site where Flint sends the buyer after a redirect payment such as Affirm, whatever the outcome; read the session there to show the result. Required when the session offers affirm. It can't contain credentials, a query string, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts http loopback URLs. Up to 2,048 characters.
 *   redirects?: CheckoutRedirectsInput, // Where hosted checkout sends the buyer. Not allowed when surface is headless; use payment_return_url.
 *   return_resolution_id: string, // One of the buyer's return resolutions with a buyer payment pending on its replacement order. Another buyer's resolution, or an unknown one, returns 404 RESOURCE_NOT_FOUND. An open session with the same surface is reused and returned with 200.
 *   return_url?: string, // Where the checkout sends the buyer after paying, such as the invoice's or Return's page in the customer account. Limited to 2048 characters (Unicode code points) before trimming surrounding whitespace. It must be an HTTPS address of the merchant's customer account: /{merchant_id} on Flint's account host, the merchant's active custom account domain, or the host of customer_account.merchant_account_url when the merchant hosts the account. In test mode, any URL on localhost or a loopback IP address (such as 127.0.0.1 or [::1]) is also accepted, over HTTP or HTTPS and on any port. Anything else returns 400 INVALID_REQUEST with an INVALID_VALUE detail on return_url. An alias for redirects.success_url on hosted checkout or payment_return_url on headless checkout; keep them consistent when sending both.
 *   surface?: 'hosted'|'headless', // Defaults to hosted. The same surface reuses the open checkout. A different surface replaces it only while no payment is in progress; otherwise the request returns 409 ACTION_NOT_ALLOWED with reason in_progress.
 *   type: 'return_resolution', // What the checkout collects payment for. return_resolution: the buyer's balance on one of their return resolutions; send return_resolution_id. invoice: what is due now on one of the buyer's invoices; send invoice_id.
 * }
 * @phpstan-type CreateMeCheckoutSessionInvoice array{
 *   invoice_id: string, // The open invoice whose balance due now this checkout collects. An open session for the invoice's current collection is reused and returned with 200. With an invoice access token, it must be the token's invoice; another invoice returns 404 RESOURCE_NOT_FOUND, and an invalid, expired or revoked token returns 401 INVALID_CREDENTIAL. With a customer session, it must be one of the buyer's invoices.
 *   invoice_schedule_entry_id?: string, // Optional. The schedule entry to collect. Only the earliest entry that is due and still has an outstanding balance can be collected; omit it to collect that entry. Not allowed on an invoice without a schedule.
 *   page_origin?: string, // Origin of the page where you render this headless checkout, such as https://shop.example.com. Only this origin can show the checkout's gift card challenge and receive its result. It does not let the browser call the Flint API. Accepted only when surface is headless. Use HTTPS and a lowercase DNS hostname. Do not include a path, query, fragment, or default port. In test mode, localhost, names ending in .localhost, and 127.0.0.1 also work over HTTP or HTTPS.
 *   payment_return_url?: string, // Headless sessions only. Absolute HTTPS URL on your site where Flint sends the buyer after a redirect payment such as Affirm, whatever the outcome; read the session there to show the result. Required when the session offers affirm. It can't contain credentials, a query string, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts http loopback URLs. Up to 2,048 characters.
 *   redirects?: CheckoutRedirectsInput, // Where hosted checkout sends the buyer. Not allowed when surface is headless; use payment_return_url.
 *   return_resolution_id?: string, // One of the buyer's return resolutions with a buyer payment pending on its replacement order. Another buyer's resolution, or an unknown one, returns 404 RESOURCE_NOT_FOUND. An open session with the same surface is reused and returned with 200.
 *   return_url?: string, // Where the checkout sends the buyer after paying, such as the invoice's or Return's page in the customer account. Limited to 2048 characters (Unicode code points) before trimming surrounding whitespace. It must be an HTTPS address of the merchant's customer account: /{merchant_id} on Flint's account host, the merchant's active custom account domain, or the host of customer_account.merchant_account_url when the merchant hosts the account. In test mode, any URL on localhost or a loopback IP address (such as 127.0.0.1 or [::1]) is also accepted, over HTTP or HTTPS and on any port. Anything else returns 400 INVALID_REQUEST with an INVALID_VALUE detail on return_url. An alias for redirects.success_url on hosted checkout or payment_return_url on headless checkout; keep them consistent when sending both.
 *   surface?: 'hosted'|'headless', // Defaults to hosted. The same surface reuses the open checkout. A different surface replaces it only while no payment is in progress; otherwise the request returns 409 ACTION_NOT_ALLOWED with reason in_progress.
 *   type: 'invoice', // What the checkout collects payment for. return_resolution: the buyer's balance on one of their return resolutions; send return_resolution_id. invoice: what is due now on one of the buyer's invoices; send invoice_id.
 * }
 * @phpstan-type CreateMeCheckoutSessionRequest CreateMeCheckoutSessionReturnResolution|CreateMeCheckoutSessionInvoice
 * @phpstan-type ListCreditNotesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   invoice_id?: string, // Filter by the exact source invoice ID.
 *   status?: list<'issued'|'voided'>, // Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type ListDeletionRequestsParams array{
 *   status?: list<'pending_review'|'processing'|'completed'|'rejected'|'failed'>, // Only return requests in this lifecycle state. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type ListEmailChangeRequestsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CreateEmailChangeRequest array{
 *   new_email: string, // The address to change the email to. Flint emails a six-digit code to it. The local part before @ must be at most 64 octets (UTF-8 bytes).
 * }
 * @phpstan-type ConfirmEmailChangeRequest array{
 *   current_email_code?: string, // The six-digit code emailed to the current address. Required when `current_email_confirmation_required` is `true`.
 *   move_flint_wallet?: bool, // Also move cards saved with Flint from the previous email to the new email. Defaults to false. Accepted only from customer sessions that can access GET /v1/me/flint-wallet/cards: a live email-code sign-in at a Flint-hosted account. Other sessions may not send this field, even as false.
 *   new_email_code: string, // The six-digit code emailed to the new address.
 * }
 * @phpstan-type UpdateCustomerEmailPreferencesRequest array{
 *   checkout_reminders?: bool, // A reminder after leaving checkout without paying.
 *   expected_version?: int, // The `version` of the preferences you last read. The update fails with a conflict if they have changed since.
 *   shipping_updates?: bool, // Emails about shipments and deliveries, such as shipped, out for delivery, and delivered.
 * }
 * @phpstan-type ListFulfillmentEventsParams array{
 *   order_id: string, // Required buyer-owned order ID.
 *   fulfillment_id?: string, // Filter by fulfillment ID.
 *   shipment_id?: string, // Filter by shipment ID.
 *   package_id?: string, // Filter by package ID.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type ListFulfillmentsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   order_id?: string, // Filter by order ID.
 *   status?: list<'pending'|'in_progress'|'ready'|'completed'|'canceled'|'failed'|'scheduled'|'accepted'|'preparing'|'picked'|'packed'|'dispatched'|'no_show'>, // Filter by buyer-visible status. Held fulfillments match their pre-hold status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   type?: list<'shipment'|'pickup'|'local_delivery'|'digital'|'service'|'handover'>, // Filter by fulfillment type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 * }
 * @phpstan-type ListGiftCardTransactionsParams array{
 *   gift_card_id: string, // Exact gift card ID. Requires current saved access to this card.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type ListGiftCardsParams array{
 *   status?: list<'pending'|'active'|'frozen'|'closed'>, // Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type SaveMeGiftCardRequestCode array{
 *   code: string, // The gift card's code. Case, spaces and hyphens are ignored.
 *   credential_type: 'code', // The proof that the buyer can use the card: its code, or the private recipient link they received.
 *   grant_id?: string, // ID of the recipient access grant, from the path of the private recipient link.
 *   recipient_access_token?: string, // Token from the fragment of the private recipient link.
 * }
 * @phpstan-type SaveMeGiftCardRequestRecipientAccess array{
 *   code?: string, // The gift card's code. Case, spaces and hyphens are ignored.
 *   credential_type: 'recipient_access', // The proof that the buyer can use the card: its code, or the private recipient link they received.
 *   grant_id: string, // ID of the recipient access grant, from the path of the private recipient link.
 *   recipient_access_token: string, // Token from the fragment of the private recipient link.
 * }
 * @phpstan-type SaveMeGiftCardRequest SaveMeGiftCardRequestCode|SaveMeGiftCardRequestRecipientAccess
 * @phpstan-type ListInvoicesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'open'|'partially_paid'|'paid'|'voided'|'uncollectible'|'credited'>, // Filter by invoice status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   order_id?: string, // Filter by Flint order ID.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   due_date_from?: string, // Inclusive lower bound on due_date, in YYYY-MM-DD format. Compares each invoice calendar date in its timezone (UTC when absent).
 *   due_date_to?: string, // Exclusive upper bound on due_date, in YYYY-MM-DD format. Compares each invoice calendar date in its timezone (UTC when absent).
 *   is_overdue?: bool, // Filter by whether an open or partially_paid invoice has an outstanding balance after its due date ends in its timezone (UTC when absent). With a schedule, matches when any entry is overdue.
 *   has_outstanding_balance?: bool, // Filter by whether settlement_amounts.outstanding_money is greater than zero.
 *   sort_by?: 'created_at'|'updated_at'|'due_date'|'invoice_number'|'settlement_amounts.outstanding_money', // Field to sort by. Defaults to created_at; ties are broken by invoice_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 * }
 * @phpstan-type ListLicenseKeyActivationsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   license_key_id: string, // The license key whose activations to list.
 *   status?: list<'active'|'released'>, // Filter by one or more activation statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type ListLicenseKeysParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   order_id?: string, // Exact order ID, including the starting order of a subscription key.
 *   subscription_id?: string, // Exact subscription ID.
 *   status?: list<'pending'|'active'|'disabled'|'expired'>, // Filter by effective license key status. An active key past its expiry matches expired. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type ListLoyaltyAccountsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   loyalty_program_id?: string, // Exact loyalty program ID.
 * }
 * @phpstan-type CreateMeLoyaltyAccountRequest array{
 *   loyalty_program_id: string, // The Flint ID of the program.
 * }
 * @phpstan-type DeleteLoyaltyAccountParams array{
 *   expected_version?: int, // Version last read by the caller.
 * }
 * @phpstan-type ListLoyaltyProgramsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type ListLoyaltyRewardsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   loyalty_program_id?: string, // Exact loyalty program ID.
 * }
 * @phpstan-type ListLoyaltyTransactionsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   loyalty_account_id?: string, // Exact loyalty account ID.
 *   order_id?: string, // Exact order ID.
 *   transaction_type?: list<'earn'|'earn_reversal'|'redeem'|'redeem_reversal'|'adjustment'|'forfeiture'>, // Match any supplied transaction type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   origin?: list<'program'|'api'>, // Match any supplied transaction origin. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 * }
 * @phpstan-type ListOrdersParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   closed_reason?: list<'invoice_voided'|'paid'|'closed_by_merchant'|'checkout_expired'|'written_off'|'superseded'|'return_resolution_canceled'|'other'>, // Why a closed order closed. Matches orders closed for any reason given. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'open'|'closed'>, // Order status: open or closed. Selecting open and closed includes both statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   payment_status?: list<'unpaid'|'partially_paid'|'paid'>, // Filter by settled collection status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   refund_status?: list<'none'|'partially_refunded'|'refunded'>, // Filter by refund progress. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   fulfillment_status?: list<'not_fulfilled'|'partially_fulfilled'|'fulfilled'|'canceled'|'not_applicable'|'closed'>, // Filter by aggregate order fulfillment status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   order_number?: string, // Filter by merchant-visible order number.
 *   has_invoice?: bool, // Filter by whether invoice_id is set. True includes orders whose link points to a voided invoice. False includes orders without a current link, even if they have historical invoices. To find those invoices, filter the invoice list by order_id.
 *   origin?: list<'virtual_terminal'|'payment_link'|'shop'|'checkout'|'api'|'subscription'|'invoice'>, // Separate subscription renewal purchases (subscription) from orders placed through other channels. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   query?: string, // Search across order_id, order number, buyer note, and line item names. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as ord_01.
 *   subscription_id?: string, // Filter by subscription ID.
 *   subscription_delivery_changed?: bool, // Filter by whether the subscriber changed delivery after this order was paid.
 *   min_amount?: int, // Inclusive lower bound on pricing_amounts.total_money.amount. Requires currency.
 *   max_amount?: int, // Inclusive upper bound on pricing_amounts.total_money.amount. Requires currency.
 *   currency?: string, // ISO 4217 currency for min_amount and max_amount.
 *   sort_by?: 'created_at'|'updated_at'|'settlement_amounts.outstanding_money'|'pricing_amounts.total_money', // Field to sort by. Defaults to created_at; ties are broken by order_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type ListOrderActivitiesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   activity_type?: list<'created'|'dispute_opened'|'dispute_closed'|'line_item_added'|'line_item_updated'|'line_item_removed'|'discount_applied'|'discount_removed'|'tax_updated'|'requested_tip_added'|'requested_tip_updated'|'requested_tip_removed'|'charge_added'|'charge_updated'|'charge_removed'|'charge_fulfillment_updated'|'order_edited'|'payment_review_opened'|'payment_review_closed'|'order_updated'|'customer_prices_applied'|'placed_on_account'|'adjustment'|'closed'|'payment'|'payment_failed'|'refund'|'refund_failed'|'checkout_session_created'|'checkout_session_expired'|'checkout_session_invalidated'|'fulfillment_created'|'fulfillment_updated'|'fulfillment_state_changed'>, // Filter by activity type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type ListPackagesParams array{
 *   shipment_id?: string, // Optional shipment ID filter.
 *   fulfillment_id?: string, // Optional fulfillment ID filter.
 *   order_id?: string, // Optional order ID filter.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   status?: list<'created'|'packed'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'>, // Filter by package status. Values within this filter are combined with OR. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type ListPaymentIntentsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   order_id?: string, // Filter by order ID.
 *   invoice_id?: string, // Filter by invoice ID.
 *   status?: list<'requires_payment_method'|'requires_confirmation'|'requires_action'|'processing'|'requires_capture'|'canceled'|'succeeded'|'expired'>, // Filter by payment intent status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   payment_flow?: list<'checkout'|'payment_link'|'shop'|'invoice'|'subscription_initial'|'subscription_renewal'|'virtual_terminal'|'api'>, // Filter by immutable payment flow. Repeat or comma-separate values. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   min_amount?: int, // Inclusive lower bound on amount_money.amount. Requires currency.
 *   max_amount?: int, // Inclusive upper bound on amount_money.amount. Requires currency.
 *   currency?: string, // ISO 4217 currency for min_amount and max_amount.
 *   refund_status?: list<'none'|'partially_refunded'|'refunded'>, // Exact match on refund_status. Repeat keys or comma-separate values to match any selected status. Combined with dispute_status, both filters must match. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   sort_by?: 'created_at'|'updated_at'|'amount_money'|'captured_money', // Field to sort by. Defaults to created_at; ties are broken by payment_intent_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type ListPaymentMethodsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   type?: list<'card'>, // Filter by payment method type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'active'|'pending'|'expired'|'archived'|'failed'|'locked'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   usage?: list<'on_session'|'off_session'>, // Filter by usage: off_session payment methods can be charged without the buyer; on_session ones were saved by buyers for faster checkout. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 * }
 * @phpstan-type PaymentSourceCredentialStripePaymentMethod array{
 *   credential_type: 'stripe_payment_method', // Selects the credential supplied for this payment.
 *   stripe: array{
 *   payment_method: string, // A Stripe PaymentMethod your app created with createPaymentMethod. For sandbox payments, see the supported test payment methods in the [testing guide](/docs/guides/testing).
 * }, // Stripe credential collected for this payment.
 * }
 * @phpstan-type SaveMePaymentMethodRequest array{
 *   payment_source?: PaymentSourceCredentialStripePaymentMethod, // A card collected on the merchant's Stripe account. Send credential_type stripe_payment_method and the ID returned by stripe.createPaymentMethod in stripe.payment_method. Flint refuses Stripe test aliases such as pm_card_visa on this route, including in a sandbox. Omit to get Stripe.js collection configuration.
 *   return_url?: string, // HTTPS URL to return the buyer to after issuer authentication.
 *   subscription_id?: string, // The buyer's past-due subscription to attach the card to after setup succeeds. Requires payment_source. If the subscription is outside past_due at submission, Flint returns 409 ACTION_NOT_ALLOWED before saving the card. When Flint attempts attachment, it skips a canceled subscription or a confirmed card that is unavailable for renewals. It also skips attachment if the subscription's payment_method_id differs from the one recorded at submission and the new card is not already attached. Read payment_method_id to verify attachment. Starting a payment retry is a separate request.
 *   type?: 'card', // Kind of payment method to save. card is the only value and the default.
 * }
 * @phpstan-type PricePreviewLineInput array{
 *   quantity: int, // The quantity to price on this line must be a whole number because fractional quantities are not supported.
 *   variant_id: string, // Flint catalog variant ID. Gift card variants are refused.
 * }
 * @phpstan-type CreateMePricePreviewRequest array{
 *   line_items: list<PricePreviewLineInput>, // Catalog variant lines to price independently. Repeated variant IDs are allowed.
 * }
 * @phpstan-type AcceptMeQuoteRequest array{
 *   accepted_by_name: string, // Name of the person accepting.
 *   expected_quote_revision_id: string, // Revision of the quote the buyer agrees to.
 *   expected_version?: int, // Version last read by the caller.
 *   po_number?: string, // Purchase order number to print on the invoice.
 * }
 * @phpstan-type DeclineQuoteRequest array{
 *   expected_version?: int, // Version last read by the caller.
 *   message?: string, // The buyer's message. Render it as plain text.
 * }
 * @phpstan-type RequestQuoteChangesRequest array{
 *   expected_version?: int, // Version last read by the caller.
 *   message: string, // The buyer's message. Render it as plain text.
 * }
 * @phpstan-type ListRefundsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   order_id?: string, // Filter by order ID.
 *   status?: list<'pending'|'succeeded'|'partially_succeeded'|'failed'>, // Filter by refund status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   min_amount?: int, // Inclusive lower bound on amount_money.amount. Requires currency.
 *   max_amount?: int, // Inclusive upper bound on amount_money.amount. Requires currency.
 *   currency?: string, // Exact parent refund amount_money.currency filter, with or without amount bounds. Send a three-letter uppercase ISO 4217 code without surrounding whitespace. Amount bounds require currency.
 *   return_id?: string, // Filter by linked Return ID.
 *   sort_by?: 'created_at'|'updated_at'|'amount_money', // Field to sort by. Defaults to created_at; ties are broken by refund_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type ReturnEligibilityLineItemRequestInput array{
 *   fulfillment_id?: string, // ID of the fulfillment the units were delivered in.
 *   order_line_item_id: string, // ID of the order line item being returned.
 *   requested_quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   requested_resolution_type?: 'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit', // Outcome requested for this line. Eligibility checks it against the policy's allowed resolution types.
 *   return_reason_id?: string, // ID of the return reason for this line. The reason must be active.
 * }
 * @phpstan-type ReturnEligibilitySelectionAllRemainingFulfilledInput array{
 *   line_items?: list<ReturnEligibilityLineItemRequestInput>, // The lines to check or return, each naming an order line item.
 *   selection_type: 'all_remaining_fulfilled', // How the selection picks units.
 * }
 * @phpstan-type ReturnEligibilitySelectionLineItemsInput array{
 *   line_items: list<ReturnEligibilityLineItemRequestInput>, // The lines to check or return, each naming an order line item.
 *   selection_type: 'line_items', // How the selection picks units.
 * }
 * @phpstan-type ReturnEligibilitySelectionInput ReturnEligibilitySelectionAllRemainingFulfilledInput|ReturnEligibilitySelectionLineItemsInput
 * @phpstan-type CreateReturnEligibilityPreviewRequest array{
 *   include_exchange_variants?: bool, // Include eligible exchange alternatives with current catalog prices and stock.
 *   order_id: string, // ID of the Order to return items from.
 *   selection: ReturnEligibilitySelectionInput, // Which fulfilled units to check.
 * }
 * @phpstan-type ReturnResolutionLineItemInput array{
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   return_line_item_id: string, // ID of the Return line the resolution covers.
 * }
 * @phpstan-type BuyerReturnReplacementLineItemInputVariant array{
 *   bundle_id?: string, // ID of the bundle to send. Used when `type` is `bundle`.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   type: 'variant', // The catalog source of the replacement merchandise.
 *   variant_id: string, // ID of the variant to send. Used when `type` is `variant`.
 * }
 * @phpstan-type BuyerReturnReplacementLineItemInputBundle array{
 *   bundle_id: string, // ID of the bundle to send. Used when `type` is `bundle`.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   type: 'bundle', // The catalog source of the replacement merchandise.
 *   variant_id?: string, // ID of the variant to send. Used when `type` is `variant`.
 * }
 * @phpstan-type BuyerReturnReplacementLineItemInput BuyerReturnReplacementLineItemInputVariant|BuyerReturnReplacementLineItemInputBundle
 * @phpstan-type BuyerCreateReturnResolutionPreviewRequest array{
 *   line_items: list<ReturnResolutionLineItemInput>, // Return lines and quantities to cover, up to 100. Not allowed on a correction.
 *   replacement_line_items?: list<BuyerReturnReplacementLineItemInput>, // Merchandise the buyer receives instead, up to 100. Send with `exchange` or `replacement`.
 *   resolution_type: 'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit', // The proposed resolution type. For store_credit, send a nonempty line_items list and omit replacement_line_items.
 *   return_id: string, // ID of the Return the resolution is for.
 * }
 * @phpstan-type BuyerCreateReturnPreviewRequestEligibility array{
 *   eligibility: CreateReturnEligibilityPreviewRequest, // The eligibility check. Present when `mode` is `eligibility`.
 *   mode: 'eligibility', // Which preview to run.
 *   resolution?: BuyerCreateReturnResolutionPreviewRequest, // The priced resolution. Present when `mode` is `resolution`.
 * }
 * @phpstan-type BuyerCreateReturnPreviewRequestResolution array{
 *   eligibility?: CreateReturnEligibilityPreviewRequest, // The eligibility check. Present when `mode` is `eligibility`.
 *   mode: 'resolution', // Which preview to run.
 *   resolution: BuyerCreateReturnResolutionPreviewRequest, // The priced resolution. Present when `mode` is `resolution`.
 * }
 * @phpstan-type BuyerCreateReturnPreviewRequest BuyerCreateReturnPreviewRequestEligibility|BuyerCreateReturnPreviewRequestResolution
 * @phpstan-type ListReturnsParams array{
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   decision_status?: list<'pending'|'approved'|'partially_approved'|'declined'>, // Filter by decision status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   merchandise_status?: list<'not_required'|'awaiting_handoff'|'in_transit'|'partially_received'|'inspection_required'|'partially_inspected'|'inspection_review_required'|'disposition_required'|'resolved'|'exception'>, // Filter by merchandise status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   order_id?: string, // Filter by order id.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   resolution_status?: list<'not_selected'|'pending'|'partially_completed'|'requires_action'|'completed'|'failed'>, // Filter by resolution status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   return_number?: string, // Filter by return number.
 *   return_reason_id?: string, // Filter by return reason id.
 *   status?: list<'requested'|'open'|'completed'|'declined'|'canceled'>, // Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type ReturnLineItemInput array{
 *   buyer_note?: string, // Note about this line. Some return reasons require one. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   fulfillment_id?: string, // ID of the fulfillment the units were delivered in.
 *   order_line_item_id: string, // ID of the order line item being returned.
 *   requested_quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   requested_resolution_type?: 'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit', // Outcome requested for this line. Eligibility checks it against the policy's allowed resolution types.
 *   requested_variant_id?: string, // ID of one variant of the same product. Set only for an exchange request.
 *   return_reason_id: string, // ID of the return reason for this line. The reason must be active.
 * }
 * @phpstan-type BuyerCreateReturnRequest array{
 *   expected_return_ids?: list<string>, // The complete set of Return IDs you reviewed from every page of GET /v1/me/returns filtered by order_id, including canceled and declined Returns. Send [] if the list is empty. IDs can appear in any order. If the list has more than 100 Returns, omit the field to skip the check. If the set differs, Flint returns 409 VERSION_CONFLICT before creating a Return.
 *   line_items: list<ReturnLineItemInput>, // The lines to check or return, each naming an order line item.
 *   order_id: string, // ID of the Order to return items from.
 * }
 * @phpstan-type BuyerCancelReturnRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   reason?: 'buyer_request', // The buyer withdrew the Return request. Defaults to buyer_request when omitted.
 *   reason_message?: string, // Optional detail about why the buyer withdrew the Return.
 * }
 * @phpstan-type ListShipmentsParams array{
 *   order_id?: string, // Optional order ID filter.
 *   fulfillment_id?: string, // Optional fulfillment ID filter.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   return_id?: string, // Filter by linked Return ID.
 *   handed_off_after?: string|\DateTimeInterface, // Inclusive lower bound on handed_off_at.
 *   handed_off_before?: string|\DateTimeInterface, // Exclusive upper bound on handed_off_at.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   status?: list<'created'|'packed'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'>, // Filter by package-derived shipment status. Values within this filter are combined with OR. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type SubscriptionDeliveryDestinationInputCustomerAddress array{
 *   customer_address_id: string, // ID of the customer's saved address. Flint copies it, so later edits to the saved address don't change the subscription.
 *   type: 'customer_address', // Selects one of the customer's saved addresses as the destination.
 * }
 * @phpstan-type SubscriptionDeliveryDestinationInputAddress array{
 *   address: AddressInput, // Delivery address. Flint saves a copy with the subscription.
 *   type: 'address', // Selects a new address as the destination.
 * }
 * @phpstan-type SubscriptionDeliveryDestinationInput SubscriptionDeliveryDestinationInputCustomerAddress|SubscriptionDeliveryDestinationInputAddress
 * @phpstan-type CreateMeSubscriptionPreviewRequestDeliveryOptions array{
 *   destination?: SubscriptionDeliveryDestinationInput, // Address to evaluate each method against: one of the customer's saved addresses or a new address.
 *   mode: 'delivery_options', // Selects the delivery options preview.
 *   subscription_id: string, // ID of the subscription to list delivery methods for.
 * }
 * @phpstan-type DeliverySelectionRecipientRequest array{
 *   email?: string|null, // Recipient email address. Limited to 254 characters (Unicode code points), counted before surrounding whitespace is trimmed. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   name?: string|null, // Recipient name. Limited to 200 characters (Unicode code points), counted before surrounding whitespace is trimmed. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   phone?: string|null, // Recipient phone number. After surrounding whitespace is trimmed, use + followed by 7 through 15 ASCII digits, with a nonzero first digit. Limited to 16 characters (Unicode code points), counted before trimming. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it.
 * }
 * @phpstan-type SubscriptionDeliveryInput array{
 *   delivery_method_id: string, // ID of the delivery method to use. The subscription's plan must offer it.
 *   destination: SubscriptionDeliveryDestinationInput, // Where to deliver future shipments.
 *   recipient?: DeliverySelectionRecipientRequest, // Who receives the deliveries.
 *   type: 'shipment'|'local_delivery', // How the method delivers the items. Must match the method's type.
 * }
 * @phpstan-type SubscriptionQuantityChangeLineItemInput array{
 *   quantity: int, // Whole-number line quantity; fractional quantities are not supported.
 *   subscription_line_item_id: string, // The existing subscription line to change.
 * }
 * @phpstan-type SubscriptionSwapPreviewInput array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   subscription_line_item_id: string, // ID of the subscription line item to swap.
 *   variant_id: string, // ID of the variant to price in place of the line item's current variant.
 * }
 * @phpstan-type CreateMeSubscriptionPreviewRequestNextRenewal array{
 *   delivery?: SubscriptionDeliveryInput, // Proposed complete delivery preference, as accepted by subscription PATCH. Prices the next paid renewal as if this delivery were saved. A held delivery with remaining_prepaid_deliveries greater than zero is already paid: fixing it charges nothing, while this preview still prices the next paid cycle. Nothing is saved, no stock is reserved, and no rate is guaranteed. Refusals match PATCH.
 *   expected_version?: int, // Reject the quantity estimate if the subscription version has changed. Requires line_items.
 *   line_items?: list<SubscriptionQuantityChangeLineItemInput>, // Proposed quantities at the next renewal. Send line_items as in change-quantity. Omitted lines keep their quantities.
 *   mode: 'next_renewal', // Selects the next renewal preview.
 *   subscription_id: string, // ID of the subscription to preview the next renewal for.
 *   swap?: SubscriptionSwapPreviewInput, // A proposed variant swap for one line item. The preview prices the next renewal as if the swap were saved, using the same checks and current price as a buyer line item update. Nothing is saved. Can't be combined with `delivery`.
 * }
 * @phpstan-type CreateMeSubscriptionPreviewRequestPlanChange array{
 *   billing_interval?: 'daily'|'weekly'|'monthly'|'yearly', // Send with billing_interval_count to choose a target plan option. Omit both to keep the current interval if the target offers that pair, otherwise use the target plan's default interval and count.
 *   billing_interval_count?: int, // Required when billing_interval is sent; billing_interval is required when this field is sent.
 *   mode: 'plan_change', // The subscription change to preview.
 *   subscription_id: string, // The buyer's subscription to preview a plan change for.
 *   subscription_plan_id: string, // The target subscription plan.
 * }
 * @phpstan-type CreateMeSubscriptionPreviewRequestQuantityChange array{
 *   billing_starts: 'prorated_now', // When the quantity change is billed. Previews price only prorated_now; period_end changes are billed at the next renewal.
 *   expected_version?: int, // Reject the preview if the subscription version has changed. Send the same value to change-quantity.
 *   line_items: list<SubscriptionQuantityChangeLineItemInput>, // The frozen adjustable subscription line and its quantity, within min_quantity and max_quantity. Omitted lines keep their quantities.
 *   mode: 'quantity_change', // The subscription change to preview.
 *   subscription_id: string, // The buyer's subscription to preview a quantity change for.
 * }
 * @phpstan-type CreateMeSubscriptionPreviewRequest CreateMeSubscriptionPreviewRequestDeliveryOptions|CreateMeSubscriptionPreviewRequestNextRenewal|CreateMeSubscriptionPreviewRequestPlanChange|CreateMeSubscriptionPreviewRequestQuantityChange
 * @phpstan-type ListSubscriptionsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'trialing'|'active'|'paused'|'past_due'|'canceled'|'incomplete'|'scheduled'>, // Filter by subscription status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   billing_schedule_owner?: list<'flint'|'external'>, // Separate subscriptions scheduled by Flint (flint) from those whose billing dates the store supplies (external). Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   cancel_at_period_end?: bool, // When true, returns subscriptions scheduled to cancel at the end of the current period that are not yet canceled. When false, returns every other subscription.
 *   delivery_method_id?: string, // Filter by the subscription's selected delivery method.
 *   hold_reason?: list<'method_unavailable'|'destination_not_served'|'rate_unavailable'>, // Find subscriptions needing a new delivery method, address, or rate by the current delivery_hold reason. Does not match upcoming delivery issues. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   subscription_plan_id?: string, // Filter by Flint subscription plan ID.
 *   sort_by?: 'created_at'|'updated_at'|'next_billing_at', // Field to sort by. Defaults to created_at; ties are broken by subscription_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   next_billing_after?: string|\DateTimeInterface, // Inclusive lower bound on next_billing_at.
 *   next_billing_before?: string|\DateTimeInterface, // Exclusive upper bound on next_billing_at.
 *   needs_attention?: bool, // Load subscriptions needing your attention. True matches subscriptions with a delivery hold, an upcoming delivery hold, or a delivery-action-required pause, plus past_due subscriptions and active or incomplete subscriptions whose billing date passed more than 24 hours ago without payment. False is the exact complement. Other filters still apply.
 * }
 * @phpstan-type UpdateMeSubscriptionRequest array{
 *   billing_interval?: 'daily'|'weekly'|'monthly'|'yearly', // New billing interval unit. Send it with `billing_interval_count`; the pair must be one the subscription's `billing_interval_options` offer. It applies from the next renewal that has not been paid, and it is refused while a plan change is scheduled. Not accepted as null.
 *   billing_interval_count?: int, // Number of `billing_interval` units between charges, from 1 to 365. Send it with `billing_interval`. Not accepted as null.
 *   cancel_at_period_end?: false, // Send `false` to undo a scheduled cancellation. `true` isn't accepted: schedule a cancellation with POST /v1/me/subscriptions/{subscription_id}/cancel. Not accepted as null.
 *   delivery?: SubscriptionDeliveryInput, // Replaces the whole saved delivery preference. The delivery method must be one the subscription's plan offers. Not accepted as null.
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   payment_method_id?: string, // ID of the saved payment method to charge for renewals. It must belong to the subscription's customer, be active, and allow charges without the buyer present. Not accepted as null.
 *   scheduled_plan_change?: null, // Send null to cancel a scheduled plan change and keep the current plan. Omit to leave it unchanged. Schedule or replace through change-plan.
 * }
 * @phpstan-type CancelMeSubscriptionRequest array{
 *   cancel_immediately?: bool, // When true, ends the subscription now. Otherwise, schedules cancellation at trial_end_at while trialing, current_period_end_at while active, or next_retry_at while past_due, instead of that charge. An active subscription with an expired renewal delivery hold ends now. A scheduled, incomplete, or paused subscription, or a past_due subscription without next_retry_at, requires cancel_immediately: true; otherwise returns 409 ACTION_NOT_ALLOWED with reason period_end_unavailable. A buyer may cancel immediately when the store allows buyer_chooses or no scheduled cancellation time is available. Under end_of_period, a trial continues until trial_end_at.
 *   cancellation_comment?: string, // Free text about the cancellation, up to 500 characters after surrounding spaces are trimmed. Recorded in cancellation_details.comment, which only merchant credentials read.
 *   cancellation_reason_code?: 'too_expensive'|'missing_features'|'switched_service'|'unused'|'customer_service'|'too_complex'|'low_quality'|'other', // Optional. Why the subscription is being canceled. A buyer can choose a reason from customer_account.buyer_capabilities.cancellation_reasons and must omit this field if the list is empty. Merchant credentials can send any listed code. Recorded in cancellation_details.reason_code.
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 * }
 * @phpstan-type ChangeMeSubscriptionPlanRequest array{
 *   billing_interval?: 'daily'|'weekly'|'monthly'|'yearly', // Send with billing_interval_count to choose a target plan option. Omit both to keep the current interval if the target offers that pair, otherwise use the target plan's default interval and count.
 *   billing_interval_count?: int, // Required when billing_interval is sent; billing_interval is required when this field is sent.
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   subscription_plan_id: string, // The target subscription plan.
 * }
 * @phpstan-type ChangeMeSubscriptionQuantityRequest array{
 *   billing_starts: 'period_end'|'prorated_now', // period_end schedules the new quantities for the next billing boundary; prorated_now charges the difference now for an eligible digital line.
 *   expected_version?: int, // Reject the request if the subscription version has changed.
 *   line_items: list<SubscriptionQuantityChangeLineItemInput>, // The frozen adjustable subscription line and its quantity, within min_quantity and max_quantity. Omitted lines keep their quantities.
 * }
 * @phpstan-type UpdateMeSubscriptionLineItemRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   variant_id: string, // ID of the variant to swap the line to. It must be the line's own variant or one of the swap variants its plan line allows. The line keeps its quantity and is priced from the variant's catalog price for the subscription's customer.
 * }
 * @phpstan-type PauseSubscriptionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   pause_duration_cycles?: int, // Billing cycles to pause for, at least 1. Omit it to pause until the subscription is resumed. A pause with a duration resumes automatically at scheduled_resume_at. Repeating the same pause length returns the paused subscription; changing the length requires resuming first. When the store's customer_account.buyer_capabilities.pause.max_cycles is set, a buyer must send a value from 1 to that limit.
 * }
 * @phpstan-type ListSubscriptionPaymentRetriesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 * }
 * @phpstan-type CreateSubscriptionPaymentRetryParams array{
 * }
 * @phpstan-type RenewSubscriptionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 * }
 * @phpstan-type ResourceVersionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 * }
 * @phpstan-type SkipMeSubscriptionCycleRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 * }
 * @phpstan-type ListTicketsParams array{
 *   order_id?: string, // Only tickets belonging to this order. Another buyer's order returns no tickets.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 */
final class Me extends \Flint\Core\Service
{
    /**
     * Get the current buyer profile
     *
     * @throws \Flint\FlintException
     */
    public function get(): \Flint\Model\BuyerCustomer
    {
        return $this->api->call('GET /v1/me', [], null, null);
    }

    /**
     * Update the current buyer profile
     *
     * @param UpdateMeRequest $params
     * @throws \Flint\FlintException
     */
    public function update(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\BuyerCustomer
    {
        return $this->api->call('PATCH /v1/me', [], $params, $idempotencyKey);
    }

    /**
     * List the current buyer's addresses
     *
     * @param ListAddressesParams $params
     * @return \Flint\Page<\Flint\Model\CustomerAddress>
     * @throws \Flint\FlintException
     */
    public function listAddresses(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/addresses', [], $params, null);
    }

    /**
     * Create an address for the current buyer
     *
     * @param CreateCustomerAddressRequest $params
     * @throws \Flint\FlintException
     */
    public function createAddress(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerAddress
    {
        return $this->api->call('POST /v1/me/addresses', [], $params, $idempotencyKey);
    }

    /**
     * Delete one of the current buyer's addresses
     *
     * @param DeleteAddressParams $params
     * @throws \Flint\FlintException
     */
    public function deleteAddress(string $customerAddressId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\CustomerAddress
    {
        return $this->api->call('DELETE /v1/me/addresses/{customer_address_id}', [$customerAddressId], $params, $idempotencyKey);
    }

    /**
     * Get one of the current buyer's addresses
     *
     * @throws \Flint\FlintException
     */
    public function getAddress(string $customerAddressId): \Flint\Model\CustomerAddress
    {
        return $this->api->call('GET /v1/me/addresses/{customer_address_id}', [$customerAddressId], null, null);
    }

    /**
     * Update one of the current buyer's addresses
     *
     * @param UpdateCustomerAddressRequest $params
     * @throws \Flint\FlintException
     */
    public function updateAddress(string $customerAddressId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerAddress
    {
        return $this->api->call('PATCH /v1/me/addresses/{customer_address_id}', [$customerAddressId], $params, $idempotencyKey);
    }

    /**
     * Create a checkout session for the current buyer
     *
     * @param CreateMeCheckoutSessionRequest $params
     * @throws \Flint\FlintException
     */
    public function createCheckoutSession(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\BuyerCheckoutSessionLaunch
    {
        return $this->api->call('POST /v1/me/checkout-sessions', [], $params, $idempotencyKey);
    }

    /**
     * List credit notes for one of the current buyer's invoices
     *
     * @param ListCreditNotesParams $params
     * @return \Flint\Page<\Flint\Model\BuyerCreditNote>
     * @throws \Flint\FlintException
     */
    public function listCreditNotes(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/credit-notes', [], $params, null);
    }

    /**
     * Get a credit note for one of the current buyer's invoices
     *
     * @throws \Flint\FlintException
     */
    public function getCreditNote(string $creditNoteId): \Flint\Model\BuyerCreditNote
    {
        return $this->api->call('GET /v1/me/credit-notes/{credit_note_id}', [$creditNoteId], null, null);
    }

    /**
     * Download a credit note for one of the current buyer's invoices
     *
     * @throws \Flint\FlintException
     */
    public function getCreditNotePDF(string $creditNoteId): \Flint\Download
    {
        return $this->api->call('GET /v1/me/credit-notes/{credit_note_id}/pdf', [$creditNoteId], null, null);
    }

    /**
     * List the current buyer's deletion requests
     *
     * @param ListDeletionRequestsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerCustomerDeletionRequest>
     * @throws \Flint\FlintException
     */
    public function listDeletionRequests(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/deletion-requests', [], $params, null);
    }

    /**
     * Request deletion of the current buyer's account
     *
     * @throws \Flint\FlintException
     */
    public function createDeletionRequest(?string $idempotencyKey = null): \Flint\Model\BuyerCustomerDeletionRequest
    {
        return $this->api->call('POST /v1/me/deletion-requests', [], null, $idempotencyKey);
    }

    /**
     * Get the current buyer's deletion request
     *
     * @throws \Flint\FlintException
     */
    public function getDeletionRequest(string $customerDeletionRequestId): \Flint\Model\BuyerCustomerDeletionRequest
    {
        return $this->api->call('GET /v1/me/deletion-requests/{customer_deletion_request_id}', [$customerDeletionRequestId], null, null);
    }

    /**
     * List pending email changes
     *
     * @param ListEmailChangeRequestsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerEmailChangeRequest>
     * @throws \Flint\FlintException
     */
    public function listEmailChangeRequests(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/email-change-requests', [], $params, null);
    }

    /**
     * Request an email change
     *
     * @param CreateEmailChangeRequest $params
     * @throws \Flint\FlintException
     */
    public function createEmailChangeRequest(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\BuyerEmailChangeRequest
    {
        return $this->api->call('POST /v1/me/email-change-requests', [], $params, $idempotencyKey);
    }

    /**
     * Get an email change request
     *
     * @throws \Flint\FlintException
     */
    public function getEmailChangeRequest(string $emailChangeRequestId): \Flint\Model\BuyerEmailChangeRequest
    {
        return $this->api->call('GET /v1/me/email-change-requests/{email_change_request_id}', [$emailChangeRequestId], null, null);
    }

    /**
     * Confirm an email change
     *
     * @param ConfirmEmailChangeRequest $params
     * @throws \Flint\FlintException
     */
    public function confirmEmailChangeRequest(string $emailChangeRequestId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\BuyerEmailChangeRequest
    {
        return $this->api->call('POST /v1/me/email-change-requests/{email_change_request_id}/confirm', [$emailChangeRequestId], $params, $idempotencyKey);
    }

    /**
     * Get the current buyer's email preferences
     *
     * @throws \Flint\FlintException
     */
    public function getEmailPreferences(): \Flint\Model\CustomerEmailPreferences
    {
        return $this->api->call('GET /v1/me/email-preferences', [], null, null);
    }

    /**
     * Update the current buyer's email preferences
     *
     * @param UpdateCustomerEmailPreferencesRequest $params
     * @throws \Flint\FlintException
     */
    public function updateEmailPreferences(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CustomerEmailPreferences
    {
        return $this->api->call('PATCH /v1/me/email-preferences', [], $params, $idempotencyKey);
    }

    /**
     * List cards saved with Flint for this store
     *
     * @return \Flint\Page<\Flint\Model\BuyerFlintWalletCard>
     * @throws \Flint\FlintException
     */
    public function listFlintWalletCards(): \Flint\Page
    {
        return $this->api->call('GET /v1/me/flint-wallet/cards', [], null, null);
    }

    /**
     * Set up a Flint wallet card at this store
     *
     * @throws \Flint\FlintException
     */
    public function createFlintWalletStoreSetup(string $flintWalletCardId, ?string $idempotencyKey = null): \Flint\Model\BuyerFlintWalletStoreSetup
    {
        return $this->api->call('POST /v1/me/flint-wallet/cards/{flint_wallet_card_id}/store-setups', [$flintWalletCardId], null, $idempotencyKey);
    }

    /**
     * List the current buyer's fulfillment events
     *
     * @param ListFulfillmentEventsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerFulfillmentEvent>
     * @throws \Flint\FlintException
     */
    public function listFulfillmentEvents(#[\SensitiveParameter] array $params): \Flint\Page
    {
        return $this->api->call('GET /v1/me/fulfillment-events', [], $params, null);
    }

    /**
     * List the current buyer's fulfillments
     *
     * @param ListFulfillmentsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerFulfillment>
     * @throws \Flint\FlintException
     */
    public function listFulfillments(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/fulfillments', [], $params, null);
    }

    /**
     * Get one of the current buyer's fulfillments
     *
     * @throws \Flint\FlintException
     */
    public function getFulfillment(string $fulfillmentId): \Flint\Model\BuyerFulfillment
    {
        return $this->api->call('GET /v1/me/fulfillments/{fulfillment_id}', [$fulfillmentId], null, null);
    }

    /**
     * List a gift card's balance history
     *
     * @param ListGiftCardTransactionsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerGiftCardTransaction>
     * @throws \Flint\FlintException
     */
    public function listGiftCardTransactions(#[\SensitiveParameter] array $params): \Flint\Page
    {
        return $this->api->call('GET /v1/me/gift-card-transactions', [], $params, null);
    }

    /**
     * List your gift cards
     *
     * @param ListGiftCardsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerGiftCard>
     * @throws \Flint\FlintException
     */
    public function listGiftCards(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/gift-cards', [], $params, null);
    }

    /**
     * Save a gift card to your account
     *
     * @param SaveMeGiftCardRequest $params
     * @throws \Flint\FlintException
     */
    public function saveGiftCard(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\BuyerGiftCard
    {
        return $this->api->call('POST /v1/me/gift-cards', [], $params, $idempotencyKey);
    }

    /**
     * Remove a saved gift card
     *
     * @throws \Flint\FlintException
     */
    public function removeGiftCard(string $giftCardId, ?string $idempotencyKey = null): \Flint\Model\BuyerGiftCard
    {
        return $this->api->call('DELETE /v1/me/gift-cards/{gift_card_id}', [$giftCardId], null, $idempotencyKey);
    }

    /**
     * Get a gift card
     *
     * @throws \Flint\FlintException
     */
    public function getGiftCard(string $giftCardId): \Flint\Model\BuyerGiftCard
    {
        return $this->api->call('GET /v1/me/gift-cards/{gift_card_id}', [$giftCardId], null, null);
    }

    /**
     * List the current buyer's invoices
     *
     * @param ListInvoicesParams $params
     * @return \Flint\Page<\Flint\Model\BuyerInvoice>
     * @throws \Flint\FlintException
     */
    public function listInvoices(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/invoices', [], $params, null);
    }

    /**
     * Get one of the current buyer's invoices
     *
     * @throws \Flint\FlintException
     */
    public function getInvoice(string $invoiceId): \Flint\Model\BuyerInvoice
    {
        return $this->api->call('GET /v1/me/invoices/{invoice_id}', [$invoiceId], null, null);
    }

    /**
     * Download one of the current buyer's invoices
     *
     * @throws \Flint\FlintException
     */
    public function getInvoicePDF(string $invoiceId): \Flint\Download
    {
        return $this->api->call('GET /v1/me/invoices/{invoice_id}/pdf', [$invoiceId], null, null);
    }

    /**
     * List the buyer's license key activations
     *
     * @param ListLicenseKeyActivationsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerLicenseKeyActivation>
     * @throws \Flint\FlintException
     */
    public function listLicenseKeyActivations(#[\SensitiveParameter] array $params): \Flint\Page
    {
        return $this->api->call('GET /v1/me/license-key-activations', [], $params, null);
    }

    /**
     * Release the buyer's license key activation
     *
     * @throws \Flint\FlintException
     */
    public function releaseLicenseKeyActivation(string $licenseKeyActivationId, ?string $idempotencyKey = null): \Flint\Model\BuyerLicenseKeyActivation
    {
        return $this->api->call('POST /v1/me/license-key-activations/{license_key_activation_id}/release', [$licenseKeyActivationId], null, $idempotencyKey);
    }

    /**
     * List the buyer's license keys
     *
     * @param ListLicenseKeysParams $params
     * @return \Flint\Page<\Flint\Model\BuyerLicenseKey>
     * @throws \Flint\FlintException
     */
    public function listLicenseKeys(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/license-keys', [], $params, null);
    }

    /**
     * Resend the buyer's license key email
     *
     * @throws \Flint\FlintException
     */
    public function resendLicenseKey(string $licenseKeyId, ?string $idempotencyKey = null): \Flint\Model\BuyerLicenseKey
    {
        return $this->api->call('POST /v1/me/license-keys/{license_key_id}/resend', [$licenseKeyId], null, $idempotencyKey);
    }

    /**
     * List the buyer's loyalty accounts
     *
     * @param ListLoyaltyAccountsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerLoyaltyAccount>
     * @throws \Flint\FlintException
     */
    public function listLoyaltyAccounts(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/loyalty-accounts', [], $params, null);
    }

    /**
     * Join a loyalty program
     *
     * @param CreateMeLoyaltyAccountRequest $params
     * @throws \Flint\FlintException
     */
    public function createLoyaltyAccount(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\BuyerLoyaltyAccount
    {
        return $this->api->call('POST /v1/me/loyalty-accounts', [], $params, $idempotencyKey);
    }

    /**
     * Leave a loyalty program
     *
     * @param DeleteLoyaltyAccountParams $params
     * @throws \Flint\FlintException
     */
    public function deleteLoyaltyAccount(string $loyaltyAccountId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\BuyerLoyaltyAccount
    {
        return $this->api->call('DELETE /v1/me/loyalty-accounts/{loyalty_account_id}', [$loyaltyAccountId], $params, $idempotencyKey);
    }

    /**
     * List loyalty programs
     *
     * @param ListLoyaltyProgramsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerLoyaltyProgram>
     * @throws \Flint\FlintException
     */
    public function listLoyaltyPrograms(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/loyalty-programs', [], $params, null);
    }

    /**
     * List active loyalty rewards
     *
     * @param ListLoyaltyRewardsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerLoyaltyReward>
     * @throws \Flint\FlintException
     */
    public function listLoyaltyRewards(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/loyalty-rewards', [], $params, null);
    }

    /**
     * List the buyer's loyalty transactions
     *
     * @param ListLoyaltyTransactionsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerLoyaltyTransaction>
     * @throws \Flint\FlintException
     */
    public function listLoyaltyTransactions(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/loyalty-transactions', [], $params, null);
    }

    /**
     * List the current buyer's orders
     *
     * @param ListOrdersParams $params
     * @return \Flint\Page<\Flint\Model\BuyerOrder>
     * @throws \Flint\FlintException
     */
    public function listOrders(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/orders', [], $params, null);
    }

    /**
     * Get one of the current buyer's orders
     *
     * @throws \Flint\FlintException
     */
    public function getOrder(string $orderId): \Flint\Model\BuyerOrder
    {
        return $this->api->call('GET /v1/me/orders/{order_id}', [$orderId], null, null);
    }

    /**
     * List activity for one of the current buyer's orders
     *
     * @param ListOrderActivitiesParams $params
     * @return \Flint\Page<\Flint\Model\OrderActivity>
     * @throws \Flint\FlintException
     */
    public function listOrderActivities(string $orderId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/orders/{order_id}/activities', [$orderId], $params, null);
    }

    /**
     * Download order receipt PDF
     *
     * @throws \Flint\FlintException
     */
    public function getOrderReceiptPDF(string $orderId): \Flint\Download
    {
        return $this->api->call('GET /v1/me/orders/{order_id}/receipt-pdf', [$orderId], null, null);
    }

    /**
     * Send a receipt for one of the current buyer's orders
     *
     * @throws \Flint\FlintException
     */
    public function sendOrderReceipt(string $orderId, ?string $idempotencyKey = null): \Flint\Model\BuyerOrder
    {
        return $this->api->call('POST /v1/me/orders/{order_id}/send-receipt', [$orderId], null, $idempotencyKey);
    }

    /**
     * List the current buyer's packages
     *
     * @param ListPackagesParams $params
     * @return \Flint\Page<\Flint\Model\BuyerPackage>
     * @throws \Flint\FlintException
     */
    public function listPackages(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/packages', [], $params, null);
    }

    /**
     * Get one of the current buyer's packages
     *
     * @throws \Flint\FlintException
     */
    public function getPackage(string $packageId): \Flint\Model\BuyerPackage
    {
        return $this->api->call('GET /v1/me/packages/{package_id}', [$packageId], null, null);
    }

    /**
     * List the current buyer's payments
     *
     * @param ListPaymentIntentsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerPaymentIntent>
     * @throws \Flint\FlintException
     */
    public function listPaymentIntents(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/payment-intents', [], $params, null);
    }

    /**
     * Get one of the current buyer's payments
     *
     * @throws \Flint\FlintException
     */
    public function getPaymentIntent(string $paymentIntentId): \Flint\Model\BuyerPaymentIntent
    {
        return $this->api->call('GET /v1/me/payment-intents/{payment_intent_id}', [$paymentIntentId], null, null);
    }

    /**
     * List the current buyer's payment methods
     *
     * @param ListPaymentMethodsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerPaymentMethod>
     * @throws \Flint\FlintException
     */
    public function listPaymentMethods(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/payment-methods', [], $params, null);
    }

    /**
     * Create a payment method for the current buyer
     *
     * @param SaveMePaymentMethodRequest $params
     * @throws \Flint\FlintException
     */
    public function createPaymentMethod(#[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\BuyerPaymentMethodWithSetup
    {
        return $this->api->call('POST /v1/me/payment-methods', [], func_num_args() > 0 ? $params : null, $idempotencyKey);
    }

    /**
     * Delete one of the current buyer's payment methods
     *
     * @throws \Flint\FlintException
     */
    public function deletePaymentMethod(string $paymentMethodId, ?string $idempotencyKey = null): \Flint\Model\BuyerPaymentMethod
    {
        return $this->api->call('DELETE /v1/me/payment-methods/{payment_method_id}', [$paymentMethodId], null, $idempotencyKey);
    }

    /**
     * Get one of the current buyer's payment methods
     *
     * @throws \Flint\FlintException
     */
    public function getPaymentMethod(string $paymentMethodId): \Flint\Model\BuyerPaymentMethod
    {
        return $this->api->call('GET /v1/me/payment-methods/{payment_method_id}', [$paymentMethodId], null, null);
    }

    /**
     * Preview catalog prices for the current buyer
     *
     * @param CreateMePricePreviewRequest $params
     * @throws \Flint\FlintException
     */
    public function createPricePreview(#[\SensitiveParameter] array $params): \Flint\Model\BuyerPricePreview
    {
        return $this->api->call('POST /v1/me/price-previews', [], $params, null);
    }

    /**
     * Read the quote sent to the buyer
     *
     * @throws \Flint\FlintException
     */
    public function getQuote(string $quoteId): \Flint\Model\BuyerQuote
    {
        return $this->api->call('GET /v1/me/quotes/{quote_id}', [$quoteId], null, null);
    }

    /**
     * Accept a quote and issue its invoice
     *
     * @param AcceptMeQuoteRequest $params
     * @throws \Flint\FlintException
     */
    public function acceptQuote(string $quoteId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\AcceptMeQuoteResult
    {
        return $this->api->call('POST /v1/me/quotes/{quote_id}/accept', [$quoteId], $params, $idempotencyKey);
    }

    /**
     * Decline a quote
     *
     * @param DeclineQuoteRequest $params
     * @throws \Flint\FlintException
     */
    public function declineQuote(string $quoteId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\BuyerQuote
    {
        return $this->api->call('POST /v1/me/quotes/{quote_id}/decline', [$quoteId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Download quote PDF
     *
     * @throws \Flint\FlintException
     */
    public function getQuotePDF(string $quoteId): \Flint\Download
    {
        return $this->api->call('GET /v1/me/quotes/{quote_id}/pdf', [$quoteId], null, null);
    }

    /**
     * Ask for a change to a quote
     *
     * @param RequestQuoteChangesRequest $params
     * @throws \Flint\FlintException
     */
    public function requestQuoteChanges(string $quoteId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\BuyerQuote
    {
        return $this->api->call('POST /v1/me/quotes/{quote_id}/request-changes', [$quoteId], $params, $idempotencyKey);
    }

    /**
     * List the current buyer's refunds
     *
     * @param ListRefundsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerRefund>
     * @throws \Flint\FlintException
     */
    public function listRefunds(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/refunds', [], $params, null);
    }

    /**
     * Get one of the current buyer's refunds
     *
     * @throws \Flint\FlintException
     */
    public function getRefund(string $refundId): \Flint\Model\BuyerRefund
    {
        return $this->api->call('GET /v1/me/refunds/{refund_id}', [$refundId], null, null);
    }

    /**
     * List the current buyer's remembered buyers
     *
     * @return \Flint\Page<\Flint\Model\BuyerRememberedBuyer>
     * @throws \Flint\FlintException
     */
    public function listRememberedBuyers(): \Flint\Page
    {
        return $this->api->call('GET /v1/me/remembered-buyers', [], null, null);
    }

    /**
     * Forget one of the current buyer's remembered buyers
     *
     * @throws \Flint\FlintException
     */
    public function revokeRememberedBuyer(string $rememberedBuyerId, ?string $idempotencyKey = null): \Flint\Model\BuyerRememberedBuyer
    {
        return $this->api->call('POST /v1/me/remembered-buyers/{remembered_buyer_id}/revoke', [$rememberedBuyerId], null, $idempotencyKey);
    }

    /**
     * Preview Return eligibility or resolution amounts for the current buyer
     *
     * @param BuyerCreateReturnPreviewRequest $params
     * @return \Flint\Model\BuyerReturnPreviewEligibility|\Flint\Model\BuyerReturnPreviewResolution
     * @throws \Flint\FlintException
     */
    public function createReturnPreview(#[\SensitiveParameter] array $params): \Flint\FlintObject
    {
        return $this->api->call('POST /v1/me/return-previews', [], $params, null);
    }

    /**
     * Get one of the current buyer's Return resolutions
     *
     * @throws \Flint\FlintException
     */
    public function getReturnResolution(string $returnResolutionId): \Flint\Model\BuyerReturnResolution
    {
        return $this->api->call('GET /v1/me/return-resolutions/{return_resolution_id}', [$returnResolutionId], null, null);
    }

    /**
     * List the current buyer's Returns
     *
     * @param ListReturnsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerReturn>
     * @throws \Flint\FlintException
     */
    public function listReturns(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/returns', [], $params, null);
    }

    /**
     * Create a Return for the current buyer
     *
     * @param BuyerCreateReturnRequest $params
     * @throws \Flint\FlintException
     */
    public function createReturn(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\BuyerReturn
    {
        return $this->api->call('POST /v1/me/returns', [], $params, $idempotencyKey);
    }

    /**
     * Get one of the current buyer's Returns
     *
     * @throws \Flint\FlintException
     */
    public function getReturn(string $returnId): \Flint\Model\BuyerReturn
    {
        return $this->api->call('GET /v1/me/returns/{return_id}', [$returnId], null, null);
    }

    /**
     * Cancel one of the current buyer's Returns
     *
     * @param BuyerCancelReturnRequest $params
     * @throws \Flint\FlintException
     */
    public function cancelReturn(string $returnId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\BuyerReturn
    {
        return $this->api->call('POST /v1/me/returns/{return_id}/cancel', [$returnId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Revoke the current customer session
     *
     * @throws \Flint\FlintException
     */
    public function revokeSession(?string $idempotencyKey = null): \Flint\Model\BuyerCustomerSession
    {
        return $this->api->call('POST /v1/me/session/revoke', [], null, $idempotencyKey);
    }

    /**
     * List the current buyer's shipments
     *
     * @param ListShipmentsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerShipment>
     * @throws \Flint\FlintException
     */
    public function listShipments(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/shipments', [], $params, null);
    }

    /**
     * Get one of the current buyer's shipments
     *
     * @throws \Flint\FlintException
     */
    public function getShipment(string $shipmentId): \Flint\Model\BuyerShipment
    {
        return $this->api->call('GET /v1/me/shipments/{shipment_id}', [$shipmentId], null, null);
    }

    /**
     * Preview subscription
     *
     * @param CreateMeSubscriptionPreviewRequest $params
     * @return \Flint\Model\BuyerSubscriptionPreview|\Flint\Model\SubscriptionRenewalPreview|\Flint\Model\SubscriptionPlanChangePreview|\Flint\Model\SubscriptionQuantityChangePreview
     * @throws \Flint\FlintException
     */
    public function createSubscriptionPreview(#[\SensitiveParameter] array $params): \Flint\FlintObject
    {
        return $this->api->call('POST /v1/me/subscription-previews', [], $params, null);
    }

    /**
     * List the current buyer's subscriptions
     *
     * @param ListSubscriptionsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerSubscription>
     * @throws \Flint\FlintException
     */
    public function listSubscriptions(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/subscriptions', [], $params, null);
    }

    /**
     * Get one of the current buyer's subscriptions
     *
     * @throws \Flint\FlintException
     */
    public function getSubscription(string $subscriptionId): \Flint\Model\BuyerSubscription
    {
        return $this->api->call('GET /v1/me/subscriptions/{subscription_id}', [$subscriptionId], null, null);
    }

    /**
     * Update subscription
     *
     * @param UpdateMeSubscriptionRequest $params
     * @throws \Flint\FlintException
     */
    public function updateSubscription(string $subscriptionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\BuyerSubscription
    {
        return $this->api->call('PATCH /v1/me/subscriptions/{subscription_id}', [$subscriptionId], $params, $idempotencyKey);
    }

    /**
     * Cancel one of the current buyer's subscriptions
     *
     * @param CancelMeSubscriptionRequest $params
     * @throws \Flint\FlintException
     */
    public function cancelSubscription(string $subscriptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\BuyerSubscription
    {
        return $this->api->call('POST /v1/me/subscriptions/{subscription_id}/cancel', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Change subscription plan
     *
     * @param ChangeMeSubscriptionPlanRequest $params
     * @throws \Flint\FlintException
     */
    public function changeSubscriptionPlan(string $subscriptionId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\BuyerSubscriptionPlanChangeResult
    {
        return $this->api->call('POST /v1/me/subscriptions/{subscription_id}/change-plan', [$subscriptionId], $params, $idempotencyKey);
    }

    /**
     * Change subscription quantity
     *
     * @param ChangeMeSubscriptionQuantityRequest $params
     * @throws \Flint\FlintException
     */
    public function changeSubscriptionQuantity(string $subscriptionId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\BuyerSubscriptionQuantityChangeResult
    {
        return $this->api->call('POST /v1/me/subscriptions/{subscription_id}/change-quantity', [$subscriptionId], $params, $idempotencyKey);
    }

    /**
     * Swap subscription variant
     *
     * @param UpdateMeSubscriptionLineItemRequest $params
     * @throws \Flint\FlintException
     */
    public function updateSubscriptionLineItem(string $subscriptionId, string $subscriptionLineItemId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\BuyerSubscription
    {
        return $this->api->call('PATCH /v1/me/subscriptions/{subscription_id}/line-items/{subscription_line_item_id}', [$subscriptionId, $subscriptionLineItemId], $params, $idempotencyKey);
    }

    /**
     * Pause one of the current buyer's subscriptions
     *
     * @param PauseSubscriptionRequest $params
     * @throws \Flint\FlintException
     */
    public function pauseSubscription(string $subscriptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\BuyerSubscription
    {
        return $this->api->call('POST /v1/me/subscriptions/{subscription_id}/pause', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List payment retries for one of the current buyer's subscriptions
     *
     * @param ListSubscriptionPaymentRetriesParams $params
     * @return \Flint\Page<\Flint\Model\BuyerSubscriptionPaymentRetry>
     * @throws \Flint\FlintException
     */
    public function listSubscriptionPaymentRetries(string $subscriptionId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/subscriptions/{subscription_id}/payment-retries', [$subscriptionId], $params, null);
    }

    /**
     * Retry the failed payment on one of the current buyer's subscriptions
     *
     * @param CreateSubscriptionPaymentRetryParams $params
     * @throws \Flint\FlintException
     */
    public function createSubscriptionPaymentRetry(string $subscriptionId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\BuyerSubscriptionPaymentRetry
    {
        return $this->api->call('POST /v1/me/subscriptions/{subscription_id}/payment-retries', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Get a payment retry for one of the current buyer's subscriptions
     *
     * @throws \Flint\FlintException
     */
    public function getSubscriptionPaymentRetry(string $subscriptionId, string $subscriptionPaymentRetryId): \Flint\Model\BuyerSubscriptionPaymentRetryRead
    {
        return $this->api->call('GET /v1/me/subscriptions/{subscription_id}/payment-retries/{subscription_payment_retry_id}', [$subscriptionId, $subscriptionPaymentRetryId], null, null);
    }

    /**
     * Renew subscription now
     *
     * @param RenewSubscriptionRequest $params
     * @throws \Flint\FlintException
     */
    public function renewSubscription(string $subscriptionId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\BuyerSubscriptionRenewalResult
    {
        return $this->api->call('POST /v1/me/subscriptions/{subscription_id}/renew', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Resume one of the current buyer's subscriptions
     *
     * @param ResourceVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function resumeSubscription(string $subscriptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\BuyerSubscription
    {
        return $this->api->call('POST /v1/me/subscriptions/{subscription_id}/resume', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Skip subscription cycle
     *
     * @param SkipMeSubscriptionCycleRequest $params
     * @throws \Flint\FlintException
     */
    public function skipSubscriptionCycle(string $subscriptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\BuyerSubscription
    {
        return $this->api->call('POST /v1/me/subscriptions/{subscription_id}/skip-cycle', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List the current buyer's tickets
     *
     * @param ListTicketsParams $params
     * @return \Flint\Page<\Flint\Model\BuyerTicket>
     * @throws \Flint\FlintException
     */
    public function listTickets(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/me/tickets', [], $params, null);
    }
}
