[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderClosedInstalledMerchantsEvent

The `order.closed` webhook payload for the `installed_merchants` event source.

Fields shared by partner webhook payloads.



| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"installed_merchants"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"order.closed"`. |
| `partner_app_id` | Required | string | ID of the partner app that owns the receiving endpoint. Example: `"papp_01KEZF7C00Y8VMXYZ1GNPP3WHV"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `source` | Required | [WebhookEventSource](../models/WebhookEventSource.md#webhookeventsource) and object | The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events. `source`: [field definitions](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource). |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### OrderClosedInstalledMerchantsEvent.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object and [WebhookOrder](../models/WebhookOrder.md#webhookorder) | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`, `loyalty`. `object`: [field definitions](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributes). |

### OrderClosedInstalledMerchantsEvent.data.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `buyer_actions`, `active_payment_attempt`, `payment_collection`, `setup_collection`, `invoice`, `loyalty`.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active_payment_review_id` | Optional | string or null | The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials. Example: `"rev_01KEZF7C00BVBQ00XDFNKB1EF6"`. |
| `authorization_amounts` | Optional | [OrderAuthorizationAmounts](../models/OrderAuthorizationAmounts.md#orderauthorizationamounts) | The amounts authorized and still capturable on the order's payments. The amounts authorized and still capturable on an order's payments, with the authorization expiry. |
| `available_store_credit` | Optional | Array of [OrderGiftCardSelection](../models/OrderGiftCardSelection.md#ordergiftcardselection) | Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available. |
| `billing_contact` | Optional | [BillingContact](../models/BillingContact.md#billingcontact) | Read the order after payment settles for billing details supplied by its Checkout or embedded payment credential. Omitted for buyer credentials and when no billing details were recorded. Billing details from the payment credential in Checkout or an embedded order payment. |
| `buyer_contact` | Optional | [CheckoutBuyerContact](../models/CheckoutBuyerContact.md#checkoutbuyercontact) | Email and phone saved when payment started, from the pay request or checkout session. After payment, Flint can fill an empty phone field on the linked customer and can also fill an empty email field for checkout sessions. Buyer contact supplied with payment or saved during checkout. |
| `buyer_note` | Optional | string | A note to the buyer. |
| `charges` | Required | Array of [OrderCharge](../models/OrderCharge.md#ordercharge) | Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount. |
| `checkout_billing_contact` | Optional | [CheckoutBillingContact](../models/CheckoutBillingContact.md#checkoutbillingcontact) | Read the order after payment settles for billing details supplied by its Checkout or embedded payment credential. Omitted for buyer credentials and when no billing details were recorded. Billing details from the payment credential in Checkout or an embedded order payment. |
| `checkout_session_ids` | Required | Array of string | IDs of the checkout sessions opened for this order. Items: Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. |
| `client_reference` | Optional | string or null | Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. minLength: `1`. maxLength: `255`. |
| `closed_at` | Optional | string | When the order last closed. Present exactly when status is closed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `closed_reason` | Optional | string | Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values. Values: `"invoice_voided"`, `"paid"`, `"closed_by_merchant"`, `"checkout_expired"`, `"written_off"`, `"superseded"`, `"return_resolution_canceled"`, `"other"`. |
| `closed_reason_message` | Optional | string | The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer. |
| `created_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `custom_field_answers` | Optional | Array of [CustomFieldAnswer](../models/CustomFieldAnswer.md#customfieldanswer) | The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_&lt;key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. maxItems: `20`. |
| `customer` | Optional | [ExpandedCustomerSummary](../models/ExpandedCustomerSummary.md#expandedcustomersummary) or null | Customer summary included when `expand` names `customer`; `null` when expanded and no customer is linked. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. |
| `customer_id` | Optional | string | ID of the customer this order belongs to. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `deferred_promotions` | Required | Array of [DeferredPromotion](../models/DeferredPromotion.md#deferredpromotion) | Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred. |
| `delivery` | Optional | [OrderDeliverySummary](../models/OrderDeliverySummary.md#orderdeliverysummary) | Method, type and recipient of governing_delivery_selection_id. The address remains in delivery_destination. Omitted when no shipment or local-delivery selection governs the order. Method, type and recipient of governing_delivery_selection_id. delivery_destination contains the resolved address. These values describe the same selection. |
| `delivery_destination` | Optional | [OrderDeliveryDestination](../models/OrderDeliveryDestination.md#orderdeliverydestination) | The shipment or local-delivery destination committed for this order. Payment freezes this value; fulfillment recipient changes do not replace it. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. Where an order is delivered: the address, the recipient, and where the destination came from. |
| `discounts` | Required | Array of [OrderDiscount](../models/OrderDiscount.md#orderdiscount) | Discounts applied to the order, each with its amount, status, and the line items and charges it covers. |
| `dispute_status` | Optional | string | Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials. Values: [10 declared values](#orderclosedinstalledmerchantseventdataobject-dispute_status-values). |
| `external_reference_id` | Optional | string | Caller-owned identifier for this resource in an external system. maxLength: `255`. Example: `"warehouse-1842"`. |
| `fulfillment_status` | Optional | string | Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required. Values: `"not_fulfilled"`, `"partially_fulfilled"`, `"fulfilled"`, `"canceled"`, `"not_applicable"`, `"closed"`. |
| `fulfillments` | Required | Array of [WebhookSnapshotFulfillment](../models/WebhookSnapshotFulfillment.md#webhooksnapshotfulfillment) | Fulfillments created for the order, each covering a set of its line items. |
| `gift_card_estimate` | Optional | [OrderGiftCardEstimate](../models/OrderGiftCardEstimate.md#ordergiftcardestimate) | An estimate of how the order balance splits between gift cards and the payment processor. An estimate of how an order total splits between gift cards and the payment processor, and whether gift cards can pay it. |
| `gift_card_settlements` | Required | Array of [OrderGiftCardSettlement](../models/OrderGiftCardSettlement.md#ordergiftcardsettlement) | The gift card redemptions applied to the order's payments. |
| `gift_card_tender_enabled` | Required | boolean | Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts. |
| `gift_cards` | Required | Array of [OrderGiftCardSelection](../models/OrderGiftCardSelection.md#ordergiftcardselection) | Gift cards available to pay the order, with each card's available balance. |
| `governing_delivery_selection_id` | Required | string or null | ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection. Example: `"dsel_01KEZF7C00QC35XBXVXQSCEB2D"`. |
| `handover` | Optional | Alternative shapes (see declared variants) | How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover. `handover`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataobjecthandover). |
| `has_unshipped_quantity` | Optional | boolean | Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status. |
| `internal_note` | Optional | string | A note for your team. Buyer reads leave it out. |
| `inventory_exception_reason` | Optional | string | Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added. Values: `"inventory_deduction_failed"`, `"inventory_handoff_failed"`, `"auto_refund_required"`, `"auto_refund_failed"`, `"policy_resolution_failed"`, `"other"`. |
| `inventory_exception_resolution_message` | Optional | string | The merchant note supplied when resolving the inventory exception. It is not shown to the buyer. |
| `inventory_exception_status` | Optional | string | Whether an inventory problem after payment needs attention. Values: `"paid_inventory_failed"`, `"resolved"`. |
| `inventory_reservation_id` | Optional | string | The reservation holding stock for this order, when one exists. Example: `"invr_01KEZF7C0041ENRR0C2NF3AP12"`. |
| `inventory_routing_source` | Optional | [InventoryRoutingSource](../models/InventoryRoutingSource.md#inventoryroutingsource) | Where this order's tracked demand is routed. Required before an order containing tracked variants can hold stock. Where an order, payment link, or reservation routes inventory from: a fixed Location, an inventory allocation policy, or one policy revision. |
| `invoice_id` | Required | string or null | The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. |
| `is_on_payment_terms` | Optional | boolean | Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off. |
| `line_items` | Required | Array of [OrderLineItem](../models/OrderLineItem.md#orderlineitem) | Items the order sells, each with its pricing, tax, and fulfillment quantities. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/CheckoutSession.md#checkoutsessionmetadata). |
| `order_id` | Required | string | Unique identifier for this order, prefixed `ord_`. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `order_number` | Optional | string | Human-readable order number for receipts and merchant reference. |
| `origin` | Optional | string | How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin. Values: `"virtual_terminal"`, `"payment_link"`, `"shop"`, `"checkout"`, `"api"`, `"subscription"`, `"invoice"`. |
| `paid_at` | Required | string or null | When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `payment_intent_ids` | Required | Array of string | IDs of the payment intents created to collect this order. Items: Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. |
| `payment_intents` | Optional | Array of [ExpandedPaymentIntentSummary](../models/ExpandedPaymentIntentSummary.md#expandedpaymentintentsummary) | Payment intents included when `expand` names `payment_intents`. |
| `payment_link_id` | Optional | string | Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example: `"pl_01KEZF7C007WDMA5P9BPZ8J2AM"`. |
| `payment_status` | Required | string | Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount. Values: `"unpaid"`, `"partially_paid"`, `"paid"`. |
| `pending_order_edit_id` | Optional | string or null | The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials. Example: `"oed_01KEZF7C00A6BQ4TBGWFDJ944A"`. |
| `placed_on_account_at` | Optional | string or null | When the buyer placed this order on account at checkout. Null when it was not placed on account. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `prepayment_order_id` | Required | string or null | Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `pricing_amounts` | Required | [PricingAmounts](../models/PricingAmounts.md#pricingamounts) | The order's money totals: subtotal, discounts, charges, tax, requested tip, and total. The money totals for an order or invoice: subtotal, discounts, charges, tax, requested tip, and total. |
| `refund_ids` | Required | Array of string | IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts. Items: Example: `"ref_01KEZF7C003DTD59WKYHEXYQ1K"`. |
| `refund_status` | Required | string | Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count. Values: `"none"`, `"partially_refunded"`, `"refunded"`. |
| `return_credit_settlements` | Required | Array of [OrderReturnCreditSettlement](../models/OrderReturnCreditSettlement.md#orderreturncreditsettlement) | Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money. |
| `return_resolution_id` | Optional | string | ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create. Example: `"retres_01KEZF7C00C7RZJN31W9SGMEQ3"`. |
| `settlement_amounts` | Required | [OrderSettlementAmounts](../models/OrderSettlementAmounts.md#ordersettlementamounts) | How much of the order has been paid, refunded, credited, written off, and settled as tips, and what is still outstanding. The bill settlement amounts plus order overpayments, settled tips, debt discharged by final capture, and value order edits removed. Money collected, returned, waived, and still owed on a bill. Money collected, returned, waived, and still owed on a bill. |
| `shop_id` | Optional | string | ID of the shop that started checkout. Example: `"shop_01KEZF7C005VQBPV4FZHDZPAHE"`. |
| `status` | Required | string | Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Values: `"open"`, `"closed"`. |
| `subscription` | Optional | [ExpandedSubscriptionSummary](../models/ExpandedSubscriptionSummary.md#expandedsubscriptionsummary) or null | Subscription summary included when `expand` names `subscription`; `null` when expanded and this order does not bill a subscription. Present only when `expand` includes `subscription`; `null` when expanded and there is no related subscription. |
| `subscription_cycle` | Optional | integer | Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle. Format: `uint64`. minimum: `0`. |
| `subscription_delivery_changed_at` | Optional | string | Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `subscription_delivery_number` | Required | integer or null | Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order. Format: `uint32`. minimum: `2`. maximum: `24`. |
| `subscription_id` | Optional | string | ID of the subscription this order bills. Absent on an order that isn't from a subscription. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |
| `subscription_plan` | Optional | [ExpandedSubscriptionPlanSummary](../models/ExpandedSubscriptionPlanSummary.md#expandedsubscriptionplansummary) or null | Plan summary included when `expand` names `subscription_plan`; `null` when expanded and this order does not bill a subscription plan. Present only when `expand` includes `subscription_plan`; `null` when expanded and there is no related subscription plan. |
| `subscription_plan_id` | Optional | string | ID of the subscription plan this order bills. Absent on an order that isn't from a subscription. Example: `"plan_01KEZF7C004CY5ZR33XST2AASV"`. |
| `supported_actions` | Optional | Array of string | Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials. Items values: `"close"`, `"pay"`, `"resolve_inventory_exception"`. |
| `tax` | Required | [OrderTax](../models/OrderTax.md#ordertax) | The order's tax state: whether tax is enabled, its status, location, exemption, and per-jurisdiction rows. An order's tax state, including its mode, price mode, status, location, exemption, and tax breakdowns. |
| `ticketed_event` | Optional | [TicketedEvent](../models/TicketedEvent.md#ticketedevent) | Event and tickets this order sold through an event payment link. Absent on other orders. Event details for a ticketed order: name, location, start time, time zone, and the tickets issued. |
| `tips` | Required | Array of [Tip](../models/Tip.md#tip) | Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled. |
| `updated_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied. Format: `int64`. |

#### OrderClosedInstalledMerchantsEvent.data.object dispute_status values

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

### OrderClosedInstalledMerchantsEvent.data.object.handover

How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location_id` | Required | string | Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. |
| `timezone` | Conditional | string | IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC. minLength: `1`. maxLength: `255`. |
| `type` | Conditional | string | Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`, `"pickup"`. |
| `window_end_at` | Conditional | string | End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `window_start_at` | Conditional | string | Promised pickup time, as an RFC 3339 timestamp. Past times are accepted. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

### OrderClosedInstalledMerchantsEvent.data.object.handover variant 1: `type` = `"carry_out"`

anyOf OrderHandover: How the buyer receives goods at a location in place of a delivery selection.; oneOf with type: "carry_out": How the buyer receives goods at a location in place of a delivery selection..

- Required: `type`.
- Optional: `timezone`, `window_end_at`, `window_start_at`.
- Constraints for `type`: Values: `"carry_out"`.

### OrderClosedInstalledMerchantsEvent.data.object.handover variant 2: `type` = `"pickup"`

anyOf OrderHandover: How the buyer receives goods at a location in place of a delivery selection.; oneOf with type: "pickup": How the buyer receives goods at a location in place of a delivery selection..

- Required: `type`.
- Optional: `timezone`, `window_end_at`, `window_start_at`.
- Constraints for `type`: Values: `"pickup"`.

### OrderClosedInstalledMerchantsEvent.data.object.handover variant 3

anyOf variant 2.

- Undeclared: `timezone`, `type`, `window_end_at`, `window_start_at`.

### OrderClosedInstalledMerchantsEvent.data.object.metadata

Field definitions: [CheckoutSession.metadata](../models/CheckoutSession.md#checkoutsessionmetadata).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active_payment_review_id` | Optional | string or null | The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials. `active_payment_review_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesactive_payment_review_id). |
| `authorization_amounts` | Optional | [OrderAuthorizationAmountsPreviousAttributes](../models/OrderAuthorizationAmountsPreviousAttributes.md#orderauthorizationamountspreviousattributes) or null | The amounts authorized and still capturable on the order's payments. |
| `available_store_credit` | Optional | Array of [OrderGiftCardSelectionPreviousAttributes](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributes) or null | Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available. `available_store_credit`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesavailable_store_credit). |
| `billing_contact` | Optional | [BillingContactPreviousAttributes](../models/BillingContactPreviousAttributes.md#billingcontactpreviousattributes) or null | Read the order after payment settles for billing details supplied by its Checkout or embedded payment credential. Omitted for buyer credentials and when no billing details were recorded. |
| `buyer_contact` | Optional | [CheckoutBuyerContactPreviousAttributes](../models/CheckoutBuyerContactPreviousAttributes.md#checkoutbuyercontactpreviousattributes) or null | Email and phone saved when payment started, from the pay request or checkout session. After payment, Flint can fill an empty phone field on the linked customer and can also fill an empty email field for checkout sessions. |
| `buyer_note` | Optional | string or null | A note to the buyer. `buyer_note`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesbuyer_note). |
| `charges` | Optional | Array of [OrderChargePreviousAttributes](../models/OrderChargePreviousAttributes.md#orderchargepreviousattributes) or null | Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount. `charges`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributescharges). |
| `checkout_billing_contact` | Optional | [BillingContactPreviousAttributes](../models/BillingContactPreviousAttributes.md#billingcontactpreviousattributes) or null | Read the order after payment settles for billing details supplied by its Checkout or embedded payment credential. Omitted for buyer credentials and when no billing details were recorded. |
| `checkout_session_ids` | Optional | Array of string or null | IDs of the checkout sessions opened for this order. `checkout_session_ids`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributescheckout_session_ids). |
| `client_reference` | Optional | string or null | Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. `client_reference`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesclient_reference). |
| `closed_at` | Optional | string or null | When the order last closed. Present exactly when status is closed. `closed_at`: [declared alternatives](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesclosed_at). |
| `closed_reason` | Optional | string or null | Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values. Values: `"invoice_voided"`, `"paid"`, `"closed_by_merchant"`, `"checkout_expired"`, `"written_off"`, `"superseded"`, `"return_resolution_canceled"`, `"other"`. `closed_reason`: [declared alternatives](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesclosed_reason). |
| `closed_reason_message` | Optional | string or null | The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer. `closed_reason_message`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesclosed_reason_message). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at). |
| `custom_field_answers` | Optional | Array of [CustomFieldAnswerPreviousAttributes](../models/CustomFieldAnswerPreviousAttributes.md#customfieldanswerpreviousattributes) or null | The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_&lt;key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. `custom_field_answers`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributescustom_field_answers). |
| `customer` | Optional | [ExpandedCustomerSummaryPreviousAttributes](../models/ExpandedCustomerSummaryPreviousAttributes.md#expandedcustomersummarypreviousattributes) or null | Customer summary included when `expand` names `customer`; `null` when expanded and no customer is linked. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. |
| `customer_id` | Optional | string or null | ID of the customer this order belongs to. `customer_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributescustomer_id). |
| `deferred_promotions` | Optional | Array of [DeferredPromotionPreviousAttributes](../models/DeferredPromotionPreviousAttributes.md#deferredpromotionpreviousattributes) or null | Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred. `deferred_promotions`: [declared alternatives](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesdeferred_promotions). |
| `delivery` | Optional | [OrderDeliverySummaryPreviousAttributes](../models/OrderDeliverySummaryPreviousAttributes.md#orderdeliverysummarypreviousattributes) or null | Method, type and recipient of governing_delivery_selection_id. The address remains in delivery_destination. Omitted when no shipment or local-delivery selection governs the order. |
| `delivery_destination` | Optional | [OrderDeliveryDestinationPreviousAttributes](../models/OrderDeliveryDestinationPreviousAttributes.md#orderdeliverydestinationpreviousattributes) or null | The shipment or local-delivery destination committed for this order. Payment freezes this value; fulfillment recipient changes do not replace it. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. |
| `discounts` | Optional | Array of [OrderDiscountPreviousAttributes](../models/OrderDiscountPreviousAttributes.md#orderdiscountpreviousattributes) or null | Discounts applied to the order, each with its amount, status, and the line items and charges it covers. `discounts`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesdiscounts). |
| `dispute_status` | Optional | string or null | Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials. Values: [10 declared values](#orderclosedinstalledmerchantseventdataprevious_attributes-dispute_status-values). `dispute_status`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesdispute_status). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `external_reference_id`: [declared alternatives](../models/BundleArchivedInstalledMerchantsEvent.md#bundlearchivedinstalledmerchantseventdataprevious_attributesexternal_reference_id). |
| `fulfillment_status` | Optional | string or null | Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required. Values: `"not_fulfilled"`, `"partially_fulfilled"`, `"fulfilled"`, `"canceled"`, `"not_applicable"`, `"closed"`. `fulfillment_status`: [declared alternatives](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesfulfillment_status). |
| `fulfillments` | Optional | Array of [FulfillmentPreviousAttributes](../models/FulfillmentPreviousAttributes.md#fulfillmentpreviousattributes) or null | Fulfillments created for the order, each covering a set of its line items. `fulfillments`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesfulfillments). |
| `gift_card_estimate` | Optional | [OrderGiftCardEstimatePreviousAttributes](../models/OrderGiftCardEstimatePreviousAttributes.md#ordergiftcardestimatepreviousattributes) or null | An estimate of how the order balance splits between gift cards and the payment processor. |
| `gift_card_settlements` | Optional | Array of [OrderGiftCardSettlementPreviousAttributes](../models/OrderGiftCardSettlementPreviousAttributes.md#ordergiftcardsettlementpreviousattributes) or null | The gift card redemptions applied to the order's payments. `gift_card_settlements`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesgift_card_settlements). |
| `gift_card_tender_enabled` | Optional | boolean or null | Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts. `gift_card_tender_enabled`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesgift_card_tender_enabled). |
| `gift_cards` | Optional | Array of [OrderGiftCardSelectionPreviousAttributes](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributes) or null | Gift cards available to pay the order, with each card's available balance. `gift_cards`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesgift_cards). |
| `governing_delivery_selection_id` | Optional | string or null | ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection. `governing_delivery_selection_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesgoverning_delivery_selection_id). |
| `handover` | Optional | Alternative shapes (see declared variants) or null | How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover. `handover`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover). |
| `has_unshipped_quantity` | Optional | boolean or null | Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status. `has_unshipped_quantity`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshas_unshipped_quantity). |
| `internal_note` | Optional | string or null | A note for your team. Buyer reads leave it out. `internal_note`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesinternal_note). |
| `inventory_exception_reason` | Optional | string or null | Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added. Values: `"inventory_deduction_failed"`, `"inventory_handoff_failed"`, `"auto_refund_required"`, `"auto_refund_failed"`, `"policy_resolution_failed"`, `"other"`. `inventory_exception_reason`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesinventory_exception_reason). |
| `inventory_exception_resolution_message` | Optional | string or null | The merchant note supplied when resolving the inventory exception. It is not shown to the buyer. `inventory_exception_resolution_message`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesinventory_exception_resolution_message). |
| `inventory_exception_status` | Optional | string or null | Whether an inventory problem after payment needs attention. Values: `"paid_inventory_failed"`, `"resolved"`. `inventory_exception_status`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesinventory_exception_status). |
| `inventory_reservation_id` | Optional | string or null | The reservation holding stock for this order, when one exists. `inventory_reservation_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesinventory_reservation_id). |
| `inventory_routing_source` | Optional | [InventoryRoutingSourcePreviousAttributes](../models/InventoryRoutingSourcePreviousAttributes.md#inventoryroutingsourcepreviousattributes) or null | Where this order's tracked demand is routed. Required before an order containing tracked variants can hold stock. |
| `invoice_id` | Optional | string or null | The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available. `invoice_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesinvoice_id). |
| `is_on_payment_terms` | Optional | boolean or null | Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off. `is_on_payment_terms`: [declared alternatives](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesis_on_payment_terms). |
| `line_items` | Optional | Array of [OrderLineItemPreviousAttributes](../models/OrderLineItemPreviousAttributes.md#orderlineitempreviousattributes) or null | Items the order sells, each with its pricing, tax, and fulfillment quantities. `line_items`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesline_items). |
| `merchant_id` | Optional | string or null | ID of the merchant this resource belongs to. `merchant_id`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributesmerchant_id). |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesmetadata). |
| `order_id` | Optional | string or null | Unique identifier for this order, prefixed `ord_`. `order_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesorder_id). |
| `order_number` | Optional | string or null | Human-readable order number for receipts and merchant reference. `order_number`: [declared alternatives](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesorder_number). |
| `origin` | Optional | string or null | How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin. Values: `"virtual_terminal"`, `"payment_link"`, `"shop"`, `"checkout"`, `"api"`, `"subscription"`, `"invoice"`. `origin`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesorigin). |
| `paid_at` | Optional | string or null | When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. `paid_at`: [declared alternatives](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributespaid_at). |
| `payment_intent_ids` | Optional | Array of string or null | IDs of the payment intents created to collect this order. `payment_intent_ids`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributespayment_intent_ids). |
| `payment_intents` | Optional | Array of [ExpandedPaymentIntentSummaryPreviousAttributes](../models/ExpandedPaymentIntentSummaryPreviousAttributes.md#expandedpaymentintentsummarypreviousattributes) or null | Payment intents included when `expand` names `payment_intents`. `payment_intents`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributespayment_intents). |
| `payment_link_id` | Optional | string or null | Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. `payment_link_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributespayment_link_id). |
| `payment_status` | Optional | string or null | Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount. Values: `"unpaid"`, `"partially_paid"`, `"paid"`. `payment_status`: [declared alternatives](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributespayment_status). |
| `pending_order_edit_id` | Optional | string or null | The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials. `pending_order_edit_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributespending_order_edit_id). |
| `placed_on_account_at` | Optional | string or null | When the buyer placed this order on account at checkout. Null when it was not placed on account. `placed_on_account_at`: [declared alternatives](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesplaced_on_account_at). |
| `prepayment_order_id` | Optional | string or null | Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order. `prepayment_order_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesprepayment_order_id). |
| `pricing_amounts` | Optional | [PricingAmountsPreviousAttributes](../models/PricingAmountsPreviousAttributes.md#pricingamountspreviousattributes) or null | The order's money totals: subtotal, discounts, charges, tax, requested tip, and total. |
| `refund_ids` | Optional | Array of string or null | IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts. `refund_ids`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesrefund_ids). |
| `refund_status` | Optional | string or null | Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count. Values: `"none"`, `"partially_refunded"`, `"refunded"`. `refund_status`: [declared alternatives](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesrefund_status). |
| `return_credit_settlements` | Optional | Array of [OrderReturnCreditSettlementPreviousAttributes](../models/OrderReturnCreditSettlementPreviousAttributes.md#orderreturncreditsettlementpreviousattributes) or null | Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money. `return_credit_settlements`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesreturn_credit_settlements). |
| `return_resolution_id` | Optional | string or null | ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create. `return_resolution_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesreturn_resolution_id). |
| `settlement_amounts` | Optional | [OrderSettlementAmountsPreviousAttributes](../models/OrderSettlementAmountsPreviousAttributes.md#ordersettlementamountspreviousattributes) or null | How much of the order has been paid, refunded, credited, written off, and settled as tips, and what is still outstanding. |
| `shop_id` | Optional | string or null | ID of the shop that started checkout. `shop_id`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesshop_id). |
| `status` | Optional | string or null | Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Values: `"open"`, `"closed"`. `status`: [declared alternatives](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesstatus). |
| `subscription` | Optional | [ExpandedSubscriptionSummaryPreviousAttributes](../models/ExpandedSubscriptionSummaryPreviousAttributes.md#expandedsubscriptionsummarypreviousattributes) or null | Subscription summary included when `expand` names `subscription`; `null` when expanded and this order does not bill a subscription. Present only when `expand` includes `subscription`; `null` when expanded and there is no related subscription. |
| `subscription_cycle` | Optional | integer or null | Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle. `subscription_cycle`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributessubscription_cycle). |
| `subscription_delivery_changed_at` | Optional | string or null | Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it. `subscription_delivery_changed_at`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributessubscription_delivery_changed_at). |
| `subscription_delivery_number` | Optional | integer or null | Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order. `subscription_delivery_number`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributessubscription_delivery_number). |
| `subscription_id` | Optional | string or null | ID of the subscription this order bills. Absent on an order that isn't from a subscription. `subscription_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributessubscription_id). |
| `subscription_plan` | Optional | [ExpandedSubscriptionPlanSummaryPreviousAttributes](../models/ExpandedSubscriptionPlanSummaryPreviousAttributes.md#expandedsubscriptionplansummarypreviousattributes) or null | Plan summary included when `expand` names `subscription_plan`; `null` when expanded and this order does not bill a subscription plan. Present only when `expand` includes `subscription_plan`; `null` when expanded and there is no related subscription plan. |
| `subscription_plan_id` | Optional | string or null | ID of the subscription plan this order bills. Absent on an order that isn't from a subscription. `subscription_plan_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributessubscription_plan_id). |
| `supported_actions` | Optional | Array of string or null | Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials. Items values: `"close"`, `"pay"`, `"resolve_inventory_exception"`. `supported_actions`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributessupported_actions). |
| `tax` | Optional | [OrderTaxPreviousAttributes](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributes) or null | The order's tax state: whether tax is enabled, its status, location, exemption, and per-jurisdiction rows. |
| `ticketed_event` | Optional | [TicketedEventPreviousAttributes](../models/TicketedEventPreviousAttributes.md#ticketedeventpreviousattributes) or null | Event and tickets this order sold through an event payment link. Absent on other orders. |
| `tips` | Optional | Array of [TipPreviousAttributes](../models/TipPreviousAttributes.md#tippreviousattributes) or null | Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled. `tips`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributestips). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at). |
| `version` | Optional | integer or null | Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied. `version`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributesversion). |

#### OrderClosedInstalledMerchantsEvent.data.previous_attributes dispute_status values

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

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.active_payment_review_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.active_payment_review_id variant 1

anyOf variant 1: The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials..

- Value shape: string. The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials. The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials. Example: `"rev_01KEZF7C00BVBQ00XDFNKB1EF6"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.active_payment_review_id variant 2

anyOf variant 2.

- Value shape: null. The earliest open or resolving payment review on this order's counted payments. `null` when no review is open or resolving. List reviews with GET /v1/payment-reviews?order_id=&status=open. Omitted for buyer credentials. Always present with merchant credentials. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.available_store_credit

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.available_store_credit variant 1

anyOf variant 1: Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available..

- Value shape: Array of [OrderGiftCardSelectionPreviousAttributes](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributes). Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.available_store_credit variant 2

anyOf variant 2.

- Value shape: null. Spendable cards linked to the customer authorized to use store credit in this checkout. Available with the headless checkout token for a merchant-named customer or a credential issued by checkout email confirmation. Omitted when no credit is available. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.buyer_note

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.buyer_note variant 1

anyOf variant 1: A note to the buyer..

- Value shape: string. A note to the buyer. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.buyer_note variant 2

anyOf variant 2.

- Value shape: null. A note to the buyer. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.charges

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.charges variant 1

anyOf variant 1: Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount..

- Value shape: Array of [OrderChargePreviousAttributes](../models/OrderChargePreviousAttributes.md#orderchargepreviousattributes). Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.charges variant 2

anyOf variant 2.

- Value shape: null. Charges added to the order, such as delivery or service fees, each with its applied amount, tax, and refunded amount. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.checkout_session_ids

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.checkout_session_ids variant 1

anyOf variant 1: IDs of the checkout sessions opened for this order..

- Value shape: Array of string. IDs of the checkout sessions opened for this order. Items: Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.checkout_session_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the checkout sessions opened for this order. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.client_reference

Declared alternatives: [CheckoutSessionClosedInstalledMerchantsEvent.data.previous_attributes.client_reference](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesclient_reference).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.closed_at

Declared alternatives: [BuyerExpandedOrderSummaryPreviousAttributes.closed_at](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesclosed_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.closed_reason

Declared alternatives: [BuyerExpandedOrderSummaryPreviousAttributes.closed_reason](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesclosed_reason).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.closed_reason_message

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.closed_reason_message variant 1

anyOf variant 1: The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer..

- Value shape: string. The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.closed_reason_message variant 2

anyOf variant 2.

- Value shape: null. The caller note supplied when closing the order. System closures leave it absent. It is not shown to the buyer. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.created_at

Declared alternatives: [ApiKeyRevokedEvent.data.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.custom_field_answers

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.custom_field_answers variant 1

anyOf variant 1: The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials..

- Value shape: (Array of ([CustomFieldAnswerPreviousAttributes](../models/CustomFieldAnswerPreviousAttributes.md#customfieldanswerpreviousattributes) and ([CustomFieldAnswerTextPreviousAttributes](../models/CustomFieldAnswerTextPreviousAttributes.md#customfieldanswertextpreviousattributes) or [CustomFieldAnswerTextareaPreviousAttributes](../models/CustomFieldAnswerTextareaPreviousAttributes.md#customfieldanswertextareapreviousattributes) or [CustomFieldAnswerDropdownPreviousAttributes](../models/CustomFieldAnswerDropdownPreviousAttributes.md#customfieldanswerdropdownpreviousattributes) or [CustomFieldAnswerCheckboxPreviousAttributes](../models/CustomFieldAnswerCheckboxPreviousAttributes.md#customfieldanswercheckboxpreviousattributes)))). The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. maxItems: `20`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.custom_field_answers variant 2

anyOf variant 2.

- Value shape: null. The buyer’s answers in question order. Flint records payment link answers when the link is resolved and session-defined answers when payment starts. Each answer keeps the field’s key, label, and type from that moment. Session-defined checkboxes appear even when unchecked. Older payment link orders can instead have answers in metadata as custom_field_<key>. Deleting the customer removes the answers. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.customer_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.customer_id variant 1

anyOf variant 1: ID of the customer this order belongs to..

- Value shape: string. ID of the customer this order belongs to. ID of the customer this order belongs to. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.customer_id variant 2

anyOf variant 2.

- Value shape: null. ID of the customer this order belongs to. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.deferred_promotions

Declared alternatives: [BuyerExpandedOrderSummaryPreviousAttributes.deferred_promotions](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesdeferred_promotions).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.discounts

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.discounts variant 1

anyOf variant 1: Discounts applied to the order, each with its amount, status, and the line items and charges it covers..

- Value shape: Array of [OrderDiscountPreviousAttributes](../models/OrderDiscountPreviousAttributes.md#orderdiscountpreviousattributes). Discounts applied to the order, each with its amount, status, and the line items and charges it covers. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.discounts variant 2

anyOf variant 2.

- Value shape: null. Discounts applied to the order, each with its amount, status, and the line items and charges it covers. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.dispute_status

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.dispute_status variant 1

anyOf variant 1: Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials..

- Value shape: string. Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials. Values: `"none"`, `"inquiry_needs_response"`, `"inquiry_under_review"`, `"inquiry_closed"`, `"needs_response"`, `"under_review"`, `"won"`, `"lost"`, `"prevented"`, `"other"`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.dispute_status variant 2

anyOf variant 2.

- Value shape: null. Aggregate dispute state across the order's counted payment intents, excluding payment_returned. Always returned to merchant credentials and omitted from buyer reads. Open states take precedence in this order: needs_response, under_review, inquiry_needs_response, inquiry_under_review, other. Otherwise the most severe closed state wins: lost, won, prevented, inquiry_closed; none when no disputes count. List individual cases with GET /v1/disputes?order_id={order_id}. Always present with merchant credentials. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.external_reference_id

Declared alternatives: [BundleArchivedInstalledMerchantsEvent.data.previous_attributes.external_reference_id](../models/BundleArchivedInstalledMerchantsEvent.md#bundlearchivedinstalledmerchantseventdataprevious_attributesexternal_reference_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillment_status

Declared alternatives: [BuyerExpandedOrderSummaryPreviousAttributes.fulfillment_status](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesfulfillment_status).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1

anyOf variant 1: Fulfillments created for the order, each covering a set of its line items..

- Value shape: Array of [FulfillmentPreviousAttributes](../models/FulfillmentPreviousAttributes.md#fulfillmentpreviousattributes). Fulfillments created for the order, each covering a set of its line items. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 2

anyOf variant 2.

- Value shape: null. Fulfillments created for the order, each covering a set of its line items. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active_hold` | Optional | [FulfillmentHoldPreviousAttributes](../models/FulfillmentHoldPreviousAttributes.md#fulfillmentholdpreviousattributes) or null | Current hold details. Present exactly when status is on_hold. |
| `automatic_completion_at` | Optional | string or null | Earliest time Flint can complete this shipment fulfillment automatically. Null when automatic completion does not apply. A timestamp in the past means the shipment is due for the next hourly run. `automatic_completion_at`: [declared alternatives](../models/FulfillmentPreviousAttributes.md#fulfillmentpreviousattributesautomatic_completion_at). |
| `charges` | Optional | Array of [FulfillmentChargeLinkPreviousAttributes](../models/FulfillmentChargeLinkPreviousAttributes.md#fulfillmentchargelinkpreviousattributes) or null | Order charges associated with this fulfillment. `charges`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributescharges). |
| `completed_at` | Optional | string or null | When the fulfillment was completed. Mirrors the completion time for its type: delivered_at for shipment, local delivery, and digital fulfillments, picked_up_at for pickup, service_details.completed_at for service fulfillments, and the order's paid_at for handovers completed at payment. Omitted until a completion time is recorded. `completed_at`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributescompleted_at). |
| `created_at` | Optional | string or null | When the fulfillment was created, in RFC3339 format. `created_at`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributescreated_at). |
| `customer_id` | Optional | string or null | Customer receiving this fulfillment, when one is set. `customer_id`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributescustomer_id). |
| `delivery_choice_group_id` | Optional | string or null | Delivery choice group that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. `delivery_choice_group_id`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdelivery_choice_group_id). |
| `delivery_execution_leg_id` | Optional | string or null | Execution leg of the selected delivery option that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. `delivery_execution_leg_id`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdelivery_execution_leg_id). |
| `delivery_method_id` | Optional | string or null | Delivery method chosen for this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Also `null` when it was created before this field was added. Always present with merchant credentials. `delivery_method_id`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdelivery_method_id). |
| `delivery_selection_id` | Optional | string or null | Delivery selection that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. `delivery_selection_id`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdelivery_selection_id). |
| `device_id` | Optional | string or null | Device associated with the fulfillment, when one is recorded. `device_id`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdevice_id). |
| `digital_details` | Optional | [DigitalFulfillmentDetailsPreviousAttributes](../models/DigitalFulfillmentDetailsPreviousAttributes.md#digitalfulfillmentdetailspreviousattributes) or null | Delivery URL and completion time for a digital fulfillment. |
| `dispatched_at` | Optional | string or null | First time this fulfillment reached dispatched. `dispatched_at`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdispatched_at). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `external_reference_id`: [declared alternatives](../models/BundleArchivedInstalledMerchantsEvent.md#bundlearchivedinstalledmerchantseventdataprevious_attributesexternal_reference_id). |
| `fulfillment_id` | Optional | string or null | Stable identifier of the fulfillment. `fulfillment_id`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesfulfillment_id). |
| `idempotency_key` | Optional | string or null | The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field. `idempotency_key`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesidempotency_key). |
| `line_items` | Optional | Array of [FulfillmentLineItemPreviousAttributes](../models/FulfillmentLineItemPreviousAttributes.md#fulfillmentlineitempreviousattributes) or null | Order lines and quantities allocated to this fulfillment. `line_items`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesline_items). |
| `local_delivery_details` | Optional | [DeliveryFulfillmentDetailsPreviousAttributes](../models/DeliveryFulfillmentDetailsPreviousAttributes.md#deliveryfulfillmentdetailspreviousattributes) or null | Courier, delivery window, and handoff details for a local delivery fulfillment. |
| `location_id` | Optional | string or null | Merchant location responsible for this fulfillment. `location_id`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributeslocation_id). |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) or null | Caller-owned key-value metadata associated with the fulfillment. `metadata`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesmetadata). |
| `order` | Optional | [ExpandedOrderSummaryPreviousAttributes](../models/ExpandedOrderSummaryPreviousAttributes.md#expandedordersummarypreviousattributes) or null | Order summary returned when the order relationship is expanded. Present only when `expand` includes `order`; `null` when expanded and there is no related order. |
| `order_id` | Optional | string or null | Order whose items this fulfillment delivers. `order_id`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesorder_id). |
| `order_number` | Optional | string or null | Human-readable number of the order this fulfillment belongs to. Omitted when the order has no number. `order_number`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesorder_number). |
| `outcome` | Optional | [FulfillmentOutcomePreviousAttributes](../models/FulfillmentOutcomePreviousAttributes.md#fulfillmentoutcomepreviousattributes) or null | Terminal outcome details. Present exactly when status is no_show. |
| `packages` | Optional | Array of [ExpandedPackageSummaryPreviousAttributes](../models/ExpandedPackageSummaryPreviousAttributes.md#expandedpackagesummarypreviousattributes) or null | Packages associated with this fulfillment. `packages`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributespackages). |
| `packed_at` | Optional | string or null | First time this fulfillment reached packed. `packed_at`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributespacked_at). |
| `picked_at` | Optional | string or null | First time this fulfillment reached picked. `picked_at`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributespicked_at). |
| `pickup_details` | Optional | [PickupFulfillmentDetailsPreviousAttributes](../models/PickupFulfillmentDetailsPreviousAttributes.md#pickupfulfillmentdetailspreviousattributes) or null | Pickup window, pickup mode, and handoff times for a pickup fulfillment. |
| `recipient` | Optional | [FulfillmentRecipientPreviousAttributes](../models/FulfillmentRecipientPreviousAttributes.md#fulfillmentrecipientpreviousattributes) or null | Omitted for a checkout session credential that doesn't act for the customer the buyer verified. |
| `scheduled_start_at` | Optional | string or null | Derived start of the service schedule or pickup, local delivery, or shipment window. Null when no schedule is booked, including digital fulfillments. Details remain the authoritative schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last descending. Sorting by due_at compares this same value with nulls last ascending and first descending. Ties use fulfillment_id in the same direction. `scheduled_start_at`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesscheduled_start_at). |
| `service_details` | Optional | [ServiceFulfillmentDetailsPreviousAttributes](../models/ServiceFulfillmentDetailsPreviousAttributes.md#servicefulfillmentdetailspreviousattributes) or null | Schedule and completion details for a service fulfillment. |
| `shipment_details` | Optional | [ShipmentFulfillmentDetailsPreviousAttributes](../models/ShipmentFulfillmentDetailsPreviousAttributes.md#shipmentfulfillmentdetailspreviousattributes) or null | Shipping schedule and ship time for a shipment fulfillment. Present only on shipment fulfillments with at least one value. |
| `shipments` | Optional | Array of [ExpandedShipmentSummaryPreviousAttributes](../models/ExpandedShipmentSummaryPreviousAttributes.md#expandedshipmentsummarypreviousattributes) or null | Shipments associated with this fulfillment. `shipments`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesshipments). |
| `status` | Optional | string or null | Current fulfillment lifecycle status. Read supported_actions for available transitions. - `pending`: Work has not started and has not been accepted. Approval may be required before work can begin. - `accepted`: The provider accepted the fulfillment; work has not started. - `on_hold`: Work is paused. Release the hold to restore active_hold.previous_status, or use a supported forward action. - `in_progress`: Work has started and is not yet ready or complete. - `ready`: The fulfillment is ready for pickup, handoff, or completion. - `completed`: All fulfillment work completed successfully. - `canceled`: The fulfillment was intentionally canceled and will not continue. - `failed`: The fulfillment could not be completed. Resolve the recorded reason before creating replacement work. - `scheduled`: The fulfillment is scheduled for its recorded service or pickup window. - `preparing`: Warehouse or provider preparation is underway. - `picked`: The assigned items have been picked. - `packed`: The assigned items have been packed. - `dispatched`: The fulfillment left its origin for delivery or handoff. - `no_show`: A service appointment was missed. Read outcome for the recorded reason. Values: [14 declared values](#orderclosedinstalledmerchantseventdataprevious_attributesfulfillments-variant-1-fields-1-status-values). `status`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesstatus). |
| `supported_actions` | Optional | Array of string or null | Read-only lifecycle actions accepted now, based on the fulfillment, its order payment status, holds, and shipment progress. Empty when none are available. Values name the verb route with hyphens replaced by underscores. Always present with merchant credentials. Items values: [14 declared values](#orderclosedinstalledmerchantseventdataprevious_attributesfulfillments-variant-1-fields-1-supported_actions--values). `supported_actions`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributessupported_actions). |
| `terminal_at` | Optional | string or null | When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This records the state transition; completed_at records completion evidence supplied for the fulfillment. `terminal_at`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesterminal_at). |
| `type` | Optional | string or null | How the items are delivered: shipment, pickup, local delivery, digital delivery, or service. Values: `"shipment"`, `"pickup"`, `"local_delivery"`, `"digital"`, `"service"`, `"handover"`. `type`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributestype). |
| `updated_at` | Optional | string or null | When the fulfillment was last updated, in RFC3339 format. `updated_at`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesupdated_at). |
| `version` | Optional | integer or null | Monotonic fulfillment version for expected_version checks. `version`: [declared alternatives](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesversion). |

#### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1 status values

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

#### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1 supported_actions [] values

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

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.automatic_completion_at

Declared alternatives: [FulfillmentPreviousAttributes.automatic_completion_at](../models/FulfillmentPreviousAttributes.md#fulfillmentpreviousattributesautomatic_completion_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.charges

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.charges](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributescharges).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.completed_at

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.completed_at](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributescompleted_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.created_at

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.created_at](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributescreated_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.customer_id

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.customer_id](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributescustomer_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.delivery_choice_group_id

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.delivery_choice_group_id](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdelivery_choice_group_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.delivery_execution_leg_id

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.delivery_execution_leg_id](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdelivery_execution_leg_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.delivery_method_id

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.delivery_method_id](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdelivery_method_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.delivery_selection_id

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.delivery_selection_id](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdelivery_selection_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.device_id

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.device_id](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdevice_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.dispatched_at

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.dispatched_at](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesdispatched_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.external_reference_id

Declared alternatives: [BundleArchivedInstalledMerchantsEvent.data.previous_attributes.external_reference_id](../models/BundleArchivedInstalledMerchantsEvent.md#bundlearchivedinstalledmerchantseventdataprevious_attributesexternal_reference_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.fulfillment_id

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.fulfillment_id](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesfulfillment_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.idempotency_key

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.idempotency_key](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesidempotency_key).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.line_items

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.line_items](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesline_items).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.location_id

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.location_id](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributeslocation_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.metadata

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.metadata](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesmetadata).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.order_id

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.order_id](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesorder_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.order_number

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.order_number](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesorder_number).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.packages

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.packages](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributespackages).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.packed_at

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.packed_at](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributespacked_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.picked_at

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.picked_at](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributespicked_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.scheduled_start_at

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.scheduled_start_at](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesscheduled_start_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.shipments

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.shipments](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesshipments).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.status

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.status](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesstatus).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.supported_actions

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.supported_actions](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributessupported_actions).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.terminal_at

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.terminal_at](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesterminal_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.type

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.type](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributestype).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.updated_at

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.updated_at](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesupdated_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.fulfillments variant 1.[] fields 1.version

Declared alternatives: [FulfillmentCanceledInstalledMerchantsEvent.data.previous_attributes.version](../models/FulfillmentCanceledInstalledMerchantsEvent.md#fulfillmentcanceledinstalledmerchantseventdataprevious_attributesversion).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.gift_card_settlements

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.gift_card_settlements variant 1

anyOf variant 1: The gift card redemptions applied to the order's payments..

- Value shape: Array of [OrderGiftCardSettlementPreviousAttributes](../models/OrderGiftCardSettlementPreviousAttributes.md#ordergiftcardsettlementpreviousattributes). The gift card redemptions applied to the order's payments. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.gift_card_settlements variant 2

anyOf variant 2.

- Value shape: null. The gift card redemptions applied to the order's payments. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.gift_card_tender_enabled

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.gift_card_tender_enabled variant 1

anyOf variant 1: Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts..

- Value shape: boolean. Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.gift_card_tender_enabled variant 2

anyOf variant 2.

- Value shape: null. Whether gift cards can pay for this order now. Gift cards pay only USD orders that still accept changes, are not subscription purchases, and whose merchant has at least one gift card that is not closed in this environment. Gift cards cannot fund gift card purchases; this is false when those purchases leave no amount eligible for gift card tender. Recomputed on each read; a spent but open card still counts. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.gift_cards

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.gift_cards variant 1

anyOf variant 1: Gift cards available to pay the order, with each card's available balance..

- Value shape: Array of [OrderGiftCardSelectionPreviousAttributes](../models/OrderGiftCardSelectionPreviousAttributes.md#ordergiftcardselectionpreviousattributes). Gift cards available to pay the order, with each card's available balance. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.gift_cards variant 2

anyOf variant 2.

- Value shape: null. Gift cards available to pay the order, with each card's available balance. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.governing_delivery_selection_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.governing_delivery_selection_id variant 1

anyOf variant 1: ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection..

- Value shape: string. ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection. ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection. Example: `"dsel_01KEZF7C00QC35XBXVXQSCEB2D"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.governing_delivery_selection_id variant 2

anyOf variant 2.

- Value shape: null. ID of the delivery selection that governs this order, including pickup choices without a delivery destination: the checkout's provisional selection before payment, and the selection a payment committed after. Read it with GET /v1/delivery-selections/{delivery_selection_id}. Null when no selection governs the order. While set, change the destination through the delivery selection. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover

How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location_id` | Conditional | string or null | Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. `location_id`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1location_id). |
| `timezone` | Conditional | string or null | IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC. `timezone`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1timezone). |
| `type` | Conditional | (string or null) | Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`, `"pickup"`. `type`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1type), [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-2type). |
| `window_end_at` | Conditional | string or null | End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later. `window_end_at`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1window_end_at). |
| `window_start_at` | Conditional | string or null | Promised pickup time, as an RFC 3339 timestamp. Past times are accepted. `window_start_at`: [declared alternatives](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1window_start_at). |

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1: `type` = `"carry_out"`

anyOf variant 1: How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover.; anyOf OrderHandoverPreviousAttributes; anyOf OrderHandoverCarryOutPreviousAttributes.

- Optional: `location_id`, `timezone`, `type`, `window_end_at`, `window_start_at`.
- Constraints for `type`: Values: `"carry_out"`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 2: `type` = `"pickup"`

anyOf variant 1: How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover.; anyOf OrderHandoverPreviousAttributes; anyOf OrderHandoverPickupPreviousAttributes.

- Optional: `location_id`, `timezone`, `type`, `window_end_at`, `window_start_at`.
- Constraints for `type`: Values: `"pickup"`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 3

anyOf variant 1: How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover.; anyOf variant 2.

- Optional: `location_id`.
- Undeclared: `timezone`, `type`, `window_end_at`, `window_start_at`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 4

anyOf variant 2.

- Undeclared: `location_id`, `timezone`, `type`, `window_end_at`, `window_start_at`.
- Value shape: null. How the buyer receives goods at a location in place of a delivery selection. Payment records a completed carry-out or creates an open pickup. Absent without a handover. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.location_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.location_id variant 1

anyOf variant 1: Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location..

- Value shape: string. Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.location_id variant 2

anyOf variant 2.

- Value shape: null. Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.timezone

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.timezone variant 1

anyOf variant 1: IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC..

- Value shape: string. IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC. IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC. minLength: `1`. maxLength: `255`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.timezone variant 2

anyOf variant 2.

- Value shape: null. IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.type

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.type variant 1

anyOf group 1 variant 1: Selects whether goods are handed over at payment or held for pickup..

- Value shape: string. Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`, `"pickup"`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. Selects whether goods are handed over at payment or held for pickup. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.type variant 3

anyOf group 2 variant 1: Selects whether goods are handed over at payment or held for pickup..

- Value shape: string. Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.window_end_at

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.window_end_at variant 1

anyOf variant 1: End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later..

- Value shape: string. End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later. End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.window_end_at variant 2

anyOf variant 2.

- Value shape: null. End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.window_start_at

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.window_start_at variant 1

anyOf variant 1: Promised pickup time, as an RFC 3339 timestamp. Past times are accepted..

- Value shape: string. Promised pickup time, as an RFC 3339 timestamp. Past times are accepted. Promised pickup time, as an RFC 3339 timestamp. Past times are accepted. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.window_start_at variant 2

anyOf variant 2.

- Value shape: null. Promised pickup time, as an RFC 3339 timestamp. Past times are accepted. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 2.location_id

Declared alternatives: [OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.location_id](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1location_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 2.timezone

Declared alternatives: [OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.timezone](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1timezone).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 2.type

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 2.type variant 1

anyOf group 1 variant 1: Selects whether goods are handed over at payment or held for pickup..

- Value shape: string. Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`, `"pickup"`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 2.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. Selects whether goods are handed over at payment or held for pickup. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 2.type variant 3

anyOf group 2 variant 1: Selects whether goods are handed over at payment or held for pickup..

- Value shape: string. Selects whether goods are handed over at payment or held for pickup. Values: `"pickup"`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 2.window_end_at

Declared alternatives: [OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.window_end_at](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1window_end_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 2.window_start_at

Declared alternatives: [OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.window_start_at](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1window_start_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 3.location_id

Declared alternatives: [OrderClosedInstalledMerchantsEvent.data.previous_attributes.handover variant 1.location_id](../models/OrderClosedInstalledMerchantsEvent.md#orderclosedinstalledmerchantseventdataprevious_attributeshandover-variant-1location_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.has_unshipped_quantity

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.has_unshipped_quantity variant 1

anyOf variant 1: Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status..

- Value shape: boolean. Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.has_unshipped_quantity variant 2

anyOf variant 2.

- Value shape: null. Whether any quantity is still waiting for handoff. True when fulfillment_status is not_fulfilled or partially_fulfilled and the order has unassigned quantity or a shipment, pickup, or local delivery in pending, accepted, scheduled, in_progress, preparing, picked, packed, or on_hold. Ready shipments and local deliveries still count. Ready pickups, dispatched fulfillments, and completed fulfillments count as handed over. Failed and no-show fulfillments count only through quantity they release. This field is computed at read time and is independent of payment status. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.internal_note

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.internal_note variant 1

anyOf variant 1: A note for your team. Buyer reads leave it out..

- Value shape: string. A note for your team. Buyer reads leave it out. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.internal_note variant 2

anyOf variant 2.

- Value shape: null. A note for your team. Buyer reads leave it out. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_exception_reason

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_exception_reason variant 1

anyOf variant 1: Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added..

- Value shape: string. Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added. Values: `"inventory_deduction_failed"`, `"inventory_handoff_failed"`, `"auto_refund_required"`, `"auto_refund_failed"`, `"policy_resolution_failed"`, `"other"`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_exception_reason variant 2

anyOf variant 2.

- Value shape: null. Why inventory could not be committed after payment. The cause remains after resolution. Omitted when no reason was recorded. Unrecognized reasons are returned as other; new values may be added. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_exception_resolution_message

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_exception_resolution_message variant 1

anyOf variant 1: The merchant note supplied when resolving the inventory exception. It is not shown to the buyer..

- Value shape: string. The merchant note supplied when resolving the inventory exception. It is not shown to the buyer. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_exception_resolution_message variant 2

anyOf variant 2.

- Value shape: null. The merchant note supplied when resolving the inventory exception. It is not shown to the buyer. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_exception_status

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_exception_status variant 1

anyOf variant 1: Whether an inventory problem after payment needs attention..

- Value shape: string. Whether an inventory problem after payment needs attention. Values: `"paid_inventory_failed"`, `"resolved"`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_exception_status variant 2

anyOf variant 2.

- Value shape: null. Whether an inventory problem after payment needs attention. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_reservation_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_reservation_id variant 1

anyOf variant 1: The reservation holding stock for this order, when one exists..

- Value shape: string. The reservation holding stock for this order, when one exists. The reservation holding stock for this order, when one exists. Example: `"invr_01KEZF7C0041ENRR0C2NF3AP12"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.inventory_reservation_id variant 2

anyOf variant 2.

- Value shape: null. The reservation holding stock for this order, when one exists. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.invoice_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.invoice_id variant 1

anyOf variant 1: The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available..

- Value shape: string. The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available. The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.invoice_id variant 2

anyOf variant 2.

- Value shape: null. The invoice associated with this order. Null when the order has no linked invoice. A replacement invoice updates this ID. Voiding an invoice preserves the link except when a subscription renewal resumes payment on its order after stock becomes available. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.is_on_payment_terms

Declared alternatives: [BuyerExpandedOrderSummaryPreviousAttributes.is_on_payment_terms](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesis_on_payment_terms).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.line_items

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.line_items variant 1

anyOf variant 1: Items the order sells, each with its pricing, tax, and fulfillment quantities..

- Value shape: Array of [OrderLineItemPreviousAttributes](../models/OrderLineItemPreviousAttributes.md#orderlineitempreviousattributes). Items the order sells, each with its pricing, tax, and fulfillment quantities. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.line_items variant 2

anyOf variant 2.

- Value shape: null. Items the order sells, each with its pricing, tax, and fulfillment quantities. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.merchant_id

Declared alternatives: [ApiKeyRevokedEvent.data.previous_attributes.merchant_id](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributesmerchant_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.metadata

Declared alternatives: [CheckoutSessionClosedInstalledMerchantsEvent.data.previous_attributes.metadata](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesmetadata).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.order_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.order_id variant 1

anyOf variant 1: Unique identifier for this order, prefixed `ord_`..

- Value shape: string. Unique identifier for this order, prefixed `ord_`. Unique identifier for this order, prefixed `ord_`. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.order_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this order, prefixed `ord_`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.order_number

Declared alternatives: [BuyerExpandedOrderSummaryPreviousAttributes.order_number](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesorder_number).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.origin

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.origin variant 1

anyOf variant 1: How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin..

- Value shape: string. How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin. Values: `"virtual_terminal"`, `"payment_link"`, `"shop"`, `"checkout"`, `"api"`, `"subscription"`, `"invoice"`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.origin variant 2

anyOf variant 2.

- Value shape: null. How the order was created. invoice means a Quick Pay invoice created the order; attaching an invoice to an existing order preserves its origin. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.paid_at

Declared alternatives: [BuyerExpandedOrderSummaryPreviousAttributes.paid_at](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributespaid_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.payment_intent_ids

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.payment_intent_ids variant 1

anyOf variant 1: IDs of the payment intents created to collect this order..

- Value shape: Array of string. IDs of the payment intents created to collect this order. Items: Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.payment_intent_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the payment intents created to collect this order. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.payment_intents

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.payment_intents variant 1

anyOf variant 1: Payment intents included when `expand` names `payment_intents`..

- Value shape: Array of [ExpandedPaymentIntentSummaryPreviousAttributes](../models/ExpandedPaymentIntentSummaryPreviousAttributes.md#expandedpaymentintentsummarypreviousattributes). Payment intents included when `expand` names `payment_intents`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.payment_intents variant 2

anyOf variant 2.

- Value shape: null. Payment intents included when `expand` names `payment_intents`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.payment_link_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.payment_link_id variant 1

anyOf variant 1: Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders..

- Value shape: string. Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. Example: `"pl_01KEZF7C007WDMA5P9BPZ8J2AM"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.payment_link_id variant 2

anyOf variant 2.

- Value shape: null. Payment link that created this order or started the subscription it renews. Absent for other orders. Filter GET /v1/orders by payment_link_id to list a link's orders. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.payment_status

Declared alternatives: [BuyerExpandedOrderSummaryPreviousAttributes.payment_status](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributespayment_status).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.pending_order_edit_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.pending_order_edit_id variant 1

anyOf variant 1: The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials..

- Value shape: string. The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials. The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials. Example: `"oed_01KEZF7C00A6BQ4TBGWFDJ944A"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.pending_order_edit_id variant 2

anyOf variant 2.

- Value shape: null. The order edit waiting for its balance payment. While it is set, the units that edit removes can't join a fulfillment and the order refuses another edit. `null` when there is none. Omitted for buyer credentials. Always present with merchant credentials. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.placed_on_account_at

Declared alternatives: [BuyerExpandedOrderSummaryPreviousAttributes.placed_on_account_at](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesplaced_on_account_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.prepayment_order_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.prepayment_order_id variant 1

anyOf variant 1: Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order..

- Value shape: string. Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order. Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.prepayment_order_id variant 2

anyOf variant 2.

- Value shape: null. Order that paid for this prepaid delivery. Null when this is not a prepaid delivery order. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.refund_ids

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.refund_ids variant 1

anyOf variant 1: IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts..

- Value shape: Array of string. IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts. Items: Example: `"ref_01KEZF7C003DTD59WKYHEXYQ1K"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.refund_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the refunds that name this order. This includes refunds Flint makes to return a payment it couldn't accept (`reason` `payment_returned`), which never count toward `refund_status` or the order's refunded amounts. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.refund_status

Declared alternatives: [BuyerExpandedOrderSummaryPreviousAttributes.refund_status](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesrefund_status).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.return_credit_settlements

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.return_credit_settlements variant 1

anyOf variant 1: Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money..

- Value shape: Array of [OrderReturnCreditSettlementPreviousAttributes](../models/OrderReturnCreditSettlementPreviousAttributes.md#orderreturncreditsettlementpreviousattributes). Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.return_credit_settlements variant 2

anyOf variant 2.

- Value shape: null. Value applied to this order from items the buyer returned, such as an exchange's replacement order. Included in settlement_amounts.paid_money. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.return_resolution_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.return_resolution_id variant 1

anyOf variant 1: ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create..

- Value shape: string. ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create. ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create. Example: `"retres_01KEZF7C00C7RZJN31W9SGMEQ3"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.return_resolution_id variant 2

anyOf variant 2.

- Value shape: null. ID of the return resolution that created this order as a replacement. Omitted for orders a return did not create. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.shop_id

Declared alternatives: [CheckoutSessionClosedInstalledMerchantsEvent.data.previous_attributes.shop_id](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesshop_id).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.status

Declared alternatives: [BuyerExpandedOrderSummaryPreviousAttributes.status](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributesstatus).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_cycle

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_cycle variant 1

anyOf variant 1: Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle..

- Value shape: integer. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle. Format: `uint64`. minimum: `0`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_cycle variant 2

anyOf variant 2.

- Value shape: null. Charged subscription cycle associated with this order. Signup is cycle 1; unpaid retries and skipped renewals do not advance the cycle. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_delivery_changed_at

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_delivery_changed_at variant 1

anyOf variant 1: Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it..

- Value shape: string. Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it. Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_delivery_changed_at variant 2

anyOf variant 2.

- Value shape: null. Time the subscriber changed delivery after this paid renewal was prepared. The order keeps its committed destination until you correct it or refund and replace it. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_delivery_number

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_delivery_number variant 1

anyOf variant 1: Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order..

- Value shape: integer. Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order. Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order. Format: `uint32`. minimum: `2`. maximum: `24`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_delivery_number variant 2

anyOf variant 2.

- Value shape: null. Position of this delivery among the deliveries one charge paid for, starting at 2. Null when this is not a prepaid delivery order. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_id variant 1

anyOf variant 1: ID of the subscription this order bills. Absent on an order that isn't from a subscription..

- Value shape: string. ID of the subscription this order bills. Absent on an order that isn't from a subscription. ID of the subscription this order bills. Absent on an order that isn't from a subscription. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_id variant 2

anyOf variant 2.

- Value shape: null. ID of the subscription this order bills. Absent on an order that isn't from a subscription. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_plan_id

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_plan_id variant 1

anyOf variant 1: ID of the subscription plan this order bills. Absent on an order that isn't from a subscription..

- Value shape: string. ID of the subscription plan this order bills. Absent on an order that isn't from a subscription. ID of the subscription plan this order bills. Absent on an order that isn't from a subscription. Example: `"plan_01KEZF7C004CY5ZR33XST2AASV"`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.subscription_plan_id variant 2

anyOf variant 2.

- Value shape: null. ID of the subscription plan this order bills. Absent on an order that isn't from a subscription. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.supported_actions

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials..

- Value shape: Array of string. Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials. Items values: `"close"`, `"pay"`, `"resolve_inventory_exception"`.

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts now, independent of permissions. Includes close when closure is allowed, and pay while open without an active attempt and with an outstanding balance or payment-method setup available. Always present with merchant credentials. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.tips

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.tips variant 1

anyOf variant 1: Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled..

- Value shape: Array of [TipPreviousAttributes](../models/TipPreviousAttributes.md#tippreviousattributes). Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.tips variant 2

anyOf variant 2.

- Value shape: null. Tips on the order, each with its requested, settled, and refunded amounts. A tip cleared before payment stays listed as canceled. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.updated_at

Declared alternatives: [ApiKeyRevokedEvent.data.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at).

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.version

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.version variant 1

anyOf variant 1: Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied..

- Value shape: integer. Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied. Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied. Format: `int64`. 

### OrderClosedInstalledMerchantsEvent.data.previous_attributes.version variant 2

anyOf variant 2.

- Value shape: null. Order version for optimistic concurrency. Send this value as the expected version when changing the order. Increases with every change to the order. Ignore an order webhook snapshot whose version is lower than one you have already applied. 

### OrderClosedInstalledMerchantsEvent.source

Field definitions: [BalanceTransactionCreatedInstalledMerchantsEvent.source](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource).

