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
 *   payment_intent_id?: string, // Filter by payment intent ID.
 *   customer_id?: string, // Filter by customer ID.
 *   origin?: 'flint'|'provider_dashboard', // Exact match on the refund origin.
 *   status?: list<'pending'|'succeeded'|'partially_succeeded'|'failed'>, // Filter by refund status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   reason?: list<'duplicate'|'fraudulent'|'requested_by_customer'|'defective_product'|'wrong_item_shipped'|'never_received'|'not_as_described'|'arrived_too_late'|'customer_changed_mind'|'better_price_found'|'accidental_order'|'other'|'out_of_stock'|'payment_returned'>, // Filter by refund reasons. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   min_amount?: int, // Inclusive lower bound on amount_money.amount. Requires currency.
 *   max_amount?: int, // Inclusive upper bound on amount_money.amount. Requires currency.
 *   currency?: string, // Exact parent refund amount_money.currency filter, with or without amount bounds. Send a three-letter uppercase ISO 4217 code without surrounding whitespace. Amount bounds require currency.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   credit_note_id?: string, // Exact match on the credit note through which the refund was requested. Unknown or other-merchant IDs return an empty page.
 *   return_id?: string, // Filter by linked Return ID.
 *   return_resolution_id?: string, // Filter by linked ReturnResolution ID.
 *   query?: string, // Search across refund_id, external_reference_id, and reason_message. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as ord_01.
 *   sort_by?: 'created_at'|'updated_at'|'amount_money', // Field to sort by. Defaults to created_at; ties are broken by refund_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expand?: list<'customer'|'order'|'payment_intent'>, // Include related objects in the response. Supported expansions: customer, order, payment_intent. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateRefundRequestCreditNote array{
 *   amount_money?: Money, // Required for refund_type amount and optional for credit_note; omit it on credit_note to refund all available credit, resolved once when Flint accepts the request. With processed_by merchant, the default is capped by the invoice's manually recorded money not already returned. Forbidden for full and targets. Total to refund. When you name line items, charges, or flat taxes, their refundable values must add up to this amount. Tender allocations must also sum to this amount.
 *   credit_note_id: string, // Issued credit note on a paid invoice whose credit is returned to the buyer. Required only for refund_type credit_note.
 *   expected_credit_note_version?: int, // Credit note version last read. Optional; a stale version returns VERSION_CONFLICT with the current_version.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   processed_by?: 'flint'|'merchant', // Who moves the money for this refund. Allowed only for refund_type credit_note. Omit or use flint for Flint to return the money to the invoice's payments. Use merchant to record money you already returned outside Flint, for example by check or wire; Flint moves no money.
 *   reason?: 'duplicate'|'fraudulent'|'requested_by_customer'|'defective_product'|'wrong_item_shipped'|'never_received'|'not_as_described'|'arrived_too_late'|'customer_changed_mind'|'better_price_found'|'accidental_order'|'other'|'out_of_stock', // Optional. When omitted, no reason is recorded or sent to the processor, and the buyer's refund email has no reason line. On a subscription renewal, out_of_stock requests cancellation of eligible unshipped shipment fulfillments once the order is fully refunded.
 *   reason_message?: string, // Optional note explaining the refund, up to 1,024 characters.
 *   refund_reference?: string, // Optional check, wire, or other reference for the money you returned outside Flint. Opaque, 1 to 255 characters, and preserved exactly. Use external_reference_id for your own refund ID. Accepted only when `processed_by` is `merchant`; otherwise the request fails with `400 INVALID_REQUEST` (`NOT_ALLOWED`).
 *   refund_type: 'credit_note', // What to refund and how much: credit_note returns a credit note's available credit; full refunds the full remaining amount; amount requires amount_money and permits named targets that total exactly that amount and tender_allocations that cover it; targets refunds named line_items, charges, or tax_breakdown_refunds without amount_money. Full and targets do not accept tender_allocations. Gift card loads support full and amount only.
 *   refunded_at?: string|\DateTimeInterface, // When you report returning the money outside Flint. Omit to use the current time. Must be an RFC 3339 timestamp at or before now; offsets are normalized to UTC and fractional seconds are truncated. Accepted only when `processed_by` is `merchant`; otherwise the request fails with `400 INVALID_REQUEST` (`NOT_ALLOWED`).
 * }
 * @phpstan-type RefundDestinations array{
 *   gift_card_redemption?: 'original'|'new_gift_card', // Where gift card redemption value is refunded. original credits the original gift card; new_gift_card issues new gift cards, including when the original is closed or cannot accept the full credit.
 *   payment_intent?: 'original'|'new_gift_card', // Default destination for every payment intent allocation Flint plans for this refund. original returns value to the payment; new_gift_card issues store credit on new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions.
 * }
 * @phpstan-type SplitReversalInput array{
 *   amount_money: Money, // Positive seller amount to take back, in the payment's currency.
 *   payment_split_id: string, // An eligible split on a payment this refund covers. Each split may appear once.
 * }
 * @phpstan-type CreateRefundRequestFull array{
 *   destinations?: RefundDestinations, // Default destinations for allocations Flint plans. Allowed with full, amount without tender_allocations, and targets. Each key defaults to original, and a key for a tender absent from the refund has no effect. Not allowed with tender_allocations or gift_card_load_id; use destination on each explicit allocation. new_gift_card on a payment intent is store credit and requires a payment belonging to an order. Payments without an order return 400 INVALID_REQUEST with a NOT_ALLOWED detail at destinations.payment_intent. The merchant keeps the cash and the original processing fee is not returned; no processor refund is made. New gift card codes are returned for 24 hours. The refund reports each result in tender_allocations, without echoing destinations.
 *   expected_refund_ids?: list<string>, // The complete set of refund IDs you reviewed. With order_id, use the order's refund_ids. For a payment without an order, send payment_intent_id and use all refund IDs from GET /v1/refunds filtered to that payment. Send [] if there were no refunds. The IDs can appear in any order. A stale set returns VERSION_CONFLICT before Flint creates a refund.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   gift_card_load_id?: string, // Allowed with refund_type full or amount. Original standalone gift card funding load paid by a Flint payment. Refunds its paid consideration and removes the corresponding eligible unspent face value. Requires Idempotency-Key; cannot be combined with order, line item, charge, tax or tender targets.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id?: string, // Order to refund. May be combined with payment_intent_id to select a payment on that order. Required for named targets unless payment_intent_id belongs to an order.
 *   payment_intent_id?: string, // Payment to refund. May be combined with its order_id. Named targets require a payment on an order.
 *   reason?: 'duplicate'|'fraudulent'|'requested_by_customer'|'defective_product'|'wrong_item_shipped'|'never_received'|'not_as_described'|'arrived_too_late'|'customer_changed_mind'|'better_price_found'|'accidental_order'|'other'|'out_of_stock', // Optional. When omitted, no reason is recorded or sent to the processor, and the buyer's refund email has no reason line. On a subscription renewal, out_of_stock requests cancellation of eligible unshipped shipment fulfillments once the order is fully refunded.
 *   reason_message?: string, // Optional note explaining the refund, up to 1,024 characters.
 *   refund_platform_fee?: bool, // Return the partner app's platform fee to the merchant as part of this refund. By default the partner app keeps its fee. With true, each refunded payment that carries the partner app's collected platform fee returns all of the fee's unreturned amount when this refund returns the whole captured amount, and otherwise a proportional share, rounded half up; the refund that completes the payment returns what rounding left, when every earlier refund of it also returned the fee. Each payment refund reports its share in refunded_platform_fee_money, and Flint returns it to the merchant once that payment refund succeeds. Payments without a platform fee are refunded normally. Only the partner app install token whose app charged the fee can send true; from any other credential, or when a refunded payment carries another app's fee, it is INVALID_REQUEST with NOT_ALLOWED on refund_platform_fee. Not accepted with refund_type credit_note. Part of the request fingerprint. See [Platform fees](/docs/guides/platform-fees).
 *   refund_type: 'full', // What to refund and how much: credit_note returns a credit note's available credit; full refunds the full remaining amount; amount requires amount_money and permits named targets that total exactly that amount and tender_allocations that cover it; targets refunds named line_items, charges, or tax_breakdown_refunds without amount_money. Full and targets do not accept tender_allocations. Gift card loads support full and amount only.
 *   split_reversals?: list<SplitReversalInput>, // Exhaustive seller amounts to take back from the payments this refund covers. Omit for cumulative allocation; send [] to fund the whole refund yourself. Splits not named give back nothing. Each split must be eligible and belong to a refunded payment. Each positive amount uses the payment's currency and is at most its unreversed amount; otherwise LIMIT_EXCEEDED reports maximum_money. Entries for each payment total at most that payment's refund; otherwise INVALID_REQUEST reports maximum_money at split_reversals.
 * }
 * @phpstan-type RefundCharge array{
 *   amount_money?: Money, // Amount to refund from this charge. Omit it to refund the charge's full remaining amount.
 *   order_charge_id: string, // ID of the order charge to refund.
 * }
 * @phpstan-type RefundLineItemAdjustmentRefundIn array{
 *   amount_money?: Money, // Amount to refund back. Above zero and at most the adjustment's `remaining_money`.
 *   refund_line_item_adjustment_id: string, // ID of an adjustment withheld by an earlier refund of this line, from `adjustments[].refund_line_item_adjustment_id`.
 * }
 * @phpstan-type RefundAdjustmentReasonInput array{
 *   code: 'customer_agreement'|'jurisdiction_specific_rule'|'merchant_policy'|'customer_request'|'restocking_policy'|'manual_tax_correction'|'other', // Why the adjustment was made.
 *   description?: string, // Note explaining the reason, up to 1,024 characters. Required when `code` is `other`.
 * }
 * @phpstan-type RefundLineItemAdjustmentIn array{
 *   adjustment_type: 'restocking_fee'|'withheld_amount'|'refund_adjustment'|'tax_adjustment', // What kind of adjustment this is.
 *   amount_money: Money, // Amount to withhold from the line's refund. Above zero, in the refund's currency.
 *   applies_to: 'none'|'gross'|'tax', // Which part of the line the adjustment reduces.
 *   reason: RefundAdjustmentReasonInput, // Why the amount is withheld.
 * }
 * @phpstan-type RefundAdjustmentAudit array{
 *   actor_id: string, // ID you use for whoever made the adjustment, up to 255 characters.
 *   actor_type: 'user'|'system'|'admin', // What kind of actor made the adjustment.
 *   source: string, // Where the adjustment came from, such as the name of your support tool. 1 to 255 characters.
 * }
 * @phpstan-type RefundTaxBreakdownRefundIn array{
 *   tax_breakdown_id: string, // ID of the tax breakdown (one jurisdiction's tax) to refund.
 *   tax_money?: Money, // Tax to refund for this breakdown. Used when you set the tax refund yourself.
 * }
 * @phpstan-type RefundLineItem array{
 *   adjustment_refunds?: list<RefundLineItemAdjustmentRefundIn>, // Amounts to refund back against adjustments withheld by earlier refunds of this line. Each uses the adjustment's remaining value, not the line's again.
 *   amount_money?: Money, // Amount to refund for this line before `refund_adjustments`. Send either `quantity` or `amount_money`. Omit both to refund the line's remaining value and quantity. Released subscription credit can leave refundable money even when the remaining quantity is zero.
 *   expected_amount_money?: Money, // Positive refund amount you confirmed for this quantity after tax and adjustments, in the refund's currency. Requires quantity. A mismatch returns 409 VERSION_CONFLICT with the current amount in details[].current_money.
 *   order_line_item_id: string, // ID of the order line item to refund.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   refund_adjustments?: list<RefundLineItemAdjustmentIn>, // Amounts to withhold from this line's refund, such as a restocking fee. Together they must be less than the amount the line would otherwise refund.
 *   tax_adjustment_audit?: RefundAdjustmentAudit, // Who made the adjustment and where it came from, kept for your audit trail. Required when `tax_refund_mode` is `explicit`, and not allowed otherwise.
 *   tax_adjustment_reason?: RefundAdjustmentReasonInput, // Why you are refunding less tax than calculated. Required when `tax_refund_mode` is `explicit`, and not allowed otherwise.
 *   tax_breakdown_refunds?: list<RefundTaxBreakdownRefundIn>, // Tax to refund from jurisdiction rows on the line in `explicit` mode. The amounts must add up to `tax_money`. Omit when refunding zero tax or when the line's tax is entirely combined US automatic tax.
 *   tax_money?: Money, // Tax to refund for this line. Required when `tax_refund_mode` is `explicit`, and not allowed otherwise.
 *   tax_refund_mode?: 'automatic'|'explicit', // Whether Flint calculates the tax refunded (`automatic`, the default) or you set it with `tax_money` (`explicit`).
 * }
 * @phpstan-type RefundTenderAllocationInputPaymentIntent array{
 *   amount_money: Money, // Amount to refund to this tender. Above zero. For a gift card redemption it is in USD.
 *   destination?: 'original'|'new_gift_card', // Where this allocation is refunded. original returns value to the tender that paid; new_gift_card issues new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions.
 *   gift_card_redemption_id?: string, // The captured redemption to refund. Required for tender_type gift_card_redemption.
 *   payment_intent_id: string, // The succeeded payment intent to refund. Required for tender_type payment_intent.
 *   tender_type: 'payment_intent', // Which kind of original tender to refund.
 * }
 * @phpstan-type RefundTenderAllocationInputGiftCardRedemption array{
 *   amount_money: Money, // Amount to refund to this tender. Above zero. For a gift card redemption it is in USD.
 *   destination?: 'original'|'new_gift_card', // Where this allocation is refunded. original returns value to the tender that paid; new_gift_card issues new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions.
 *   gift_card_redemption_id: string, // The captured redemption to refund. Required for tender_type gift_card_redemption.
 *   payment_intent_id?: string, // The succeeded payment intent to refund. Required for tender_type payment_intent.
 *   tender_type: 'gift_card_redemption', // Which kind of original tender to refund.
 * }
 * @phpstan-type RefundTenderAllocationInput RefundTenderAllocationInputPaymentIntent|RefundTenderAllocationInputGiftCardRedemption
 * @phpstan-type CreateRefundRequestAmount array{
 *   amount_money: Money, // Required for refund_type amount and optional for credit_note; omit it on credit_note to refund all available credit, resolved once when Flint accepts the request. With processed_by merchant, the default is capped by the invoice's manually recorded money not already returned. Forbidden for full and targets. Total to refund. When you name line items, charges, or flat taxes, their refundable values must add up to this amount. Tender allocations must also sum to this amount.
 *   charges?: list<RefundCharge>, // Named order charges to refund. Allowed with refund_type amount or targets. In amount mode the value of all named targets must add up to amount_money.
 *   destinations?: RefundDestinations, // Default destinations for allocations Flint plans. Allowed with full, amount without tender_allocations, and targets. Each key defaults to original, and a key for a tender absent from the refund has no effect. Not allowed with tender_allocations or gift_card_load_id; use destination on each explicit allocation. new_gift_card on a payment intent is store credit and requires a payment belonging to an order. Payments without an order return 400 INVALID_REQUEST with a NOT_ALLOWED detail at destinations.payment_intent. The merchant keeps the cash and the original processing fee is not returned; no processor refund is made. New gift card codes are returned for 24 hours. The refund reports each result in tender_allocations, without echoing destinations.
 *   expected_refund_ids?: list<string>, // The complete set of refund IDs you reviewed. With order_id, use the order's refund_ids. For a payment without an order, send payment_intent_id and use all refund IDs from GET /v1/refunds filtered to that payment. Send [] if there were no refunds. The IDs can appear in any order. A stale set returns VERSION_CONFLICT before Flint creates a refund.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   gift_card_load_id?: string, // Allowed with refund_type full or amount. Original standalone gift card funding load paid by a Flint payment. Refunds its paid consideration and removes the corresponding eligible unspent face value. Requires Idempotency-Key; cannot be combined with order, line item, charge, tax or tender targets.
 *   line_items?: list<RefundLineItem>, // Named order line items to refund. Allowed with refund_type amount or targets. Flint prices each quantity from the line's current refundable value. In amount mode Flint compares the total of all named targets with amount_money.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id?: string, // Order to refund. May be combined with payment_intent_id to select a payment on that order. Required for named targets unless payment_intent_id belongs to an order.
 *   payment_intent_id?: string, // Payment to refund. May be combined with its order_id. Named targets require a payment on an order.
 *   reason?: 'duplicate'|'fraudulent'|'requested_by_customer'|'defective_product'|'wrong_item_shipped'|'never_received'|'not_as_described'|'arrived_too_late'|'customer_changed_mind'|'better_price_found'|'accidental_order'|'other'|'out_of_stock', // Optional. When omitted, no reason is recorded or sent to the processor, and the buyer's refund email has no reason line. On a subscription renewal, out_of_stock requests cancellation of eligible unshipped shipment fulfillments once the order is fully refunded.
 *   reason_message?: string, // Optional note explaining the refund, up to 1,024 characters.
 *   refund_platform_fee?: bool, // Return the partner app's platform fee to the merchant as part of this refund. By default the partner app keeps its fee. With true, each refunded payment that carries the partner app's collected platform fee returns all of the fee's unreturned amount when this refund returns the whole captured amount, and otherwise a proportional share, rounded half up; the refund that completes the payment returns what rounding left, when every earlier refund of it also returned the fee. Each payment refund reports its share in refunded_platform_fee_money, and Flint returns it to the merchant once that payment refund succeeds. Payments without a platform fee are refunded normally. Only the partner app install token whose app charged the fee can send true; from any other credential, or when a refunded payment carries another app's fee, it is INVALID_REQUEST with NOT_ALLOWED on refund_platform_fee. Not accepted with refund_type credit_note. Part of the request fingerprint. See [Platform fees](/docs/guides/platform-fees).
 *   refund_type: 'amount', // What to refund and how much: credit_note returns a credit note's available credit; full refunds the full remaining amount; amount requires amount_money and permits named targets that total exactly that amount and tender_allocations that cover it; targets refunds named line_items, charges, or tax_breakdown_refunds without amount_money. Full and targets do not accept tender_allocations. Gift card loads support full and amount only.
 *   split_reversals?: list<SplitReversalInput>, // Exhaustive seller amounts to take back from the payments this refund covers. Omit for cumulative allocation; send [] to fund the whole refund yourself. Splits not named give back nothing. Each split must be eligible and belong to a refunded payment. Each positive amount uses the payment's currency and is at most its unreversed amount; otherwise LIMIT_EXCEEDED reports maximum_money. Entries for each payment total at most that payment's refund; otherwise INVALID_REQUEST reports maximum_money at split_reversals.
 *   tax_breakdown_refunds?: list<RefundTaxBreakdownRefundIn>, // Named order tax breakdowns to refund. Allowed with refund_type amount or targets. In amount mode the value of all named targets must add up to amount_money. Requires commerce.refunds.tax_overrides.write.
 *   tender_allocations?: list<RefundTenderAllocationInput>, // Exhaustive allocations to original tenders. Allowed only with refund_type amount. Amounts must sum to the required amount_money. When the request names line items, charges, or flat taxes, each tender allocation must match the value of the named targets it funds. Destinations default to original. Select new_gift_card when the original card is closed or cannot accept the full credit within its balance cap. For gift card redemptions made outside a Flint order, send the allocations without order_id.
 * }
 * @phpstan-type CreateRefundRequestTargets array{
 *   charges?: list<RefundCharge>, // Named order charges to refund. Allowed with refund_type amount or targets. In amount mode the value of all named targets must add up to amount_money.
 *   destinations?: RefundDestinations, // Default destinations for allocations Flint plans. Allowed with full, amount without tender_allocations, and targets. Each key defaults to original, and a key for a tender absent from the refund has no effect. Not allowed with tender_allocations or gift_card_load_id; use destination on each explicit allocation. new_gift_card on a payment intent is store credit and requires a payment belonging to an order. Payments without an order return 400 INVALID_REQUEST with a NOT_ALLOWED detail at destinations.payment_intent. The merchant keeps the cash and the original processing fee is not returned; no processor refund is made. New gift card codes are returned for 24 hours. The refund reports each result in tender_allocations, without echoing destinations.
 *   expected_refund_ids?: list<string>, // The complete set of refund IDs you reviewed. With order_id, use the order's refund_ids. For a payment without an order, send payment_intent_id and use all refund IDs from GET /v1/refunds filtered to that payment. Send [] if there were no refunds. The IDs can appear in any order. A stale set returns VERSION_CONFLICT before Flint creates a refund.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   line_items?: list<RefundLineItem>, // Named order line items to refund. Allowed with refund_type amount or targets. Flint prices each quantity from the line's current refundable value. In amount mode Flint compares the total of all named targets with amount_money.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id?: string, // Order to refund. May be combined with payment_intent_id to select a payment on that order. Required for named targets unless payment_intent_id belongs to an order.
 *   payment_intent_id?: string, // Payment to refund. May be combined with its order_id. Named targets require a payment on an order.
 *   reason?: 'duplicate'|'fraudulent'|'requested_by_customer'|'defective_product'|'wrong_item_shipped'|'never_received'|'not_as_described'|'arrived_too_late'|'customer_changed_mind'|'better_price_found'|'accidental_order'|'other'|'out_of_stock', // Optional. When omitted, no reason is recorded or sent to the processor, and the buyer's refund email has no reason line. On a subscription renewal, out_of_stock requests cancellation of eligible unshipped shipment fulfillments once the order is fully refunded.
 *   reason_message?: string, // Optional note explaining the refund, up to 1,024 characters.
 *   refund_platform_fee?: bool, // Return the partner app's platform fee to the merchant as part of this refund. By default the partner app keeps its fee. With true, each refunded payment that carries the partner app's collected platform fee returns all of the fee's unreturned amount when this refund returns the whole captured amount, and otherwise a proportional share, rounded half up; the refund that completes the payment returns what rounding left, when every earlier refund of it also returned the fee. Each payment refund reports its share in refunded_platform_fee_money, and Flint returns it to the merchant once that payment refund succeeds. Payments without a platform fee are refunded normally. Only the partner app install token whose app charged the fee can send true; from any other credential, or when a refunded payment carries another app's fee, it is INVALID_REQUEST with NOT_ALLOWED on refund_platform_fee. Not accepted with refund_type credit_note. Part of the request fingerprint. See [Platform fees](/docs/guides/platform-fees).
 *   refund_type: 'targets', // What to refund and how much: credit_note returns a credit note's available credit; full refunds the full remaining amount; amount requires amount_money and permits named targets that total exactly that amount and tender_allocations that cover it; targets refunds named line_items, charges, or tax_breakdown_refunds without amount_money. Full and targets do not accept tender_allocations. Gift card loads support full and amount only.
 *   split_reversals?: list<SplitReversalInput>, // Exhaustive seller amounts to take back from the payments this refund covers. Omit for cumulative allocation; send [] to fund the whole refund yourself. Splits not named give back nothing. Each split must be eligible and belong to a refunded payment. Each positive amount uses the payment's currency and is at most its unreversed amount; otherwise LIMIT_EXCEEDED reports maximum_money. Entries for each payment total at most that payment's refund; otherwise INVALID_REQUEST reports maximum_money at split_reversals.
 *   tax_breakdown_refunds?: list<RefundTaxBreakdownRefundIn>, // Named order tax breakdowns to refund. Allowed with refund_type amount or targets. In amount mode the value of all named targets must add up to amount_money. Requires commerce.refunds.tax_overrides.write.
 * }
 * @phpstan-type CreateRefundRequest CreateRefundRequestCreditNote|CreateRefundRequestFull|CreateRefundRequestAmount|CreateRefundRequestTargets
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'|'order'|'payment_intent'|'payment_refunds.payment_intent'>, // Include related objects in the response. Supported expansions: customer, order, payment_intent, payment_refunds.payment_intent. Expansion requires commerce.refunds.read plus the read scope for each expanded resource. Limits: at most 10 unique expand paths per request. To-many expansions are capped at 20 related objects per path.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateRefundRequest array{
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * }
 */
final class Refunds extends \Flint\Core\Service
{
    /**
     * List refunds
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Refund>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/refunds', [], $params, null);
    }

    /**
     * Create refund
     *
     * @param CreateRefundRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\RefundWithGiftCardCodes
    {
        return $this->api->call('POST /v1/refunds', [], $params, $idempotencyKey);
    }

    /**
     * Get refund
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $refundId, #[\SensitiveParameter] array $params = []): \Flint\Model\Refund
    {
        return $this->api->call('GET /v1/refunds/{refund_id}', [$refundId], $params, null);
    }

    /**
     * Update refund
     *
     * @param UpdateRefundRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $refundId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Refund
    {
        return $this->api->call('PATCH /v1/refunds/{refund_id}', [$refundId], $params, $idempotencyKey);
    }
}
