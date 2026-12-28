<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   order_id?: string, // Filter by order ID.
 *   customer_id?: string, // Filter by customer ID.
 *   email?: string, // Filter to payment intents whose receipt_email or linked customer's email equals this address, ignoring case and any whitespace stored around it, with accents preserved. Requires one bare email address without surrounding whitespace.
 *   invoice_id?: string, // Filter by invoice ID.
 *   is_action_required?: bool, // Filter by whether the merchant must capture the payment or respond to a dispute. A dispute requires action when its status is needs_response or inquiry_needs_response, evidence responses are allowed, and its deadline is absent or has not passed. Omit to include both groups.
 *   has_failed_attempts?: bool, // Match any historical failed attempt, including successful retries. Combine with status=requires_payment_method for payments still awaiting another method. Merchant credentials only.
 *   payment_link_id?: string, // Match payments from a checkout session created by this payment link. Merchant credentials only.
 *   shop_id?: string, // Match payments for this shop. Merchant credentials only.
 *   failure_code?: string, // One exact failed_attempts[].failure_code value, such as incorrect_cvc. Evidence filters match the same failed attempt. Merchant credentials only.
 *   card_fingerprint?: string, // Exact merchant/environment risk-list card fingerprint on a failed attempt. Merchant credentials only.
 *   buyer_ip_address?: string, // Exact canonical IP on a failed attempt. Merchant credentials only.
 *   card_last4?: string, // Exact match on payment_source.card.last4 or a failed attempt snapshot. Send exactly four digits. Payments without a card never match. Combined with card_brand or any other filter, all filters must match.
 *   card_brand?: list<'visa'|'mastercard'|'amex'|'discover'|'diners'|'jcb'|'unionpay'>, // Exact match on payment_source.card.brand or a failed attempt snapshot. Accepts visa, mastercard, amex, discover, diners, jcb, and unionpay. Repeat keys or comma-separate values to match any selected brand. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'requires_payment_method'|'requires_confirmation'|'requires_action'|'processing'|'requires_capture'|'canceled'|'succeeded'|'expired'>, // Filter by payment intent status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   risk_level?: list<'normal'|'elevated'|'highest'|'not_assessed'>, // Filter by the latest completed risk assessment. Repeat or comma-separate values. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   payment_flow?: list<'checkout'|'payment_link'|'shop'|'invoice'|'subscription_initial'|'subscription_renewal'|'virtual_terminal'|'api'>, // Filter by immutable payment flow. Repeat or comma-separate values. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   return_id?: string, // Filter by linked Return ID.
 *   return_resolution_id?: string, // Filter by linked ReturnResolution ID.
 *   query?: string, // Search across payment_intent_id, external_reference_id, and receipt_email. With customer read access (`customers.read` for API credentials), the query also matches the linked customer’s name. Use email or customer_id to filter by the linked customer’s email or ID. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as pi_01.
 *   min_amount?: int, // Inclusive lower bound on amount_money.amount. Requires currency.
 *   max_amount?: int, // Inclusive upper bound on amount_money.amount. Requires currency.
 *   currency?: string, // Exact amount_money.currency filter, with or without amount bounds. Send a three-letter uppercase ISO 4217 code without surrounding whitespace. Amount bounds require currency.
 *   refund_status?: list<'none'|'partially_refunded'|'refunded'>, // Exact match on refund_status. Repeat keys or comma-separate values to match any selected status. Combined with dispute_status, both filters must match. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   dispute_status?: list<'none'|'inquiry_needs_response'|'inquiry_under_review'|'inquiry_closed'|'needs_response'|'under_review'|'won'|'lost'|'prevented'|'other'>, // Exact match on dispute_status. Repeat keys or comma-separate values to match any selected status. Combined with refund_status, both filters must match. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   sort_by?: 'created_at'|'updated_at'|'amount_money'|'captured_money', // Field to sort by. Defaults to created_at; ties are broken by payment_intent_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   captured_after?: string|\DateTimeInterface, // Inclusive lower bound on captured_at.
 *   captured_before?: string|\DateTimeInterface, // Exclusive upper bound on captured_at.
 *   expand?: list<'customer'|'invoice'|'order'>, // Include related objects in the response. Supported expansions: customer, invoice, order. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type OrderPaymentSourceCardSelection array{
 *   digital_wallets?: list<string>, // Digital wallets to offer with card: apple_pay, google_pay, or both. Omit it or send an empty list to offer card alone.
 * }
 * @phpstan-type OrderPaymentSourceSelection array{
 *   card?: OrderPaymentSourceCardSelection, // Offer the card payment source. Its `digital_wallets` add Apple Pay or Google Pay to it.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type PlatformFeeInput array{
 *   amount_money: Money, // The fee, at least 1 minor unit, in the payment's currency. A fixed amount: compute any percentage yourself. Omit platform_fee when creating a payment without a fee.
 * }
 * @phpstan-type PaymentSplitInput array{
 *   amount_money: Money, // Seller's share above zero, in the payment's currency.
 *   description?: string, // Description shown to the seller, 1 to 500 characters.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Shown to the seller. Exact, case-sensitive matching. Must contain 1 to 255 characters (Unicode code points).
 *   partner_app_install_id: string, // Seller install of the collecting merchant's partner app. At most one split per install.
 * }
 * @phpstan-type CreatePaymentIntentRequest array{
 *   amount_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Amount to request from the buyer, including any standalone tip_money. Required for standalone payments. On an order, uses the order currency and defaults to its remaining balance; the amount cannot exceed 99999999 minor units, and existing automatic tax rules apply. With capture_method manual, this is the hold amount, and you can capture less later.
 *   capture_method?: 'automatic'|'manual', // automatic collects the payment when it is confirmed. manual places a hold at confirmation that you capture or cancel later. Defaults to automatic.
 *   customer_id?: string, // Customer to link to this payment intent.
 *   expected_order_version?: int, // Optional order version from the last order read. Accepted only with order_id; the create fails with VERSION_CONFLICT if the order changed.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id?: string, // Order that owns this immutable payment leg. Omit it to create a standalone payment. With order_id, the order supplies customer, receipt, tip and bank-debit purpose; those standalone fields are not accepted.
 *   payment_options?: list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|'card_present'>, // Payment options the buyer can use. Required for a standalone payment. On an order, omission uses the order source defaults. Name at least one when supplied. card_present must be the only option; confirm it with a reader credential. payment_return_url is not accepted with card_present.
 *   payment_return_url?: string, // Where Flint sends the buyer after a redirect or authentication step, adding only payment_intent_id for a payment, or payment_method_id for a setup. The completion message uses type flint.payment_action.completed and exactly that one subject key. Without it, the step ends on a Flint page that tells the parent or opener the step completed. Accepts an absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript, data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a checkout credential on order pay, omit payment_return_url; checkout sessions use their own configured return URL. Required when payment_options includes affirm and no checkout session collects the payment. Not accepted with card_present.
 *   payment_source_selection?: OrderPaymentSourceSelection, // Card and wallet selection for an order-owned payment leg. Accepted only with order_id and cannot be combined with nonempty payment_options.
 *   platform_fee?: PlatformFeeInput, // A platform fee your partner app charges on this payment, checked against amount_money. Only a partner app install token can send it; from any other credential it is INVALID_REQUEST with NOT_ALLOWED on platform_fee. A subscription_plan checkout session, or an order whose payment starts or renews a subscription, refuses it with INVALID_REQUEST and NOT_ALLOWED on platform_fee, because Flint's billing creates the renewals. Set platform_fee_rule on the subscription or its checkout session. amount_money.amount must be at least 1 minor unit; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money.amount. Omit platform_fee to charge no fee. The fee must be in the payment's currency, at most the platform fee cap the merchant approved for this amount, and below the amount; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money, with maximum_money when the cap or the amount bounds it. Without an approved cap in this currency it is ACTION_NOT_ALLOWED with reason platform_fee_consent_required. In live mode the partner app's platform_fees capability must be active; otherwise ACTION_NOT_ALLOWED with capability platform_fees and the reason the app's platform status gives. Test mode never checks the capability. Flint lowers the fee, or cancels it, when the cap or Flint's own fees leave less at confirm or capture, so the payment never fails because of it. Part of the request fingerprint. See [Platform fees](/docs/guides/platform-fees).
 *   receipt_email?: string, // Email address for this payment's receipt. When omitted, Flint uses the customer's email. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   request_overcapture?: bool, // Let one capture collect more than the authorization where the card network allows it, for example a final bill plus a tip. Needs capture_method manual and payment_options limited to card, apple_pay, google_pay or card_present; otherwise INVALID_REQUEST with NOT_ALLOWED on request_overcapture. Card networks allow overcapture only where the final amount isn't known at authorization, such as tips and services, and you're responsible for following their rules. overcapture reports what the processor allows once the payment is authorized.
 *   splits?: list<PaymentSplitInput>, // Divide this payment's funds between the collecting merchant and sellers; this is separate from split tender, where a buyer uses several payment methods. Only the collecting merchant's own credentials can send splits. Each install must belong to the same app owned by the collecting merchant, with the seller's approval in this mode and readiness to receive payouts. Test mode needs no platform review; live mode requires the app's active payment_splits capability and Flint support for the collecting account. Can't be combined with platform_fee or saved payment credentials. The total must fit after the largest Flint fee for the offered payment options, leaving one minor unit for the collecting merchant; otherwise INVALID_REQUEST with INVALID_VALUE on splits and maximum_money. Fixed after create, except capture's final amounts. Part of the idempotency fingerprint.
 *   tip_money?: Money, // Portion of amount_money that is a tip. Uses amount_money's currency and is at most amount_money. Not accepted on order-linked payment intents.
 *   transaction_purpose?: 'goods'|'services'|'other', // Why the bank debit is taken. Required when payment_options includes ach_debit, and rejected with INVALID_REQUEST and NOT_ALLOWED on transaction_purpose otherwise.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'|'invoice'|'order'>, // Include related objects in the response. Supported expansions: customer, invoice, order. Expansion requires payments.payment_intents.read plus the read scope for each expanded resource. Limits: at most 10 unique expand paths per request. Checkout session credentials cannot use expand on this route.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdatePaymentIntentRequest array{
 *   amount_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Payment amount. Can change only while status is requires_payment_method and before the first confirmation attempt. Cannot be cleared.
 *   customer_id?: string, // Customer linked to this payment intent. Can change only while status is requires_payment_method. Cannot be cleared.
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it. Omit it to keep the current value.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   receipt_email?: string|null, // Send null to clear it. Omit it to keep the current value. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   tip_money?: Money|null, // Portion of amount_money that is a tip. Uses amount_money's currency and is at most amount_money. Not accepted on order-linked payment intents. Send null to clear the tip; omit it to keep the current value.
 * }
 * @phpstan-type ListActivitiesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   activity_type?: list<'created'|'updated'|'status_changed'|'failed'|'canceled'|'expired'|'refund_created'|'refund_status_changed'|'dispute_status_changed'|'receipt_sent'|'receipt_queued'|'receipt_delivery_failed'>, // Filter by activity type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type CancelPaymentIntentRequest array{
 *   cancellation_reason?: 'requested_by_customer'|'duplicate'|'fraudulent'|'abandoned', // Optional merchant-supplied cancellation reason.
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 * }
 * @phpstan-type CapturePaymentSplitInput array{
 *   amount_money: Money, // Final split amount above zero, in the payment's currency.
 *   payment_split_id: string, // Existing split of this payment. Include every split that isn't canceled, once each.
 * }
 * @phpstan-type CapturePaymentIntentRequest array{
 *   amount_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Amount to capture, in the authorization's currency. Omit it to capture all of capturable_money. A smaller amount is a partial capture: Flint releases the rest in the same request, and the payment intent can't be captured again. Must be greater than zero and at most capturable_money. Affirm payments can only be captured in full. Can't be combined with final_amount_money or tip_money.
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   final_amount_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // The bill without the tip. The capture collects final_amount_money plus tip_money in one charge. With only tip_money, the bill is the authorization minus the tip it carries; when the authorization is all tip, final_amount_money is required. Must be greater than zero, in the payment's currency. On an order's payment, it is at most the authorization minus the tip it carries, so the order's items, charges and tax can't grow; above it LIMIT_EXCEEDED with maximum_money on final_amount_money. The order releases the difference. Not accepted on Affirm or ACH debit payments.
 *   platform_fee?: PlatformFeeInput, // A platform fee your partner app charges on this payment, set when you know the final bill and tip. Only the partner app install token that created the payment can send it; from any other credential it is INVALID_REQUEST with NOT_ALLOWED on platform_fee. It replaces the fee the payment was created with, or adds one if it had none, after the same consent, capability and currency checks as at create: amount_money.amount must be at least 1 minor unit, otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money.amount. Its currency must match the payment's currency, otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money. Omit platform_fee to keep the existing fee. Without an approved cap in this currency it is ACTION_NOT_ALLOWED with reason platform_fee_consent_required; in live mode the partner app's platform_fees capability must be active. A fee that already ended is ACTION_NOT_ALLOWED with reason terminal_status. The cap and Flint's own fees apply to the captured total, so Flint lowers the fee rather than refusing the capture. A payment that belongs to an order can't take it at capture: INVALID_REQUEST with NOT_ALLOWED on platform_fee. Part of the request fingerprint. See [Platform fees](/docs/guides/platform-fees).
 *   splits?: list<CapturePaymentSplitInput>, // Final split amounts for this capture. List every split that isn't canceled, once each, with an amount above zero in the payment's currency. Omit splits to keep the stored amounts. The total must fit after Flint's fees and one minor unit for the collecting merchant; otherwise INVALID_REQUEST with INVALID_VALUE on splits and maximum_money. An amount_money too small for the stored splits is LIMIT_EXCEEDED with minimum_money. A payment created without splits can't gain them. Part of the idempotency fingerprint.
 *   tip_money?: Money, // The tip, replacing the tip the authorization carries. Zero captures without a tip. With only final_amount_money, the tip is the one the authorization carries, or zero. At most the larger of 1,000.00 USD and final_amount_money; on an order's payment, the larger of 1,000.00 USD and the payment's share of the order's subtotal after discounts. Above it INVALID_REQUEST with INVALID_VALUE on tip_money and maximum_money. On an order's payment, keeping or lowering the tip the authorization carries is never refused, and the tip becomes this payment's part of the order's tip. A payment that doesn't carry part of the order's requested tip can't add a tip above zero beside it: INVALID_REQUEST with NOT_ALLOWED on tip_money. On an order, the bill can't grow, so without overcapture a tip fits only within what the bill leaves of the hold. The total is at most overcapture.maximum_capturable_money when overcapture is available, else capturable_money; above it LIMIT_EXCEEDED with maximum_money.
 * }
 * @phpstan-type PaymentSourceCredentialPaymentMethod array{
 *   credential_type: 'payment_method', // Selects the credential supplied for this payment.
 *   customer_presence?: 'present'|'absent', // Whether the customer is present for this payment. Defaults to present. Send absent to charge a saved card while the customer is away, such as for a no-show fee, damages, or a top-up. Flint then sends the charge to the card network as merchant-initiated, using the card's stored credential, so the bank can't ask the customer to authenticate. absent can be sent only with an API key or partner token, and only for a saved card whose usage is off_session; a card the customer saved for checkout only returns 409 ACTION_NOT_ALLOWED with reason payment_method_not_reusable. If the bank still requires authentication, the payment fails with status requires_payment_method and last_payment_error.code authentication_required. Ask the customer to pay while present instead of retrying.
 *   payment_method_id: string, // A payment method saved in Flint for the customer making this payment.
 * }
 * @phpstan-type PaymentSourceCredentialStripeConfirmationToken array{
 *   credential_type: 'stripe_confirmation_token', // Selects the credential supplied for this payment.
 *   stripe: array{
 *   confirmation_token: string, // A Stripe ConfirmationToken your page created with Stripe.js createConfirmationToken. Use this for cards, wallets, ACH and Affirm collected in the browser.
 * }, // Stripe credential collected for this payment.
 * }
 * @phpstan-type PaymentSourceCredentialStripePaymentMethod array{
 *   credential_type: 'stripe_payment_method', // Selects the credential supplied for this payment.
 *   stripe: array{
 *   payment_method: string, // A Stripe PaymentMethod your app created with createPaymentMethod. For sandbox payments, see the supported test payment methods in the [testing guide](/docs/guides/testing).
 * }, // Stripe credential collected for this payment.
 * }
 * @phpstan-type ReaderPaymentSourceTip array{
 *   enabled: bool, // Show the smart reader's tip screen before the card. Not accepted on Tap to Pay readers, on an order with a requested tip, or on a payment that already carries a tip.
 * }
 * @phpstan-type PaymentSourceCredentialReader array{
 *   credential_type: 'reader', // Selects the credential supplied for this payment.
 *   reader_id: string, // Active reader in this merchant and environment. Requires payments.readers.write in addition to this operation's scopes.
 *   tip?: ReaderPaymentSourceTip, // Optional tip collection on a supported smart reader.
 * }
 * @phpstan-type PaymentSourceCredential PaymentSourceCredentialPaymentMethod|PaymentSourceCredentialStripeConfirmationToken|PaymentSourceCredentialStripePaymentMethod|PaymentSourceCredentialReader
 * @phpstan-type ConfirmPaymentIntentRequest array{
 *   buyer_ip_address?: string, // The buyer's IP address, for risk screening, when your server pays on the buyer's behalf. Write-only.
 *   client_action_type?: 'url'|'stripe', // How to complete the authentication step. Flint's API returns a Stripe client secret only for client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with cancellation_reason payment_returned. The Stripe secret can also confirm the payment with another card, so use it only with handleNextAction. Reader credentials do not support url; omit client_action_type or send stripe for reader payments. Defaults to url for a new confirmation; omission on a continuation keeps the existing type.
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   payment_return_url?: string, // Where Flint sends the buyer after a redirect or authentication step, adding only payment_intent_id for a payment, or payment_method_id for a setup. The completion message uses type flint.payment_action.completed and exactly that one subject key. Without it, the step ends on a Flint page that tells the parent or opener the step completed. Accepts an absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript, data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a checkout credential on order pay, omit payment_return_url; checkout sessions use their own configured return URL.
 *   payment_source?: PaymentSourceCredential, // Credential to confirm this payment. Omit it to continue with the attached source: confirm requires_confirmation, or refresh requires_action without starting another payment. Required when no source is attached.
 *   save_payment_method?: bool, // Saves the card this confirmation collects for the standalone payment intent's customer or the owning order's customer, with usage off_session, so you can charge it later without the buyer: subscriptions, automatic invoices, or the customer's default. Send true only when the buyer agreed to that on your page. Requires customer_id on the standalone payment intent or owning order (otherwise configuration_required names that resource), a card, Apple Pay, or Google Pay credential in payment_source.stripe.confirmation_token (created with setup_future_usage off_session) or payment_source.stripe.payment_method, and payments.payment_methods.write. Flint saves the card once the payment is approved, sends payment_method.activated, and sets payment_source.card.payment_method_id. If the bank asks the buyer to authenticate, current_payment_action carries it; that one authentication also covers the saved card. A continuation keeps the original save choice. Checkout credentials cannot send this field, even as false. To save a card with order pay, send save_payment_method on POST /v1/orders/{order_id}/pay, which supports merchant off_session saves and checkout on_session saves; the credential determines which rules apply.
 *   save_payment_method_consent_text?: string, // The wording the buyer agreed to when saving this card. Send only when save_payment_method is true, using an API key or partner token with payments.payment_methods.write, or a Dashboard session. Flint trims surrounding whitespace and stores the remaining text exactly. The trimmed wording must contain 1 to 1,000 characters and cannot contain a null character. Checkout supplies its own wording and cannot send this field.
 * }
 * @phpstan-type SendPaymentIntentReceiptRequest array{
 *   email?: string, // Email address that receives the receipt. Omit to use receipt_email, then the order's receipt address for an order-owned intent or the customer's email for a standalone intent. The local part before @ must be at most 64 octets (UTF-8 bytes).
 * }
 */
final class PaymentIntents extends \Flint\Core\Service
{
    /**
     * List payment intents
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PaymentIntent>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/payment-intents', [], $params, null);
    }

    /**
     * Create payment intent
     *
     * @param CreatePaymentIntentRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\PaymentIntentWithCollection
    {
        return $this->api->call('POST /v1/payment-intents', [], func_num_args() > 0 ? $params : null, $idempotencyKey);
    }

    /**
     * Get payment intent
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $paymentIntentId, #[\SensitiveParameter] array $params = []): \Flint\Model\PaymentIntentRead
    {
        return $this->api->call('GET /v1/payment-intents/{payment_intent_id}', [$paymentIntentId], $params, null);
    }

    /**
     * Update payment intent
     *
     * @param UpdatePaymentIntentRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $paymentIntentId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PaymentIntent
    {
        return $this->api->call('PATCH /v1/payment-intents/{payment_intent_id}', [$paymentIntentId], $params, $idempotencyKey);
    }

    /**
     * List payment intent activities
     *
     * @param ListActivitiesParams $params
     * @return \Flint\Page<\Flint\Model\PaymentIntentActivity>
     * @throws \Flint\FlintException
     */
    public function listActivities(string $paymentIntentId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/payment-intents/{payment_intent_id}/activities', [$paymentIntentId], $params, null);
    }

    /**
     * Cancel payment intent
     *
     * @param CancelPaymentIntentRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $paymentIntentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PaymentIntent
    {
        return $this->api->call('POST /v1/payment-intents/{payment_intent_id}/cancel', [$paymentIntentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Capture payment intent
     *
     * @param CapturePaymentIntentRequest $params
     * @throws \Flint\FlintException
     */
    public function capture(string $paymentIntentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PaymentIntent
    {
        return $this->api->call('POST /v1/payment-intents/{payment_intent_id}/capture', [$paymentIntentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Confirm payment intent
     *
     * @param ConfirmPaymentIntentRequest $params
     * @throws \Flint\FlintException
     */
    public function confirm(string $paymentIntentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PaymentIntentWithAction
    {
        return $this->api->call('POST /v1/payment-intents/{payment_intent_id}/confirm', [$paymentIntentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Send a payment receipt
     *
     * @param SendPaymentIntentReceiptRequest $params
     * @throws \Flint\FlintException
     */
    public function sendReceipt(string $paymentIntentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PaymentIntent
    {
        return $this->api->call('POST /v1/payment-intents/{payment_intent_id}/send-receipt', [$paymentIntentId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
