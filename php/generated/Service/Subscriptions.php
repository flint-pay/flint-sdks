<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   terms_type?: list<'subscription_plan'|'subscription_offer'>, // Filter by where the subscription terms come from: a subscription plan or subscription offers. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'trialing'|'active'|'paused'|'past_due'|'canceled'|'incomplete'|'scheduled'>, // Filter by subscription status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   billing_schedule_owner?: list<'flint'|'external'>, // Filter by the system that supplies billing dates. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   is_awaiting_billing_schedule?: bool, // Filter external schedules by whether they need another billing date.
 *   cancel_at_period_end?: bool, // When true, returns subscriptions scheduled to cancel at the end of the current period that are not yet canceled. When false, returns every other subscription.
 *   customer_id?: string, // Filter by Flint customer ID.
 *   delivery_method_id?: string, // Filter by the subscription's selected delivery method.
 *   hold_reason?: list<'method_unavailable'|'destination_not_served'|'rate_unavailable'>, // Filter by the reason of the current delivery_hold. Does not match upcoming delivery issues. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   subscription_offer_id?: string, // Filter by Flint subscription offer ID.
 *   subscription_plan_id?: string, // Filter by Flint subscription plan ID.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   test_clock_id?: string, // Sandbox only. Exact-match filter on `test_clock_id`. A live credential gets `403 FORBIDDEN` with reason `test_mode_required`.
 *   query?: string, // Search across subscription ID, external reference ID, customer, and plan. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as sub_01.
 *   sort_by?: 'created_at'|'updated_at'|'next_billing_at', // Field to sort by. Defaults to created_at; ties are broken by subscription_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   next_billing_after?: string|\DateTimeInterface, // Inclusive lower bound on next_billing_at.
 *   next_billing_before?: string|\DateTimeInterface, // Exclusive upper bound on next_billing_at.
 *   needs_attention?: bool, // True matches subscriptions with a delivery hold, an upcoming delivery hold, an inventory wait, a billing hold, or a delivery-action-required pause, plus past_due subscriptions and active or incomplete subscriptions whose billing date passed more than 24 hours ago without payment. False is the exact complement. Other filters still apply.
 *   expand?: list<'customer'|'payment_method'|'subscription_plan'>, // Include related objects in the response. Supported expansions: customer, payment_method, subscription_plan. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type SubscriptionBillingScheduleInputFlint array{
 *   owner: 'flint', // Who supplies billing dates: `flint` computes each next billing date; `external` waits for you to set `next_billing_at`.
 * }
 * @phpstan-type SubscriptionBillingScheduleInputExternal array{
 *   owner: 'external', // Who supplies billing dates: `flint` computes each next billing date; `external` waits for you to set `next_billing_at`.
 * }
 * @phpstan-type SubscriptionBillingScheduleInput SubscriptionBillingScheduleInputFlint|SubscriptionBillingScheduleInputExternal
 * @phpstan-type SubscriptionBillingStartInputImmediate array{
 *   type: 'immediate', // Starts billing now, with the plan trial when configured.
 * }
 * @phpstan-type SubscriptionBillingStartInputScheduled array{
 *   starts_at: string|\DateTimeInterface, // Future instant when the first billing period starts.
 *   type: 'scheduled', // Starts the first billing period at starts_at.
 * }
 * @phpstan-type SubscriptionBillingStartInputImported array{
 *   completed_cycles?: int, // Billing cycles already charged on the previous billing system, including the current imported period. Defaults to 1 and must be at least 1. The subscription starts with this completed_cycles count; its next renewal has subscription_cycle one higher.
 *   period_end_at?: string|\DateTimeInterface, // When the paid period ends on the previous system. Must be in the future. Send this when you know the next charge time. Otherwise, Flint adds one billing interval to period_started_at, using the store time zone for monthly and yearly intervals.
 *   period_started_at: string|\DateTimeInterface, // Start of the already-running billing period being imported.
 *   type: 'imported', // Continues a billing period already paid for on another system.
 * }
 * @phpstan-type SubscriptionBillingStartInput SubscriptionBillingStartInputImmediate|SubscriptionBillingStartInputScheduled|SubscriptionBillingStartInputImported
 * @phpstan-type SubscriptionDeliveryDestinationInputCustomerAddress array{
 *   customer_address_id: string, // ID of the customer's saved address. Flint copies it, so later edits to the saved address don't change the subscription.
 *   type: 'customer_address', // Selects one of the customer's saved addresses as the destination.
 * }
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type SubscriptionDeliveryDestinationInputAddress array{
 *   address: AddressInput, // Delivery address. Flint saves a copy with the subscription.
 *   type: 'address', // Selects a new address as the destination.
 * }
 * @phpstan-type SubscriptionDeliveryDestinationInput SubscriptionDeliveryDestinationInputCustomerAddress|SubscriptionDeliveryDestinationInputAddress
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
 * @phpstan-type SubscriptionEndAfterCyclesInput array{
 *   cycle_count: int, // Total charged billing cycles, including imported completed cycles.
 *   type: 'cycles', // How this automatic end is measured.
 * }
 * @phpstan-type SubscriptionEndAfterDateInput array{
 *   end_date: string, // Last local calendar date allowed by the automatic end condition, in YYYY-MM-DD format.
 *   timezone?: string, // IANA timezone used for the end date. Resolved and saved when the condition is set.
 *   type: 'date', // How this automatic end is measured.
 * }
 * @phpstan-type SubscriptionEndAfterInput SubscriptionEndAfterCyclesInput|SubscriptionEndAfterDateInput
 * @phpstan-type SubscriptionGiftRecipientInput array{
 *   email: string, // The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   message?: string|null, // A note from the purchaser, shown in the recipient's gift notice. Up to 200 characters. Omit it or send null for none.
 *   name?: string|null, // The recipient's name, shown in their gift emails. Omit it or send null for none. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   sender_name?: string, // Name to show as the sender in gift emails, when provided.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type PlatformFeeRuleInput array{
 *   fixed_fee_money?: Money, // The fixed amount per payment.
 *   maximum_fee_money?: Money, // The maximum fee per payment, at least the fixed amount.
 *   percent: int|float, // Percent of the amount collected. Zero requires fixed_fee_money.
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
 * @phpstan-type SubscriptionPromotionInput array{
 *   consumed_cycles?: int, // Cycles already discounted on the previous system. Accepted only when billing_start.type is imported, even when 0; omit it otherwise. Defaults to 0. Must be less than period_count for repeating promotions and 0 for once and forever. Flint applies the remaining discounted cycles.
 *   first_cycle?: int, // First charged cycle eligible for this promotion. Defaults to 1; for billing_start.type imported, defaults to billing_start.completed_cycles + 1 and cannot be earlier.
 *   promotion: PromotionRefInput, // Promotion to attach, identified by exactly one of promotion_id or promotion_code. Its current terms are frozen when attached.
 * }
 * @phpstan-type SubscriptionServiceLocationInputCustomerAddress array{
 *   customer_address_id: string, // ID of a saved address of the subscription's customer. Flint copies the address.
 *   type: 'customer_address', // How the service location is given: a saved customer address or an inline address.
 * }
 * @phpstan-type SubscriptionServiceLocationInputAddress array{
 *   address: AddressInput, // The address where the service is performed. Flint copies it.
 *   type: 'address', // How the service location is given: a saved customer address or an inline address.
 * }
 * @phpstan-type SubscriptionServiceLocationInput SubscriptionServiceLocationInputCustomerAddress|SubscriptionServiceLocationInputAddress
 * @phpstan-type SubscriptionTaxCalculationInput array{
 *   components_source?: 'callback', // Where external tax comes from. Only `callback` is accepted: Flint asks the tax calculation callback selected in `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
 *   mode: 'automatic'|'external', // How the subscription's orders calculate tax.
 * }
 * @phpstan-type SubscriptionTaxInput array{
 *   calculation?: SubscriptionTaxCalculationInput|null, // How the subscription's orders calculate tax while `enabled` is `true`. Omit it, or send `null`, to use `tax.default_calculation` from your settings, where a `provided` default means automatic. Not allowed while `enabled` is `false`.
 *   enabled: bool, // Whether the subscription's orders calculate tax.
 * }
 * @phpstan-type SubscriptionPlanChangeLineItemInput array{
 *   quantity: int, // Quantity of this target line. Whole-number quantity; fractional quantities are not supported.
 *   subscription_plan_line_item_id: string, // A line in the target subscription plan.
 * }
 * @phpstan-type SubscriptionPlanTermsInput array{
 *   billing_interval?: 'daily'|'weekly'|'monthly'|'yearly', // Unit of the billing period to subscribe on. Send it with `billing_interval_count`, and only a pair the plan offers in `billing_interval_options`; omit both to use the plan's default pair.
 *   billing_interval_count?: int, // Number of `billing_interval` units between charges. Send it with `billing_interval`.
 *   line_items?: list<SubscriptionPlanChangeLineItemInput>, // Optional quantities for distinct lines in this plan. Omitted lines keep their plan defaults. Merchants may set any line to 1 through 9,999, regardless of its buyer quantity policy.
 *   subscription_plan_id: string, // ID of the plan to subscribe to. The plan must be active.
 *   type: 'subscription_plan', // Start the subscription from a subscription plan.
 * }
 * @phpstan-type SubscriptionOfferLineItemInput array{
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   subscription_offer_id: string, // ID of the active subscription offer that covers the variant.
 *   variant_id: string, // ID of the catalog variant to subscribe to. It must be one the offer covers, and no two lines can name the same variant.
 * }
 * @phpstan-type SubscriptionOfferTermsInput array{
 *   billing_interval: 'daily'|'weekly'|'monthly'|'yearly', // Unit of the billing period to subscribe on. It must be a pair that every line's offer lists in `billing_interval_options`.
 *   billing_interval_count: int, // Number of `billing_interval` units between charges. It must be a pair that every line's offer lists in `billing_interval_options`.
 *   line_items: list<SubscriptionOfferLineItemInput>, // The catalog variants to subscribe to, each with the offer that covers it. At least one, with no repeated variant.
 *   type: 'subscription_offer', // Start the subscription from subscription offers, one per catalog variant.
 * }
 * @phpstan-type SubscriptionTermsInput SubscriptionPlanTermsInput|SubscriptionOfferTermsInput
 * @phpstan-type CreateSubscriptionRequest array{
 *   billing_anchor_day?: int, // UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned schedules.
 *   billing_schedule?: SubscriptionBillingScheduleInput, // Who sets billing dates: `flint` computes each next billing date; `external` waits for you to set `next_billing_at`. Omit it to use your subscription settings' `default_billing_schedule_owner`.
 *   billing_start: SubscriptionBillingStartInput, // When billing begins. `immediate` starts now; `scheduled` starts at `starts_at` and charges nothing before then; `imported` continues a period the buyer already paid elsewhere, from `period_started_at`, without charging. Each type takes only its own fields.
 *   customer_id: string, // The customer to bill. The payment method must belong to this customer.
 *   delivery?: SubscriptionDeliveryInput, // Delivery preference for the subscription's physical items: the delivery method, destination and recipient. Subscription offers with physical lines require it. Omit it for a subscription with nothing to deliver.
 *   end_after?: SubscriptionEndAfterInput|null, // Automatic end condition. Omit it to inherit the plan default; send null for no automatic end. Imported subscriptions accept the same condition.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   gift_recipient?: SubscriptionGiftRecipientInput|null, // Who receives the gift. customer_id stays the purchaser. Omit it or send null for a subscription that isn't a gift. Imported subscriptions accept it too.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   payment_method_id?: string, // Saved payment method for renewals. Omit it to use the customer's default. A free trial without an upfront charge or an imported paid period may start without either; other starts require a card. An explicit method must belong to the customer, be active, and allow charges without the buyer present.
 *   platform_fee_rule?: PlatformFeeRuleInput, // The platform fee rule for the subscription. Only a partner app install token can set or remove a platform fee rule.
 *   promotions?: list<SubscriptionPromotionInput>, // Promotions to attach with their current terms frozen. Duplicate promotions are invalid. An offer's own promotion attaches automatically; listing it again returns already_applied.
 *   prorate_first_period?: bool, // Prorate the first paid period to the next billing anchor. Requires `billing_anchor_day`, a monthly or yearly interval, `billing_schedule.owner: flint`, and no shipping. Imported billing starts are not allowed. Trials and scheduled starts prorate from their first paid start; setup fees remain full.
 *   service_location?: SubscriptionServiceLocationInput, // Where the service is performed, for a subscription to a service at a place. Send a saved customer address or an inline address; Flint copies it.
 *   tax?: SubscriptionTaxInput, // The tax the subscription's renewal, setup fee and plan change orders use. Omit it to follow `tax.default_enabled` and `tax.default_calculation` from your settings.
 *   terms: SubscriptionTermsInput, // What the subscription bills for, from a subscription plan or from subscription offers, selected by `type`.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'|'payment_method'|'subscription_plan'>, // Include related objects in the response. Supported expansions: customer, payment_method, subscription_plan. Expansion requires commerce.subscriptions.read plus the read scope for each expanded resource. Limits: at most 10 unique expand paths per request. Checkout session credentials cannot use expand on this route.
 * }
 * @phpstan-type SubscriptionBillingScheduleUpdateInputFlint array{
 *   billing_anchor_day?: int, // UTC day of the month used for monthly and yearly billing. Overrides the day inferred from a moved next_billing_at.
 *   next_billing_at: string|\DateTimeInterface, // Future date at which Flint attempts the next charge.
 *   owner: 'flint', // Who supplies billing dates after this update.
 * }
 * @phpstan-type SubscriptionBillingScheduleUpdateInputExternal array{
 *   next_billing_at?: string|\DateTimeInterface|null, // Future date at which Flint attempts the next charge. Omit to preserve the date or send null to clear it.
 *   owner: 'external', // Who supplies billing dates after this update.
 * }
 * @phpstan-type SubscriptionBillingScheduleUpdateInput SubscriptionBillingScheduleUpdateInputFlint|SubscriptionBillingScheduleUpdateInputExternal
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateSubscriptionRequest array{
 *   billing_interval?: 'daily'|'weekly'|'monthly'|'yearly', // New billing interval unit. Send it with `billing_interval_count`; the pair must be one the subscription's `billing_interval_options` offer. It applies from the next renewal that has not been paid, and it is refused while a plan change is scheduled. Not accepted as null.
 *   billing_interval_count?: int, // Number of `billing_interval` units between charges, from 1 to 365. Send it with `billing_interval`. Not accepted as null.
 *   billing_schedule?: SubscriptionBillingScheduleUpdateInput, // Changes who supplies billing dates and, for a Flint-owned schedule, the next billing date. Send it alone: combining it with other subscription fields is refused.
 *   cancel_at_period_end?: false, // Send `false` to undo a scheduled cancellation. `true` isn't accepted: schedule a cancellation with POST /v1/subscriptions/{subscription_id}/cancel. Not accepted as null.
 *   delivery?: SubscriptionDeliveryInput, // Replaces the whole saved delivery preference. The delivery method must be one the subscription's plan offers. Not accepted as null.
 *   end_after?: SubscriptionEndAfterInput|null, // Replace the complete automatic end condition, or send null to clear it. Requires expected_version. Buyers cannot change this field.
 *   expected_version?: int, // The current subscription version. Required when end_after or platform_fee_rule is present.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   gift_recipient?: SubscriptionGiftRecipientInput|null, // Replace the whole gift recipient, or send null to clear it. There are no partial changes. Send expected_version to guard against concurrent changes. Buyers cannot change this field.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. This operation also limits the metadata object you send, before merging: at most 50 keys, counting null deletions, each key 1 to 256 Unicode code points, and at most 32768 UTF-8 bytes of keys plus values.
 *   payment_method_id?: string, // ID of the saved payment method to charge for renewals. It must belong to the subscription's customer, be active, and allow charges without the buyer present. Not accepted as null.
 *   platform_fee_rule?: PlatformFeeRuleInput|null, // Replace the whole rule or send null to remove it. Requires expected_version. Only a partner app install token can set or remove a platform fee rule.
 *   scheduled_plan_change?: null, // Send null to cancel a scheduled plan change and keep the current plan. Omit to leave it unchanged. Schedule or replace through change-plan.
 *   tax?: SubscriptionTaxInput|null, // Replace the subscription's tax as a whole, or send null to clear it, so its orders follow your settings again. Orders Flint creates after the change use it; an open renewal order keeps the tax it was created with. Buyers cannot change this field.
 * }
 * @phpstan-type CreateSubscriptionAccessLinkRequest array{
 *   purpose?: 'subscription_view'|'subscription_manage', // subscription_view opens the subscription read-only. subscription_manage also lets the buyer cancel, pause, or undo a scheduled cancellation, subject to your store's policy and the subscription's state; it requires commerce.subscriptions.write. Both work for 14 days or 5 opens.
 *   return_url?: string, // Where the buyer can return to on your site. Kept for the browser session this link starts, until sign-out or session end. Absolute HTTPS URL without credentials; test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Query strings and fragments are allowed. Omit it for no return destination.
 * }
 * @phpstan-type CancelSubscriptionRequest array{
 *   cancel_immediately?: bool, // When true, ends the subscription now. Otherwise, schedules cancellation at trial_end_at while trialing, current_period_end_at while active, or next_retry_at while past_due, instead of that charge. An active subscription with an expired renewal delivery hold ends now. A scheduled, incomplete, or paused subscription, or a past_due subscription without next_retry_at, requires cancel_immediately: true; otherwise returns 409 ACTION_NOT_ALLOWED with reason period_end_unavailable. A buyer may cancel immediately when the store allows buyer_chooses or no scheduled cancellation time is available. Under end_of_period, a trial continues until trial_end_at.
 *   cancellation_comment?: string, // Free text about the cancellation, up to 500 characters after surrounding spaces are trimmed. Recorded in cancellation_details.comment, which only merchant credentials read.
 *   cancellation_reason_code?: 'too_expensive'|'missing_features'|'switched_service'|'unused'|'customer_service'|'too_complex'|'low_quality'|'other', // Optional. Why the subscription is being canceled. A buyer can choose a reason from customer_account.buyer_capabilities.cancellation_reasons and must omit this field if the list is empty. Merchant credentials can send any listed code. Recorded in cancellation_details.reason_code.
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   initiated_by?: 'buyer'|'merchant'|'integration', // Who asked to cancel: buyer, merchant, or integration. Defaults to merchant. Attribution only; this does not apply the store's buyer limits. To enforce them, use a customer session on POST /v1/me/subscriptions/{subscription_id}/cancel. Recorded in cancellation_details.requested_by and cancellation_reason.
 * }
 * @phpstan-type ChangeSubscriptionPlanRequest array{
 *   billing_interval?: 'daily'|'weekly'|'monthly'|'yearly', // Send with billing_interval_count to choose a target plan option. Omit both to keep the current interval if the target offers that pair, otherwise use the target plan's default interval and count.
 *   billing_interval_count?: int, // Required when billing_interval is sent; billing_interval is required when this field is sent.
 *   billing_starts: 'now'|'next_renewal'|'period_end'|'prorated_now', // now bills a new period with credit for unused paid item time. next_renewal changes the plan immediately and keeps the current paid period and next billing date. period_end keeps the current plan until the next charged renewal, then applies and bills the scheduled terms. prorated_now charges the new terms for the rest of the current period, less unused paid item credit, and keeps the billing period and anchor.
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   line_items?: list<SubscriptionPlanChangeLineItemInput>, // Optional quantities for target plan lines, with no duplicate IDs. Omitted lines carry their paired current line's quantity, or use the target line's quantity when unpaired. If an adjusted current quantity cannot be paired, send a quantity for every target line.
 *   subscription_plan_id: string, // The target subscription plan.
 * }
 * @phpstan-type SubscriptionQuantityChangeLineItemInput array{
 *   quantity: int, // Whole-number line quantity; fractional quantities are not supported.
 *   subscription_line_item_id: string, // The existing subscription line to change.
 * }
 * @phpstan-type ChangeSubscriptionQuantityRequest array{
 *   billing_starts: 'prorated_now'|'next_renewal'|'period_end', // prorated_now charges the prorated difference now and keeps the current period and anchor; next_renewal changes quantities now without charging; period_end schedules them for the next billing boundary.
 *   expected_version?: int, // Reject the request if the subscription version has changed.
 *   line_items: list<SubscriptionQuantityChangeLineItemInput>, // Quantities for existing subscription lines, with distinct IDs. Omitted lines keep their quantities. line_items is required.
 * }
 * @phpstan-type ListLineItemsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CreateSubscriptionLineItemRequestVariant array{
 *   bundle_id?: string, // ID of the catalog bundle to add. Required when `type` is `bundle`; not accepted when it is `variant`. The line is priced from the bundle's catalog price for the subscription's customer when it is added.
 *   expected_subscription_version?: int, // Subscription version last read. A stale version returns VERSION_CONFLICT.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   type: 'variant', // The catalog source of the new line: variant or bundle.
 *   variant_id: string, // ID of the catalog variant to add. Required when `type` is `variant`; not accepted when it is `bundle`. The line is priced from the variant's catalog price for the subscription's customer when it is added.
 * }
 * @phpstan-type CreateSubscriptionLineItemRequestBundle array{
 *   bundle_id: string, // ID of the catalog bundle to add. Required when `type` is `bundle`; not accepted when it is `variant`. The line is priced from the bundle's catalog price for the subscription's customer when it is added.
 *   expected_subscription_version?: int, // Subscription version last read. A stale version returns VERSION_CONFLICT.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   type: 'bundle', // The catalog source of the new line: variant or bundle.
 *   variant_id?: string, // ID of the catalog variant to add. Required when `type` is `variant`; not accepted when it is `bundle`. The line is priced from the variant's catalog price for the subscription's customer when it is added.
 * }
 * @phpstan-type CreateSubscriptionLineItemRequest CreateSubscriptionLineItemRequestVariant|CreateSubscriptionLineItemRequestBundle
 * @phpstan-type DeleteLineItemParams array{
 *   expected_version?: int, // Reject the deletion if the subscription version has changed.
 * }
 * @phpstan-type UpdateSubscriptionLineItemRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   variant_id?: string, // ID of the catalog variant to swap the line to. The line keeps its quantity unless `quantity` is also sent, and is priced from the variant's catalog price for the subscription's customer.
 * }
 * @phpstan-type PauseSubscriptionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   pause_duration_cycles?: int, // Billing cycles to pause for, at least 1. Omit it to pause until the subscription is resumed. A pause with a duration resumes automatically at scheduled_resume_at. Repeating the same pause length returns the paused subscription; changing the length requires resuming first. When the store's customer_account.buyer_capabilities.pause.max_cycles is set, a buyer must send a value from 1 to that limit.
 * }
 * @phpstan-type ListPaymentRetriesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 * }
 * @phpstan-type CreatePaymentRetryParams array{
 * }
 * @phpstan-type ApplySubscriptionPromotionRequest array{
 *   expected_version?: int, // Apply only if this matches the subscription's current version.
 *   first_cycle?: int, // First charged cycle eligible for this promotion. Defaults to the next cycle without a renewal order, which is also the minimum: completed_cycles + 1, or completed_cycles + 2 while past_due. The maximum is completed_cycles + 120. The unpaid past_due order keeps its price.
 *   promotion: PromotionRefInput, // Promotion to attach. Reattaching a removed promotion freezes its current terms and keeps its consumed cycles.
 *   replace_promotion_id?: string, // Active or scheduled promotion to replace. It stops applying from first_cycle and continues to apply to earlier cycles. Must differ from the new promotion. An offer's own promotion cannot be replaced.
 * }
 * @phpstan-type RemoveSubscriptionPromotionsRequest array{
 *   expected_version?: int, // Remove only if this matches the subscription's current version.
 *   promotion_ids: list<string>, // Active or scheduled promotions to remove. Renewal orders created after removal omit them; paid orders and the unpaid past_due order keep their discounts. Consumed cycles are kept for reattachment.
 * }
 * @phpstan-type RenewSubscriptionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 * }
 * @phpstan-type ResourceVersionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 * }
 * @phpstan-type SkipSubscriptionCycleRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   initiated_by?: 'buyer'|'merchant'|'integration', // Who asked for the skip: buyer, merchant, or integration. Defaults to merchant. Attribution only; this does not apply the store's buyer limits. To enforce them, use a customer session on POST /v1/me/subscriptions/{subscription_id}/skip-cycle. Flint's skip email says the buyer skipped for buyer, and that the store skipped otherwise.
 * }
 */
final class Subscriptions extends \Flint\Core\Service
{
    /**
     * List subscriptions
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Subscription>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/subscriptions', [], $params, null);
    }

    /**
     * Create subscription
     *
     * @param CreateSubscriptionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\Subscription
    {
        return $this->api->call('POST /v1/subscriptions', [], $params, $idempotencyKey);
    }

    /**
     * Get subscription
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $subscriptionId, #[\SensitiveParameter] array $params = []): \Flint\Model\Subscription
    {
        return $this->api->call('GET /v1/subscriptions/{subscription_id}', [$subscriptionId], $params, null);
    }

    /**
     * Update subscription
     *
     * @param UpdateSubscriptionRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $subscriptionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Subscription
    {
        return $this->api->call('PATCH /v1/subscriptions/{subscription_id}', [$subscriptionId], $params, $idempotencyKey);
    }

    /**
     * Create a subscription access link
     *
     * @param CreateSubscriptionAccessLinkRequest $params
     * @throws \Flint\FlintException
     */
    public function createAccessLink(string $subscriptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\AccessLink
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/access-links', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Cancel subscription
     *
     * @param CancelSubscriptionRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $subscriptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Subscription
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/cancel', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Change subscription plan
     *
     * @param ChangeSubscriptionPlanRequest $params
     * @throws \Flint\FlintException
     */
    public function changePlan(string $subscriptionId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\SubscriptionPlanChangeResult
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/change-plan', [$subscriptionId], $params, $idempotencyKey);
    }

    /**
     * Change subscription quantity
     *
     * @param ChangeSubscriptionQuantityRequest $params
     * @throws \Flint\FlintException
     */
    public function changeQuantity(string $subscriptionId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\SubscriptionQuantityChangeResult
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/change-quantity', [$subscriptionId], $params, $idempotencyKey);
    }

    /**
     * List subscription line items
     *
     * @param ListLineItemsParams $params
     * @return \Flint\Page<\Flint\Model\SubscriptionLineItem>
     * @throws \Flint\FlintException
     */
    public function listLineItems(string $subscriptionId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/subscriptions/{subscription_id}/line-items', [$subscriptionId], $params, null);
    }

    /**
     * Add subscription line item
     *
     * @param CreateSubscriptionLineItemRequest $params
     * @throws \Flint\FlintException
     */
    public function createLineItem(string $subscriptionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Subscription
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/line-items', [$subscriptionId], $params, $idempotencyKey);
    }

    /**
     * Remove subscription line item
     *
     * @param DeleteLineItemParams $params
     * @throws \Flint\FlintException
     */
    public function deleteLineItem(string $subscriptionId, string $subscriptionLineItemId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Subscription
    {
        return $this->api->call('DELETE /v1/subscriptions/{subscription_id}/line-items/{subscription_line_item_id}', [$subscriptionId, $subscriptionLineItemId], $params, $idempotencyKey);
    }

    /**
     * Update subscription line item
     *
     * @param UpdateSubscriptionLineItemRequest $params
     * @throws \Flint\FlintException
     */
    public function updateLineItem(string $subscriptionId, string $subscriptionLineItemId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Subscription
    {
        return $this->api->call('PATCH /v1/subscriptions/{subscription_id}/line-items/{subscription_line_item_id}', [$subscriptionId, $subscriptionLineItemId], $params, $idempotencyKey);
    }

    /**
     * Pause subscription
     *
     * @param PauseSubscriptionRequest $params
     * @throws \Flint\FlintException
     */
    public function pause(string $subscriptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Subscription
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/pause', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List subscription payment retries
     *
     * @param ListPaymentRetriesParams $params
     * @return \Flint\Page<\Flint\Model\SubscriptionPaymentRetry>
     * @throws \Flint\FlintException
     */
    public function listPaymentRetries(string $subscriptionId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/subscriptions/{subscription_id}/payment-retries', [$subscriptionId], $params, null);
    }

    /**
     * Retry subscription payment
     *
     * @param CreatePaymentRetryParams $params
     * @throws \Flint\FlintException
     */
    public function createPaymentRetry(string $subscriptionId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\SubscriptionPaymentRetry
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/payment-retries', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Get subscription payment retry
     *
     * @throws \Flint\FlintException
     */
    public function getPaymentRetry(string $subscriptionId, string $subscriptionPaymentRetryId): \Flint\Model\SubscriptionPaymentRetry
    {
        return $this->api->call('GET /v1/subscriptions/{subscription_id}/payment-retries/{subscription_payment_retry_id}', [$subscriptionId, $subscriptionPaymentRetryId], null, null);
    }

    /**
     * Apply subscription promotion
     *
     * @param ApplySubscriptionPromotionRequest $params
     * @throws \Flint\FlintException
     */
    public function applyPromotion(string $subscriptionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Subscription
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/promotions', [$subscriptionId], $params, $idempotencyKey);
    }

    /**
     * Remove subscription promotions
     *
     * @param RemoveSubscriptionPromotionsRequest $params
     * @throws \Flint\FlintException
     */
    public function removePromotions(string $subscriptionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Subscription
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/promotions/remove', [$subscriptionId], $params, $idempotencyKey);
    }

    /**
     * Renew subscription now
     *
     * @param RenewSubscriptionRequest $params
     * @throws \Flint\FlintException
     */
    public function renew(string $subscriptionId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\SubscriptionRenewalResult
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/renew', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Resume subscription
     *
     * @param ResourceVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function resume(string $subscriptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Subscription
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/resume', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Skip subscription cycle
     *
     * @param SkipSubscriptionCycleRequest $params
     * @throws \Flint\FlintException
     */
    public function skipCycle(string $subscriptionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Subscription
    {
        return $this->api->call('POST /v1/subscriptions/{subscription_id}/skip-cycle', [$subscriptionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
