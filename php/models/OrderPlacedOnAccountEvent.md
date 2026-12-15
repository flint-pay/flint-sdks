[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderPlacedOnAccountEvent

The `order.placed_on_account` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [OrderPlacedOnAccountEventData](../models/OrderPlacedOnAccountEventData.md#orderplacedonaccounteventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"order.placed_on_account"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | [OrderPlacedOnAccountEventRequest](../models/OrderPlacedOnAccountEventRequest.md#orderplacedonaccounteventrequest) or null | The originating request. `null` when the event has no originating request ID. |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### OrderPlacedOnAccountEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`, `loyalty`. `object`: [field definitions](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1object). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributes). |

### OrderPlacedOnAccountEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### OrderPlacedOnAccountEvent.data fields 1.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`, `loyalty`.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active_payment_review_id` | Optional | string or null | The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials. Example: `"rev_01KEZF7C00BVBQ00XDFNKB1EF6"`. |
| `authorization_amounts` | Optional | [OrderAuthorizationAmounts](../models/OrderAuthorizationAmounts.md#orderauthorizationamounts) | The amounts authorized and still capturable on the order's payments. The amounts authorized and still capturable on an order's payments, with the authorization expiry. `authorization_amounts`: [field definitions](../models/OrderResponse.md#orderresponsedataauthorization_amounts). |
| `available_store_credit` | Optional | Array of [OrderGiftCardSelection](../models/OrderGiftCardSelection.md#ordergiftcardselection) | Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available. `available_store_credit[]`: [field definitions](../models/OrderResponse.md#orderresponsedataavailable_store_credit). |
| `buyer_contact` | Optional | [CheckoutBuyerContact](../models/CheckoutBuyerContact.md#checkoutbuyercontact) | Email and phone saved when payment started, from the pay request or checkout session. After payment, Flint can fill an empty phone field on the linked customer and can also fill an empty email field for checkout sessions. Buyer contact supplied with payment or saved during checkout. `buyer_contact`: [field definitions](../models/OrderResponse.md#orderresponsedatabuyer_contact). |
| `buyer_note` | Optional | string | A note to the buyer. |
| `charges` | Required | Array of [OrderCharge](../models/OrderCharge.md#ordercharge) | Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount. `charges[]`: [field definitions](../models/OrderResponse.md#orderresponsedatacharges). |
| `checkout_billing_contact` | Optional | [CheckoutBillingContact](../models/CheckoutBillingContact.md#checkoutbillingcontact) | Read the order after payment settles for billing details supplied by its Checkout or embedded payment credential. Omitted for buyer credentials and when no billing details were recorded. Billing details from the payment credential in Checkout or an embedded order payment. `checkout_billing_contact`: [field definitions](../models/OrderResponse.md#orderresponsedatacheckout_billing_contact). |
| `checkout_session_ids` | Required | Array of string | IDs of the checkout sessions opened for this order. Items: Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. |
| `client_reference` | Optional | string or null | Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. minLength: `1`. maxLength: `255`. |
| `closed_at` | Optional | string | When the order last closed. Present exactly when status is closed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `closed_reason` | Optional | string | Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values. Values: `"invoice_voided"`, `"paid"`, `"closed_by_merchant"`, `"checkout_expired"`, `"written_off"`, `"superseded"`, `"return_resolution_canceled"`, `"other"`. |
| `closed_reason_message` | Optional | string | The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer. |
| `created_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `custom_field_answers` | Optional | Array of (object and Alternative shapes (see declared variants)) | The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_&lt;key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. maxItems: `20`. `custom_field_answers[]`: [declared alternatives](../models/OrderResponse.md#orderresponsedatacustom_field_answers). |
| `customer` | Optional | [ExpandedCustomerSummary](../models/ExpandedCustomerSummary.md#expandedcustomersummary) or null | Customer summary included when `expand` names `customer`; `null` when expanded and no customer is linked. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. `customer`: [declared alternatives](../models/OrderResponse.md#orderresponsedatacustomer). |
| `customer_id` | Optional | string | ID of the customer this order belongs to. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `deferred_promotions` | Required | Array of [DeferredPromotion](../models/DeferredPromotion.md#deferredpromotion) | Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred. `deferred_promotions[]`: [field definitions](../models/DisputeResponse.md#disputeresponsedataorder-variant-1deferred_promotions). |
| `delivery` | Optional | [OrderDeliverySummary](../models/OrderDeliverySummary.md#orderdeliverysummary) | Method, type and recipient of governing_delivery_selection_id. The address remains in delivery_destination. Omitted when no shipment or local-delivery selection governs the order. Method, type and recipient of governing_delivery_selection_id. delivery_destination contains the resolved address. These values describe the same selection. `delivery`: [field definitions](../models/OrderResponse.md#orderresponsedatadelivery). |
| `delivery_destination` | Optional | [OrderDeliveryDestination](../models/OrderDeliveryDestination.md#orderdeliverydestination) | The shipment or local-delivery destination committed for this order. Payment freezes this value; fulfillment recipient changes do not replace it. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. Where an order is delivered: the address, the recipient, and where the destination came from. `delivery_destination`: [field definitions](../models/OrderResponse.md#orderresponsedatadelivery_destination). |
| `discounts` | Required | Array of [WebhookSnapshotOrderDiscount](../models/WebhookSnapshotOrderDiscount.md#webhooksnapshotorderdiscount) | Discounts applied to the order, each with its amount, status, and the line items and charges it covers. `discounts[]`: [field definitions](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1objectdiscounts). |
| `dispute_status` | Optional | string | Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials. Values: [10 declared values](#orderplacedonaccounteventdata-fields-1object-dispute_status-values). |
| `external_reference_id` | Optional | string | Caller-owned identifier for this resource in an external system. maxLength: `255`. Example: `"warehouse-1842"`. |
| `fulfillment_status` | Optional | string | Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required. Values: `"not_fulfilled"`, `"partially_fulfilled"`, `"fulfilled"`, `"canceled"`, `"not_applicable"`, `"closed"`. |
| `fulfillments` | Required | Array of [WebhookSnapshotFulfillment](../models/WebhookSnapshotFulfillment.md#webhooksnapshotfulfillment) | Fulfillments created for the order, each covering a set of its line items. `fulfillments[]`: [field definitions](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1objectfulfillments). |
| `gift_card_estimate` | Optional | [OrderGiftCardEstimate](../models/OrderGiftCardEstimate.md#ordergiftcardestimate) | An estimate of how the order balance splits between gift cards and the payment processor. An estimate of how an order total splits between gift cards and the payment processor, and whether gift cards can pay it. |
| `gift_card_settlements` | Required | Array of [OrderGiftCardSettlement](../models/OrderGiftCardSettlement.md#ordergiftcardsettlement) | The gift card redemptions applied to the order's payments. `gift_card_settlements[]`: [field definitions](../models/OrderResponse.md#orderresponsedatagift_card_settlements). |
| `gift_card_tender_enabled` | Required | boolean | Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts. |
| `gift_cards` | Required | Array of [OrderGiftCardSelection](../models/OrderGiftCardSelection.md#ordergiftcardselection) | Gift cards available to pay the order, with each card's available balance. `gift_cards[]`: [field definitions](../models/OrderResponse.md#orderresponsedataavailable_store_credit). |
| `governing_delivery_selection_id` | Required | string or null | ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection. Example: `"dsel_01KEZF7C00QC35XBXVXQSCEB2D"`. |
| `handover` | Optional | Alternative shapes (see declared variants) | How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover. `handover`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1objecthandover). |
| `has_unshipped_quantity` | Optional | boolean | Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status. |
| `internal_note` | Optional | string | A note for your team. Buyer reads leave it out. |
| `inventory_exception_reason` | Optional | string | Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added. Values: `"inventory_deduction_failed"`, `"inventory_handoff_failed"`, `"auto_refund_required"`, `"auto_refund_failed"`, `"policy_resolution_failed"`, `"other"`. |
| `inventory_exception_resolution_message` | Optional | string | The merchant note supplied when resolving the inventory exception. It is not shown to the buyer. |
| `inventory_exception_status` | Optional | string | Whether an inventory problem after payment needs attention. Values: `"paid_inventory_failed"`, `"resolved"`. |
| `inventory_reservation_id` | Optional | string | The reservation holding stock for this order, when one exists. Example: `"invr_01KEZF7C0041ENRR0C2NF3AP12"`. |
| `inventory_routing_source` | Optional | [InventoryRoutingSource](../models/InventoryRoutingSource.md#inventoryroutingsource) | Where this order's tracked demand is routed. Required before an order containing tracked variants can hold stock. Where an order, payment link, or reservation routes inventory from: a fixed Location, an inventory allocation policy, or one policy revision. `inventory_routing_source`: [field definitions](../models/OrderResponse.md#orderresponsedatainventory_routing_source). |
| `invoice_id` | Required | string or null | The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. |
| `is_on_payment_terms` | Optional | boolean | Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off. |
| `line_items` | Required | Array of [WebhookSnapshotOrderLineItem](../models/WebhookSnapshotOrderLineItem.md#webhooksnapshotorderlineitem) | Items the order sells, each with its pricing, tax, and fulfillment quantities. `line_items[]`: [field definitions](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1objectline_items). |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `metadata` | Optional | Map of string | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/OrderResponse.md#orderresponsedatachargesmetadata). |
| `order_id` | Required | string | Unique identifier for this order, prefixed `ord_`. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `order_number` | Optional | string | Human-readable order number for receipts and merchant reference. |
| `origin` | Optional | string | How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin. Values: `"virtual_terminal"`, `"payment_link"`, `"shop"`, `"checkout"`, `"api"`, `"subscription"`, `"invoice"`. |
| `paid_at` | Required | string or null | When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `payment_intent_ids` | Required | Array of string | IDs of the payment intents created to collect this order. Items: Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. |
| `payment_intents` | Optional | Array of [ExpandedPaymentIntentSummary](../models/ExpandedPaymentIntentSummary.md#expandedpaymentintentsummary) | Payment intents included when `expand` names `payment_intents`. `payment_intents[]`: [field definitions](../models/OrderResponse.md#orderresponsedatapayment_intents). |
| `payment_link_id` | Optional | string | Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example: `"pl_01KEZF7C007WDMA5P9BPZ8J2AM"`. |
| `payment_status` | Required | string | Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount. Values: `"unpaid"`, `"partially_paid"`, `"paid"`. |
| `pending_order_edit_id` | Optional | string or null | The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials. Example: `"oed_01KEZF7C00A6BQ4TBGWFDJ944A"`. |
| `placed_on_account_at` | Optional | string or null | When the buyer placed this order on account at checkout. Null when it was not placed on account. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `prepayment_order_id` | Required | string or null | Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `pricing_amounts` | Required | [PricingAmounts](../models/PricingAmounts.md#pricingamounts) | The order's money totals: subtotal, discounts, charges, tax, requested tip, and total. The money totals for an order or invoice: subtotal, discounts, charges, tax, requested tip, and total. |
| `refund_ids` | Required | Array of string | IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts. Items: Example: `"ref_01KEZF7C003DTD59WKYHEXYQ1K"`. |
| `refund_status` | Required | string | Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count. Values: `"none"`, `"partially_refunded"`, `"refunded"`. |
| `return_credit_settlements` | Required | Array of [OrderReturnCreditSettlement](../models/OrderReturnCreditSettlement.md#orderreturncreditsettlement) | Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money. `return_credit_settlements[]`: [field definitions](../models/OrderResponse.md#orderresponsedatareturn_credit_settlements). |
| `return_resolution_id` | Optional | string | ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create. Example: `"retres_01KEZF7C00C7RZJN31W9SGMEQ3"`. |
| `settlement_amounts` | Required | [OrderSettlementAmounts](../models/OrderSettlementAmounts.md#ordersettlementamounts) | How much of the order has been paid, refunded, credited, written off, and settled as tips, and what is still outstanding. The bill settlement amounts plus order overpayments, settled tips, debt discharged by final capture, and value order edits removed. Money collected, returned, waived, and still owed on a bill. Money collected, returned, waived, and still owed on a bill. |
| `shop_id` | Optional | string | ID of the shop that started checkout. Example: `"shop_01KEZF7C005VQBPV4FZHDZPAHE"`. |
| `status` | Required | string | Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Values: `"open"`, `"closed"`. |
| `subscription` | Optional | [ExpandedSubscriptionSummary](../models/ExpandedSubscriptionSummary.md#expandedsubscriptionsummary) or null | Subscription summary included when `expand` names `subscription`; `null` when expanded and this order does not bill a subscription. Present only when `expand` includes `subscription`; `null` when expanded and there is no related subscription. `subscription`: [declared alternatives](../models/OrderResponse.md#orderresponsedatasubscription). |
| `subscription_cycle` | Optional | integer | Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle. Format: `uint64`. minimum: `0`. |
| `subscription_delivery_changed_at` | Optional | string | Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `subscription_delivery_number` | Required | integer or null | Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order. Format: `uint32`. minimum: `2`. maximum: `24`. |
| `subscription_id` | Optional | string | ID of the subscription this order bills. Absent on an order that isn't from a subscription. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |
| `subscription_plan` | Optional | [ExpandedSubscriptionPlanSummary](../models/ExpandedSubscriptionPlanSummary.md#expandedsubscriptionplansummary) or null | Plan summary included when `expand` names `subscription_plan`; `null` when expanded and this order does not bill a subscription plan. Present only when `expand` includes `subscription_plan`; `null` when expanded and there is no related subscription plan. `subscription_plan`: [declared alternatives](../models/OrderResponse.md#orderresponsedatasubscription_plan). |
| `subscription_plan_id` | Optional | string | ID of the subscription plan this order bills. Absent on an order that isn't from a subscription. Example: `"plan_01KEZF7C004CY5ZR33XST2AASV"`. |
| `supported_actions` | Optional | Array of string | Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials. Items values: `"close"`, `"pay"`, `"resolve_inventory_exception"`. |
| `tax` | Required | [OrderTax](../models/OrderTax.md#ordertax) | The order's tax state: whether tax is enabled, its status, location, exemption, and per-jurisdiction rows. An order's tax state, including its mode, price mode, status, location, exemption, and tax breakdowns. `tax`: [field definitions](../models/OrderResponse.md#orderresponsedatatax). |
| `ticketed_event` | Optional | [TicketedEvent](../models/TicketedEvent.md#ticketedevent) | Event and tickets this order sold through an event payment link. Absent on other orders. Event details for a ticketed order: name, location, start time, time zone, and the tickets issued. `ticketed_event`: [field definitions](../models/OrderResponse.md#orderresponsedataticketed_event). |
| `tips` | Required | Array of [Tip](../models/Tip.md#tip) | Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled. `tips[]`: [field definitions](../models/OrderResponse.md#orderresponsedatatips). |
| `updated_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied. Format: `int64`. |

#### OrderPlacedOnAccountEvent.data fields 1.object dispute_status values

- `"none"`
- `"inquiry_needs_response"`
- `"inquiry_under_review"`
- `"inquiry_closed"`
- `"needs_response"`
- `"under_review"`
- `"won"`
- `"lost"`
- `"prevented"`
- `"other"`

### OrderPlacedOnAccountEvent.data fields 1.object.authorization_amounts

Field definitions: [OrderResponse.data.authorization_amounts](../models/OrderResponse.md#orderresponsedataauthorization_amounts).

### OrderPlacedOnAccountEvent.data fields 1.object.available_store_credit[]

Field definitions: [OrderResponse.data.available_store_credit[]](../models/OrderResponse.md#orderresponsedataavailable_store_credit).

### OrderPlacedOnAccountEvent.data fields 1.object.buyer_contact

Field definitions: [OrderResponse.data.buyer_contact](../models/OrderResponse.md#orderresponsedatabuyer_contact).

### OrderPlacedOnAccountEvent.data fields 1.object.charges[]

Field definitions: [OrderResponse.data.charges[]](../models/OrderResponse.md#orderresponsedatacharges).

### OrderPlacedOnAccountEvent.data fields 1.object.checkout_billing_contact

Field definitions: [OrderResponse.data.checkout_billing_contact](../models/OrderResponse.md#orderresponsedatacheckout_billing_contact).

### OrderPlacedOnAccountEvent.data fields 1.object.custom_field_answers[]

Declared alternatives: [OrderResponse.data.custom_field_answers[]](../models/OrderResponse.md#orderresponsedatacustom_field_answers).

### OrderPlacedOnAccountEvent.data fields 1.object.customer

Declared alternatives: [OrderResponse.data.customer](../models/OrderResponse.md#orderresponsedatacustomer).

### OrderPlacedOnAccountEvent.data fields 1.object.deferred_promotions[]

Field definitions: [DisputeResponse.data.order variant 1.deferred_promotions[]](../models/DisputeResponse.md#disputeresponsedataorder-variant-1deferred_promotions).

### OrderPlacedOnAccountEvent.data fields 1.object.delivery

Field definitions: [OrderResponse.data.delivery](../models/OrderResponse.md#orderresponsedatadelivery).

### OrderPlacedOnAccountEvent.data fields 1.object.delivery_destination

Field definitions: [OrderResponse.data.delivery_destination](../models/OrderResponse.md#orderresponsedatadelivery_destination).

### OrderPlacedOnAccountEvent.data fields 1.object.discounts[]

A discount applied to an order, with its amount, status, and the line items and charges it covers. It comes from a manual discount or a promotion.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Discount amount before limits apply, such as 20% of $100 resolving to $20. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `applied_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Amount the discount took off. It is less than `amount_money` when a limit applies, such as a discount that would take the order below zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `customer_facing_name` | Optional | string | Name the buyer sees for the discount. |
| `discount_class` | Optional | string | Which part of the order the discount reduces. Values: `"order"`, `"line_item"`, `"service_charge"`. |
| `loyalty_account_id` | Optional | string or null | The loyalty account charged for the reward. Null when another discount source was used. Example: `"lya_01KEZF7C00RBTT7GJAWBT2GDH2"`. |
| `loyalty_points` | Optional | integer or null | The reward's points cost when it was applied. Null when another discount source was used. Format: `int64`. |
| `loyalty_reward_id` | Optional | string or null | The applied reward. Null when another discount source was used. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. |
| `order_charge_ids` | Required | Array of string | IDs of the charges this discount reduces. Items: Example: `"och_01KEZF7C00XX8AKACP0GHKFWWT"`. |
| `order_discount_id` | Required | string | Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. Example: `"ad_01KEZF7C00T30DH97GR0A9BF31"`. |
| `order_id` | Required | string | ID of the order the discount applies to. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `order_line_item_ids` | Required | Array of string | IDs of the order line items this discount applies to. Items: Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. |
| `promotion_code` | Optional | string | Promotion code used to create this discount. Present only when source is promotion and a code was used. |
| `promotion_id` | Optional | string | Promotion that created this discount. Present only when source is promotion. Example: `"promo_01KEZF7C00QQ8EZ74BDYSZ315V"`. |
| `source` | Optional | string | Where the discount came from. Values: `"manual"`, `"promotion"`, `"plan_change_credit"`, `"proration"`, `"prepaid_delivery"`, `"loyalty_reward"`. |
| `status` | Required | string | Redemption state of the discount. Values: `"pending"`, `"redeemed"`, `"canceled"`. |

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[]

Work required to deliver an order's items.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active_hold` | Optional | [FulfillmentHold](../models/FulfillmentHold.md#fulfillmenthold) | Current hold details. Present exactly when status is on_hold. A hold on a fulfillment, with its reason, who placed it, and when it became active. `active_hold`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedataactive_hold). |
| `automatic_completion_at` | Optional | string or null | Earliest time Flint can complete this shipment fulfillment automatically. Null when automatic completion does not apply. A timestamp in the past means the shipment is due for the next hourly run. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `charges` | Optional | Array of [FulfillmentChargeLink](../models/FulfillmentChargeLink.md#fulfillmentchargelink) | Order charges associated with this fulfillment. `charges[]`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedatacharges). |
| `completed_at` | Optional | string | When the fulfillment was completed. Mirrors the completion time for its type: delivered_at for shipment, local delivery, and digital fulfillments, picked_up_at for pickup, service_details.completed_at for service fulfillments, and the order's paid_at for handovers completed at payment. Omitted until a completion time is recorded. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `created_at` | Required | string | When the fulfillment was created, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `customer_id` | Optional | string | Customer receiving this fulfillment, when one is set. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `delivery_choice_group_id` | Optional | string or null | Delivery choice group that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. Example: `"dcgrp_01KEZF7C00KYKJQ897HWM86AT8"`. |
| `delivery_execution_leg_id` | Optional | string or null | Execution leg of the selected delivery option that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. Example: `"dleg_01KEZF7C00VB59BKTRC8W4KR4M"`. |
| `delivery_method_id` | Optional | string or null | Delivery method chosen for this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Also `null` when it was created before this field was added. Always present with merchant credentials. Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. |
| `delivery_selection_id` | Optional | string or null | Delivery selection that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. Example: `"dsel_01KEZF7C00QC35XBXVXQSCEB2D"`. |
| `device_id` | Optional | string | Device associated with the fulfillment, when one is recorded. Example: `"dev_01KEZF7C0051ZP8MZSGHP989F6"`. |
| `digital_details` | Optional | [DigitalFulfillmentDetails](../models/DigitalFulfillmentDetails.md#digitalfulfillmentdetails) | Delivery URL and completion time for a digital fulfillment. Details of a digital fulfillment: when it was delivered (`delivered_at`) and its `delivery_url`. `digital_details`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedatadigital_details). |
| `dispatched_at` | Optional | string | First time this fulfillment reached dispatched. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `external_reference_id` | Optional | string | Caller-owned identifier for this resource in an external system. maxLength: `255`. Example: `"warehouse-1842"`. |
| `fulfillment_id` | Required | string | Stable identifier of the fulfillment. Example: `"ful_01KEZF7C00F24WVSTTWR1FQX5T"`. |
| `idempotency_key` | Optional | string or null | The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field. |
| `line_items` | Required | Array of [WebhookSnapshotFulfillmentLineItem](../models/WebhookSnapshotFulfillmentLineItem.md#webhooksnapshotfulfillmentlineitem) | Order lines and quantities allocated to this fulfillment. `line_items[]`: [field definitions](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1objectfulfillmentsline_items). |
| `local_delivery_details` | Optional | [DeliveryFulfillmentDetails](../models/DeliveryFulfillmentDetails.md#deliveryfulfillmentdetails) | Courier, delivery window, and handoff details for a local delivery fulfillment. Details of a local delivery fulfillment: courier, timing window, instructions, and tracking. Some fields are omitted for credentials that don't act for the verified customer. `local_delivery_details`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedatalocal_delivery_details). |
| `location_id` | Optional | string | Merchant location responsible for this fulfillment. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. |
| `metadata` | Optional | Map of string | Caller-owned key-value metadata associated with the fulfillment. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedatametadata). |
| `order` | Optional | [ExpandedOrderSummary](../models/ExpandedOrderSummary.md#expandedordersummary) or null | Order summary returned when the order relationship is expanded. Present only when `expand` includes `order`; `null` when expanded and there is no related order. `order`: [declared alternatives](../models/FulfillmentResponse.md#fulfillmentresponsedataorder). |
| `order_id` | Required | string | Order whose items this fulfillment delivers. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `order_number` | Optional | string | Human-readable number of the order this fulfillment belongs to. Omitted when the order has no number. |
| `outcome` | Optional | [FulfillmentOutcome](../models/FulfillmentOutcome.md#fulfillmentoutcome) | Terminal outcome details. Present exactly when status is no_show. The terminal outcome recorded for a fulfillment, such as a no-show, with its reason, notes, and when it occurred. `outcome`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedataoutcome). |
| `packages` | Optional | Array of [ExpandedPackageSummary](../models/ExpandedPackageSummary.md#expandedpackagesummary) | Packages associated with this fulfillment. `packages[]`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedatapackages). |
| `packed_at` | Optional | string | First time this fulfillment reached packed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `picked_at` | Optional | string | First time this fulfillment reached picked. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `pickup_details` | Optional | [PickupFulfillmentDetails](../models/PickupFulfillmentDetails.md#pickupfulfillmentdetails) | Pickup window, pickup mode, and handoff times for a pickup fulfillment. Pickup details. For a pickup that checkout creates, location_name, address, and instructions name the store the buyer chose and the delivery method's pickup instructions. The note the buyer left for the store is in recipient.instructions. `pickup_details`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedatapickup_details). |
| `recipient` | Optional | [FulfillmentRecipient](../models/FulfillmentRecipient.md#fulfillmentrecipient) | Omitted for a checkout session credential that doesn't act for the customer the buyer verified. The recipient of a fulfillment, with name, email, phone, address, and handling instructions. |
| `scheduled_start_at` | Required | string or null | Derived start of the service schedule or pickup, local delivery, or shipment window. Null when no schedule is booked, including digital fulfillments. Details remain the authoritative schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last descending. Sorting by due_at compares this same value with nulls last ascending and first descending. Ties use fulfillment_id in the same direction. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `service_details` | Optional | [ServiceFulfillmentDetails](../models/ServiceFulfillmentDetails.md#servicefulfillmentdetails) | Schedule and completion details for a service fulfillment. Details of a service fulfillment: the scheduled start and end, timezone, completion time, and notes. `service_details`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedataservice_details). |
| `shipment_details` | Optional | [ShipmentFulfillmentDetails](../models/ShipmentFulfillmentDetails.md#shipmentfulfillmentdetails) | Shipping schedule and ship time for a shipment fulfillment. Present only on shipment fulfillments with at least one value. Details of a shipment fulfillment: the shipping window, timezone, and when the shipment was handed to the carrier. `shipment_details`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedatashipment_details). |
| `shipments` | Optional | Array of [ExpandedShipmentSummary](../models/ExpandedShipmentSummary.md#expandedshipmentsummary) | Shipments associated with this fulfillment. `shipments[]`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedatashipments). |
| `status` | Required | string | Current fulfillment lifecycle status. Read supported_actions for available transitions. - `pending`: Work has not started and has not been accepted. Approval may be required before work can begin. - `accepted`: The provider accepted the fulfillment; work has not started. - `on_hold`: Work is paused. Release the hold to restore active_hold.previous_status, or use a supported forward action. - `in_progress`: Work has started and is not yet ready or complete. - `ready`: The fulfillment is ready for pickup, handoff, or completion. - `completed`: All fulfillment work completed successfully. - `canceled`: The fulfillment was intentionally canceled and will not continue. - `failed`: The fulfillment could not be completed. Resolve the recorded reason before creating replacement work. - `scheduled`: The fulfillment is scheduled for its recorded service or pickup window. - `preparing`: Warehouse or provider preparation is underway. - `picked`: The assigned items have been picked. - `packed`: The assigned items have been packed. - `dispatched`: The fulfillment left its origin for delivery or handoff. - `no_show`: A service appointment was missed. Read outcome for the recorded reason. Values: [14 declared values](#orderplacedonaccounteventdata-fields-1objectfulfillments-status-values). |
| `supported_actions` | Optional | Array of string | Read-only lifecycle actions accepted now, based on the fulfillment, its order payment status, holds, and shipment progress. Empty when none are available. Values name the verb route with hyphens replaced by underscores. Always present with merchant credentials. Items values: [14 declared values](#orderplacedonaccounteventdata-fields-1objectfulfillments-supported_actions--values). |
| `terminal_at` | Optional | string | When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This records the state transition; completed_at records completion evidence supplied for the fulfillment. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `type` | Required | string | How the items are delivered: shipment, pickup, local delivery, digital delivery, or service. Values: `"shipment"`, `"pickup"`, `"local_delivery"`, `"digital"`, `"service"`, `"handover"`. |
| `updated_at` | Required | string | When the fulfillment was last updated, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Monotonic fulfillment version for expected_version checks. Format: `uint64`. minimum: `1`. |

#### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[] status values

- `"pending"`
- `"accepted"`
- `"on_hold"`
- `"in_progress"`
- `"ready"`
- `"completed"`
- `"canceled"`
- `"failed"`
- `"scheduled"`
- `"preparing"`
- `"picked"`
- `"packed"`
- `"dispatched"`
- `"no_show"`

#### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[] supported_actions [] values

- `"accept"`
- `"cancel"`
- `"complete"`
- `"dispatch"`
- `"fail"`
- `"hold"`
- `"mark_no_show"`
- `"mark_packed"`
- `"mark_picked"`
- `"mark_preparing"`
- `"mark_ready"`
- `"release_hold"`
- `"schedule"`
- `"start"`

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].active_hold

Field definitions: [FulfillmentResponse.data.active_hold](../models/FulfillmentResponse.md#fulfillmentresponsedataactive_hold).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].charges[]

Field definitions: [FulfillmentResponse.data.charges[]](../models/FulfillmentResponse.md#fulfillmentresponsedatacharges).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].digital_details

Field definitions: [FulfillmentResponse.data.digital_details](../models/FulfillmentResponse.md#fulfillmentresponsedatadigital_details).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].line_items[]

An order line item and quantity included in a fulfillment, with the modifiers applied to it.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_component_id` | Required | string or null | Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components. Example: `"bunc_01KEZF7C00CQASEZGAPEANTGD1"`. |
| `modifiers` | Optional | Array of [OrderLineItemModifier](../models/OrderLineItemModifier.md#orderlineitemmodifier) | Modifier selections snapshotted from the order line for fulfillment. `modifiers[]`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedataline_itemsmodifiers). |
| `order_id` | Required | string | Order that owns the referenced line item. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `order_line_item_id` | Required | string | Order line whose quantity is allocated to the fulfillment. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. |
| `quantity` | Required | integer | Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported. Format: `int64`. |
| `refunded_quantity` | Optional | integer | Units on this fulfillment line that the buyer no longer paid for after a refund or order edit. Flint assigns these units to unsent fulfillments in creation order. Zero for sent or ended fulfillments, or when no units on this line were refunded. The count uses component units for bundle components, and fractional quantities are not supported. Format: `int64`. minimum: `0`. |

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].line_items[].modifiers[]

Field definitions: [FulfillmentResponse.data.line_items[].modifiers[]](../models/FulfillmentResponse.md#fulfillmentresponsedataline_itemsmodifiers).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].local_delivery_details

Field definitions: [FulfillmentResponse.data.local_delivery_details](../models/FulfillmentResponse.md#fulfillmentresponsedatalocal_delivery_details).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].metadata

Field definitions: [FulfillmentResponse.data.metadata](../models/FulfillmentResponse.md#fulfillmentresponsedatametadata).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].order

Declared alternatives: [FulfillmentResponse.data.order](../models/FulfillmentResponse.md#fulfillmentresponsedataorder).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].outcome

Field definitions: [FulfillmentResponse.data.outcome](../models/FulfillmentResponse.md#fulfillmentresponsedataoutcome).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].packages[]

Field definitions: [FulfillmentResponse.data.packages[]](../models/FulfillmentResponse.md#fulfillmentresponsedatapackages).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].pickup_details

Field definitions: [FulfillmentResponse.data.pickup_details](../models/FulfillmentResponse.md#fulfillmentresponsedatapickup_details).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].service_details

Field definitions: [FulfillmentResponse.data.service_details](../models/FulfillmentResponse.md#fulfillmentresponsedataservice_details).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].shipment_details

Field definitions: [FulfillmentResponse.data.shipment_details](../models/FulfillmentResponse.md#fulfillmentresponsedatashipment_details).

### OrderPlacedOnAccountEvent.data fields 1.object.fulfillments[].shipments[]

Field definitions: [FulfillmentResponse.data.shipments[]](../models/FulfillmentResponse.md#fulfillmentresponsedatashipments).

### OrderPlacedOnAccountEvent.data fields 1.object.gift_card_settlements[]

Field definitions: [OrderResponse.data.gift_card_settlements[]](../models/OrderResponse.md#orderresponsedatagift_card_settlements).

### OrderPlacedOnAccountEvent.data fields 1.object.gift_cards[]

Field definitions: [OrderResponse.data.available_store_credit[]](../models/OrderResponse.md#orderresponsedataavailable_store_credit).

### OrderPlacedOnAccountEvent.data fields 1.object.handover

How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover.

Field definitions: [shared fields](OrderClosedInstalledMerchantsEventInput.md#orderclosedinstalledmerchantseventinputdataobjecthandover).

### OrderPlacedOnAccountEvent.data fields 1.object.handover variant 1: `type` = `"carry_out"`

anyOf OrderHandover: How the buyer receives goods at a location in place of a delivery selection.; oneOf with type: "carry_out": How the buyer receives goods at a location in place of a delivery selection..

- Required: `type`.
- Optional: `timezone`, `window_end_at`, `window_start_at`.
- Constraints for `type`: Values: `"carry_out"`.

### OrderPlacedOnAccountEvent.data fields 1.object.handover variant 2: `type` = `"pickup"`

anyOf OrderHandover: How the buyer receives goods at a location in place of a delivery selection.; oneOf with type: "pickup": How the buyer receives goods at a location in place of a delivery selection..

- Required: `type`.
- Optional: `timezone`, `window_end_at`, `window_start_at`.
- Constraints for `type`: Values: `"pickup"`.

### OrderPlacedOnAccountEvent.data fields 1.object.handover variant 3

anyOf variant 2.

- Undeclared: `timezone`, `type`, `window_end_at`, `window_start_at`.

### OrderPlacedOnAccountEvent.data fields 1.object.inventory_routing_source

Field definitions: [OrderResponse.data.inventory_routing_source](../models/OrderResponse.md#orderresponsedatainventory_routing_source).

### OrderPlacedOnAccountEvent.data fields 1.object.line_items[]

An item purchased in an order.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `backordered_quantity` | Required | integer | Tracked line units waiting for stock. Always 0 when none are backordered. Whole-number quantity; fractional quantities are not supported. Format: `int64`. minimum: `0`. |
| `base_subtotal_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Unit price multiplied by quantity, before modifiers, discounts, and tax. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `bundle_components` | Required | Array of [BundleComponent](../models/BundleComponent.md#bundlecomponent) | Components fixed when the bundle line was added. The line takes their shared taxability and tax category; all component variants must share both stored values. An unset category equals only another unset category. `bundle_components[]`: [field definitions](../models/OrderResponse.md#orderresponsedataline_itemsbundle_components). |
| `bundle_id` | Optional | string | ID of the bundle the line was sold from. Example: `"bun_01KEZF7C00TQ6S76Z6CVQF5SVN"`. |
| `catalog_pricing` | Optional | [CatalogPricing](../models/CatalogPricing.md#catalogpricing) | Price source and applied quantity break frozen for a catalog variant line. Omitted for older lines, custom lines, and bundles. The source of a catalog variant line's selected net unit price. `catalog_pricing`: [field definitions](../models/OrderResponse.md#orderresponsedataline_itemscatalog_pricing). |
| `categories` | Required | Array of [CategoryReference](../models/CategoryReference.md#categoryreference) | Catalog categories of the item. `categories[]`: [field definitions](../models/OrderResponse.md#orderresponsedataline_itemscategories). |
| `description` | Optional | string | Description of the item as sold. |
| `digital_delivery_url` | Optional | string or null | The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link. Format: `uri`. maxLength: `2048`. Example: `"https://downloads.example.com/guide.pdf"`. |
| `discount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Discount value allocated to this line item. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `expected_ship_date` | Required | string or null | Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted. Format: `date`. Example: `"2026-08-02"`. |
| `fulfillment_quantities` | Optional | Array of [OrderLineItemFulfillmentQuantities](../models/OrderLineItemFulfillmentQuantities.md#orderlineitemfulfillmentquantities) | Current quantities for each required fulfillment obligation: one entry for a single item or one per bundle component that requires fulfillment. Quantities use line units for single items and component units for bundles. required_quantity equals unassigned_quantity + assigned_quantity + fulfilled_quantity + canceled_quantity + failed_quantity + removed_quantity. Omitted when the line needs no fulfillment or the order's obligations cannot be computed, including older lines without recorded requirements. `fulfillment_quantities[]`: [field definitions](../models/OrderResponse.md#orderresponsedataline_itemsfulfillment_quantities). |
| `fulfillment_requirements` | Optional | [OrderLineItemFulfillmentRequirements](../models/OrderLineItemFulfillmentRequirements.md#orderlineitemfulfillmentrequirements) | Fulfillment requirements fixed when the line item was created. direct describes a single item; components describes each bundle component. Omitted for older line items without recorded requirements. Fulfillment requirements for an order line item, given for a single item or for each component of a bundle. |
| `gift_card_purchase` | Optional | [GiftCardPurchaseSnapshot](../models/GiftCardPurchaseSnapshot.md#giftcardpurchasesnapshot) | Gift card details for a gift card purchase line. The gift card purchase details saved on an order line item: configuration, face value, price paid, and recipient. |
| `image` | Optional | [Image](../models/Image.md#image) | Image of the item as sold. An image with its URL, size, and alt text. |
| `inventory_snapshot` | Required | [LineItemInventorySnapshot](../models/LineItemInventorySnapshot.md#lineiteminventorysnapshot) or null | Whether the line tracks inventory, and the inventory demands fixed when the line was added. `null` when no inventory snapshot was recorded for the line. |
| `license_key_quantity` | Required | integer | Number of license keys promised by this line. The count is a whole number because fractional quantities are not supported. A variant that issues keys contributes one key per unit. For a bundle line, multiply the line quantity by each key-issuing component's quantity and add the results. Includes keys for a subscription started by this line. Renewal lines report 0. Refunds do not reduce this count. Keys arrive asynchronously after payment, so they may not exist yet when order.paid arrives. Format: `int64`. minimum: `0`. |
| `metadata` | Optional | Map of string | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/OrderResponse.md#orderresponsedatachargesmetadata). |
| `modifier_total_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Sum of the line item's modifier totals. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `modifiers` | Required | Array of [OrderLineItemModifier](../models/OrderLineItemModifier.md#orderlineitemmodifier) | Modifiers selected on the line, with their prices. `modifiers[]`: [field definitions](../models/FulfillmentResponse.md#fulfillmentresponsedataline_itemsmodifiers). |
| `name` | Required | string | Name of the item as sold. |
| `order_edit_id` | Required | string or null | The edit that added this line. Null when the line was not added by an order edit. Example: `"oed_01KEZF7C00A6BQ4TBGWFDJ944A"`. |
| `order_id` | Required | string | Order that owns this record or its referenced line item and charge. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `order_line_item_id` | Required | string | Unique identifier for this order line item, prefixed `li_`. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. |
| `payment_link_line_item_key` | Required | string or null | The `key` of the payment link line item this line was created from. Match order lines to the link's line items with it instead of by name. Flint sets it when checkout starts and it never changes; metadata updates don't affect it. `null` when the line didn't come from a payment link line item: the order didn't come from a payment link, the line was added to the order later, or the line came from a subscription plan through a subscription signup link. minLength: `1`. maxLength: `100`. |
| `product_id` | Optional | string | ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product. Example: `"prod_01KEZF7C00BVSHCNWVH528HB66"`. |
| `product_type` | Required | string or null | Product classification frozen on this line. Null when the line is unclassified. Custom lines accept physical, digital, service, or fee; catalog lines use the product's type when added. Unclassified non-goods lines keep ACH debit unavailable. Issued invoices retain their frozen classification; void and reissue to change it. Values: `"physical"`, `"service"`, `"fee"`, `"digital"`, `"gift_card"`, `null`. |
| `purchased_gift_cards` | Required | Array of [PurchasedGiftCard](../models/PurchasedGiftCard.md#purchasedgiftcard) | Masked card identities for fully funded units of this purchase line. Partial consideration does not issue a card. `purchased_gift_cards[]`: [field definitions](../models/OrderResponse.md#orderresponsedataline_itemspurchased_gift_cards). |
| `quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Format: `int64`. |
| `refundable` | Required | [OrderLineItemRefundable](../models/OrderLineItemRefundable.md#orderlineitemrefundable) | Remaining quantity and components for an ID-only line refund target. Accounts for original-tender capacity, reversals, accepted refunds, and whole-value edit reservations, including credit transferred to added lines and pending or retryable failed edit refunds. All values are zero when exhausted. Refund eligibility is checked again on submission. Remaining refundable quantity and value of an order line, after prior refunds and order edit reservations. |
| `refunded_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Amount of this line already refunded. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `refunded_quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Format: `int64`. |
| `release_date` | Required | string or null | Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted. Format: `date`. Example: `"2026-08-02"`. |
| `removed_quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Whole line units removed by paid-order edits. For bundles, each removed line unit removes all of its component units. The original quantity and pricing remain the sale record; refunds are tracked separately. Format: `int64`. |
| `selected_options` | Required | Array of [SelectedProductOption](../models/SelectedProductOption.md#selectedproductoption) | Variant options selected for the item, such as size and color. `selected_options[]`: [field definitions](../models/OrderResponse.md#orderresponsedataline_itemsbundle_componentsvariantselected_options). |
| `sku` | Optional | string | SKU of the item as sold. |
| `subscription` | Optional | [SubscribedLine](../models/SubscribedLine.md#subscribedline) | Recurring offer and cadence frozen for this line at signup. The subscription offer and billing interval an order line was bought under, with the recurring amount. `subscription`: [field definitions](../models/OrderResponse.md#orderresponsedataline_itemssubscription). |
| `subscription_id` | Optional | string | Subscription created for this line after the order is paid. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |
| `subscription_offer` | Optional | [OrderLineSubscriptionOfferSummary](../models/OrderLineSubscriptionOfferSummary.md#orderlinesubscriptionoffersummary) | Applicable active offer for a one-time line, or the offer terms frozen for a subscribed line. A subscription offer attached to an order line item, with its name, discount, and billing interval options. `subscription_offer`: [field definitions](../models/OrderResponse.md#orderresponsedataline_itemssubscription_offer). |
| `subtotal_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Base subtotal plus modifier total, before discounts and tax. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `tax` | Optional | [OrderCalculatedLineItemTax](../models/OrderCalculatedLineItemTax.md#ordercalculatedlineitemtax) | How tax was calculated for this line item. Tax settings for an order line item calculated by Flint or supplied by you, including the line item tax category and whether it is taxable. |
| `tax_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Tax calculated for this line item, including any tax already included in its price. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `total_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Subtotal minus discounts, plus tax that is not already included in the price. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `type` | Required | string | Whether the line was sold from a catalog variant, a bundle, or a custom item. Values: `"variant"`, `"bundle"`, `"custom"`. |
| `unit_dimensions` | Optional | [Dimensions](../models/Dimensions.md#dimensions) | Dimensions of one unit fixed when the line was created. Omitted when unknown and for bundle lines. Package or item dimensions as `length`, `width`, and `height` in the given `unit`. |
| `unit_price_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Price of one unit before modifiers, discounts, and tax. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `unit_weight` | Optional | [Weight](../models/Weight.md#weight) | Weight of one unit fixed when the line was created. Omitted when unknown and for bundle lines. A weight value in grams, kilograms, ounces, or pounds, used in delivery profile configuration. |
| `variant_id` | Optional | string | ID of the catalog variant the item was sold from. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

### OrderPlacedOnAccountEvent.data fields 1.object.line_items[].bundle_components[]

Field definitions: [OrderResponse.data.line_items[].bundle_components[]](../models/OrderResponse.md#orderresponsedataline_itemsbundle_components).

### OrderPlacedOnAccountEvent.data fields 1.object.line_items[].catalog_pricing

Field definitions: [OrderResponse.data.line_items[].catalog_pricing](../models/OrderResponse.md#orderresponsedataline_itemscatalog_pricing).

### OrderPlacedOnAccountEvent.data fields 1.object.line_items[].categories[]

Field definitions: [OrderResponse.data.line_items[].categories[]](../models/OrderResponse.md#orderresponsedataline_itemscategories).

### OrderPlacedOnAccountEvent.data fields 1.object.line_items[].fulfillment_quantities[]

Field definitions: [OrderResponse.data.line_items[].fulfillment_quantities[]](../models/OrderResponse.md#orderresponsedataline_itemsfulfillment_quantities).

### OrderPlacedOnAccountEvent.data fields 1.object.line_items[].metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### OrderPlacedOnAccountEvent.data fields 1.object.line_items[].modifiers[]

Field definitions: [FulfillmentResponse.data.line_items[].modifiers[]](../models/FulfillmentResponse.md#fulfillmentresponsedataline_itemsmodifiers).

### OrderPlacedOnAccountEvent.data fields 1.object.line_items[].purchased_gift_cards[]

Field definitions: [OrderResponse.data.line_items[].purchased_gift_cards[]](../models/OrderResponse.md#orderresponsedataline_itemspurchased_gift_cards).

### OrderPlacedOnAccountEvent.data fields 1.object.line_items[].selected_options[]

Field definitions: [OrderResponse.data.line_items[].bundle_components[].variant.selected_options[]](../models/OrderResponse.md#orderresponsedataline_itemsbundle_componentsvariantselected_options).

### OrderPlacedOnAccountEvent.data fields 1.object.line_items[].subscription

Field definitions: [OrderResponse.data.line_items[].subscription](../models/OrderResponse.md#orderresponsedataline_itemssubscription).

### OrderPlacedOnAccountEvent.data fields 1.object.line_items[].subscription_offer

Field definitions: [OrderResponse.data.line_items[].subscription_offer](../models/OrderResponse.md#orderresponsedataline_itemssubscription_offer).

### OrderPlacedOnAccountEvent.data fields 1.object.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### OrderPlacedOnAccountEvent.data fields 1.object.payment_intents[]

Field definitions: [OrderResponse.data.payment_intents[]](../models/OrderResponse.md#orderresponsedatapayment_intents).

### OrderPlacedOnAccountEvent.data fields 1.object.return_credit_settlements[]

Field definitions: [OrderResponse.data.return_credit_settlements[]](../models/OrderResponse.md#orderresponsedatareturn_credit_settlements).

### OrderPlacedOnAccountEvent.data fields 1.object.subscription

Declared alternatives: [OrderResponse.data.subscription](../models/OrderResponse.md#orderresponsedatasubscription).

### OrderPlacedOnAccountEvent.data fields 1.object.subscription_plan

Declared alternatives: [OrderResponse.data.subscription_plan](../models/OrderResponse.md#orderresponsedatasubscription_plan).

### OrderPlacedOnAccountEvent.data fields 1.object.tax

Field definitions: [OrderResponse.data.tax](../models/OrderResponse.md#orderresponsedatatax).

### OrderPlacedOnAccountEvent.data fields 1.object.ticketed_event

Field definitions: [OrderResponse.data.ticketed_event](../models/OrderResponse.md#orderresponsedataticketed_event).

### OrderPlacedOnAccountEvent.data fields 1.object.tips[]

Field definitions: [OrderResponse.data.tips[]](../models/OrderResponse.md#orderresponsedatatips).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active_payment_review_id` | Optional | string or null | The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials. `active_payment_review_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesactive_payment_review_id). |
| `authorization_amounts` | Optional | [OrderAuthorizationAmountsPreviousAttributes](../models/OrderAuthorizationAmountsPreviousAttributes.md#orderauthorizationamountspreviousattributes) or null | The amounts authorized and still capturable on the order's payments. `authorization_amounts`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesauthorization_amounts). |
| `available_store_credit` | Optional | Array of [OrderGiftCardSelectionPreviousAttributes](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributes) or null | Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available. `available_store_credit`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit). |
| `buyer_contact` | Optional | [CheckoutBuyerContactPreviousAttributes](../models/CheckoutBuyerContactPreviousAttributes.md#checkoutbuyercontactpreviousattributes) or null | Email and phone saved when payment started, from the pay request or checkout session. After payment, Flint can fill an empty phone field on the linked customer and can also fill an empty email field for checkout sessions. `buyer_contact`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesbuyer_contact). |
| `buyer_note` | Optional | string or null | A note to the buyer. `buyer_note`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesbuyer_note). |
| `charges` | Optional | Array of [OrderChargePreviousAttributes](../models/OrderChargePreviousAttributes.md#orderchargepreviousattributes) or null | Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount. `charges`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescharges). |
| `checkout_billing_contact` | Optional | [CheckoutBillingContactPreviousAttributes](../models/CheckoutBillingContactPreviousAttributes.md#checkoutbillingcontactpreviousattributes) or null | Read the order after payment settles for billing details supplied by its Checkout or embedded payment credential. Omitted for buyer credentials and when no billing details were recorded. |
| `checkout_session_ids` | Optional | Array of string or null | IDs of the checkout sessions opened for this order. `checkout_session_ids`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescheckout_session_ids). |
| `client_reference` | Optional | string or null | Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. `client_reference`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesclient_reference). |
| `closed_at` | Optional | string or null | When the order last closed. Present exactly when status is closed. `closed_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesclosed_at). |
| `closed_reason` | Optional | string or null | Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values. Values: `"invoice_voided"`, `"paid"`, `"closed_by_merchant"`, `"checkout_expired"`, `"written_off"`, `"superseded"`, `"return_resolution_canceled"`, `"other"`. `closed_reason`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1closed_reason). |
| `closed_reason_message` | Optional | string or null | The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer. `closed_reason_message`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesclosed_reason_message). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `custom_field_answers` | Optional | Array of (object and Alternative shapes (see declared variants)) or null | The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_&lt;key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. `custom_field_answers`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescustom_field_answers). |
| `customer` | Optional | [ExpandedCustomerSummaryPreviousAttributes](../models/ExpandedCustomerSummaryPreviousAttributes.md#expandedcustomersummarypreviousattributes) or null | Customer summary included when `expand` names `customer`; `null` when expanded and no customer is linked. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. `customer`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescustomer). |
| `customer_id` | Optional | string or null | ID of the customer this order belongs to. `customer_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescustomer_id). |
| `deferred_promotions` | Optional | Array of [DeferredPromotionPreviousAttributes](../models/DeferredPromotionPreviousAttributes.md#deferredpromotionpreviousattributes) or null | Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred. `deferred_promotions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1deferred_promotions). |
| `delivery` | Optional | [OrderDeliverySummaryPreviousAttributes](../models/OrderDeliverySummaryPreviousAttributes.md#orderdeliverysummarypreviousattributes) or null | Method, type and recipient of governing_delivery_selection_id. The address remains in delivery_destination. Omitted when no shipment or local-delivery selection governs the order. `delivery`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery). |
| `delivery_destination` | Optional | [OrderDeliveryDestinationPreviousAttributes](../models/OrderDeliveryDestinationPreviousAttributes.md#orderdeliverydestinationpreviousattributes) or null | The shipment or local-delivery destination committed for this order. Payment freezes this value; fulfillment recipient changes do not replace it. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `delivery_destination`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination). |
| `discounts` | Optional | Array of [WebhookSnapshotOrderDiscountPreviousAttributes](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributes) or null | Discounts applied to the order, each with its amount, status, and the line items and charges it covers. `discounts`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts). |
| `dispute_status` | Optional | string or null | Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials. Values: [10 declared values](#orderplacedonaccounteventdata-fields-1previous_attributes-dispute_status-values). `dispute_status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdispute_status). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `external_reference_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesexternal_reference_id). |
| `fulfillment_status` | Optional | string or null | Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required. Values: `"not_fulfilled"`, `"partially_fulfilled"`, `"fulfilled"`, `"canceled"`, `"not_applicable"`, `"closed"`. `fulfillment_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1fulfillment_status). |
| `fulfillments` | Optional | Array of [WebhookSnapshotFulfillmentPreviousAttributes](../models/WebhookSnapshotFulfillmentPreviousAttributes.md#webhooksnapshotfulfillmentpreviousattributes) or null | Fulfillments created for the order, each covering a set of its line items. `fulfillments`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments). |
| `gift_card_estimate` | Optional | [OrderGiftCardEstimatePreviousAttributes](../models/OrderGiftCardEstimatePreviousAttributes.md#ordergiftcardestimatepreviousattributes) or null | An estimate of how the order balance splits between gift cards and the payment processor. |
| `gift_card_settlements` | Optional | Array of [OrderGiftCardSettlementPreviousAttributes](../models/OrderGiftCardSettlementPreviousAttributes.md#ordergiftcardsettlementpreviousattributes) or null | The gift card redemptions applied to the order's payments. `gift_card_settlements`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_card_settlements). |
| `gift_card_tender_enabled` | Optional | boolean or null | Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts. `gift_card_tender_enabled`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_card_tender_enabled). |
| `gift_cards` | Optional | Array of [OrderGiftCardSelectionPreviousAttributes](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributes) or null | Gift cards available to pay the order, with each card's available balance. `gift_cards`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_cards). |
| `governing_delivery_selection_id` | Optional | string or null | ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection. `governing_delivery_selection_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgoverning_delivery_selection_id). |
| `handover` | Optional | Alternative shapes (see declared variants) or null | How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover. `handover`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover). |
| `has_unshipped_quantity` | Optional | boolean or null | Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status. `has_unshipped_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshas_unshipped_quantity). |
| `internal_note` | Optional | string or null | A note for your team. Buyer reads leave it out. `internal_note`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinternal_note). |
| `inventory_exception_reason` | Optional | string or null | Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added. Values: `"inventory_deduction_failed"`, `"inventory_handoff_failed"`, `"auto_refund_required"`, `"auto_refund_failed"`, `"policy_resolution_failed"`, `"other"`. `inventory_exception_reason`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_exception_reason). |
| `inventory_exception_resolution_message` | Optional | string or null | The merchant note supplied when resolving the inventory exception. It is not shown to the buyer. `inventory_exception_resolution_message`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_exception_resolution_message). |
| `inventory_exception_status` | Optional | string or null | Whether an inventory problem after payment needs attention. Values: `"paid_inventory_failed"`, `"resolved"`. `inventory_exception_status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_exception_status). |
| `inventory_reservation_id` | Optional | string or null | The reservation holding stock for this order, when one exists. `inventory_reservation_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_reservation_id). |
| `inventory_routing_source` | Optional | [InventoryRoutingSourcePreviousAttributes](../models/InventoryRoutingSourcePreviousAttributes.md#inventoryroutingsourcepreviousattributes) or null | Where this order's tracked demand is routed. Required before an order containing tracked variants can hold stock. `inventory_routing_source`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source). |
| `invoice_id` | Optional | string or null | The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available. `invoice_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinvoice_id). |
| `is_on_payment_terms` | Optional | boolean or null | Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off. `is_on_payment_terms`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1is_on_payment_terms). |
| `line_items` | Optional | Array of [WebhookSnapshotOrderLineItemPreviousAttributes](../models/WebhookSnapshotOrderLineItemPreviousAttributes.md#webhooksnapshotorderlineitempreviousattributes) or null | Items the order sells, each with its pricing, tax, and fulfillment quantities. `line_items`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items). |
| `merchant_id` | Optional | string or null | ID of the merchant this resource belongs to. `merchant_id`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributesmerchant_id). |
| `metadata` | Optional | Map of string or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata). |
| `order_id` | Optional | string or null | Unique identifier for this order, prefixed `ord_`. `order_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesorder_id). |
| `order_number` | Optional | string or null | Human-readable order number for receipts and merchant reference. `order_number`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1order_number). |
| `origin` | Optional | string or null | How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin. Values: `"virtual_terminal"`, `"payment_link"`, `"shop"`, `"checkout"`, `"api"`, `"subscription"`, `"invoice"`. `origin`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesorigin). |
| `paid_at` | Optional | string or null | When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. `paid_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributespaid_at). |
| `payment_intent_ids` | Optional | Array of string or null | IDs of the payment intents created to collect this order. `payment_intent_ids`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributespayment_intent_ids). |
| `payment_intents` | Optional | Array of [ExpandedPaymentIntentSummaryPreviousAttributes](../models/ExpandedPaymentIntentSummaryPreviousAttributes.md#expandedpaymentintentsummarypreviousattributes) or null | Payment intents included when `expand` names `payment_intents`. `payment_intents`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributespayment_intents). |
| `payment_link_id` | Optional | string or null | Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. `payment_link_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributespayment_link_id). |
| `payment_status` | Optional | string or null | Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount. Values: `"unpaid"`, `"partially_paid"`, `"paid"`. `payment_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1payment_status). |
| `pending_order_edit_id` | Optional | string or null | The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials. `pending_order_edit_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributespending_order_edit_id). |
| `placed_on_account_at` | Optional | string or null | When the buyer placed this order on account at checkout. Null when it was not placed on account. `placed_on_account_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesplaced_on_account_at). |
| `prepayment_order_id` | Optional | string or null | Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order. `prepayment_order_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesprepayment_order_id). |
| `pricing_amounts` | Optional | [PricingAmountsPreviousAttributes](../models/PricingAmountsPreviousAttributes.md#pricingamountspreviousattributes) or null | The order's money totals: subtotal, discounts, charges, tax, requested tip, and total. |
| `refund_ids` | Optional | Array of string or null | IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts. `refund_ids`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesrefund_ids). |
| `refund_status` | Optional | string or null | Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count. Values: `"none"`, `"partially_refunded"`, `"refunded"`. `refund_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1refund_status). |
| `return_credit_settlements` | Optional | Array of [OrderReturnCreditSettlementPreviousAttributes](../models/OrderReturnCreditSettlementPreviousAttributes.md#orderreturncreditsettlementpreviousattributes) or null | Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money. `return_credit_settlements`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesreturn_credit_settlements). |
| `return_resolution_id` | Optional | string or null | ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create. `return_resolution_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesreturn_resolution_id). |
| `settlement_amounts` | Optional | [OrderSettlementAmountsPreviousAttributes](../models/OrderSettlementAmountsPreviousAttributes.md#ordersettlementamountspreviousattributes) or null | How much of the order has been paid, refunded, credited, written off, and settled as tips, and what is still outstanding. |
| `shop_id` | Optional | string or null | ID of the shop that started checkout. `shop_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesshop_id). |
| `status` | Optional | string or null | Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Values: `"open"`, `"closed"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1status). |
| `subscription` | Optional | [ExpandedSubscriptionSummaryPreviousAttributes](../models/ExpandedSubscriptionSummaryPreviousAttributes.md#expandedsubscriptionsummarypreviousattributes) or null | Subscription summary included when `expand` names `subscription`; `null` when expanded and this order does not bill a subscription. Present only when `expand` includes `subscription`; `null` when expanded and there is no related subscription. `subscription`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription). |
| `subscription_cycle` | Optional | integer or null | Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle. `subscription_cycle`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_cycle). |
| `subscription_delivery_changed_at` | Optional | string or null | Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it. `subscription_delivery_changed_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_delivery_changed_at). |
| `subscription_delivery_number` | Optional | integer or null | Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order. `subscription_delivery_number`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_delivery_number). |
| `subscription_id` | Optional | string or null | ID of the subscription this order bills. Absent on an order that isn't from a subscription. `subscription_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_id). |
| `subscription_plan` | Optional | [ExpandedSubscriptionPlanSummaryPreviousAttributes](../models/ExpandedSubscriptionPlanSummaryPreviousAttributes.md#expandedsubscriptionplansummarypreviousattributes) or null | Plan summary included when `expand` names `subscription_plan`; `null` when expanded and this order does not bill a subscription plan. Present only when `expand` includes `subscription_plan`; `null` when expanded and there is no related subscription plan. `subscription_plan`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan). |
| `subscription_plan_id` | Optional | string or null | ID of the subscription plan this order bills. Absent on an order that isn't from a subscription. `subscription_plan_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan_id). |
| `supported_actions` | Optional | Array of string or null | Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials. Items values: `"close"`, `"pay"`, `"resolve_inventory_exception"`. `supported_actions`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessupported_actions). |
| `tax` | Optional | [OrderTaxPreviousAttributes](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributes) or null | The order's tax state: whether tax is enabled, its status, location, exemption, and per-jurisdiction rows. |
| `ticketed_event` | Optional | [TicketedEventPreviousAttributes](../models/TicketedEventPreviousAttributes.md#ticketedeventpreviousattributes) or null | Event and tickets this order sold through an event payment link. Absent on other orders. `ticketed_event`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event). |
| `tips` | Optional | Array of [TipPreviousAttributes](../models/TipPreviousAttributes.md#tippreviousattributes) or null | Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled. `tips`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `version` | Optional | integer or null | Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied. `version`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesversion). |

#### OrderPlacedOnAccountEvent.data fields 1.previous_attributes dispute_status values

- `"none"`
- `"inquiry_needs_response"`
- `"inquiry_under_review"`
- `"inquiry_closed"`
- `"needs_response"`
- `"under_review"`
- `"won"`
- `"lost"`
- `"prevented"`
- `"other"`

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.active_payment_review_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.active_payment_review_id variant 1

anyOf variant 1: The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials..

- Value shape: string. The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.active_payment_review_id variant 2

anyOf variant 2.

- Value shape: null. The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.authorization_amounts

The amounts authorized and still capturable on the order's payments.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `authorized_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The amount authorized on the order's payments. |
| `capturable_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The part of the authorized amount that can still be captured. |
| `expires_at` | Conditional | string or null | Earliest effective Flint capture deadline among the order's active authorizations. Each authorization is bounded by its provider capture deadline and any resource guarantee. Omitted when no active authorization has a deadline. `expires_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesauthorization_amounts-variant-1expires_at). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.authorization_amounts variant 1

anyOf OrderAuthorizationAmountsPreviousAttributes.

- Optional: `authorized_money`, `capturable_money`, `expires_at`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.authorization_amounts variant 2

anyOf variant 2.

- Undeclared: `authorized_money`, `capturable_money`, `expires_at`.
- Value shape: null. The amounts authorized and still capturable on the order's payments. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.authorization_amounts variant 1.expires_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.authorization_amounts variant 1.expires_at variant 1

anyOf variant 1: Earliest effective Flint capture deadline among the order's active authorizations. Each authorization is bounded by its provider capture deadline and any resource guarantee. Omitted when no active authorization has a deadline..

- Value shape: string. Earliest effective Flint capture deadline among the order's active authorizations. Each authorization is bounded by its provider capture deadline and any resource guarantee. Omitted when no active authorization has a deadline. Earliest effective Flint capture deadline among the order's active authorizations. Each authorization is bounded by its provider capture deadline and any resource guarantee. Omitted when no active authorization has a deadline. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.authorization_amounts variant 1.expires_at variant 2

anyOf variant 2.

- Value shape: null. Earliest effective Flint capture deadline among the order's active authorizations. Each authorization is bounded by its provider capture deadline and any resource guarantee. Omitted when no active authorization has a deadline. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1

anyOf variant 1: Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available..

- Value shape: Array of [OrderGiftCardSelectionPreviousAttributes](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributes). Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 2

anyOf variant 2.

- Value shape: null. Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The card's available balance. |
| `gift_card_id` | Optional | string or null | ID of the gift card selected for the order. `gift_card_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit-variant-1-fields-1gift_card_id). |
| `is_frozen` | Optional | boolean or null | Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. `is_frozen`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit-variant-1-fields-1is_frozen). |
| `last4` | Optional | string or null | Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. `last4`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit-variant-1-fields-1last4). |
| `requires_authorization` | Optional | boolean or null | Whether the card's current code must be applied again before the order can use it. `requires_authorization`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit-variant-1-fields-1requires_authorization). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.gift_card_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.gift_card_id variant 1

anyOf variant 1: ID of the gift card selected for the order..

- Value shape: string. ID of the gift card selected for the order. ID of the gift card selected for the order. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the gift card selected for the order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.is_frozen

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.is_frozen variant 1

anyOf variant 1: Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code..

- Value shape: boolean. Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. Example: `false`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.is_frozen variant 2

anyOf variant 2.

- Value shape: null. Whether the card is frozen, by the merchant or by a dispute on a payment that funded it. A frozen card offers no value for a new payment, so available_money is zero. A reservation made before the freeze can still capture. Can be true when the selected card also needs its current code. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.last4

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.last4 variant 1

anyOf variant 1: Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again..

- Value shape: string. Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.last4 variant 2

anyOf variant 2.

- Value shape: null. Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.requires_authorization

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.requires_authorization variant 1

anyOf variant 1: Whether the card's current code must be applied again before the order can use it..

- Value shape: boolean. Whether the card's current code must be applied again before the order can use it. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1.requires_authorization variant 2

anyOf variant 2.

- Value shape: null. Whether the card's current code must be applied again before the order can use it. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_contact

Email and phone saved when payment started, from the pay request or checkout session. After payment, Flint can fill an empty phone field on the linked customer and can also fill an empty email field for checkout sessions.

Field definitions: [shared fields](CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_contact variant 1

anyOf CheckoutBuyerContactPreviousAttributes.

- Optional: `accepts_marketing`, `company_name`, `email`, `is_email_cleared`, `is_phone_cleared`, `phone`, `updated_at`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_contact variant 2

anyOf variant 2.

- Undeclared: `accepts_marketing`, `company_name`, `email`, `is_email_cleared`, `is_phone_cleared`, `phone`, `updated_at`.
- Value shape: null. Email and phone saved when payment started, from the pay request or checkout session. After payment, Flint can fill an empty phone field on the linked customer and can also fill an empty email field for checkout sessions. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_contact variant 1.accepts_marketing

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.accepts_marketing](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1accepts_marketing).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_contact variant 1.company_name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.company_name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1company_name).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_contact variant 1.email

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.email](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1email).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_email_cleared

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_email_cleared](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1is_email_cleared).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_phone_cleared

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_phone_cleared](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1is_phone_cleared).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_contact variant 1.phone

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.phone](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1phone).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_contact variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.updated_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1updated_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_note

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_note variant 1

anyOf variant 1: A note to the buyer..

- Value shape: string. A note to the buyer. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.buyer_note variant 2

anyOf variant 2.

- Value shape: null. A note to the buyer. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1

anyOf variant 1: Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount..

- Value shape: Array of [OrderChargePreviousAttributes](../models/OrderChargePreviousAttributes.md#orderchargepreviousattributes). Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 2

anyOf variant 2.

- Value shape: null. Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Fixed charge amount before charge discounts and tax. Percentage charges use percent instead. |
| `applied_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Resolved charge amount after charge discounts and before additive tax. |
| `calculation_basis` | Optional | string or null | The amount a percent charge is calculated from. Values: `"subtotal_pre_discount"`, `"subtotal_post_discount"`. `calculation_basis`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescharges-variant-1-fields-1calculation_basis). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `description` | Optional | string or null | Optional description of the charge. `description`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescharges-variant-1-fields-1description). |
| `fulfillment_id` | Optional | string or null | ID of the fulfillment this charge belongs to, such as a shipping fee on its shipment. `fulfillment_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescharges-variant-1-fields-1fulfillment_id). |
| `metadata` | Optional | Map of string or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata). |
| `name` | Optional | string or null | What the buyer sees for this charge at checkout and on receipts. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescharges-variant-1-fields-1name). |
| `order_charge_id` | Optional | string or null | Unique identifier for this order charge, prefixed `och_`. `order_charge_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescharges-variant-1-fields-1order_charge_id). |
| `order_id` | Optional | string or null | Order that owns this charge, including the source order of an invoice snapshot. `order_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescharges-variant-1-fields-1order_id). |
| `percent` | Optional | number or null | Percentage points of the base `calculation_basis` names, such as `3` for 3%. Fixed charges use `amount_money` instead. `percent`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescharges-variant-1-fields-1percent). |
| `refundable_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Remaining amount for an ID-only charge refund target. Accounts for original-tender capacity, reversals, accepted refunds, and whole-value edit reservations, including credit transferred to added lines and pending or retryable failed edit refunds. Zero when exhausted. Refund eligibility is checked again on submission. |
| `refunded_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Charge amount already refunded. |
| `tax` | Optional | [OrderCalculatedChargeTaxPreviousAttributes](../models/OrderCalculatedChargeTaxPreviousAttributes.md#ordercalculatedchargetaxpreviousattributes) or null | How tax applies to this charge. |
| `tax_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Tax calculated for the charge, including any tax already included in its price. |
| `total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Applied charge amount plus tax that is not already included in the price. |
| `type` | Optional | string or null | What the charge is for. It classifies the charge in reporting and sets its default tax category. Values: [17 declared values](BuyerOrderChargeInput.md#buyerorderchargeinput-type-values). `type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributescharges-variant-1-fields-1type). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.calculation_basis

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.calculation_basis variant 1

anyOf variant 1: The amount a percent charge is calculated from..

- Value shape: string. The amount a percent charge is calculated from. Values: `"subtotal_pre_discount"`, `"subtotal_post_discount"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.calculation_basis variant 2

anyOf variant 2.

- Value shape: null. The amount a percent charge is calculated from. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.description

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.description variant 1

anyOf variant 1: Optional description of the charge..

- Value shape: string. Optional description of the charge. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.description variant 2

anyOf variant 2.

- Value shape: null. Optional description of the charge. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.fulfillment_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.fulfillment_id variant 1

anyOf variant 1: ID of the fulfillment this charge belongs to, such as a shipping fee on its shipment..

- Value shape: string. ID of the fulfillment this charge belongs to, such as a shipping fee on its shipment. ID of the fulfillment this charge belongs to, such as a shipping fee on its shipment. Example: `"ful_01KEZF7C00F24WVSTTWR1FQX5T"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.fulfillment_id variant 2

anyOf variant 2.

- Value shape: null. ID of the fulfillment this charge belongs to, such as a shipping fee on its shipment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.metadata

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.name variant 1

anyOf variant 1: What the buyer sees for this charge at checkout and on receipts..

- Value shape: string. What the buyer sees for this charge at checkout and on receipts. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.name variant 2

anyOf variant 2.

- Value shape: null. What the buyer sees for this charge at checkout and on receipts. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.order_charge_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.order_charge_id variant 1

anyOf variant 1: Unique identifier for this order charge, prefixed `och_`..

- Value shape: string. Unique identifier for this order charge, prefixed `och_`. Unique identifier for this order charge, prefixed `och_`. Example: `"och_01KEZF7C00XX8AKACP0GHKFWWT"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.order_charge_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this order charge, prefixed `och_`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.order_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.order_id variant 1

anyOf variant 1: Order that owns this charge, including the source order of an invoice snapshot..

- Value shape: string. Order that owns this charge, including the source order of an invoice snapshot. Order that owns this charge, including the source order of an invoice snapshot. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. Order that owns this charge, including the source order of an invoice snapshot. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.percent

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.percent variant 1

anyOf variant 1: Percentage points of the base `calculation_basis` names, such as `3` for 3%. Fixed charges use `amount_money` instead..

- Value shape: number. Percentage points of the base `calculation_basis` names, such as `3` for 3%. Fixed charges use `amount_money` instead. Percentage points of the base `calculation_basis` names, such as `3` for 3%. Fixed charges use `amount_money` instead. multipleOf: `0.0001`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.percent variant 2

anyOf variant 2.

- Value shape: null. Percentage points of the base `calculation_basis` names, such as `3` for 3%. Fixed charges use `amount_money` instead. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.type variant 1

anyOf variant 1: What the charge is for. It classifies the charge in reporting and sets its default tax category..

- Value shape: string. What the charge is for. It classifies the charge in reporting and sets its default tax category. Values: `"service_fee"`, `"delivery_fee"`, `"shipping_fee"`, `"handling_fee"`, `"packaging_fee"`, `"small_order_fee"`, `"service_area_fee"`, `"setup_fee"`, `"installation_fee"`, `"cleaning_fee"`, `"booking_fee"`, `"reservation_fee"`, `"ticket_fee"`, `"fulfillment_fee"`, `"restocking_fee"`, `"rush_fee"`, `"other"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.type variant 2

anyOf variant 2.

- Value shape: null. What the charge is for. It classifies the charge in reporting and sets its default tax category. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.charges variant 1.[] fields 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.checkout_session_ids

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.checkout_session_ids variant 1

anyOf variant 1: IDs of the checkout sessions opened for this order..

- Value shape: Array of string. IDs of the checkout sessions opened for this order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.checkout_session_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the checkout sessions opened for this order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.client_reference

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.client_reference](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesclient_reference).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.closed_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.closed_at variant 1

anyOf variant 1: When the order last closed. Present exactly when status is closed..

- Value shape: string. When the order last closed. Present exactly when status is closed. When the order last closed. Present exactly when status is closed. Format: `date-time`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.closed_at variant 2

anyOf variant 2.

- Value shape: null. When the order last closed. Present exactly when status is closed. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.closed_reason

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.closed_reason](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1closed_reason).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.closed_reason_message

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.closed_reason_message variant 1

anyOf variant 1: The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer..

- Value shape: string. The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.closed_reason_message variant 2

anyOf variant 2.

- Value shape: null. The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.created_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.custom_field_answers

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.custom_field_answers variant 1

anyOf variant 1: The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials..

- Value shape: Array of (object and Alternative shapes (see declared variants) and object and Alternative shapes (see declared variants)). The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. maxItems: `20`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.custom_field_answers variant 2

anyOf variant 2.

- Value shape: null. The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer

Customer summary included when `expand` names `customer`; `null` when expanded and no customer is linked. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer.

Field definitions: [shared fields](CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer variant 1

anyOf ExpandedCustomerSummaryPreviousAttributes.

- Optional: `created_at`, `customer_id`, `email`, `name`, `phone`, `status`, `updated_at`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer variant 2

anyOf variant 2.

- Undeclared: `created_at`, `customer_id`, `email`, `name`, `phone`, `status`, `updated_at`.
- Value shape: null. Customer summary included when `expand` names `customer`; `null` when expanded and no customer is linked. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer variant 1.customer_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.customer_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1customer_id).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer variant 1.email

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.email](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1email).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer variant 1.name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1name).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer variant 1.phone

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.phone](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1phone).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer variant 1.status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1status).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer_id variant 1

anyOf variant 1: ID of the customer this order belongs to..

- Value shape: string. ID of the customer this order belongs to. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.customer_id variant 2

anyOf variant 2.

- Value shape: null. ID of the customer this order belongs to. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.deferred_promotions

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1deferred_promotions).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery

Method, type and recipient of governing_delivery_selection_id. The address remains in delivery_destination. Omitted when no shipment or local-delivery selection governs the order.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `delivery_method_id` | Conditional | string or null | Method used by governing_delivery_selection_id. `delivery_method_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery-variant-1delivery_method_id). |
| `recipient` | Conditional | [DeliveryRecipientResourcePreviousAttributes](../models/DeliveryRecipientResourcePreviousAttributes.md#deliveryrecipientresourcepreviousattributes) or null | Name, email and phone of the recipient recorded by the governing selection. |
| `type` | Conditional | string or null | How the governing selection delivers this order. Values: `"shipment"`, `"local_delivery"`. `type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery-variant-1type). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery variant 1

anyOf OrderDeliverySummaryPreviousAttributes.

- Optional: `delivery_method_id`, `recipient`, `type`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery variant 2

anyOf variant 2.

- Undeclared: `delivery_method_id`, `recipient`, `type`.
- Value shape: null. Method, type and recipient of governing_delivery_selection_id. The address remains in delivery_destination. Omitted when no shipment or local-delivery selection governs the order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery variant 1.delivery_method_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery variant 1.delivery_method_id variant 1

anyOf variant 1: Method used by governing_delivery_selection_id..

- Value shape: string. Method used by governing_delivery_selection_id. Method used by governing_delivery_selection_id. Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery variant 1.delivery_method_id variant 2

anyOf variant 2.

- Value shape: null. Method used by governing_delivery_selection_id. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery variant 1.type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery variant 1.type variant 1

anyOf variant 1: How the governing selection delivers this order..

- Value shape: string. How the governing selection delivers this order. Values: `"shipment"`, `"local_delivery"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery variant 1.type variant 2

anyOf variant 2.

- Value shape: null. How the governing selection delivers this order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination

The shipment or local-delivery destination committed for this order. Payment freezes this value; fulfillment recipient changes do not replace it. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Conditional | [AddressPreviousAttributes](../models/AddressPreviousAttributes.md#addresspreviousattributes) or null | Address the order's items are delivered to. `address`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address). |
| `delivery_selection_id` | Conditional | string or null | Delivery selection that controls this destination, when checkout collected it. `delivery_selection_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1delivery_selection_id). |
| `frozen_at` | Conditional | string or null | Time payment froze this destination. `frozen_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1frozen_at). |
| `recipient` | Conditional | [OrderDeliveryDestinationRecipientPreviousAttributes](../models/OrderDeliveryDestinationRecipientPreviousAttributes.md#orderdeliverydestinationrecipientpreviousattributes) or null | Who receives the order. Omitted when no recipient was saved. |
| `source` | Conditional | string or null | Where the destination came from. Values: `"delivery_selection"`, `"api"`, `"dashboard"`. `source`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1source). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1

anyOf OrderDeliveryDestinationPreviousAttributes.

- Optional: `address`, `delivery_selection_id`, `frozen_at`, `recipient`, `source`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 2

anyOf variant 2.

- Undeclared: `address`, `delivery_selection_id`, `frozen_at`, `recipient`, `source`.
- Value shape: null. The shipment or local-delivery destination committed for this order. Payment freezes this value; fulfillment recipient changes do not replace it. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address

Address the order's items are delivered to.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `city` | Conditional | string or null | City or locality of the address. `city`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1city). |
| `country` | Conditional | string or null | ISO 3166-1 alpha-2 country code. `country`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1country). |
| `line1` | Conditional | string or null | Street address, including the building number. `line1`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1line1). |
| `line2` | Conditional | string or null | Apartment, suite, floor, or other address details. `line2`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1line2). |
| `postal_code` | Conditional | string or null | Postal or ZIP code of the address. `postal_code`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1postal_code). |
| `state` | Conditional | string or null | State, province, or region of the address. `state`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1state). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1

anyOf AddressPreviousAttributes.

- Optional: `city`, `country`, `line1`, `line2`, `postal_code`, `state`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 2

anyOf variant 2.

- Undeclared: `city`, `country`, `line1`, `line2`, `postal_code`, `state`.
- Value shape: null. Address the order's items are delivered to. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.city

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.city variant 1

anyOf variant 1: City or locality of the address..

- Value shape: string. City or locality of the address. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.city variant 2

anyOf variant 2.

- Value shape: null. City or locality of the address. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.country

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.country variant 1

anyOf variant 1: ISO 3166-1 alpha-2 country code..

- Value shape: string. ISO 3166-1 alpha-2 country code. ISO 3166-1 alpha-2 country code. minLength: `2`. maxLength: `2`. pattern: `^[A-Z]{2}$`. Example: `"US"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.country variant 2

anyOf variant 2.

- Value shape: null. ISO 3166-1 alpha-2 country code. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line1

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line1 variant 1

anyOf variant 1: Street address, including the building number..

- Value shape: string. Street address, including the building number. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line1 variant 2

anyOf variant 2.

- Value shape: null. Street address, including the building number. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line2

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line2 variant 1

anyOf variant 1: Apartment, suite, floor, or other address details..

- Value shape: string. Apartment, suite, floor, or other address details. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line2 variant 2

anyOf variant 2.

- Value shape: null. Apartment, suite, floor, or other address details. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.postal_code

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.postal_code variant 1

anyOf variant 1: Postal or ZIP code of the address..

- Value shape: string. Postal or ZIP code of the address. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.postal_code variant 2

anyOf variant 2.

- Value shape: null. Postal or ZIP code of the address. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.state

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.state variant 1

anyOf variant 1: State, province, or region of the address..

- Value shape: string. State, province, or region of the address. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.state variant 2

anyOf variant 2.

- Value shape: null. State, province, or region of the address. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.delivery_selection_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.delivery_selection_id variant 1

anyOf variant 1: Delivery selection that controls this destination, when checkout collected it..

- Value shape: string. Delivery selection that controls this destination, when checkout collected it. Delivery selection that controls this destination, when checkout collected it. Example: `"dsel_01KEZF7C00QC35XBXVXQSCEB2D"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.delivery_selection_id variant 2

anyOf variant 2.

- Value shape: null. Delivery selection that controls this destination, when checkout collected it. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.frozen_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.frozen_at variant 1

anyOf variant 1: Time payment froze this destination..

- Value shape: string. Time payment froze this destination. Time payment froze this destination. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.frozen_at variant 2

anyOf variant 2.

- Value shape: null. Time payment froze this destination. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.source

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.source variant 1

anyOf variant 1: Where the destination came from..

- Value shape: string. Where the destination came from. Values: `"delivery_selection"`, `"api"`, `"dashboard"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.source variant 2

anyOf variant 2.

- Value shape: null. Where the destination came from. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1

anyOf variant 1: Discounts applied to the order, each with its amount, status, and the line items and charges it covers..

- Value shape: Array of [WebhookSnapshotOrderDiscountPreviousAttributes](../models/WebhookSnapshotOrderDiscountPreviousAttributes.md#webhooksnapshotorderdiscountpreviousattributes). Discounts applied to the order, each with its amount, status, and the line items and charges it covers. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 2

anyOf variant 2.

- Value shape: null. Discounts applied to the order, each with its amount, status, and the line items and charges it covers. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Discount amount before limits apply, such as 20% of $100 resolving to $20. |
| `applied_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount the discount took off. It is less than `amount_money` when a limit applies, such as a discount that would take the order below zero. |
| `customer_facing_name` | Optional | string or null | Name the buyer sees for the discount. `customer_facing_name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1customer_facing_name). |
| `discount_class` | Optional | string or null | Which part of the order the discount reduces. Values: `"order"`, `"line_item"`, `"service_charge"`. `discount_class`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1discount_class). |
| `loyalty_account_id` | Optional | string or null | The loyalty account charged for the reward. Null when another discount source was used. `loyalty_account_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1loyalty_account_id). |
| `loyalty_points` | Optional | integer or null | The reward's points cost when it was applied. Null when another discount source was used. `loyalty_points`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1loyalty_points). |
| `loyalty_reward_id` | Optional | string or null | The applied reward. Null when another discount source was used. `loyalty_reward_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1loyalty_reward_id). |
| `order_charge_ids` | Optional | Array of string or null | IDs of the charges this discount reduces. `order_charge_ids`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1order_charge_ids). |
| `order_discount_id` | Optional | string or null | Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. `order_discount_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1order_discount_id). |
| `order_id` | Optional | string or null | ID of the order the discount applies to. `order_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1order_id). |
| `order_line_item_ids` | Optional | Array of string or null | IDs of the order line items this discount applies to. `order_line_item_ids`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1order_line_item_ids). |
| `promotion_code` | Optional | string or null | Promotion code used to create this discount. Present only when source is promotion and a code was used. `promotion_code`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1promotion_code). |
| `promotion_id` | Optional | string or null | Promotion that created this discount. Present only when source is promotion. `promotion_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1promotion_id). |
| `source` | Optional | string or null | Where the discount came from. Values: `"manual"`, `"promotion"`, `"plan_change_credit"`, `"proration"`, `"prepaid_delivery"`, `"loyalty_reward"`. `source`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1source). |
| `status` | Optional | string or null | Redemption state of the discount. Values: `"pending"`, `"redeemed"`, `"canceled"`. `status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdiscounts-variant-1-fields-1status). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.customer_facing_name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.customer_facing_name variant 1

anyOf variant 1: Name the buyer sees for the discount..

- Value shape: string. Name the buyer sees for the discount. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.customer_facing_name variant 2

anyOf variant 2.

- Value shape: null. Name the buyer sees for the discount. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.discount_class

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.discount_class variant 1

anyOf variant 1: Which part of the order the discount reduces..

- Value shape: string. Which part of the order the discount reduces. Values: `"order"`, `"line_item"`, `"service_charge"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.discount_class variant 2

anyOf variant 2.

- Value shape: null. Which part of the order the discount reduces. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.loyalty_account_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.loyalty_account_id variant 1

anyOf variant 1: The loyalty account charged for the reward. Null when another discount source was used..

- Value shape: string. The loyalty account charged for the reward. Null when another discount source was used. The loyalty account charged for the reward. Null when another discount source was used. Example: `"lya_01KEZF7C00RBTT7GJAWBT2GDH2"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.loyalty_account_id variant 2

anyOf variant 2.

- Value shape: null. The loyalty account charged for the reward. Null when another discount source was used. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.loyalty_points

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.loyalty_points variant 1

anyOf variant 1: The reward's points cost when it was applied. Null when another discount source was used..

- Value shape: integer. The reward's points cost when it was applied. Null when another discount source was used. The reward's points cost when it was applied. Null when another discount source was used. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.loyalty_points variant 2

anyOf variant 2.

- Value shape: null. The reward's points cost when it was applied. Null when another discount source was used. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.loyalty_reward_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.loyalty_reward_id variant 1

anyOf variant 1: The applied reward. Null when another discount source was used..

- Value shape: string. The applied reward. Null when another discount source was used. The applied reward. Null when another discount source was used. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.loyalty_reward_id variant 2

anyOf variant 2.

- Value shape: null. The applied reward. Null when another discount source was used. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_charge_ids

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_charge_ids variant 1

anyOf variant 1: IDs of the charges this discount reduces..

- Value shape: Array of string. IDs of the charges this discount reduces. Items: Example: `"och_01KEZF7C00XX8AKACP0GHKFWWT"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_charge_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the charges this discount reduces. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_discount_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_discount_id variant 1

anyOf variant 1: Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount..

- Value shape: string. Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. Example: `"ad_01KEZF7C00T30DH97GR0A9BF31"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_discount_id variant 2

anyOf variant 2.

- Value shape: null. Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_id variant 1

anyOf variant 1: ID of the order the discount applies to..

- Value shape: string. ID of the order the discount applies to. ID of the order the discount applies to. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order the discount applies to. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_line_item_ids

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_line_item_ids variant 1

anyOf variant 1: IDs of the order line items this discount applies to..

- Value shape: Array of string. IDs of the order line items this discount applies to. Items: Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.order_line_item_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the order line items this discount applies to. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.promotion_code

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.promotion_code variant 1

anyOf variant 1: Promotion code used to create this discount. Present only when source is promotion and a code was used..

- Value shape: string. Promotion code used to create this discount. Present only when source is promotion and a code was used. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.promotion_code variant 2

anyOf variant 2.

- Value shape: null. Promotion code used to create this discount. Present only when source is promotion and a code was used. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.promotion_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.promotion_id variant 1

anyOf variant 1: Promotion that created this discount. Present only when source is promotion..

- Value shape: string. Promotion that created this discount. Present only when source is promotion. Promotion that created this discount. Present only when source is promotion. Example: `"promo_01KEZF7C00QQ8EZ74BDYSZ315V"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.promotion_id variant 2

anyOf variant 2.

- Value shape: null. Promotion that created this discount. Present only when source is promotion. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.source

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.source variant 1

anyOf variant 1: Where the discount came from..

- Value shape: string. Where the discount came from. Values: `"manual"`, `"promotion"`, `"plan_change_credit"`, `"proration"`, `"prepaid_delivery"`, `"loyalty_reward"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.source variant 2

anyOf variant 2.

- Value shape: null. Where the discount came from. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.status variant 1

anyOf variant 1: Redemption state of the discount..

- Value shape: string. Redemption state of the discount. Values: `"pending"`, `"redeemed"`, `"canceled"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.discounts variant 1.[] fields 1.status variant 2

anyOf variant 2.

- Value shape: null. Redemption state of the discount. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.dispute_status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.dispute_status variant 1

anyOf variant 1: Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials..

- Value shape: string. Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials. Values: `"none"`, `"inquiry_needs_response"`, `"inquiry_under_review"`, `"inquiry_closed"`, `"needs_response"`, `"under_review"`, `"won"`, `"lost"`, `"prevented"`, `"other"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.dispute_status variant 2

anyOf variant 2.

- Value shape: null. Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.external_reference_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.external_reference_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesexternal_reference_id).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillment_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.fulfillment_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1fulfillment_status).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1

anyOf variant 1: Fulfillments created for the order, each covering a set of its line items..

- Value shape: Array of [WebhookSnapshotFulfillmentPreviousAttributes](../models/WebhookSnapshotFulfillmentPreviousAttributes.md#webhooksnapshotfulfillmentpreviousattributes). Fulfillments created for the order, each covering a set of its line items. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 2

anyOf variant 2.

- Value shape: null. Fulfillments created for the order, each covering a set of its line items. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active_hold` | Optional | [FulfillmentHoldPreviousAttributes](../models/FulfillmentHoldPreviousAttributes.md#fulfillmentholdpreviousattributes) or null | Current hold details. Present exactly when status is on_hold. `active_hold`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold). |
| `automatic_completion_at` | Optional | string or null | Earliest time Flint can complete this shipment fulfillment automatically. Null when automatic completion does not apply. A timestamp in the past means the shipment is due for the next hourly run. `automatic_completion_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1automatic_completion_at). |
| `charges` | Optional | Array of [FulfillmentChargeLinkPreviousAttributes](../models/FulfillmentChargeLinkPreviousAttributes.md#fulfillmentchargelinkpreviousattributes) or null | Order charges associated with this fulfillment. `charges`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1charges). |
| `completed_at` | Optional | string or null | When the fulfillment was completed. Mirrors the completion time for its type: delivered_at for shipment, local delivery, and digital fulfillments, picked_up_at for pickup, service_details.completed_at for service fulfillments, and the order's paid_at for handovers completed at payment. Omitted until a completion time is recorded. `completed_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1completed_at). |
| `created_at` | Optional | string or null | When the fulfillment was created, in RFC3339 format. `created_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1created_at). |
| `customer_id` | Optional | string or null | Customer receiving this fulfillment, when one is set. `customer_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1customer_id). |
| `delivery_choice_group_id` | Optional | string or null | Delivery choice group that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. `delivery_choice_group_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1delivery_choice_group_id). |
| `delivery_execution_leg_id` | Optional | string or null | Execution leg of the selected delivery option that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. `delivery_execution_leg_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1delivery_execution_leg_id). |
| `delivery_method_id` | Optional | string or null | Delivery method chosen for this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Also `null` when it was created before this field was added. Always present with merchant credentials. `delivery_method_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1delivery_method_id). |
| `delivery_selection_id` | Optional | string or null | Delivery selection that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. `delivery_selection_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1delivery_selection_id). |
| `device_id` | Optional | string or null | Device associated with the fulfillment, when one is recorded. `device_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1device_id). |
| `digital_details` | Optional | [DigitalFulfillmentDetailsPreviousAttributes](../models/DigitalFulfillmentDetailsPreviousAttributes.md#digitalfulfillmentdetailspreviousattributes) or null | Delivery URL and completion time for a digital fulfillment. `digital_details`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1digital_details). |
| `dispatched_at` | Optional | string or null | First time this fulfillment reached dispatched. `dispatched_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1dispatched_at). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `external_reference_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1external_reference_id). |
| `fulfillment_id` | Optional | string or null | Stable identifier of the fulfillment. `fulfillment_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1fulfillment_id). |
| `idempotency_key` | Optional | string or null | The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field. `idempotency_key`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1idempotency_key). |
| `line_items` | Optional | Array of [WebhookSnapshotFulfillmentLineItemPreviousAttributes](../models/WebhookSnapshotFulfillmentLineItemPreviousAttributes.md#webhooksnapshotfulfillmentlineitempreviousattributes) or null | Order lines and quantities allocated to this fulfillment. `line_items`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items). |
| `local_delivery_details` | Optional | [DeliveryFulfillmentDetailsPreviousAttributes](../models/DeliveryFulfillmentDetailsPreviousAttributes.md#deliveryfulfillmentdetailspreviousattributes) or null | Courier, delivery window, and handoff details for a local delivery fulfillment. `local_delivery_details`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details). |
| `location_id` | Optional | string or null | Merchant location responsible for this fulfillment. `location_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1location_id). |
| `metadata` | Optional | Map of string or null | Caller-owned key-value metadata associated with the fulfillment. `metadata`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1metadata). |
| `order` | Optional | [ExpandedOrderSummaryPreviousAttributes](../models/ExpandedOrderSummaryPreviousAttributes.md#expandedordersummarypreviousattributes) or null | Order summary returned when the order relationship is expanded. Present only when `expand` includes `order`; `null` when expanded and there is no related order. `order`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1order). |
| `order_id` | Optional | string or null | Order whose items this fulfillment delivers. `order_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1order_id). |
| `order_number` | Optional | string or null | Human-readable number of the order this fulfillment belongs to. Omitted when the order has no number. `order_number`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1order_number). |
| `outcome` | Optional | [FulfillmentOutcomePreviousAttributes](../models/FulfillmentOutcomePreviousAttributes.md#fulfillmentoutcomepreviousattributes) or null | Terminal outcome details. Present exactly when status is no_show. `outcome`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1outcome). |
| `packages` | Optional | Array of [ExpandedPackageSummaryPreviousAttributes](../models/ExpandedPackageSummaryPreviousAttributes.md#expandedpackagesummarypreviousattributes) or null | Packages associated with this fulfillment. `packages`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages). |
| `packed_at` | Optional | string or null | First time this fulfillment reached packed. `packed_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packed_at). |
| `picked_at` | Optional | string or null | First time this fulfillment reached picked. `picked_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1picked_at). |
| `pickup_details` | Optional | [PickupFulfillmentDetailsPreviousAttributes](../models/PickupFulfillmentDetailsPreviousAttributes.md#pickupfulfillmentdetailspreviousattributes) or null | Pickup window, pickup mode, and handoff times for a pickup fulfillment. `pickup_details`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details). |
| `recipient` | Optional | [FulfillmentRecipientPreviousAttributes](../models/FulfillmentRecipientPreviousAttributes.md#fulfillmentrecipientpreviousattributes) or null | Omitted for a checkout session credential that doesn't act for the customer the buyer verified. |
| `scheduled_start_at` | Optional | string or null | Derived start of the service schedule or pickup, local delivery, or shipment window. Null when no schedule is booked, including digital fulfillments. Details remain the authoritative schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last descending. Sorting by due_at compares this same value with nulls last ascending and first descending. Ties use fulfillment_id in the same direction. `scheduled_start_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1scheduled_start_at). |
| `service_details` | Optional | [ServiceFulfillmentDetailsPreviousAttributes](../models/ServiceFulfillmentDetailsPreviousAttributes.md#servicefulfillmentdetailspreviousattributes) or null | Schedule and completion details for a service fulfillment. `service_details`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1service_details). |
| `shipment_details` | Optional | [ShipmentFulfillmentDetailsPreviousAttributes](../models/ShipmentFulfillmentDetailsPreviousAttributes.md#shipmentfulfillmentdetailspreviousattributes) or null | Shipping schedule and ship time for a shipment fulfillment. Present only on shipment fulfillments with at least one value. `shipment_details`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipment_details). |
| `shipments` | Optional | Array of [ExpandedShipmentSummaryPreviousAttributes](../models/ExpandedShipmentSummaryPreviousAttributes.md#expandedshipmentsummarypreviousattributes) or null | Shipments associated with this fulfillment. `shipments`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments). |
| `status` | Optional | string or null | Current fulfillment lifecycle status. Read supported_actions for available transitions. - `pending`: Work has not started and has not been accepted. Approval may be required before work can begin. - `accepted`: The provider accepted the fulfillment; work has not started. - `on_hold`: Work is paused. Release the hold to restore active_hold.previous_status, or use a supported forward action. - `in_progress`: Work has started and is not yet ready or complete. - `ready`: The fulfillment is ready for pickup, handoff, or completion. - `completed`: All fulfillment work completed successfully. - `canceled`: The fulfillment was intentionally canceled and will not continue. - `failed`: The fulfillment could not be completed. Resolve the recorded reason before creating replacement work. - `scheduled`: The fulfillment is scheduled for its recorded service or pickup window. - `preparing`: Warehouse or provider preparation is underway. - `picked`: The assigned items have been picked. - `packed`: The assigned items have been packed. - `dispatched`: The fulfillment left its origin for delivery or handoff. - `no_show`: A service appointment was missed. Read outcome for the recorded reason. Values: [14 declared values](#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1-status-values). `status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1status). |
| `supported_actions` | Optional | Array of string or null | Read-only lifecycle actions accepted now, based on the fulfillment, its order payment status, holds, and shipment progress. Empty when none are available. Values name the verb route with hyphens replaced by underscores. Always present with merchant credentials. Items values: [14 declared values](#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1-supported_actions--values). `supported_actions`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1supported_actions). |
| `terminal_at` | Optional | string or null | When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This records the state transition; completed_at records completion evidence supplied for the fulfillment. `terminal_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1terminal_at). |
| `type` | Optional | string or null | How the items are delivered: shipment, pickup, local delivery, digital delivery, or service. Values: `"shipment"`, `"pickup"`, `"local_delivery"`, `"digital"`, `"service"`, `"handover"`. `type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1type). |
| `updated_at` | Optional | string or null | When the fulfillment was last updated, in RFC3339 format. `updated_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1updated_at). |
| `version` | Optional | integer or null | Monotonic fulfillment version for expected_version checks. `version`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1version). |

#### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1 status values

- `"pending"`
- `"accepted"`
- `"on_hold"`
- `"in_progress"`
- `"ready"`
- `"completed"`
- `"canceled"`
- `"failed"`
- `"scheduled"`
- `"preparing"`
- `"picked"`
- `"packed"`
- `"dispatched"`
- `"no_show"`

#### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1 supported_actions [] values

- `"accept"`
- `"cancel"`
- `"complete"`
- `"dispatch"`
- `"fail"`
- `"hold"`
- `"mark_no_show"`
- `"mark_packed"`
- `"mark_picked"`
- `"mark_preparing"`
- `"mark_ready"`
- `"release_hold"`
- `"schedule"`
- `"start"`

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold

Current hold details. Present exactly when status is on_hold.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Conditional | string or null | Time the hold became active. `created_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1created_at). |
| `display_reason` | Conditional | string or null | Explanation of the hold suitable for display to the merchant. `display_reason`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1display_reason). |
| `held_by` | Conditional | string or null | Actor that placed the fulfillment on hold. `held_by`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1held_by). |
| `initiated_by` | Conditional | string or null | Who placed this hold: merchant for the merchant or its integration, or flint for a Flint payment hold. Values: `"merchant"`, `"flint"`. `initiated_by`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1initiated_by). |
| `previous_status` | Conditional | string or null | Status before this hold. Never on_hold or terminal. The release_hold action restores this status. Values: `"pending"`, `"accepted"`, `"in_progress"`, `"ready"`, `"scheduled"`, `"preparing"`, `"picked"`, `"packed"`, `"dispatched"`. `previous_status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1previous_status). |
| `reason` | Conditional | string or null | Machine-readable reason fulfillment work is paused. Values: `"payment_review"`, `"inventory_issue"`, `"address_issue"`, `"customer_request"`, `"provider_issue"`, `"scheduling_issue"`, `"fraud_review"`, `"other"`. `reason`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1reason). |
| `reason_notes` | Conditional | string or null | Additional notes explaining the hold. `reason_notes`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1reason_notes). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1

anyOf FulfillmentHoldPreviousAttributes.

- Optional: `created_at`, `display_reason`, `held_by`, `initiated_by`, `previous_status`, `reason`, `reason_notes`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 2

anyOf variant 2.

- Undeclared: `created_at`, `display_reason`, `held_by`, `initiated_by`, `previous_status`, `reason`, `reason_notes`.
- Value shape: null. Current hold details. Present exactly when status is on_hold. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.created_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.created_at variant 1

anyOf variant 1: Time the hold became active..

- Value shape: string. Time the hold became active. Time the hold became active. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.created_at variant 2

anyOf variant 2.

- Value shape: null. Time the hold became active. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.display_reason

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.display_reason variant 1

anyOf variant 1: Explanation of the hold suitable for display to the merchant..

- Value shape: string. Explanation of the hold suitable for display to the merchant. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.display_reason variant 2

anyOf variant 2.

- Value shape: null. Explanation of the hold suitable for display to the merchant. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.held_by

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.held_by variant 1

anyOf variant 1: Actor that placed the fulfillment on hold..

- Value shape: string. Actor that placed the fulfillment on hold. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.held_by variant 2

anyOf variant 2.

- Value shape: null. Actor that placed the fulfillment on hold. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.initiated_by

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.initiated_by variant 1

anyOf variant 1: Who placed this hold: merchant for the merchant or its integration, or flint for a Flint payment hold..

- Value shape: string. Who placed this hold: merchant for the merchant or its integration, or flint for a Flint payment hold. Values: `"merchant"`, `"flint"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.initiated_by variant 2

anyOf variant 2.

- Value shape: null. Who placed this hold: merchant for the merchant or its integration, or flint for a Flint payment hold. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.previous_status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.previous_status variant 1

anyOf variant 1: Status before this hold. Never on_hold or terminal. The release_hold action restores this status..

- Value shape: string. Status before this hold. Never on_hold or terminal. The release_hold action restores this status. Values: `"pending"`, `"accepted"`, `"in_progress"`, `"ready"`, `"scheduled"`, `"preparing"`, `"picked"`, `"packed"`, `"dispatched"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.previous_status variant 2

anyOf variant 2.

- Value shape: null. Status before this hold. Never on_hold or terminal. The release_hold action restores this status. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.reason

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.reason variant 1

anyOf variant 1: Machine-readable reason fulfillment work is paused..

- Value shape: string. Machine-readable reason fulfillment work is paused. Values: `"payment_review"`, `"inventory_issue"`, `"address_issue"`, `"customer_request"`, `"provider_issue"`, `"scheduling_issue"`, `"fraud_review"`, `"other"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.reason variant 2

anyOf variant 2.

- Value shape: null. Machine-readable reason fulfillment work is paused. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.reason_notes

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.reason_notes variant 1

anyOf variant 1: Additional notes explaining the hold..

- Value shape: string. Additional notes explaining the hold. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.reason_notes variant 2

anyOf variant 2.

- Value shape: null. Additional notes explaining the hold. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.automatic_completion_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.automatic_completion_at variant 1

anyOf variant 1: Earliest time Flint can complete this shipment fulfillment automatically. Null when automatic completion does not apply. A timestamp in the past means the shipment is due for the next hourly run..

- Value shape: string. Earliest time Flint can complete this shipment fulfillment automatically. Null when automatic completion does not apply. A timestamp in the past means the shipment is due for the next hourly run. Earliest time Flint can complete this shipment fulfillment automatically. Null when automatic completion does not apply. A timestamp in the past means the shipment is due for the next hourly run. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.automatic_completion_at variant 2

anyOf variant 2.

- Value shape: null. Earliest time Flint can complete this shipment fulfillment automatically. Null when automatic completion does not apply. A timestamp in the past means the shipment is due for the next hourly run. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.charges

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.charges variant 1

anyOf variant 1: Order charges associated with this fulfillment..

- Value shape: Array of [FulfillmentChargeLinkPreviousAttributes](../models/FulfillmentChargeLinkPreviousAttributes.md#fulfillmentchargelinkpreviousattributes). Order charges associated with this fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.charges variant 2

anyOf variant 2.

- Value shape: null. Order charges associated with this fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.charges variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `order_charge_id` | Optional | string or null | Order charge associated with this fulfillment. `order_charge_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1charges-variant-1-fields-1order_charge_id). |
| `order_id` | Optional | string or null | Order that owns the referenced charge. `order_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1charges-variant-1-fields-1order_id). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.charges variant 1.[] fields 1.order_charge_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.charges variant 1.[] fields 1.order_charge_id variant 1

anyOf variant 1: Order charge associated with this fulfillment..

- Value shape: string. Order charge associated with this fulfillment. Order charge associated with this fulfillment. Example: `"och_01KEZF7C00XX8AKACP0GHKFWWT"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.charges variant 1.[] fields 1.order_charge_id variant 2

anyOf variant 2.

- Value shape: null. Order charge associated with this fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.charges variant 1.[] fields 1.order_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.charges variant 1.[] fields 1.order_id variant 1

anyOf variant 1: Order that owns the referenced charge..

- Value shape: string. Order that owns the referenced charge. Order that owns the referenced charge. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.charges variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. Order that owns the referenced charge. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.completed_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.completed_at variant 1

anyOf variant 1: When the fulfillment was completed. Mirrors the completion time for its type: delivered_at for shipment, local delivery, and digital fulfillments, picked_up_at for pickup, service_details.completed_at for service fulfillments, and the order's paid_at for handovers completed at payment. Omitted until a completion time is recorded..

- Value shape: string. When the fulfillment was completed. Mirrors the completion time for its type: delivered_at for shipment, local delivery, and digital fulfillments, picked_up_at for pickup, service_details.completed_at for service fulfillments, and the order's paid_at for handovers completed at payment. Omitted until a completion time is recorded. When the fulfillment was completed. Mirrors the completion time for its type: delivered_at for shipment, local delivery, and digital fulfillments, picked_up_at for pickup, service_details.completed_at for service fulfillments, and the order's paid_at for handovers completed at payment. Omitted until a completion time is recorded. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.completed_at variant 2

anyOf variant 2.

- Value shape: null. When the fulfillment was completed. Mirrors the completion time for its type: delivered_at for shipment, local delivery, and digital fulfillments, picked_up_at for pickup, service_details.completed_at for service fulfillments, and the order's paid_at for handovers completed at payment. Omitted until a completion time is recorded. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.created_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.created_at variant 1

anyOf variant 1: When the fulfillment was created, in RFC3339 format..

- Value shape: string. When the fulfillment was created, in RFC3339 format. When the fulfillment was created, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.created_at variant 2

anyOf variant 2.

- Value shape: null. When the fulfillment was created, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.customer_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.customer_id variant 1

anyOf variant 1: Customer receiving this fulfillment, when one is set..

- Value shape: string. Customer receiving this fulfillment, when one is set. Customer receiving this fulfillment, when one is set. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.customer_id variant 2

anyOf variant 2.

- Value shape: null. Customer receiving this fulfillment, when one is set. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_choice_group_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_choice_group_id variant 1

anyOf variant 1: Delivery choice group that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials..

- Value shape: string. Delivery choice group that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. Delivery choice group that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. Example: `"dcgrp_01KEZF7C00KYKJQ897HWM86AT8"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_choice_group_id variant 2

anyOf variant 2.

- Value shape: null. Delivery choice group that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_execution_leg_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_execution_leg_id variant 1

anyOf variant 1: Execution leg of the selected delivery option that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials..

- Value shape: string. Execution leg of the selected delivery option that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. Execution leg of the selected delivery option that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. Example: `"dleg_01KEZF7C00VB59BKTRC8W4KR4M"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_execution_leg_id variant 2

anyOf variant 2.

- Value shape: null. Execution leg of the selected delivery option that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_method_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_method_id variant 1

anyOf variant 1: Delivery method chosen for this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Also `null` when it was created before this field was added. Always present with merchant credentials..

- Value shape: string. Delivery method chosen for this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Also `null` when it was created before this field was added. Always present with merchant credentials. Delivery method chosen for this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Also `null` when it was created before this field was added. Always present with merchant credentials. Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_method_id variant 2

anyOf variant 2.

- Value shape: null. Delivery method chosen for this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Also `null` when it was created before this field was added. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_selection_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_selection_id variant 1

anyOf variant 1: Delivery selection that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials..

- Value shape: string. Delivery selection that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. Delivery selection that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. Example: `"dsel_01KEZF7C00QC35XBXVXQSCEB2D"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.delivery_selection_id variant 2

anyOf variant 2.

- Value shape: null. Delivery selection that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.device_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.device_id variant 1

anyOf variant 1: Device associated with the fulfillment, when one is recorded..

- Value shape: string. Device associated with the fulfillment, when one is recorded. Device associated with the fulfillment, when one is recorded. Example: `"dev_01KEZF7C0051ZP8MZSGHP989F6"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.device_id variant 2

anyOf variant 2.

- Value shape: null. Device associated with the fulfillment, when one is recorded. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.digital_details

Delivery URL and completion time for a digital fulfillment.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `delivered_at` | Conditional | string or null | When the digital goods were delivered, in RFC3339 format. `delivered_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1digital_details-variant-1delivered_at). |
| `delivery_url` | Conditional | string or null | URL where the recipient can access the delivered digital goods. Merchant credentials receive the link when set; checkout session and invoice access credentials don't receive it after the covered lines are fully refunded. `delivery_url`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1digital_details-variant-1delivery_url). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.digital_details variant 1

anyOf DigitalFulfillmentDetailsPreviousAttributes.

- Optional: `delivered_at`, `delivery_url`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.digital_details variant 2

anyOf variant 2.

- Undeclared: `delivered_at`, `delivery_url`.
- Value shape: null. Delivery URL and completion time for a digital fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.digital_details variant 1.delivered_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.digital_details variant 1.delivered_at variant 1

anyOf variant 1: When the digital goods were delivered, in RFC3339 format..

- Value shape: string. When the digital goods were delivered, in RFC3339 format. When the digital goods were delivered, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.digital_details variant 1.delivered_at variant 2

anyOf variant 2.

- Value shape: null. When the digital goods were delivered, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.digital_details variant 1.delivery_url

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.digital_details variant 1.delivery_url variant 1

anyOf variant 1: URL where the recipient can access the delivered digital goods. Merchant credentials receive the link when set; checkout session and invoice access credentials don't receive it after the covered lines are fully refunded..

- Value shape: string. URL where the recipient can access the delivered digital goods. Merchant credentials receive the link when set; checkout session and invoice access credentials don't receive it after the covered lines are fully refunded. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.digital_details variant 1.delivery_url variant 2

anyOf variant 2.

- Value shape: null. URL where the recipient can access the delivered digital goods. Merchant credentials receive the link when set; checkout session and invoice access credentials don't receive it after the covered lines are fully refunded. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.dispatched_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.dispatched_at variant 1

anyOf variant 1: First time this fulfillment reached dispatched..

- Value shape: string. First time this fulfillment reached dispatched. First time this fulfillment reached dispatched. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.dispatched_at variant 2

anyOf variant 2.

- Value shape: null. First time this fulfillment reached dispatched. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.external_reference_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.external_reference_id variant 1

anyOf variant 1: Caller-owned identifier for this resource in an external system..

- Value shape: string. Caller-owned identifier for this resource in an external system. Caller-owned identifier for this resource in an external system. maxLength: `255`. Example: `"warehouse-1842"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.external_reference_id variant 2

anyOf variant 2.

- Value shape: null. Caller-owned identifier for this resource in an external system. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.fulfillment_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.fulfillment_id variant 1

anyOf variant 1: Stable identifier of the fulfillment..

- Value shape: string. Stable identifier of the fulfillment. Stable identifier of the fulfillment. Example: `"ful_01KEZF7C00F24WVSTTWR1FQX5T"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.fulfillment_id variant 2

anyOf variant 2.

- Value shape: null. Stable identifier of the fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.idempotency_key

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.idempotency_key](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1idempotency_key).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1

anyOf variant 1: Order lines and quantities allocated to this fulfillment..

- Value shape: Array of ([WebhookSnapshotFulfillmentLineItemPreviousAttributes](../models/WebhookSnapshotFulfillmentLineItemPreviousAttributes.md#webhooksnapshotfulfillmentlineitempreviousattributes) and [FulfillmentLineItemPreviousAttributes](../models/FulfillmentLineItemPreviousAttributes.md#fulfillmentlineitempreviousattributes)). Order lines and quantities allocated to this fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 2

anyOf variant 2.

- Value shape: null. Order lines and quantities allocated to this fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_component_id` | Optional | string or null | Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components. `bundle_component_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1bundle_component_id). |
| `modifiers` | Optional | Array of [OrderLineItemModifierPreviousAttributes](../models/OrderLineItemModifierPreviousAttributes.md#orderlineitemmodifierpreviousattributes) or null | Modifier selections snapshotted from the order line for fulfillment. `modifiers`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers). |
| `order_id` | Optional | string or null | Order that owns the referenced line item. `order_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1order_id). |
| `order_line_item_id` | Optional | string or null | Order line whose quantity is allocated to the fulfillment. `order_line_item_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1order_line_item_id). |
| `quantity` | Optional | integer or null | Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported. `quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1quantity). |
| `refunded_quantity` | Optional | integer or null | Units on this fulfillment line that the buyer no longer paid for after a refund or order edit. Flint assigns these units to unsent fulfillments in creation order. Zero for sent or ended fulfillments, or when no units on this line were refunded. The count uses component units for bundle components, and fractional quantities are not supported. `refunded_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1refunded_quantity). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.bundle_component_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.bundle_component_id variant 1

anyOf variant 1: Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components..

- Value shape: string. Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components. Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components. Example: `"bunc_01KEZF7C00CQASEZGAPEANTGD1"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.bundle_component_id variant 2

anyOf variant 2.

- Value shape: null. Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1

anyOf variant 1: Modifier selections snapshotted from the order line for fulfillment..

- Value shape: Array of [OrderLineItemModifierPreviousAttributes](../models/OrderLineItemModifierPreviousAttributes.md#orderlineitemmodifierpreviousattributes). Modifier selections snapshotted from the order line for fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 2

anyOf variant 2.

- Value shape: null. Modifier selections snapshotted from the order line for fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `metadata` | Optional | Map of string or null | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. `metadata`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1metadata). |
| `modifier_group_name` | Optional | string or null | Name of the modifier group recorded when this selection was added to the order line item. `modifier_group_name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1modifier_group_name). |
| `modifier_id` | Optional | string or null | Identifier of the selected catalog modifier. If its group is owned by a modifier set (source: inline), read the group through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it. `modifier_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1modifier_id). |
| `name` | Optional | string or null | Name of the selected modifier recorded on the order line item. `name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1name). |
| `order_line_item_modifier_id` | Optional | string or null | Stable identifier of the selected modifier on this order line item. `order_line_item_modifier_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1order_line_item_modifier_id). |
| `quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity). |
| `show_on_fulfillment` | Optional | boolean or null | Whether this selection appears in fulfillment details, recorded when selected. `show_on_fulfillment`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1show_on_fulfillment). |
| `show_on_receipt` | Optional | boolean or null | Whether this selection appears on buyer receipts, recorded when selected. `show_on_receipt`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1show_on_receipt). |
| `source_type` | Optional | string or null | Whether the selection is a catalog list modifier or buyer-entered text. Values: `"catalog_modifier"`, `"text"`. `source_type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1source_type). |
| `text` | Optional | [TextModifierRequestPreviousAttributes](../models/TextModifierRequestPreviousAttributes.md#textmodifierrequestpreviousattributes) or null | Selected text group and buyer-entered value. Read an inline text group through its owning modifier set. `text`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1text). |
| `text_value` | Optional | string or null | Buyer-entered text recorded for a text modifier selection. `text_value`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1text_value). |
| `total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Total price this selection adds to the line: `unit_price_delta_money` times the selection's `quantity` times the line item's `quantity`. Always 0 for text selections. |
| `unit_price_delta_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount added to the item's unit price for each unit of this selection, recorded when selected. |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.metadata

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.metadata variant 1

anyOf MetadataMapPreviousAttributes.

- Value shape: Map of string. Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Map values: maxLength: `4096`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.metadata variant 2

anyOf variant 2.

- Value shape: null. Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.modifier_group_name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.modifier_group_name variant 1

anyOf variant 1: Name of the modifier group recorded when this selection was added to the order line item..

- Value shape: string. Name of the modifier group recorded when this selection was added to the order line item. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.modifier_group_name variant 2

anyOf variant 2.

- Value shape: null. Name of the modifier group recorded when this selection was added to the order line item. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.modifier_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.modifier_id variant 1

anyOf variant 1: Identifier of the selected catalog modifier. If its group is owned by a modifier set (source: inline), read the group through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it..

- Value shape: string. Identifier of the selected catalog modifier. If its group is owned by a modifier set (source: inline), read the group through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it. Identifier of the selected catalog modifier. If its group is owned by a modifier set (source: inline), read the group through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it. Example: `"mod_01KEZF7C00SAWDZBQJX5H0XW1S"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.modifier_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the selected catalog modifier. If its group is owned by a modifier set (source: inline), read the group through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1name).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.order_line_item_modifier_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.order_line_item_modifier_id variant 1

anyOf variant 1: Stable identifier of the selected modifier on this order line item..

- Value shape: string. Stable identifier of the selected modifier on this order line item. Stable identifier of the selected modifier on this order line item. Example: `"olim_01KEZF7C00YP0WSZGRAD25EB1Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.order_line_item_modifier_id variant 2

anyOf variant 2.

- Value shape: null. Stable identifier of the selected modifier on this order line item. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.quantity

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.show_on_fulfillment

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.show_on_fulfillment](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1show_on_fulfillment).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.show_on_receipt

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.show_on_receipt](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1show_on_receipt).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.source_type

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.source_type](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1source_type).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.text

Selected text group and buyer-entered value. Read an inline text group through its owning modifier set.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `modifier_group_id` | Conditional | string or null | Identifier of the text modifier group. For a group a modifier set owns (source: inline), read it through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it. `modifier_group_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1text-variant-1modifier_group_id). |
| `value` | Conditional | string or null | Text the buyer entered. Flint trims surrounding whitespace, then checks the length in UTF-8 bytes against the group's `text.min_length` and `text.max_length`. Line breaks are allowed only when the group's `text.multiline` is true. `value`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1text-variant-1value). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.text variant 1

anyOf TextModifierRequestPreviousAttributes.

- Optional: `modifier_group_id`, `value`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.text variant 2

anyOf variant 2.

- Undeclared: `modifier_group_id`, `value`.
- Value shape: null. Selected text group and buyer-entered value. Read an inline text group through its owning modifier set. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.text variant 1.modifier_group_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.text variant 1.modifier_group_id variant 1

anyOf variant 1: Identifier of the text modifier group. For a group a modifier set owns (source: inline), read it through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it..

- Value shape: string. Identifier of the text modifier group. For a group a modifier set owns (source: inline), read it through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it. Identifier of the text modifier group. For a group a modifier set owns (source: inline), read it through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it. minLength: `1`. Example: `"mg_01KEZF7C00XKJJATARG7KDBYM9"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.text variant 1.modifier_group_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the text modifier group. For a group a modifier set owns (source: inline), read it through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.text variant 1.value

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.text variant 1.value variant 1

anyOf variant 1: Text the buyer entered. Flint trims surrounding whitespace, then checks the length in UTF-8 bytes against the group's `text.min_length` and `text.max_length`. Line breaks are allowed only when the group's `text.multiline` is true..

- Value shape: string. Text the buyer entered. Flint trims surrounding whitespace, then checks the length in UTF-8 bytes against the group's `text.min_length` and `text.max_length`. Line breaks are allowed only when the group's `text.multiline` is true. Text the buyer entered. Flint trims surrounding whitespace, then checks the length in UTF-8 bytes against the group's `text.min_length` and `text.max_length`. Line breaks are allowed only when the group's `text.multiline` is true. minLength: `1`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.text variant 1.value variant 2

anyOf variant 2.

- Value shape: null. Text the buyer entered. Flint trims surrounding whitespace, then checks the length in UTF-8 bytes against the group's `text.min_length` and `text.max_length`. Line breaks are allowed only when the group's `text.multiline` is true. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.text_value

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.text_value](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1text_value).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.order_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.order_id variant 1

anyOf variant 1: Order that owns the referenced line item..

- Value shape: string. Order that owns the referenced line item. Order that owns the referenced line item. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. Order that owns the referenced line item. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.order_line_item_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.order_line_item_id variant 1

anyOf variant 1: Order line whose quantity is allocated to the fulfillment..

- Value shape: string. Order line whose quantity is allocated to the fulfillment. Order line whose quantity is allocated to the fulfillment. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.order_line_item_id variant 2

anyOf variant 2.

- Value shape: null. Order line whose quantity is allocated to the fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity variant 1

anyOf variant 1: Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported..

- Value shape: integer. Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported. Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity variant 2

anyOf variant 2.

- Value shape: null. Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.refunded_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.refunded_quantity variant 1

anyOf variant 1: Units on this fulfillment line that the buyer no longer paid for after a refund or order edit. Flint assigns these units to unsent fulfillments in creation order. Zero for sent or ended fulfillments, or when no units on this line were refunded. The count uses component units for bundle components, and fractional quantities are not supported..

- Value shape: integer. Units on this fulfillment line that the buyer no longer paid for after a refund or order edit. Flint assigns these units to unsent fulfillments in creation order. Zero for sent or ended fulfillments, or when no units on this line were refunded. The count uses component units for bundle components, and fractional quantities are not supported. Units on this fulfillment line that the buyer no longer paid for after a refund or order edit. Flint assigns these units to unsent fulfillments in creation order. Zero for sent or ended fulfillments, or when no units on this line were refunded. The count uses component units for bundle components, and fractional quantities are not supported. Format: `int64`. minimum: `0`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.refunded_quantity variant 2

anyOf variant 2.

- Value shape: null. Units on this fulfillment line that the buyer no longer paid for after a refund or order edit. Flint assigns these units to unsent fulfillments in creation order. Zero for sent or ended fulfillments, or when no units on this line were refunded. The count uses component units for bundle components, and fractional quantities are not supported. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details

Courier, delivery window, and handoff details for a local delivery fulfillment.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `carrier` | Conditional | string or null | Carrier responsible for the local delivery. `carrier`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1carrier). |
| `courier_pickup_at` | Conditional | string or null | Time at which the courier collected the order. `courier_pickup_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1courier_pickup_at). |
| `courier_pickup_window_duration_seconds` | Conditional | integer or null | Width of the promised courier pickup window, from 0 to 86400 seconds. `courier_pickup_window_duration_seconds`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1courier_pickup_window_duration_seconds). |
| `courier_provider_name` | Conditional | string or null | Delivery network or merchant fleet provider handling the job. `courier_provider_name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1courier_provider_name). |
| `courier_support_phone` | Conditional | string or null | Buyer-safe support number for the courier or merchant fleet. `courier_support_phone`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1courier_support_phone). |
| `delivered_at` | Conditional | string or null | When the items were delivered, in RFC3339 format. `delivered_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1delivered_at). |
| `delivery_due_at` | Conditional | string or null | Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. `delivery_due_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1delivery_due_at). |
| `dispatched_at` | Conditional | string or null | When the delivery was dispatched, in RFC3339 format. `dispatched_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1dispatched_at). |
| `dropoff_notes` | Conditional | string or null | Driver-facing notes for the final handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `dropoff_notes`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1dropoff_notes). |
| `external_delivery_id` | Conditional | string or null | Stable delivery job ID owned by the courier or merchant dispatch system. `external_delivery_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1external_delivery_id). |
| `instructions` | Conditional | string or null | Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `instructions`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1instructions). |
| `no_contact` | Conditional | boolean or null | Whether the buyer requested a no-contact handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `no_contact`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1no_contact). |
| `prep_time_duration_seconds` | Conditional | integer or null | Expected preparation time before courier pickup, from 0 to 86400 seconds. `prep_time_duration_seconds`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1prep_time_duration_seconds). |
| `ready_at` | Conditional | string or null | Time at which the order became ready for courier pickup. `ready_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1ready_at). |
| `service_area_id` | Conditional | string or null | Delivery service area assigned to this fulfillment. `service_area_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1service_area_id). |
| `timezone` | Conditional | string or null | Timezone used to display the local delivery window. Uses an IANA time zone name. `timezone`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1timezone). |
| `tracking_url` | Conditional | string or null | Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `tracking_url`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1tracking_url). |
| `window_end_at` | Conditional | string or null | End of the promised delivery window, in RFC3339 format. `window_end_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1window_end_at). |
| `window_start_at` | Conditional | string or null | Start of the promised delivery window, in RFC3339 format. `window_start_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1window_start_at). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1

anyOf DeliveryFulfillmentDetailsPreviousAttributes.

- Optional: `carrier`, `courier_pickup_at`, `courier_pickup_window_duration_seconds`, `courier_provider_name`, `courier_support_phone`, `delivered_at`, `delivery_due_at`, `dispatched_at`, `dropoff_notes`, `external_delivery_id`, `instructions`, `no_contact`, `prep_time_duration_seconds`, `ready_at`, `service_area_id`, `timezone`, `tracking_url`, `window_end_at`, `window_start_at`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 2

anyOf variant 2.

- Undeclared: `carrier`, `courier_pickup_at`, `courier_pickup_window_duration_seconds`, `courier_provider_name`, `courier_support_phone`, `delivered_at`, `delivery_due_at`, `dispatched_at`, `dropoff_notes`, `external_delivery_id`, `instructions`, `no_contact`, `prep_time_duration_seconds`, `ready_at`, `service_area_id`, `timezone`, `tracking_url`, `window_end_at`, `window_start_at`.
- Value shape: null. Courier, delivery window, and handoff details for a local delivery fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.carrier

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.carrier variant 1

anyOf variant 1: Carrier responsible for the local delivery..

- Value shape: string. Carrier responsible for the local delivery. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.carrier variant 2

anyOf variant 2.

- Value shape: null. Carrier responsible for the local delivery. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_pickup_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_pickup_at variant 1

anyOf variant 1: Time at which the courier collected the order..

- Value shape: string. Time at which the courier collected the order. Time at which the courier collected the order. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_pickup_at variant 2

anyOf variant 2.

- Value shape: null. Time at which the courier collected the order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_pickup_window_duration_seconds

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_pickup_window_duration_seconds variant 1

anyOf variant 1: Width of the promised courier pickup window, from 0 to 86400 seconds..

- Value shape: integer. Width of the promised courier pickup window, from 0 to 86400 seconds. Width of the promised courier pickup window, from 0 to 86400 seconds. Format: `int64`. minimum: `0`. maximum: `86400`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_pickup_window_duration_seconds variant 2

anyOf variant 2.

- Value shape: null. Width of the promised courier pickup window, from 0 to 86400 seconds. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_provider_name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_provider_name variant 1

anyOf variant 1: Delivery network or merchant fleet provider handling the job..

- Value shape: string. Delivery network or merchant fleet provider handling the job. Delivery network or merchant fleet provider handling the job. maxLength: `255`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_provider_name variant 2

anyOf variant 2.

- Value shape: null. Delivery network or merchant fleet provider handling the job. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_support_phone

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_support_phone variant 1

anyOf variant 1: Buyer-safe support number for the courier or merchant fleet..

- Value shape: string. Buyer-safe support number for the courier or merchant fleet. Buyer-safe support number for the courier or merchant fleet. maxLength: `30`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_support_phone variant 2

anyOf variant 2.

- Value shape: null. Buyer-safe support number for the courier or merchant fleet. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.delivered_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.delivered_at variant 1

anyOf variant 1: When the items were delivered, in RFC3339 format..

- Value shape: string. When the items were delivered, in RFC3339 format. When the items were delivered, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.delivered_at variant 2

anyOf variant 2.

- Value shape: null. When the items were delivered, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.delivery_due_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.delivery_due_at variant 1

anyOf variant 1: Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up..

- Value shape: string. Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.delivery_due_at variant 2

anyOf variant 2.

- Value shape: null. Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.dispatched_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.dispatched_at variant 1

anyOf variant 1: When the delivery was dispatched, in RFC3339 format..

- Value shape: string. When the delivery was dispatched, in RFC3339 format. When the delivery was dispatched, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.dispatched_at variant 2

anyOf variant 2.

- Value shape: null. When the delivery was dispatched, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.dropoff_notes

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.dropoff_notes variant 1

anyOf variant 1: Driver-facing notes for the final handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified..

- Value shape: string. Driver-facing notes for the final handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. Driver-facing notes for the final handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. maxLength: `2048`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.dropoff_notes variant 2

anyOf variant 2.

- Value shape: null. Driver-facing notes for the final handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.external_delivery_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.external_delivery_id variant 1

anyOf variant 1: Stable delivery job ID owned by the courier or merchant dispatch system..

- Value shape: string. Stable delivery job ID owned by the courier or merchant dispatch system. Stable delivery job ID owned by the courier or merchant dispatch system. maxLength: `255`. Example: `"warehouse-1842"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.external_delivery_id variant 2

anyOf variant 2.

- Value shape: null. Stable delivery job ID owned by the courier or merchant dispatch system. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.instructions

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.instructions variant 1

anyOf variant 1: Omitted for a checkout session credential that doesn't act for the customer the buyer verified..

- Value shape: string. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.instructions variant 2

anyOf variant 2.

- Value shape: null. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.no_contact

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.no_contact variant 1

anyOf variant 1: Whether the buyer requested a no-contact handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified..

- Value shape: boolean. Whether the buyer requested a no-contact handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.no_contact variant 2

anyOf variant 2.

- Value shape: null. Whether the buyer requested a no-contact handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.prep_time_duration_seconds

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.prep_time_duration_seconds variant 1

anyOf variant 1: Expected preparation time before courier pickup, from 0 to 86400 seconds..

- Value shape: integer. Expected preparation time before courier pickup, from 0 to 86400 seconds. Expected preparation time before courier pickup, from 0 to 86400 seconds. Format: `int64`. minimum: `0`. maximum: `86400`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.prep_time_duration_seconds variant 2

anyOf variant 2.

- Value shape: null. Expected preparation time before courier pickup, from 0 to 86400 seconds. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.ready_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.ready_at variant 1

anyOf variant 1: Time at which the order became ready for courier pickup..

- Value shape: string. Time at which the order became ready for courier pickup. Time at which the order became ready for courier pickup. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.ready_at variant 2

anyOf variant 2.

- Value shape: null. Time at which the order became ready for courier pickup. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.service_area_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.service_area_id variant 1

anyOf variant 1: Delivery service area assigned to this fulfillment..

- Value shape: string. Delivery service area assigned to this fulfillment. Delivery service area assigned to this fulfillment. Example: `"boston-north"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.service_area_id variant 2

anyOf variant 2.

- Value shape: null. Delivery service area assigned to this fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.timezone

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.timezone variant 1

anyOf variant 1: Timezone used to display the local delivery window. Uses an IANA time zone name..

- Value shape: string. Timezone used to display the local delivery window. Uses an IANA time zone name. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.timezone variant 2

anyOf variant 2.

- Value shape: null. Timezone used to display the local delivery window. Uses an IANA time zone name. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.tracking_url

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.tracking_url variant 1

anyOf variant 1: Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a checkout session credential that doesn't act for the customer the buyer verified..

- Value shape: string. Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.tracking_url variant 2

anyOf variant 2.

- Value shape: null. Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.window_end_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.window_end_at variant 1

anyOf variant 1: End of the promised delivery window, in RFC3339 format..

- Value shape: string. End of the promised delivery window, in RFC3339 format. End of the promised delivery window, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.window_end_at variant 2

anyOf variant 2.

- Value shape: null. End of the promised delivery window, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.window_start_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.window_start_at variant 1

anyOf variant 1: Start of the promised delivery window, in RFC3339 format..

- Value shape: string. Start of the promised delivery window, in RFC3339 format. Start of the promised delivery window, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.window_start_at variant 2

anyOf variant 2.

- Value shape: null. Start of the promised delivery window, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.location_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.location_id variant 1

anyOf variant 1: Merchant location responsible for this fulfillment..

- Value shape: string. Merchant location responsible for this fulfillment. Merchant location responsible for this fulfillment. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.location_id variant 2

anyOf variant 2.

- Value shape: null. Merchant location responsible for this fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.metadata

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.metadata variant 1

anyOf MetadataMapPreviousAttributes.

- Value shape: Map of string. Caller-owned key-value metadata associated with the fulfillment. Map values: maxLength: `4096`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.metadata variant 2

anyOf variant 2.

- Value shape: null. Caller-owned key-value metadata associated with the fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order

Order summary returned when the order relationship is expanded. Present only when `expand` includes `order`; `null` when expanded and there is no related order.

Field definitions: [shared fields](CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1

anyOf ExpandedOrderSummaryPreviousAttributes.

- Optional: `buyer_contact`, `closed_at`, `closed_reason`, `created_at`, `customer_id`, `deferred_promotions`, `fulfillment_status`, `governing_delivery_selection_id`, `is_on_payment_terms`, `order_id`, `order_number`, `paid_at`, `payment_intent_ids`, `payment_status`, `placed_on_account_at`, `pricing_amounts`, `refund_status`, `settlement_amounts`, `status`, `supported_actions`, `updated_at`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 2

anyOf variant 2.

- Undeclared: `buyer_contact`, `closed_at`, `closed_reason`, `created_at`, `customer_id`, `deferred_promotions`, `fulfillment_status`, `governing_delivery_selection_id`, `is_on_payment_terms`, `order_id`, `order_number`, `paid_at`, `payment_intent_ids`, `payment_status`, `placed_on_account_at`, `pricing_amounts`, `refund_status`, `settlement_amounts`, `status`, `supported_actions`, `updated_at`.
- Value shape: null. Order summary returned when the order relationship is expanded. Present only when `expand` includes `order`; `null` when expanded and there is no related order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.buyer_contact

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.buyer_contact](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1buyer_contact).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.closed_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.closed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1closed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.closed_reason

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.closed_reason](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1closed_reason).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.created_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1created_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.customer_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.customer_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1customer_id).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.deferred_promotions

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1deferred_promotions).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.fulfillment_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.fulfillment_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1fulfillment_status).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.governing_delivery_selection_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.governing_delivery_selection_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1governing_delivery_selection_id).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.is_on_payment_terms

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.is_on_payment_terms](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1is_on_payment_terms).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.order_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.order_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1order_id).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.order_number

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.order_number](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1order_number).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.paid_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.paid_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1paid_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.payment_intent_ids

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.payment_intent_ids](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1payment_intent_ids).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.payment_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.payment_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1payment_status).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.placed_on_account_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.placed_on_account_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1placed_on_account_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.refund_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.refund_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1refund_status).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1status).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.supported_actions

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.supported_actions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1supported_actions).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.updated_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1updated_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order_id variant 1

anyOf variant 1: Order whose items this fulfillment delivers..

- Value shape: string. Order whose items this fulfillment delivers. Order whose items this fulfillment delivers. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. Order whose items this fulfillment delivers. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order_number

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order_number variant 1

anyOf variant 1: Human-readable number of the order this fulfillment belongs to. Omitted when the order has no number..

- Value shape: string. Human-readable number of the order this fulfillment belongs to. Omitted when the order has no number. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.order_number variant 2

anyOf variant 2.

- Value shape: null. Human-readable number of the order this fulfillment belongs to. Omitted when the order has no number. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome

Terminal outcome details. Present exactly when status is no_show.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `notes` | Conditional | string or null | Additional notes about the fulfillment outcome. `notes`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1outcome-variant-1notes). |
| `occurred_at` | Conditional | string or null | Time the terminal outcome occurred. `occurred_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1outcome-variant-1occurred_at). |
| `outcome_type` | Conditional | string or null | Recorded fulfillment outcome, such as a missed service appointment. Values: `"no_show"`. `outcome_type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1outcome-variant-1outcome_type). |
| `reason` | Conditional | string or null | Machine-readable reason for the recorded outcome. Values: `"customer_no_show"`, `"provider_no_show"`, `"location_unavailable"`, `"scheduling_error"`, `"other"`. `reason`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1outcome-variant-1reason). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1: `outcome_type` = `"no_show"`

anyOf FulfillmentOutcomePreviousAttributes.

- Optional: `notes`, `occurred_at`, `outcome_type`, `reason`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 2

anyOf variant 2.

- Undeclared: `notes`, `occurred_at`, `outcome_type`, `reason`.
- Value shape: null. Terminal outcome details. Present exactly when status is no_show. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.notes

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.notes variant 1

anyOf variant 1: Additional notes about the fulfillment outcome..

- Value shape: string. Additional notes about the fulfillment outcome. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.notes variant 2

anyOf variant 2.

- Value shape: null. Additional notes about the fulfillment outcome. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.occurred_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.occurred_at variant 1

anyOf variant 1: Time the terminal outcome occurred..

- Value shape: string. Time the terminal outcome occurred. Time the terminal outcome occurred. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.occurred_at variant 2

anyOf variant 2.

- Value shape: null. Time the terminal outcome occurred. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.outcome_type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.outcome_type variant 1

anyOf variant 1: Recorded fulfillment outcome, such as a missed service appointment..

- Value shape: string. Recorded fulfillment outcome, such as a missed service appointment. Values: `"no_show"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.outcome_type variant 2

anyOf variant 2.

- Value shape: null. Recorded fulfillment outcome, such as a missed service appointment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.reason

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.reason variant 1

anyOf variant 1: Machine-readable reason for the recorded outcome..

- Value shape: string. Machine-readable reason for the recorded outcome. Values: `"customer_no_show"`, `"provider_no_show"`, `"location_unavailable"`, `"scheduling_error"`, `"other"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.reason variant 2

anyOf variant 2.

- Value shape: null. Machine-readable reason for the recorded outcome. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1

anyOf variant 1: Packages associated with this fulfillment..

- Value shape: Array of [ExpandedPackageSummaryPreviousAttributes](../models/ExpandedPackageSummaryPreviousAttributes.md#expandedpackagesummarypreviousattributes). Packages associated with this fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 2

anyOf variant 2.

- Value shape: null. Packages associated with this fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `carrier` | Optional | string or null | Carrier transporting the package. `carrier`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1carrier). |
| `created_at` | Optional | string or null | When the package was created, in RFC3339 format. `created_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1created_at). |
| `delivered_at` | Optional | string or null | When the package was delivered, in RFC3339 format. `delivered_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1delivered_at). |
| `expected_delivery_at` | Optional | string or null | When the carrier or merchant expects this package to arrive. Null when no estimate is set. Retained after delivery as history. This estimate is separate from the fulfillment's promised shipment window. `expected_delivery_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1expected_delivery_at). |
| `fulfillment_id` | Optional | string or null | Fulfillment whose items are in the package. `fulfillment_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1fulfillment_id). |
| `package_id` | Optional | string or null | Stable identifier of the expanded package. `package_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1package_id). |
| `service_code` | Optional | string or null | Carrier service used for the package. `service_code`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1service_code). |
| `shipment_id` | Optional | string or null | Shipment carrying this package. `shipment_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1shipment_id). |
| `shipped_at` | Optional | string or null | When the package was shipped, in RFC3339 format. `shipped_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1shipped_at). |
| `status` | Optional | string or null | Current package lifecycle state. - `created`: The package record exists but has not been packed or handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`: The package is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package was returned toward or to its origin. - `voided`: The package was voided and will not continue through delivery. Values: `"created"`, `"packed"`, `"shipped"`, `"in_transit"`, `"out_for_delivery"`, `"delivered"`, `"delivery_attempted"`, `"exception"`, `"returned"`, `"voided"`. `status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1status). |
| `supported_actions` | Optional | Array of string or null | Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to refresh expected_delivery_at. Always present with merchant credentials. Items values: [9 declared values](#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1-supported_actions--values). `supported_actions`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1supported_actions). |
| `tracking_number` | Optional | string or null | Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `tracking_number`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1instructions). |
| `tracking_url` | Optional | string or null | Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `tracking_url`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1instructions). |
| `updated_at` | Optional | string or null | When the package was last updated, in RFC3339 format. `updated_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1updated_at). |
| `version` | Optional | integer or null | Monotonic package version for expected_version checks. `version`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1packages-variant-1-fields-1version). |

#### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1 supported_actions [] values

- `"mark_delivered"`
- `"mark_delivery_attempted"`
- `"mark_exception"`
- `"mark_in_transit"`
- `"mark_out_for_delivery"`
- `"mark_packed"`
- `"mark_returned"`
- `"mark_shipped"`
- `"void"`

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.carrier

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.carrier variant 1

anyOf variant 1: Carrier transporting the package..

- Value shape: string. Carrier transporting the package. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.carrier variant 2

anyOf variant 2.

- Value shape: null. Carrier transporting the package. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.created_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.created_at variant 1

anyOf variant 1: When the package was created, in RFC3339 format..

- Value shape: string. When the package was created, in RFC3339 format. When the package was created, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.created_at variant 2

anyOf variant 2.

- Value shape: null. When the package was created, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.delivered_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.delivered_at variant 1

anyOf variant 1: When the package was delivered, in RFC3339 format..

- Value shape: string. When the package was delivered, in RFC3339 format. When the package was delivered, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.delivered_at variant 2

anyOf variant 2.

- Value shape: null. When the package was delivered, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.expected_delivery_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.expected_delivery_at variant 1

anyOf variant 1: When the carrier or merchant expects this package to arrive. Null when no estimate is set. Retained after delivery as history. This estimate is separate from the fulfillment's promised shipment window..

- Value shape: string. When the carrier or merchant expects this package to arrive. Null when no estimate is set. Retained after delivery as history. This estimate is separate from the fulfillment's promised shipment window. When the carrier or merchant expects this package to arrive. Null when no estimate is set. Retained after delivery as history. This estimate is separate from the fulfillment's promised shipment window. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.expected_delivery_at variant 2

anyOf variant 2.

- Value shape: null. When the carrier or merchant expects this package to arrive. Null when no estimate is set. Retained after delivery as history. This estimate is separate from the fulfillment's promised shipment window. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.fulfillment_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.fulfillment_id variant 1

anyOf variant 1: Fulfillment whose items are in the package..

- Value shape: string. Fulfillment whose items are in the package. Fulfillment whose items are in the package. Example: `"ful_01KEZF7C00F24WVSTTWR1FQX5T"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.fulfillment_id variant 2

anyOf variant 2.

- Value shape: null. Fulfillment whose items are in the package. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.package_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.package_id variant 1

anyOf variant 1: Stable identifier of the expanded package..

- Value shape: string. Stable identifier of the expanded package. Stable identifier of the expanded package. Example: `"pkg_01KEZF7C00ZZA16BJCEJBWKJ5R"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.package_id variant 2

anyOf variant 2.

- Value shape: null. Stable identifier of the expanded package. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.service_code

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.service_code variant 1

anyOf variant 1: Carrier service used for the package..

- Value shape: string. Carrier service used for the package. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.service_code variant 2

anyOf variant 2.

- Value shape: null. Carrier service used for the package. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.shipment_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.shipment_id variant 1

anyOf variant 1: Shipment carrying this package..

- Value shape: string. Shipment carrying this package. Shipment carrying this package. Example: `"shp_01KEZF7C00Q2AFXWXHMCDR3F68"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.shipment_id variant 2

anyOf variant 2.

- Value shape: null. Shipment carrying this package. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.shipped_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.shipped_at variant 1

anyOf variant 1: When the package was shipped, in RFC3339 format..

- Value shape: string. When the package was shipped, in RFC3339 format. When the package was shipped, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.shipped_at variant 2

anyOf variant 2.

- Value shape: null. When the package was shipped, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.status variant 1

anyOf variant 1: Current package lifecycle state.
- `created`: The package record exists but has not been packed or handed off.
- `packed`: The package is packed and awaiting carrier handoff.
- `shipped`: The package was handed to the carrier.
- `in_transit`: The carrier is moving the package through its network.
- `out_for_delivery`: The package is on its final delivery route.
- `delivered`: The carrier reported successful delivery.
- `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery.
- `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue.
- `returned`: The package was returned toward or to its origin.
- `voided`: The package was voided and will not continue through delivery..

- Value shape: string. Current package lifecycle state. - `created`: The package record exists but has not been packed or handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`: The package is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package was returned toward or to its origin. - `voided`: The package was voided and will not continue through delivery. Values: `"created"`, `"packed"`, `"shipped"`, `"in_transit"`, `"out_for_delivery"`, `"delivered"`, `"delivery_attempted"`, `"exception"`, `"returned"`, `"voided"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.status variant 2

anyOf variant 2.

- Value shape: null. Current package lifecycle state. - `created`: The package record exists but has not been packed or handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`: The package is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package was returned toward or to its origin. - `voided`: The package was voided and will not continue through delivery. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.supported_actions

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to refresh expected_delivery_at. Always present with merchant credentials..

- Value shape: Array of string. Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to refresh expected_delivery_at. Always present with merchant credentials. Items values: `"mark_delivered"`, `"mark_delivery_attempted"`, `"mark_exception"`, `"mark_in_transit"`, `"mark_out_for_delivery"`, `"mark_packed"`, `"mark_returned"`, `"mark_shipped"`, `"void"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to refresh expected_delivery_at. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.tracking_number

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.instructions](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1instructions).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.tracking_url

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.instructions](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1instructions).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.updated_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.updated_at variant 1

anyOf variant 1: When the package was last updated, in RFC3339 format..

- Value shape: string. When the package was last updated, in RFC3339 format. When the package was last updated, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the package was last updated, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.version

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.version variant 1

anyOf variant 1: Monotonic package version for expected_version checks..

- Value shape: integer. Monotonic package version for expected_version checks. Monotonic package version for expected_version checks. Format: `uint64`. minimum: `1`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packages variant 1.[] fields 1.version variant 2

anyOf variant 2.

- Value shape: null. Monotonic package version for expected_version checks. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packed_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packed_at variant 1

anyOf variant 1: First time this fulfillment reached packed..

- Value shape: string. First time this fulfillment reached packed. First time this fulfillment reached packed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.packed_at variant 2

anyOf variant 2.

- Value shape: null. First time this fulfillment reached packed. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.picked_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.picked_at variant 1

anyOf variant 1: First time this fulfillment reached picked..

- Value shape: string. First time this fulfillment reached picked. First time this fulfillment reached picked. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.picked_at variant 2

anyOf variant 2.

- Value shape: null. First time this fulfillment reached picked. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details

Pickup window, pickup mode, and handoff times for a pickup fulfillment.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Conditional | [AddressPreviousAttributes](../models/AddressPreviousAttributes.md#addresspreviousattributes) or null | Address where the buyer collects the order. `address`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1address). |
| `curbside_instructions` | Conditional | string or null | Instructions specific to curbside handoff. `curbside_instructions`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1curbside_instructions). |
| `customer_arrived_at` | Conditional | string or null | Buyer-reported arrival time for curbside or counter pickup. `customer_arrived_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1customer_arrived_at). |
| `instructions` | Conditional | string or null | Pickup instructions for the buyer, such as where to go on arrival. `instructions`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1instructions). |
| `location_name` | Conditional | string or null | Name of the store or place where the buyer collects the order. `location_name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1location_name). |
| `picked_up_at` | Conditional | string or null | When the recipient collected the items, in RFC3339 format. `picked_up_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1picked_up_at). |
| `pickup_due_at` | Conditional | string or null | Time by which the buyer should collect the order. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. `pickup_due_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1pickup_due_at). |
| `pickup_mode` | Conditional | string or null | How the buyer collects the items, such as in store or curbside. Values: `"in_store"`, `"curbside"`, `"locker"`, `"other"`. `pickup_mode`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1pickup_mode). |
| `pickup_window_duration_seconds` | Conditional | integer or null | Width of the promised pickup window, from 0 to 86400 seconds. `pickup_window_duration_seconds`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1pickup_window_duration_seconds). |
| `prep_time_duration_seconds` | Conditional | integer or null | Expected preparation time for restaurant and made-to-order pickup, from 0 to 86400 seconds. `prep_time_duration_seconds`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1prep_time_duration_seconds). |
| `ready_at` | Conditional | string or null | When the items became ready for pickup, in RFC3339 format. `ready_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1ready_at). |
| `timezone` | Conditional | string or null | Timezone used to display the pickup window. Uses an IANA time zone name. `timezone`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1timezone). |
| `vehicle_description` | Conditional | string or null | Buyer vehicle description used for curbside handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `vehicle_description`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1vehicle_description). |
| `window_end_at` | Conditional | string or null | End of the promised pickup window, in RFC3339 format. `window_end_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1window_end_at). |
| `window_start_at` | Conditional | string or null | Start of the promised pickup window, in RFC3339 format. `window_start_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1pickup_details-variant-1window_start_at). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1

anyOf PickupFulfillmentDetailsPreviousAttributes.

- Optional: `address`, `curbside_instructions`, `customer_arrived_at`, `instructions`, `location_name`, `picked_up_at`, `pickup_due_at`, `pickup_mode`, `pickup_window_duration_seconds`, `prep_time_duration_seconds`, `ready_at`, `timezone`, `vehicle_description`, `window_end_at`, `window_start_at`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 2

anyOf variant 2.

- Undeclared: `address`, `curbside_instructions`, `customer_arrived_at`, `instructions`, `location_name`, `picked_up_at`, `pickup_due_at`, `pickup_mode`, `pickup_window_duration_seconds`, `prep_time_duration_seconds`, `ready_at`, `timezone`, `vehicle_description`, `window_end_at`, `window_start_at`.
- Value shape: null. Pickup window, pickup mode, and handoff times for a pickup fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.address

Address where the buyer collects the order.

Field definitions: [shared fields](#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.address variant 1

anyOf AddressPreviousAttributes.

- Optional: `city`, `country`, `line1`, `line2`, `postal_code`, `state`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.address variant 2

anyOf variant 2.

- Undeclared: `city`, `country`, `line1`, `line2`, `postal_code`, `state`.
- Value shape: null. Address where the buyer collects the order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.address variant 1.city

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.city](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1city).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.address variant 1.country

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.country](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1country).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.address variant 1.line1

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line1](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1line1).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.address variant 1.line2

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line2](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1line2).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.address variant 1.postal_code

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.postal_code](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1postal_code).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.address variant 1.state

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.state](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1state).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.curbside_instructions

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.curbside_instructions variant 1

anyOf variant 1: Instructions specific to curbside handoff..

- Value shape: string. Instructions specific to curbside handoff. Instructions specific to curbside handoff. maxLength: `2048`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.curbside_instructions variant 2

anyOf variant 2.

- Value shape: null. Instructions specific to curbside handoff. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.customer_arrived_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.customer_arrived_at variant 1

anyOf variant 1: Buyer-reported arrival time for curbside or counter pickup..

- Value shape: string. Buyer-reported arrival time for curbside or counter pickup. Buyer-reported arrival time for curbside or counter pickup. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.customer_arrived_at variant 2

anyOf variant 2.

- Value shape: null. Buyer-reported arrival time for curbside or counter pickup. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.instructions

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.instructions variant 1

anyOf variant 1: Pickup instructions for the buyer, such as where to go on arrival..

- Value shape: string. Pickup instructions for the buyer, such as where to go on arrival. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.instructions variant 2

anyOf variant 2.

- Value shape: null. Pickup instructions for the buyer, such as where to go on arrival. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.location_name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.location_name variant 1

anyOf variant 1: Name of the store or place where the buyer collects the order..

- Value shape: string. Name of the store or place where the buyer collects the order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.location_name variant 2

anyOf variant 2.

- Value shape: null. Name of the store or place where the buyer collects the order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.picked_up_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.picked_up_at variant 1

anyOf variant 1: When the recipient collected the items, in RFC3339 format..

- Value shape: string. When the recipient collected the items, in RFC3339 format. When the recipient collected the items, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.picked_up_at variant 2

anyOf variant 2.

- Value shape: null. When the recipient collected the items, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.pickup_due_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.pickup_due_at variant 1

anyOf variant 1: Time by which the buyer should collect the order. Passing it does not change status or emit an event automatically; the merchant decides how to follow up..

- Value shape: string. Time by which the buyer should collect the order. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. Time by which the buyer should collect the order. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.pickup_due_at variant 2

anyOf variant 2.

- Value shape: null. Time by which the buyer should collect the order. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.pickup_mode

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.pickup_mode variant 1

anyOf variant 1: How the buyer collects the items, such as in store or curbside..

- Value shape: string. How the buyer collects the items, such as in store or curbside. Values: `"in_store"`, `"curbside"`, `"locker"`, `"other"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.pickup_mode variant 2

anyOf variant 2.

- Value shape: null. How the buyer collects the items, such as in store or curbside. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.pickup_window_duration_seconds

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.pickup_window_duration_seconds variant 1

anyOf variant 1: Width of the promised pickup window, from 0 to 86400 seconds..

- Value shape: integer. Width of the promised pickup window, from 0 to 86400 seconds. Width of the promised pickup window, from 0 to 86400 seconds. Format: `int64`. minimum: `0`. maximum: `86400`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.pickup_window_duration_seconds variant 2

anyOf variant 2.

- Value shape: null. Width of the promised pickup window, from 0 to 86400 seconds. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.prep_time_duration_seconds

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.prep_time_duration_seconds variant 1

anyOf variant 1: Expected preparation time for restaurant and made-to-order pickup, from 0 to 86400 seconds..

- Value shape: integer. Expected preparation time for restaurant and made-to-order pickup, from 0 to 86400 seconds. Expected preparation time for restaurant and made-to-order pickup, from 0 to 86400 seconds. Format: `int64`. minimum: `0`. maximum: `86400`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.prep_time_duration_seconds variant 2

anyOf variant 2.

- Value shape: null. Expected preparation time for restaurant and made-to-order pickup, from 0 to 86400 seconds. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.ready_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.ready_at variant 1

anyOf variant 1: When the items became ready for pickup, in RFC3339 format..

- Value shape: string. When the items became ready for pickup, in RFC3339 format. When the items became ready for pickup, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.ready_at variant 2

anyOf variant 2.

- Value shape: null. When the items became ready for pickup, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.timezone

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.timezone variant 1

anyOf variant 1: Timezone used to display the pickup window. Uses an IANA time zone name..

- Value shape: string. Timezone used to display the pickup window. Uses an IANA time zone name. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.timezone variant 2

anyOf variant 2.

- Value shape: null. Timezone used to display the pickup window. Uses an IANA time zone name. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.vehicle_description

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.vehicle_description variant 1

anyOf variant 1: Buyer vehicle description used for curbside handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified..

- Value shape: string. Buyer vehicle description used for curbside handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. Buyer vehicle description used for curbside handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. maxLength: `500`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.vehicle_description variant 2

anyOf variant 2.

- Value shape: null. Buyer vehicle description used for curbside handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.window_end_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.window_end_at variant 1

anyOf variant 1: End of the promised pickup window, in RFC3339 format..

- Value shape: string. End of the promised pickup window, in RFC3339 format. End of the promised pickup window, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.window_end_at variant 2

anyOf variant 2.

- Value shape: null. End of the promised pickup window, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.window_start_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.window_start_at variant 1

anyOf variant 1: Start of the promised pickup window, in RFC3339 format..

- Value shape: string. Start of the promised pickup window, in RFC3339 format. Start of the promised pickup window, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.pickup_details variant 1.window_start_at variant 2

anyOf variant 2.

- Value shape: null. Start of the promised pickup window, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.scheduled_start_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.scheduled_start_at variant 1

anyOf variant 1: Derived start of the service schedule or pickup, local delivery, or shipment window. Null when no schedule is booked, including digital fulfillments. Details remain the authoritative schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last descending. Sorting by due_at compares this same value with nulls last ascending and first descending. Ties use fulfillment_id in the same direction..

- Value shape: string. Derived start of the service schedule or pickup, local delivery, or shipment window. Null when no schedule is booked, including digital fulfillments. Details remain the authoritative schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last descending. Sorting by due_at compares this same value with nulls last ascending and first descending. Ties use fulfillment_id in the same direction. Derived start of the service schedule or pickup, local delivery, or shipment window. Null when no schedule is booked, including digital fulfillments. Details remain the authoritative schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last descending. Sorting by due_at compares this same value with nulls last ascending and first descending. Ties use fulfillment_id in the same direction. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.scheduled_start_at variant 2

anyOf variant 2.

- Value shape: null. Derived start of the service schedule or pickup, local delivery, or shipment window. Null when no schedule is booked, including digital fulfillments. Details remain the authoritative schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last descending. Sorting by due_at compares this same value with nulls last ascending and first descending. Ties use fulfillment_id in the same direction. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details

Schedule and completion details for a service fulfillment.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `completed_at` | Conditional | string or null | When the service was completed, in RFC3339 format. `completed_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1service_details-variant-1completed_at). |
| `notes` | Conditional | string or null | Additional instructions or notes for performing the service. `notes`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1service_details-variant-1notes). |
| `scheduled_end_at` | Conditional | string or null | Scheduled end of the service, in RFC3339 format. `scheduled_end_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1service_details-variant-1scheduled_end_at). |
| `scheduled_start_at` | Conditional | string or null | Scheduled start of the service, in RFC3339 format. `scheduled_start_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1service_details-variant-1scheduled_start_at). |
| `timezone` | Conditional | string or null | Timezone used to display the service appointment. Uses an IANA time zone name. `timezone`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1service_details-variant-1timezone). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1

anyOf ServiceFulfillmentDetailsPreviousAttributes.

- Optional: `completed_at`, `notes`, `scheduled_end_at`, `scheduled_start_at`, `timezone`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 2

anyOf variant 2.

- Undeclared: `completed_at`, `notes`, `scheduled_end_at`, `scheduled_start_at`, `timezone`.
- Value shape: null. Schedule and completion details for a service fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.completed_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.completed_at variant 1

anyOf variant 1: When the service was completed, in RFC3339 format..

- Value shape: string. When the service was completed, in RFC3339 format. When the service was completed, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.completed_at variant 2

anyOf variant 2.

- Value shape: null. When the service was completed, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.notes

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.notes variant 1

anyOf variant 1: Additional instructions or notes for performing the service..

- Value shape: string. Additional instructions or notes for performing the service. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.notes variant 2

anyOf variant 2.

- Value shape: null. Additional instructions or notes for performing the service. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.scheduled_end_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.scheduled_end_at variant 1

anyOf variant 1: Scheduled end of the service, in RFC3339 format..

- Value shape: string. Scheduled end of the service, in RFC3339 format. Scheduled end of the service, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.scheduled_end_at variant 2

anyOf variant 2.

- Value shape: null. Scheduled end of the service, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.scheduled_start_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.scheduled_start_at variant 1

anyOf variant 1: Scheduled start of the service, in RFC3339 format..

- Value shape: string. Scheduled start of the service, in RFC3339 format. Scheduled start of the service, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.scheduled_start_at variant 2

anyOf variant 2.

- Value shape: null. Scheduled start of the service, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.timezone

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.timezone variant 1

anyOf variant 1: Timezone used to display the service appointment. Uses an IANA time zone name..

- Value shape: string. Timezone used to display the service appointment. Uses an IANA time zone name. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.service_details variant 1.timezone variant 2

anyOf variant 2.

- Value shape: null. Timezone used to display the service appointment. Uses an IANA time zone name. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details

Shipping schedule and ship time for a shipment fulfillment. Present only on shipment fulfillments with at least one value.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `shipped_at` | Conditional | string or null | When the shipment was handed to the carrier. `shipped_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipment_details-variant-1shipped_at). |
| `timezone` | Conditional | string or null | IANA zone the shipping window was entered in, used for display. window_start_at and window_end_at are absolute timestamps, so this does not change the window. `timezone`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipment_details-variant-1timezone). |
| `window_end_at` | Conditional | string or null | End of the scheduled shipping window. `window_end_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipment_details-variant-1window_end_at). |
| `window_start_at` | Conditional | string or null | Start of the scheduled shipping window. `window_start_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipment_details-variant-1window_start_at). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1

anyOf ShipmentFulfillmentDetailsPreviousAttributes.

- Optional: `shipped_at`, `timezone`, `window_end_at`, `window_start_at`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 2

anyOf variant 2.

- Undeclared: `shipped_at`, `timezone`, `window_end_at`, `window_start_at`.
- Value shape: null. Shipping schedule and ship time for a shipment fulfillment. Present only on shipment fulfillments with at least one value. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.shipped_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.shipped_at variant 1

anyOf variant 1: When the shipment was handed to the carrier..

- Value shape: string. When the shipment was handed to the carrier. When the shipment was handed to the carrier. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.shipped_at variant 2

anyOf variant 2.

- Value shape: null. When the shipment was handed to the carrier. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.timezone

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.timezone variant 1

anyOf variant 1: IANA zone the shipping window was entered in, used for display. window_start_at and window_end_at are absolute timestamps, so this does not change the window..

- Value shape: string. IANA zone the shipping window was entered in, used for display. window_start_at and window_end_at are absolute timestamps, so this does not change the window. IANA zone the shipping window was entered in, used for display. window_start_at and window_end_at are absolute timestamps, so this does not change the window. maxLength: `255`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.timezone variant 2

anyOf variant 2.

- Value shape: null. IANA zone the shipping window was entered in, used for display. window_start_at and window_end_at are absolute timestamps, so this does not change the window. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.window_end_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.window_end_at variant 1

anyOf variant 1: End of the scheduled shipping window..

- Value shape: string. End of the scheduled shipping window. End of the scheduled shipping window. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.window_end_at variant 2

anyOf variant 2.

- Value shape: null. End of the scheduled shipping window. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.window_start_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.window_start_at variant 1

anyOf variant 1: Start of the scheduled shipping window..

- Value shape: string. Start of the scheduled shipping window. Start of the scheduled shipping window. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipment_details variant 1.window_start_at variant 2

anyOf variant 2.

- Value shape: null. Start of the scheduled shipping window. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1

anyOf variant 1: Shipments associated with this fulfillment..

- Value shape: Array of [ExpandedShipmentSummaryPreviousAttributes](../models/ExpandedShipmentSummaryPreviousAttributes.md#expandedshipmentsummarypreviousattributes). Shipments associated with this fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 2

anyOf variant 2.

- Value shape: null. Shipments associated with this fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Optional | string or null | When the shipment was created, in RFC3339 format. `created_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1created_at). |
| `delivered_at` | Optional | string or null | When the shipment was delivered, in RFC3339 format. `delivered_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1delivered_at). |
| `direction` | Optional | string or null | Whether the shipment sends items to the buyer or returns items to the merchant. Values: `"outbound"`, `"return"`. `direction`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1direction). |
| `fulfillment_id` | Optional | string or null | Fulfillment associated with this shipment. `fulfillment_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1fulfillment_id). |
| `handed_off_at` | Optional | string or null | When the carrier accepted the shipment, in RFC3339 format. `handed_off_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1handed_off_at). |
| `package_count` | Optional | integer or null | Total number of packages attached to the shipment, including voided packages. `package_count`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1package_count). |
| `return_id` | Optional | string or null | ID of the Return this shipment sends back. Present only on return shipments. `return_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1return_id). |
| `shipment_id` | Optional | string or null | Stable identifier of the expanded shipment. `shipment_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1shipment_id). |
| `shipped_at` | Optional | string or null | When the shipment was shipped, in RFC3339 format. `shipped_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1shipped_at). |
| `status` | Optional | string or null | Read-only shipment state. - `created`: The shipment leg exists but has not been packed or handed off. - `packed`: The shipment leg is packed and awaiting carrier handoff. - `shipped`: The shipment leg was handed to the carrier. - `in_transit`: The carrier is moving the shipment through its network. - `out_for_delivery`: The shipment is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The shipment was returned toward or to its origin. - `voided`: The shipment was voided and will not continue through delivery. Values: `"created"`, `"packed"`, `"shipped"`, `"in_transit"`, `"out_for_delivery"`, `"delivered"`, `"delivery_attempted"`, `"exception"`, `"returned"`, `"voided"`. `status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1status). |
| `supported_actions` | Optional | Array of string or null | Lifecycle actions Flint accepts now, independent of permissions. Contains void while the shipment and its fulfillment permit voiding. Always present with merchant credentials. Items values: `"void"`. `supported_actions`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1supported_actions). |
| `updated_at` | Optional | string or null | When the shipment was last updated, in RFC3339 format. `updated_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1shipments-variant-1-fields-1updated_at). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.created_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.created_at variant 1

anyOf variant 1: When the shipment was created, in RFC3339 format..

- Value shape: string. When the shipment was created, in RFC3339 format. When the shipment was created, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.created_at variant 2

anyOf variant 2.

- Value shape: null. When the shipment was created, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.delivered_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.delivered_at variant 1

anyOf variant 1: When the shipment was delivered, in RFC3339 format..

- Value shape: string. When the shipment was delivered, in RFC3339 format. When the shipment was delivered, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.delivered_at variant 2

anyOf variant 2.

- Value shape: null. When the shipment was delivered, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.direction

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.direction variant 1

anyOf variant 1: Whether the shipment sends items to the buyer or returns items to the merchant..

- Value shape: string. Whether the shipment sends items to the buyer or returns items to the merchant. Values: `"outbound"`, `"return"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.direction variant 2

anyOf variant 2.

- Value shape: null. Whether the shipment sends items to the buyer or returns items to the merchant. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.fulfillment_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.fulfillment_id variant 1

anyOf variant 1: Fulfillment associated with this shipment..

- Value shape: string. Fulfillment associated with this shipment. Fulfillment associated with this shipment. Example: `"ful_01KEZF7C00F24WVSTTWR1FQX5T"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.fulfillment_id variant 2

anyOf variant 2.

- Value shape: null. Fulfillment associated with this shipment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.handed_off_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.handed_off_at variant 1

anyOf variant 1: When the carrier accepted the shipment, in RFC3339 format..

- Value shape: string. When the carrier accepted the shipment, in RFC3339 format. When the carrier accepted the shipment, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.handed_off_at variant 2

anyOf variant 2.

- Value shape: null. When the carrier accepted the shipment, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.package_count

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.package_count variant 1

anyOf variant 1: Total number of packages attached to the shipment, including voided packages..

- Value shape: integer. Total number of packages attached to the shipment, including voided packages. Total number of packages attached to the shipment, including voided packages. Format: `int32`. minimum: `0`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.package_count variant 2

anyOf variant 2.

- Value shape: null. Total number of packages attached to the shipment, including voided packages. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.return_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.return_id variant 1

anyOf variant 1: ID of the Return this shipment sends back. Present only on return shipments..

- Value shape: string. ID of the Return this shipment sends back. Present only on return shipments. ID of the Return this shipment sends back. Present only on return shipments. Example: `"ret_01KEZF7C00PG93650ZKVQNGF7X"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.return_id variant 2

anyOf variant 2.

- Value shape: null. ID of the Return this shipment sends back. Present only on return shipments. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.shipment_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.shipment_id variant 1

anyOf variant 1: Stable identifier of the expanded shipment..

- Value shape: string. Stable identifier of the expanded shipment. Stable identifier of the expanded shipment. Example: `"shp_01KEZF7C00Q2AFXWXHMCDR3F68"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.shipment_id variant 2

anyOf variant 2.

- Value shape: null. Stable identifier of the expanded shipment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.shipped_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.shipped_at variant 1

anyOf variant 1: When the shipment was shipped, in RFC3339 format..

- Value shape: string. When the shipment was shipped, in RFC3339 format. When the shipment was shipped, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.shipped_at variant 2

anyOf variant 2.

- Value shape: null. When the shipment was shipped, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.status variant 1

anyOf variant 1: Read-only shipment state.
- `created`: The shipment leg exists but has not been packed or handed off.
- `packed`: The shipment leg is packed and awaiting carrier handoff.
- `shipped`: The shipment leg was handed to the carrier.
- `in_transit`: The carrier is moving the shipment through its network.
- `out_for_delivery`: The shipment is on its final delivery route.
- `delivered`: The carrier reported successful delivery.
- `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery.
- `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue.
- `returned`: The shipment was returned toward or to its origin.
- `voided`: The shipment was voided and will not continue through delivery..

- Value shape: string. Read-only shipment state. - `created`: The shipment leg exists but has not been packed or handed off. - `packed`: The shipment leg is packed and awaiting carrier handoff. - `shipped`: The shipment leg was handed to the carrier. - `in_transit`: The carrier is moving the shipment through its network. - `out_for_delivery`: The shipment is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The shipment was returned toward or to its origin. - `voided`: The shipment was voided and will not continue through delivery. Values: `"created"`, `"packed"`, `"shipped"`, `"in_transit"`, `"out_for_delivery"`, `"delivered"`, `"delivery_attempted"`, `"exception"`, `"returned"`, `"voided"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.status variant 2

anyOf variant 2.

- Value shape: null. Read-only shipment state. - `created`: The shipment leg exists but has not been packed or handed off. - `packed`: The shipment leg is packed and awaiting carrier handoff. - `shipped`: The shipment leg was handed to the carrier. - `in_transit`: The carrier is moving the shipment through its network. - `out_for_delivery`: The shipment is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The shipment was returned toward or to its origin. - `voided`: The shipment was voided and will not continue through delivery. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.supported_actions

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts now, independent of permissions. Contains void while the shipment and its fulfillment permit voiding. Always present with merchant credentials..

- Value shape: Array of string. Lifecycle actions Flint accepts now, independent of permissions. Contains void while the shipment and its fulfillment permit voiding. Always present with merchant credentials. Items values: `"void"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts now, independent of permissions. Contains void while the shipment and its fulfillment permit voiding. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.updated_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.updated_at variant 1

anyOf variant 1: When the shipment was last updated, in RFC3339 format..

- Value shape: string. When the shipment was last updated, in RFC3339 format. When the shipment was last updated, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.shipments variant 1.[] fields 1.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the shipment was last updated, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.status variant 1

anyOf variant 1: Current fulfillment lifecycle status. Read supported_actions for available transitions.
- `pending`: Work has not started and has not been accepted. Approval may be required before work can begin.
- `accepted`: The provider accepted the fulfillment; work has not started.
- `on_hold`: Work is paused. Release the hold to restore active_hold.previous_status, or use a supported forward action.
- `in_progress`: Work has started and is not yet ready or complete.
- `ready`: The fulfillment is ready for pickup, handoff, or completion.
- `completed`: All fulfillment work completed successfully.
- `canceled`: The fulfillment was intentionally canceled and will not continue.
- `failed`: The fulfillment could not be completed. Resolve the recorded reason before creating replacement work.
- `scheduled`: The fulfillment is scheduled for its recorded service or pickup window.
- `preparing`: Warehouse or provider preparation is underway.
- `picked`: The assigned items have been picked.
- `packed`: The assigned items have been packed.
- `dispatched`: The fulfillment left its origin for delivery or handoff.
- `no_show`: A service appointment was missed. Read outcome for the recorded reason..

- Value shape: string. Current fulfillment lifecycle status. Read supported_actions for available transitions. - `pending`: Work has not started and has not been accepted. Approval may be required before work can begin. - `accepted`: The provider accepted the fulfillment; work has not started. - `on_hold`: Work is paused. Release the hold to restore active_hold.previous_status, or use a supported forward action. - `in_progress`: Work has started and is not yet ready or complete. - `ready`: The fulfillment is ready for pickup, handoff, or completion. - `completed`: All fulfillment work completed successfully. - `canceled`: The fulfillment was intentionally canceled and will not continue. - `failed`: The fulfillment could not be completed. Resolve the recorded reason before creating replacement work. - `scheduled`: The fulfillment is scheduled for its recorded service or pickup window. - `preparing`: Warehouse or provider preparation is underway. - `picked`: The assigned items have been picked. - `packed`: The assigned items have been packed. - `dispatched`: The fulfillment left its origin for delivery or handoff. - `no_show`: A service appointment was missed. Read outcome for the recorded reason. Values: `"pending"`, `"accepted"`, `"on_hold"`, `"in_progress"`, `"ready"`, `"completed"`, `"canceled"`, `"failed"`, `"scheduled"`, `"preparing"`, `"picked"`, `"packed"`, `"dispatched"`, `"no_show"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.status variant 2

anyOf variant 2.

- Value shape: null. Current fulfillment lifecycle status. Read supported_actions for available transitions. - `pending`: Work has not started and has not been accepted. Approval may be required before work can begin. - `accepted`: The provider accepted the fulfillment; work has not started. - `on_hold`: Work is paused. Release the hold to restore active_hold.previous_status, or use a supported forward action. - `in_progress`: Work has started and is not yet ready or complete. - `ready`: The fulfillment is ready for pickup, handoff, or completion. - `completed`: All fulfillment work completed successfully. - `canceled`: The fulfillment was intentionally canceled and will not continue. - `failed`: The fulfillment could not be completed. Resolve the recorded reason before creating replacement work. - `scheduled`: The fulfillment is scheduled for its recorded service or pickup window. - `preparing`: Warehouse or provider preparation is underway. - `picked`: The assigned items have been picked. - `packed`: The assigned items have been packed. - `dispatched`: The fulfillment left its origin for delivery or handoff. - `no_show`: A service appointment was missed. Read outcome for the recorded reason. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.supported_actions

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.supported_actions variant 1

anyOf variant 1: Read-only lifecycle actions accepted now, based on the fulfillment, its order payment status, holds, and shipment progress. Empty when none are available. Values name the verb route with hyphens replaced by underscores. Always present with merchant credentials..

- Value shape: Array of string. Read-only lifecycle actions accepted now, based on the fulfillment, its order payment status, holds, and shipment progress. Empty when none are available. Values name the verb route with hyphens replaced by underscores. Always present with merchant credentials. Items values: `"accept"`, `"cancel"`, `"complete"`, `"dispatch"`, `"fail"`, `"hold"`, `"mark_no_show"`, `"mark_packed"`, `"mark_picked"`, `"mark_preparing"`, `"mark_ready"`, `"release_hold"`, `"schedule"`, `"start"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Read-only lifecycle actions accepted now, based on the fulfillment, its order payment status, holds, and shipment progress. Empty when none are available. Values name the verb route with hyphens replaced by underscores. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.terminal_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.terminal_at variant 1

anyOf variant 1: When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This records the state transition; completed_at records completion evidence supplied for the fulfillment..

- Value shape: string. When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This records the state transition; completed_at records completion evidence supplied for the fulfillment. When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This records the state transition; completed_at records completion evidence supplied for the fulfillment. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.terminal_at variant 2

anyOf variant 2.

- Value shape: null. When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This records the state transition; completed_at records completion evidence supplied for the fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.type variant 1

anyOf variant 1: How the items are delivered: shipment, pickup, local delivery, digital delivery, or service..

- Value shape: string. How the items are delivered: shipment, pickup, local delivery, digital delivery, or service. Values: `"shipment"`, `"pickup"`, `"local_delivery"`, `"digital"`, `"service"`, `"handover"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.type variant 2

anyOf variant 2.

- Value shape: null. How the items are delivered: shipment, pickup, local delivery, digital delivery, or service. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.updated_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.updated_at variant 1

anyOf variant 1: When the fulfillment was last updated, in RFC3339 format..

- Value shape: string. When the fulfillment was last updated, in RFC3339 format. When the fulfillment was last updated, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the fulfillment was last updated, in RFC3339 format. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.version

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.version variant 1

anyOf variant 1: Monotonic fulfillment version for expected_version checks..

- Value shape: integer. Monotonic fulfillment version for expected_version checks. Monotonic fulfillment version for expected_version checks. Format: `uint64`. minimum: `1`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.version variant 2

anyOf variant 2.

- Value shape: null. Monotonic fulfillment version for expected_version checks. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1

anyOf variant 1: The gift card redemptions applied to the order's payments..

- Value shape: Array of [OrderGiftCardSettlementPreviousAttributes](../models/OrderGiftCardSettlementPreviousAttributes.md#ordergiftcardsettlementpreviousattributes). The gift card redemptions applied to the order's payments. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 2

anyOf variant 2.

- Value shape: null. The gift card redemptions applied to the order's payments. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The amount the redemption paid toward the order, not counting the tip. |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `gift_card_id` | Optional | string or null | ID of the gift card the redemption spent. `gift_card_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_card_settlements-variant-1-fields-1gift_card_id). |
| `gift_card_redemption_id` | Optional | string or null | ID of the redemption that posted the spend. `gift_card_redemption_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_card_settlements-variant-1-fields-1gift_card_redemption_id). |
| `last4` | Optional | string or null | Last four characters of the code that paid. It stays the same if the gift card's code is later replaced. `last4`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesgift_card_settlements-variant-1-fields-1last4). |
| `tip_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The part of the redemption that paid a tip. |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1.[] fields 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1.[] fields 1.gift_card_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1.[] fields 1.gift_card_id variant 1

anyOf variant 1: ID of the gift card the redemption spent..

- Value shape: string. ID of the gift card the redemption spent. ID of the gift card the redemption spent. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1.[] fields 1.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the gift card the redemption spent. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1.[] fields 1.gift_card_redemption_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1.[] fields 1.gift_card_redemption_id variant 1

anyOf variant 1: ID of the redemption that posted the spend..

- Value shape: string. ID of the redemption that posted the spend. ID of the redemption that posted the spend. Example: `"gcr_01KEZF7C002YD2G2J734RRZTWT"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1.[] fields 1.gift_card_redemption_id variant 2

anyOf variant 2.

- Value shape: null. ID of the redemption that posted the spend. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1.[] fields 1.last4

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1.[] fields 1.last4 variant 1

anyOf variant 1: Last four characters of the code that paid. It stays the same if the gift card's code is later replaced..

- Value shape: string. Last four characters of the code that paid. It stays the same if the gift card's code is later replaced. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_settlements variant 1.[] fields 1.last4 variant 2

anyOf variant 2.

- Value shape: null. Last four characters of the code that paid. It stays the same if the gift card's code is later replaced. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_tender_enabled

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_tender_enabled variant 1

anyOf variant 1: Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts..

- Value shape: boolean. Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_card_tender_enabled variant 2

anyOf variant 2.

- Value shape: null. Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_cards

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_cards variant 1

anyOf variant 1: Gift cards available to pay the order, with each card's available balance..

- Value shape: Array of [OrderGiftCardSelectionPreviousAttributes](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributes). Gift cards available to pay the order, with each card's available balance. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_cards variant 2

anyOf variant 2.

- Value shape: null. Gift cards available to pay the order, with each card's available balance. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.gift_cards variant 1.[] fields 1

Field definitions: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.available_store_credit variant 1.[] fields 1](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesavailable_store_credit-variant-1-fields-1).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.governing_delivery_selection_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.governing_delivery_selection_id variant 1

anyOf variant 1: ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection..

- Value shape: string. ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.governing_delivery_selection_id variant 2

anyOf variant 2.

- Value shape: null. ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover

How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location_id` | Conditional | string or null | Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. `location_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover-variant-1location_id), [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover-variant-3location_id). |
| `timezone` | Conditional | string or null | IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC. `timezone`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover-variant-1timezone). |
| `type` | Conditional | (string or null) | Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`, `"pickup"`. `type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover-variant-1type), [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover-variant-2type). |
| `window_end_at` | Conditional | string or null | End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later. `window_end_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover-variant-1window_end_at). |
| `window_start_at` | Conditional | string or null | Promised pickup time, as an RFC 3339 timestamp. Past times are accepted. `window_start_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover-variant-1window_start_at). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1: `type` = `"carry_out"`

anyOf variant 1: How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover.; anyOf OrderHandoverPreviousAttributes; anyOf OrderHandoverCarryOutPreviousAttributes.

- Optional: `location_id`, `timezone`, `type`, `window_end_at`, `window_start_at`.
- Constraints for `type`: Values: `"carry_out"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 2: `type` = `"pickup"`

anyOf variant 1: How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover.; anyOf OrderHandoverPreviousAttributes; anyOf OrderHandoverPickupPreviousAttributes.

- Optional: `location_id`, `timezone`, `type`, `window_end_at`, `window_start_at`.
- Constraints for `type`: Values: `"pickup"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 3

anyOf variant 1: How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover.; anyOf variant 2.

- Optional: `location_id`.
- Undeclared: `timezone`, `type`, `window_end_at`, `window_start_at`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 4

anyOf variant 2.

- Undeclared: `location_id`, `timezone`, `type`, `window_end_at`, `window_start_at`.
- Value shape: null. How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.location_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.location_id variant 1

anyOf variant 1: Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location..

- Value shape: string. Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.location_id variant 2

anyOf variant 2.

- Value shape: null. Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.timezone

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.timezone variant 1

anyOf variant 1: IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC..

- Value shape: string. IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC. IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC. minLength: `1`. maxLength: `255`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.timezone variant 2

anyOf variant 2.

- Value shape: null. IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.type variant 1

anyOf group 1 variant 1: Selects whether goods are handed over at payment or held for pickup..

- Value shape: string. Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`, `"pickup"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. Selects whether goods are handed over at payment or held for pickup. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.type variant 3

anyOf group 2 variant 1: Selects whether goods are handed over at payment or held for pickup..

- Value shape: string. Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.window_end_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.window_end_at variant 1

anyOf variant 1: End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later..

- Value shape: string. End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later. End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.window_end_at variant 2

anyOf variant 2.

- Value shape: null. End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.window_start_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.window_start_at variant 1

anyOf variant 1: Promised pickup time, as an RFC 3339 timestamp. Past times are accepted..

- Value shape: string. Promised pickup time, as an RFC 3339 timestamp. Past times are accepted. Promised pickup time, as an RFC 3339 timestamp. Past times are accepted. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.window_start_at variant 2

anyOf variant 2.

- Value shape: null. Promised pickup time, as an RFC 3339 timestamp. Past times are accepted. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 2.location_id

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.location_id](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover-variant-1location_id).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 2.timezone

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.timezone](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover-variant-1timezone).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 2.type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 2.type variant 1

anyOf group 1 variant 1: Selects whether goods are handed over at payment or held for pickup..

- Value shape: string. Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`, `"pickup"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 2.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. Selects whether goods are handed over at payment or held for pickup. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 2.type variant 3

anyOf group 2 variant 1: Selects whether goods are handed over at payment or held for pickup..

- Value shape: string. Selects whether goods are handed over at payment or held for pickup. Values: `"pickup"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 2.window_end_at

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.window_end_at](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover-variant-1window_end_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 2.window_start_at

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 1.window_start_at](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributeshandover-variant-1window_start_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 3.location_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 3.location_id variant 1

anyOf variant 1: Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location..

- Value shape: string. Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.handover variant 3.location_id variant 2

anyOf variant 2.

- Value shape: null. Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.has_unshipped_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.has_unshipped_quantity variant 1

anyOf variant 1: Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status..

- Value shape: boolean. Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.has_unshipped_quantity variant 2

anyOf variant 2.

- Value shape: null. Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.internal_note

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.internal_note variant 1

anyOf variant 1: A note for your team. Buyer reads leave it out..

- Value shape: string. A note for your team. Buyer reads leave it out. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.internal_note variant 2

anyOf variant 2.

- Value shape: null. A note for your team. Buyer reads leave it out. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_exception_reason

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_exception_reason variant 1

anyOf variant 1: Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added..

- Value shape: string. Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added. Values: `"inventory_deduction_failed"`, `"inventory_handoff_failed"`, `"auto_refund_required"`, `"auto_refund_failed"`, `"policy_resolution_failed"`, `"other"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_exception_reason variant 2

anyOf variant 2.

- Value shape: null. Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_exception_resolution_message

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_exception_resolution_message variant 1

anyOf variant 1: The merchant note supplied when resolving the inventory exception. It is not shown to the buyer..

- Value shape: string. The merchant note supplied when resolving the inventory exception. It is not shown to the buyer. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_exception_resolution_message variant 2

anyOf variant 2.

- Value shape: null. The merchant note supplied when resolving the inventory exception. It is not shown to the buyer. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_exception_status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_exception_status variant 1

anyOf variant 1: Whether an inventory problem after payment needs attention..

- Value shape: string. Whether an inventory problem after payment needs attention. Values: `"paid_inventory_failed"`, `"resolved"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_exception_status variant 2

anyOf variant 2.

- Value shape: null. Whether an inventory problem after payment needs attention. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_reservation_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_reservation_id variant 1

anyOf variant 1: The reservation holding stock for this order, when one exists..

- Value shape: string. The reservation holding stock for this order, when one exists. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_reservation_id variant 2

anyOf variant 2.

- Value shape: null. The reservation holding stock for this order, when one exists. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source

Where this order's tracked demand is routed. Required before an order containing tracked variants can hold stock.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `inventory_allocation_policy_id` | Conditional | string or null | ID of the allocation policy that routes demand. `inventory_allocation_policy_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source-variant-1inventory_allocation_policy_id). |
| `inventory_allocation_policy_revision_id` | Conditional | string or null | ID of the allocation policy revision that routes demand. `inventory_allocation_policy_revision_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source-variant-1inventory_allocation_policy_revision_id). |
| `location_id` | Conditional | string or null | ID of the fixed Location that serves all demand. `location_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source-variant-1location_id). |
| `type` | Conditional | string or null | How Flint routes demand to Locations. Values: `"fixed_location"`, `"policy"`, `"policy_revision"`. `type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source-variant-1type). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1

anyOf InventoryRoutingSourcePreviousAttributes.

- Optional: `inventory_allocation_policy_id`, `inventory_allocation_policy_revision_id`, `location_id`, `type`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 2

anyOf variant 2.

- Undeclared: `inventory_allocation_policy_id`, `inventory_allocation_policy_revision_id`, `location_id`, `type`.
- Value shape: null. Where this order's tracked demand is routed. Required before an order containing tracked variants can hold stock. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.inventory_allocation_policy_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.inventory_allocation_policy_id variant 1

anyOf variant 1: ID of the allocation policy that routes demand..

- Value shape: string. ID of the allocation policy that routes demand. ID of the allocation policy that routes demand. Example: `"invp_01KEZF7C0076BZX855WAGC5SQK"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.inventory_allocation_policy_id variant 2

anyOf variant 2.

- Value shape: null. ID of the allocation policy that routes demand. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.inventory_allocation_policy_revision_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.inventory_allocation_policy_revision_id variant 1

anyOf variant 1: ID of the allocation policy revision that routes demand..

- Value shape: string. ID of the allocation policy revision that routes demand. ID of the allocation policy revision that routes demand. Example: `"invpv_01KEZF7C00JSFTTBKC1JY614JJ"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.inventory_allocation_policy_revision_id variant 2

anyOf variant 2.

- Value shape: null. ID of the allocation policy revision that routes demand. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.location_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.location_id variant 1

anyOf variant 1: ID of the fixed Location that serves all demand..

- Value shape: string. ID of the fixed Location that serves all demand. ID of the fixed Location that serves all demand. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.location_id variant 2

anyOf variant 2.

- Value shape: null. ID of the fixed Location that serves all demand. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.type variant 1

anyOf variant 1: How Flint routes demand to Locations..

- Value shape: string. How Flint routes demand to Locations. Values: `"fixed_location"`, `"policy"`, `"policy_revision"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.type variant 2

anyOf variant 2.

- Value shape: null. How Flint routes demand to Locations. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.invoice_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.invoice_id variant 1

anyOf variant 1: The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available..

- Value shape: string. The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.invoice_id variant 2

anyOf variant 2.

- Value shape: null. The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.is_on_payment_terms

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.is_on_payment_terms](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1is_on_payment_terms).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1

anyOf variant 1: Items the order sells, each with its pricing, tax, and fulfillment quantities..

- Value shape: Array of [WebhookSnapshotOrderLineItemPreviousAttributes](../models/WebhookSnapshotOrderLineItemPreviousAttributes.md#webhooksnapshotorderlineitempreviousattributes). Items the order sells, each with its pricing, tax, and fulfillment quantities. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 2

anyOf variant 2.

- Value shape: null. Items the order sells, each with its pricing, tax, and fulfillment quantities. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `backordered_quantity` | Optional | integer or null | Tracked line units waiting for stock. Always 0 when none are backordered. Whole-number quantity; fractional quantities are not supported. `backordered_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1backordered_quantity). |
| `base_subtotal_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Unit price multiplied by quantity, before modifiers, discounts, and tax. |
| `bundle_components` | Optional | Array of [BundleComponentPreviousAttributes](../models/BundleComponentPreviousAttributes.md#bundlecomponentpreviousattributes) or null | Components fixed when the bundle line was added. The line takes their shared taxability and tax category; all component variants must share both stored values. An unset category equals only another unset category. `bundle_components`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components). |
| `bundle_id` | Optional | string or null | ID of the bundle the line was sold from. `bundle_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1bundle_id). |
| `catalog_pricing` | Optional | [CatalogPricingPreviousAttributes](../models/CatalogPricingPreviousAttributes.md#catalogpricingpreviousattributes) or null | Price source and applied quantity break frozen for a catalog variant line. Omitted for older lines, custom lines, and bundles. `catalog_pricing`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1catalog_pricing). |
| `categories` | Optional | Array of [CategoryReferencePreviousAttributes](../models/CategoryReferencePreviousAttributes.md#categoryreferencepreviousattributes) or null | Catalog categories of the item. `categories`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1categories). |
| `description` | Optional | string or null | Description of the item as sold. `description`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1description). |
| `digital_delivery_url` | Optional | string or null | The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link. `digital_delivery_url`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1digital_delivery_url). |
| `discount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Discount value allocated to this line item. |
| `expected_ship_date` | Optional | string or null | Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted. `expected_ship_date`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1expected_ship_date). |
| `fulfillment_quantities` | Optional | Array of [OrderLineItemFulfillmentQuantitiesPreviousAttributes](../models/OrderLineItemFulfillmentQuantitiesPreviousAttributes.md#orderlineitemfulfillmentquantitiespreviousattributes) or null | Current quantities for each required fulfillment obligation: one entry for a single item or one per bundle component that requires fulfillment. Quantities use line units for single items and component units for bundles. required_quantity equals unassigned_quantity + assigned_quantity + fulfilled_quantity + canceled_quantity + failed_quantity + removed_quantity. Omitted when the line needs no fulfillment or the order's obligations cannot be computed, including older lines without recorded requirements. `fulfillment_quantities`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities). |
| `fulfillment_requirements` | Optional | [OrderLineItemFulfillmentRequirementsPreviousAttributes](../models/OrderLineItemFulfillmentRequirementsPreviousAttributes.md#orderlineitemfulfillmentrequirementspreviousattributes) or null | Fulfillment requirements fixed when the line item was created. direct describes a single item; components describes each bundle component. Omitted for older line items without recorded requirements. |
| `gift_card_purchase` | Optional | [GiftCardPurchaseSnapshotPreviousAttributes](../models/GiftCardPurchaseSnapshotPreviousAttributes.md#giftcardpurchasesnapshotpreviousattributes) or null | Gift card details for a gift card purchase line. |
| `image` | Optional | [ImagePreviousAttributes](../models/ImagePreviousAttributes.md#imagepreviousattributes) or null | Image of the item as sold. |
| `inventory_snapshot` | Optional | [LineItemInventorySnapshotPreviousAttributes](../models/LineItemInventorySnapshotPreviousAttributes.md#lineiteminventorysnapshotpreviousattributes) or null | Whether the line tracks inventory, and the inventory demands fixed when the line was added. `null` when no inventory snapshot was recorded for the line. |
| `license_key_quantity` | Optional | integer or null | Number of license keys promised by this line. The count is a whole number because fractional quantities are not supported. A variant that issues keys contributes one key per unit. For a bundle line, multiply the line quantity by each key-issuing component's quantity and add the results. Includes keys for a subscription started by this line. Renewal lines report 0. Refunds do not reduce this count. Keys arrive asynchronously after payment, so they may not exist yet when order.paid arrives. `license_key_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1license_key_quantity). |
| `metadata` | Optional | Map of string or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata). |
| `modifier_total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Sum of the line item's modifier totals. |
| `modifiers` | Optional | Array of [OrderLineItemModifierPreviousAttributes](../models/OrderLineItemModifierPreviousAttributes.md#orderlineitemmodifierpreviousattributes) or null | Modifiers selected on the line, with their prices. `modifiers`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1modifiers). |
| `name` | Optional | string or null | Name of the item as sold. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1name). |
| `order_edit_id` | Optional | string or null | The edit that added this line. Null when the line was not added by an order edit. `order_edit_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1order_edit_id). |
| `order_id` | Optional | string or null | Order that owns this record or its referenced line item and charge. `order_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1order_id). |
| `order_line_item_id` | Optional | string or null | Unique identifier for this order line item, prefixed `li_`. `order_line_item_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1order_line_item_id). |
| `payment_link_line_item_key` | Optional | string or null | The `key` of the payment link line item this line was created from. Match order lines to the link's line items with it instead of by name. Flint sets it when checkout starts and it never changes; metadata updates don't affect it. `null` when the line didn't come from a payment link line item: the order didn't come from a payment link, the line was added to the order later, or the line came from a subscription plan through a subscription signup link. `payment_link_line_item_key`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1payment_link_line_item_key). |
| `product_id` | Optional | string or null | ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product. `product_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1product_id). |
| `product_type` | Optional | string or null | Product classification frozen on this line. Null when the line is unclassified. Custom lines accept physical, digital, service, or fee; catalog lines use the product's type when added. Unclassified non-goods lines keep ACH debit unavailable. Issued invoices retain their frozen classification; void and reissue to change it. Values: `"physical"`, `"service"`, `"fee"`, `"digital"`, `"gift_card"`, `null`. `product_type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1product_type). |
| `purchased_gift_cards` | Optional | Array of [PurchasedGiftCardPreviousAttributes](../models/PurchasedGiftCardPreviousAttributes.md#purchasedgiftcardpreviousattributes) or null | Masked card identities for fully funded units of this purchase line. Partial consideration does not issue a card. `purchased_gift_cards`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1purchased_gift_cards). |
| `quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity). |
| `refundable` | Optional | [OrderLineItemRefundablePreviousAttributes](../models/OrderLineItemRefundablePreviousAttributes.md#orderlineitemrefundablepreviousattributes) or null | Remaining quantity and components for an ID-only line refund target. Accounts for original-tender capacity, reversals, accepted refunds, and whole-value edit reservations, including credit transferred to added lines and pending or retryable failed edit refunds. All values are zero when exhausted. Refund eligibility is checked again on submission. |
| `refunded_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount of this line already refunded. |
| `refunded_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `refunded_quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity). |
| `release_date` | Optional | string or null | Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted. `release_date`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1release_date). |
| `removed_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Whole line units removed by paid-order edits. For bundles, each removed line unit removes all of its component units. The original quantity and pricing remain the sale record; refunds are tracked separately. `removed_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1removed_quantity). |
| `selected_options` | Optional | Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes) or null | Variant options selected for the item, such as size and color. `selected_options`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options). |
| `sku` | Optional | string or null | SKU of the item as sold. `sku`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1sku). |
| `subscription` | Optional | [SubscribedLinePreviousAttributes](../models/SubscribedLinePreviousAttributes.md#subscribedlinepreviousattributes) or null | Recurring offer and cadence frozen for this line at signup. `subscription`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription). |
| `subscription_id` | Optional | string or null | Subscription created for this line after the order is paid. `subscription_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription_id). |
| `subscription_offer` | Optional | [OrderLineSubscriptionOfferSummaryPreviousAttributes](../models/OrderLineSubscriptionOfferSummaryPreviousAttributes.md#orderlinesubscriptionoffersummarypreviousattributes) or null | Applicable active offer for a one-time line, or the offer terms frozen for a subscribed line. `subscription_offer`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription_offer). |
| `subtotal_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Base subtotal plus modifier total, before discounts and tax. |
| `tax` | Optional | [OrderCalculatedLineItemTaxPreviousAttributes](../models/OrderCalculatedLineItemTaxPreviousAttributes.md#ordercalculatedlineitemtaxpreviousattributes) or null | How tax was calculated for this line item. |
| `tax_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Tax calculated for this line item, including any tax already included in its price. |
| `total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Subtotal minus discounts, plus tax that is not already included in the price. |
| `type` | Optional | string or null | Whether the line was sold from a catalog variant, a bundle, or a custom item. Values: `"variant"`, `"bundle"`, `"custom"`. `type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1type). |
| `unit_dimensions` | Optional | [DimensionsPreviousAttributes](../models/DimensionsPreviousAttributes.md#dimensionspreviousattributes) or null | Dimensions of one unit fixed when the line was created. Omitted when unknown and for bundle lines. |
| `unit_price_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Price of one unit before modifiers, discounts, and tax. |
| `unit_weight` | Optional | [WeightPreviousAttributes](../models/WeightPreviousAttributes.md#weightpreviousattributes) or null | Weight of one unit fixed when the line was created. Omitted when unknown and for bundle lines. |
| `variant_id` | Optional | string or null | ID of the catalog variant the item was sold from. `variant_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1variant_id). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.backordered_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.backordered_quantity variant 1

anyOf variant 1: Tracked line units waiting for stock. Always 0 when none are backordered. Whole-number quantity; fractional quantities are not supported..

- Value shape: integer. Tracked line units waiting for stock. Always 0 when none are backordered. Whole-number quantity; fractional quantities are not supported. Tracked line units waiting for stock. Always 0 when none are backordered. Whole-number quantity; fractional quantities are not supported. Format: `int64`. minimum: `0`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.backordered_quantity variant 2

anyOf variant 2.

- Value shape: null. Tracked line units waiting for stock. Always 0 when none are backordered. Whole-number quantity; fractional quantities are not supported. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1

anyOf variant 1: Components fixed when the bundle line was added. The line takes their shared taxability and tax category; all component variants must share both stored values. An unset category equals only another unset category..

- Value shape: Array of [BundleComponentPreviousAttributes](../models/BundleComponentPreviousAttributes.md#bundlecomponentpreviousattributes). Components fixed when the bundle line was added. The line takes their shared taxability and tax category; all component variants must share both stored values. An unset category equals only another unset category. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 2

anyOf variant 2.

- Value shape: null. Components fixed when the bundle line was added. The line takes their shared taxability and tax category; all component variants must share both stored values. An unset category equals only another unset category. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_component_id` | Optional | string or null | Stable identifier of this component within its bundle. `bundle_component_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1bundle_component_id). |
| `delivery_configuration_reason` | Optional | string or null | Reason the component's delivery configuration needs attention. Values: `"delivery_profile_missing"`, `"delivery_profile_inactive"`. `delivery_configuration_reason`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1delivery_configuration_reason). |
| `delivery_configuration_status` | Optional | string or null | Whether the component's delivery configuration is ready, needs attention, or does not apply. Values: `"configured"`, `"action_required"`, `"not_applicable"`. `delivery_configuration_status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1delivery_configuration_status). |
| `delivery_profile_id` | Optional | string or null | Delivery profile used for this component, including any component override. `delivery_profile_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1delivery_profile_id). |
| `position` | Optional | integer or null | Display order among the bundle's components, starting at zero. `position`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1position). |
| `product_id` | Optional | string or null | Identifier of the product the component's variant belongs to. `product_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1product_id). |
| `quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1quantity). |
| `variant` | Optional | [BundleComponentVariantSummaryPreviousAttributes](../models/BundleComponentVariantSummaryPreviousAttributes.md#bundlecomponentvariantsummarypreviousattributes) or null | Summary of the component's variant and its selected options. `variant`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant). |
| `variant_id` | Optional | string or null | Identifier of the product variant included in the bundle. `variant_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant_id). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.bundle_component_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.bundle_component_id variant 1

anyOf variant 1: Stable identifier of this component within its bundle..

- Value shape: string. Stable identifier of this component within its bundle. Stable identifier of this component within its bundle. Example: `"bunc_01KEZF7C00CQASEZGAPEANTGD1"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.bundle_component_id variant 2

anyOf variant 2.

- Value shape: null. Stable identifier of this component within its bundle. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.delivery_configuration_reason

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.delivery_configuration_reason variant 1

anyOf variant 1: Reason the component's delivery configuration needs attention..

- Value shape: string. Reason the component's delivery configuration needs attention. Values: `"delivery_profile_missing"`, `"delivery_profile_inactive"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.delivery_configuration_reason variant 2

anyOf variant 2.

- Value shape: null. Reason the component's delivery configuration needs attention. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.delivery_configuration_status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.delivery_configuration_status variant 1

anyOf variant 1: Whether the component's delivery configuration is ready, needs attention, or does not apply..

- Value shape: string. Whether the component's delivery configuration is ready, needs attention, or does not apply. Values: `"configured"`, `"action_required"`, `"not_applicable"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.delivery_configuration_status variant 2

anyOf variant 2.

- Value shape: null. Whether the component's delivery configuration is ready, needs attention, or does not apply. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.delivery_profile_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.delivery_profile_id variant 1

anyOf variant 1: Delivery profile used for this component, including any component override..

- Value shape: string. Delivery profile used for this component, including any component override. Delivery profile used for this component, including any component override. Example: `"dprof_01KEZF7C0020J13FQYNY9854R0"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.delivery_profile_id variant 2

anyOf variant 2.

- Value shape: null. Delivery profile used for this component, including any component override. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.position

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.position variant 1

anyOf variant 1: Display order among the bundle's components, starting at zero..

- Value shape: integer. Display order among the bundle's components, starting at zero. Display order among the bundle's components, starting at zero. Format: `int32`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.position variant 2

anyOf variant 2.

- Value shape: null. Display order among the bundle's components, starting at zero. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.product_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.product_id variant 1

anyOf variant 1: Identifier of the product the component's variant belongs to..

- Value shape: string. Identifier of the product the component's variant belongs to. Identifier of the product the component's variant belongs to. Example: `"prod_01KEZF7C00BVSHCNWVH528HB66"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.product_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the product the component's variant belongs to. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.quantity variant 1

anyOf variant 1: Whole-number quantity; fractional quantities are not supported..

- Value shape: integer. Whole-number quantity; fractional quantities are not supported. Whole-number quantity; fractional quantities are not supported. Format: `int32`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.quantity variant 2

anyOf variant 2.

- Value shape: null. Whole-number quantity; fractional quantities are not supported. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant

Summary of the component's variant and its selected options.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `is_available_for_sale` | Conditional | boolean or null | Whether the component's variant and its product are both active. `is_available_for_sale`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1is_available_for_sale). |
| `name` | Conditional | string or null | Name of the component's variant, when set. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1name). |
| `product_id` | Conditional | string or null | Identifier of the product this component variant belongs to. `product_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1product_id). |
| `product_name` | Conditional | string or null | Name of the product the variant belongs to. `product_name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1product_name). |
| `selected_options` | Conditional | Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes) or null | Option names and values selected by the component's variant. `selected_options`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1selected_options). |
| `sku` | Conditional | string or null | Stock keeping unit assigned to the component's variant, when set. `sku`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1sku). |
| `variant_id` | Conditional | string or null | Identifier of the product variant included in the component. `variant_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1variant-variant-1variant_id). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1

anyOf BundleComponentVariantSummaryPreviousAttributes.

- Optional: `is_available_for_sale`, `name`, `product_id`, `product_name`, `selected_options`, `sku`, `variant_id`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 2

anyOf variant 2.

- Undeclared: `is_available_for_sale`, `name`, `product_id`, `product_name`, `selected_options`, `sku`, `variant_id`.
- Value shape: null. Summary of the component's variant and its selected options. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.is_available_for_sale

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.is_available_for_sale variant 1

anyOf variant 1: Whether the component's variant and its product are both active..

- Value shape: boolean. Whether the component's variant and its product are both active. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.is_available_for_sale variant 2

anyOf variant 2.

- Value shape: null. Whether the component's variant and its product are both active. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.name variant 1

anyOf variant 1: Name of the component's variant, when set..

- Value shape: string. Name of the component's variant, when set. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.name variant 2

anyOf variant 2.

- Value shape: null. Name of the component's variant, when set. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.product_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.product_id variant 1

anyOf variant 1: Identifier of the product this component variant belongs to..

- Value shape: string. Identifier of the product this component variant belongs to. Identifier of the product this component variant belongs to. Example: `"prod_01KEZF7C00BVSHCNWVH528HB66"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.product_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the product this component variant belongs to. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.product_name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.product_name variant 1

anyOf variant 1: Name of the product the variant belongs to..

- Value shape: string. Name of the product the variant belongs to. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.product_name variant 2

anyOf variant 2.

- Value shape: null. Name of the product the variant belongs to. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.selected_options

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.selected_options variant 1

anyOf variant 1: Option names and values selected by the component's variant..

- Value shape: Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes). Option names and values selected by the component's variant. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.selected_options variant 2

anyOf variant 2.

- Value shape: null. Option names and values selected by the component's variant. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.selected_options variant 1.[] fields 1

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.sku

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.sku variant 1

anyOf variant 1: Stock keeping unit assigned to the component's variant, when set..

- Value shape: string. Stock keeping unit assigned to the component's variant, when set. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.sku variant 2

anyOf variant 2.

- Value shape: null. Stock keeping unit assigned to the component's variant, when set. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.variant_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.variant_id variant 1

anyOf variant 1: Identifier of the product variant included in the component..

- Value shape: string. Identifier of the product variant included in the component. Identifier of the product variant included in the component. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant variant 1.variant_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the product variant included in the component. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant_id variant 1

anyOf variant 1: Identifier of the product variant included in the bundle..

- Value shape: string. Identifier of the product variant included in the bundle. Identifier of the product variant included in the bundle. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.variant_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the product variant included in the bundle. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.bundle_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1bundle_id).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing

Price source and applied quantity break frozen for a catalog variant line. Omitted for older lines, custom lines, and bundles.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `minimum_quantity` | Conditional | integer or null | Minimum quantity of the applied break. Null when the base price applies. `minimum_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1catalog_pricing-variant-1minimum_quantity). |
| `price_list_id` | Conditional | string or null | Price list providing the selected schedule. Null when the variant's default schedule applies. `price_list_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1catalog_pricing-variant-1price_list_id). |
| `source` | Conditional | string or null | Source of the selected schedule. New source values may be added. Values: `"variant"`, `"price_list"`. `source`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1catalog_pricing-variant-1source). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1

anyOf CatalogPricingPreviousAttributes.

- Optional: `minimum_quantity`, `price_list_id`, `source`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 2

anyOf variant 2.

- Undeclared: `minimum_quantity`, `price_list_id`, `source`.
- Value shape: null. Price source and applied quantity break frozen for a catalog variant line. Omitted for older lines, custom lines, and bundles. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1.minimum_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1.minimum_quantity variant 1

anyOf variant 1: Minimum quantity of the applied break. Null when the base price applies..

- Value shape: integer. Minimum quantity of the applied break. Null when the base price applies. Minimum quantity of the applied break. Null when the base price applies. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1.minimum_quantity variant 2

anyOf variant 2.

- Value shape: null. Minimum quantity of the applied break. Null when the base price applies. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1.price_list_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1.price_list_id variant 1

anyOf variant 1: Price list providing the selected schedule. Null when the variant's default schedule applies..

- Value shape: string. Price list providing the selected schedule. Null when the variant's default schedule applies. Price list providing the selected schedule. Null when the variant's default schedule applies. Example: `"prl_01KEZF7C00EH39P59GN3XMGS2Q"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1.price_list_id variant 2

anyOf variant 2.

- Value shape: null. Price list providing the selected schedule. Null when the variant's default schedule applies. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1.source

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1.source variant 1

anyOf variant 1: Source of the selected schedule. New source values may be added..

- Value shape: string. Source of the selected schedule. New source values may be added. Values: `"variant"`, `"price_list"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.catalog_pricing variant 1.source variant 2

anyOf variant 2.

- Value shape: null. Source of the selected schedule. New source values may be added. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.categories

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1categories).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.description

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.description variant 1

anyOf variant 1: Description of the item as sold..

- Value shape: string. Description of the item as sold. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.description variant 2

anyOf variant 2.

- Value shape: null. Description of the item as sold. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.digital_delivery_url

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.digital_delivery_url variant 1

anyOf variant 1: The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link..

- Value shape: string. The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link. The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link. Format: `uri`. maxLength: `2048`. Example: `"https://downloads.example.com/guide.pdf"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.digital_delivery_url variant 2

anyOf variant 2.

- Value shape: null. The variant's digital delivery link when this line was created. Merchant credentials always receive it. Checkout and Account order reads receive it once the order is paid in full. It is null before then, after the line or order is fully refunded, or if a lost dispute leaves the order underpaid. Buyer mutation replays return null. Null when the line was sold without a link. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.expected_ship_date

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.expected_ship_date variant 1

anyOf variant 1: Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted..

- Value shape: string. Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted. Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted. Format: `date`. Example: `"2026-08-02"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.expected_ship_date variant 2

anyOf variant 2.

- Value shape: null. Expected calendar ship date in YYYY-MM-DD format, shown once a delivery or payment hold exists. Null when no hold exists yet, or when neither a future copied release_date nor the inventory item supplies an applicable date. A future copied release_date takes precedence even when physical stock covers every unit; otherwise the inventory item's expected ship date applies only to backordered units when it is today or later in the merchant's timezone. Past item dates are omitted and never frozen. The estimate may change before payment and freezes at settlement. Thereafter only a paid-line PATCH changes or clears it; allocation preserves it. Null or past dates add no delay. Earlier fulfillment is permitted. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1

anyOf variant 1: Current quantities for each required fulfillment obligation: one entry for a single item or one per bundle component that requires fulfillment. Quantities use line units for single items and component units for bundles. required_quantity equals unassigned_quantity + assigned_quantity + fulfilled_quantity + canceled_quantity + failed_quantity + removed_quantity. Omitted when the line needs no fulfillment or the order's obligations cannot be computed, including older lines without recorded requirements..

- Value shape: Array of [OrderLineItemFulfillmentQuantitiesPreviousAttributes](../models/OrderLineItemFulfillmentQuantitiesPreviousAttributes.md#orderlineitemfulfillmentquantitiespreviousattributes). Current quantities for each required fulfillment obligation: one entry for a single item or one per bundle component that requires fulfillment. Quantities use line units for single items and component units for bundles. required_quantity equals unassigned_quantity + assigned_quantity + fulfilled_quantity + canceled_quantity + failed_quantity + removed_quantity. Omitted when the line needs no fulfillment or the order's obligations cannot be computed, including older lines without recorded requirements. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 2

anyOf variant 2.

- Value shape: null. Current quantities for each required fulfillment obligation: one entry for a single item or one per bundle component that requires fulfillment. Quantities use line units for single items and component units for bundles. required_quantity equals unassigned_quantity + assigned_quantity + fulfilled_quantity + canceled_quantity + failed_quantity + removed_quantity. Omitted when the line needs no fulfillment or the order's obligations cannot be computed, including older lines without recorded requirements. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `assigned_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity owned by a non-terminal fulfillment, including a fulfillment on hold. `assigned_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1assigned_quantity). |
| `bundle_component_id` | Optional | string or null | ID of the bundle component these quantities describe. `null` when the line isn't a bundle component. `bundle_component_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1bundle_component_id). |
| `canceled_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity owned by canceled or no_show fulfillments. `canceled_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1canceled_quantity). |
| `failed_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity owned by failed fulfillments that kept their quantity. When a failed fulfillment releases quantity, its unrefunded units become unassigned again. `failed_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1failed_quantity). |
| `fulfilled_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity owned by completed fulfillments. `fulfilled_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1fulfilled_quantity). |
| `removed_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity removed by paid-order edits, in line units for a single item or component units for a bundle component. Removed units cannot be assigned to a fulfillment. `removed_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1removed_quantity). |
| `required_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity requiring fulfillment, in line units for a single item or component units for a bundle component. Excludes units refunded before handoff and includes units removed by paid-order edits. Equals the sum of the other six quantity fields. `required_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1required_quantity). |
| `unassigned_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Required quantity still available for assignment to a fulfillment, in any resolution mode. Includes unrefunded units released by a failed fulfillment. Units reserved by pending_order_edit_id's edit can't be assigned until that edit ends. `unassigned_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1unassigned_quantity). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.assigned_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.assigned_quantity variant 1

anyOf variant 1: Whole-number quantity; fractional quantities are not supported. Quantity owned by a non-terminal fulfillment, including a fulfillment on hold..

- Value shape: integer. Whole-number quantity; fractional quantities are not supported. Quantity owned by a non-terminal fulfillment, including a fulfillment on hold. Whole-number quantity; fractional quantities are not supported. Quantity owned by a non-terminal fulfillment, including a fulfillment on hold. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.assigned_quantity variant 2

anyOf variant 2.

- Value shape: null. Whole-number quantity; fractional quantities are not supported. Quantity owned by a non-terminal fulfillment, including a fulfillment on hold. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.bundle_component_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.bundle_component_id variant 1

anyOf variant 1: ID of the bundle component these quantities describe. `null` when the line isn't a bundle component..

- Value shape: string. ID of the bundle component these quantities describe. `null` when the line isn't a bundle component. ID of the bundle component these quantities describe. `null` when the line isn't a bundle component. Example: `"bunc_01KEZF7C00CQASEZGAPEANTGD1"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.bundle_component_id variant 2

anyOf variant 2.

- Value shape: null. ID of the bundle component these quantities describe. `null` when the line isn't a bundle component. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.canceled_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.canceled_quantity variant 1

anyOf variant 1: Whole-number quantity; fractional quantities are not supported. Quantity owned by canceled or no_show fulfillments..

- Value shape: integer. Whole-number quantity; fractional quantities are not supported. Quantity owned by canceled or no_show fulfillments. Whole-number quantity; fractional quantities are not supported. Quantity owned by canceled or no_show fulfillments. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.canceled_quantity variant 2

anyOf variant 2.

- Value shape: null. Whole-number quantity; fractional quantities are not supported. Quantity owned by canceled or no_show fulfillments. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.failed_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.failed_quantity variant 1

anyOf variant 1: Whole-number quantity; fractional quantities are not supported. Quantity owned by failed fulfillments that kept their quantity. When a failed fulfillment releases quantity, its unrefunded units become unassigned again..

- Value shape: integer. Whole-number quantity; fractional quantities are not supported. Quantity owned by failed fulfillments that kept their quantity. When a failed fulfillment releases quantity, its unrefunded units become unassigned again. Whole-number quantity; fractional quantities are not supported. Quantity owned by failed fulfillments that kept their quantity. When a failed fulfillment releases quantity, its unrefunded units become unassigned again. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.failed_quantity variant 2

anyOf variant 2.

- Value shape: null. Whole-number quantity; fractional quantities are not supported. Quantity owned by failed fulfillments that kept their quantity. When a failed fulfillment releases quantity, its unrefunded units become unassigned again. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.fulfilled_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.fulfilled_quantity variant 1

anyOf variant 1: Whole-number quantity; fractional quantities are not supported. Quantity owned by completed fulfillments..

- Value shape: integer. Whole-number quantity; fractional quantities are not supported. Quantity owned by completed fulfillments. Whole-number quantity; fractional quantities are not supported. Quantity owned by completed fulfillments. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.fulfilled_quantity variant 2

anyOf variant 2.

- Value shape: null. Whole-number quantity; fractional quantities are not supported. Quantity owned by completed fulfillments. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.removed_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.removed_quantity variant 1

anyOf variant 1: Whole-number quantity; fractional quantities are not supported. Quantity removed by paid-order edits, in line units for a single item or component units for a bundle component. Removed units cannot be assigned to a fulfillment..

- Value shape: integer. Whole-number quantity; fractional quantities are not supported. Quantity removed by paid-order edits, in line units for a single item or component units for a bundle component. Removed units cannot be assigned to a fulfillment. Whole-number quantity; fractional quantities are not supported. Quantity removed by paid-order edits, in line units for a single item or component units for a bundle component. Removed units cannot be assigned to a fulfillment. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.removed_quantity variant 2

anyOf variant 2.

- Value shape: null. Whole-number quantity; fractional quantities are not supported. Quantity removed by paid-order edits, in line units for a single item or component units for a bundle component. Removed units cannot be assigned to a fulfillment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.required_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.required_quantity variant 1

anyOf variant 1: Whole-number quantity; fractional quantities are not supported. Quantity requiring fulfillment, in line units for a single item or component units for a bundle component. Excludes units refunded before handoff and includes units removed by paid-order edits. Equals the sum of the other six quantity fields..

- Value shape: integer. Whole-number quantity; fractional quantities are not supported. Quantity requiring fulfillment, in line units for a single item or component units for a bundle component. Excludes units refunded before handoff and includes units removed by paid-order edits. Equals the sum of the other six quantity fields. Whole-number quantity; fractional quantities are not supported. Quantity requiring fulfillment, in line units for a single item or component units for a bundle component. Excludes units refunded before handoff and includes units removed by paid-order edits. Equals the sum of the other six quantity fields. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.required_quantity variant 2

anyOf variant 2.

- Value shape: null. Whole-number quantity; fractional quantities are not supported. Quantity requiring fulfillment, in line units for a single item or component units for a bundle component. Excludes units refunded before handoff and includes units removed by paid-order edits. Equals the sum of the other six quantity fields. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.unassigned_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.unassigned_quantity variant 1

anyOf variant 1: Whole-number quantity; fractional quantities are not supported. Required quantity still available for assignment to a fulfillment, in any resolution mode. Includes unrefunded units released by a failed fulfillment. Units reserved by pending_order_edit_id's edit can't be assigned until that edit ends..

- Value shape: integer. Whole-number quantity; fractional quantities are not supported. Required quantity still available for assignment to a fulfillment, in any resolution mode. Includes unrefunded units released by a failed fulfillment. Units reserved by pending_order_edit_id's edit can't be assigned until that edit ends. Whole-number quantity; fractional quantities are not supported. Required quantity still available for assignment to a fulfillment, in any resolution mode. Includes unrefunded units released by a failed fulfillment. Units reserved by pending_order_edit_id's edit can't be assigned until that edit ends. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.unassigned_quantity variant 2

anyOf variant 2.

- Value shape: null. Whole-number quantity; fractional quantities are not supported. Required quantity still available for assignment to a fulfillment, in any resolution mode. Includes unrefunded units released by a failed fulfillment. Units reserved by pending_order_edit_id's edit can't be assigned until that edit ends. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.license_key_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.license_key_quantity variant 1

anyOf variant 1: Number of license keys promised by this line. The count is a whole number because fractional quantities are not supported. A variant that issues keys contributes one key per unit. For a bundle line, multiply the line quantity by each key-issuing component's quantity and add the results. Includes keys for a subscription started by this line. Renewal lines report 0. Refunds do not reduce this count. Keys arrive asynchronously after payment, so they may not exist yet when order.paid arrives..

- Value shape: integer. Number of license keys promised by this line. The count is a whole number because fractional quantities are not supported. A variant that issues keys contributes one key per unit. For a bundle line, multiply the line quantity by each key-issuing component's quantity and add the results. Includes keys for a subscription started by this line. Renewal lines report 0. Refunds do not reduce this count. Keys arrive asynchronously after payment, so they may not exist yet when order.paid arrives. Number of license keys promised by this line. The count is a whole number because fractional quantities are not supported. A variant that issues keys contributes one key per unit. For a bundle line, multiply the line quantity by each key-issuing component's quantity and add the results. Includes keys for a subscription started by this line. Renewal lines report 0. Refunds do not reduce this count. Keys arrive asynchronously after payment, so they may not exist yet when order.paid arrives. Format: `int64`. minimum: `0`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.license_key_quantity variant 2

anyOf variant 2.

- Value shape: null. Number of license keys promised by this line. The count is a whole number because fractional quantities are not supported. A variant that issues keys contributes one key per unit. For a bundle line, multiply the line quantity by each key-issuing component's quantity and add the results. Includes keys for a subscription started by this line. Renewal lines report 0. Refunds do not reduce this count. Keys arrive asynchronously after payment, so they may not exist yet when order.paid arrives. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.metadata

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.modifiers

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.modifiers variant 1

anyOf variant 1: Modifiers selected on the line, with their prices..

- Value shape: Array of [OrderLineItemModifierPreviousAttributes](../models/OrderLineItemModifierPreviousAttributes.md#orderlineitemmodifierpreviousattributes). Modifiers selected on the line, with their prices. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.modifiers variant 2

anyOf variant 2.

- Value shape: null. Modifiers selected on the line, with their prices. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1

Field definitions: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.name variant 1

anyOf variant 1: Name of the item as sold..

- Value shape: string. Name of the item as sold. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.name variant 2

anyOf variant 2.

- Value shape: null. Name of the item as sold. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.order_edit_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.order_edit_id variant 1

anyOf variant 1: The edit that added this line. Null when the line was not added by an order edit..

- Value shape: string. The edit that added this line. Null when the line was not added by an order edit. The edit that added this line. Null when the line was not added by an order edit. Example: `"oed_01KEZF7C00A6BQ4TBGWFDJ944A"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.order_edit_id variant 2

anyOf variant 2.

- Value shape: null. The edit that added this line. Null when the line was not added by an order edit. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.order_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.order_id variant 1

anyOf variant 1: Order that owns this record or its referenced line item and charge..

- Value shape: string. Order that owns this record or its referenced line item and charge. Order that owns this record or its referenced line item and charge. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. Order that owns this record or its referenced line item and charge. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.order_line_item_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.order_line_item_id variant 1

anyOf variant 1: Unique identifier for this order line item, prefixed `li_`..

- Value shape: string. Unique identifier for this order line item, prefixed `li_`. Unique identifier for this order line item, prefixed `li_`. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.order_line_item_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this order line item, prefixed `li_`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.payment_link_line_item_key

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.payment_link_line_item_key variant 1

anyOf variant 1: The `key` of the payment link line item this line was created from. Match order lines to the link's line items with it instead of by name. Flint sets it when checkout starts and it never changes; metadata updates don't affect it. `null` when the line didn't come from a payment link line item: the order didn't come from a payment link, the line was added to the order later, or the line came from a subscription plan through a subscription signup link..

- Value shape: string. The `key` of the payment link line item this line was created from. Match order lines to the link's line items with it instead of by name. Flint sets it when checkout starts and it never changes; metadata updates don't affect it. `null` when the line didn't come from a payment link line item: the order didn't come from a payment link, the line was added to the order later, or the line came from a subscription plan through a subscription signup link. The `key` of the payment link line item this line was created from. Match order lines to the link's line items with it instead of by name. Flint sets it when checkout starts and it never changes; metadata updates don't affect it. `null` when the line didn't come from a payment link line item: the order didn't come from a payment link, the line was added to the order later, or the line came from a subscription plan through a subscription signup link. minLength: `1`. maxLength: `100`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.payment_link_line_item_key variant 2

anyOf variant 2.

- Value shape: null. The `key` of the payment link line item this line was created from. Match order lines to the link's line items with it instead of by name. Flint sets it when checkout starts and it never changes; metadata updates don't affect it. `null` when the line didn't come from a payment link line item: the order didn't come from a payment link, the line was added to the order later, or the line came from a subscription plan through a subscription signup link. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.product_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.product_id variant 1

anyOf variant 1: ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product..

- Value shape: string. ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product. ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product. Example: `"prod_01KEZF7C00BVSHCNWVH528HB66"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.product_id variant 2

anyOf variant 2.

- Value shape: null. ID of the catalog product the item was sold from. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.product_type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.product_type variant 1

anyOf variant 1: Product classification frozen on this line. Null when the line is unclassified. Custom lines accept physical, digital, service, or fee; catalog lines use the product's type when added. Unclassified non-goods lines keep ACH debit unavailable. Issued invoices retain their frozen classification; void and reissue to change it..

- Value shape: string. Product classification frozen on this line. Null when the line is unclassified. Custom lines accept physical, digital, service, or fee; catalog lines use the product's type when added. Unclassified non-goods lines keep ACH debit unavailable. Issued invoices retain their frozen classification; void and reissue to change it. Values: `"physical"`, `"service"`, `"fee"`, `"digital"`, `"gift_card"`, `null`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.product_type variant 2

anyOf variant 2.

- Value shape: null. Product classification frozen on this line. Null when the line is unclassified. Custom lines accept physical, digital, service, or fee; catalog lines use the product's type when added. Unclassified non-goods lines keep ACH debit unavailable. Issued invoices retain their frozen classification; void and reissue to change it. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1

anyOf variant 1: Masked card identities for fully funded units of this purchase line. Partial consideration does not issue a card..

- Value shape: Array of [PurchasedGiftCardPreviousAttributes](../models/PurchasedGiftCardPreviousAttributes.md#purchasedgiftcardpreviousattributes). Masked card identities for fully funded units of this purchase line. Partial consideration does not issue a card. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 2

anyOf variant 2.

- Value shape: null. Masked card identities for fully funded units of this purchase line. Partial consideration does not issue a card. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `gift_card_id` | Optional | string or null | ID of the gift card issued for the purchased unit. `gift_card_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1purchased_gift_cards-variant-1-fields-1gift_card_id). |
| `last4` | Optional | string or null | Last four characters of the card's current code. `last4`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1gift_card_redemptions-variant-1-fields-1last4). |
| `original_gift_card_id` | Optional | string or null | ID of the card that this card replaces. Set when restoring reversed value needed a replacement card. `original_gift_card_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1purchased_gift_cards-variant-1-fields-1original_gift_card_id). |
| `restoration_reason` | Optional | string or null | What restored the reversed value onto a replacement card. Values: `"manual_recollection"`, `"processor_recollection"`. `restoration_reason`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1purchased_gift_cards-variant-1-fields-1restoration_reason). |
| `unit_ordinal` | Optional | integer or null | Which unit of the line item's quantity this card was issued for, starting at 1. `unit_ordinal`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1purchased_gift_cards-variant-1-fields-1unit_ordinal). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.gift_card_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.gift_card_id variant 1

anyOf variant 1: ID of the gift card issued for the purchased unit..

- Value shape: string. ID of the gift card issued for the purchased unit. ID of the gift card issued for the purchased unit. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the gift card issued for the purchased unit. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.last4

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1.last4](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1gift_card_redemptions-variant-1-fields-1last4).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.original_gift_card_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.original_gift_card_id variant 1

anyOf variant 1: ID of the card that this card replaces. Set when restoring reversed value needed a replacement card..

- Value shape: string. ID of the card that this card replaces. Set when restoring reversed value needed a replacement card. ID of the card that this card replaces. Set when restoring reversed value needed a replacement card. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.original_gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the card that this card replaces. Set when restoring reversed value needed a replacement card. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.restoration_reason

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.restoration_reason variant 1

anyOf variant 1: What restored the reversed value onto a replacement card..

- Value shape: string. What restored the reversed value onto a replacement card. Values: `"manual_recollection"`, `"processor_recollection"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.restoration_reason variant 2

anyOf variant 2.

- Value shape: null. What restored the reversed value onto a replacement card. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.unit_ordinal

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.unit_ordinal variant 1

anyOf variant 1: Which unit of the line item's quantity this card was issued for, starting at 1..

- Value shape: integer. Which unit of the line item's quantity this card was issued for, starting at 1. Which unit of the line item's quantity this card was issued for, starting at 1. Format: `int64`. minimum: `1`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.purchased_gift_cards variant 1.[] fields 1.unit_ordinal variant 2

anyOf variant 2.

- Value shape: null. Which unit of the line item's quantity this card was issued for, starting at 1. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.quantity

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.refunded_quantity

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.release_date

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.release_date variant 1

anyOf variant 1: Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted..

- Value shape: string. Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted. Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted. Format: `date`. Example: `"2026-08-02"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.release_date variant 2

anyOf variant 2.

- Value shape: null. Future release date copied when the line was created, in YYYY-MM-DD format. Null when the line is not a pre-order. Earlier fulfillment is permitted. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.removed_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.removed_quantity variant 1

anyOf variant 1: Whole-number quantity; fractional quantities are not supported. Whole line units removed by paid-order edits. For bundles, each removed line unit removes all of its component units. The original quantity and pricing remain the sale record; refunds are tracked separately..

- Value shape: integer. Whole-number quantity; fractional quantities are not supported. Whole line units removed by paid-order edits. For bundles, each removed line unit removes all of its component units. The original quantity and pricing remain the sale record; refunds are tracked separately. Whole-number quantity; fractional quantities are not supported. Whole line units removed by paid-order edits. For bundles, each removed line unit removes all of its component units. The original quantity and pricing remain the sale record; refunds are tracked separately. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.removed_quantity variant 2

anyOf variant 2.

- Value shape: null. Whole-number quantity; fractional quantities are not supported. Whole line units removed by paid-order edits. For bundles, each removed line unit removes all of its component units. The original quantity and pricing remain the sale record; refunds are tracked separately. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.selected_options

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.sku

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.sku](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1sku).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription

Recurring offer and cadence frozen for this line at signup.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_interval` | Conditional | string or null | Unit of the billing period the line was bought on. Sent with `billing_interval_count`, the pair must be one of the offer's billing interval options. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`. `billing_interval`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription-variant-1billing_interval). |
| `billing_interval_count` | Conditional | integer or null | Number of billing_interval units between charges, from 1 to 365. `billing_interval_count`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription-variant-1billing_interval_count). |
| `recurring_amount_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Line amount for the first renewal, including modifiers and recurring discounts, before shipping and tax. Signup-only discounts are excluded. |
| `subscription_offer_id` | Conditional | string or null | ID of the subscription offer the line was bought under. `subscription_offer_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription-variant-1subscription_offer_id). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription variant 1

anyOf SubscribedLinePreviousAttributes.

- Optional: `billing_interval`, `billing_interval_count`, `recurring_amount_money`, `subscription_offer_id`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription variant 2

anyOf variant 2.

- Undeclared: `billing_interval`, `billing_interval_count`, `recurring_amount_money`, `subscription_offer_id`.
- Value shape: null. Recurring offer and cadence frozen for this line at signup. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription variant 1.billing_interval

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription variant 1.billing_interval variant 1

anyOf variant 1: Unit of the billing period the line was bought on. Sent with `billing_interval_count`, the pair must be one of the offer's billing interval options..

- Value shape: string. Unit of the billing period the line was bought on. Sent with `billing_interval_count`, the pair must be one of the offer's billing interval options. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription variant 1.billing_interval variant 2

anyOf variant 2.

- Value shape: null. Unit of the billing period the line was bought on. Sent with `billing_interval_count`, the pair must be one of the offer's billing interval options. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription variant 1.billing_interval_count

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription variant 1.billing_interval_count variant 1

anyOf variant 1: Number of billing_interval units between charges, from 1 to 365..

- Value shape: integer. Number of billing_interval units between charges, from 1 to 365. Number of billing_interval units between charges, from 1 to 365. Format: `int32`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription variant 1.billing_interval_count variant 2

anyOf variant 2.

- Value shape: null. Number of billing_interval units between charges, from 1 to 365. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription variant 1.subscription_offer_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription variant 1.subscription_offer_id variant 1

anyOf variant 1: ID of the subscription offer the line was bought under..

- Value shape: string. ID of the subscription offer the line was bought under. ID of the subscription offer the line was bought under. Example: `"soffer_01KEZF7C00KAA9Y1X1KM70YFAA"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription variant 1.subscription_offer_id variant 2

anyOf variant 2.

- Value shape: null. ID of the subscription offer the line was bought under. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_id variant 1

anyOf variant 1: Subscription created for this line after the order is paid..

- Value shape: string. Subscription created for this line after the order is paid. Subscription created for this line after the order is paid. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_id variant 2

anyOf variant 2.

- Value shape: null. Subscription created for this line after the order is paid. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer

Applicable active offer for a one-time line, or the offer terms frozen for a subscribed line.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_interval_options` | Conditional | Array of [SubscriptionIntervalOptionPreviousAttributes](../models/SubscriptionIntervalOptionPreviousAttributes.md#subscriptionintervaloptionpreviousattributes) or null | Billing intervals the offer lists for the line. On a subscribed line they are the options frozen when the buyer signed up. `billing_interval_options`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription_offer-variant-1billing_interval_options). |
| `discount` | Conditional | [OrderLineSubscriptionOfferDiscountPreviousAttributes](../models/OrderLineSubscriptionOfferDiscountPreviousAttributes.md#orderlinesubscriptionofferdiscountpreviousattributes) or null | The recurring discount the offer's promotion gives on every charge. Omitted when the offer has no promotion or its discount can't be shown in the order's currency. |
| `name` | Conditional | string or null | Name of the offer. On a subscribed line it is the name frozen when the buyer signed up. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription_offer-variant-1name). |
| `subscription_offer_id` | Conditional | string or null | ID of the subscription offer. On a one-time line it is the active offer that covers the line's variant, which you can send as `subscription_offer_id` to sign the buyer up. On a subscribed line it is the offer the buyer chose. `subscription_offer_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1subscription_offer-variant-1subscription_offer_id). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer variant 1

anyOf OrderLineSubscriptionOfferSummaryPreviousAttributes.

- Optional: `billing_interval_options`, `discount`, `name`, `subscription_offer_id`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer variant 2

anyOf variant 2.

- Undeclared: `billing_interval_options`, `discount`, `name`, `subscription_offer_id`.
- Value shape: null. Applicable active offer for a one-time line, or the offer terms frozen for a subscribed line. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer variant 1.billing_interval_options

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer variant 1.billing_interval_options variant 1

anyOf variant 1: Billing intervals the offer lists for the line. On a subscribed line they are the options frozen when the buyer signed up..

- Value shape: Array of [SubscriptionIntervalOptionPreviousAttributes](../models/SubscriptionIntervalOptionPreviousAttributes.md#subscriptionintervaloptionpreviousattributes). Billing intervals the offer lists for the line. On a subscribed line they are the options frozen when the buyer signed up. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer variant 1.billing_interval_options variant 2

anyOf variant 2.

- Value shape: null. Billing intervals the offer lists for the line. On a subscribed line they are the options frozen when the buyer signed up. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer variant 1.name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer variant 1.name variant 1

anyOf variant 1: Name of the offer. On a subscribed line it is the name frozen when the buyer signed up..

- Value shape: string. Name of the offer. On a subscribed line it is the name frozen when the buyer signed up. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer variant 1.name variant 2

anyOf variant 2.

- Value shape: null. Name of the offer. On a subscribed line it is the name frozen when the buyer signed up. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer variant 1.subscription_offer_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer variant 1.subscription_offer_id variant 1

anyOf variant 1: ID of the subscription offer. On a one-time line it is the active offer that covers the line's variant, which you can send as `subscription_offer_id` to sign the buyer up. On a subscribed line it is the offer the buyer chose..

- Value shape: string. ID of the subscription offer. On a one-time line it is the active offer that covers the line's variant, which you can send as `subscription_offer_id` to sign the buyer up. On a subscribed line it is the offer the buyer chose. ID of the subscription offer. On a one-time line it is the active offer that covers the line's variant, which you can send as `subscription_offer_id` to sign the buyer up. On a subscribed line it is the offer the buyer chose. Example: `"soffer_01KEZF7C00KAA9Y1X1KM70YFAA"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.subscription_offer variant 1.subscription_offer_id variant 2

anyOf variant 2.

- Value shape: null. ID of the subscription offer. On a one-time line it is the active offer that covers the line's variant, which you can send as `subscription_offer_id` to sign the buyer up. On a subscribed line it is the offer the buyer chose. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.type variant 1

anyOf variant 1: Whether the line was sold from a catalog variant, a bundle, or a custom item..

- Value shape: string. Whether the line was sold from a catalog variant, a bundle, or a custom item. Values: `"variant"`, `"bundle"`, `"custom"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.type variant 2

anyOf variant 2.

- Value shape: null. Whether the line was sold from a catalog variant, a bundle, or a custom item. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.variant_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.variant_id variant 1

anyOf variant 1: ID of the catalog variant the item was sold from..

- Value shape: string. ID of the catalog variant the item was sold from. ID of the catalog variant the item was sold from. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.variant_id variant 2

anyOf variant 2.

- Value shape: null. ID of the catalog variant the item was sold from. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.merchant_id

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.merchant_id](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributesmerchant_id).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.metadata

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.order_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.order_id variant 1

anyOf variant 1: Unique identifier for this order, prefixed `ord_`..

- Value shape: string. Unique identifier for this order, prefixed `ord_`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.order_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this order, prefixed `ord_`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.order_number

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.order_number](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1order_number).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.origin

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.origin variant 1

anyOf variant 1: How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin..

- Value shape: string. How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin. Values: `"virtual_terminal"`, `"payment_link"`, `"shop"`, `"checkout"`, `"api"`, `"subscription"`, `"invoice"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.origin variant 2

anyOf variant 2.

- Value shape: null. How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.paid_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.paid_at variant 1

anyOf variant 1: When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid..

- Value shape: string. When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. Format: `date-time`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.paid_at variant 2

anyOf variant 2.

- Value shape: null. When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.payment_intent_ids

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.payment_intent_ids variant 1

anyOf variant 1: IDs of the payment intents created to collect this order..

- Value shape: Array of string. IDs of the payment intents created to collect this order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.payment_intent_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the payment intents created to collect this order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.payment_intents

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.payment_intents variant 1

anyOf variant 1: Payment intents included when `expand` names `payment_intents`..

- Value shape: Array of [ExpandedPaymentIntentSummaryPreviousAttributes](../models/ExpandedPaymentIntentSummaryPreviousAttributes.md#expandedpaymentintentsummarypreviousattributes). Payment intents included when `expand` names `payment_intents`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.payment_intents variant 2

anyOf variant 2.

- Value shape: null. Payment intents included when `expand` names `payment_intents`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.payment_link_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.payment_link_id variant 1

anyOf variant 1: Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders..

- Value shape: string. Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.payment_link_id variant 2

anyOf variant 2.

- Value shape: null. Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.payment_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.payment_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1payment_status).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.pending_order_edit_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.pending_order_edit_id variant 1

anyOf variant 1: The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials..

- Value shape: string. The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.pending_order_edit_id variant 2

anyOf variant 2.

- Value shape: null. The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.placed_on_account_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.placed_on_account_at variant 1

anyOf variant 1: When the buyer placed this order on account at checkout. Null when it was not placed on account..

- Value shape: string. When the buyer placed this order on account at checkout. Null when it was not placed on account. When the buyer placed this order on account at checkout. Null when it was not placed on account. Format: `date-time`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.placed_on_account_at variant 2

anyOf variant 2.

- Value shape: null. When the buyer placed this order on account at checkout. Null when it was not placed on account. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.prepayment_order_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.prepayment_order_id variant 1

anyOf variant 1: Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order..

- Value shape: string. Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.prepayment_order_id variant 2

anyOf variant 2.

- Value shape: null. Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.refund_ids

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.refund_ids variant 1

anyOf variant 1: IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts..

- Value shape: Array of string. IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.refund_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.refund_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.refund_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1refund_status).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_credit_settlements

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_credit_settlements variant 1

anyOf variant 1: Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money..

- Value shape: Array of [OrderReturnCreditSettlementPreviousAttributes](../models/OrderReturnCreditSettlementPreviousAttributes.md#orderreturncreditsettlementpreviousattributes). Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_credit_settlements variant 2

anyOf variant 2.

- Value shape: null. Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_credit_settlements variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The amount of the credit applied to this order. |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `return_id` | Optional | string or null | ID of the return that created this replacement order, the return the credit comes from. `return_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesreturn_credit_settlements-variant-1-fields-1return_id). |
| `return_resolution_id` | Optional | string or null | ID of the return resolution that issued the credit. `return_resolution_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesreturn_credit_settlements-variant-1-fields-1return_resolution_id). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_credit_settlements variant 1.[] fields 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_credit_settlements variant 1.[] fields 1.return_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_credit_settlements variant 1.[] fields 1.return_id variant 1

anyOf variant 1: ID of the return that created this replacement order, the return the credit comes from..

- Value shape: string. ID of the return that created this replacement order, the return the credit comes from. ID of the return that created this replacement order, the return the credit comes from. Example: `"ret_01KEZF7C00PG93650ZKVQNGF7X"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_credit_settlements variant 1.[] fields 1.return_id variant 2

anyOf variant 2.

- Value shape: null. ID of the return that created this replacement order, the return the credit comes from. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_credit_settlements variant 1.[] fields 1.return_resolution_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_credit_settlements variant 1.[] fields 1.return_resolution_id variant 1

anyOf variant 1: ID of the return resolution that issued the credit..

- Value shape: string. ID of the return resolution that issued the credit. ID of the return resolution that issued the credit. Example: `"retres_01KEZF7C00C7RZJN31W9SGMEQ3"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_credit_settlements variant 1.[] fields 1.return_resolution_id variant 2

anyOf variant 2.

- Value shape: null. ID of the return resolution that issued the credit. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_resolution_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_resolution_id variant 1

anyOf variant 1: ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create..

- Value shape: string. ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.return_resolution_id variant 2

anyOf variant 2.

- Value shape: null. ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.shop_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.shop_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesshop_id).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1status).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription

Subscription summary included when `expand` names `subscription`; `null` when expanded and this order does not bill a subscription. Present only when `expand` includes `subscription`; `null` when expanded and there is no related subscription.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_anchor_day` | Conditional | integer or null | Day of the month used for monthly and yearly billing in the subscription's billing timezone. Applies only to Flint-owned schedules; 0 when no anchor day is set. `billing_anchor_day`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1billing_anchor_day). |
| `cancel_at_period_end` | Conditional | boolean or null | True when the subscription is scheduled to cancel instead of renewing. `cancel_at_period_end`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1cancel_at_period_end). |
| `created_at` | Conditional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `current_period_end_at` | Conditional | string or null | RFC3339 timestamp. `current_period_end_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `current_period_start_at` | Conditional | string or null | RFC3339 timestamp. `current_period_start_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `customer_id` | Conditional | string or null | The customer this subscription bills. `customer_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1customer_id). |
| `next_billing_at` | Conditional | string or null | When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or active subscription has a billing date and isn't set to cancel at the end of its period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports is_awaiting_billing_schedule. `next_billing_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1next_billing_at). |
| `status` | Conditional | string or null | Where the subscription is in its lifecycle. Each value says what it means. Values: `"trialing"`, `"active"`, `"paused"`, `"past_due"`, `"canceled"`, `"incomplete"`, `"scheduled"`. `status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1status). |
| `subscription_id` | Conditional | string or null | Unique identifier for this subscription, prefixed `sub_`. `subscription_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1subscription_id). |
| `subscription_plan_id` | Conditional | string or null | ID of the subscription plan the terms come from. An empty string when `terms_type` is `subscription_offer`. `subscription_plan_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1subscription_plan_id). |
| `supported_actions` | Conditional | Array of string or null | Merchant lifecycle actions accepted by the subscription's current state. Always present with merchant credentials. Items values: `"cancel"`, `"pause"`, `"resume"`, `"skip_cycle"`, `"renew"`, `"change_plan"`, `"change_quantity"`. `supported_actions`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1supported_actions). |
| `terms_type` | Conditional | string or null | Terms come from the subscription plan in subscription_plan_id, or from subscription offers identified on each offer line by subscription_offer_id. Values: `"subscription_plan"`, `"subscription_offer"`. `terms_type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1terms_type). |
| `updated_at` | Conditional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1

anyOf ExpandedSubscriptionSummaryPreviousAttributes.

- Optional: `billing_anchor_day`, `cancel_at_period_end`, `created_at`, `current_period_end_at`, `current_period_start_at`, `customer_id`, `next_billing_at`, `status`, `subscription_id`, `subscription_plan_id`, `supported_actions`, `terms_type`, `updated_at`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 2

anyOf variant 2.

- Undeclared: `billing_anchor_day`, `cancel_at_period_end`, `created_at`, `current_period_end_at`, `current_period_start_at`, `customer_id`, `next_billing_at`, `status`, `subscription_id`, `subscription_plan_id`, `supported_actions`, `terms_type`, `updated_at`.
- Value shape: null. Subscription summary included when `expand` names `subscription`; `null` when expanded and this order does not bill a subscription. Present only when `expand` includes `subscription`; `null` when expanded and there is no related subscription. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.billing_anchor_day

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.billing_anchor_day variant 1

anyOf variant 1: Day of the month used for monthly and yearly billing in the subscription's billing timezone. Applies only to Flint-owned schedules; 0 when no anchor day is set..

- Value shape: integer. Day of the month used for monthly and yearly billing in the subscription's billing timezone. Applies only to Flint-owned schedules; 0 when no anchor day is set. Day of the month used for monthly and yearly billing in the subscription's billing timezone. Applies only to Flint-owned schedules; 0 when no anchor day is set. Format: `int32`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.billing_anchor_day variant 2

anyOf variant 2.

- Value shape: null. Day of the month used for monthly and yearly billing in the subscription's billing timezone. Applies only to Flint-owned schedules; 0 when no anchor day is set. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.cancel_at_period_end

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.cancel_at_period_end variant 1

anyOf variant 1: True when the subscription is scheduled to cancel instead of renewing..

- Value shape: boolean. True when the subscription is scheduled to cancel instead of renewing. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.cancel_at_period_end variant 2

anyOf variant 2.

- Value shape: null. True when the subscription is scheduled to cancel instead of renewing. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.current_period_end_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.current_period_start_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.customer_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.customer_id variant 1

anyOf variant 1: The customer this subscription bills..

- Value shape: string. The customer this subscription bills. The customer this subscription bills. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.customer_id variant 2

anyOf variant 2.

- Value shape: null. The customer this subscription bills. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.next_billing_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.next_billing_at variant 1

anyOf variant 1: When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or active subscription has a billing date and isn't set to cancel at the end of its period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports is_awaiting_billing_schedule..

- Value shape: string. When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or active subscription has a billing date and isn't set to cancel at the end of its period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports is_awaiting_billing_schedule. When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or active subscription has a billing date and isn't set to cancel at the end of its period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports is_awaiting_billing_schedule. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.next_billing_at variant 2

anyOf variant 2.

- Value shape: null. When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or active subscription has a billing date and isn't set to cancel at the end of its period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports is_awaiting_billing_schedule. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.status variant 1

anyOf variant 1: Where the subscription is in its lifecycle. Each value says what it means..

- Value shape: string. Where the subscription is in its lifecycle. Each value says what it means. Values: `"trialing"`, `"active"`, `"paused"`, `"past_due"`, `"canceled"`, `"incomplete"`, `"scheduled"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.status variant 2

anyOf variant 2.

- Value shape: null. Where the subscription is in its lifecycle. Each value says what it means. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.subscription_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.subscription_id variant 1

anyOf variant 1: Unique identifier for this subscription, prefixed `sub_`..

- Value shape: string. Unique identifier for this subscription, prefixed `sub_`. Unique identifier for this subscription, prefixed `sub_`. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.subscription_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this subscription, prefixed `sub_`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.subscription_plan_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.subscription_plan_id variant 1

anyOf variant 1: ID of the subscription plan the terms come from. An empty string when `terms_type` is `subscription_offer`..

- Value shape: string. ID of the subscription plan the terms come from. An empty string when `terms_type` is `subscription_offer`. ID of the subscription plan the terms come from. An empty string when `terms_type` is `subscription_offer`. Example: `"plan_01KEZF7C004CY5ZR33XST2AASV"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.subscription_plan_id variant 2

anyOf variant 2.

- Value shape: null. ID of the subscription plan the terms come from. An empty string when `terms_type` is `subscription_offer`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.supported_actions

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.supported_actions variant 1

anyOf variant 1: Merchant lifecycle actions accepted by the subscription's current state. Always present with merchant credentials..

- Value shape: Array of string. Merchant lifecycle actions accepted by the subscription's current state. Always present with merchant credentials. Items values: `"cancel"`, `"pause"`, `"resume"`, `"skip_cycle"`, `"renew"`, `"change_plan"`, `"change_quantity"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Merchant lifecycle actions accepted by the subscription's current state. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.terms_type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.terms_type variant 1

anyOf variant 1: Terms come from the subscription plan in subscription_plan_id, or from subscription offers identified on each offer line by subscription_offer_id..

- Value shape: string. Terms come from the subscription plan in subscription_plan_id, or from subscription offers identified on each offer line by subscription_offer_id. Values: `"subscription_plan"`, `"subscription_offer"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.terms_type variant 2

anyOf variant 2.

- Value shape: null. Terms come from the subscription plan in subscription_plan_id, or from subscription offers identified on each offer line by subscription_offer_id. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_cycle

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_cycle variant 1

anyOf variant 1: Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle..

- Value shape: integer. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle. Format: `uint64`. minimum: `0`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_cycle variant 2

anyOf variant 2.

- Value shape: null. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_delivery_changed_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_delivery_changed_at variant 1

anyOf variant 1: Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it..

- Value shape: string. Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it. Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it. Format: `date-time`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_delivery_changed_at variant 2

anyOf variant 2.

- Value shape: null. Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_delivery_number

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_delivery_number variant 1

anyOf variant 1: Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order..

- Value shape: integer. Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order. Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order. Format: `uint32`. minimum: `2`. maximum: `24`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_delivery_number variant 2

anyOf variant 2.

- Value shape: null. Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_id variant 1

anyOf variant 1: ID of the subscription this order bills. Absent on an order that isn't from a subscription..

- Value shape: string. ID of the subscription this order bills. Absent on an order that isn't from a subscription. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_id variant 2

anyOf variant 2.

- Value shape: null. ID of the subscription this order bills. Absent on an order that isn't from a subscription. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan

Plan summary included when `expand` names `subscription_plan`; `null` when expanded and this order does not bill a subscription plan. Present only when `expand` includes `subscription_plan`; `null` when expanded and there is no related subscription plan.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_interval` | Conditional | string or null | Unit of the plan's default billing period. Read with `billing_interval_count`: monthly with a count of 3 bills every three months. A new subscription starts on the pair the buyer chose from `billing_interval_options`, or on this one when they chose none. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`. `billing_interval`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1billing_interval). |
| `billing_interval_count` | Conditional | integer or null | Number of `billing_interval` units between charges on the plan's default pair. `billing_interval_count`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1billing_interval_count). |
| `billing_interval_options` | Conditional | Array of [SubscriptionIntervalOptionPreviousAttributes](../models/SubscriptionIntervalOptionPreviousAttributes.md#subscriptionintervaloptionpreviousattributes) or null | Offered billing interval and count pairs, including the plan's default pair. Prices of lines that ship are per delivery. Each option charges for all deliveries in its period. Use separate plans or promotions for different prices per interval. `billing_interval_options`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1billing_interval_options). |
| `created_at` | Conditional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `currency` | Conditional | string or null | ISO 4217 currency code. `currency`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1currency). |
| `description` | Conditional | string or null | Description of the plan. Omitted when none is set. `description`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1description). |
| `line_items` | Conditional | Array of (object and Alternative shapes (see declared variants)) or null | The lines a subscription on this plan bills each period, in the order you set them. Flint copied each catalog line's details from the catalog when it added the line. `line_items`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items). |
| `name` | Conditional | string or null | Name of the plan. Buyers see it at checkout and on their subscription. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1name). |
| `setup_fee_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | One-time fee charged with the first payment of a new subscription, except one that continues an imported paid period. Omitted when the plan has no setup fee. |
| `status` | Conditional | string or null | Active plans accept new signups. Inactive plans refuse new signups with ACTION_NOT_ALLOWED while existing subscriptions keep renewing. Archived plans are read-only and their status is set only by DELETE /v1/subscription-plans/{subscription_plan_id}. Values: `"active"`, `"inactive"`, `"archived"`. `status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1status). |
| `subscription_plan_id` | Conditional | string or null | Unique identifier for this subscription plan, prefixed `plan_`. `subscription_plan_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1subscription_plan_id). |
| `trial_period_days` | Conditional | integer or null | Days of free trial before the first recurring charge. Omitted or 0 when the plan has no trial. `trial_period_days`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1trial_period_days). |
| `updated_at` | Conditional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1

anyOf ExpandedSubscriptionPlanSummaryPreviousAttributes.

- Optional: `billing_interval`, `billing_interval_count`, `billing_interval_options`, `created_at`, `currency`, `description`, `line_items`, `name`, `setup_fee_money`, `status`, `subscription_plan_id`, `trial_period_days`, `updated_at`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 2

anyOf variant 2.

- Undeclared: `billing_interval`, `billing_interval_count`, `billing_interval_options`, `created_at`, `currency`, `description`, `line_items`, `name`, `setup_fee_money`, `status`, `subscription_plan_id`, `trial_period_days`, `updated_at`.
- Value shape: null. Plan summary included when `expand` names `subscription_plan`; `null` when expanded and this order does not bill a subscription plan. Present only when `expand` includes `subscription_plan`; `null` when expanded and there is no related subscription plan. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval variant 1

anyOf variant 1: Unit of the plan's default billing period. Read with `billing_interval_count`: monthly with a count of 3 bills every three months. A new subscription starts on the pair the buyer chose from `billing_interval_options`, or on this one when they chose none..

- Value shape: string. Unit of the plan's default billing period. Read with `billing_interval_count`: monthly with a count of 3 bills every three months. A new subscription starts on the pair the buyer chose from `billing_interval_options`, or on this one when they chose none. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval variant 2

anyOf variant 2.

- Value shape: null. Unit of the plan's default billing period. Read with `billing_interval_count`: monthly with a count of 3 bills every three months. A new subscription starts on the pair the buyer chose from `billing_interval_options`, or on this one when they chose none. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval_count

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval_count variant 1

anyOf variant 1: Number of `billing_interval` units between charges on the plan's default pair..

- Value shape: integer. Number of `billing_interval` units between charges on the plan's default pair. Number of `billing_interval` units between charges on the plan's default pair. Format: `int32`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval_count variant 2

anyOf variant 2.

- Value shape: null. Number of `billing_interval` units between charges on the plan's default pair. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval_options

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval_options variant 1

anyOf variant 1: Offered billing interval and count pairs, including the plan's default pair. Prices of lines that ship are per delivery. Each option charges for all deliveries in its period. Use separate plans or promotions for different prices per interval..

- Value shape: Array of [SubscriptionIntervalOptionPreviousAttributes](../models/SubscriptionIntervalOptionPreviousAttributes.md#subscriptionintervaloptionpreviousattributes). Offered billing interval and count pairs, including the plan's default pair. Prices of lines that ship are per delivery. Each option charges for all deliveries in its period. Use separate plans or promotions for different prices per interval. Offered billing interval and count pairs, including the plan's default pair. Prices of lines that ship are per delivery. Each option charges for all deliveries in its period. Use separate plans or promotions for different prices per interval. maxItems: `12`. uniqueItems: `true`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval_options variant 2

anyOf variant 2.

- Value shape: null. Offered billing interval and count pairs, including the plan's default pair. Prices of lines that ship are per delivery. Each option charges for all deliveries in its period. Use separate plans or promotions for different prices per interval. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.currency

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.currency variant 1

anyOf variant 1: ISO 4217 currency code..

- Value shape: string. ISO 4217 currency code. ISO 4217 currency code. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Example: `"USD"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.currency variant 2

anyOf variant 2.

- Value shape: null. ISO 4217 currency code. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.description

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.description variant 1

anyOf variant 1: Description of the plan. Omitted when none is set..

- Value shape: string. Description of the plan. Omitted when none is set. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.description variant 2

anyOf variant 2.

- Value shape: null. Description of the plan. Omitted when none is set. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1

anyOf variant 1: The lines a subscription on this plan bills each period, in the order you set them. Flint copied each catalog line's details from the catalog when it added the line..

- Value shape: Array of (object and Alternative shapes (see declared variants) and object and Alternative shapes (see declared variants)). The lines a subscription on this plan bills each period, in the order you set them. Flint copied each catalog line's details from the catalog when it added the line. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 2

anyOf variant 2.

- Value shape: null. The lines a subscription on this plan bills each period, in the order you set them. Flint copied each catalog line's details from the catalog when it added the line. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allow_quantity_adjustment` | Optional | boolean or null | Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment. `allow_quantity_adjustment`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1allow_quantity_adjustment). |
| `bundle_components` | Optional | Array of [BundleComponentPreviousAttributes](../models/BundleComponentPreviousAttributes.md#bundlecomponentpreviousattributes) or null | Components of the bundle, fixed when the line was added. Omitted on variant and custom lines. `bundle_components`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1bundle_components). |
| `bundle_id` | Optional | string or null | ID of the catalog bundle the line sells. Present on a bundle line. `bundle_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1bundle_id). |
| `categories` | Optional | Array of [CategoryReferencePreviousAttributes](../models/CategoryReferencePreviousAttributes.md#categoryreferencepreviousattributes) or null | Catalog categories of the product or bundle, fixed when the line was added. Omitted on custom lines. `categories`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1categories). |
| `description` | Optional | string or null | Description of the line. A variant line uses the product description and a bundle line uses the bundle description; Flint copied it when the line was added. A custom line uses the description you sent. Omitted when there is none. `description`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1description). |
| `image` | Optional | [ImagePreviousAttributes](../models/ImagePreviousAttributes.md#imagepreviousattributes) or null | Primary image of the variant (or its product) or bundle, fixed when the line was added. Omitted on custom lines and when the item has no image. |
| `max_quantity` | Optional | integer or null | Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported. `max_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1max_quantity). |
| `min_quantity` | Optional | integer or null | Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported. `min_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1min_quantity). |
| `modifiers` | Optional | Array of [OrderLineItemModifierPreviousAttributes](../models/OrderLineItemModifierPreviousAttributes.md#orderlineitemmodifierpreviousattributes) or null | Modifiers chosen for the line, with their prices, fixed when the line was added or last changed. Omitted when the line has none. `modifiers`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1modifiers). |
| `name` | Optional | string or null | Name of the line. A variant line uses the product name, followed by the variant name when the variant has options, and a bundle line uses the bundle name; Flint copied it when the line was added. A custom line uses the name you sent. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1name). |
| `product_id` | Optional | string or null | ID of the product the line's variant belongs to. Present on a variant line; absent on bundle and custom lines, which have no parent product. `product_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1product_id). |
| `quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1quantity). |
| `selected_options` | Optional | Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes) or null | Option values that identify the variant, such as size and color, fixed when the line was added. Omitted on bundle and custom lines. `selected_options`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1selected_options). |
| `sku` | Optional | string or null | SKU of the variant or bundle, fixed when the line was added. Omitted on custom lines and when the item has no SKU. `sku`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1sku). |
| `subscription_plan_line_item_id` | Optional | string or null | Unique identifier for this subscription plan line item, prefixed `spli_`. `subscription_plan_line_item_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1subscription_plan_line_item_id). |
| `swap_variant_ids` | Optional | Array of string or null | IDs of the variants a subscriber can swap this line to, in the order you set. Empty when none are set, and always empty on bundle and custom lines. `swap_variant_ids`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1swap_variant_ids). |
| `swap_variants` | Optional | Array of object or null | Current sellable alternatives in swap_variant_ids order, excluding the line's own variant and variants priced in a different currency. Present on variant lines, including an empty array. `swap_variants`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1swap_variants). |
| `tax` | Optional | Alternative shapes (see declared variants) | How tax applies to the line. A variant line takes its taxable setting and tax category from the variant, and a bundle line from its components; Flint copied them when the line was added. A taxable variant or bundle line with no tax category gets your default line item tax category, or `general`. A custom line has the tax you sent. `tax`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1tax). |
| `type` | Optional | (string or null) | How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. Values: `"variant"`, `"bundle"`, `"custom"`. `type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1-variant-1type), [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1-variant-2type), [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1-variant-3type). |
| `unit_price_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Price of one unit in the plan's currency, before modifiers, discounts, and tax. A variant or bundle line keeps the catalog price from when the line was added. |
| `variant_id` | Optional | string or null | ID of the catalog variant the line sells. Present on a variant line. `variant_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1variant_id). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 1: `type` = `"variant"`

anyOf SubscriptionPlanLineItemVariantPreviousAttributes.

- Constraints for `type`: Values: `"variant"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 2: `type` = `"bundle"`

anyOf SubscriptionPlanLineItemBundlePreviousAttributes.

- Constraints for `type`: Values: `"bundle"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 3: `type` = `"custom"`

anyOf SubscriptionPlanLineItemCustomPreviousAttributes.

- Constraints for `type`: Values: `"custom"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.allow_quantity_adjustment

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.allow_quantity_adjustment variant 1

anyOf variant 1: Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment..

- Value shape: boolean. Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment. Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment. Default: `false`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.allow_quantity_adjustment variant 2

anyOf variant 2.

- Value shape: null. Whether buyers may adjust this line quantity. Defaults to false. At most one line per plan may allow adjustment. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.bundle_components

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.bundle_components variant 1

anyOf variant 1: Components of the bundle, fixed when the line was added. Omitted on variant and custom lines..

- Value shape: Array of [BundleComponentPreviousAttributes](../models/BundleComponentPreviousAttributes.md#bundlecomponentpreviousattributes). Components of the bundle, fixed when the line was added. Omitted on variant and custom lines. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.bundle_components variant 2

anyOf variant 2.

- Value shape: null. Components of the bundle, fixed when the line was added. Omitted on variant and custom lines. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1

Field definitions: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.bundle_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.bundle_id variant 1

anyOf variant 1: ID of the catalog bundle the line sells. Present on a bundle line..

- Value shape: string. ID of the catalog bundle the line sells. Present on a bundle line. ID of the catalog bundle the line sells. Present on a bundle line. Example: `"bun_01KEZF7C00TQ6S76Z6CVQF5SVN"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.bundle_id variant 2

anyOf variant 2.

- Value shape: null. ID of the catalog bundle the line sells. Present on a bundle line. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.categories

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.categories variant 1

anyOf variant 1: Catalog categories of the product or bundle, fixed when the line was added. Omitted on custom lines..

- Value shape: Array of [CategoryReferencePreviousAttributes](../models/CategoryReferencePreviousAttributes.md#categoryreferencepreviousattributes). Catalog categories of the product or bundle, fixed when the line was added. Omitted on custom lines. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.categories variant 2

anyOf variant 2.

- Value shape: null. Catalog categories of the product or bundle, fixed when the line was added. Omitted on custom lines. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.categories variant 1.[] fields 1

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1categories-variant-1-fields-1).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.description

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.description variant 1

anyOf variant 1: Description of the line. A variant line uses the product description and a bundle line uses the bundle description; Flint copied it when the line was added. A custom line uses the description you sent. Omitted when there is none..

- Value shape: string. Description of the line. A variant line uses the product description and a bundle line uses the bundle description; Flint copied it when the line was added. A custom line uses the description you sent. Omitted when there is none. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.description variant 2

anyOf variant 2.

- Value shape: null. Description of the line. A variant line uses the product description and a bundle line uses the bundle description; Flint copied it when the line was added. A custom line uses the description you sent. Omitted when there is none. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.max_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.max_quantity variant 1

anyOf variant 1: Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported..

- Value shape: integer. Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported. Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported. Format: `int32`. minimum: `1`. maximum: `9999`. Default: `9999`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.max_quantity variant 2

anyOf variant 2.

- Value shape: null. Maximum buyer quantity. Defaults to 9999. Merchants may set any line quantity from 1 to 9999. Whole-number quantity; fractional quantities are not supported. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.min_quantity

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.min_quantity variant 1

anyOf variant 1: Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported..

- Value shape: integer. Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported. Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported. Format: `int32`. minimum: `1`. maximum: `9999`. Default: `1`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.min_quantity variant 2

anyOf variant 2.

- Value shape: null. Minimum buyer quantity. Defaults to 1. The bounds must enclose the plan line quantity. Whole-number quantity; fractional quantities are not supported. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.modifiers

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.modifiers variant 1

anyOf variant 1: Modifiers chosen for the line, with their prices, fixed when the line was added or last changed. Omitted when the line has none..

- Value shape: Array of [OrderLineItemModifierPreviousAttributes](../models/OrderLineItemModifierPreviousAttributes.md#orderlineitemmodifierpreviousattributes). Modifiers chosen for the line, with their prices, fixed when the line was added or last changed. Omitted when the line has none. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.modifiers variant 2

anyOf variant 2.

- Value shape: null. Modifiers chosen for the line, with their prices, fixed when the line was added or last changed. Omitted when the line has none. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1

Field definitions: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.name variant 1

anyOf variant 1: Name of the line. A variant line uses the product name, followed by the variant name when the variant has options, and a bundle line uses the bundle name; Flint copied it when the line was added. A custom line uses the name you sent..

- Value shape: string. Name of the line. A variant line uses the product name, followed by the variant name when the variant has options, and a bundle line uses the bundle name; Flint copied it when the line was added. A custom line uses the name you sent. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.name variant 2

anyOf variant 2.

- Value shape: null. Name of the line. A variant line uses the product name, followed by the variant name when the variant has options, and a bundle line uses the bundle name; Flint copied it when the line was added. A custom line uses the name you sent. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.product_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.product_id variant 1

anyOf variant 1: ID of the product the line's variant belongs to. Present on a variant line; absent on bundle and custom lines, which have no parent product..

- Value shape: string. ID of the product the line's variant belongs to. Present on a variant line; absent on bundle and custom lines, which have no parent product. ID of the product the line's variant belongs to. Present on a variant line; absent on bundle and custom lines, which have no parent product. Example: `"prod_01KEZF7C00BVSHCNWVH528HB66"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.product_id variant 2

anyOf variant 2.

- Value shape: null. ID of the product the line's variant belongs to. Present on a variant line; absent on bundle and custom lines, which have no parent product. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.bundle_components variant 1.[] fields 1.quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1bundle_components-variant-1-fields-1quantity).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.selected_options

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.selected_options variant 1

anyOf variant 1: Option values that identify the variant, such as size and color, fixed when the line was added. Omitted on bundle and custom lines..

- Value shape: Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes). Option values that identify the variant, such as size and color, fixed when the line was added. Omitted on bundle and custom lines. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.selected_options variant 2

anyOf variant 2.

- Value shape: null. Option values that identify the variant, such as size and color, fixed when the line was added. Omitted on bundle and custom lines. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.selected_options variant 1.[] fields 1

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.sku

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.sku variant 1

anyOf variant 1: SKU of the variant or bundle, fixed when the line was added. Omitted on custom lines and when the item has no SKU..

- Value shape: string. SKU of the variant or bundle, fixed when the line was added. Omitted on custom lines and when the item has no SKU. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.sku variant 2

anyOf variant 2.

- Value shape: null. SKU of the variant or bundle, fixed when the line was added. Omitted on custom lines and when the item has no SKU. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.subscription_plan_line_item_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.subscription_plan_line_item_id variant 1

anyOf variant 1: Unique identifier for this subscription plan line item, prefixed `spli_`..

- Value shape: string. Unique identifier for this subscription plan line item, prefixed `spli_`. Unique identifier for this subscription plan line item, prefixed `spli_`. Example: `"spli_01KEZF7C00H9FGC2KBRF82H87N"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.subscription_plan_line_item_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this subscription plan line item, prefixed `spli_`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variant_ids

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variant_ids variant 1

anyOf variant 1: IDs of the variants a subscriber can swap this line to, in the order you set. Empty when none are set, and always empty on bundle and custom lines..

- Value shape: Array of string. IDs of the variants a subscriber can swap this line to, in the order you set. Empty when none are set, and always empty on bundle and custom lines. IDs of the variants a subscriber can swap this line to, in the order you set. Empty when none are set, and always empty on bundle and custom lines. maxItems: `25`. uniqueItems: `true`. Items: pattern: `^var_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variant_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the variants a subscriber can swap this line to, in the order you set. Empty when none are set, and always empty on bundle and custom lines. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1

anyOf variant 1: Current sellable alternatives in swap_variant_ids order, excluding the line's own variant and variants priced in a different currency. Present on variant lines, including an empty array..

- Value shape: Array of object. Current sellable alternatives in swap_variant_ids order, excluding the line's own variant and variants priced in a different currency. Present on variant lines, including an empty array. Current sellable alternatives in swap_variant_ids order, excluding the line's own variant and variants priced in a different currency. Present on variant lines, including an empty array. maxItems: `25`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 2

anyOf variant 2.

- Value shape: null. Current sellable alternatives in swap_variant_ids order, excluding the line's own variant and variants priced in a different currency. Present on variant lines, including an empty array. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `image` | Optional | [ImagePreviousAttributes](../models/ImagePreviousAttributes.md#imagepreviousattributes) or null | Primary image of the variant or its product. Omitted when there is none. |
| `name` | Optional | string or null | Name of the variant, as the catalog shows it now: the product name, with the variant name when the variant has options. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1swap_variants-variant-1-fields-1name). |
| `product_id` | Optional | string or null | Identifier of the product the offered swap variant belongs to. `product_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1swap_variants-variant-1-fields-1product_id). |
| `selected_options` | Optional | Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes) or null | Option values that identify the variant, such as size and color. `selected_options`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1swap_variants-variant-1-fields-1selected_options). |
| `sku` | Optional | string or null | SKU of the variant. Omitted when it has none. `sku`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1swap_variants-variant-1-fields-1sku). |
| `unit_price_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Current price of one unit of the variant, in the plan's currency. Flint leaves out a variant that has no price or is priced in another currency. |
| `variant_id` | Optional | string or null | ID of the variant a subscriber can swap to. `variant_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1swap_variants-variant-1-fields-1variant_id). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.name variant 1

anyOf variant 1: Name of the variant, as the catalog shows it now: the product name, with the variant name when the variant has options..

- Value shape: string. Name of the variant, as the catalog shows it now: the product name, with the variant name when the variant has options. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.name variant 2

anyOf variant 2.

- Value shape: null. Name of the variant, as the catalog shows it now: the product name, with the variant name when the variant has options. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.product_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.product_id variant 1

anyOf variant 1: Identifier of the product the offered swap variant belongs to..

- Value shape: string. Identifier of the product the offered swap variant belongs to. Identifier of the product the offered swap variant belongs to. pattern: `^prod_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"prod_01KEZF7C00BVSHCNWVH528HB66"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.product_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the product the offered swap variant belongs to. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.selected_options

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.selected_options variant 1

anyOf variant 1: Option values that identify the variant, such as size and color..

- Value shape: Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes). Option values that identify the variant, such as size and color. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.selected_options variant 2

anyOf variant 2.

- Value shape: null. Option values that identify the variant, such as size and color. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.selected_options variant 1.[] fields 1

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.sku

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.sku variant 1

anyOf variant 1: SKU of the variant. Omitted when it has none..

- Value shape: string. SKU of the variant. Omitted when it has none. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.sku variant 2

anyOf variant 2.

- Value shape: null. SKU of the variant. Omitted when it has none. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.variant_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.variant_id variant 1

anyOf variant 1: ID of the variant a subscriber can swap to..

- Value shape: string. ID of the variant a subscriber can swap to. ID of the variant a subscriber can swap to. pattern: `^var_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.swap_variants variant 1.[] fields 1.variant_id variant 2

anyOf variant 2.

- Value shape: null. ID of the variant a subscriber can swap to. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.tax

How tax applies to the line. A variant line takes its taxable setting and tax category from the variant, and a bundle line from its components; Flint copied them when the line was added. A taxable variant or bundle line with no tax category gets your default line item tax category, or `general`. A custom line has the tax you sent.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `line_item_tax_category` | Conditional | string or null | Flint line-item tax category. A bundle line takes the stored category shared by all component variants when added; all must also share taxability. Unset uses the merchant default and equals only another unset category. Values: [12 declared values](#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1tax-line_item_tax_category-values). `line_item_tax_category`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1tax-variant-1line_item_tax_category). |
| `taxable` | Conditional | boolean or null | Whether the line is subject to tax. A bundle line takes the taxability shared by all component variants when added; they must also share their stored tax category. `taxable`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items-variant-1-fields-1tax-variant-1taxable). |

#### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.tax line_item_tax_category values

- `"general"`
- `"physical_goods"`
- `"digital_goods"`
- `"software"`
- `"saas"`
- `"services"`
- `"professional_services"`
- `"food"`
- `"prepared_food"`
- `"clothing"`
- `"medical_goods"`
- `"admission"`

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.tax variant 1

anyOf OrderLineItemTaxPreviousAttributes.

- Optional: `line_item_tax_category`, `taxable`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.tax variant 2

anyOf variant 2.

- Undeclared: `line_item_tax_category`, `taxable`.
- Value shape: null. How tax applies to the line. A variant line takes its taxable setting and tax category from the variant, and a bundle line from its components; Flint copied them when the line was added. A taxable variant or bundle line with no tax category gets your default line item tax category, or `general`. A custom line has the tax you sent. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.tax variant 1.line_item_tax_category

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.tax variant 1.line_item_tax_category variant 1

anyOf variant 1: Flint line-item tax category. A bundle line takes the stored category shared by all component variants when added; all must also share taxability. Unset uses the merchant default and equals only another unset category..

- Value shape: string. Flint line-item tax category. A bundle line takes the stored category shared by all component variants when added; all must also share taxability. Unset uses the merchant default and equals only another unset category. Values: `"general"`, `"physical_goods"`, `"digital_goods"`, `"software"`, `"saas"`, `"services"`, `"professional_services"`, `"food"`, `"prepared_food"`, `"clothing"`, `"medical_goods"`, `"admission"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.tax variant 1.line_item_tax_category variant 2

anyOf variant 2.

- Value shape: null. Flint line-item tax category. A bundle line takes the stored category shared by all component variants when added; all must also share taxability. Unset uses the merchant default and equals only another unset category. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.tax variant 1.taxable

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.tax variant 1.taxable variant 1

anyOf variant 1: Whether the line is subject to tax. A bundle line takes the taxability shared by all component variants when added; they must also share their stored tax category..

- Value shape: boolean. Whether the line is subject to tax. A bundle line takes the taxability shared by all component variants when added; they must also share their stored tax category. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.tax variant 1.taxable variant 2

anyOf variant 2.

- Value shape: null. Whether the line is subject to tax. A bundle line takes the taxability shared by all component variants when added; they must also share their stored tax category. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 1.type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 1.type variant 1

anyOf group 1 variant 1: How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line..

- Value shape: string. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. Values: `"variant"`, `"bundle"`, `"custom"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 1.type variant 2, 4, 6

anyOf group 1 variant 2; anyOf group 2 variant 2; anyOf group 3 variant 2.

- Value shape: null. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 1.type variant 3

anyOf group 2 variant 1: How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line..

- Value shape: string. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. Values: `"variant"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 1.type variant 5

anyOf group 3 variant 1: How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line..

- Value shape: string. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. Values: `"variant"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.variant_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.variant_id variant 1

anyOf variant 1: ID of the catalog variant the line sells. Present on a variant line..

- Value shape: string. ID of the catalog variant the line sells. Present on a variant line. ID of the catalog variant the line sells. Present on a variant line. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1.variant_id variant 2

anyOf variant 2.

- Value shape: null. ID of the catalog variant the line sells. Present on a variant line. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 2.type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 2.type variant 1

anyOf group 1 variant 1: How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line..

- Value shape: string. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. Values: `"variant"`, `"bundle"`, `"custom"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 2.type variant 2, 4, 6

anyOf group 1 variant 2; anyOf group 2 variant 2; anyOf group 3 variant 2.

- Value shape: null. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 2.type variant 3

anyOf group 2 variant 1: How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line..

- Value shape: string. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. Values: `"bundle"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 2.type variant 5

anyOf group 3 variant 1: How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line..

- Value shape: string. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. Values: `"bundle"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 3.type

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 3.type variant 1

anyOf group 1 variant 1: How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line..

- Value shape: string. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. Values: `"variant"`, `"bundle"`, `"custom"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 3.type variant 2, 4, 6

anyOf group 1 variant 2; anyOf group 2 variant 2; anyOf group 3 variant 2.

- Value shape: null. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 3.type variant 3

anyOf group 2 variant 1: How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line..

- Value shape: string. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. Values: `"custom"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items variant 1.[] fields 1 variant 3.type variant 5

anyOf group 3 variant 1: How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line..

- Value shape: string. How the line is sold: from a catalog variant, from a catalog bundle, or as a custom line. Values: `"custom"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.name variant 1

anyOf variant 1: Name of the plan. Buyers see it at checkout and on their subscription..

- Value shape: string. Name of the plan. Buyers see it at checkout and on their subscription. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.name variant 2

anyOf variant 2.

- Value shape: null. Name of the plan. Buyers see it at checkout and on their subscription. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.status variant 1

anyOf variant 1: Active plans accept new signups. Inactive plans refuse new signups with ACTION_NOT_ALLOWED while existing subscriptions keep renewing. Archived plans are read-only and their status is set only by DELETE /v1/subscription-plans/{subscription_plan_id}..

- Value shape: string. Active plans accept new signups. Inactive plans refuse new signups with ACTION_NOT_ALLOWED while existing subscriptions keep renewing. Archived plans are read-only and their status is set only by DELETE /v1/subscription-plans/{subscription_plan_id}. Values: `"active"`, `"inactive"`, `"archived"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.status variant 2

anyOf variant 2.

- Value shape: null. Active plans accept new signups. Inactive plans refuse new signups with ACTION_NOT_ALLOWED while existing subscriptions keep renewing. Archived plans are read-only and their status is set only by DELETE /v1/subscription-plans/{subscription_plan_id}. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.subscription_plan_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.subscription_plan_id variant 1

anyOf variant 1: Unique identifier for this subscription plan, prefixed `plan_`..

- Value shape: string. Unique identifier for this subscription plan, prefixed `plan_`. Unique identifier for this subscription plan, prefixed `plan_`. Example: `"plan_01KEZF7C004CY5ZR33XST2AASV"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.subscription_plan_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this subscription plan, prefixed `plan_`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.trial_period_days

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.trial_period_days variant 1

anyOf variant 1: Days of free trial before the first recurring charge. Omitted or 0 when the plan has no trial..

- Value shape: integer. Days of free trial before the first recurring charge. Omitted or 0 when the plan has no trial. Days of free trial before the first recurring charge. Omitted or 0 when the plan has no trial. Format: `int32`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.trial_period_days variant 2

anyOf variant 2.

- Value shape: null. Days of free trial before the first recurring charge. Omitted or 0 when the plan has no trial. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan_id variant 1

anyOf variant 1: ID of the subscription plan this order bills. Absent on an order that isn't from a subscription..

- Value shape: string. ID of the subscription plan this order bills. Absent on an order that isn't from a subscription. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan_id variant 2

anyOf variant 2.

- Value shape: null. ID of the subscription plan this order bills. Absent on an order that isn't from a subscription. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.supported_actions

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials..

- Value shape: Array of string. Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials. Items values: `"close"`, `"pay"`, `"resolve_inventory_exception"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event

Event and tickets this order sold through an event payment link. Absent on other orders.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location` | Conditional | string or null | Where the event takes place. `location`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1location). |
| `name` | Conditional | string or null | Event name when the order was placed. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1name). |
| `starts_at` | Conditional | string or null | When the event starts. RFC 3339 timestamp. `starts_at`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1starts_at). |
| `ticket_numbers` | Conditional | Array of string or null | Ticket numbers issued for this order. Empty while ticket_status is pending. `ticket_numbers`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1ticket_numbers). |
| `ticket_status` | Conditional | string or null | Whether the order's tickets are issued. Values: `"pending"`, `"issued"`, `"voided"`. `ticket_status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1ticket_status). |
| `timezone` | Conditional | string or null | IANA time zone Flint shows the event in. `timezone`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1timezone). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1

anyOf TicketedEventPreviousAttributes.

- Optional: `location`, `name`, `starts_at`, `ticket_numbers`, `ticket_status`, `timezone`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 2

anyOf variant 2.

- Undeclared: `location`, `name`, `starts_at`, `ticket_numbers`, `ticket_status`, `timezone`.
- Value shape: null. Event and tickets this order sold through an event payment link. Absent on other orders. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.location

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.location variant 1

anyOf variant 1: Where the event takes place..

- Value shape: string. Where the event takes place. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.location variant 2

anyOf variant 2.

- Value shape: null. Where the event takes place. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.name variant 1

anyOf variant 1: Event name when the order was placed..

- Value shape: string. Event name when the order was placed. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.name variant 2

anyOf variant 2.

- Value shape: null. Event name when the order was placed. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.starts_at

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.starts_at variant 1

anyOf variant 1: When the event starts. RFC 3339 timestamp..

- Value shape: string. When the event starts. RFC 3339 timestamp. When the event starts. RFC 3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.starts_at variant 2

anyOf variant 2.

- Value shape: null. When the event starts. RFC 3339 timestamp. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.ticket_numbers

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.ticket_numbers variant 1

anyOf variant 1: Ticket numbers issued for this order. Empty while ticket_status is pending..

- Value shape: Array of string. Ticket numbers issued for this order. Empty while ticket_status is pending. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.ticket_numbers variant 2

anyOf variant 2.

- Value shape: null. Ticket numbers issued for this order. Empty while ticket_status is pending. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.ticket_status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.ticket_status variant 1

anyOf variant 1: Whether the order's tickets are issued..

- Value shape: string. Whether the order's tickets are issued. Values: `"pending"`, `"issued"`, `"voided"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.ticket_status variant 2

anyOf variant 2.

- Value shape: null. Whether the order's tickets are issued. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.timezone

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.timezone variant 1

anyOf variant 1: IANA time zone Flint shows the event in..

- Value shape: string. IANA time zone Flint shows the event in. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.timezone variant 2

anyOf variant 2.

- Value shape: null. IANA time zone Flint shows the event in. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1

anyOf variant 1: Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled..

- Value shape: Array of [TipPreviousAttributes](../models/TipPreviousAttributes.md#tippreviousattributes). Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 2

anyOf variant 2.

- Value shape: null. Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Fixed tip amount, when the tip is set as an amount. |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `description` | Optional | string or null | Optional description that stays on the tip for your reporting. `description`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1description). |
| `effective_amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The tip amount the order collects. For a percent tip, the resolved amount. |
| `metadata` | Optional | Map of string or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata). |
| `name` | Optional | string or null | Optional name that stays on the tip for your reporting. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1name). |
| `order_tip_id` | Optional | string or null | ID of the tip, prefixed `tip_`. `order_tip_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1order_tip_id). |
| `payment_intent_allocations` | Optional | Array of [TipPaymentIntentAllocationPreviousAttributes](../models/TipPaymentIntentAllocationPreviousAttributes.md#tippaymentintentallocationpreviousattributes) or null | How much of the tip each payment intent paid, one entry per payment intent. Flint adds an entry when it records that payment's tip on the order. `payment_intent_allocations`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1payment_intent_allocations). |
| `percent` | Optional | number or null | Tip percentage in percentage points, such as `18` for 18%, when the tip is set as a percent. `percent`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1percent). |
| `refunded_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | How much of the tip has been refunded. |
| `settled_amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | How much of the tip has been paid. |
| `status` | Optional | string or null | Whether the tip is awaiting payment, paid in full, refunded in part or in full, or canceled before collection. Values: `"requested"`, `"paid"`, `"partially_refunded"`, `"refunded"`, `"canceled"`. `status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1status). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `value_settlement_allocations` | Optional | Array of [TipValueSettlementAllocationPreviousAttributes](../models/TipValueSettlementAllocationPreviousAttributes.md#tipvaluesettlementallocationpreviousattributes) or null | How much of the tip gift cards paid, one entry per gift card redemption that included tip money. Empty when no gift card paid any of the tip. `value_settlement_allocations`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1value_settlement_allocations). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.description

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.description variant 1

anyOf variant 1: Optional description that stays on the tip for your reporting..

- Value shape: string. Optional description that stays on the tip for your reporting. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.description variant 2

anyOf variant 2.

- Value shape: null. Optional description that stays on the tip for your reporting. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.metadata

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.name

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.name variant 1

anyOf variant 1: Optional name that stays on the tip for your reporting..

- Value shape: string. Optional name that stays on the tip for your reporting. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.name variant 2

anyOf variant 2.

- Value shape: null. Optional name that stays on the tip for your reporting. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.order_tip_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.order_tip_id variant 1

anyOf variant 1: ID of the tip, prefixed `tip_`..

- Value shape: string. ID of the tip, prefixed `tip_`. ID of the tip, prefixed `tip_`. Example: `"tip_01KEZF7C00JRPYP11RTMB97MYH"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.order_tip_id variant 2

anyOf variant 2.

- Value shape: null. ID of the tip, prefixed `tip_`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.payment_intent_allocations

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.payment_intent_allocations variant 1

anyOf variant 1: How much of the tip each payment intent paid, one entry per payment intent. Flint adds an entry when it records that payment's tip on the order..

- Value shape: Array of [TipPaymentIntentAllocationPreviousAttributes](../models/TipPaymentIntentAllocationPreviousAttributes.md#tippaymentintentallocationpreviousattributes). How much of the tip each payment intent paid, one entry per payment intent. Flint adds an entry when it records that payment's tip on the order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.payment_intent_allocations variant 2

anyOf variant 2.

- Value shape: null. How much of the tip each payment intent paid, one entry per payment intent. Flint adds an entry when it records that payment's tip on the order. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.payment_intent_allocations variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The part of the tip this payment intent paid. |
| `payment_intent_id` | Optional | string or null | ID of the payment intent that paid this part of the tip. `payment_intent_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1payment_intent_allocations-variant-1-fields-1payment_intent_id). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.payment_intent_allocations variant 1.[] fields 1.payment_intent_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.payment_intent_allocations variant 1.[] fields 1.payment_intent_id variant 1

anyOf variant 1: ID of the payment intent that paid this part of the tip..

- Value shape: string. ID of the payment intent that paid this part of the tip. ID of the payment intent that paid this part of the tip. Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.payment_intent_allocations variant 1.[] fields 1.payment_intent_id variant 2

anyOf variant 2.

- Value shape: null. ID of the payment intent that paid this part of the tip. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.percent

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.percent variant 1

anyOf variant 1: Tip percentage in percentage points, such as `18` for 18%, when the tip is set as a percent..

- Value shape: number. Tip percentage in percentage points, such as `18` for 18%, when the tip is set as a percent. Tip percentage in percentage points, such as `18` for 18%, when the tip is set as a percent. multipleOf: `0.0001`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.percent variant 2

anyOf variant 2.

- Value shape: null. Tip percentage in percentage points, such as `18` for 18%, when the tip is set as a percent. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.status

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.status variant 1

anyOf variant 1: Whether the tip is awaiting payment, paid in full, refunded in part or in full, or canceled before collection..

- Value shape: string. Whether the tip is awaiting payment, paid in full, refunded in part or in full, or canceled before collection. Values: `"requested"`, `"paid"`, `"partially_refunded"`, `"refunded"`, `"canceled"`.

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.status variant 2

anyOf variant 2.

- Value shape: null. Whether the tip is awaiting payment, paid in full, refunded in part or in full, or canceled before collection. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.value_settlement_allocations

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.value_settlement_allocations variant 1

anyOf variant 1: How much of the tip gift cards paid, one entry per gift card redemption that included tip money. Empty when no gift card paid any of the tip..

- Value shape: Array of [TipValueSettlementAllocationPreviousAttributes](../models/TipValueSettlementAllocationPreviousAttributes.md#tipvaluesettlementallocationpreviousattributes). How much of the tip gift cards paid, one entry per gift card redemption that included tip money. Empty when no gift card paid any of the tip. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.value_settlement_allocations variant 2

anyOf variant 2.

- Value shape: null. How much of the tip gift cards paid, one entry per gift card redemption that included tip money. Empty when no gift card paid any of the tip. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.value_settlement_allocations variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The part of the tip this gift card redemption paid. |
| `value_settlement_id` | Optional | string or null | ID of the value settlement Flint recorded for the gift card redemption that paid this part of the tip. `value_settlement_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributestips-variant-1-fields-1value_settlement_allocations-variant-1-fields-1value_settlement_id). |

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.value_settlement_allocations variant 1.[] fields 1.value_settlement_id

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.value_settlement_allocations variant 1.[] fields 1.value_settlement_id variant 1

anyOf variant 1: ID of the value settlement Flint recorded for the gift card redemption that paid this part of the tip..

- Value shape: string. ID of the value settlement Flint recorded for the gift card redemption that paid this part of the tip. ID of the value settlement Flint recorded for the gift card redemption that paid this part of the tip. Example: `"ovst_01KEZF7C00EMVZ016PM34KKFGY"`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.tips variant 1.[] fields 1.value_settlement_allocations variant 1.[] fields 1.value_settlement_id variant 2

anyOf variant 2.

- Value shape: null. ID of the value settlement Flint recorded for the gift card redemption that paid this part of the tip. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.updated_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.version

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.version variant 1

anyOf variant 1: Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied..

- Value shape: integer. Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied. Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied. Format: `int64`. 

### OrderPlacedOnAccountEvent.data fields 1.previous_attributes.version variant 2

anyOf variant 2.

- Value shape: null. Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied. 

