[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutSessionPlacedEvent

The `checkout_session.placed` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [CheckoutSessionPlacedEventData](../models/CheckoutSessionPlacedEventData.md#checkoutsessionplacedeventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"checkout_session.placed"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | [CheckoutSessionPlacedEventRequest](../models/CheckoutSessionPlacedEventRequest.md#checkoutsessionplacedeventrequest) or null | The originating request. `null` when the event has no originating request ID. |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### CheckoutSessionPlacedEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `can_place_on_account`, `on_account_unavailable_reason`, `on_account_terms`, `custom_field_values`, `url`, `recovery_payment_attempt_id`, `recovery_expires_at`, `can_identify_customer`, `can_apply_customer_prices`, `can_retry_refunded_signup`, `can_save_payment_method`, `save_payment_method_types`, `save_payment_method_requires_verification`, `pay_to_new_address_requires_verification`, `can_save_payment_method_with_phone`, `payment_method_save`, `customer_prefill`, `merchant_support`, `merchant_name`, `show_flint_mark`, `merchant_logo`, `merchant_icon`, `payment_link_image`, `platform_fee`, `customer_account_url`. `object`: [field definitions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1object). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributes). |

### CheckoutSessionPlacedEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### CheckoutSessionPlacedEvent.data fields 1.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `can_place_on_account`, `on_account_unavailable_reason`, `on_account_terms`, `custom_field_values`, `url`, `recovery_payment_attempt_id`, `recovery_expires_at`, `can_identify_customer`, `can_apply_customer_prices`, `can_retry_refunded_signup`, `can_save_payment_method`, `save_payment_method_types`, `save_payment_method_requires_verification`, `pay_to_new_address_requires_verification`, `can_save_payment_method_with_phone`, `payment_method_save`, `customer_prefill`, `merchant_support`, `merchant_name`, `show_flint_mark`, `merchant_logo`, `merchant_icon`, `payment_link_image`, `platform_fee`, `customer_account_url`.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active_payment_attempt` | Optional | [WebhookSnapshotOrderPaymentAttempt](../models/WebhookSnapshotOrderPaymentAttempt.md#webhooksnapshotorderpaymentattempt) | The payment attempt now collecting this checkout's order, the same attempt as the order's active_payment_attempt. Read it to recover after losing a pay response, and resume it only when is_resumable is true. Omitted when no attempt is active. Pending actions that open a URL are left out; the pay response carries them. An attempt to pay an order. `active_payment_attempt`: [field definitions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1objectactive_payment_attempt). |
| `buyer_contact` | Optional | [CheckoutBuyerContact](../models/CheckoutBuyerContact.md#checkoutbuyercontact) | Contact the buyer entered in checkout before paying, saved with the session's checkout credential. Separate from merchant-supplied prefill and customer_prefill from the customer record. Omitted until the buyer saves or clears a field. When a checkout session payment omits buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint clears the contact 30 days after the session ends, and when a customer linked to the session is deleted. Buyer contact supplied with payment or saved during checkout. `buyer_contact`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatabuyer_contact). |
| `buyer_fields` | Optional | [CheckoutBuyerFields](../models/CheckoutBuyerFields.md#checkoutbuyerfields) | What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here. |
| `can_apply_promotion_code` | Required | boolean | Whether to offer promotion-code entry now. True only while the session is open, is not in recovery, and merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins; null offers entry only when this merchant has an active code promotion whose schedule includes now, in the session's environment. Recomputed on each read. This hint does not change code admission: checkout lifecycle, promotion_config, and merchant policy still apply. |
| `checkout_session_id` | Required | string | Unique identifier for this checkout session, prefixed `cs_`. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. |
| `client_reference` | Optional | string or null | Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. minLength: `1`. maxLength: `255`. |
| `closed_reason_message` | Optional | string | The note supplied when the checkout session was closed. |
| `completion_outcome` | Optional | string or null | The buyer's outcome, derived from the session status and its active payment attempt. Null when the buyer has not finished or the session ended without payment. payment_intent.processing and payment_intent.payment_failed signal changes while a payment is settling, without advancing the session version. Values: `"paid"`, `"partially_paid"`, `"placed_on_account"`, `"processing"`, `null`. |
| `created_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `custom_field_answers` | Optional | Array of (object and Alternative shapes (see declared variants)) | Saved answers in question order. An unchecked checkbox appears as false when that answer was saved. For payment link sessions, these are the answers recorded on the order when the link was resolved. Empty when there are no answers or the answers were erased. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. maxItems: `20`. `custom_field_answers[]`: [declared alternatives](../models/OrderResponse.md#orderresponsedatacustom_field_answers). |
| `custom_fields` | Optional | Array of [CustomField](../models/CustomField.md#customfield) | Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field. maxItems: `20`. |
| `custom_text` | Optional | [CheckoutCustomTextConfig](../models/CheckoutCustomTextConfig.md#checkoutcustomtextconfig) | The custom text this session shows in checkout. Custom text shown in checkout: an order summary message and a shipping address label. |
| `customer` | Optional | [ExpandedCustomerSummary](../models/ExpandedCustomerSummary.md#expandedcustomersummary) or null | Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. `customer`: [declared alternatives](../models/DisputeResponse.md#disputeresponsedatacustomer). |
| `customer_id` | Optional | string | The customer of the session's order. Omitted when the order has none. A checkout credential issued for this session acts for this customer. Add expand=customer to include the customer. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `delivery` | Optional | [CheckoutDerivedDeliveryResource](../models/CheckoutDerivedDeliveryResource.md#checkoutderiveddeliveryresource) | Current delivery choices for Flint-owned pricing. External pricing reports requires_explicit_quote; reading this field does not request a delivery quote. Omitted when the session is not open, has no order, or Flint cannot read its delivery. The delivery options Flint derived for a checkout as a buyer sees them: choice groups, input requirements, and evaluation status. `delivery`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatadelivery). |
| `delivery_method_ids` | Required | Array of string | Immutable delivery method assignment captured when the checkout was created. Items: Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. |
| `delivery_selection_required` | Required | boolean | Whether the order has at least one remaining quote-resolved fulfillment choice that must be selected before payment. |
| `expires_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `expires_in_seconds` | Optional | integer | The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice. Format: `int64`. |
| `external_reference_id` | Optional | string | Caller-owned identifier for this resource in an external system. maxLength: `255`. Example: `"warehouse-1842"`. |
| `gift_card_challenge` | Optional | [CheckoutGiftCardChallenge](../models/CheckoutGiftCardChallenge.md#checkoutgiftcardchallenge) | Where the buyer completes a gift card challenge for this checkout. Returned on single-session reads, session create and update responses, checkout launch results, and customer verification confirmation results while the session is open and can show the challenge. Omitted from lists, webhooks, expanded resources, and delivery selection results. A URL to load in an iframe when applying a gift card returns `GIFT_CARD_CHALLENGE_REQUIRED`. `gift_card_challenge`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatagift_card_challenge). |
| `inventory_availability` | Optional | [LicenseKeyInventoryAvailability](../models/LicenseKeyInventoryAvailability.md#licensekeyinventoryavailability) | Stock for order lines that use imported license keys. Returned when reading an open or partially paid checkout session or launching an open session, while the order remains open and has not been paid in full. Keys held for the order count as available. For each pool, Flint divides available keys by the most keys any one line needs per unit, then rounds down. Components of a bundle that use the same pool count together. Flint checks each pool against the order's total demand. It reports the pool with the fewest purchase units within the highest-priority status, in order of out_of_stock, low_stock, then in_stock. This check holds no stock. Current stock of imported license keys for a purchase. Generated keys have no pool stock limit. `inventory_availability`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatainventory_availability). |
| `inventory_reservation_ids` | Optional | Array of string | Immutable cart hold IDs authorized by the merchant at session creation. Omitted when empty and from checkout-credential responses. Buyer and merchant delivery requests that omit IDs use eligible bound holds; explicit merchant IDs replace the binding for that request. First adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot adopt stock, and replacements never inherit the binding. Unused cart units retain their own release and expiration lifecycle. Items: Example: `"invr_01KEZF7C0041ENRR0C2NF3AP12"`. |
| `invoice` | Optional | [ExpandedInvoiceSummary](../models/ExpandedInvoiceSummary.md#expandedinvoicesummary) or null | Present only when `expand` includes `invoice`; `null` when expanded and there is no related invoice. `invoice`: [declared alternatives](../models/OrderResponse.md#orderresponsedatainvoice). |
| `invoice_id` | Optional | string | ID of the invoice a session of type invoice collects payment for. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. |
| `is_in_recovery` | Required | boolean | Whether the checkout is in its payment recovery window after its deadline. The checkout credential can recover only an attempt it started. Merchant reads can also report a merchant-started attempt. |
| `legal` | Optional | [CheckoutLegalConfig](../models/CheckoutLegalConfig.md#checkoutlegalconfig) | The terms and policy links this session shows the buyer, and whether the buyer must accept the terms. Legal settings for a checkout: whether buyers must accept terms, and links to the terms, refund policy, shipping policy, and contract. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `metadata` | Optional | Map of string | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/OrderResponse.md#orderresponsedatachargesmetadata). |
| `on_account_invoice_id` | Optional | string | ID of the invoice Flint issued when the buyer placed the order on account. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. |
| `order` | Optional | [ExpandedOrderSummary](../models/ExpandedOrderSummary.md#expandedordersummary) or null | Present only when `expand` includes `order`; `null` when expanded and there is no related order. `order`: [declared alternatives](../models/DisputeResponse.md#disputeresponsedataorder). |
| `order_id` | Optional | string | ID of the order the session collects payment for, fixed at creation. Absent when the session has no order. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `page_origin` | Optional | string | Origin of the merchant's page for this headless or embedded checkout. Omitted when unset. |
| `payment_collection` | Optional | [PaymentCollection](../models/PaymentCollection.md#paymentcollection) | Guidance for collecting a payment source. Checkout-credential reads include it only while the session is open. Returned only to the checkout credential; never in webhook payloads. Client-side details for collecting payment from the buyer, such as the Stripe settings to initialize Stripe.js. |
| `payment_intent_ids` | Optional | Array of string | IDs of the payment intents for the session's order. Absent when the order has none. Items: Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. |
| `payment_intents` | Optional | Array of [ExpandedPaymentIntentSummary](../models/ExpandedPaymentIntentSummary.md#expandedpaymentintentsummary) | Present only when `expand` includes `payment_intents`: summaries of the payment intents in `payment_intent_ids`. `payment_intents[]`: [field definitions](../models/OrderResponse.md#orderresponsedatapayment_intents). |
| `payment_link` | Optional | [ExpandedPaymentLinkSummary](../models/ExpandedPaymentLinkSummary.md#expandedpaymentlinksummary) or null | Present only when `expand` includes `payment_link`; `null` when expanded and there is no related payment link. `payment_link`: [declared alternatives](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatapayment_link). |
| `payment_link_id` | Optional | string | ID of the payment link that started this session. Omitted from buyer reads when the session has ended after a failed bank payment. Also absent for sessions created without a payment link. Example: `"pl_01KEZF7C007WDMA5P9BPZ8J2AM"`. |
| `payment_return_url` | Optional | string | Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters. Format: `uri`. maxLength: `2048`. Example: `"https://example.com/receipt"`. |
| `payments` | Optional | [CheckoutPaymentConfig](../models/CheckoutPaymentConfig.md#checkoutpaymentconfig) | Configured payment options for merchant credentials; currently available payment options for the checkout credential. Payment settings for a checkout: the enabled payment options and a note shown with payment. |
| `platform_fee_rule` | Optional | [PlatformFeeRule](../models/PlatformFeeRule.md#platformfeerule) | The platform fee rule that the session was created with. The rule that sets the platform fee for each payment. `platform_fee_rule`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedataplatform_fee_rule). |
| `prefill` | Optional | [CheckoutPrefill](../models/CheckoutPrefill.md#checkoutprefill) | Contact details and addresses to fill in for the buyer, who can change them. For a customer with saved addresses, Flint fills in any address you leave out, and reads include it. With quick_pay or subscription_plan and automatic tax on, a prefilled address sets the order's tax location. Not changed by what the buyer types; for that, read buyer_contact. customer_prefill is what the checkout credential reads from the customer record. |
| `problems` | Required | Array of [CheckoutProblemResource](../models/CheckoutProblemResource.md#checkoutproblemresource) | Named conditions that affect checkout completion. Follow each problem's remediation action instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means another payment for the order must finish before this checkout can complete. When Flint cannot read the checkout's delivery, the read still succeeds and reports delivery_unreadable; its remediation says whether reading the session again can succeed, and its next action's reason_code names the error. |
| `promotion_config` | Optional | [CheckoutPromotionConfig](../models/CheckoutPromotionConfig.md#checkoutpromotionconfig) | Whether automatic promotions apply to this session and whether the buyer can enter promotion codes. Promotion settings for a checkout: whether automatic promotions apply and whether the buyer can apply promotion codes. |
| `redirects` | Optional | [CheckoutRedirects](../models/CheckoutRedirects.md#checkoutredirects) | Where Flint Checkout sends the buyer. For embedded checkout, only success_url is accepted and it must be on page_origin. Embedded checkout reports cancel and expiry to the opening page through events. For headless checkout, use payment_return_url. Where hosted checkout sends the buyer. Not allowed when surface is headless; use payment_return_url. `redirects`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedataredirects). |
| `refunds` | Optional | Array of [WebhookSnapshotBuyerRefund](../models/WebhookSnapshotBuyerRefund.md#webhooksnapshotbuyerrefund) | All buyer-visible refunds on this session’s order, including refunds made by the store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are none, and omitted from other responses and webhooks. A failed refund with failure_reason refund_abandoned could not be completed: tell the buyer to contact the store to get their money back. `refunds[]`: [field definitions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1objectrefunds). |
| `setup_collection` | Optional | [SetupCollection](../models/SetupCollection.md#setupcollection) | Guidance for collecting a payment method to save. Checkout-credential reads include it only while the session is open. Returned only to the checkout credential; never in webhook payloads. Client guidance for saving a payment method on the merchant's connected account. |
| `shop_id` | Optional | string | ID of the shop that started checkout. Example: `"shop_01KEZF7C005VQBPV4FZHDZPAHE"`. |
| `status` | Required | string | Where the session is in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a session that is not open ended. Values: `"open"`, `"paid"`, `"partially_paid"`, `"expired"`, `"closed"`, `"invalidated"`, `"placed"`. |
| `subscription_ids` | Optional | Array of string | IDs of subscriptions created by this session. Empty until provisioning finishes and for sessions paid before Flint recorded this link. This list can change without a session event or version change. Subscribe to subscription.created for new links. Items: Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |
| `subscription_plan_id` | Optional | string | ID of the subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for other types. Example: `"plan_01KEZF7C004CY5ZR33XST2AASV"`. |
| `subscription_terms` | Optional | [CheckoutSubscriptionTerms](../models/CheckoutSubscriptionTerms.md#checkoutsubscriptionterms) | Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order was created, so later plan changes do not alter them. Absent when the checkout starts no subscription. Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order was created, so later plan changes do not alter them. `subscription_terms`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatasubscription_terms). |
| `superseding_checkout_session_id` | Optional | string | ID of the session that replaced this one. Present when `terminal_reason` is `superseded`. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. |
| `supported_actions` | Optional | Array of string | Lifecycle actions Flint accepts now, computed from stored checkout state without checking the caller's permissions. Contains close while open and place_on_account when the current customer and order qualify. Empty when the session ends. Items values: `"close"`, `"place_on_account"`. |
| `surface` | Required | string | How the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout from your page. A headless session uses your own checkout UI. Values: `"hosted"`, `"headless"`, `"embedded"`. |
| `tax` | Optional | [CheckoutSessionTax](../models/CheckoutSessionTax.md#checkoutsessiontax) | The session's tax settings. Omitted when the session sets none. Tax settings of a checkout session: whether it collects tax and any tax location the merchant fixed. |
| `terminal_reason` | Optional | string | Why the session ended. The checkout credential can still read its own closed, expired, or placed session. placed_on_account means the buyer placed the order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially succeeds outside the session. order_mutated applies when an edit closes or completes its order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A session already past expires_at ends with expired before the edit is applied. Values: [12 declared values](BuyerCheckoutSessionInput.md#buyercheckoutsessioninput-terminal_reason-values). |
| `theme` | Optional | [CheckoutTheme](../models/CheckoutTheme.md#checkouttheme) | The theme checkout renders with: your branding settings, with the session's `title`, `primary_color`, and `accent_color` over them. A session sets only those three; the other fields come from branding settings. Omitted when neither sets a value. Colors, corner radius, font family, and title that style a checkout, taken from the session or link theme or the merchant's branding settings. |
| `tip` | Optional | [CheckoutTipConfig](../models/CheckoutTipConfig.md#checkouttipconfig) | The tip options this session offers the buyer. Tip settings for a checkout: whether tips are enabled, the percent or fixed amount options, the default tip, and custom tips. |
| `type` | Required | string | What the session collects payment for, fixed at creation. Values: `"order"`, `"quick_pay"`, `"subscription_plan"`, `"invoice"`, `"payment_link"`, `"shop"`. |
| `updated_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. |

### CheckoutSessionPlacedEvent.data fields 1.object.active_payment_attempt

The payment attempt now collecting this checkout's order, the same attempt as the order's active_payment_attempt. Read it to recover after losing a pay response, and resume it only when is_resumable is true. Omitted when no attempt is active. Pending actions that open a URL are left out; the pay response carries them. An attempt to pay an order.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `completed_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `expected_outstanding_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The outstanding balance this attempt was started to collect, fixed when it started. For an order that gift cards partly cover, it includes the gift card part. Later changes to the order's balance don't change it, and a resume request that sends `expected_outstanding_money` is compared with this amount. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `gift_card_redemptions` | Required | Array of [PaymentAttemptGiftCardRedemption](../models/PaymentAttemptGiftCardRedemption.md#paymentattemptgiftcardredemption) | Gift cards this attempt holds or has redeemed, one entry per card. Each amount is reserved while the attempt is open and is taken from the card when the attempt succeeds. A failed or canceled attempt releases it. Empty when no gift card is used. `gift_card_redemptions[]`: [field definitions](../models/OrderResponse.md#orderresponsedataactive_payment_attemptgift_card_redemptions). |
| `idempotency_key` | Optional | string or null | The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field. |
| `is_resumable` | Required | boolean | Whether the attempt can continue through PayOrder with action: resume and this order_payment_attempt_id after any pending client action is complete. If false, check status before starting another payment; the attempt may still be in progress. |
| `last_payment_error` | Optional | [PaymentErrorSummary](../models/PaymentErrorSummary.md#paymenterrorsummary) | The concluded failure of a payment leg that failed this attempt. Absent for non-payment failures. A summary of why a payment attempt failed, with a normalized error code, a message, the failure time, and remediation. `last_payment_error`: [field definitions](../models/OrderResponse.md#orderresponsedataactive_payment_attemptlast_payment_error). |
| `mode` | Required | string | Whether the attempt collects the order's balance, saves a payment method without charging it, or settles the order without a processor payment. Values: `"payment"`, `"setup"`, `"settlement"`. |
| `order_id` | Required | string | The order this payment attempt collects money for or saves a payment method for. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `order_payment_attempt_id` | Required | string | Unique identifier for this order payment attempt, prefixed `opat_`. Example: `"opat_01KEZF7C00B5PW9F2R8A4YSH5D"`. |
| `payment_intents` | Required | Array of [PaymentAttemptPaymentIntent](../models/PaymentAttemptPaymentIntent.md#paymentattemptpaymentintent) | The payment intents this attempt collects through, each with its amount, status, tip, and latest error. Empty for an attempt that collects no processor payment, such as a setup, or an order that gift cards or return credit settle alone. `payment_intents[]`: [field definitions](../models/OrderResponse.md#orderresponsedataactive_payment_attemptpayment_intents). |
| `payment_method_save` | Optional | [OrderPaymentAttemptPaymentMethodSave](../models/OrderPaymentAttemptPaymentMethodSave.md#orderpaymentattemptpaymentmethodsave) | Reports only a checkout buyer's skipped save when the pay request sent save_payment_method: true and the attempt paid without saving the payment method. A merchant save has no entry here; read payment_source.card.payment_method_id on the payment intent. A card typed into checkout and saved has no entry here; read payment_method_save on the checkout session for a card waiting for confirmation. What became of the buyer's save_payment_method. The payment does not depend on it. |
| `payment_return_status` | Optional | string | Current return outcome from Get order payment attempt. Absent when no return is known. Values: `"pending"`, `"refunded"`, `"authorization_released"`, `"needs_attention"`, `"not_charged"`. |
| `pending_actions` | Required | Array of [PendingPaymentAction](../models/PendingPaymentAction.md#pendingpaymentaction) | Steps the buyer must finish in your client before the attempt can continue, such as authentication. Empty when none is pending. Complete them, then resume the attempt. A step that can't open as a URL isn't listed until you resume with `required_client_action_type`. `pending_actions[]`: [field definitions](../models/OrderResponse.md#orderresponsedataactive_payment_attemptpending_actions). |
| `required_client_action_type` | Optional | string | The `client_action_type` to resume this attempt with. Present while a pending step can't open as a Flint URL. Finish any steps in `pending_actions`, then resume with this type to receive the step. Omitted when no step needs a different type. Values: `"stripe"`. |
| `started_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `status` | Required | string | Where the attempt is in collecting payment or saving a payment method. `partially_succeeded`, `succeeded`, `failed`, `canceled`, and `expired` are final. Values: `"processing"`, `"requires_action"`, `"requires_capture"`, `"partially_succeeded"`, `"succeeded"`, `"failed"`, `"expired"`, `"canceled"`. |
| `status_reason` | Optional | string | Non-payment reason an attempt failed, was canceled, or expired. Failed attempts with an unmapped non-payment reason report other. Canceled and expired attempts include a reason only when it adds information beyond status. New values may be added. Values: [31 declared values](BuyerOrderPaymentAttemptInput.md#buyerorderpaymentattemptinput-status_reason-values). |
| `supported_actions` | Required | Array of string | Lifecycle actions accepted now. Cancel can be available during collection until a payment leg succeeds. A checkout credential sees only cancel when available. Attempts applying their outcome to the order and terminal attempts list no actions. Items values: `"cancel"`. |

### CheckoutSessionPlacedEvent.data fields 1.object.active_payment_attempt.gift_card_redemptions[]

Field definitions: [OrderResponse.data.active_payment_attempt.gift_card_redemptions[]](../models/OrderResponse.md#orderresponsedataactive_payment_attemptgift_card_redemptions).

### CheckoutSessionPlacedEvent.data fields 1.object.active_payment_attempt.last_payment_error

Field definitions: [OrderResponse.data.active_payment_attempt.last_payment_error](../models/OrderResponse.md#orderresponsedataactive_payment_attemptlast_payment_error).

### CheckoutSessionPlacedEvent.data fields 1.object.active_payment_attempt.payment_intents[]

Field definitions: [OrderResponse.data.active_payment_attempt.payment_intents[]](../models/OrderResponse.md#orderresponsedataactive_payment_attemptpayment_intents).

### CheckoutSessionPlacedEvent.data fields 1.object.active_payment_attempt.pending_actions[]

Field definitions: [OrderResponse.data.active_payment_attempt.pending_actions[]](../models/OrderResponse.md#orderresponsedataactive_payment_attemptpending_actions).

### CheckoutSessionPlacedEvent.data fields 1.object.buyer_contact

Field definitions: [CheckoutSessionResponse.data.buyer_contact](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatabuyer_contact).

### CheckoutSessionPlacedEvent.data fields 1.object.custom_field_answers[]

Declared alternatives: [OrderResponse.data.custom_field_answers[]](../models/OrderResponse.md#orderresponsedatacustom_field_answers).

### CheckoutSessionPlacedEvent.data fields 1.object.customer

Declared alternatives: [DisputeResponse.data.customer](../models/DisputeResponse.md#disputeresponsedatacustomer).

### CheckoutSessionPlacedEvent.data fields 1.object.delivery

Field definitions: [CheckoutSessionResponse.data.delivery](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatadelivery).

### CheckoutSessionPlacedEvent.data fields 1.object.gift_card_challenge

Field definitions: [CheckoutSessionResponse.data.gift_card_challenge](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatagift_card_challenge).

### CheckoutSessionPlacedEvent.data fields 1.object.inventory_availability

Field definitions: [CheckoutSessionResponse.data.inventory_availability](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatainventory_availability).

### CheckoutSessionPlacedEvent.data fields 1.object.invoice

Declared alternatives: [OrderResponse.data.invoice](../models/OrderResponse.md#orderresponsedatainvoice).

### CheckoutSessionPlacedEvent.data fields 1.object.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### CheckoutSessionPlacedEvent.data fields 1.object.order

Declared alternatives: [DisputeResponse.data.order](../models/DisputeResponse.md#disputeresponsedataorder).

### CheckoutSessionPlacedEvent.data fields 1.object.payment_intents[]

Field definitions: [OrderResponse.data.payment_intents[]](../models/OrderResponse.md#orderresponsedatapayment_intents).

### CheckoutSessionPlacedEvent.data fields 1.object.payment_link

Declared alternatives: [CheckoutSessionResponse.data.payment_link](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatapayment_link).

### CheckoutSessionPlacedEvent.data fields 1.object.platform_fee_rule

Field definitions: [CheckoutSessionResponse.data.platform_fee_rule](../models/CheckoutSessionResponse.md#checkoutsessionresponsedataplatform_fee_rule).

### CheckoutSessionPlacedEvent.data fields 1.object.redirects

Field definitions: [CheckoutSessionResponse.data.redirects](../models/CheckoutSessionResponse.md#checkoutsessionresponsedataredirects).

### CheckoutSessionPlacedEvent.data fields 1.object.refunds[]

Money returned against a collected payment.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Total refunded across all tenders, including `refunded_tip_money`. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `created_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `credit_adjustment_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Money paid for Return resolution credits, included in amount_money. It carries no merchandise, shipping, tax, or tip allocation. Zero for refunds without credits. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `credit_note_id` | Optional | string | The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note. Example: `"cn_01KEZF7C00N1TRRCVDNY8S471H"`. |
| `customer` | Optional | [ExpandedCustomerSummary](../models/ExpandedCustomerSummary.md#expandedcustomersummary) or null | The customer summary for `customer_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. `customer`: [declared alternatives](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatarefundscustomer). |
| `customer_id` | Optional | string | ID of the customer on the refunded order or payment. Absent when neither has one. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `failure_reason` | Optional | string | A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure. Values: `"refund_failed"`, `"refund_abandoned"`. |
| `invoice_id` | Optional | string | The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. |
| `line_item_allocations` | Optional | Array of [RefundLineItemAllocation](../models/RefundLineItemAllocation.md#refundlineitemallocation) | How the refund applied to each order line item it covered, with quantity, tax, and adjustments. `line_item_allocations[]`: [field definitions](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsrefundsline_item_allocations). |
| `order` | Optional | [BuyerExpandedOrderSummary](../models/BuyerExpandedOrderSummary.md#buyerexpandedordersummary) or null | The order summary for `order_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. `order`: [declared alternatives](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatarefundsorder). |
| `order_edit_id` | Optional | string | ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit. Example: `"oed_01KEZF7C00A6BQ4TBGWFDJ944A"`. |
| `order_id` | Optional | string | ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `origin` | Optional | string | `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside Flint on a payment Flint created. Values: `"flint"`, `"provider_dashboard"`, `"imported"`. |
| `payment_intent` | Optional | [BuyerExpandedPaymentIntentSummary](../models/BuyerExpandedPaymentIntentSummary.md#buyerexpandedpaymentintentsummary) or null | The payment summary for `payment_intent_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. `payment_intent`: [declared alternatives](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatarefundspayment_intent). |
| `payment_intent_id` | Optional | string | ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through. Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. |
| `payment_refunds` | Optional | Array of [BuyerPaymentRefund](../models/BuyerPaymentRefund.md#buyerpaymentrefund) | The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. `payment_refunds[]`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatarefundspayment_refunds). |
| `pending_reason` | Required | string or null | Why a pending refund is waiting. `null` when the refund has no reported hold or its status is no longer `pending`. Values: `"manual_review"`, `"awaiting_split_recovery"`, `null`. |
| `processed_by` | Required | string | Who moved or is moving the money for this refund. Flint processes refunds through a processor or a gift card; merchant means the merchant returned the money outside Flint and recorded it here. Existing refunds are processed by Flint. Values: `"flint"`, `"merchant"`. |
| `reason` | Required | string or null | `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers. Values: `"payment_returned"`, `null`. |
| `reason_message` | Optional | string | Note explaining the refund, up to 1,024 characters. |
| `refund_id` | Required | string | Unique identifier for this refund, prefixed `ref_`. Example: `"ref_01KEZF7C003DTD59WKYHEXYQ1K"`. |
| `refund_reference` | Optional | string | The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID. minLength: `1`. maxLength: `255`. |
| `refunded_at` | Optional | string | When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `refunded_tip_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Share of `amount_money` that refunds tips. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `return_id` | Optional | string | ID of the return this refund paid out. Present only on refunds issued by a return. Example: `"ret_01KEZF7C00PG93650ZKVQNGF7X"`. |
| `return_resolution_id` | Optional | string | ID of the return resolution that issued this refund. Present only on refunds issued by a return. Example: `"retres_01KEZF7C00C7RZJN31W9SGMEQ3"`. |
| `status` | Required | string | Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and partially_succeeded can still change when a bank rejects a refund after accepting it. A refund Flint made to return a payment it couldn't accept goes from succeeded back to pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its outcome changes, and refund.updated for other changes. Values: `"pending"`, `"succeeded"`, `"partially_succeeded"`, `"failed"`. |
| `succeeded_at` | Optional | string | When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `tax_breakdown_refunds` | Optional | Array of [RefundTaxBreakdownRefund](../models/RefundTaxBreakdownRefund.md#refundtaxbreakdownrefund) | Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`. `tax_breakdown_refunds[]`: [field definitions](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsrefundsline_item_allocationstax_breakdown_refunds). |
| `tender_allocations` | Optional | Array of [RefundTenderAllocation](../models/RefundTenderAllocation.md#refundtenderallocation) | Every tender the refund drew from, payment or gift card, with its amount, tip share, status, and destination. `tender_allocations[]`: [field definitions](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsrefundstender_allocations). |
| `updated_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. |

### CheckoutSessionPlacedEvent.data fields 1.object.refunds[].customer

Declared alternatives: [CheckoutSessionResponse.data.refunds[].customer](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatarefundscustomer).

### CheckoutSessionPlacedEvent.data fields 1.object.refunds[].line_item_allocations[]

Field definitions: [CancelReturnResponse.data.return_resolutions[].refunds[].line_item_allocations[]](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsrefundsline_item_allocations).

### CheckoutSessionPlacedEvent.data fields 1.object.refunds[].order

Declared alternatives: [CheckoutSessionResponse.data.refunds[].order](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatarefundsorder).

### CheckoutSessionPlacedEvent.data fields 1.object.refunds[].payment_intent

Declared alternatives: [CheckoutSessionResponse.data.refunds[].payment_intent](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatarefundspayment_intent).

### CheckoutSessionPlacedEvent.data fields 1.object.refunds[].payment_refunds[]

Field definitions: [CheckoutSessionResponse.data.refunds[].payment_refunds[]](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatarefundspayment_refunds).

### CheckoutSessionPlacedEvent.data fields 1.object.refunds[].tax_breakdown_refunds[]

Field definitions: [CancelReturnResponse.data.return_resolutions[].refunds[].line_item_allocations[].tax_breakdown_refunds[]](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsrefundsline_item_allocationstax_breakdown_refunds).

### CheckoutSessionPlacedEvent.data fields 1.object.refunds[].tender_allocations[]

Field definitions: [CancelReturnResponse.data.return_resolutions[].refunds[].tender_allocations[]](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsrefundstender_allocations).

### CheckoutSessionPlacedEvent.data fields 1.object.subscription_terms

Field definitions: [CheckoutSessionResponse.data.subscription_terms](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatasubscription_terms).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Field definitions: [shared fields](CheckoutSessionPlacedEventDataPreviousAttributes.md#checkoutsessionplacedeventdatapreviousattributes).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt

The payment attempt now collecting this checkout's order, the same attempt as the order's active_payment_attempt. Read it to recover after losing a pay response, and resume it only when is_resumable is true. Omitted when no attempt is active. Pending actions that open a URL are left out; the pay response carries them.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `completed_at` | Conditional | string or null | RFC3339 timestamp. `completed_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `expected_outstanding_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The outstanding balance this attempt was started to collect, fixed when it started. For an order that gift cards partly cover, it includes the gift card part. Later changes to the order's balance don't change it, and a resume request that sends `expected_outstanding_money` is compared with this amount. |
| `gift_card_redemptions` | Conditional | Array of [PaymentAttemptGiftCardRedemptionPreviousAttributes](../models/PaymentAttemptGiftCardRedemptionPreviousAttributes.md#paymentattemptgiftcardredemptionpreviousattributes) or null | Gift cards this attempt holds or has redeemed, one entry per card. Each amount is reserved while the attempt is open and is taken from the card when the attempt succeeds. A failed or canceled attempt releases it. Empty when no gift card is used. `gift_card_redemptions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1gift_card_redemptions). |
| `idempotency_key` | Conditional | string or null | The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field. `idempotency_key`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1idempotency_key). |
| `is_resumable` | Conditional | boolean or null | Whether the attempt can continue through PayOrder with action: resume and this order_payment_attempt_id after any pending client action is complete. If false, check status before starting another payment; the attempt may still be in progress. `is_resumable`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1is_resumable). |
| `last_payment_error` | Conditional | [PaymentErrorSummaryPreviousAttributes](../models/PaymentErrorSummaryPreviousAttributes.md#paymenterrorsummarypreviousattributes) or null | The concluded failure of a payment leg that failed this attempt. Absent for non-payment failures. `last_payment_error`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error). |
| `mode` | Conditional | string or null | Whether the attempt collects the order's balance, saves a payment method without charging it, or settles the order without a processor payment. Values: `"payment"`, `"setup"`, `"settlement"`. `mode`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1mode). |
| `order_id` | Conditional | string or null | The order this payment attempt collects money for or saves a payment method for. `order_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1order_id). |
| `order_payment_attempt_id` | Conditional | string or null | Unique identifier for this order payment attempt, prefixed `opat_`. `order_payment_attempt_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1order_payment_attempt_id). |
| `payment_intents` | Conditional | Array of [PaymentAttemptPaymentIntentPreviousAttributes](../models/PaymentAttemptPaymentIntentPreviousAttributes.md#paymentattemptpaymentintentpreviousattributes) or null | The payment intents this attempt collects through, each with its amount, status, tip, and latest error. Empty for an attempt that collects no processor payment, such as a setup, or an order that gift cards or return credit settle alone. `payment_intents`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents). |
| `payment_method_save` | Conditional | [OrderPaymentAttemptPaymentMethodSavePreviousAttributes](../models/OrderPaymentAttemptPaymentMethodSavePreviousAttributes.md#orderpaymentattemptpaymentmethodsavepreviousattributes) or null | Reports only a checkout buyer's skipped save when the pay request sent save_payment_method: true and the attempt paid without saving the payment method. A merchant save has no entry here; read payment_source.card.payment_method_id on the payment intent. A card typed into checkout and saved has no entry here; read payment_method_save on the checkout session for a card waiting for confirmation. |
| `payment_return_status` | Conditional | string or null | Current return outcome from Get order payment attempt. Absent when no return is known. Values: `"pending"`, `"refunded"`, `"authorization_released"`, `"needs_attention"`, `"not_charged"`. `payment_return_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_return_status). |
| `pending_actions` | Conditional | Array of [PendingPaymentActionPreviousAttributes](../models/PendingPaymentActionPreviousAttributes.md#pendingpaymentactionpreviousattributes) or null | Steps the buyer must finish in your client before the attempt can continue, such as authentication. Empty when none is pending. Complete them, then resume the attempt. A step that can't open as a URL isn't listed until you resume with `required_client_action_type`. `pending_actions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions). |
| `required_client_action_type` | Conditional | string or null | The `client_action_type` to resume this attempt with. Present while a pending step can't open as a Flint URL. Finish any steps in `pending_actions`, then resume with this type to receive the step. Omitted when no step needs a different type. Values: `"stripe"`. `required_client_action_type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1required_client_action_type). |
| `started_at` | Conditional | string or null | RFC3339 timestamp. `started_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `status` | Conditional | string or null | Where the attempt is in collecting payment or saving a payment method. `partially_succeeded`, `succeeded`, `failed`, `canceled`, and `expired` are final. Values: `"processing"`, `"requires_action"`, `"requires_capture"`, `"partially_succeeded"`, `"succeeded"`, `"failed"`, `"expired"`, `"canceled"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1status). |
| `status_reason` | Conditional | string or null | Non-payment reason an attempt failed, was canceled, or expired. Failed attempts with an unmapped non-payment reason report other. Canceled and expired attempts include a reason only when it adds information beyond status. New values may be added. Values: [31 declared values](BuyerOrderPaymentAttemptInput.md#buyerorderpaymentattemptinput-status_reason-values). `status_reason`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1status_reason). |
| `supported_actions` | Conditional | Array of string or null | Lifecycle actions accepted now. Cancel can be available during collection until a payment leg succeeds. A checkout credential sees only cancel when available. Attempts applying their outcome to the order and terminal attempts list no actions. Items values: `"cancel"`. `supported_actions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1supported_actions). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1: `required_client_action_type` = `"stripe"`

anyOf WebhookSnapshotOrderPaymentAttemptPreviousAttributes.

- Optional: `completed_at`, `expected_outstanding_money`, `gift_card_redemptions`, `idempotency_key`, `is_resumable`, `last_payment_error`, `mode`, `order_id`, `order_payment_attempt_id`, `payment_intents`, `payment_method_save`, `payment_return_status`, `pending_actions`, `required_client_action_type`, `started_at`, `status`, `status_reason`, `supported_actions`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 2

anyOf variant 2.

- Undeclared: `completed_at`, `expected_outstanding_money`, `gift_card_redemptions`, `idempotency_key`, `is_resumable`, `last_payment_error`, `mode`, `order_id`, `order_payment_attempt_id`, `payment_intents`, `payment_method_save`, `payment_return_status`, `pending_actions`, `required_client_action_type`, `started_at`, `status`, `status_reason`, `supported_actions`.
- Value shape: null. The payment attempt now collecting this checkout's order, the same attempt as the order's active_payment_attempt. Read it to recover after losing a pay response, and resume it only when is_resumable is true. Omitted when no attempt is active. Pending actions that open a URL are left out; the pay response carries them. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at variant 1

anyOf variant 1: RFC3339 timestamp..

- Value shape: string. RFC3339 timestamp. RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at variant 2

anyOf variant 2.

- Value shape: null. RFC3339 timestamp. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1

anyOf variant 1: Gift cards this attempt holds or has redeemed, one entry per card. Each amount is reserved while the attempt is open and is taken from the card when the attempt succeeds. A failed or canceled attempt releases it. Empty when no gift card is used..

- Value shape: Array of [PaymentAttemptGiftCardRedemptionPreviousAttributes](../models/PaymentAttemptGiftCardRedemptionPreviousAttributes.md#paymentattemptgiftcardredemptionpreviousattributes). Gift cards this attempt holds or has redeemed, one entry per card. Each amount is reserved while the attempt is open and is taken from the card when the attempt succeeds. A failed or canceled attempt releases it. Empty when no gift card is used. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 2

anyOf variant 2.

- Value shape: null. Gift cards this attempt holds or has redeemed, one entry per card. Each amount is reserved while the attempt is open and is taken from the card when the attempt succeeds. A failed or canceled attempt releases it. Empty when no gift card is used. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The amount reserved on the gift card for this attempt, in USD, including `tip_money`. It is taken from the card only if the attempt succeeds. A failed or canceled attempt releases it. |
| `gift_card_id` | Optional | string or null | ID of the gift card redeemed. `gift_card_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1gift_card_redemptions-variant-1-fields-1gift_card_id). |
| `gift_card_redemption_id` | Optional | string or null | ID of the redemption that holds this amount on the gift card. `gift_card_redemption_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1gift_card_redemptions-variant-1-fields-1gift_card_redemption_id). |
| `last4` | Optional | string or null | Last four characters of the card's current code. `last4`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1gift_card_redemptions-variant-1-fields-1last4). |
| `tip_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The part of `amount_money` that is a tip. Zero when the redemption carries no tip. |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1.gift_card_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1.gift_card_id variant 1

anyOf variant 1: ID of the gift card redeemed..

- Value shape: string. ID of the gift card redeemed. ID of the gift card redeemed. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the gift card redeemed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1.gift_card_redemption_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1.gift_card_redemption_id variant 1

anyOf variant 1: ID of the redemption that holds this amount on the gift card..

- Value shape: string. ID of the redemption that holds this amount on the gift card. ID of the redemption that holds this amount on the gift card. Example: `"gcr_01KEZF7C002YD2G2J734RRZTWT"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1.gift_card_redemption_id variant 2

anyOf variant 2.

- Value shape: null. ID of the redemption that holds this amount on the gift card. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1.last4

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1.last4 variant 1

anyOf variant 1: Last four characters of the card's current code..

- Value shape: string. Last four characters of the card's current code. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions variant 1.[] fields 1.last4 variant 2

anyOf variant 2.

- Value shape: null. Last four characters of the card's current code. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.idempotency_key

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.idempotency_key variant 1

anyOf variant 1: The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field..

- Value shape: string. The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.idempotency_key variant 2

anyOf variant 2.

- Value shape: null. The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.is_resumable

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.is_resumable variant 1

anyOf variant 1: Whether the attempt can continue through PayOrder with action: resume and this order_payment_attempt_id after any pending client action is complete. If false, check status before starting another payment; the attempt may still be in progress..

- Value shape: boolean. Whether the attempt can continue through PayOrder with action: resume and this order_payment_attempt_id after any pending client action is complete. If false, check status before starting another payment; the attempt may still be in progress. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.is_resumable variant 2

anyOf variant 2.

- Value shape: null. Whether the attempt can continue through PayOrder with action: resume and this order_payment_attempt_id after any pending client action is complete. If false, check status before starting another payment; the attempt may still be in progress. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error

The concluded failure of a payment leg that failed this attempt. Absent for non-payment failures.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Conditional | string or null | Flint-normalized payment failure code. Unknown provider values are returned as payment_failed. Values: [30 declared values](ErrorDetailInput.md#errordetailinput-failure_code-values). `code`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error-variant-1code). |
| `failed_at` | Conditional | string or null | Time the payment attempt concluded in failure. `failed_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error-variant-1failed_at). |
| `message` | Conditional | string or null | Flint-authored merchant-facing payment failure message. This is stable explanatory text, not raw provider copy. `message`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error-variant-1message). |
| `remediation` | Conditional | [ErrorRemediationPreviousAttributes](../models/ErrorRemediationPreviousAttributes.md#errorremediationpreviousattributes) or null | Guidance for resolving the payment failure before trying to collect again. |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1

anyOf PaymentErrorSummaryPreviousAttributes.

- Optional: `code`, `failed_at`, `message`, `remediation`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 2

anyOf variant 2.

- Undeclared: `code`, `failed_at`, `message`, `remediation`.
- Value shape: null. The concluded failure of a payment leg that failed this attempt. Absent for non-payment failures. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.code

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.code variant 1

anyOf variant 1: Flint-normalized payment failure code. Unknown provider values are returned as payment_failed..

- Value shape: string. Flint-normalized payment failure code. Unknown provider values are returned as payment_failed. Values: `"card_declined"`, `"card_declined_do_not_retry"`, `"card_details_outdated"`, `"insufficient_funds"`, `"bank_account_closed"`, `"bank_account_not_found"`, `"bank_debit_not_authorized"`, `"bank_account_restricted"`, `"bank_debit_limit_exceeded"`, `"authentication_required"`, `"payment_blocked"`, `"expired_card"`, `"incorrect_cvc"`, `"lost_card"`, `"stolen_card"`, `"do_not_honor"`, `"fraudulent"`, `"processing_error"`, `"payment_method_unavailable"`, `"payment_method_declined"`, `"payment_not_completed"`, `"payment_action_expired"`, `"payment_method_temporarily_unavailable"`, `"incorrect_pin"`, `"pin_try_exceeded"`, `"pin_required"`, `"confirmation_token_account_mismatch"`, `"confirmation_token_options_mismatch"`, `"merchant_not_accepting_payments"`, `"payment_failed"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.code variant 2

anyOf variant 2.

- Value shape: null. Flint-normalized payment failure code. Unknown provider values are returned as payment_failed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.failed_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.failed_at variant 1

anyOf variant 1: Time the payment attempt concluded in failure..

- Value shape: string. Time the payment attempt concluded in failure. Time the payment attempt concluded in failure. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.failed_at variant 2

anyOf variant 2.

- Value shape: null. Time the payment attempt concluded in failure. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.message

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.message variant 1

anyOf variant 1: Flint-authored merchant-facing payment failure message. This is stable explanatory text, not raw provider copy..

- Value shape: string. Flint-authored merchant-facing payment failure message. This is stable explanatory text, not raw provider copy. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.message variant 2

anyOf variant 2.

- Value shape: null. Flint-authored merchant-facing payment failure message. This is stable explanatory text, not raw provider copy. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.mode

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.mode variant 1

anyOf variant 1: Whether the attempt collects the order's balance, saves a payment method without charging it, or settles the order without a processor payment..

- Value shape: string. Whether the attempt collects the order's balance, saves a payment method without charging it, or settles the order without a processor payment. Values: `"payment"`, `"setup"`, `"settlement"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.mode variant 2

anyOf variant 2.

- Value shape: null. Whether the attempt collects the order's balance, saves a payment method without charging it, or settles the order without a processor payment. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.order_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.order_id variant 1

anyOf variant 1: The order this payment attempt collects money for or saves a payment method for..

- Value shape: string. The order this payment attempt collects money for or saves a payment method for. The order this payment attempt collects money for or saves a payment method for. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.order_id variant 2

anyOf variant 2.

- Value shape: null. The order this payment attempt collects money for or saves a payment method for. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.order_payment_attempt_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.order_payment_attempt_id variant 1

anyOf variant 1: Unique identifier for this order payment attempt, prefixed `opat_`..

- Value shape: string. Unique identifier for this order payment attempt, prefixed `opat_`. Unique identifier for this order payment attempt, prefixed `opat_`. Example: `"opat_01KEZF7C00B5PW9F2R8A4YSH5D"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.order_payment_attempt_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this order payment attempt, prefixed `opat_`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1

anyOf variant 1: The payment intents this attempt collects through, each with its amount, status, tip, and latest error. Empty for an attempt that collects no processor payment, such as a setup, or an order that gift cards or return credit settle alone..

- Value shape: Array of [PaymentAttemptPaymentIntentPreviousAttributes](../models/PaymentAttemptPaymentIntentPreviousAttributes.md#paymentattemptpaymentintentpreviousattributes). The payment intents this attempt collects through, each with its amount, status, tip, and latest error. Empty for an attempt that collects no processor payment, such as a setup, or an order that gift cards or return credit settle alone. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 2

anyOf variant 2.

- Value shape: null. The payment intents this attempt collects through, each with its amount, status, tip, and latest error. Empty for an attempt that collects no processor payment, such as a setup, or an order that gift cards or return credit settle alone. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The amount requested from the buyer, including any tip_money. Capturing doesn't change it: after a partial capture it still shows the requested amount, and captured_money shows what was collected. On a standalone payment intent, PATCH can change it only before the first confirmation attempt. An amount_money or tip_money change that leaves too little for stored splits returns LIMIT_EXCEEDED at the changed field with minimum_money. |
| `authorization_expires_at` | Optional | string or null | Effective Flint capture deadline, equal to the earlier of the provider capture deadline and this attempt's sealed resource guarantee. Capture is refused at or after this time, even while status is requires_capture. Omitted until a hold is placed. `authorization_expires_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1authorization_expires_at). |
| `capturable_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Payment intent's stored capturable amount. A positive amount does not override authorization_expires_at or the payment status. |
| `captured_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Money collected through this payment, once nothing more can be collected. Positive when money was collected, including a payment Flint couldn't accept and is refunding (the payment intent's cancellation_reason is payment_returned). Zero when nothing was collected, for example after a decline or a released authorization. Absent while the outcome can still change, such as an ACH debit that hasn't settled or an open hold. |
| `last_payment_error` | Optional | [PaymentErrorSummaryPreviousAttributes](../models/PaymentErrorSummaryPreviousAttributes.md#paymenterrorsummarypreviousattributes) or null | The most recent payment error recorded on this payment, when it has a public error code. Absent when none is recorded. `last_payment_error`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1last_payment_error). |
| `payment_intent_id` | Optional | string or null | Flint payment intent ID. `payment_intent_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1payment_intent_id). |
| `reader_id` | Optional | string or null | The reader the payment is or was last presented on. Set when Flint presents it and kept afterward. While processing or requires_action with a reader_id and no payment_source.card.card_present, the payment is on that reader now. After a card is read, the payment can stay processing while Flint captures it. `reader_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1reader_id). |
| `selected_payment_option` | Optional | string or null | Payment option used by this leg, using the same values as PaymentIntent.selected_payment_option. Fixed when the attempt becomes terminal. Omitted when no payment option has been selected. Values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`, `"card_present"`. `selected_payment_option`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1selected_payment_option). |
| `status` | Optional | string or null | Lifecycle status. requires_payment_method covers both a new payment intent and one whose last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are final. Refunds and disputes never change status. Values: `"requires_payment_method"`, `"requires_confirmation"`, `"requires_action"`, `"processing"`, `"requires_capture"`, `"canceled"`, `"succeeded"`, `"expired"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1status). |
| `tip_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The part of `amount_money` that is a tip. Zero when the payment carries no tip. |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.authorization_expires_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.authorization_expires_at variant 1

anyOf variant 1: Effective Flint capture deadline, equal to the earlier of the provider capture deadline and this attempt's sealed resource guarantee. Capture is refused at or after this time, even while status is requires_capture. Omitted until a hold is placed..

- Value shape: string. Effective Flint capture deadline, equal to the earlier of the provider capture deadline and this attempt's sealed resource guarantee. Capture is refused at or after this time, even while status is requires_capture. Omitted until a hold is placed. Effective Flint capture deadline, equal to the earlier of the provider capture deadline and this attempt's sealed resource guarantee. Capture is refused at or after this time, even while status is requires_capture. Omitted until a hold is placed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.authorization_expires_at variant 2

anyOf variant 2.

- Value shape: null. Effective Flint capture deadline, equal to the earlier of the provider capture deadline and this attempt's sealed resource guarantee. Capture is refused at or after this time, even while status is requires_capture. Omitted until a hold is placed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.last_payment_error

The most recent payment error recorded on this payment, when it has a public error code. Absent when none is recorded.

Field definitions: [shared fields](#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.last_payment_error variant 1

anyOf PaymentErrorSummaryPreviousAttributes.

- Optional: `code`, `failed_at`, `message`, `remediation`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.last_payment_error variant 2

anyOf variant 2.

- Undeclared: `code`, `failed_at`, `message`, `remediation`.
- Value shape: null. The most recent payment error recorded on this payment, when it has a public error code. Absent when none is recorded. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.last_payment_error variant 1.code

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.code](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error-variant-1code).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.last_payment_error variant 1.failed_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.failed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error-variant-1failed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.last_payment_error variant 1.message

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.message](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error-variant-1message).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.payment_intent_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.payment_intent_id variant 1

anyOf variant 1: Flint payment intent ID..

- Value shape: string. Flint payment intent ID. Flint payment intent ID. Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.payment_intent_id variant 2

anyOf variant 2.

- Value shape: null. Flint payment intent ID. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.reader_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.reader_id variant 1

anyOf variant 1: The reader the payment is or was last presented on. Set when Flint presents it and kept afterward. While processing or requires_action with a reader_id and no payment_source.card.card_present, the payment is on that reader now. After a card is read, the payment can stay processing while Flint captures it..

- Value shape: string. The reader the payment is or was last presented on. Set when Flint presents it and kept afterward. While processing or requires_action with a reader_id and no payment_source.card.card_present, the payment is on that reader now. After a card is read, the payment can stay processing while Flint captures it. The reader the payment is or was last presented on. Set when Flint presents it and kept afterward. While processing or requires_action with a reader_id and no payment_source.card.card_present, the payment is on that reader now. After a card is read, the payment can stay processing while Flint captures it. Example: `"rdr_01KEZF7C007JA0G24M7SD6P46C"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.reader_id variant 2

anyOf variant 2.

- Value shape: null. The reader the payment is or was last presented on. Set when Flint presents it and kept afterward. While processing or requires_action with a reader_id and no payment_source.card.card_present, the payment is on that reader now. After a card is read, the payment can stay processing while Flint captures it. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.selected_payment_option

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.selected_payment_option variant 1

anyOf variant 1: Payment option used by this leg, using the same values as PaymentIntent.selected_payment_option. Fixed when the attempt becomes terminal. Omitted when no payment option has been selected..

- Value shape: string. Payment option used by this leg, using the same values as PaymentIntent.selected_payment_option. Fixed when the attempt becomes terminal. Omitted when no payment option has been selected. Values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`, `"card_present"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.selected_payment_option variant 2

anyOf variant 2.

- Value shape: null. Payment option used by this leg, using the same values as PaymentIntent.selected_payment_option. Fixed when the attempt becomes terminal. Omitted when no payment option has been selected. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.status variant 1

anyOf variant 1: Lifecycle status. requires_payment_method covers both a new payment intent and one whose last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are final. Refunds and disputes never change status..

- Value shape: string. Lifecycle status. requires_payment_method covers both a new payment intent and one whose last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are final. Refunds and disputes never change status. Values: `"requires_payment_method"`, `"requires_confirmation"`, `"requires_action"`, `"processing"`, `"requires_capture"`, `"canceled"`, `"succeeded"`, `"expired"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.status variant 2

anyOf variant 2.

- Value shape: null. Lifecycle status. requires_payment_method covers both a new payment intent and one whose last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are final. Refunds and disputes never change status. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_return_status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_return_status variant 1

anyOf variant 1: Current return outcome from Get order payment attempt. Absent when no return is known..

- Value shape: string. Current return outcome from Get order payment attempt. Absent when no return is known. Values: `"pending"`, `"refunded"`, `"authorization_released"`, `"needs_attention"`, `"not_charged"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_return_status variant 2

anyOf variant 2.

- Value shape: null. Current return outcome from Get order payment attempt. Absent when no return is known. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1

anyOf variant 1: Steps the buyer must finish in your client before the attempt can continue, such as authentication. Empty when none is pending. Complete them, then resume the attempt. A step that can't open as a URL isn't listed until you resume with `required_client_action_type`..

- Value shape: Array of [PendingPaymentActionPreviousAttributes](../models/PendingPaymentActionPreviousAttributes.md#pendingpaymentactionpreviousattributes). Steps the buyer must finish in your client before the attempt can continue, such as authentication. Empty when none is pending. Complete them, then resume the attempt. A step that can't open as a URL isn't listed until you resume with `required_client_action_type`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 2

anyOf variant 2.

- Value shape: null. Steps the buyer must finish in your client before the attempt can continue, such as authentication. Empty when none is pending. Complete them, then resume the attempt. A step that can't open as a URL isn't listed until you resume with `required_client_action_type`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `action_type` | Optional | string or null | Product-level action type. payment_authentication applies to a payment leg; payment_method_authentication applies to saving a future-billing payment method. card_presentment means present the card on the Tap to Pay reader in your app. Values: `"payment_authentication"`, `"payment_method_authentication"`, `"card_presentment"`. `action_type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1action_type). |
| `client_action` | Optional | Alternative shapes (see declared variants) or null | How to finish this step before continuing through Flint. Flint's API returns a Stripe client secret only for client_action_type stripe. The url branch carries a bearer URL; Stripe's authentication page receives what it needs to run the challenge. `client_action`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action). |
| `expires_at` | Optional | string or null | When this step stops working. For a standalone payment intent, 12 hours after the step was created; for an order payment, when its attempt is canceled. `expires_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1expires_at). |
| `pending_action_id` | Optional | string or null | Stable Flint action ID. Use this to deduplicate a repeated action projection while resuming an attempt. `pending_action_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1pending_action_id). |
| `subject` | Optional | [PendingPaymentActionSubjectPreviousAttributes](../models/PendingPaymentActionSubjectPreviousAttributes.md#pendingpaymentactionsubjectpreviousattributes) or null | The attempt subject that requires client action. Exactly one of payment_intent or setup_payment_source is present. |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.action_type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.action_type variant 1

anyOf variant 1: Product-level action type. payment_authentication applies to a payment leg; payment_method_authentication applies to saving a future-billing payment method. card_presentment means present the card on the Tap to Pay reader in your app..

- Value shape: string. Product-level action type. payment_authentication applies to a payment leg; payment_method_authentication applies to saving a future-billing payment method. card_presentment means present the card on the Tap to Pay reader in your app. Values: `"payment_authentication"`, `"payment_method_authentication"`, `"card_presentment"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.action_type variant 2

anyOf variant 2.

- Value shape: null. Product-level action type. payment_authentication applies to a payment leg; payment_method_authentication applies to saving a future-billing payment method. card_presentment means present the card on the Tap to Pay reader in your app. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action

How to finish this step before continuing through Flint. Flint's API returns a Stripe client secret only for client_action_type stripe. The url branch carries a bearer URL; Stripe's authentication page receives what it needs to run the challenge.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `type` | Conditional | string or null | Selects how to complete the step. The url type opens the authentication page; the stripe type returns a Stripe client secret for Stripe.js handleNextAction. `type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-1type), [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2type). |
| `url` | Conditional | string or null | Bearer URL on Flint's payment-return host. Open it as a redirect, popup, or iframe before expires_at. The Flint API response contains no Stripe client secret; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. `url`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-1url). |
| `stripe` | Conditional | Alternative shapes (see declared variants) | Stripe.js initialization and a Stripe client secret returned by Flint's API for client_action_type stripe. Use the client secret only with handleNextAction; it can also confirm the underlying payment with another card. `stripe`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 1: `type` = `"url"`

anyOf PaymentClientActionPreviousAttributes; anyOf PaymentClientActionURLPreviousAttributes.

- Optional: `type`, `url`.
- Undeclared: `stripe`.
- Constraints for `type`: Values: `"url"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2: `type` = `"stripe"`

anyOf PaymentClientActionPreviousAttributes; anyOf PaymentClientActionStripePreviousAttributes.

- Optional: `stripe`, `type`.
- Undeclared: `url`.
- Constraints for `type`: Values: `"stripe"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 3

anyOf variant 2.

- Undeclared: `type`, `url`, `stripe`.
- Value shape: null. How to finish this step before continuing through Flint. Flint's API returns a Stripe client secret only for client_action_type stripe. The url branch carries a bearer URL; Stripe's authentication page receives what it needs to run the challenge. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 1.type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 1.type variant 1

anyOf variant 1: Selects how to complete the step. The url type opens the authentication page; the stripe type returns a Stripe client secret for Stripe.js handleNextAction..

- Value shape: string. Selects how to complete the step. The url type opens the authentication page; the stripe type returns a Stripe client secret for Stripe.js handleNextAction. Values: `"url"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 1.type variant 2

anyOf variant 2.

- Value shape: null. Selects how to complete the step. The url type opens the authentication page; the stripe type returns a Stripe client secret for Stripe.js handleNextAction. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 1.url

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 1.url variant 1

anyOf variant 1: Bearer URL on Flint's payment-return host. Open it as a redirect, popup, or iframe before expires_at. The Flint API response contains no Stripe client secret; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2..

- Value shape: string. Bearer URL on Flint's payment-return host. Open it as a redirect, popup, or iframe before expires_at. The Flint API response contains no Stripe client secret; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. Bearer URL on Flint's payment-return host. Open it as a redirect, popup, or iframe before expires_at. The Flint API response contains no Stripe client secret; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. minLength: `1`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 1.url variant 2

anyOf variant 2.

- Value shape: null. Bearer URL on Flint's payment-return host. Open it as a redirect, popup, or iframe before expires_at. The Flint API response contains no Stripe client secret; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe

Stripe.js initialization and a Stripe client secret returned by Flint's API for client_action_type stripe. Use the client secret only with handleNextAction; it can also confirm the underlying payment with another card.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `account_id` | Conditional | string or null | Stripe connected account ID to pass as stripeAccount when initializing Stripe.js. Null when the payment has splits: initialize Stripe.js with publishable_key alone and omit stripeAccount. The Terminal SDK ignores this field. `account_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1account_id). |
| `on_behalf_of` | Conditional | string or null | The collecting merchant's Stripe account for a payment on Flint's Stripe account. It identifies the settlement account, not the Stripe.js account. Do not pass it as stripeAccount or to handleNextAction. `on_behalf_of`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1on_behalf_of). |
| `payment_intent` | Conditional | Alternative shapes (see declared variants) | PaymentIntent authority for an order payment authentication action. `payment_intent`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1payment_intent). |
| `publishable_key` | Conditional | string or null | Stripe publishable key for the active Flint payment mode; use this with account_id when loading Stripe.js. The Terminal SDK ignores this field. `publishable_key`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1publishable_key). |
| `setup_intent` | Conditional | Alternative shapes (see declared variants) | SetupIntent authority for a saved-payment-method authentication action. `setup_intent`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1setup_intent). |
| `terminal_payment_intent` | Conditional | Alternative shapes (see declared variants) | Card-present PaymentIntent authority for the Stripe Terminal SDK on a connected Tap to Pay reader. `terminal_payment_intent`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1terminal_payment_intent). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1

anyOf StripePaymentClientActionPreviousAttributes.

- Optional: `account_id`, `on_behalf_of`, `payment_intent`, `publishable_key`, `setup_intent`, `terminal_payment_intent`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 2

anyOf variant 2.

- Undeclared: `account_id`, `on_behalf_of`, `payment_intent`, `publishable_key`, `setup_intent`, `terminal_payment_intent`.
- Value shape: null. Stripe.js initialization and a Stripe client secret returned by Flint's API for client_action_type stripe. Use the client secret only with handleNextAction; it can also confirm the underlying payment with another card. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.account_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.account_id variant 1

anyOf variant 1: Stripe connected account ID to pass as stripeAccount when initializing Stripe.js. Null when the payment has splits: initialize Stripe.js with publishable_key alone and omit stripeAccount. The Terminal SDK ignores this field..

- Value shape: string. Stripe connected account ID to pass as stripeAccount when initializing Stripe.js. Null when the payment has splits: initialize Stripe.js with publishable_key alone and omit stripeAccount. The Terminal SDK ignores this field. Stripe connected account ID to pass as stripeAccount when initializing Stripe.js. Null when the payment has splits: initialize Stripe.js with publishable_key alone and omit stripeAccount. The Terminal SDK ignores this field. Example: `"acct_1234567890"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.account_id variant 2

anyOf variant 2.

- Value shape: null. Stripe connected account ID to pass as stripeAccount when initializing Stripe.js. Null when the payment has splits: initialize Stripe.js with publishable_key alone and omit stripeAccount. The Terminal SDK ignores this field. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.on_behalf_of

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.on_behalf_of variant 1

anyOf variant 1: The collecting merchant's Stripe account for a payment on Flint's Stripe account. It identifies the settlement account, not the Stripe.js account. Do not pass it as stripeAccount or to handleNextAction..

- Value shape: string. The collecting merchant's Stripe account for a payment on Flint's Stripe account. It identifies the settlement account, not the Stripe.js account. Do not pass it as stripeAccount or to handleNextAction. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.on_behalf_of variant 2

anyOf variant 2.

- Value shape: null. The collecting merchant's Stripe account for a payment on Flint's Stripe account. It identifies the settlement account, not the Stripe.js account. Do not pass it as stripeAccount or to handleNextAction. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.payment_intent

PaymentIntent authority for an order payment authentication action.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `client_secret` | Conditional | string or null | PaymentIntent client secret to pass to Stripe.js handleNextAction. `client_secret`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1payment_intent-variant-1client_secret). |
| `stripe_js_call` | Conditional | string or null | Stripe.js operation to perform. Today this is handle_next_action. Values: `"handle_next_action"`. `stripe_js_call`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1payment_intent-variant-1stripe_js_call). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.payment_intent variant 1: `stripe_js_call` = `"handle_next_action"`

anyOf StripePaymentIntentClientActionPreviousAttributes.

- Optional: `client_secret`, `stripe_js_call`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.payment_intent variant 2

anyOf variant 2.

- Undeclared: `client_secret`, `stripe_js_call`.
- Value shape: null. PaymentIntent authority for an order payment authentication action. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.payment_intent variant 1.client_secret

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.payment_intent variant 1.client_secret variant 1

anyOf variant 1: PaymentIntent client secret to pass to Stripe.js handleNextAction..

- Value shape: string. PaymentIntent client secret to pass to Stripe.js handleNextAction. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.payment_intent variant 1.client_secret variant 2

anyOf variant 2.

- Value shape: null. PaymentIntent client secret to pass to Stripe.js handleNextAction. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.payment_intent variant 1.stripe_js_call

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.payment_intent variant 1.stripe_js_call variant 1

anyOf variant 1: Stripe.js operation to perform. Today this is handle_next_action..

- Value shape: string. Stripe.js operation to perform. Today this is handle_next_action. Values: `"handle_next_action"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.payment_intent variant 1.stripe_js_call variant 2

anyOf variant 2.

- Value shape: null. Stripe.js operation to perform. Today this is handle_next_action. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.publishable_key

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.publishable_key variant 1

anyOf variant 1: Stripe publishable key for the active Flint payment mode; use this with account_id when loading Stripe.js. The Terminal SDK ignores this field..

- Value shape: string. Stripe publishable key for the active Flint payment mode; use this with account_id when loading Stripe.js. The Terminal SDK ignores this field. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.publishable_key variant 2

anyOf variant 2.

- Value shape: null. Stripe publishable key for the active Flint payment mode; use this with account_id when loading Stripe.js. The Terminal SDK ignores this field. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.setup_intent

SetupIntent authority for a saved-payment-method authentication action.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `client_secret` | Conditional | string or null | SetupIntent client secret to pass to Stripe.js handleNextAction. `client_secret`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1setup_intent-variant-1client_secret). |
| `stripe_js_call` | Conditional | string or null | Stripe.js operation to perform. Today this is handle_next_action. Values: `"handle_next_action"`. `stripe_js_call`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1payment_intent-variant-1stripe_js_call). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.setup_intent variant 1: `stripe_js_call` = `"handle_next_action"`

anyOf StripeSetupIntentClientActionPreviousAttributes.

- Optional: `client_secret`, `stripe_js_call`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.setup_intent variant 2

anyOf variant 2.

- Undeclared: `client_secret`, `stripe_js_call`.
- Value shape: null. SetupIntent authority for a saved-payment-method authentication action. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.setup_intent variant 1.client_secret

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.setup_intent variant 1.client_secret variant 1

anyOf variant 1: SetupIntent client secret to pass to Stripe.js handleNextAction..

- Value shape: string. SetupIntent client secret to pass to Stripe.js handleNextAction. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.setup_intent variant 1.client_secret variant 2

anyOf variant 2.

- Value shape: null. SetupIntent client secret to pass to Stripe.js handleNextAction. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.setup_intent variant 1.stripe_js_call

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.payment_intent variant 1.stripe_js_call](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1payment_intent-variant-1stripe_js_call).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.terminal_payment_intent

Card-present PaymentIntent authority for the Stripe Terminal SDK on a connected Tap to Pay reader.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `client_secret` | Conditional | string or null | Card-present PaymentIntent client secret to pass to the Terminal SDK's retrievePaymentIntent, then collect and confirm on the connected Tap to Pay reader. `client_secret`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1terminal_payment_intent-variant-1client_secret). |
| `stripe_terminal_sdk_call` | Conditional | string or null | Stripe Terminal SDK operation to perform. collect_and_confirm_payment_intent retrieves, collects, and confirms the payment. Values: `"collect_and_confirm_payment_intent"`. `stripe_terminal_sdk_call`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions-variant-1-fields-1client_action-variant-2stripe-variant-1terminal_payment_intent-variant-1stripe_terminal_sdk_call). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.terminal_payment_intent variant 1: `stripe_terminal_sdk_call` = `"collect_and_confirm_payment_intent"`

anyOf StripeTerminalPaymentIntentClientActionPreviousAttributes.

- Optional: `client_secret`, `stripe_terminal_sdk_call`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.terminal_payment_intent variant 2

anyOf variant 2.

- Undeclared: `client_secret`, `stripe_terminal_sdk_call`.
- Value shape: null. Card-present PaymentIntent authority for the Stripe Terminal SDK on a connected Tap to Pay reader. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.terminal_payment_intent variant 1.client_secret

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.terminal_payment_intent variant 1.client_secret variant 1

anyOf variant 1: Card-present PaymentIntent client secret to pass to the Terminal SDK's retrievePaymentIntent, then collect and confirm on the connected Tap to Pay reader..

- Value shape: string. Card-present PaymentIntent client secret to pass to the Terminal SDK's retrievePaymentIntent, then collect and confirm on the connected Tap to Pay reader. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.terminal_payment_intent variant 1.client_secret variant 2

anyOf variant 2.

- Value shape: null. Card-present PaymentIntent client secret to pass to the Terminal SDK's retrievePaymentIntent, then collect and confirm on the connected Tap to Pay reader. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.terminal_payment_intent variant 1.stripe_terminal_sdk_call

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.terminal_payment_intent variant 1.stripe_terminal_sdk_call variant 1

anyOf variant 1: Stripe Terminal SDK operation to perform. collect_and_confirm_payment_intent retrieves, collects, and confirms the payment..

- Value shape: string. Stripe Terminal SDK operation to perform. collect_and_confirm_payment_intent retrieves, collects, and confirms the payment. Values: `"collect_and_confirm_payment_intent"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.stripe variant 1.terminal_payment_intent variant 1.stripe_terminal_sdk_call variant 2

anyOf variant 2.

- Value shape: null. Stripe Terminal SDK operation to perform. collect_and_confirm_payment_intent retrieves, collects, and confirms the payment. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.type variant 1

anyOf variant 1: Selects how to complete the step. The url type opens the authentication page; the stripe type returns a Stripe client secret for Stripe.js handleNextAction..

- Value shape: string. Selects how to complete the step. The url type opens the authentication page; the stripe type returns a Stripe client secret for Stripe.js handleNextAction. Values: `"stripe"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.client_action variant 2.type variant 2

anyOf variant 2.

- Value shape: null. Selects how to complete the step. The url type opens the authentication page; the stripe type returns a Stripe client secret for Stripe.js handleNextAction. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.expires_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.expires_at variant 1

anyOf variant 1: When this step stops working. For a standalone payment intent, 12 hours after the step was created; for an order payment, when its attempt is canceled..

- Value shape: string. When this step stops working. For a standalone payment intent, 12 hours after the step was created; for an order payment, when its attempt is canceled. When this step stops working. For a standalone payment intent, 12 hours after the step was created; for an order payment, when its attempt is canceled. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.expires_at variant 2

anyOf variant 2.

- Value shape: null. When this step stops working. For a standalone payment intent, 12 hours after the step was created; for an order payment, when its attempt is canceled. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.pending_action_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.pending_action_id variant 1

anyOf variant 1: Stable Flint action ID. Use this to deduplicate a repeated action projection while resuming an attempt..

- Value shape: string. Stable Flint action ID. Use this to deduplicate a repeated action projection while resuming an attempt. Stable Flint action ID. Use this to deduplicate a repeated action projection while resuming an attempt. Example: `"pendact_01KEZF7C00SVMRXWKVZX6R9822"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions variant 1.[] fields 1.pending_action_id variant 2

anyOf variant 2.

- Value shape: null. Stable Flint action ID. Use this to deduplicate a repeated action projection while resuming an attempt. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.required_client_action_type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.required_client_action_type variant 1

anyOf variant 1: The `client_action_type` to resume this attempt with. Present while a pending step can't open as a Flint URL. Finish any steps in `pending_actions`, then resume with this type to receive the step. Omitted when no step needs a different type..

- Value shape: string. The `client_action_type` to resume this attempt with. Present while a pending step can't open as a Flint URL. Finish any steps in `pending_actions`, then resume with this type to receive the step. Omitted when no step needs a different type. Values: `"stripe"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.required_client_action_type variant 2

anyOf variant 2.

- Value shape: null. The `client_action_type` to resume this attempt with. Present while a pending step can't open as a Flint URL. Finish any steps in `pending_actions`, then resume with this type to receive the step. Omitted when no step needs a different type. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.started_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.status variant 1

anyOf variant 1: Where the attempt is in collecting payment or saving a payment method. `partially_succeeded`, `succeeded`, `failed`, `canceled`, and `expired` are final..

- Value shape: string. Where the attempt is in collecting payment or saving a payment method. `partially_succeeded`, `succeeded`, `failed`, `canceled`, and `expired` are final. Values: `"processing"`, `"requires_action"`, `"requires_capture"`, `"partially_succeeded"`, `"succeeded"`, `"failed"`, `"expired"`, `"canceled"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.status variant 2

anyOf variant 2.

- Value shape: null. Where the attempt is in collecting payment or saving a payment method. `partially_succeeded`, `succeeded`, `failed`, `canceled`, and `expired` are final. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.status_reason

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.status_reason variant 1

anyOf variant 1: Non-payment reason an attempt failed, was canceled, or expired. Failed attempts with an unmapped non-payment reason report other. Canceled and expired attempts include a reason only when it adds information beyond status. New values may be added..

- Value shape: string. Non-payment reason an attempt failed, was canceled, or expired. Failed attempts with an unmapped non-payment reason report other. Canceled and expired attempts include a reason only when it adds information beyond status. New values may be added. Values: `"authorization_canceled"`, `"canceled_on_reader"`, `"reader_unavailable"`, `"coupon_reservation_failed"`, `"gift_card_hold_acquisition_failed"`, `"invalid_payment_source"`, `"inventory_unavailable"`, `"order_changed_before_payment"`, `"order_payment_customer_mismatch"`, `"other"`, `"payment_authorization_canceled"`, `"payment_authorization_expired"`, `"payment_confirmation_rejected"`, `"payment_link_capacity_claim_failed"`, `"payment_link_capacity_validation_failed"`, `"payment_method_activation_pending"`, `"payment_method_required"`, `"payment_option_not_allowed"`, `"payment_option_unavailable"`, `"payment_returned"`, `"payment_source_binding_failed"`, `"payment_source_conflict"`, `"payment_source_not_updatable"`, `"payment_source_ownership_mismatch"`, `"rate_limit_exceeded"`, `"resource_guarantee_failed"`, `"setup_action_unavailable"`, `"setup_hold_acquisition_failed"`, `"setup_result_incomplete"`, `"tip_allocation_sync_failed"`, `"zero_balance_hold_acquisition_failed"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.status_reason variant 2

anyOf variant 2.

- Value shape: null. Non-payment reason an attempt failed, was canceled, or expired. Failed attempts with an unmapped non-payment reason report other. Canceled and expired attempts include a reason only when it adds information beyond status. New values may be added. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.supported_actions

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.supported_actions variant 1

anyOf variant 1: Lifecycle actions accepted now. Cancel can be available during collection until a payment leg succeeds. A checkout credential sees only cancel when available. Attempts applying their outcome to the order and terminal attempts list no actions..

- Value shape: Array of string. Lifecycle actions accepted now. Cancel can be available during collection until a payment leg succeeds. A checkout credential sees only cancel when available. Attempts applying their outcome to the order and terminal attempts list no actions. Items values: `"cancel"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions accepted now. Cancel can be available during collection until a payment leg succeeds. A checkout credential sees only cancel when available. Attempts applying their outcome to the order and terminal attempts list no actions. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact

Contact the buyer entered in checkout before paying, saved with the session's checkout credential. Separate from merchant-supplied prefill and customer_prefill from the customer record. Omitted until the buyer saves or clears a field. When a checkout session payment omits buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint clears the contact 30 days after the session ends, and when a customer linked to the session is deleted.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `accepts_marketing` | Conditional | boolean or null | Whether the buyer opted into marketing during checkout. On an order, this is the choice recorded when payment started. An omitted value in an older response means false. `accepts_marketing`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1accepts_marketing). |
| `company_name` | Conditional | string or null | Company name saved in checkout or recorded when payment started. Null when no company name was saved. Older stored responses may omit it. `company_name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1company_name). |
| `email` | Conditional | string or null | Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. `email`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1email). |
| `is_email_cleared` | Conditional | boolean or null | True when the buyer explicitly cleared the email, including before entering one. Saving an email resets it to false. Do not restore a prefilled email while true. `is_email_cleared`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1is_email_cleared). |
| `is_phone_cleared` | Conditional | boolean or null | True when the buyer explicitly cleared the phone, including before entering one. Saving a phone resets it to false. Do not restore a prefilled phone while true. `is_phone_cleared`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1is_phone_cleared). |
| `phone` | Conditional | string or null | Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear. `phone`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1phone). |
| `updated_at` | Conditional | string or null | When the buyer last changed the saved checkout contact. Omitted on order buyer contact. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1updated_at). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1

anyOf CheckoutBuyerContactPreviousAttributes.

- Optional: `accepts_marketing`, `company_name`, `email`, `is_email_cleared`, `is_phone_cleared`, `phone`, `updated_at`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 2

anyOf variant 2.

- Undeclared: `accepts_marketing`, `company_name`, `email`, `is_email_cleared`, `is_phone_cleared`, `phone`, `updated_at`.
- Value shape: null. Contact the buyer entered in checkout before paying, saved with the session's checkout credential. Separate from merchant-supplied prefill and customer_prefill from the customer record. Omitted until the buyer saves or clears a field. When a checkout session payment omits buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint clears the contact 30 days after the session ends, and when a customer linked to the session is deleted. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.accepts_marketing

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.accepts_marketing variant 1

anyOf variant 1: Whether the buyer opted into marketing during checkout. On an order, this is the choice recorded when payment started. An omitted value in an older response means false..

- Value shape: boolean. Whether the buyer opted into marketing during checkout. On an order, this is the choice recorded when payment started. An omitted value in an older response means false. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.accepts_marketing variant 2

anyOf variant 2.

- Value shape: null. Whether the buyer opted into marketing during checkout. On an order, this is the choice recorded when payment started. An omitted value in an older response means false. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.company_name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.company_name variant 1

anyOf variant 1: Company name saved in checkout or recorded when payment started. Null when no company name was saved. Older stored responses may omit it..

- Value shape: string. Company name saved in checkout or recorded when payment started. Null when no company name was saved. Older stored responses may omit it. Company name saved in checkout or recorded when payment started. Null when no company name was saved. Older stored responses may omit it. maxLength: `255`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.company_name variant 2

anyOf variant 2.

- Value shape: null. Company name saved in checkout or recorded when payment started. Null when no company name was saved. Older stored responses may omit it. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.email

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.email variant 1

anyOf variant 1: Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear..

- Value shape: string. Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. Format: `email`. maxLength: `255`. Example: `"buyer@example.com"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.email variant 2

anyOf variant 2.

- Value shape: null. Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_email_cleared

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_email_cleared variant 1

anyOf variant 1: True when the buyer explicitly cleared the email, including before entering one. Saving an email resets it to false. Do not restore a prefilled email while true..

- Value shape: boolean. True when the buyer explicitly cleared the email, including before entering one. Saving an email resets it to false. Do not restore a prefilled email while true. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_email_cleared variant 2

anyOf variant 2.

- Value shape: null. True when the buyer explicitly cleared the email, including before entering one. Saving an email resets it to false. Do not restore a prefilled email while true. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_phone_cleared

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_phone_cleared variant 1

anyOf variant 1: True when the buyer explicitly cleared the phone, including before entering one. Saving a phone resets it to false. Do not restore a prefilled phone while true..

- Value shape: boolean. True when the buyer explicitly cleared the phone, including before entering one. Saving a phone resets it to false. Do not restore a prefilled phone while true. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_phone_cleared variant 2

anyOf variant 2.

- Value shape: null. True when the buyer explicitly cleared the phone, including before entering one. Saving a phone resets it to false. Do not restore a prefilled phone while true. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.phone

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.phone variant 1

anyOf variant 1: Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear..

- Value shape: string. Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear. Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear. pattern: `^\+[1-9][0-9]{1,14}$`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.phone variant 2

anyOf variant 2.

- Value shape: null. Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.updated_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.updated_at variant 1

anyOf variant 1: When the buyer last changed the saved checkout contact. Omitted on order buyer contact..

- Value shape: string. When the buyer last changed the saved checkout contact. Omitted on order buyer contact. When the buyer last changed the saved checkout contact. Omitted on order buyer contact. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the buyer last changed the saved checkout contact. Omitted on order buyer contact. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.can_apply_promotion_code

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.can_apply_promotion_code variant 1

anyOf variant 1: Whether to offer promotion-code entry now. True only while the session is open, is not in recovery, and merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins; null offers entry only when this merchant has an active code promotion whose schedule includes now, in the session's environment. Recomputed on each read. This hint does not change code admission: checkout lifecycle, promotion_config, and merchant policy still apply..

- Value shape: boolean. Whether to offer promotion-code entry now. True only while the session is open, is not in recovery, and merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins; null offers entry only when this merchant has an active code promotion whose schedule includes now, in the session's environment. Recomputed on each read. This hint does not change code admission: checkout lifecycle, promotion_config, and merchant policy still apply. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.can_apply_promotion_code variant 2

anyOf variant 2.

- Value shape: null. Whether to offer promotion-code entry now. True only while the session is open, is not in recovery, and merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins; null offers entry only when this merchant has an active code promotion whose schedule includes now, in the session's environment. Recomputed on each read. This hint does not change code admission: checkout lifecycle, promotion_config, and merchant policy still apply. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.checkout_session_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.checkout_session_id variant 1

anyOf variant 1: Unique identifier for this checkout session, prefixed `cs_`..

- Value shape: string. Unique identifier for this checkout session, prefixed `cs_`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.checkout_session_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this checkout session, prefixed `cs_`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.client_reference

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.client_reference variant 1

anyOf variant 1: Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials..

- Value shape: string. Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. minLength: `1`. maxLength: `255`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.client_reference variant 2

anyOf variant 2.

- Value shape: null. Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.closed_reason_message

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.closed_reason_message variant 1

anyOf variant 1: The note supplied when the checkout session was closed..

- Value shape: string. The note supplied when the checkout session was closed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.closed_reason_message variant 2

anyOf variant 2.

- Value shape: null. The note supplied when the checkout session was closed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.completion_outcome

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.completion_outcome variant 1

anyOf variant 1: The buyer's outcome, derived from the session status and its active payment attempt. Null when the buyer has not finished or the session ended without payment. payment_intent.processing and payment_intent.payment_failed signal changes while a payment is settling, without advancing the session version..

- Value shape: string. The buyer's outcome, derived from the session status and its active payment attempt. Null when the buyer has not finished or the session ended without payment. payment_intent.processing and payment_intent.payment_failed signal changes while a payment is settling, without advancing the session version. Values: `"paid"`, `"partially_paid"`, `"placed_on_account"`, `"processing"`, `null`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.completion_outcome variant 2

anyOf variant 2.

- Value shape: null. The buyer's outcome, derived from the session status and its active payment attempt. Null when the buyer has not finished or the session ended without payment. payment_intent.processing and payment_intent.payment_failed signal changes while a payment is settling, without advancing the session version. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.created_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1

anyOf variant 1: Saved answers in question order. An unchecked checkbox appears as false when that answer was saved. For payment link sessions, these are the answers recorded on the order when the link was resolved. Empty when there are no answers or the answers were erased. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials..

- Value shape: Array of (object and Alternative shapes (see declared variants) and object and Alternative shapes (see declared variants)). Saved answers in question order. An unchecked checkbox appears as false when that answer was saved. For payment link sessions, these are the answers recorded on the order when the link was resolved. Empty when there are no answers or the answers were erased. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. Saved answers in question order. An unchecked checkbox appears as false when that answer was saved. For payment link sessions, these are the answers recorded on the order when the link was resolved. Empty when there are no answers or the answers were erased. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. maxItems: `20`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 2

anyOf variant 2.

- Value shape: null. Saved answers in question order. An unchecked checkbox appears as false when that answer was saved. For payment link sessions, these are the answers recorded on the order when the link was resolved. Empty when there are no answers or the answers were erased. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `custom_field_type` | Optional | (string or null) | The kind of field answered, which determines the type of `value`. Values: `"text"`, `"textarea"`, `"dropdown"`, `"checkbox"`. `custom_field_type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1-variant-1custom_field_type), [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1-variant-2custom_field_type), [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1-variant-3custom_field_type), [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1-variant-4custom_field_type). |
| `key` | Optional | string or null | The field's `key` when checkout started. `key`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1key). |
| `label` | Optional | string or null | The question the buyer saw: the field's `label` when checkout started. `label`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1label). |
| `payment_link_custom_field_id` | Optional | string or null | Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. `payment_link_custom_field_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1payment_link_custom_field_id). |
| `value` | Optional | Varies by condition | The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. `value`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1-variant-1value), [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1-variant-3value), [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1-variant-4value). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 1: `custom_field_type` = `"text"`

anyOf CustomFieldAnswerTextPreviousAttributes.

- Constraints for `custom_field_type`: Values: `"text"`.
- Constraints for `value`: ((string or boolean) or null) and (string or null). The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 2: `custom_field_type` = `"textarea"`

anyOf CustomFieldAnswerTextareaPreviousAttributes.

- Constraints for `custom_field_type`: Values: `"textarea"`.
- Constraints for `value`: ((string or boolean) or null) and (string or null). The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 3: `custom_field_type` = `"dropdown"`

anyOf CustomFieldAnswerDropdownPreviousAttributes.

- Constraints for `custom_field_type`: Values: `"dropdown"`.
- Constraints for `value`: ((string or boolean) or null) and (string or null). The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 4: `custom_field_type` = `"checkbox"`

anyOf CustomFieldAnswerCheckboxPreviousAttributes.

- Constraints for `custom_field_type`: Values: `"checkbox"`.
- Constraints for `value`: ((string or boolean) or null) and (boolean or null). `true` when the buyer checked the box, `false` when they left an optional box unchecked.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 1.custom_field_type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 1.custom_field_type variant 1

anyOf group 1 variant 1: The kind of field answered, which determines the type of `value`..

- Value shape: string. The kind of field answered, which determines the type of `value`. Values: `"text"`, `"textarea"`, `"dropdown"`, `"checkbox"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 1.custom_field_type variant 2, 4, 6

anyOf group 1 variant 2; anyOf group 2 variant 2; anyOf group 3 variant 2.

- Value shape: null. The kind of field answered, which determines the type of `value`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 1.custom_field_type variant 3, 5

anyOf group 2 variant 1: The kind of field answered, which determines the type of `value`.; anyOf group 3 variant 1.

- Value shape: string. The kind of field answered, which determines the type of `value`. Values: `"text"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1.key

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1.key variant 1

anyOf variant 1: The field's `key` when checkout started..

- Value shape: string. The field's `key` when checkout started. The field's `key` when checkout started. minLength: `1`. maxLength: `243`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1.key variant 2

anyOf variant 2.

- Value shape: null. The field's `key` when checkout started. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1.label

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1.label variant 1

anyOf variant 1: The question the buyer saw: the field's `label` when checkout started..

- Value shape: string. The question the buyer saw: the field's `label` when checkout started. The question the buyer saw: the field's `label` when checkout started. minLength: `1`. maxLength: `255`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1.label variant 2

anyOf variant 2.

- Value shape: null. The question the buyer saw: the field's `label` when checkout started. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1.payment_link_custom_field_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1.payment_link_custom_field_id variant 1

anyOf variant 1: Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed..

- Value shape: string. Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. pattern: `^plcf_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"plcf_01KEZF7C00JBQMP98WBXZA3RHS"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1.payment_link_custom_field_id variant 2

anyOf variant 2.

- Value shape: null. Present for payment link answers. Identifies the payment link field the buyer answered, even if the link has since changed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 1.value

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 1.value variant 1

anyOf group 1 variant 1: The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`.; anyOf variant 1.

- Value shape: string. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible. minLength: `1`. maxLength: `4096`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 1.value variant 2

anyOf group 1 variant 1: The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`.; anyOf variant 2.

- Value shape: boolean. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 1.value variant 3, 5

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 1.value variant 4

anyOf group 2 variant 1: The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible..

- Value shape: string. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible. The buyer's answer, from 1 to the field's `max_length` characters. Only the last four digits of a stored card number are visible. minLength: `1`. maxLength: `4096`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 2.custom_field_type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 2.custom_field_type variant 1

anyOf group 1 variant 1: The kind of field answered, which determines the type of `value`..

- Value shape: string. The kind of field answered, which determines the type of `value`. Values: `"text"`, `"textarea"`, `"dropdown"`, `"checkbox"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 2.custom_field_type variant 2, 4, 6

anyOf group 1 variant 2; anyOf group 2 variant 2; anyOf group 3 variant 2.

- Value shape: null. The kind of field answered, which determines the type of `value`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 2.custom_field_type variant 3, 5

anyOf group 2 variant 1: The kind of field answered, which determines the type of `value`.; anyOf group 3 variant 1.

- Value shape: string. The kind of field answered, which determines the type of `value`. Values: `"textarea"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 2.value

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 1.value](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustom_field_answers-variant-1-fields-1-variant-1value).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 3.custom_field_type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 3.custom_field_type variant 1

anyOf group 1 variant 1: The kind of field answered, which determines the type of `value`..

- Value shape: string. The kind of field answered, which determines the type of `value`. Values: `"text"`, `"textarea"`, `"dropdown"`, `"checkbox"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 3.custom_field_type variant 2, 4, 6

anyOf group 1 variant 2; anyOf group 2 variant 2; anyOf group 3 variant 2.

- Value shape: null. The kind of field answered, which determines the type of `value`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 3.custom_field_type variant 3, 5

anyOf group 2 variant 1: The kind of field answered, which determines the type of `value`.; anyOf group 3 variant 1.

- Value shape: string. The kind of field answered, which determines the type of `value`. Values: `"dropdown"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 3.value

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 3.value variant 1

anyOf group 1 variant 1: The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`.; anyOf variant 1.

- Value shape: string. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. minLength: `1`. maxLength: `4096`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 3.value variant 2

anyOf group 1 variant 1: The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`.; anyOf variant 2.

- Value shape: boolean. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 3.value variant 3, 5

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 3.value variant 4

anyOf group 2 variant 1: The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible..

- Value shape: string. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. The option the buyer chose when checkout started. Only the last four digits of a stored card number are visible. minLength: `1`. maxLength: `4096`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 4.custom_field_type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 4.custom_field_type variant 1

anyOf group 1 variant 1: The kind of field answered, which determines the type of `value`..

- Value shape: string. The kind of field answered, which determines the type of `value`. Values: `"text"`, `"textarea"`, `"dropdown"`, `"checkbox"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 4.custom_field_type variant 2, 4, 6

anyOf group 1 variant 2; anyOf group 2 variant 2; anyOf group 3 variant 2.

- Value shape: null. The kind of field answered, which determines the type of `value`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 4.custom_field_type variant 3, 5

anyOf group 2 variant 1: The kind of field answered, which determines the type of `value`.; anyOf group 3 variant 1.

- Value shape: string. The kind of field answered, which determines the type of `value`. Values: `"checkbox"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 4.value

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 4.value variant 1

anyOf group 1 variant 1: The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`.; anyOf variant 1.

- Value shape: string. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. `true` when the buyer checked the box, `false` when they left an optional box unchecked. minLength: `1`. maxLength: `4096`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 4.value variant 2

anyOf group 1 variant 1: The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`.; anyOf variant 2.

- Value shape: boolean. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. `true` when the buyer checked the box, `false` when they left an optional box unchecked. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 4.value variant 3, 5

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. `true` when the buyer checked the box, `false` when they left an optional box unchecked. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_field_answers variant 1.[] fields 1 variant 4.value variant 4

anyOf group 2 variant 1: `true` when the buyer checked the box, `false` when they left an optional box unchecked..

- Value shape: boolean. The buyer's answer: a string for `text`, `textarea`, and `dropdown`; a boolean for `checkbox`. `true` when the buyer checked the box, `false` when they left an optional box unchecked. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_fields

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_fields variant 1

anyOf variant 1: Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field..

- Value shape: Array of [CustomFieldPreviousAttributes](../models/CustomFieldPreviousAttributes.md#customfieldpreviousattributes). Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field. Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field. maxItems: `20`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.custom_fields variant 2

anyOf variant 2.

- Value shape: null. Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer

Present only when `expand` includes `customer`; `null` when expanded and there is no related customer.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Conditional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `customer_id` | Conditional | string or null | Unique identifier for this customer, prefixed `cus_`. `customer_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1customer_id). |
| `email` | Conditional | string or null | Customer email. `null` when the customer has none. Unique among the environment's customers. `email`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1email). |
| `name` | Conditional | string or null | Customer name. `null` when none is set. `name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1name). |
| `phone` | Conditional | string or null | Customer phone number. `null` when none is set. `phone`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1phone). |
| `status` | Conditional | string or null | Where the customer is in the deletion lifecycle. Values: `"active"`, `"deletion_processing"`, `"deleted"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1status). |
| `updated_at` | Conditional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1

anyOf ExpandedCustomerSummaryPreviousAttributes.

- Optional: `created_at`, `customer_id`, `email`, `name`, `phone`, `status`, `updated_at`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 2

anyOf variant 2.

- Undeclared: `created_at`, `customer_id`, `email`, `name`, `phone`, `status`, `updated_at`.
- Value shape: null. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.customer_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.customer_id variant 1

anyOf variant 1: Unique identifier for this customer, prefixed `cus_`..

- Value shape: string. Unique identifier for this customer, prefixed `cus_`. Unique identifier for this customer, prefixed `cus_`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.customer_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this customer, prefixed `cus_`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.email

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.email variant 1

anyOf variant 1: Customer email. `null` when the customer has none. Unique among the environment's customers..

- Value shape: string. Customer email. `null` when the customer has none. Unique among the environment's customers. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.email variant 2

anyOf variant 2.

- Value shape: null. Customer email. `null` when the customer has none. Unique among the environment's customers. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.name variant 1

anyOf variant 1: Customer name. `null` when none is set..

- Value shape: string. Customer name. `null` when none is set. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.name variant 2

anyOf variant 2.

- Value shape: null. Customer name. `null` when none is set. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.phone

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.phone variant 1

anyOf variant 1: Customer phone number. `null` when none is set..

- Value shape: string. Customer phone number. `null` when none is set. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.phone variant 2

anyOf variant 2.

- Value shape: null. Customer phone number. `null` when none is set. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.status variant 1

anyOf variant 1: Where the customer is in the deletion lifecycle..

- Value shape: string. Where the customer is in the deletion lifecycle. Values: `"active"`, `"deletion_processing"`, `"deleted"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.status variant 2

anyOf variant 2.

- Value shape: null. Where the customer is in the deletion lifecycle. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer_id variant 1

anyOf variant 1: The customer of the session's order. Omitted when the order has none. A checkout credential issued for this session acts for this customer. Add expand=customer to include the customer..

- Value shape: string. The customer of the session's order. Omitted when the order has none. A checkout credential issued for this session acts for this customer. Add expand=customer to include the customer. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer_id variant 2

anyOf variant 2.

- Value shape: null. The customer of the session's order. Omitted when the order has none. A checkout credential issued for this session acts for this customer. Add expand=customer to include the customer. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery

Current delivery choices for Flint-owned pricing. External pricing reports requires_explicit_quote; reading this field does not request a delivery quote. Omitted when the session is not open, has no order, or Flint cannot read its delivery.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `buyer_reasons` | Conditional | Array of string or null | Buyer-safe reasons a choice group has no available option. Groups with an available option contribute no reasons. Merchant configuration details are never included. Items values: [9 declared values](#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-buyer_reasons--values). `buyer_reasons`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1buyer_reasons). |
| `choice_groups` | Conditional | Array of [DeliveryQuoteChoiceGroupResourcePreviousAttributes](../models/DeliveryQuoteChoiceGroupResourcePreviousAttributes.md#deliveryquotechoicegroupresourcepreviousattributes) or null | Groups of order items that each choose their own delivery option. Empty until the checkout has a delivery quote. `choice_groups`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups). |
| `delivery_quote_id` | Conditional | string or null | ID of the checkout's current delivery quote. Omitted until the checkout has one. `delivery_quote_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1delivery_quote_id). |
| `delivery_selection_id` | Conditional | string or null | Current delivery selection ID after reconciliation. `null` when no selection is current. Assert this value with expected_delivery_selection_id on checkout delivery writes. `delivery_selection_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1delivery_selection_id). |
| `evaluation_status` | Conditional | string or null | How completely Flint evaluated the candidate delivery methods. Values: `"complete"`, `"incomplete"`, `"degraded"`, `"requires_explicit_quote"`. `evaluation_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1evaluation_status). |
| `expires_at` | Conditional | string or null | RFC3339 timestamp. `expires_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `input_requirements` | Conditional | Array of [DeliveryInputRequirementPreviousAttributes](../models/DeliveryInputRequirementPreviousAttributes.md#deliveryinputrequirementpreviousattributes) or null | Inputs the checkout's delivery methods need. Once the checkout has a delivery quote, these are the quote's input_requirements. Before that, they come from the methods alone and name no choice group: the fields in each method's quote_input_fields, and each recipient field a method requires. `input_requirements`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1input_requirements). |
| `inventory_unavailable` | Conditional | boolean or null | True when a required delivery group has no option and a candidate lacks the requested stock. `inventory_unavailable`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1inventory_unavailable). |
| `merchant_diagnostics` | Conditional | Array of [DeliveryMerchantDiagnosticPreviousAttributes](../models/DeliveryMerchantDiagnosticPreviousAttributes.md#deliverymerchantdiagnosticpreviousattributes) or null | Always present with an API key or dashboard credential. `merchant_diagnostics`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics). |

#### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery buyer_reasons [] values

- `"address_required"`
- `"address_incomplete"`
- `"address_needs_review"`
- `"country_not_served"`
- `"outside_delivery_area"`
- `"no_pickup_location_nearby"`
- `"unavailable_for_these_items"`
- `"temporarily_unavailable"`
- `"out_of_stock"`

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1

anyOf CheckoutDerivedDeliveryResourcePreviousAttributes.

- Optional: `buyer_reasons`, `choice_groups`, `delivery_quote_id`, `delivery_selection_id`, `evaluation_status`, `expires_at`, `input_requirements`, `inventory_unavailable`, `merchant_diagnostics`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 2

anyOf variant 2.

- Undeclared: `buyer_reasons`, `choice_groups`, `delivery_quote_id`, `delivery_selection_id`, `evaluation_status`, `expires_at`, `input_requirements`, `inventory_unavailable`, `merchant_diagnostics`.
- Value shape: null. Current delivery choices for Flint-owned pricing. External pricing reports requires_explicit_quote; reading this field does not request a delivery quote. Omitted when the session is not open, has no order, or Flint cannot read its delivery. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.buyer_reasons

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.buyer_reasons variant 1

anyOf variant 1: Buyer-safe reasons a choice group has no available option. Groups with an available option contribute no reasons. Merchant configuration details are never included..

- Value shape: Array of string. Buyer-safe reasons a choice group has no available option. Groups with an available option contribute no reasons. Merchant configuration details are never included. Items values: `"address_required"`, `"address_incomplete"`, `"address_needs_review"`, `"country_not_served"`, `"outside_delivery_area"`, `"no_pickup_location_nearby"`, `"unavailable_for_these_items"`, `"temporarily_unavailable"`, `"out_of_stock"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.buyer_reasons variant 2

anyOf variant 2.

- Value shape: null. Buyer-safe reasons a choice group has no available option. Groups with an available option contribute no reasons. Merchant configuration details are never included. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1

anyOf variant 1: Groups of order items that each choose their own delivery option. Empty until the checkout has a delivery quote..

- Value shape: Array of [DeliveryQuoteChoiceGroupResourcePreviousAttributes](../models/DeliveryQuoteChoiceGroupResourcePreviousAttributes.md#deliveryquotechoicegroupresourcepreviousattributes). Groups of order items that each choose their own delivery option. Empty until the checkout has a delivery quote. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 2

anyOf variant 2.

- Value shape: null. Groups of order items that each choose their own delivery option. Empty until the checkout has a delivery quote. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address_advisories` | Optional | Array of [DeliveryAddressAdvisoryResourcePreviousAttributes](../models/DeliveryAddressAdvisoryResourcePreviousAttributes.md#deliveryaddressadvisoryresourcepreviousattributes) or null | Buyer-actionable address verification results that affected this choice group. A suggested_address is an explicit correction the buyer may confirm; Flint does not apply it silently. `address_advisories`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1address_advisories). |
| `allowed_types` | Optional | Array of string or null | Delivery types permitted by this group's items. `allowed_types`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1allowed_types). |
| `availability_status` | Optional | string or null | Whether this group has a delivery option the buyer can choose. Values: `"ready"`, `"needs_input"`, `"unavailable"`. `availability_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1availability_status). |
| `buyer_reasons` | Optional | Array of string or null | Buyer-safe reasons a choice group has no available option. Groups with an available option contribute no reasons. Merchant configuration details are never included. Items values: [9 declared values](#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1-buyer_reasons--values). `buyer_reasons`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1buyer_reasons). |
| `candidate_outcomes` | Optional | Map of (object and Alternative shapes (see declared variants)) or null | Evaluation result for each candidate delivery method, keyed by its method ID. `candidate_outcomes`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes). |
| `delivery_choice_group_id` | Optional | string or null | Identifier used to choose one option for this group. `delivery_choice_group_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1delivery_choice_group_id). |
| `evaluation_status` | Optional | string or null | How completely Flint evaluated the group's candidate delivery methods. Values: `"complete"`, `"incomplete"`, `"degraded"`. `evaluation_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1evaluation_status). |
| `execution_legs` | Optional | Array of [DeliveryQuoteExecutionLegResourcePreviousAttributes](../models/DeliveryQuoteExecutionLegResourcePreviousAttributes.md#deliveryquoteexecutionlegresourcepreviousattributes) or null | Where the group's items leave from, one leg per origin Location, when all of its methods leave from the same Locations. Omitted when the origin depends on the chosen method, such as shipping from a warehouse or picking up at a store. Each option then lists its own execution_legs. `execution_legs`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1execution_legs). |
| `input_requirements` | Optional | Array of [DeliveryInputRequirementPreviousAttributes](../models/DeliveryInputRequirementPreviousAttributes.md#deliveryinputrequirementpreviousattributes) or null | Inputs this group's delivery methods need before they can be priced or selected. `input_requirements`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1input_requirements). |
| `line_items` | Optional | Array of [DeliveryQuoteLineItemResourcePreviousAttributes](../models/DeliveryQuoteLineItemResourcePreviousAttributes.md#deliveryquotelineitemresourcepreviousattributes) or null | Order line items, or bundle components, this group covers, with the quantity covered. `line_items`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items). |
| `method_types` | Optional | Array of string or null | Types of the delivery methods that can serve this group's items, each listed once, in the order the methods display. A type is listed before its options are priced, such as a local delivery that waits for the buyer's address, and stays listed while its methods need more input or cannot serve the current input. options lists what the buyer can choose now. A method whose type these items do not allow is left out, and the list is empty when no method can serve them. Items values: `"shipment"`, `"pickup"`, `"local_delivery"`. `method_types`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1method_types). |
| `options` | Optional | Array of object or null | Delivery options the buyer can choose now. `options`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1options). |
| `pickup_unavailable` | Optional | boolean or null | The requested pickup Location or the order's fixed inventory Location cannot be served by this group's pickup methods. `pickup_unavailable`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1pickup_unavailable). |
| `previously_selected_delivery_method_id` | Optional | string or null | Method chosen for this group in the previous selection. Omitted when there is none. `previously_selected_delivery_method_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1previously_selected_delivery_method_id). |
| `stable_key` | Optional | string or null | Identifies the same group across quotes for the same delivery demands and compatible delivery types. It can change when the grouping inputs change. `stable_key`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1stable_key). |

#### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1 buyer_reasons [] values

- `"address_required"`
- `"address_incomplete"`
- `"address_needs_review"`
- `"country_not_served"`
- `"outside_delivery_area"`
- `"no_pickup_location_nearby"`
- `"unavailable_for_these_items"`
- `"temporarily_unavailable"`
- `"out_of_stock"`

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.address_advisories

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.address_advisories variant 1

anyOf variant 1: Buyer-actionable address verification results that affected this choice group. A suggested_address is an explicit correction the buyer may confirm; Flint does not apply it silently..

- Value shape: Array of [DeliveryAddressAdvisoryResourcePreviousAttributes](../models/DeliveryAddressAdvisoryResourcePreviousAttributes.md#deliveryaddressadvisoryresourcepreviousattributes). Buyer-actionable address verification results that affected this choice group. A suggested_address is an explicit correction the buyer may confirm; Flint does not apply it silently. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.address_advisories variant 2

anyOf variant 2.

- Value shape: null. Buyer-actionable address verification results that affected this choice group. A suggested_address is an explicit correction the buyer may confirm; Flint does not apply it silently. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.allowed_types

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.allowed_types variant 1

anyOf variant 1: Delivery types permitted by this group's items..

- Value shape: Array of string. Delivery types permitted by this group's items. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.allowed_types variant 2

anyOf variant 2.

- Value shape: null. Delivery types permitted by this group's items. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.availability_status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.availability_status variant 1

anyOf variant 1: Whether this group has a delivery option the buyer can choose..

- Value shape: string. Whether this group has a delivery option the buyer can choose. Values: `"ready"`, `"needs_input"`, `"unavailable"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.availability_status variant 2

anyOf variant 2.

- Value shape: null. Whether this group has a delivery option the buyer can choose. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.buyer_reasons

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.buyer_reasons](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1buyer_reasons).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1

anyOf variant 1.

- Value shape: Map of (object and Alternative shapes (see declared variants) and object and Alternative shapes (see declared variants)). Evaluation result for each candidate delivery method, keyed by its method ID. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 2

anyOf variant 2.

- Value shape: null. Evaluation result for each candidate delivery method, keyed by its method ID. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address_advisories` | Optional | Array of [DeliveryAddressAdvisoryResourcePreviousAttributes](../models/DeliveryAddressAdvisoryResourcePreviousAttributes.md#deliveryaddressadvisoryresourcepreviousattributes) or null | Address verification results that affected this method. Omitted when there are none. `address_advisories`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1address_advisories). |
| `expected_amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The delivery charge this method will quote once its input_requirements are met, when the charge does not depend on them. Only present on input_required outcomes with fixed pricing. Pickup candidates report it only when every pickup method that could serve the choice group has fixed pricing and the same amount. Omitted when unknown; never included in order amounts. Pickup-location previews do not carry this field. |
| `failure_category` | Optional | string or null | Why Flint could not calculate the method and the action that can make calculation succeed. - `dependency_failure`: Retry after the dependent service recovers. - `timeout`: Retry after the timed-out dependency recovers. - `malformed_response`: Fix the callback response so it matches the documented response schema, then retry. - `callback_transport_failure`: Restore callback DNS, TLS, network connectivity, and response timing, then retry. - `callback_circuit_open`: Restore the callback and wait for circuit recovery before retrying. - `callback_result_invalid`: Fix the callback result fields or values identified by the callback logs, then retry. - `callback_unavailable`: Retry when callback capacity is available, restore the configured callback endpoint, or choose a non-callback pricing strategy. - `pricing_failure`: Fix the method pricing configuration or matching rate, then retry. - `schedule_failure`: Fix the method schedule, timezone, or requested window, then retry. - `option_lifetime_too_short`: Lower the method's minimum option lifetime below the quote's remaining lifetime. A quote for a cart with tracked inventory lasts just under 5 minutes. - `geography_failure`: Fix the destination, origin, or geographic configuration, then retry. - `routing_failure`: Fix inventory routing or origin assignment, then retry. - `invalid_configuration`: Correct the invalid delivery configuration identified by diagnostics, then retry. - `invalid_buyer_input`: Correct the buyer input identified by the outcome, then retry. - `address_verification_failed`: Correct the address fields rejected by verification, then retry. - `address_could_not_be_verified`: Confirm or correct the address, or retry when address verification is available. Values: [16 declared values](DeliveryCandidateOutcomeResourceInput.md#deliverycandidateoutcomeresourceinput-failure_category-values). `failure_category`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1failure_category). |
| `input_requirements` | Optional | Array of [DeliveryInputRequirementPreviousAttributes](../models/DeliveryInputRequirementPreviousAttributes.md#deliveryinputrequirementpreviousattributes) or null | Inputs the method needs before Flint can price it. Set only when `type` is `input_required`. `input_requirements`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements). |
| `option` | Optional | Alternative shapes (see declared variants) | The option the method produced. Set only when `type` is `available`. `option`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option). |
| `retryable` | Optional | boolean or null | Whether trying again later can succeed. Set only when `type` is `cannot_calculate`. `retryable`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1retryable). |
| `type` | Optional | (string or null) | What happened when Flint evaluated this delivery method. Values: `"available"`, `"unavailable"`, `"input_required"`, `"cannot_calculate"`, `"requires_checkout_context"`. `type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1-variant-1type), [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1-variant-2type), [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1-variant-3type), [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1-variant-4type), [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1-variant-5type). |
| `unavailable_reason` | Optional | string or null | Why the method is unavailable and the action that can make it eligible. - `automatic_tax_origin_unsupported`: Automatic tax requires a US fulfillment origin. Choose a method that uses a US location, or use external tax. - `dependency_revoked`: The method revision or a dependency was revoked. Publish a corrected revision, rotate the callback signing secret, or choose another method. - `destination_not_served`: Use a destination covered by this method or choose another method. - `pickup_unavailable`: Choose an available pickup method or location. - `no_window_available`: Choose another offered window or a method with availability for the requested time. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the relevant buyer facts or method eligibility rule. - `method_type_not_allowed`: Choose a method type allowed by every line item in the choice group. - `pricing_unavailable`: Add or activate a matching rate, or provide the required caller-supplied price. - `inventory_unavailable`: The origin or pickup location cannot supply the requested inventory. Reduce the quantity, replenish inventory, or choose another origin or method. Values: [9 declared values](#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1-unavailable_reason-values). `unavailable_reason`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1unavailable_reason). |

#### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 unavailable_reason values

- `"automatic_tax_origin_unsupported"`
- `"dependency_revoked"`
- `"destination_not_served"`
- `"pickup_unavailable"`
- `"no_window_available"`
- `"eligibility_no_match"`
- `"method_type_not_allowed"`
- `"pricing_unavailable"`
- `"inventory_unavailable"`

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 1: `type` = `"available"`

anyOf DeliveryCandidateOutcomeResourceAvailablePreviousAttributes.

- Constraints for `type`: Values: `"available"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 2: `type` = `"unavailable"`

anyOf DeliveryCandidateOutcomeResourceUnavailablePreviousAttributes.

- Constraints for `type`: Values: `"unavailable"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 3: `type` = `"input_required"`

anyOf DeliveryCandidateOutcomeResourceInputRequiredPreviousAttributes.

- Constraints for `type`: Values: `"input_required"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 4: `type` = `"cannot_calculate"`

anyOf DeliveryCandidateOutcomeResourceCannotCalculatePreviousAttributes.

- Constraints for `type`: Values: `"cannot_calculate"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 5: `type` = `"requires_checkout_context"`

anyOf DeliveryCandidateOutcomeResourceRequiresCheckoutContextPreviousAttributes.

- Constraints for `type`: Values: `"requires_checkout_context"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.address_advisories

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.address_advisories variant 1

anyOf variant 1: Address verification results that affected this method. Omitted when there are none..

- Value shape: Array of [DeliveryAddressAdvisoryResourcePreviousAttributes](../models/DeliveryAddressAdvisoryResourcePreviousAttributes.md#deliveryaddressadvisoryresourcepreviousattributes). Address verification results that affected this method. Omitted when there are none. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.address_advisories variant 2

anyOf variant 2.

- Value shape: null. Address verification results that affected this method. Omitted when there are none. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.failure_category

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.failure_category variant 1

anyOf variant 1: Why Flint could not calculate the method and the action that can make calculation succeed.
- `dependency_failure`: Retry after the dependent service recovers.
- `timeout`: Retry after the timed-out dependency recovers.
- `malformed_response`: Fix the callback response so it matches the documented response schema, then retry.
- `callback_transport_failure`: Restore callback DNS, TLS, network connectivity, and response timing, then retry.
- `callback_circuit_open`: Restore the callback and wait for circuit recovery before retrying.
- `callback_result_invalid`: Fix the callback result fields or values identified by the callback logs, then retry.
- `callback_unavailable`: Retry when callback capacity is available, restore the configured callback endpoint, or choose a non-callback pricing strategy.
- `pricing_failure`: Fix the method pricing configuration or matching rate, then retry.
- `schedule_failure`: Fix the method schedule, timezone, or requested window, then retry.
- `option_lifetime_too_short`: Lower the method's minimum option lifetime below the quote's remaining lifetime. A quote for a cart with tracked inventory lasts just under 5 minutes.
- `geography_failure`: Fix the destination, origin, or geographic configuration, then retry.
- `routing_failure`: Fix inventory routing or origin assignment, then retry.
- `invalid_configuration`: Correct the invalid delivery configuration identified by diagnostics, then retry.
- `invalid_buyer_input`: Correct the buyer input identified by the outcome, then retry.
- `address_verification_failed`: Correct the address fields rejected by verification, then retry.
- `address_could_not_be_verified`: Confirm or correct the address, or retry when address verification is available..

- Value shape: string. Why Flint could not calculate the method and the action that can make calculation succeed. - `dependency_failure`: Retry after the dependent service recovers. - `timeout`: Retry after the timed-out dependency recovers. - `malformed_response`: Fix the callback response so it matches the documented response schema, then retry. - `callback_transport_failure`: Restore callback DNS, TLS, network connectivity, and response timing, then retry. - `callback_circuit_open`: Restore the callback and wait for circuit recovery before retrying. - `callback_result_invalid`: Fix the callback result fields or values identified by the callback logs, then retry. - `callback_unavailable`: Retry when callback capacity is available, restore the configured callback endpoint, or choose a non-callback pricing strategy. - `pricing_failure`: Fix the method pricing configuration or matching rate, then retry. - `schedule_failure`: Fix the method schedule, timezone, or requested window, then retry. - `option_lifetime_too_short`: Lower the method's minimum option lifetime below the quote's remaining lifetime. A quote for a cart with tracked inventory lasts just under 5 minutes. - `geography_failure`: Fix the destination, origin, or geographic configuration, then retry. - `routing_failure`: Fix inventory routing or origin assignment, then retry. - `invalid_configuration`: Correct the invalid delivery configuration identified by diagnostics, then retry. - `invalid_buyer_input`: Correct the buyer input identified by the outcome, then retry. - `address_verification_failed`: Correct the address fields rejected by verification, then retry. - `address_could_not_be_verified`: Confirm or correct the address, or retry when address verification is available. Values: `"dependency_failure"`, `"timeout"`, `"malformed_response"`, `"callback_transport_failure"`, `"callback_circuit_open"`, `"callback_result_invalid"`, `"callback_unavailable"`, `"pricing_failure"`, `"schedule_failure"`, `"option_lifetime_too_short"`, `"geography_failure"`, `"routing_failure"`, `"invalid_configuration"`, `"invalid_buyer_input"`, `"address_verification_failed"`, `"address_could_not_be_verified"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.failure_category variant 2

anyOf variant 2.

- Value shape: null. Why Flint could not calculate the method and the action that can make calculation succeed. - `dependency_failure`: Retry after the dependent service recovers. - `timeout`: Retry after the timed-out dependency recovers. - `malformed_response`: Fix the callback response so it matches the documented response schema, then retry. - `callback_transport_failure`: Restore callback DNS, TLS, network connectivity, and response timing, then retry. - `callback_circuit_open`: Restore the callback and wait for circuit recovery before retrying. - `callback_result_invalid`: Fix the callback result fields or values identified by the callback logs, then retry. - `callback_unavailable`: Retry when callback capacity is available, restore the configured callback endpoint, or choose a non-callback pricing strategy. - `pricing_failure`: Fix the method pricing configuration or matching rate, then retry. - `schedule_failure`: Fix the method schedule, timezone, or requested window, then retry. - `option_lifetime_too_short`: Lower the method's minimum option lifetime below the quote's remaining lifetime. A quote for a cart with tracked inventory lasts just under 5 minutes. - `geography_failure`: Fix the destination, origin, or geographic configuration, then retry. - `routing_failure`: Fix inventory routing or origin assignment, then retry. - `invalid_configuration`: Correct the invalid delivery configuration identified by diagnostics, then retry. - `invalid_buyer_input`: Correct the buyer input identified by the outcome, then retry. - `address_verification_failed`: Correct the address fields rejected by verification, then retry. - `address_could_not_be_verified`: Confirm or correct the address, or retry when address verification is available. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1

anyOf variant 1: Inputs the method needs before Flint can price it. Set only when `type` is `input_required`..

- Value shape: Array of [DeliveryInputRequirementPreviousAttributes](../models/DeliveryInputRequirementPreviousAttributes.md#deliveryinputrequirementpreviousattributes). Inputs the method needs before Flint can price it. Set only when `type` is `input_required`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 2

anyOf variant 2.

- Value shape: null. Inputs the method needs before Flint can price it. Set only when `type` is `input_required`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `constraint` | Optional | [DeliveryInputConstraintPreviousAttributes](../models/DeliveryInputConstraintPreviousAttributes.md#deliveryinputconstraintpreviousattributes) or null | The rules the input must follow. `constraint`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint). |
| `delivery_choice_group_ids` | Optional | Array of string or null | Choice groups that need this input. `delivery_choice_group_ids`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1delivery_choice_group_ids). |
| `delivery_input_requirement_id` | Optional | string or null | Unique ID of this requirement. `delivery_input_requirement_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1delivery_input_requirement_id). |
| `delivery_method_ids` | Optional | Array of string or null | Delivery methods that need this input. `delivery_method_ids`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1delivery_method_ids). |
| `delivery_option_ids` | Optional | Array of string or null | Delivery options that need this input. Omitted when the requirement applies to the choice group or method as a whole. `delivery_option_ids`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1delivery_option_ids). |
| `field_path` | Optional | string or null | Request property to fill in, using the same path as error params. Array templates use [] in place of an index. Values: [21 declared values](DeliveryInputRequirementInput.md#deliveryinputrequirementinput-field_path-values). `field_path`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1field_path). |
| `purpose` | Optional | string or null | When the input is needed. Values: `"quote"`, `"selection"`, `"pickup_availability"`. `purpose`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1purpose). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint

The rules the input must follow.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allowed_values` | Conditional | Array of string or null | Values the input must be one of. `allowed_values`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1allowed_values). |
| `earliest_at` | Conditional | string or null | Earliest time the input can name. `earliest_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1earliest_at). |
| `format` | Conditional | string or null | Format the input must follow. `format`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1format). |
| `latest_at` | Conditional | string or null | Latest time the input can name. `latest_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1latest_at). |
| `maximum_length` | Conditional | integer or null | Most characters the input can have. `maximum_length`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1maximum_length). |
| `minimum_length` | Conditional | integer or null | Fewest characters the input can have. `minimum_length`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1minimum_length). |
| `offered_windows` | Conditional | Array of [DeliveryWindowResourcePreviousAttributes](../models/DeliveryWindowResourcePreviousAttributes.md#deliverywindowresourcepreviousattributes) or null | Delivery windows the buyer can choose from. `offered_windows`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1offered_windows). |
| `supported_countries` | Conditional | Array of string or null | Sorted ISO 3166-1 alpha-2 countries the delivery methods can serve, derived from eligibility and rate-table conditions. Only methods that need this address contribute countries. Alternative methods are unioned within each choice group; intersect across groups and intersect with order.tax.supported_countries when the order includes it. A listed country may still require state, postal code, or other eligibility input. Excludes CU, IR, KP, and SY; sanctioned regions within UA and RU are excluded when address data identifies them. `supported_countries`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1supported_countries). |
| `type` | Conditional | string or null | Kind of input the requirement asks for. Values: `"string"`, `"address_field"`, `"email"`, `"phone"`, `"time_window"`, `"coordinate"`, `"caller_supplied_rate"`. `type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1type). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1

anyOf DeliveryInputConstraintPreviousAttributes.

- Optional: `allowed_values`, `earliest_at`, `format`, `latest_at`, `maximum_length`, `minimum_length`, `offered_windows`, `supported_countries`, `type`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 2

anyOf variant 2.

- Undeclared: `allowed_values`, `earliest_at`, `format`, `latest_at`, `maximum_length`, `minimum_length`, `offered_windows`, `supported_countries`, `type`.
- Value shape: null. The rules the input must follow. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.allowed_values

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.allowed_values variant 1

anyOf variant 1: Values the input must be one of..

- Value shape: Array of string. Values the input must be one of. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.allowed_values variant 2

anyOf variant 2.

- Value shape: null. Values the input must be one of. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.earliest_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.earliest_at variant 1

anyOf variant 1: Earliest time the input can name..

- Value shape: string. Earliest time the input can name. Earliest time the input can name. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.earliest_at variant 2

anyOf variant 2.

- Value shape: null. Earliest time the input can name. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.format

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.format variant 1

anyOf variant 1: Format the input must follow..

- Value shape: string. Format the input must follow. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.format variant 2

anyOf variant 2.

- Value shape: null. Format the input must follow. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.latest_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.latest_at variant 1

anyOf variant 1: Latest time the input can name..

- Value shape: string. Latest time the input can name. Latest time the input can name. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.latest_at variant 2

anyOf variant 2.

- Value shape: null. Latest time the input can name. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.maximum_length

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.maximum_length variant 1

anyOf variant 1: Most characters the input can have..

- Value shape: integer. Most characters the input can have. Most characters the input can have. Format: `int32`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.maximum_length variant 2

anyOf variant 2.

- Value shape: null. Most characters the input can have. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.minimum_length

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.minimum_length variant 1

anyOf variant 1: Fewest characters the input can have..

- Value shape: integer. Fewest characters the input can have. Fewest characters the input can have. Format: `int32`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.minimum_length variant 2

anyOf variant 2.

- Value shape: null. Fewest characters the input can have. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1

anyOf variant 1: Delivery windows the buyer can choose from..

- Value shape: Array of [DeliveryWindowResourcePreviousAttributes](../models/DeliveryWindowResourcePreviousAttributes.md#deliverywindowresourcepreviousattributes). Delivery windows the buyer can choose from. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 2

anyOf variant 2.

- Value shape: null. Delivery windows the buyer can choose from. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Price of delivery in this window. |
| `delivery_window_id` | Optional | string or null | ID of this window. The buyer sends it to choose the window. `delivery_window_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1offered_windows-variant-1-fields-1delivery_window_id). |
| `end_at` | Optional | string or null | End of this delivery window. `end_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1offered_windows-variant-1-fields-1end_at). |
| `expires_at` | Optional | string or null | Last moment the buyer can choose this window. For a schedule_window method it is the preparation lead time before the window starts, or the same-day cutoff when that is earlier. `expires_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1offered_windows-variant-1-fields-1expires_at). |
| `start_at` | Optional | string or null | Start of this delivery window. `start_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1offered_windows-variant-1-fields-1start_at). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.delivery_window_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.delivery_window_id variant 1

anyOf variant 1: ID of this window. The buyer sends it to choose the window..

- Value shape: string. ID of this window. The buyer sends it to choose the window. ID of this window. The buyer sends it to choose the window. Example: `"fwin_f3539d59e7d8e9ea803c681d0d155ecdce9de54aa27b90aec630cae8f086b31d"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.delivery_window_id variant 2

anyOf variant 2.

- Value shape: null. ID of this window. The buyer sends it to choose the window. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.end_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.end_at variant 1

anyOf variant 1: End of this delivery window..

- Value shape: string. End of this delivery window. End of this delivery window. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.end_at variant 2

anyOf variant 2.

- Value shape: null. End of this delivery window. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.expires_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.expires_at variant 1

anyOf variant 1: Last moment the buyer can choose this window. For a schedule_window method it is the preparation lead time before the window starts, or the same-day cutoff when that is earlier..

- Value shape: string. Last moment the buyer can choose this window. For a schedule_window method it is the preparation lead time before the window starts, or the same-day cutoff when that is earlier. Last moment the buyer can choose this window. For a schedule_window method it is the preparation lead time before the window starts, or the same-day cutoff when that is earlier. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.expires_at variant 2

anyOf variant 2.

- Value shape: null. Last moment the buyer can choose this window. For a schedule_window method it is the preparation lead time before the window starts, or the same-day cutoff when that is earlier. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.start_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.start_at variant 1

anyOf variant 1: Start of this delivery window..

- Value shape: string. Start of this delivery window. Start of this delivery window. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1.start_at variant 2

anyOf variant 2.

- Value shape: null. Start of this delivery window. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.supported_countries

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.supported_countries variant 1

anyOf variant 1: Sorted ISO 3166-1 alpha-2 countries the delivery methods can serve, derived from eligibility and rate-table conditions. Only methods that need this address contribute countries. Alternative methods are unioned within each choice group; intersect across groups and intersect with order.tax.supported_countries when the order includes it. A listed country may still require state, postal code, or other eligibility input. Excludes CU, IR, KP, and SY; sanctioned regions within UA and RU are excluded when address data identifies them..

- Value shape: Array of string. Sorted ISO 3166-1 alpha-2 countries the delivery methods can serve, derived from eligibility and rate-table conditions. Only methods that need this address contribute countries. Alternative methods are unioned within each choice group; intersect across groups and intersect with order.tax.supported_countries when the order includes it. A listed country may still require state, postal code, or other eligibility input. Excludes CU, IR, KP, and SY; sanctioned regions within UA and RU are excluded when address data identifies them. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.supported_countries variant 2

anyOf variant 2.

- Value shape: null. Sorted ISO 3166-1 alpha-2 countries the delivery methods can serve, derived from eligibility and rate-table conditions. Only methods that need this address contribute countries. Alternative methods are unioned within each choice group; intersect across groups and intersect with order.tax.supported_countries when the order includes it. A listed country may still require state, postal code, or other eligibility input. Excludes CU, IR, KP, and SY; sanctioned regions within UA and RU are excluded when address data identifies them. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.type variant 1

anyOf variant 1: Kind of input the requirement asks for..

- Value shape: string. Kind of input the requirement asks for. Values: `"string"`, `"address_field"`, `"email"`, `"phone"`, `"time_window"`, `"coordinate"`, `"caller_supplied_rate"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.type variant 2

anyOf variant 2.

- Value shape: null. Kind of input the requirement asks for. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_choice_group_ids

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_choice_group_ids variant 1

anyOf variant 1: Choice groups that need this input..

- Value shape: Array of string. Choice groups that need this input. Items: Example: `"dcgrp_01KEZF7C00KYKJQ897HWM86AT8"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_choice_group_ids variant 2

anyOf variant 2.

- Value shape: null. Choice groups that need this input. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_input_requirement_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_input_requirement_id variant 1

anyOf variant 1: Unique ID of this requirement..

- Value shape: string. Unique ID of this requirement. Unique ID of this requirement. Example: `"req_24c2628d965d791d993ab70c2c9f77882cc189e3039ef9ef68bf935e59717580"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_input_requirement_id variant 2

anyOf variant 2.

- Value shape: null. Unique ID of this requirement. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_method_ids

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_method_ids variant 1

anyOf variant 1: Delivery methods that need this input..

- Value shape: Array of string. Delivery methods that need this input. Items: Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_method_ids variant 2

anyOf variant 2.

- Value shape: null. Delivery methods that need this input. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_option_ids

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_option_ids variant 1

anyOf variant 1: Delivery options that need this input. Omitted when the requirement applies to the choice group or method as a whole..

- Value shape: Array of string. Delivery options that need this input. Omitted when the requirement applies to the choice group or method as a whole. Items: Example: `"dopt_01KEZF7C00JM9TDZQZ5KQJ6923"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.delivery_option_ids variant 2

anyOf variant 2.

- Value shape: null. Delivery options that need this input. Omitted when the requirement applies to the choice group or method as a whole. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.field_path

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.field_path variant 1

anyOf variant 1: Request property to fill in, using the same path as error params. Array templates use [] in place of an index..

- Value shape: string. Request property to fill in, using the same path as error params. Array templates use [] in place of an index. Values: `"destination_address"`, `"destination_address.line1"`, `"destination_address.line2"`, `"destination_address.city"`, `"destination_address.country"`, `"destination_address.state"`, `"destination_address.postal_code"`, `"buyer_location"`, `"buyer_location.address.line1"`, `"buyer_location.address.line2"`, `"buyer_location.address.city"`, `"buyer_location.address.country"`, `"buyer_location.address.state"`, `"buyer_location.address.postal_code"`, `"buyer_location.coordinate"`, `"pickup_location_id"`, `"recipient.name"`, `"recipient.email"`, `"recipient.phone"`, `"choices[].input.delivery_window_id"`, `"method_results"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.field_path variant 2

anyOf variant 2.

- Value shape: null. Request property to fill in, using the same path as error params. Array templates use [] in place of an index. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.purpose

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.purpose variant 1

anyOf variant 1: When the input is needed..

- Value shape: string. When the input is needed. Values: `"quote"`, `"selection"`, `"pickup_availability"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.purpose variant 2

anyOf variant 2.

- Value shape: null. When the input is needed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option

The option the method produced. Set only when `type` is `available`.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Delivery charge for this option. |
| `arrival_estimate` | Conditional | [DeliveryArrivalEstimatePreviousAttributes](../models/DeliveryArrivalEstimatePreviousAttributes.md#deliveryarrivalestimatepreviousattributes) or null | Estimated arrival dates. Omitted when the method makes no timing promise. `arrival_estimate`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1arrival_estimate). |
| `buyer_instructions` | Conditional | [BuyerInstructionsConfigPreviousAttributes](../models/BuyerInstructionsConfigPreviousAttributes.md#buyerinstructionsconfigpreviousattributes) or null | The instructions field checkout collects for this option: whether it is enabled and required, and its label and placeholder. |
| `charge_tax_category` | Conditional | string or null | Flint charge tax category. Values: `"service_fee"`, `"shipping"`, `"delivery"`, `"handling"`, `"surcharge"`. `charge_tax_category`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1charge_tax_category). |
| `consumed_by_delivery_selection_id` | Conditional | string or null | ID of the delivery selection that chose this option. Omitted until a selection does. `consumed_by_delivery_selection_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1consumed_by_delivery_selection_id). |
| `delivery_method_id` | Conditional | string or null | ID of the delivery method that produced this option. `delivery_method_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_method_id). |
| `delivery_method_revision_id` | Conditional | string or null | ID of the method revision this option was priced from. `delivery_method_revision_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_method_revision_id). |
| `delivery_option_id` | Conditional | string or null | ID to send when choosing this option in a delivery selection. Omitted on delivery previews, whose options cannot be selected. `delivery_option_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_option_id). |
| `delivery_plan` | Conditional | [DeliveryPlanPreviousAttributes](../models/DeliveryPlanPreviousAttributes.md#deliveryplanpreviousattributes) or null | How the option divides the items into deliveries. `delivery_plan`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_plan). |
| `description` | Conditional | string or null | Buyer-visible description of the option. Omitted when the method has none. `description`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1description). |
| `display_position` | Conditional | integer or null | Position in which this option displays among the others. Lower values display first. `display_position`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1display_position). |
| `execution_legs` | Conditional | Array of [DeliveryQuoteExecutionLegResourcePreviousAttributes](../models/DeliveryQuoteExecutionLegResourcePreviousAttributes.md#deliveryquoteexecutionlegresourcepreviousattributes) or null | Where this option's items leave from, one leg per origin Location. Under method_origin routing each method uses its own origin, so a pickup option leaves from the chosen store while a shipment option can leave from a warehouse. Selecting the option makes these legs the selection's execution legs. `execution_legs`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1execution_legs). |
| `expires_at` | Conditional | string or null | Last moment a delivery selection can choose this option: the quote's expires_at, or earlier when the rate the merchant's callback or server returned expires first. Afterward the option is left out of the quote's options and selecting it requires a new quote. Omitted on delivery previews, whose options can't be selected. `expires_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1expires_at). |
| `local_delivery` | Conditional | [DeliveryLocalDeliveryDetailsPreviousAttributes](../models/DeliveryLocalDeliveryDetailsPreviousAttributes.md#deliverylocaldeliverydetailspreviousattributes) or null | Local delivery details. Set only when `type` is `local_delivery`. |
| `name` | Conditional | string or null | Buyer-visible name of the option. `name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1name). |
| `offered_windows` | Conditional | Array of [DeliveryWindowResourcePreviousAttributes](../models/DeliveryWindowResourcePreviousAttributes.md#deliverywindowresourcepreviousattributes) or null | Delivery windows the buyer can choose from. Omitted when `window_selection` is `none`. `offered_windows`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1offered_windows). |
| `pickup` | Conditional | [DeliveryPickupDetailsPreviousAttributes](../models/DeliveryPickupDetailsPreviousAttributes.md#deliverypickupdetailspreviousattributes) or null | Pickup details. Set only when `type` is `pickup`. |
| `recipient_requirements` | Conditional | Array of [DeliveryRecipientRequirementPreviousAttributes](../models/DeliveryRecipientRequirementPreviousAttributes.md#deliveryrecipientrequirementpreviousattributes) or null | Recipient fields this option asks for. A selection can leave out required fields, but payment needs them. `recipient_requirements`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1recipient_requirements). |
| `recommended` | Conditional | boolean or null | Whether Flint recommends this option over the others in the group, based on the methods' `recommendation_priority`. `recommended`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1recommended). |
| `shipment` | Conditional | [DeliveryShipmentDetailsPreviousAttributes](../models/DeliveryShipmentDetailsPreviousAttributes.md#deliveryshipmentdetailspreviousattributes) or null | Shipment details. Set only when `type` is `shipment`. |
| `taxable` | Conditional | boolean or null | Whether tax applies to the delivery charge. `taxable`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1taxable). |
| `timezone` | Conditional | string or null | IANA timezone for displaying window_start_at, window_end_at, and any offered windows. `timezone`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1timezone). |
| `type` | Conditional | string or null | Delivery type of this option. Values: `"shipment"`, `"pickup"`, `"local_delivery"`. `type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1type). |
| `window_end_at` | Conditional | string or null | End of the delivery window for this option. Omitted when the option has no single window; see offered_windows. `window_end_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_end_at). |
| `window_pricing` | Conditional | string or null | Whether the offered windows cost the same. Values: `"uniform"`, `"varies"`. `window_pricing`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_pricing). |
| `window_selection` | Conditional | string or null | Whether the buyer chooses a delivery window. Values: `"none"`, `"offered"`. `window_selection`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_selection). |
| `window_start_at` | Conditional | string or null | Start of the delivery window for this option. Omitted when the option has no single window; see offered_windows. `window_start_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_start_at). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1

anyOf DeliveryOptionProjectionPreviousAttributes.

- Optional: `amount_money`, `arrival_estimate`, `buyer_instructions`, `charge_tax_category`, `consumed_by_delivery_selection_id`, `delivery_method_id`, `delivery_method_revision_id`, `delivery_option_id`, `delivery_plan`, `description`, `display_position`, `execution_legs`, `expires_at`, `local_delivery`, `name`, `offered_windows`, `pickup`, `recipient_requirements`, `recommended`, `shipment`, `taxable`, `timezone`, `type`, `window_end_at`, `window_pricing`, `window_selection`, `window_start_at`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 2

anyOf variant 2.

- Undeclared: `amount_money`, `arrival_estimate`, `buyer_instructions`, `charge_tax_category`, `consumed_by_delivery_selection_id`, `delivery_method_id`, `delivery_method_revision_id`, `delivery_option_id`, `delivery_plan`, `description`, `display_position`, `execution_legs`, `expires_at`, `local_delivery`, `name`, `offered_windows`, `pickup`, `recipient_requirements`, `recommended`, `shipment`, `taxable`, `timezone`, `type`, `window_end_at`, `window_pricing`, `window_selection`, `window_start_at`.
- Value shape: null. The option the method produced. Set only when `type` is `available`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate

Estimated arrival dates. Omitted when the method makes no timing promise.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `earliest_date` | Conditional | string or null | Calendar date in the option timezone. Do not parse it as a UTC timestamp. `earliest_date`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1arrival_estimate-variant-1earliest_date). |
| `latest_date` | Conditional | string or null | Calendar date in the option timezone. Do not parse it as a UTC timestamp. `latest_date`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1arrival_estimate-variant-1earliest_date). |
| `timezone` | Conditional | string or null | Uses an IANA time zone name. `timezone`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1arrival_estimate-variant-1timezone). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate variant 1

anyOf DeliveryArrivalEstimatePreviousAttributes.

- Optional: `earliest_date`, `latest_date`, `timezone`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate variant 2

anyOf variant 2.

- Undeclared: `earliest_date`, `latest_date`, `timezone`.
- Value shape: null. Estimated arrival dates. Omitted when the method makes no timing promise. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate variant 1.earliest_date

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate variant 1.earliest_date variant 1

anyOf variant 1: Calendar date in the option timezone. Do not parse it as a UTC timestamp..

- Value shape: string. Calendar date in the option timezone. Do not parse it as a UTC timestamp. Calendar date in the option timezone. Do not parse it as a UTC timestamp. Format: `date`. Example: `"2026-08-02"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate variant 1.earliest_date variant 2

anyOf variant 2.

- Value shape: null. Calendar date in the option timezone. Do not parse it as a UTC timestamp. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate variant 1.latest_date

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate variant 1.earliest_date](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1arrival_estimate-variant-1earliest_date).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate variant 1.timezone

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate variant 1.timezone variant 1

anyOf variant 1: Uses an IANA time zone name..

- Value shape: string. Uses an IANA time zone name. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate variant 1.timezone variant 2

anyOf variant 2.

- Value shape: null. Uses an IANA time zone name. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.charge_tax_category

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.charge_tax_category variant 1

anyOf variant 1: Flint charge tax category..

- Value shape: string. Flint charge tax category. Values: `"service_fee"`, `"shipping"`, `"delivery"`, `"handling"`, `"surcharge"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.charge_tax_category variant 2

anyOf variant 2.

- Value shape: null. Flint charge tax category. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.consumed_by_delivery_selection_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.consumed_by_delivery_selection_id variant 1

anyOf variant 1: ID of the delivery selection that chose this option. Omitted until a selection does..

- Value shape: string. ID of the delivery selection that chose this option. Omitted until a selection does. ID of the delivery selection that chose this option. Omitted until a selection does. Example: `"dsel_01KEZF7C00QC35XBXVXQSCEB2D"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.consumed_by_delivery_selection_id variant 2

anyOf variant 2.

- Value shape: null. ID of the delivery selection that chose this option. Omitted until a selection does. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_method_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_method_id variant 1

anyOf variant 1: ID of the delivery method that produced this option..

- Value shape: string. ID of the delivery method that produced this option. ID of the delivery method that produced this option. Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_method_id variant 2

anyOf variant 2.

- Value shape: null. ID of the delivery method that produced this option. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_method_revision_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_method_revision_id variant 1

anyOf variant 1: ID of the method revision this option was priced from..

- Value shape: string. ID of the method revision this option was priced from. ID of the method revision this option was priced from. Example: `"dmetr_01KEZF7C001ZF9D92DY1G51GV9"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_method_revision_id variant 2

anyOf variant 2.

- Value shape: null. ID of the method revision this option was priced from. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_option_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_option_id variant 1

anyOf variant 1: ID to send when choosing this option in a delivery selection. Omitted on delivery previews, whose options cannot be selected..

- Value shape: string. ID to send when choosing this option in a delivery selection. Omitted on delivery previews, whose options cannot be selected. ID to send when choosing this option in a delivery selection. Omitted on delivery previews, whose options cannot be selected. Example: `"dopt_01KEZF7C00JM9TDZQZ5KQJ6923"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_option_id variant 2

anyOf variant 2.

- Value shape: null. ID to send when choosing this option in a delivery selection. Omitted on delivery previews, whose options cannot be selected. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan

How the option divides the items into deliveries.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `complete_by_at` | Conditional | string or null | RFC3339 timestamp. `complete_by_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `first_arrival_at` | Conditional | string or null | RFC3339 timestamp. `first_arrival_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `planned_delivery_count` | Conditional | integer or null | Number of deliveries the plan makes. `planned_delivery_count`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_plan-variant-1planned_delivery_count). |
| `type` | Conditional | string or null | Whether the items arrive together. Values: `"single_delivery"`, `"multiple_deliveries"`. `type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_plan-variant-1type). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan variant 1

anyOf DeliveryPlanPreviousAttributes.

- Optional: `complete_by_at`, `first_arrival_at`, `planned_delivery_count`, `type`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan variant 2

anyOf variant 2.

- Undeclared: `complete_by_at`, `first_arrival_at`, `planned_delivery_count`, `type`.
- Value shape: null. How the option divides the items into deliveries. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan variant 1.complete_by_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan variant 1.first_arrival_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan variant 1.planned_delivery_count

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan variant 1.planned_delivery_count variant 1

anyOf variant 1: Number of deliveries the plan makes..

- Value shape: integer. Number of deliveries the plan makes. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan variant 1.planned_delivery_count variant 2

anyOf variant 2.

- Value shape: null. Number of deliveries the plan makes. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan variant 1.type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan variant 1.type variant 1

anyOf variant 1: Whether the items arrive together..

- Value shape: string. Whether the items arrive together. Values: `"single_delivery"`, `"multiple_deliveries"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan variant 1.type variant 2

anyOf variant 2.

- Value shape: null. Whether the items arrive together. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.description

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.description variant 1

anyOf variant 1: Buyer-visible description of the option. Omitted when the method has none..

- Value shape: string. Buyer-visible description of the option. Omitted when the method has none. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.description variant 2

anyOf variant 2.

- Value shape: null. Buyer-visible description of the option. Omitted when the method has none. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.display_position

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.display_position variant 1

anyOf variant 1: Position in which this option displays among the others. Lower values display first..

- Value shape: integer. Position in which this option displays among the others. Lower values display first. Position in which this option displays among the others. Lower values display first. Format: `int32`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.display_position variant 2

anyOf variant 2.

- Value shape: null. Position in which this option displays among the others. Lower values display first. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs variant 1

anyOf variant 1: Where this option's items leave from, one leg per origin Location. Under method_origin routing each method uses its own origin, so a pickup option leaves from the chosen store while a shipment option can leave from a warehouse. Selecting the option makes these legs the selection's execution legs..

- Value shape: Array of [DeliveryQuoteExecutionLegResourcePreviousAttributes](../models/DeliveryQuoteExecutionLegResourcePreviousAttributes.md#deliveryquoteexecutionlegresourcepreviousattributes). Where this option's items leave from, one leg per origin Location. Under method_origin routing each method uses its own origin, so a pickup option leaves from the chosen store while a shipment option can leave from a warehouse. Selecting the option makes these legs the selection's execution legs. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs variant 2

anyOf variant 2.

- Value shape: null. Where this option's items leave from, one leg per origin Location. Under method_origin routing each method uses its own origin, so a pickup option leaves from the chosen store while a shipment option can leave from a warehouse. Selecting the option makes these legs the selection's execution legs. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `delivery_execution_leg_id` | Optional | string or null | Unique ID of this leg. `delivery_execution_leg_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1execution_legs-variant-1-fields-1delivery_execution_leg_id). |
| `origin_location_id` | Optional | string or null | ID of the Location the items leave from. `origin_location_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1execution_legs-variant-1-fields-1origin_location_id). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs variant 1.[] fields 1.delivery_execution_leg_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs variant 1.[] fields 1.delivery_execution_leg_id variant 1

anyOf variant 1: Unique ID of this leg..

- Value shape: string. Unique ID of this leg. Unique ID of this leg. Example: `"dleg_01KEZF7C00VB59BKTRC8W4KR4M"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs variant 1.[] fields 1.delivery_execution_leg_id variant 2

anyOf variant 2.

- Value shape: null. Unique ID of this leg. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs variant 1.[] fields 1.origin_location_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs variant 1.[] fields 1.origin_location_id variant 1

anyOf variant 1: ID of the Location the items leave from..

- Value shape: string. ID of the Location the items leave from. ID of the Location the items leave from. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs variant 1.[] fields 1.origin_location_id variant 2

anyOf variant 2.

- Value shape: null. ID of the Location the items leave from. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.expires_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.expires_at variant 1

anyOf variant 1: Last moment a delivery selection can choose this option: the quote's expires_at, or earlier when the rate the merchant's callback or server returned expires first. Afterward the option is left out of the quote's options and selecting it requires a new quote. Omitted on delivery previews, whose options can't be selected..

- Value shape: string. Last moment a delivery selection can choose this option: the quote's expires_at, or earlier when the rate the merchant's callback or server returned expires first. Afterward the option is left out of the quote's options and selecting it requires a new quote. Omitted on delivery previews, whose options can't be selected. Last moment a delivery selection can choose this option: the quote's expires_at, or earlier when the rate the merchant's callback or server returned expires first. Afterward the option is left out of the quote's options and selecting it requires a new quote. Omitted on delivery previews, whose options can't be selected. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.expires_at variant 2

anyOf variant 2.

- Value shape: null. Last moment a delivery selection can choose this option: the quote's expires_at, or earlier when the rate the merchant's callback or server returned expires first. Afterward the option is left out of the quote's options and selecting it requires a new quote. Omitted on delivery previews, whose options can't be selected. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.name variant 1

anyOf variant 1: Buyer-visible name of the option..

- Value shape: string. Buyer-visible name of the option. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.name variant 2

anyOf variant 2.

- Value shape: null. Buyer-visible name of the option. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.offered_windows

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.offered_windows variant 1

anyOf variant 1: Delivery windows the buyer can choose from. Omitted when `window_selection` is `none`..

- Value shape: Array of [DeliveryWindowResourcePreviousAttributes](../models/DeliveryWindowResourcePreviousAttributes.md#deliverywindowresourcepreviousattributes). Delivery windows the buyer can choose from. Omitted when `window_selection` is `none`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.offered_windows variant 2

anyOf variant 2.

- Value shape: null. Delivery windows the buyer can choose from. Omitted when `window_selection` is `none`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.offered_windows variant 1.[] fields 1

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1offered_windows-variant-1-fields-1).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.recipient_requirements

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.recipient_requirements variant 1

anyOf variant 1: Recipient fields this option asks for. A selection can leave out required fields, but payment needs them..

- Value shape: Array of [DeliveryRecipientRequirementPreviousAttributes](../models/DeliveryRecipientRequirementPreviousAttributes.md#deliveryrecipientrequirementpreviousattributes). Recipient fields this option asks for. A selection can leave out required fields, but payment needs them. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.recipient_requirements variant 2

anyOf variant 2.

- Value shape: null. Recipient fields this option asks for. A selection can leave out required fields, but payment needs them. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.recommended

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.recommended variant 1

anyOf variant 1: Whether Flint recommends this option over the others in the group, based on the methods' `recommendation_priority`..

- Value shape: boolean. Whether Flint recommends this option over the others in the group, based on the methods' `recommendation_priority`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.recommended variant 2

anyOf variant 2.

- Value shape: null. Whether Flint recommends this option over the others in the group, based on the methods' `recommendation_priority`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.taxable

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.taxable variant 1

anyOf variant 1: Whether tax applies to the delivery charge..

- Value shape: boolean. Whether tax applies to the delivery charge. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.taxable variant 2

anyOf variant 2.

- Value shape: null. Whether tax applies to the delivery charge. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.timezone

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.timezone variant 1

anyOf variant 1: IANA timezone for displaying window_start_at, window_end_at, and any offered windows..

- Value shape: string. IANA timezone for displaying window_start_at, window_end_at, and any offered windows. IANA timezone for displaying window_start_at, window_end_at, and any offered windows. Example: `"America/New_York"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.timezone variant 2

anyOf variant 2.

- Value shape: null. IANA timezone for displaying window_start_at, window_end_at, and any offered windows. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.type variant 1

anyOf variant 1: Delivery type of this option..

- Value shape: string. Delivery type of this option. Values: `"shipment"`, `"pickup"`, `"local_delivery"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.type variant 2

anyOf variant 2.

- Value shape: null. Delivery type of this option. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_end_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_end_at variant 1

anyOf variant 1: End of the delivery window for this option. Omitted when the option has no single window; see offered_windows..

- Value shape: string. End of the delivery window for this option. Omitted when the option has no single window; see offered_windows. End of the delivery window for this option. Omitted when the option has no single window; see offered_windows. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_end_at variant 2

anyOf variant 2.

- Value shape: null. End of the delivery window for this option. Omitted when the option has no single window; see offered_windows. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_pricing

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_pricing variant 1

anyOf variant 1: Whether the offered windows cost the same..

- Value shape: string. Whether the offered windows cost the same. Values: `"uniform"`, `"varies"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_pricing variant 2

anyOf variant 2.

- Value shape: null. Whether the offered windows cost the same. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_selection

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_selection variant 1

anyOf variant 1: Whether the buyer chooses a delivery window..

- Value shape: string. Whether the buyer chooses a delivery window. Values: `"none"`, `"offered"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_selection variant 2

anyOf variant 2.

- Value shape: null. Whether the buyer chooses a delivery window. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_start_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_start_at variant 1

anyOf variant 1: Start of the delivery window for this option. Omitted when the option has no single window; see offered_windows..

- Value shape: string. Start of the delivery window for this option. Omitted when the option has no single window; see offered_windows. Start of the delivery window for this option. Omitted when the option has no single window; see offered_windows. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_start_at variant 2

anyOf variant 2.

- Value shape: null. Start of the delivery window for this option. Omitted when the option has no single window; see offered_windows. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.retryable

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.retryable variant 1

anyOf variant 1: Whether trying again later can succeed. Set only when `type` is `cannot_calculate`..

- Value shape: boolean. Whether trying again later can succeed. Set only when `type` is `cannot_calculate`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.retryable variant 2

anyOf variant 2.

- Value shape: null. Whether trying again later can succeed. Set only when `type` is `cannot_calculate`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 1.type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 1.type variant 1

anyOf group 1 variant 1: What happened when Flint evaluated this delivery method..

- Value shape: string. What happened when Flint evaluated this delivery method. Values: `"available"`, `"unavailable"`, `"input_required"`, `"cannot_calculate"`, `"requires_checkout_context"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 1.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. What happened when Flint evaluated this delivery method. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 1.type variant 3

anyOf group 2 variant 1: What happened when Flint evaluated this delivery method..

- Value shape: string. What happened when Flint evaluated this delivery method. Values: `"available"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.unavailable_reason

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.unavailable_reason variant 1

anyOf variant 1: Why the method is unavailable and the action that can make it eligible.
- `automatic_tax_origin_unsupported`: Automatic tax requires a US fulfillment origin. Choose a method that uses a US location, or use external tax.
- `dependency_revoked`: The method revision or a dependency was revoked. Publish a corrected revision, rotate the callback signing secret, or choose another method.
- `destination_not_served`: Use a destination covered by this method or choose another method.
- `pickup_unavailable`: Choose an available pickup method or location.
- `no_window_available`: Choose another offered window or a method with availability for the requested time.
- `eligibility_no_match`: Inspect eligibility_mismatches, then change the relevant buyer facts or method eligibility rule.
- `method_type_not_allowed`: Choose a method type allowed by every line item in the choice group.
- `pricing_unavailable`: Add or activate a matching rate, or provide the required caller-supplied price.
- `inventory_unavailable`: The origin or pickup location cannot supply the requested inventory. Reduce the quantity, replenish inventory, or choose another origin or method..

- Value shape: string. Why the method is unavailable and the action that can make it eligible. - `automatic_tax_origin_unsupported`: Automatic tax requires a US fulfillment origin. Choose a method that uses a US location, or use external tax. - `dependency_revoked`: The method revision or a dependency was revoked. Publish a corrected revision, rotate the callback signing secret, or choose another method. - `destination_not_served`: Use a destination covered by this method or choose another method. - `pickup_unavailable`: Choose an available pickup method or location. - `no_window_available`: Choose another offered window or a method with availability for the requested time. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the relevant buyer facts or method eligibility rule. - `method_type_not_allowed`: Choose a method type allowed by every line item in the choice group. - `pricing_unavailable`: Add or activate a matching rate, or provide the required caller-supplied price. - `inventory_unavailable`: The origin or pickup location cannot supply the requested inventory. Reduce the quantity, replenish inventory, or choose another origin or method. Values: `"automatic_tax_origin_unsupported"`, `"dependency_revoked"`, `"destination_not_served"`, `"pickup_unavailable"`, `"no_window_available"`, `"eligibility_no_match"`, `"method_type_not_allowed"`, `"pricing_unavailable"`, `"inventory_unavailable"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.unavailable_reason variant 2

anyOf variant 2.

- Value shape: null. Why the method is unavailable and the action that can make it eligible. - `automatic_tax_origin_unsupported`: Automatic tax requires a US fulfillment origin. Choose a method that uses a US location, or use external tax. - `dependency_revoked`: The method revision or a dependency was revoked. Publish a corrected revision, rotate the callback signing secret, or choose another method. - `destination_not_served`: Use a destination covered by this method or choose another method. - `pickup_unavailable`: Choose an available pickup method or location. - `no_window_available`: Choose another offered window or a method with availability for the requested time. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the relevant buyer facts or method eligibility rule. - `method_type_not_allowed`: Choose a method type allowed by every line item in the choice group. - `pricing_unavailable`: Add or activate a matching rate, or provide the required caller-supplied price. - `inventory_unavailable`: The origin or pickup location cannot supply the requested inventory. Reduce the quantity, replenish inventory, or choose another origin or method. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 2.type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 2.type variant 1

anyOf group 1 variant 1: What happened when Flint evaluated this delivery method..

- Value shape: string. What happened when Flint evaluated this delivery method. Values: `"available"`, `"unavailable"`, `"input_required"`, `"cannot_calculate"`, `"requires_checkout_context"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 2.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. What happened when Flint evaluated this delivery method. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 2.type variant 3

anyOf group 2 variant 1: What happened when Flint evaluated this delivery method..

- Value shape: string. What happened when Flint evaluated this delivery method. Values: `"unavailable"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 3.type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 3.type variant 1

anyOf group 1 variant 1: What happened when Flint evaluated this delivery method..

- Value shape: string. What happened when Flint evaluated this delivery method. Values: `"available"`, `"unavailable"`, `"input_required"`, `"cannot_calculate"`, `"requires_checkout_context"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 3.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. What happened when Flint evaluated this delivery method. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 3.type variant 3

anyOf group 2 variant 1: What happened when Flint evaluated this delivery method..

- Value shape: string. What happened when Flint evaluated this delivery method. Values: `"input_required"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 4.type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 4.type variant 1

anyOf group 1 variant 1: What happened when Flint evaluated this delivery method..

- Value shape: string. What happened when Flint evaluated this delivery method. Values: `"available"`, `"unavailable"`, `"input_required"`, `"cannot_calculate"`, `"requires_checkout_context"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 4.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. What happened when Flint evaluated this delivery method. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 4.type variant 3

anyOf group 2 variant 1: What happened when Flint evaluated this delivery method..

- Value shape: string. What happened when Flint evaluated this delivery method. Values: `"cannot_calculate"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 5.type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 5.type variant 1

anyOf group 1 variant 1: What happened when Flint evaluated this delivery method..

- Value shape: string. What happened when Flint evaluated this delivery method. Values: `"available"`, `"unavailable"`, `"input_required"`, `"cannot_calculate"`, `"requires_checkout_context"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 5.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. What happened when Flint evaluated this delivery method. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1 variant 5.type variant 3

anyOf group 2 variant 1: What happened when Flint evaluated this delivery method..

- Value shape: string. What happened when Flint evaluated this delivery method. Values: `"requires_checkout_context"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.delivery_choice_group_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.delivery_choice_group_id variant 1

anyOf variant 1: Identifier used to choose one option for this group..

- Value shape: string. Identifier used to choose one option for this group. Identifier used to choose one option for this group. Example: `"dcgrp_01KEZF7C00KYKJQ897HWM86AT8"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.delivery_choice_group_id variant 2

anyOf variant 2.

- Value shape: null. Identifier used to choose one option for this group. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.evaluation_status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.evaluation_status variant 1

anyOf variant 1: How completely Flint evaluated the group's candidate delivery methods..

- Value shape: string. How completely Flint evaluated the group's candidate delivery methods. Values: `"complete"`, `"incomplete"`, `"degraded"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.evaluation_status variant 2

anyOf variant 2.

- Value shape: null. How completely Flint evaluated the group's candidate delivery methods. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.execution_legs

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.execution_legs variant 1

anyOf variant 1: Where the group's items leave from, one leg per origin Location, when all of its methods leave from the same Locations. Omitted when the origin depends on the chosen method, such as shipping from a warehouse or picking up at a store. Each option then lists its own execution_legs..

- Value shape: Array of [DeliveryQuoteExecutionLegResourcePreviousAttributes](../models/DeliveryQuoteExecutionLegResourcePreviousAttributes.md#deliveryquoteexecutionlegresourcepreviousattributes). Where the group's items leave from, one leg per origin Location, when all of its methods leave from the same Locations. Omitted when the origin depends on the chosen method, such as shipping from a warehouse or picking up at a store. Each option then lists its own execution_legs. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.execution_legs variant 2

anyOf variant 2.

- Value shape: null. Where the group's items leave from, one leg per origin Location, when all of its methods leave from the same Locations. Omitted when the origin depends on the chosen method, such as shipping from a warehouse or picking up at a store. Each option then lists its own execution_legs. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.execution_legs variant 1.[] fields 1

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1execution_legs-variant-1-fields-1).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.input_requirements

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.input_requirements variant 1

anyOf variant 1: Inputs this group's delivery methods need before they can be priced or selected..

- Value shape: Array of [DeliveryInputRequirementPreviousAttributes](../models/DeliveryInputRequirementPreviousAttributes.md#deliveryinputrequirementpreviousattributes). Inputs this group's delivery methods need before they can be priced or selected. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.input_requirements variant 2

anyOf variant 2.

- Value shape: null. Inputs this group's delivery methods need before they can be priced or selected. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.input_requirements variant 1.[] fields 1

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1

anyOf variant 1: Order line items, or bundle components, this group covers, with the quantity covered..

- Value shape: Array of [DeliveryQuoteLineItemResourcePreviousAttributes](../models/DeliveryQuoteLineItemResourcePreviousAttributes.md#deliveryquotelineitemresourcepreviousattributes). Order line items, or bundle components, this group covers, with the quantity covered. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 2

anyOf variant 2.

- Value shape: null. Order line items, or bundle components, this group covers, with the quantity covered. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_component_id` | Optional | string or null | ID of the bundle component the quantity belongs to. Omitted when the line item is not a bundle. `bundle_component_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1bundle_component_id). |
| `order_id` | Optional | string or null | ID of the order that owns this line item. Checkout credentials receive only their own session's order ID. `order_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1order_id). |
| `order_line_item_id` | Optional | string or null | ID of the order line item. `order_line_item_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1order_line_item_id). |
| `quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.bundle_component_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.bundle_component_id variant 1

anyOf variant 1: ID of the bundle component the quantity belongs to. Omitted when the line item is not a bundle..

- Value shape: string. ID of the bundle component the quantity belongs to. Omitted when the line item is not a bundle. ID of the bundle component the quantity belongs to. Omitted when the line item is not a bundle. Example: `"bunc_01KEZF7C00CQASEZGAPEANTGD1"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.bundle_component_id variant 2

anyOf variant 2.

- Value shape: null. ID of the bundle component the quantity belongs to. Omitted when the line item is not a bundle. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.order_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.order_id variant 1

anyOf variant 1: ID of the order that owns this line item. Checkout credentials receive only their own session's order ID..

- Value shape: string. ID of the order that owns this line item. Checkout credentials receive only their own session's order ID. ID of the order that owns this line item. Checkout credentials receive only their own session's order ID. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order that owns this line item. Checkout credentials receive only their own session's order ID. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.order_line_item_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.order_line_item_id variant 1

anyOf variant 1: ID of the order line item..

- Value shape: string. ID of the order line item. ID of the order line item. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.order_line_item_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order line item. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity variant 1

anyOf variant 1: Whole-number quantity; fractional quantities are not supported..

- Value shape: integer. Whole-number quantity; fractional quantities are not supported. Whole-number quantity; fractional quantities are not supported. Format: `int64`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity variant 2

anyOf variant 2.

- Value shape: null. Whole-number quantity; fractional quantities are not supported. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.method_types

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.method_types variant 1

anyOf variant 1: Types of the delivery methods that can serve this group's items, each listed once, in the order the methods display. A type is listed before its options are priced, such as a local delivery that waits for the buyer's address, and stays listed while its methods need more input or cannot serve the current input. options lists what the buyer can choose now. A method whose type these items do not allow is left out, and the list is empty when no method can serve them..

- Value shape: Array of string. Types of the delivery methods that can serve this group's items, each listed once, in the order the methods display. A type is listed before its options are priced, such as a local delivery that waits for the buyer's address, and stays listed while its methods need more input or cannot serve the current input. options lists what the buyer can choose now. A method whose type these items do not allow is left out, and the list is empty when no method can serve them. Items values: `"shipment"`, `"pickup"`, `"local_delivery"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.method_types variant 2

anyOf variant 2.

- Value shape: null. Types of the delivery methods that can serve this group's items, each listed once, in the order the methods display. A type is listed before its options are priced, such as a local delivery that waits for the buyer's address, and stays listed while its methods need more input or cannot serve the current input. options lists what the buyer can choose now. A method whose type these items do not allow is left out, and the list is empty when no method can serve them. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1

anyOf variant 1: Delivery options the buyer can choose now..

- Value shape: Array of object. Delivery options the buyer can choose now. Items: A delivery option in a quote or preview: its price, type, timing, delivery plan, execution legs, and shipment, pickup, or local delivery details. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 2

anyOf variant 2.

- Value shape: null. Delivery options the buyer can choose now. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1

A delivery option in a quote or preview: its price, type, timing, delivery plan, execution legs, and shipment, pickup, or local delivery details.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Delivery charge for this option. |
| `arrival_estimate` | Optional | [DeliveryArrivalEstimatePreviousAttributes](../models/DeliveryArrivalEstimatePreviousAttributes.md#deliveryarrivalestimatepreviousattributes) or null | Estimated arrival dates. Omitted when the method makes no timing promise. `arrival_estimate`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1arrival_estimate). |
| `buyer_instructions` | Optional | [BuyerInstructionsConfigPreviousAttributes](../models/BuyerInstructionsConfigPreviousAttributes.md#buyerinstructionsconfigpreviousattributes) or null | The instructions field checkout collects for this option: whether it is enabled and required, and its label and placeholder. |
| `charge_tax_category` | Optional | string or null | Flint charge tax category. Values: `"service_fee"`, `"shipping"`, `"delivery"`, `"handling"`, `"surcharge"`. `charge_tax_category`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1charge_tax_category). |
| `consumed_by_delivery_selection_id` | Optional | string or null | ID of the delivery selection that chose this option. Omitted until a selection does. `consumed_by_delivery_selection_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1consumed_by_delivery_selection_id). |
| `delivery_method_id` | Optional | string or null | ID of the delivery method that produced this option. `delivery_method_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_method_id). |
| `delivery_method_revision_id` | Optional | string or null | ID of the method revision this option was priced from. `delivery_method_revision_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_method_revision_id). |
| `delivery_option_id` | Optional | string or null | ID to send when choosing this option in a delivery selection. Omitted on delivery previews, whose options cannot be selected. `delivery_option_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_option_id). |
| `delivery_plan` | Optional | [DeliveryPlanPreviousAttributes](../models/DeliveryPlanPreviousAttributes.md#deliveryplanpreviousattributes) or null | How the option divides the items into deliveries. `delivery_plan`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_plan). |
| `description` | Optional | string or null | Buyer-visible description of the option. Omitted when the method has none. `description`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1description). |
| `display_position` | Optional | integer or null | Position in which this option displays among the others. Lower values display first. `display_position`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1display_position). |
| `execution_legs` | Optional | Array of [DeliveryQuoteExecutionLegResourcePreviousAttributes](../models/DeliveryQuoteExecutionLegResourcePreviousAttributes.md#deliveryquoteexecutionlegresourcepreviousattributes) or null | Where this option's items leave from, one leg per origin Location. Under method_origin routing each method uses its own origin, so a pickup option leaves from the chosen store while a shipment option can leave from a warehouse. Selecting the option makes these legs the selection's execution legs. `execution_legs`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1execution_legs). |
| `expires_at` | Optional | string or null | Last moment a delivery selection can choose this option: the quote's expires_at, or earlier when the rate the merchant's callback or server returned expires first. Afterward the option is left out of the quote's options and selecting it requires a new quote. Omitted on delivery previews, whose options can't be selected. `expires_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1expires_at). |
| `local_delivery` | Optional | [DeliveryLocalDeliveryDetailsPreviousAttributes](../models/DeliveryLocalDeliveryDetailsPreviousAttributes.md#deliverylocaldeliverydetailspreviousattributes) or null | Local delivery details. Set only when `type` is `local_delivery`. |
| `name` | Optional | string or null | Buyer-visible name of the option. `name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1name). |
| `offered_windows` | Optional | Array of [DeliveryWindowResourcePreviousAttributes](../models/DeliveryWindowResourcePreviousAttributes.md#deliverywindowresourcepreviousattributes) or null | Delivery windows the buyer can choose from. Omitted when `window_selection` is `none`. `offered_windows`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1offered_windows). |
| `pickup` | Optional | [DeliveryPickupDetailsPreviousAttributes](../models/DeliveryPickupDetailsPreviousAttributes.md#deliverypickupdetailspreviousattributes) or null | Pickup details. Set only when `type` is `pickup`. |
| `recipient_requirements` | Optional | Array of [DeliveryRecipientRequirementPreviousAttributes](../models/DeliveryRecipientRequirementPreviousAttributes.md#deliveryrecipientrequirementpreviousattributes) or null | Recipient fields this option asks for. A selection can leave out required fields, but payment needs them. `recipient_requirements`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1recipient_requirements). |
| `recommended` | Optional | boolean or null | Whether Flint recommends this option over the others in the group, based on the methods' `recommendation_priority`. `recommended`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1recommended). |
| `shipment` | Optional | [DeliveryShipmentDetailsPreviousAttributes](../models/DeliveryShipmentDetailsPreviousAttributes.md#deliveryshipmentdetailspreviousattributes) or null | Shipment details. Set only when `type` is `shipment`. |
| `taxable` | Optional | boolean or null | Whether tax applies to the delivery charge. `taxable`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1taxable). |
| `timezone` | Optional | string or null | IANA timezone for displaying window_start_at, window_end_at, and any offered windows. `timezone`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1timezone). |
| `type` | Optional | string or null | Delivery type of this option. Values: `"shipment"`, `"pickup"`, `"local_delivery"`. `type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1type). |
| `window_end_at` | Optional | string or null | End of the delivery window for this option. Omitted when the option has no single window; see offered_windows. `window_end_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_end_at). |
| `window_pricing` | Optional | string or null | Whether the offered windows cost the same. Values: `"uniform"`, `"varies"`. `window_pricing`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_pricing). |
| `window_selection` | Optional | string or null | Whether the buyer chooses a delivery window. Values: `"none"`, `"offered"`. `window_selection`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_selection). |
| `window_start_at` | Optional | string or null | Start of the delivery window for this option. Omitted when the option has no single window; see offered_windows. `window_start_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_start_at). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.arrival_estimate

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.arrival_estimate](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1arrival_estimate).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.charge_tax_category

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.charge_tax_category](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1charge_tax_category).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.consumed_by_delivery_selection_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.consumed_by_delivery_selection_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1consumed_by_delivery_selection_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.delivery_method_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_method_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_method_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.delivery_method_revision_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_method_revision_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_method_revision_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.delivery_option_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_option_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_option_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.delivery_plan

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.delivery_plan](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1delivery_plan).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.description

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.description](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1description).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.display_position

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.display_position](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1display_position).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.execution_legs

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.execution_legs](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1execution_legs).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.expires_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.expires_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1expires_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1name).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.offered_windows

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.offered_windows](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1offered_windows).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.recipient_requirements

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.recipient_requirements](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1recipient_requirements).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.recommended

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.recommended](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1recommended).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.taxable

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.taxable](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1taxable).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.timezone

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.timezone](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1timezone).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.type

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.type](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1type).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.window_end_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_end_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_end_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.window_pricing

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_pricing](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_pricing).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.window_selection

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_selection](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_selection).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.options variant 1.[] fields 1.window_start_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.option variant 1.window_start_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1option-variant-1window_start_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.pickup_unavailable

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.pickup_unavailable variant 1

anyOf variant 1: The requested pickup Location or the order's fixed inventory Location cannot be served by this group's pickup methods..

- Value shape: boolean. The requested pickup Location or the order's fixed inventory Location cannot be served by this group's pickup methods. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.pickup_unavailable variant 2

anyOf variant 2.

- Value shape: null. The requested pickup Location or the order's fixed inventory Location cannot be served by this group's pickup methods. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.previously_selected_delivery_method_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.previously_selected_delivery_method_id variant 1

anyOf variant 1: Method chosen for this group in the previous selection. Omitted when there is none..

- Value shape: string. Method chosen for this group in the previous selection. Omitted when there is none. Method chosen for this group in the previous selection. Omitted when there is none. Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.previously_selected_delivery_method_id variant 2

anyOf variant 2.

- Value shape: null. Method chosen for this group in the previous selection. Omitted when there is none. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.stable_key

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.stable_key variant 1

anyOf variant 1: Identifies the same group across quotes for the same delivery demands and compatible delivery types. It can change when the grouping inputs change..

- Value shape: string. Identifies the same group across quotes for the same delivery demands and compatible delivery types. It can change when the grouping inputs change. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.stable_key variant 2

anyOf variant 2.

- Value shape: null. Identifies the same group across quotes for the same delivery demands and compatible delivery types. It can change when the grouping inputs change. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.delivery_quote_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.delivery_quote_id variant 1

anyOf variant 1: ID of the checkout's current delivery quote. Omitted until the checkout has one..

- Value shape: string. ID of the checkout's current delivery quote. Omitted until the checkout has one. ID of the checkout's current delivery quote. Omitted until the checkout has one. Example: `"dqt_01KEZF7C009EB1AVCDJBN4BBVV"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.delivery_quote_id variant 2

anyOf variant 2.

- Value shape: null. ID of the checkout's current delivery quote. Omitted until the checkout has one. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.delivery_selection_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.delivery_selection_id variant 1

anyOf variant 1: Current delivery selection ID after reconciliation. `null` when no selection is current. Assert this value with expected_delivery_selection_id on checkout delivery writes..

- Value shape: string. Current delivery selection ID after reconciliation. `null` when no selection is current. Assert this value with expected_delivery_selection_id on checkout delivery writes. Current delivery selection ID after reconciliation. `null` when no selection is current. Assert this value with expected_delivery_selection_id on checkout delivery writes. Example: `"dsel_01KEZF7C00QC35XBXVXQSCEB2D"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.delivery_selection_id variant 2

anyOf variant 2.

- Value shape: null. Current delivery selection ID after reconciliation. `null` when no selection is current. Assert this value with expected_delivery_selection_id on checkout delivery writes. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.evaluation_status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.evaluation_status variant 1

anyOf variant 1: How completely Flint evaluated the candidate delivery methods..

- Value shape: string. How completely Flint evaluated the candidate delivery methods. Values: `"complete"`, `"incomplete"`, `"degraded"`, `"requires_explicit_quote"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.evaluation_status variant 2

anyOf variant 2.

- Value shape: null. How completely Flint evaluated the candidate delivery methods. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.expires_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.input_requirements

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.input_requirements variant 1

anyOf variant 1: Inputs the checkout's delivery methods need. Once the checkout has a delivery quote, these are the quote's input_requirements. Before that, they come from the methods alone and name no choice group: the fields in each method's quote_input_fields, and each recipient field a method requires..

- Value shape: Array of [DeliveryInputRequirementPreviousAttributes](../models/DeliveryInputRequirementPreviousAttributes.md#deliveryinputrequirementpreviousattributes). Inputs the checkout's delivery methods need. Once the checkout has a delivery quote, these are the quote's input_requirements. Before that, they come from the methods alone and name no choice group: the fields in each method's quote_input_fields, and each recipient field a method requires. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.input_requirements variant 2

anyOf variant 2.

- Value shape: null. Inputs the checkout's delivery methods need. Once the checkout has a delivery quote, these are the quote's input_requirements. Before that, they come from the methods alone and name no choice group: the fields in each method's quote_input_fields, and each recipient field a method requires. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.input_requirements variant 1.[] fields 1

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.inventory_unavailable

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.inventory_unavailable variant 1

anyOf variant 1: True when a required delivery group has no option and a candidate lacks the requested stock..

- Value shape: boolean. True when a required delivery group has no option and a candidate lacks the requested stock. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.inventory_unavailable variant 2

anyOf variant 2.

- Value shape: null. True when a required delivery group has no option and a candidate lacks the requested stock. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1

anyOf variant 1: Always present with an API key or dashboard credential..

- Value shape: Array of [DeliveryMerchantDiagnosticPreviousAttributes](../models/DeliveryMerchantDiagnosticPreviousAttributes.md#deliverymerchantdiagnosticpreviousattributes). Always present with an API key or dashboard credential. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 2

anyOf variant 2.

- Value shape: null. Always present with an API key or dashboard credential. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Optional | string or null | Stable reason the method did not produce an option. - `eligibility_no_match`: The configured eligibility expression excluded the method. - `method_unavailable`: The method was unavailable for this evaluation. - `input_required`: The buyer or caller must provide more information to evaluate the method. - `checkout_context_required`: A checkout session is required to evaluate the method. - `dependency_failure`: Flint could not check whether the method is available. - `dependency_revoked`: The method revision or a dependency was revoked. Publish a corrected revision, rotate the callback signing secret, or choose another method. Values: `"eligibility_no_match"`, `"method_unavailable"`, `"input_required"`, `"checkout_context_required"`, `"dependency_failure"`, `"dependency_revoked"`. `code`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1code). |
| `delivery_method_id` | Optional | string or null | ID of the method that was evaluated. Omitted when the diagnostic is about a Location. `delivery_method_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1delivery_method_id). |
| `delivery_method_revision_id` | Optional | string or null | ID of the method revision that was evaluated. Omitted when the diagnostic is about a Location. `delivery_method_revision_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1delivery_method_revision_id). |
| `diagnostic_id` | Optional | string or null | ID to quote when you ask Flint about this diagnostic. `diagnostic_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1diagnostic_id). |
| `eligibility_mismatches` | Optional | Array of [DeliveryEligibilityMismatchPreviousAttributes](../models/DeliveryEligibilityMismatchPreviousAttributes.md#deliveryeligibilitymismatchpreviousattributes) or null | Configured eligibility predicates that conclusively rejected the method. Present only for eligibility_no_match. `eligibility_mismatches`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1eligibility_mismatches). |
| `occurred_at` | Optional | string or null | Time Flint recorded this diagnostic. `occurred_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1occurred_at). |
| `outcome` | Optional | string or null | What happened when Flint evaluated the method or Location. Values: `"unavailable"`, `"input_required"`, `"cannot_calculate"`, `"requires_checkout_context"`. `outcome`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1outcome). |
| `recommended_action` | Optional | string or null | What the merchant can do to get an option. Values: `"review_configuration"`, `"provide_input"`, `"create_checkout"`, `"retry"`. `recommended_action`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1recommended_action). |
| `retryable` | Optional | boolean or null | Whether trying again later can succeed. `retryable`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1retryable). |
| `scope` | Optional | string or null | What the diagnostic is about. Values: `"method"`. `scope`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1scope). |
| `summary` | Optional | string or null | Plain-language explanation for the merchant. `summary`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1summary). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.code

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.code variant 1

anyOf variant 1: Stable reason the method did not produce an option.
- `eligibility_no_match`: The configured eligibility expression excluded the method.
- `method_unavailable`: The method was unavailable for this evaluation.
- `input_required`: The buyer or caller must provide more information to evaluate the method.
- `checkout_context_required`: A checkout session is required to evaluate the method.
- `dependency_failure`: Flint could not check whether the method is available.
- `dependency_revoked`: The method revision or a dependency was revoked. Publish a corrected revision, rotate the callback signing secret, or choose another method..

- Value shape: string. Stable reason the method did not produce an option. - `eligibility_no_match`: The configured eligibility expression excluded the method. - `method_unavailable`: The method was unavailable for this evaluation. - `input_required`: The buyer or caller must provide more information to evaluate the method. - `checkout_context_required`: A checkout session is required to evaluate the method. - `dependency_failure`: Flint could not check whether the method is available. - `dependency_revoked`: The method revision or a dependency was revoked. Publish a corrected revision, rotate the callback signing secret, or choose another method. Values: `"eligibility_no_match"`, `"method_unavailable"`, `"input_required"`, `"checkout_context_required"`, `"dependency_failure"`, `"dependency_revoked"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.code variant 2

anyOf variant 2.

- Value shape: null. Stable reason the method did not produce an option. - `eligibility_no_match`: The configured eligibility expression excluded the method. - `method_unavailable`: The method was unavailable for this evaluation. - `input_required`: The buyer or caller must provide more information to evaluate the method. - `checkout_context_required`: A checkout session is required to evaluate the method. - `dependency_failure`: Flint could not check whether the method is available. - `dependency_revoked`: The method revision or a dependency was revoked. Publish a corrected revision, rotate the callback signing secret, or choose another method. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.delivery_method_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.delivery_method_id variant 1

anyOf variant 1: ID of the method that was evaluated. Omitted when the diagnostic is about a Location..

- Value shape: string. ID of the method that was evaluated. Omitted when the diagnostic is about a Location. ID of the method that was evaluated. Omitted when the diagnostic is about a Location. Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.delivery_method_id variant 2

anyOf variant 2.

- Value shape: null. ID of the method that was evaluated. Omitted when the diagnostic is about a Location. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.delivery_method_revision_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.delivery_method_revision_id variant 1

anyOf variant 1: ID of the method revision that was evaluated. Omitted when the diagnostic is about a Location..

- Value shape: string. ID of the method revision that was evaluated. Omitted when the diagnostic is about a Location. ID of the method revision that was evaluated. Omitted when the diagnostic is about a Location. Example: `"dmetr_01KEZF7C001ZF9D92DY1G51GV9"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.delivery_method_revision_id variant 2

anyOf variant 2.

- Value shape: null. ID of the method revision that was evaluated. Omitted when the diagnostic is about a Location. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.diagnostic_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.diagnostic_id variant 1

anyOf variant 1: ID to quote when you ask Flint about this diagnostic..

- Value shape: string. ID to quote when you ask Flint about this diagnostic. ID to quote when you ask Flint about this diagnostic. Example: `"ddiag_01KEZF7C002JPVD08857RGDGPC"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.diagnostic_id variant 2

anyOf variant 2.

- Value shape: null. ID to quote when you ask Flint about this diagnostic. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.eligibility_mismatches

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.eligibility_mismatches variant 1

anyOf variant 1: Configured eligibility predicates that conclusively rejected the method. Present only for eligibility_no_match..

- Value shape: Array of [DeliveryEligibilityMismatchPreviousAttributes](../models/DeliveryEligibilityMismatchPreviousAttributes.md#deliveryeligibilitymismatchpreviousattributes). Configured eligibility predicates that conclusively rejected the method. Present only for eligibility_no_match. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.eligibility_mismatches variant 2

anyOf variant 2.

- Value shape: null. Configured eligibility predicates that conclusively rejected the method. Present only for eligibility_no_match. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.occurred_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.occurred_at variant 1

anyOf variant 1: Time Flint recorded this diagnostic..

- Value shape: string. Time Flint recorded this diagnostic. Time Flint recorded this diagnostic. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.occurred_at variant 2

anyOf variant 2.

- Value shape: null. Time Flint recorded this diagnostic. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.outcome

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.outcome variant 1

anyOf variant 1: What happened when Flint evaluated the method or Location..

- Value shape: string. What happened when Flint evaluated the method or Location. Values: `"unavailable"`, `"input_required"`, `"cannot_calculate"`, `"requires_checkout_context"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.outcome variant 2

anyOf variant 2.

- Value shape: null. What happened when Flint evaluated the method or Location. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.recommended_action

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.recommended_action variant 1

anyOf variant 1: What the merchant can do to get an option..

- Value shape: string. What the merchant can do to get an option. Values: `"review_configuration"`, `"provide_input"`, `"create_checkout"`, `"retry"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.recommended_action variant 2

anyOf variant 2.

- Value shape: null. What the merchant can do to get an option. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.retryable

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.retryable variant 1

anyOf variant 1: Whether trying again later can succeed..

- Value shape: boolean. Whether trying again later can succeed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.retryable variant 2

anyOf variant 2.

- Value shape: null. Whether trying again later can succeed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.scope

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.scope variant 1

anyOf variant 1: What the diagnostic is about..

- Value shape: string. What the diagnostic is about. Values: `"method"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.scope variant 2

anyOf variant 2.

- Value shape: null. What the diagnostic is about. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.summary

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.summary variant 1

anyOf variant 1: Plain-language explanation for the merchant..

- Value shape: string. Plain-language explanation for the merchant. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.summary variant 2

anyOf variant 2.

- Value shape: null. Plain-language explanation for the merchant. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery_method_ids

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery_method_ids variant 1

anyOf variant 1: Immutable delivery method assignment captured when the checkout was created..

- Value shape: Array of string. Immutable delivery method assignment captured when the checkout was created. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery_method_ids variant 2

anyOf variant 2.

- Value shape: null. Immutable delivery method assignment captured when the checkout was created. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery_selection_required

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery_selection_required variant 1

anyOf variant 1: Whether the order has at least one remaining quote-resolved fulfillment choice that must be selected before payment..

- Value shape: boolean. Whether the order has at least one remaining quote-resolved fulfillment choice that must be selected before payment. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery_selection_required variant 2

anyOf variant 2.

- Value shape: null. Whether the order has at least one remaining quote-resolved fulfillment choice that must be selected before payment. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.expires_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.expires_in_seconds

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.expires_in_seconds variant 1

anyOf variant 1: The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice..

- Value shape: integer. The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice. The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice. Format: `int64`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.expires_in_seconds variant 2

anyOf variant 2.

- Value shape: null. The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.external_reference_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.external_reference_id variant 1

anyOf variant 1: Caller-owned identifier for this resource in an external system..

- Value shape: string. Caller-owned identifier for this resource in an external system. Caller-owned identifier for this resource in an external system. maxLength: `255`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.external_reference_id variant 2

anyOf variant 2.

- Value shape: null. Caller-owned identifier for this resource in an external system. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.gift_card_challenge

Where the buyer completes a gift card challenge for this checkout. Returned on single-session reads, session create and update responses, checkout launch results, and customer verification confirmation results while the session is open and can show the challenge. Omitted from lists, webhooks, expanded resources, and delivery selection results.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `url` | Conditional | string or null | Load this URL in an iframe on page_origin when applying a gift card returns GIFT_CARD_CHALLENGE_REQUIRED. On a hosted session, Flint's checkout loads it for you, so you don't need to do anything. The page posts a single-use proof to your page; send it in Flint-Gift-Card-Challenge. Treat the URL as opaque. It stays the same for the session and stops working when the session ends. `url`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesgift_card_challenge-variant-1url). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.gift_card_challenge variant 1

anyOf CheckoutGiftCardChallengePreviousAttributes.

- Optional: `url`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.gift_card_challenge variant 2

anyOf variant 2.

- Undeclared: `url`.
- Value shape: null. Where the buyer completes a gift card challenge for this checkout. Returned on single-session reads, session create and update responses, checkout launch results, and customer verification confirmation results while the session is open and can show the challenge. Omitted from lists, webhooks, expanded resources, and delivery selection results. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.gift_card_challenge variant 1.url

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.gift_card_challenge variant 1.url variant 1

anyOf variant 1: Load this URL in an iframe on page_origin when applying a gift card returns GIFT_CARD_CHALLENGE_REQUIRED. On a hosted session, Flint's checkout loads it for you, so you don't need to do anything. The page posts a single-use proof to your page; send it in Flint-Gift-Card-Challenge. Treat the URL as opaque. It stays the same for the session and stops working when the session ends..

- Value shape: string. Load this URL in an iframe on page_origin when applying a gift card returns GIFT_CARD_CHALLENGE_REQUIRED. On a hosted session, Flint's checkout loads it for you, so you don't need to do anything. The page posts a single-use proof to your page; send it in Flint-Gift-Card-Challenge. Treat the URL as opaque. It stays the same for the session and stops working when the session ends. Load this URL in an iframe on page_origin when applying a gift card returns GIFT_CARD_CHALLENGE_REQUIRED. On a hosted session, Flint's checkout loads it for you, so you don't need to do anything. The page posts a single-use proof to your page; send it in Flint-Gift-Card-Challenge. Treat the URL as opaque. It stays the same for the session and stops working when the session ends. Format: `uri`. Example: `"https://example.com/receipt"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.gift_card_challenge variant 1.url variant 2

anyOf variant 2.

- Value shape: null. Load this URL in an iframe on page_origin when applying a gift card returns GIFT_CARD_CHALLENGE_REQUIRED. On a hosted session, Flint's checkout loads it for you, so you don't need to do anything. The page posts a single-use proof to your page; send it in Flint-Gift-Card-Challenge. Treat the URL as opaque. It stays the same for the session and stops working when the session ends. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.inventory_reservation_ids

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.inventory_reservation_ids variant 1

anyOf variant 1: Immutable cart hold IDs authorized by the merchant at session creation. Omitted when empty and from checkout-credential responses. Buyer and merchant delivery requests that omit IDs use eligible bound holds; explicit merchant IDs replace the binding for that request. First adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot adopt stock, and replacements never inherit the binding. Unused cart units retain their own release and expiration lifecycle..

- Value shape: Array of string. Immutable cart hold IDs authorized by the merchant at session creation. Omitted when empty and from checkout-credential responses. Buyer and merchant delivery requests that omit IDs use eligible bound holds; explicit merchant IDs replace the binding for that request. First adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot adopt stock, and replacements never inherit the binding. Unused cart units retain their own release and expiration lifecycle. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.inventory_reservation_ids variant 2

anyOf variant 2.

- Value shape: null. Immutable cart hold IDs authorized by the merchant at session creation. Omitted when empty and from checkout-credential responses. Buyer and merchant delivery requests that omit IDs use eligible bound holds; explicit merchant IDs replace the binding for that request. First adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot adopt stock, and replacements never inherit the binding. Unused cart units retain their own release and expiration lifecycle. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice

Present only when `expand` includes `invoice`; `null` when expanded and there is no related invoice.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `collection_block_status` | Conditional | string or null | Whether collection is blocked. While it is inventory_blocked, collection attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Values: `"none"`, `"inventory_blocked"`, `"resolved"`. `collection_block_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1collection_block_status). |
| `created_at` | Conditional | string or null | When the invoice was created. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1created_at). |
| `customer_id` | Conditional | string or null | Customer billed by the invoice. Absent when the invoice has no customer. `customer_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1customer_id). |
| `due_date` | Conditional | string or null | Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue only after this date ends. Automatic collection runs at the later of issue and the start of this date. With payment terms, issue computes this date from issued_at. Absent when there is no due date. `due_date`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1due_date). |
| `invoice_id` | Conditional | string or null | Flint invoice ID. `invoice_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1invoice_id). |
| `invoice_number` | Conditional | string or null | Sequential document number assigned when the invoice is issued. Absent on a draft. `invoice_number`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1invoice_number). |
| `is_overdue` | Conditional | boolean or null | Whether the invoice is open or partially_paid and past due with a balance remaining, as is_overdue on the full Invoice reports it. `is_overdue`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1is_overdue). |
| `order_id` | Conditional | string or null | The order the invoice bills. `order_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1order_id). |
| `pricing_amounts` | Conditional | [PricingAmountsPreviousAttributes](../models/PricingAmountsPreviousAttributes.md#pricingamountspreviousattributes) or null | The invoice pricing totals, frozen at issue; a draft previews the backing order. |
| `refund_status` | Conditional | string or null | How much of the collected money has been refunded. It doesn't change status. Values: `"none"`, `"partially_refunded"`, `"refunded"`. `refund_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1refund_status). |
| `settlement_amounts` | Conditional | [InvoiceSettlementAmountsPreviousAttributes](../models/InvoiceSettlementAmountsPreviousAttributes.md#invoicesettlementamountspreviousattributes) or null | The same settlement amounts as the full Invoice. |
| `status` | Conditional | string or null | Current invoice status. paid and credited close the current balance and can reopen to open or partially_paid after a payment or credit allocation reversal; invoice.reopened reports that change. An uncollectible invoice accepts manual recovery payments and becomes paid when fully recovered; reversals restore the write-off. voided is final. Refunds change refund_status without reopening the balance. An ACH bank return reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money, the balance, and status unchanged; collecting it again requires a new invoice. Values: `"draft"`, `"open"`, `"partially_paid"`, `"paid"`, `"voided"`, `"uncollectible"`, `"credited"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1status). |
| `supported_actions` | Conditional | Array of string or null | Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available. Items values: `"collect"`, `"issue"`, `"mark_uncollectible"`, `"void"`. `supported_actions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1supported_actions). |
| `updated_at` | Conditional | string or null | When the invoice last changed. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1updated_at). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1

anyOf ExpandedInvoiceSummaryPreviousAttributes.

- Optional: `collection_block_status`, `created_at`, `customer_id`, `due_date`, `invoice_id`, `invoice_number`, `is_overdue`, `order_id`, `pricing_amounts`, `refund_status`, `settlement_amounts`, `status`, `supported_actions`, `updated_at`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 2

anyOf variant 2.

- Undeclared: `collection_block_status`, `created_at`, `customer_id`, `due_date`, `invoice_id`, `invoice_number`, `is_overdue`, `order_id`, `pricing_amounts`, `refund_status`, `settlement_amounts`, `status`, `supported_actions`, `updated_at`.
- Value shape: null. Present only when `expand` includes `invoice`; `null` when expanded and there is no related invoice. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.collection_block_status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.collection_block_status variant 1

anyOf variant 1: Whether collection is blocked. While it is inventory_blocked, collection attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait..

- Value shape: string. Whether collection is blocked. While it is inventory_blocked, collection attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. Values: `"none"`, `"inventory_blocked"`, `"resolved"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.collection_block_status variant 2

anyOf variant 2.

- Value shape: null. Whether collection is blocked. While it is inventory_blocked, collection attempts return 409 ACTION_NOT_ALLOWED with details[0].reason inventory_wait. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.created_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.created_at variant 1

anyOf variant 1: When the invoice was created..

- Value shape: string. When the invoice was created. When the invoice was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.created_at variant 2

anyOf variant 2.

- Value shape: null. When the invoice was created. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.customer_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.customer_id variant 1

anyOf variant 1: Customer billed by the invoice. Absent when the invoice has no customer..

- Value shape: string. Customer billed by the invoice. Absent when the invoice has no customer. Customer billed by the invoice. Absent when the invoice has no customer. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.customer_id variant 2

anyOf variant 2.

- Value shape: null. Customer billed by the invoice. Absent when the invoice has no customer. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.due_date

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.due_date variant 1

anyOf variant 1: Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue only after this date ends. Automatic collection runs at the later of issue and the start of this date. With payment terms, issue computes this date from issued_at. Absent when there is no due date..

- Value shape: string. Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue only after this date ends. Automatic collection runs at the later of issue and the start of this date. With payment terms, issue computes this date from issued_at. Absent when there is no due date. Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue only after this date ends. Automatic collection runs at the later of issue and the start of this date. With payment terms, issue computes this date from issued_at. Absent when there is no due date. Format: `date`. Example: `"2026-08-02"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.due_date variant 2

anyOf variant 2.

- Value shape: null. Calendar due date in YYYY-MM-DD format, interpreted in timezone (UTC when absent). The outstanding balance becomes overdue only after this date ends. Automatic collection runs at the later of issue and the start of this date. With payment terms, issue computes this date from issued_at. Absent when there is no due date. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.invoice_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.invoice_id variant 1

anyOf variant 1: Flint invoice ID..

- Value shape: string. Flint invoice ID. Flint invoice ID. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.invoice_id variant 2

anyOf variant 2.

- Value shape: null. Flint invoice ID. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.invoice_number

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.invoice_number variant 1

anyOf variant 1: Sequential document number assigned when the invoice is issued. Absent on a draft..

- Value shape: string. Sequential document number assigned when the invoice is issued. Absent on a draft. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.invoice_number variant 2

anyOf variant 2.

- Value shape: null. Sequential document number assigned when the invoice is issued. Absent on a draft. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.is_overdue

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.is_overdue variant 1

anyOf variant 1: Whether the invoice is open or partially_paid and past due with a balance remaining, as is_overdue on the full Invoice reports it..

- Value shape: boolean. Whether the invoice is open or partially_paid and past due with a balance remaining, as is_overdue on the full Invoice reports it. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.is_overdue variant 2

anyOf variant 2.

- Value shape: null. Whether the invoice is open or partially_paid and past due with a balance remaining, as is_overdue on the full Invoice reports it. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.order_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.order_id variant 1

anyOf variant 1: The order the invoice bills..

- Value shape: string. The order the invoice bills. The order the invoice bills. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.order_id variant 2

anyOf variant 2.

- Value shape: null. The order the invoice bills. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.refund_status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.refund_status variant 1

anyOf variant 1: How much of the collected money has been refunded. It doesn't change status..

- Value shape: string. How much of the collected money has been refunded. It doesn't change status. Values: `"none"`, `"partially_refunded"`, `"refunded"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.refund_status variant 2

anyOf variant 2.

- Value shape: null. How much of the collected money has been refunded. It doesn't change status. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.status variant 1

anyOf variant 1: Current invoice status. paid and credited close the current balance and can reopen to open or partially_paid after a payment or credit allocation reversal; invoice.reopened reports that change. An uncollectible invoice accepts manual recovery payments and becomes paid when fully recovered; reversals restore the write-off. voided is final. Refunds change refund_status without reopening the balance. An ACH bank return reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money, the balance, and status unchanged; collecting it again requires a new invoice..

- Value shape: string. Current invoice status. paid and credited close the current balance and can reopen to open or partially_paid after a payment or credit allocation reversal; invoice.reopened reports that change. An uncollectible invoice accepts manual recovery payments and becomes paid when fully recovered; reversals restore the write-off. voided is final. Refunds change refund_status without reopening the balance. An ACH bank return reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money, the balance, and status unchanged; collecting it again requires a new invoice. Values: `"draft"`, `"open"`, `"partially_paid"`, `"paid"`, `"voided"`, `"uncollectible"`, `"credited"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.status variant 2

anyOf variant 2.

- Value shape: null. Current invoice status. paid and credited close the current balance and can reopen to open or partially_paid after a payment or credit allocation reversal; invoice.reopened reports that change. An uncollectible invoice accepts manual recovery payments and becomes paid when fully recovered; reversals restore the write-off. voided is final. Refunds change refund_status without reopening the balance. An ACH bank return reverses paid_money and reopens the balance. A lost card chargeback leaves paid_money, the balance, and status unchanged; collecting it again requires a new invoice. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.supported_actions

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available..

- Value shape: Array of string. Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available. Items values: `"collect"`, `"issue"`, `"mark_uncollectible"`, `"void"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.updated_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.updated_at variant 1

anyOf variant 1: When the invoice last changed..

- Value shape: string. When the invoice last changed. When the invoice last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the invoice last changed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice_id variant 1

anyOf variant 1: ID of the invoice a session of type invoice collects payment for..

- Value shape: string. ID of the invoice a session of type invoice collects payment for. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice_id variant 2

anyOf variant 2.

- Value shape: null. ID of the invoice a session of type invoice collects payment for. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.is_in_recovery

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.is_in_recovery variant 1

anyOf variant 1: Whether the checkout is in its payment recovery window after its deadline. The checkout credential can recover only an attempt it started. Merchant reads can also report a merchant-started attempt..

- Value shape: boolean. Whether the checkout is in its payment recovery window after its deadline. The checkout credential can recover only an attempt it started. Merchant reads can also report a merchant-started attempt. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.is_in_recovery variant 2

anyOf variant 2.

- Value shape: null. Whether the checkout is in its payment recovery window after its deadline. The checkout credential can recover only an attempt it started. Merchant reads can also report a merchant-started attempt. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.merchant_id

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.merchant_id](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributesmerchant_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata variant 1

anyOf MetadataMapPreviousAttributes.

- Value shape: Map of string. Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Map values: maxLength: `4096`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata variant 2

anyOf variant 2.

- Value shape: null. Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.on_account_invoice_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.on_account_invoice_id variant 1

anyOf variant 1: ID of the invoice Flint issued when the buyer placed the order on account..

- Value shape: string. ID of the invoice Flint issued when the buyer placed the order on account. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.on_account_invoice_id variant 2

anyOf variant 2.

- Value shape: null. ID of the invoice Flint issued when the buyer placed the order on account. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order

Present only when `expand` includes `order`; `null` when expanded and there is no related order.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `buyer_contact` | Conditional | [CheckoutBuyerContactPreviousAttributes](../models/CheckoutBuyerContactPreviousAttributes.md#checkoutbuyercontactpreviousattributes) or null | Buyer contact recorded on the order, including guest contact when retained. Omitted when the order has no recorded contact. `buyer_contact`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1buyer_contact). |
| `closed_at` | Conditional | string or null | When the order last closed. Present exactly when status is closed. `closed_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1closed_at). |
| `closed_reason` | Conditional | string or null | Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values. Values: `"invoice_voided"`, `"paid"`, `"closed_by_merchant"`, `"checkout_expired"`, `"written_off"`, `"superseded"`, `"return_resolution_canceled"`, `"other"`. `closed_reason`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1closed_reason). |
| `created_at` | Conditional | string or null | When the order was created, in RFC3339 format. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1created_at). |
| `customer_id` | Conditional | string or null | Customer associated with the order, when one is set. `customer_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1customer_id). |
| `deferred_promotions` | Conditional | Array of [DeferredPromotionPreviousAttributes](../models/DeferredPromotionPreviousAttributes.md#deferredpromotionpreviousattributes) or null | Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred. `deferred_promotions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1deferred_promotions). |
| `fulfillment_status` | Conditional | string or null | Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required. Values: `"not_fulfilled"`, `"partially_fulfilled"`, `"fulfilled"`, `"canceled"`, `"not_applicable"`, `"closed"`. `fulfillment_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1fulfillment_status). |
| `governing_delivery_selection_id` | Conditional | string or null | ID of the delivery selection that governs this order. Null when no selection governs the order. `governing_delivery_selection_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1governing_delivery_selection_id). |
| `is_on_payment_terms` | Conditional | boolean or null | Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off. `is_on_payment_terms`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1is_on_payment_terms). |
| `order_id` | Conditional | string or null | Stable identifier of the expanded order. `order_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1order_id). |
| `order_number` | Conditional | string or null | Human-readable order number for receipts and merchant reference. `order_number`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1order_number). |
| `paid_at` | Conditional | string or null | When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. `paid_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1paid_at). |
| `payment_intent_ids` | Conditional | Array of string or null | Payment intents associated with the order. `payment_intent_ids`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1payment_intent_ids). |
| `payment_status` | Conditional | string or null | Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount. Values: `"unpaid"`, `"partially_paid"`, `"paid"`. `payment_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1payment_status). |
| `placed_on_account_at` | Conditional | string or null | When the buyer placed this order on account at checkout. Null when it was not placed on account. `placed_on_account_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1placed_on_account_at). |
| `pricing_amounts` | Conditional | [PricingAmountsPreviousAttributes](../models/PricingAmountsPreviousAttributes.md#pricingamountspreviousattributes) or null | Order totals before accounting for collected payments and refunds. |
| `refund_status` | Conditional | string or null | Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count. Values: `"none"`, `"partially_refunded"`, `"refunded"`. `refund_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1refund_status). |
| `settlement_amounts` | Conditional | [OrderSettlementAmountsPreviousAttributes](../models/OrderSettlementAmountsPreviousAttributes.md#ordersettlementamountspreviousattributes) or null | Payments, refunds, credits, and amounts still owed for the order. |
| `status` | Conditional | string or null | Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Values: `"open"`, `"closed"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1status). |
| `supported_actions` | Conditional | Array of string or null | Lifecycle actions Flint accepts on the order now, independent of permissions. Always present with merchant credentials. Items values: `"close"`, `"pay"`, `"resolve_inventory_exception"`. `supported_actions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1supported_actions). |
| `updated_at` | Conditional | string or null | When the order was last updated, in RFC3339 format. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1updated_at). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1

anyOf ExpandedOrderSummaryPreviousAttributes.

- Optional: `buyer_contact`, `closed_at`, `closed_reason`, `created_at`, `customer_id`, `deferred_promotions`, `fulfillment_status`, `governing_delivery_selection_id`, `is_on_payment_terms`, `order_id`, `order_number`, `paid_at`, `payment_intent_ids`, `payment_status`, `placed_on_account_at`, `pricing_amounts`, `refund_status`, `settlement_amounts`, `status`, `supported_actions`, `updated_at`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 2

anyOf variant 2.

- Undeclared: `buyer_contact`, `closed_at`, `closed_reason`, `created_at`, `customer_id`, `deferred_promotions`, `fulfillment_status`, `governing_delivery_selection_id`, `is_on_payment_terms`, `order_id`, `order_number`, `paid_at`, `payment_intent_ids`, `payment_status`, `placed_on_account_at`, `pricing_amounts`, `refund_status`, `settlement_amounts`, `status`, `supported_actions`, `updated_at`.
- Value shape: null. Present only when `expand` includes `order`; `null` when expanded and there is no related order. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.buyer_contact

Buyer contact recorded on the order, including guest contact when retained. Omitted when the order has no recorded contact.

Field definitions: [shared fields](#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.buyer_contact variant 1

anyOf CheckoutBuyerContactPreviousAttributes.

- Optional: `accepts_marketing`, `company_name`, `email`, `is_email_cleared`, `is_phone_cleared`, `phone`, `updated_at`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.buyer_contact variant 2

anyOf variant 2.

- Undeclared: `accepts_marketing`, `company_name`, `email`, `is_email_cleared`, `is_phone_cleared`, `phone`, `updated_at`.
- Value shape: null. Buyer contact recorded on the order, including guest contact when retained. Omitted when the order has no recorded contact. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.buyer_contact variant 1.accepts_marketing

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.accepts_marketing](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1accepts_marketing).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.buyer_contact variant 1.company_name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.company_name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1company_name).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.buyer_contact variant 1.email

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.email](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1email).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.buyer_contact variant 1.is_email_cleared

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_email_cleared](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1is_email_cleared).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.buyer_contact variant 1.is_phone_cleared

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_phone_cleared](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1is_phone_cleared).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.buyer_contact variant 1.phone

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.phone](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1phone).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.buyer_contact variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.updated_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1updated_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.closed_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.closed_at variant 1

anyOf variant 1: When the order last closed. Present exactly when status is closed..

- Value shape: string. When the order last closed. Present exactly when status is closed. When the order last closed. Present exactly when status is closed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.closed_at variant 2

anyOf variant 2.

- Value shape: null. When the order last closed. Present exactly when status is closed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.closed_reason

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.closed_reason variant 1

anyOf variant 1: Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values..

- Value shape: string. Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values. Values: `"invoice_voided"`, `"paid"`, `"closed_by_merchant"`, `"checkout_expired"`, `"written_off"`, `"superseded"`, `"return_resolution_canceled"`, `"other"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.closed_reason variant 2

anyOf variant 2.

- Value shape: null. Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.created_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.created_at variant 1

anyOf variant 1: When the order was created, in RFC3339 format..

- Value shape: string. When the order was created, in RFC3339 format. When the order was created, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.created_at variant 2

anyOf variant 2.

- Value shape: null. When the order was created, in RFC3339 format. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.customer_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.customer_id variant 1

anyOf variant 1: Customer associated with the order, when one is set..

- Value shape: string. Customer associated with the order, when one is set. Customer associated with the order, when one is set. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.customer_id variant 2

anyOf variant 2.

- Value shape: null. Customer associated with the order, when one is set. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1

anyOf variant 1: Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred..

- Value shape: Array of [DeferredPromotionPreviousAttributes](../models/DeferredPromotionPreviousAttributes.md#deferredpromotionpreviousattributes). Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 2

anyOf variant 2.

- Value shape: null. Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `customer_facing_name` | Optional | string or null | Name the buyer sees for the promotion, fixed when it was accepted at signup. `customer_facing_name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1deferred_promotions-variant-1-fields-1customer_facing_name). |
| `deferred_promotion_id` | Optional | string or null | ID of this order's deferred promotion. Starts with dp_. Send it in deferred_promotion_ids to POST /v1/orders/{order_id}/discounts/remove to remove the promotion before payment. `deferred_promotion_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1deferred_promotions-variant-1-fields-1deferred_promotion_id). |
| `promotion_code` | Optional | string or null | Promotion code accepted at signup. Null when the promotion was applied by ID. `promotion_code`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1deferred_promotions-variant-1-fields-1promotion_code). |
| `promotion_id` | Optional | string or null | ID of the promotion accepted for the subscription. `promotion_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1deferred_promotions-variant-1-fields-1promotion_id). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.customer_facing_name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.customer_facing_name variant 1

anyOf variant 1: Name the buyer sees for the promotion, fixed when it was accepted at signup..

- Value shape: string. Name the buyer sees for the promotion, fixed when it was accepted at signup. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.customer_facing_name variant 2

anyOf variant 2.

- Value shape: null. Name the buyer sees for the promotion, fixed when it was accepted at signup. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.deferred_promotion_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.deferred_promotion_id variant 1

anyOf variant 1: ID of this order's deferred promotion. Starts with dp_. Send it in deferred_promotion_ids to POST /v1/orders/{order_id}/discounts/remove to remove the promotion before payment..

- Value shape: string. ID of this order's deferred promotion. Starts with dp_. Send it in deferred_promotion_ids to POST /v1/orders/{order_id}/discounts/remove to remove the promotion before payment. ID of this order's deferred promotion. Starts with dp_. Send it in deferred_promotion_ids to POST /v1/orders/{order_id}/discounts/remove to remove the promotion before payment. Example: `"dp_01KEZF7C00AZMP1PY1ER7CQ4SA"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.deferred_promotion_id variant 2

anyOf variant 2.

- Value shape: null. ID of this order's deferred promotion. Starts with dp_. Send it in deferred_promotion_ids to POST /v1/orders/{order_id}/discounts/remove to remove the promotion before payment. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.promotion_code

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.promotion_code variant 1

anyOf variant 1: Promotion code accepted at signup. Null when the promotion was applied by ID..

- Value shape: string. Promotion code accepted at signup. Null when the promotion was applied by ID. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.promotion_code variant 2

anyOf variant 2.

- Value shape: null. Promotion code accepted at signup. Null when the promotion was applied by ID. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.promotion_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.promotion_id variant 1

anyOf variant 1: ID of the promotion accepted for the subscription..

- Value shape: string. ID of the promotion accepted for the subscription. ID of the promotion accepted for the subscription. Example: `"promo_01KEZF7C00E1JAV4M413D9DE1P"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions variant 1.[] fields 1.promotion_id variant 2

anyOf variant 2.

- Value shape: null. ID of the promotion accepted for the subscription. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.fulfillment_status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.fulfillment_status variant 1

anyOf variant 1: Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required..

- Value shape: string. Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required. Values: `"not_fulfilled"`, `"partially_fulfilled"`, `"fulfilled"`, `"canceled"`, `"not_applicable"`, `"closed"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.fulfillment_status variant 2

anyOf variant 2.

- Value shape: null. Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.governing_delivery_selection_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.governing_delivery_selection_id variant 1

anyOf variant 1: ID of the delivery selection that governs this order. Null when no selection governs the order..

- Value shape: string. ID of the delivery selection that governs this order. Null when no selection governs the order. ID of the delivery selection that governs this order. Null when no selection governs the order. Example: `"dsel_01KEZF7C00QC35XBXVXQSCEB2D"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.governing_delivery_selection_id variant 2

anyOf variant 2.

- Value shape: null. ID of the delivery selection that governs this order. Null when no selection governs the order. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.is_on_payment_terms

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.is_on_payment_terms variant 1

anyOf variant 1: Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off..

- Value shape: boolean. Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.is_on_payment_terms variant 2

anyOf variant 2.

- Value shape: null. Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.order_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.order_id variant 1

anyOf variant 1: Stable identifier of the expanded order..

- Value shape: string. Stable identifier of the expanded order. Stable identifier of the expanded order. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.order_id variant 2

anyOf variant 2.

- Value shape: null. Stable identifier of the expanded order. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.order_number

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.order_number variant 1

anyOf variant 1: Human-readable order number for receipts and merchant reference..

- Value shape: string. Human-readable order number for receipts and merchant reference. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.order_number variant 2

anyOf variant 2.

- Value shape: null. Human-readable order number for receipts and merchant reference. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.paid_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.paid_at variant 1

anyOf variant 1: When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid..

- Value shape: string. When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.paid_at variant 2

anyOf variant 2.

- Value shape: null. When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.payment_intent_ids

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.payment_intent_ids variant 1

anyOf variant 1: Payment intents associated with the order..

- Value shape: Array of string. Payment intents associated with the order. Items: Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.payment_intent_ids variant 2

anyOf variant 2.

- Value shape: null. Payment intents associated with the order. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.payment_status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.payment_status variant 1

anyOf variant 1: Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount..

- Value shape: string. Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount. Values: `"unpaid"`, `"partially_paid"`, `"paid"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.payment_status variant 2

anyOf variant 2.

- Value shape: null. Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.placed_on_account_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.placed_on_account_at variant 1

anyOf variant 1: When the buyer placed this order on account at checkout. Null when it was not placed on account..

- Value shape: string. When the buyer placed this order on account at checkout. Null when it was not placed on account. When the buyer placed this order on account at checkout. Null when it was not placed on account. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.placed_on_account_at variant 2

anyOf variant 2.

- Value shape: null. When the buyer placed this order on account at checkout. Null when it was not placed on account. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.refund_status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.refund_status variant 1

anyOf variant 1: Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count..

- Value shape: string. Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count. Values: `"none"`, `"partially_refunded"`, `"refunded"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.refund_status variant 2

anyOf variant 2.

- Value shape: null. Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.status variant 1

anyOf variant 1: Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order..

- Value shape: string. Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Values: `"open"`, `"closed"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.status variant 2

anyOf variant 2.

- Value shape: null. Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.supported_actions

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts on the order now, independent of permissions. Always present with merchant credentials..

- Value shape: Array of string. Lifecycle actions Flint accepts on the order now, independent of permissions. Always present with merchant credentials. Items values: `"close"`, `"pay"`, `"resolve_inventory_exception"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts on the order now, independent of permissions. Always present with merchant credentials. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.updated_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.updated_at variant 1

anyOf variant 1: When the order was last updated, in RFC3339 format..

- Value shape: string. When the order was last updated, in RFC3339 format. When the order was last updated, in RFC3339 format. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the order was last updated, in RFC3339 format. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order_id variant 1

anyOf variant 1: ID of the order the session collects payment for, fixed at creation. Absent when the session has no order..

- Value shape: string. ID of the order the session collects payment for, fixed at creation. Absent when the session has no order. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order the session collects payment for, fixed at creation. Absent when the session has no order. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.page_origin

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.page_origin variant 1

anyOf variant 1: Origin of the merchant's page for this headless or embedded checkout. Omitted when unset..

- Value shape: string. Origin of the merchant's page for this headless or embedded checkout. Omitted when unset. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.page_origin variant 2

anyOf variant 2.

- Value shape: null. Origin of the merchant's page for this headless or embedded checkout. Omitted when unset. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intent_ids

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intent_ids variant 1

anyOf variant 1: IDs of the payment intents for the session's order. Absent when the order has none..

- Value shape: Array of string. IDs of the payment intents for the session's order. Absent when the order has none. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intent_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the payment intents for the session's order. Absent when the order has none. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1

anyOf variant 1: Present only when `expand` includes `payment_intents`: summaries of the payment intents in `payment_intent_ids`..

- Value shape: Array of [ExpandedPaymentIntentSummaryPreviousAttributes](../models/ExpandedPaymentIntentSummaryPreviousAttributes.md#expandedpaymentintentsummarypreviousattributes). Present only when `expand` includes `payment_intents`: summaries of the payment intents in `payment_intent_ids`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 2

anyOf variant 2.

- Value shape: null. Present only when `expand` includes `payment_intents`: summaries of the payment intents in `payment_intent_ids`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The amount requested from the buyer, including any tip_money. Capturing doesn't change it: after a partial capture it still shows the requested amount, and captured_money shows what was collected. On a standalone payment intent, PATCH can change it only before the first confirmation attempt. An amount_money or tip_money change that leaves too little for stored splits returns LIMIT_EXCEEDED at the changed field with minimum_money. |
| `capture_method` | Optional | string or null | When money is collected. Defaults to automatic. Values: `"automatic"`, `"manual"`. `capture_method`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1capture_method). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `customer_id` | Optional | string or null | Customer linked to this payment intent. `customer_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1customer_id). |
| `dispute_status` | Optional | string or null | Dispute state of this payment. none means no dispute or inquiry is open or recorded. The inquiry_ values track an issuer inquiry or early warning that isn't a chargeback. Read the dispute with GET /v1/disputes for its deadline and evidence. Values: [10 declared values](#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1-dispute_status-values). `dispute_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1dispute_status). |
| `order_id` | Optional | string or null | Order this payment intent belongs to. Create it through the order and confirm it with POST /v1/orders/{order_id}/pay. Capture and cancel use POST /v1/payment-intents/{payment_intent_id}/capture or /cancel for every payment intent. Order-owned intents accept PATCH for metadata and external_reference_id. `order_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1order_id). |
| `payment_intent_id` | Optional | string or null | Flint payment intent ID. `payment_intent_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1payment_intent_id). |
| `payment_source` | Optional | [PaymentSourceSummaryPreviousAttributes](../models/PaymentSourceSummaryPreviousAttributes.md#paymentsourcesummarypreviousattributes) or null | Summary of the card or bank account used for the payment. Absent until a payment source is attached. |
| `refund_status` | Optional | string or null | How much of captured_money has been refunded to the original payment method, based on refunded_money. Values: `"none"`, `"partially_refunded"`, `"refunded"`. `refund_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1refund_status). |
| `status` | Optional | string or null | Lifecycle status. requires_payment_method covers both a new payment intent and one whose last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are final. Refunds and disputes never change status. Values: `"requires_payment_method"`, `"requires_confirmation"`, `"requires_action"`, `"processing"`, `"requires_capture"`, `"canceled"`, `"succeeded"`, `"expired"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1status). |
| `supported_actions` | Optional | Array of string or null | Verbs this payment intent accepts now, each a POST to /v1/payment-intents/{payment_intent_id}/{action}. The list includes stored order facts and can change without a payment intent version change. Order legs list confirm when a single leg can pay the order or an open attempt can continue it. Several unpaid legs, selected gift cards, or automatic tax with a leg below the balance require pay_order instead. Invoice payments list only cancel. An unused first-period subscription payment lists cancel once the subscription is canceled. Order edit payments list confirm while awaiting payment details or action. A listed action can still be refused due to an open risk review, an order payment attempt, a closed order, or the merchant account. A managed_by_owner refusal names the owner and its command in remediation.next_actions. The merchant list is credential-independent. Checkout credentials receive that list filtered to confirm and cancel on their own session's intents, never capture. Customer sessions omit this field. New actions may be added. Always present with merchant credentials. Items values: `"confirm"`, `"capture"`, `"cancel"`. `supported_actions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1supported_actions). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `version` | Optional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version). |

#### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1 dispute_status values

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

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.capture_method

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.capture_method variant 1

anyOf variant 1: When money is collected. Defaults to automatic..

- Value shape: string. When money is collected. Defaults to automatic. Values: `"automatic"`, `"manual"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.capture_method variant 2

anyOf variant 2.

- Value shape: null. When money is collected. Defaults to automatic. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.customer_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.customer_id variant 1

anyOf variant 1: Customer linked to this payment intent..

- Value shape: string. Customer linked to this payment intent. Customer linked to this payment intent. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.customer_id variant 2

anyOf variant 2.

- Value shape: null. Customer linked to this payment intent. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.dispute_status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.dispute_status variant 1

anyOf variant 1: Dispute state of this payment. none means no dispute or inquiry is open or recorded. The inquiry_ values track an issuer inquiry or early warning that isn't a chargeback. Read the dispute with GET /v1/disputes for its deadline and evidence..

- Value shape: string. Dispute state of this payment. none means no dispute or inquiry is open or recorded. The inquiry_ values track an issuer inquiry or early warning that isn't a chargeback. Read the dispute with GET /v1/disputes for its deadline and evidence. Values: `"none"`, `"inquiry_needs_response"`, `"inquiry_under_review"`, `"inquiry_closed"`, `"needs_response"`, `"under_review"`, `"won"`, `"lost"`, `"prevented"`, `"other"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.dispute_status variant 2

anyOf variant 2.

- Value shape: null. Dispute state of this payment. none means no dispute or inquiry is open or recorded. The inquiry_ values track an issuer inquiry or early warning that isn't a chargeback. Read the dispute with GET /v1/disputes for its deadline and evidence. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.order_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.order_id variant 1

anyOf variant 1: Order this payment intent belongs to. Create it through the order and confirm it with POST /v1/orders/{order_id}/pay. Capture and cancel use POST /v1/payment-intents/{payment_intent_id}/capture or /cancel for every payment intent. Order-owned intents accept PATCH for metadata and external_reference_id..

- Value shape: string. Order this payment intent belongs to. Create it through the order and confirm it with POST /v1/orders/{order_id}/pay. Capture and cancel use POST /v1/payment-intents/{payment_intent_id}/capture or /cancel for every payment intent. Order-owned intents accept PATCH for metadata and external_reference_id. Order this payment intent belongs to. Create it through the order and confirm it with POST /v1/orders/{order_id}/pay. Capture and cancel use POST /v1/payment-intents/{payment_intent_id}/capture or /cancel for every payment intent. Order-owned intents accept PATCH for metadata and external_reference_id. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. Order this payment intent belongs to. Create it through the order and confirm it with POST /v1/orders/{order_id}/pay. Capture and cancel use POST /v1/payment-intents/{payment_intent_id}/capture or /cancel for every payment intent. Order-owned intents accept PATCH for metadata and external_reference_id. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.payment_intent_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.payment_intent_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1payment_intent_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.refund_status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.refund_status variant 1

anyOf variant 1: How much of captured_money has been refunded to the original payment method, based on refunded_money..

- Value shape: string. How much of captured_money has been refunded to the original payment method, based on refunded_money. Values: `"none"`, `"partially_refunded"`, `"refunded"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.refund_status variant 2

anyOf variant 2.

- Value shape: null. How much of captured_money has been refunded to the original payment method, based on refunded_money. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1status).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.supported_actions

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.supported_actions variant 1

anyOf variant 1: Verbs this payment intent accepts now, each a POST to /v1/payment-intents/{payment_intent_id}/{action}. The list includes stored order facts and can change without a payment intent version change. Order legs list confirm when a single leg can pay the order or an open attempt can continue it. Several unpaid legs, selected gift cards, or automatic tax with a leg below the balance require pay_order instead. Invoice payments list only cancel. An unused first-period subscription payment lists cancel once the subscription is canceled. Order edit payments list confirm while awaiting payment details or action. A listed action can still be refused due to an open risk review, an order payment attempt, a closed order, or the merchant account. A managed_by_owner refusal names the owner and its command in remediation.next_actions. The merchant list is credential-independent. Checkout credentials receive that list filtered to confirm and cancel on their own session's intents, never capture. Customer sessions omit this field. New actions may be added. Always present with merchant credentials..

- Value shape: Array of string. Verbs this payment intent accepts now, each a POST to /v1/payment-intents/{payment_intent_id}/{action}. The list includes stored order facts and can change without a payment intent version change. Order legs list confirm when a single leg can pay the order or an open attempt can continue it. Several unpaid legs, selected gift cards, or automatic tax with a leg below the balance require pay_order instead. Invoice payments list only cancel. An unused first-period subscription payment lists cancel once the subscription is canceled. Order edit payments list confirm while awaiting payment details or action. A listed action can still be refused due to an open risk review, an order payment attempt, a closed order, or the merchant account. A managed_by_owner refusal names the owner and its command in remediation.next_actions. The merchant list is credential-independent. Checkout credentials receive that list filtered to confirm and cancel on their own session's intents, never capture. Customer sessions omit this field. New actions may be added. Always present with merchant credentials. Items values: `"confirm"`, `"capture"`, `"cancel"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Verbs this payment intent accepts now, each a POST to /v1/payment-intents/{payment_intent_id}/{action}. The list includes stored order facts and can change without a payment intent version change. Order legs list confirm when a single leg can pay the order or an open attempt can continue it. Several unpaid legs, selected gift cards, or automatic tax with a leg below the balance require pay_order instead. Invoice payments list only cancel. An unused first-period subscription payment lists cancel once the subscription is canceled. Order edit payments list confirm while awaiting payment details or action. A listed action can still be refused due to an open risk review, an order payment attempt, a closed order, or the merchant account. A managed_by_owner refusal names the owner and its command in remediation.next_actions. The merchant list is credential-independent. Checkout credentials receive that list filtered to confirm and cancel on their own session's intents, never capture. Customer sessions omit this field. New actions may be added. Always present with merchant credentials. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version variant 1

anyOf variant 1: Persisted version of this resource's owned state. Expanded resources and external observations can change independently..

- Value shape: integer. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version variant 2

anyOf variant 2.

- Value shape: null. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link

Present only when `expand` includes `payment_link`; `null` when expanded and there is no related payment link.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `completed_count` | Conditional | integer or null | Number of paid checkout sessions started from this link. `completed_count`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_link-variant-1completed_count). |
| `created_at` | Conditional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `description` | Conditional | string or null | Text about what the link sells, returned to buyers when they open it. `description`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_link-variant-1description). |
| `name` | Conditional | string or null | Name of the payment link. `name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_link-variant-1name). |
| `payment_link_id` | Conditional | string or null | Unique identifier for this payment link, prefixed `pl_`. `payment_link_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_link-variant-1payment_link_id). |
| `payment_link_type` | Conditional | string or null | What kind of link this is. Values: `"standard"`, `"donation"`, `"event"`. `payment_link_type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_link-variant-1payment_link_type). |
| `status` | Conditional | string or null | Whether the link can start new checkouts. Values: `"active"`, `"inactive"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_link-variant-1status). |
| `subscription_plan_id` | Conditional | string or null | ID of the subscription plan the link sells. Absent for a link that doesn't sell a subscription. `subscription_plan_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_link-variant-1subscription_plan_id). |
| `updated_at` | Conditional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `url` | Conditional | string or null | URL buyers open to use the link. `url`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_link-variant-1url). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1

anyOf ExpandedPaymentLinkSummaryPreviousAttributes.

- Optional: `completed_count`, `created_at`, `description`, `name`, `payment_link_id`, `payment_link_type`, `status`, `subscription_plan_id`, `updated_at`, `url`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 2

anyOf variant 2.

- Undeclared: `completed_count`, `created_at`, `description`, `name`, `payment_link_id`, `payment_link_type`, `status`, `subscription_plan_id`, `updated_at`, `url`.
- Value shape: null. Present only when `expand` includes `payment_link`; `null` when expanded and there is no related payment link. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.completed_count

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.completed_count variant 1

anyOf variant 1: Number of paid checkout sessions started from this link..

- Value shape: integer. Number of paid checkout sessions started from this link. Number of paid checkout sessions started from this link. Format: `int32`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.completed_count variant 2

anyOf variant 2.

- Value shape: null. Number of paid checkout sessions started from this link. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.description

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.description variant 1

anyOf variant 1: Text about what the link sells, returned to buyers when they open it..

- Value shape: string. Text about what the link sells, returned to buyers when they open it. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.description variant 2

anyOf variant 2.

- Value shape: null. Text about what the link sells, returned to buyers when they open it. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.name variant 1

anyOf variant 1: Name of the payment link..

- Value shape: string. Name of the payment link. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.name variant 2

anyOf variant 2.

- Value shape: null. Name of the payment link. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.payment_link_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.payment_link_id variant 1

anyOf variant 1: Unique identifier for this payment link, prefixed `pl_`..

- Value shape: string. Unique identifier for this payment link, prefixed `pl_`. Unique identifier for this payment link, prefixed `pl_`. Example: `"pl_01KEZF7C007WDMA5P9BPZ8J2AM"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.payment_link_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this payment link, prefixed `pl_`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.payment_link_type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.payment_link_type variant 1

anyOf variant 1: What kind of link this is..

- Value shape: string. What kind of link this is. Values: `"standard"`, `"donation"`, `"event"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.payment_link_type variant 2

anyOf variant 2.

- Value shape: null. What kind of link this is. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.status variant 1

anyOf variant 1: Whether the link can start new checkouts..

- Value shape: string. Whether the link can start new checkouts. Values: `"active"`, `"inactive"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.status variant 2

anyOf variant 2.

- Value shape: null. Whether the link can start new checkouts. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.subscription_plan_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.subscription_plan_id variant 1

anyOf variant 1: ID of the subscription plan the link sells. Absent for a link that doesn't sell a subscription..

- Value shape: string. ID of the subscription plan the link sells. Absent for a link that doesn't sell a subscription. ID of the subscription plan the link sells. Absent for a link that doesn't sell a subscription. Example: `"plan_01KEZF7C004CY5ZR33XST2AASV"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.subscription_plan_id variant 2

anyOf variant 2.

- Value shape: null. ID of the subscription plan the link sells. Absent for a link that doesn't sell a subscription. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.url

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.url variant 1

anyOf variant 1: URL buyers open to use the link..

- Value shape: string. URL buyers open to use the link. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link variant 1.url variant 2

anyOf variant 2.

- Value shape: null. URL buyers open to use the link. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link_id variant 1

anyOf variant 1: ID of the payment link that started this session. Omitted from buyer reads when the session has ended after a failed bank payment. Also absent for sessions created without a payment link..

- Value shape: string. ID of the payment link that started this session. Omitted from buyer reads when the session has ended after a failed bank payment. Also absent for sessions created without a payment link. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_link_id variant 2

anyOf variant 2.

- Value shape: null. ID of the payment link that started this session. Omitted from buyer reads when the session has ended after a failed bank payment. Also absent for sessions created without a payment link. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_return_url

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_return_url variant 1

anyOf variant 1: Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters..

- Value shape: string. Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters. Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters. Format: `uri`. maxLength: `2048`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_return_url variant 2

anyOf variant 2.

- Value shape: null. Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule

The platform fee rule that the session was created with.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `fixed_fee_money` | Conditional | object and [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The fixed amount per payment. `fixed_fee_money`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money). |
| `maximum_fee_money` | Conditional | object and [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The maximum fee per payment, at least the fixed amount. `maximum_fee_money`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1maximum_fee_money). |
| `partner_app_id` | Conditional | string or null | The partner app whose install set the rule. `partner_app_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1partner_app_id). |
| `percent` | Conditional | number or null | Percent of the amount collected. Zero requires fixed_fee_money. `percent`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1percent). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1

anyOf PlatformFeeRulePreviousAttributes.

- Optional: `fixed_fee_money`, `maximum_fee_money`, `partner_app_id`, `percent`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 2

anyOf variant 2.

- Undeclared: `fixed_fee_money`, `maximum_fee_money`, `partner_app_id`, `percent`.
- Value shape: null. The platform fee rule that the session was created with. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money

The fixed amount per payment.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Conditional | (integer string or null) | Amount in the currency's minor unit, such as cents for USD. `amount`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1amount). |
| `currency` | Conditional | string or null | Three-letter uppercase ISO 4217 currency code for this amount, such as USD. `currency`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1currency). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1

anyOf variant 1.

- Optional: `amount`, `currency`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The fixed amount per payment. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.amount

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.amount variant 1

anyOf group 1 variant 1.

- Value shape: integer string. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. maximum: `1000000`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.amount variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. Amount in the currency's minor unit, such as cents for USD. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.amount variant 3

anyOf group 2 variant 1: Amount in the currency's minor unit, such as cents for USD..

- Value shape: integer string. Amount in the currency's minor unit, such as cents for USD. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `0`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.currency

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.currency variant 1

anyOf variant 1: Three-letter uppercase ISO 4217 currency code for this amount, such as USD..

- Value shape: string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.currency variant 2

anyOf variant 2.

- Value shape: null. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.maximum_fee_money

The maximum fee per payment, at least the fixed amount.

Field definitions: [shared fields](#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.maximum_fee_money variant 1

anyOf variant 1.

- Optional: `amount`, `currency`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.maximum_fee_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The maximum fee per payment, at least the fixed amount. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.maximum_fee_money variant 1.amount

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.amount](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1amount).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.maximum_fee_money variant 1.currency

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.currency](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1currency).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.partner_app_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.partner_app_id variant 1

anyOf variant 1: The partner app whose install set the rule..

- Value shape: string. The partner app whose install set the rule. The partner app whose install set the rule. Example: `"papp_01KEZF7C00Y8VMXYZ1GNPP3WHV"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.partner_app_id variant 2

anyOf variant 2.

- Value shape: null. The partner app whose install set the rule. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.percent

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.percent variant 1

anyOf variant 1: Percent of the amount collected. Zero requires fixed_fee_money..

- Value shape: number. Percent of the amount collected. Zero requires fixed_fee_money. Percent of the amount collected. Zero requires fixed_fee_money. minimum: `0`. maximum: `25`. multipleOf: `0.0001`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.percent variant 2

anyOf variant 2.

- Value shape: null. Percent of the amount collected. Zero requires fixed_fee_money. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.problems

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.problems variant 1

anyOf variant 1: Named conditions that affect checkout completion. Follow each problem's remediation action instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means another payment for the order must finish before this checkout can complete. When Flint cannot read the checkout's delivery, the read still succeeds and reports delivery_unreadable; its remediation says whether reading the session again can succeed, and its next action's reason_code names the error..

- Value shape: Array of [CheckoutProblemResourcePreviousAttributes](../models/CheckoutProblemResourcePreviousAttributes.md#checkoutproblemresourcepreviousattributes). Named conditions that affect checkout completion. Follow each problem's remediation action instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means another payment for the order must finish before this checkout can complete. When Flint cannot read the checkout's delivery, the read still succeeds and reports delivery_unreadable; its remediation says whether reading the session again can succeed, and its next action's reason_code names the error. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.problems variant 2

anyOf variant 2.

- Value shape: null. Named conditions that affect checkout completion. Follow each problem's remediation action instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means another payment for the order must finish before this checkout can complete. When Flint cannot read the checkout's delivery, the read still succeeds and reports delivery_unreadable; its remediation says whether reading the session again can succeed, and its next action's reason_code names the error. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects

Where Flint Checkout sends the buyer. For embedded checkout, only success_url is accepted and it must be on page_origin. Embedded checkout reports cancel and expiry to the opening page through events. For headless checkout, use payment_return_url.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `cancel_url` | Conditional | string or null | Where the buyer goes when they leave checkout without paying. The session stays open until it expires. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. `cancel_url`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesredirects-variant-1cancel_url). |
| `expired_url` | Conditional | string or null | Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees Flint's expired-checkout page. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. `expired_url`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesredirects-variant-1expired_url). |
| `success_url` | Conditional | string or null | Where the buyer goes after paying. Flint adds checkout_session_id and order_id query parameters, replacing any with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or by reading the session. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. `success_url`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesredirects-variant-1success_url). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects variant 1

anyOf CheckoutRedirectsPreviousAttributes.

- Optional: `cancel_url`, `expired_url`, `success_url`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects variant 2

anyOf variant 2.

- Undeclared: `cancel_url`, `expired_url`, `success_url`.
- Value shape: null. Where Flint Checkout sends the buyer. For embedded checkout, only success_url is accepted and it must be on page_origin. Embedded checkout reports cancel and expiry to the opening page through events. For headless checkout, use payment_return_url. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects variant 1.cancel_url

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects variant 1.cancel_url variant 1

anyOf variant 1: Where the buyer goes when they leave checkout without paying. The session stays open until it expires. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters..

- Value shape: string. Where the buyer goes when they leave checkout without paying. The session stays open until it expires. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Where the buyer goes when they leave checkout without paying. The session stays open until it expires. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Format: `uri`. maxLength: `2048`. Example: `"https://example.com/receipt"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects variant 1.cancel_url variant 2

anyOf variant 2.

- Value shape: null. Where the buyer goes when they leave checkout without paying. The session stays open until it expires. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects variant 1.expired_url

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects variant 1.expired_url variant 1

anyOf variant 1: Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees Flint's expired-checkout page. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters..

- Value shape: string. Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees Flint's expired-checkout page. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees Flint's expired-checkout page. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Format: `uri`. maxLength: `2048`. Example: `"https://example.com/receipt"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects variant 1.expired_url variant 2

anyOf variant 2.

- Value shape: null. Where Flint sends a buyer who opens the session after it expires. Without it, the buyer sees Flint's expired-checkout page. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects variant 1.success_url

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects variant 1.success_url variant 1

anyOf variant 1: Where the buyer goes after paying. Flint adds checkout_session_id and order_id query parameters, replacing any with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or by reading the session. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters..

- Value shape: string. Where the buyer goes after paying. Flint adds checkout_session_id and order_id query parameters, replacing any with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or by reading the session. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Where the buyer goes after paying. Flint adds checkout_session_id and order_id query parameters, replacing any with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or by reading the session. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. Format: `uri`. maxLength: `2048`. Example: `"https://example.com/receipt"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.redirects variant 1.success_url variant 2

anyOf variant 2.

- Value shape: null. Where the buyer goes after paying. Flint adds checkout_session_id and order_id query parameters, replacing any with those names. The redirect doesn't prove payment: confirm with the order.paid webhook or by reading the session. Absolute HTTPS URL without a username or password. Test mode also accepts HTTP loopback URLs. Up to 2,048 characters. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1

anyOf variant 1: All buyer-visible refunds on this session’s order, including refunds made by the store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are none, and omitted from other responses and webhooks. A failed refund with failure_reason refund_abandoned could not be completed: tell the buyer to contact the store to get their money back..

- Value shape: Array of [WebhookSnapshotBuyerRefundPreviousAttributes](../models/WebhookSnapshotBuyerRefundPreviousAttributes.md#webhooksnapshotbuyerrefundpreviousattributes). All buyer-visible refunds on this session’s order, including refunds made by the store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are none, and omitted from other responses and webhooks. A failed refund with failure_reason refund_abandoned could not be completed: tell the buyer to contact the store to get their money back. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 2

anyOf variant 2.

- Value shape: null. All buyer-visible refunds on this session’s order, including refunds made by the store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are none, and omitted from other responses and webhooks. A failed refund with failure_reason refund_abandoned could not be completed: tell the buyer to contact the store to get their money back. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Total refunded across all tenders, including `refunded_tip_money`. |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `credit_adjustment_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Money paid for Return resolution credits, included in amount_money. It carries no merchandise, shipping, tax, or tip allocation. Zero for refunds without credits. |
| `credit_note_id` | Optional | string or null | The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note. `credit_note_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1credit_note_id). |
| `customer` | Optional | [ExpandedCustomerSummaryPreviousAttributes](../models/ExpandedCustomerSummaryPreviousAttributes.md#expandedcustomersummarypreviousattributes) or null | The customer summary for `customer_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. `customer`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1customer). |
| `customer_id` | Optional | string or null | ID of the customer on the refunded order or payment. Absent when neither has one. `customer_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1customer_id). |
| `failure_reason` | Optional | string or null | A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure. Values: `"refund_failed"`, `"refund_abandoned"`. `failure_reason`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1failure_reason). |
| `invoice_id` | Optional | string or null | The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note. `invoice_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1invoice_id). |
| `line_item_allocations` | Optional | Array of [RefundLineItemAllocationPreviousAttributes](../models/RefundLineItemAllocationPreviousAttributes.md#refundlineitemallocationpreviousattributes) or null | How the refund applied to each order line item it covered, with quantity, tax, and adjustments. `line_item_allocations`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations). |
| `order` | Optional | [BuyerExpandedOrderSummaryPreviousAttributes](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributes) or null | The order summary for `order_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. `order`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1order). |
| `order_edit_id` | Optional | string or null | ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit. `order_edit_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1order_edit_id). |
| `order_id` | Optional | string or null | ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund. `order_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1order_id). |
| `origin` | Optional | string or null | `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside Flint on a payment Flint created. Values: `"flint"`, `"provider_dashboard"`, `"imported"`. `origin`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1origin). |
| `payment_intent` | Optional | [BuyerExpandedPaymentIntentSummaryPreviousAttributes](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributes.md#buyerexpandedpaymentintentsummarypreviousattributes) or null | The payment summary for `payment_intent_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. `payment_intent`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_intent). |
| `payment_intent_id` | Optional | string or null | ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through. `payment_intent_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_intent_id). |
| `payment_refunds` | Optional | Array of [BuyerPaymentRefundPreviousAttributes](../models/BuyerPaymentRefundPreviousAttributes.md#buyerpaymentrefundpreviousattributes) or null | The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. `payment_refunds`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_refunds). |
| `pending_reason` | Optional | string or null | Why a pending refund is waiting. `null` when the refund has no reported hold or its status is no longer `pending`. Values: `"manual_review"`, `"awaiting_split_recovery"`, `null`. `pending_reason`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1pending_reason). |
| `processed_by` | Optional | string or null | Who moved or is moving the money for this refund. Flint processes refunds through a processor or a gift card; merchant means the merchant returned the money outside Flint and recorded it here. Existing refunds are processed by Flint. Values: `"flint"`, `"merchant"`. `processed_by`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1processed_by). |
| `reason` | Optional | string or null | `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers. Values: `"payment_returned"`, `null`. `reason`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1reason). |
| `reason_message` | Optional | string or null | Note explaining the refund, up to 1,024 characters. `reason_message`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1reason_message). |
| `refund_id` | Optional | string or null | Unique identifier for this refund, prefixed `ref_`. `refund_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1refund_id). |
| `refund_reference` | Optional | string or null | The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID. `refund_reference`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1refund_reference). |
| `refunded_at` | Optional | string or null | When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant. `refunded_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1refunded_at). |
| `refunded_tip_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Share of `amount_money` that refunds tips. |
| `return_id` | Optional | string or null | ID of the return this refund paid out. Present only on refunds issued by a return. `return_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1return_id). |
| `return_resolution_id` | Optional | string or null | ID of the return resolution that issued this refund. Present only on refunds issued by a return. `return_resolution_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1return_resolution_id). |
| `status` | Optional | string or null | Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and partially_succeeded can still change when a bank rejects a refund after accepting it. A refund Flint made to return a payment it couldn't accept goes from succeeded back to pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its outcome changes, and refund.updated for other changes. Values: `"pending"`, `"succeeded"`, `"partially_succeeded"`, `"failed"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1status). |
| `succeeded_at` | Optional | string or null | When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time. `succeeded_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1succeeded_at). |
| `tax_breakdown_refunds` | Optional | Array of [RefundTaxBreakdownRefundPreviousAttributes](../models/RefundTaxBreakdownRefundPreviousAttributes.md#refundtaxbreakdownrefundpreviousattributes) or null | Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`. `tax_breakdown_refunds`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1tax_breakdown_refunds). |
| `tender_allocations` | Optional | Array of [RefundTenderAllocationPreviousAttributes](../models/RefundTenderAllocationPreviousAttributes.md#refundtenderallocationpreviousattributes) or null | Every tender the refund drew from, payment or gift card, with its amount, tip share, status, and destination. `tender_allocations`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1tender_allocations). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `version` | Optional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.credit_note_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.credit_note_id variant 1

anyOf variant 1: The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note..

- Value shape: string. The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note. The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note. Example: `"cn_01KEZF7C00N1TRRCVDNY8S471H"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.credit_note_id variant 2

anyOf variant 2.

- Value shape: null. The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer

The customer summary for `customer_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded.

Field definitions: [shared fields](#checkoutsessionplacedeventdata-fields-1previous_attributescustomer).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer variant 1

anyOf ExpandedCustomerSummaryPreviousAttributes.

- Optional: `created_at`, `customer_id`, `email`, `name`, `phone`, `status`, `updated_at`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer variant 2

anyOf variant 2.

- Undeclared: `created_at`, `customer_id`, `email`, `name`, `phone`, `status`, `updated_at`.
- Value shape: null. The customer summary for `customer_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer variant 1.customer_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.customer_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1customer_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer variant 1.email

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.email](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1email).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer variant 1.name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1name).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer variant 1.phone

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.phone](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1phone).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer variant 1.status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.customer variant 1.status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributescustomer-variant-1status).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer_id variant 1

anyOf variant 1: ID of the customer on the refunded order or payment. Absent when neither has one..

- Value shape: string. ID of the customer on the refunded order or payment. Absent when neither has one. ID of the customer on the refunded order or payment. Absent when neither has one. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.customer_id variant 2

anyOf variant 2.

- Value shape: null. ID of the customer on the refunded order or payment. Absent when neither has one. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.failure_reason

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.failure_reason variant 1

anyOf variant 1: A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure..

- Value shape: string. A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure. Values: `"refund_failed"`, `"refund_abandoned"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.failure_reason variant 2

anyOf variant 2.

- Value shape: null. A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.invoice_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.invoice_id variant 1

anyOf variant 1: The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note..

- Value shape: string. The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note. The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.invoice_id variant 2

anyOf variant 2.

- Value shape: null. The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1

anyOf variant 1: How the refund applied to each order line item it covered, with quantity, tax, and adjustments..

- Value shape: Array of [RefundLineItemAllocationPreviousAttributes](../models/RefundLineItemAllocationPreviousAttributes.md#refundlineitemallocationpreviousattributes). How the refund applied to each order line item it covered, with quantity, tax, and adjustments. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 2

anyOf variant 2.

- Value shape: null. How the refund applied to each order line item it covered, with quantity, tax, and adjustments. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `adjustment_refunds` | Optional | Array of [RefundLineItemAdjustmentRefundPreviousAttributes](../models/RefundLineItemAdjustmentRefundPreviousAttributes.md#refundlineitemadjustmentrefundpreviousattributes) or null | Amounts refunded back against adjustments withheld by earlier refunds of this line. `adjustment_refunds`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1adjustment_refunds). |
| `adjustments` | Optional | Array of [RefundLineItemAdjustmentPreviousAttributes](../models/RefundLineItemAdjustmentPreviousAttributes.md#refundlineitemadjustmentpreviousattributes) or null | Amounts withheld from this line's refund, such as a restocking fee. `adjustments`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1adjustments). |
| `automatic_refund` | Optional | [RefundLineItemAutomaticRefundPreviousAttributes](../models/RefundLineItemAutomaticRefundPreviousAttributes.md#refundlineitemautomaticrefundpreviousattributes) or null | What Flint calculated for the refunded portion of the line before adjustments. |
| `bundle_id` | Optional | string or null | ID of the bundle the line was sold from. `bundle_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1bundle_id). |
| `categories` | Optional | Array of [CategoryReferencePreviousAttributes](../models/CategoryReferencePreviousAttributes.md#categoryreferencepreviousattributes) or null | Catalog categories of the item. `categories`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1categories). |
| `modifiers` | Optional | Array of [RefundLineItemModifierAllocationPreviousAttributes](../models/RefundLineItemModifierAllocationPreviousAttributes.md#refundlineitemmodifierallocationpreviousattributes) or null | The part of the refund that applies to each modifier on the line. `modifiers`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers). |
| `order_id` | Optional | string or null | ID of the order that owns the refunded line item. `order_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1order_id). |
| `order_line_item_id` | Optional | string or null | ID of the order line item this allocation refunded. `order_line_item_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1order_line_item_id). |
| `product_id` | Optional | string or null | ID of the catalog product the line was sold from. `product_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1product_id). |
| `quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity). |
| `refunded_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount refunded for this line: the automatic refund less adjustments, plus any refunds back against earlier adjustments. |
| `selected_options` | Optional | Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes) or null | Variant options selected for the item, such as size and color. `selected_options`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options). |
| `sku` | Optional | string or null | SKU of the item as sold. `sku`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1sku). |
| `source_type` | Optional | string or null | Whether the line was sold as a catalog `variant` or a `bundle`. Values: `"variant"`, `"bundle"`. `source_type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1source_type). |
| `tax_breakdown_refunds` | Optional | Array of [RefundTaxBreakdownRefundPreviousAttributes](../models/RefundTaxBreakdownRefundPreviousAttributes.md#refundtaxbreakdownrefundpreviousattributes) or null | Tax reversed for each jurisdiction on this line. `tax_breakdown_refunds`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1tax_breakdown_refunds). |
| `tax_refund_mode` | Optional | string or null | Whether Flint calculated the tax refunded (`automatic`) or you set it (`explicit`). Values: `"automatic"`, `"explicit"`. `tax_refund_mode`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1tax_refund_mode). |
| `variant_id` | Optional | string or null | ID of the catalog variant the line was sold from. `variant_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1variant_id). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustment_refunds

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustment_refunds variant 1

anyOf variant 1: Amounts refunded back against adjustments withheld by earlier refunds of this line..

- Value shape: Array of [RefundLineItemAdjustmentRefundPreviousAttributes](../models/RefundLineItemAdjustmentRefundPreviousAttributes.md#refundlineitemadjustmentrefundpreviousattributes). Amounts refunded back against adjustments withheld by earlier refunds of this line. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustment_refunds variant 2

anyOf variant 2.

- Value shape: null. Amounts refunded back against adjustments withheld by earlier refunds of this line. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustment_refunds variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount refunded back against the adjustment. |
| `original_refund_line_item_adjustment_id` | Optional | string or null | ID of the adjustment this amount was refunded against. `original_refund_line_item_adjustment_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1adjustment_refunds-variant-1-fields-1original_refund_line_item_adjustment_id). |
| `refund_line_item_adjustment_refund_id` | Optional | string or null | Unique identifier for this refund line item adjustment refund, prefixed `rliar_`. `refund_line_item_adjustment_refund_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1adjustment_refunds-variant-1-fields-1refund_line_item_adjustment_refund_id). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustment_refunds variant 1.[] fields 1.original_refund_line_item_adjustment_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustment_refunds variant 1.[] fields 1.original_refund_line_item_adjustment_id variant 1

anyOf variant 1: ID of the adjustment this amount was refunded against..

- Value shape: string. ID of the adjustment this amount was refunded against. ID of the adjustment this amount was refunded against. Example: `"rlia_01KEZF7C00GA968004EWM2QQBC"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustment_refunds variant 1.[] fields 1.original_refund_line_item_adjustment_id variant 2

anyOf variant 2.

- Value shape: null. ID of the adjustment this amount was refunded against. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustment_refunds variant 1.[] fields 1.refund_line_item_adjustment_refund_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustment_refunds variant 1.[] fields 1.refund_line_item_adjustment_refund_id variant 1

anyOf variant 1: Unique identifier for this refund line item adjustment refund, prefixed `rliar_`..

- Value shape: string. Unique identifier for this refund line item adjustment refund, prefixed `rliar_`. Unique identifier for this refund line item adjustment refund, prefixed `rliar_`. Example: `"rliar_01KEZF7C003HSYWXKXGJVRAKZD"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustment_refunds variant 1.[] fields 1.refund_line_item_adjustment_refund_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this refund line item adjustment refund, prefixed `rliar_`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 1

anyOf variant 1: Amounts withheld from this line's refund, such as a restocking fee..

- Value shape: Array of [RefundLineItemAdjustmentPreviousAttributes](../models/RefundLineItemAdjustmentPreviousAttributes.md#refundlineitemadjustmentpreviousattributes). Amounts withheld from this line's refund, such as a restocking fee. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 2

anyOf variant 2.

- Value shape: null. Amounts withheld from this line's refund, such as a restocking fee. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `adjustment_type` | Optional | string or null | What kind of adjustment this is. Values: `"restocking_fee"`, `"withheld_amount"`, `"refund_adjustment"`, `"tax_adjustment"`. `adjustment_type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1adjustments-variant-1-fields-1adjustment_type). |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount withheld from the line's refund. |
| `applies_to` | Optional | string or null | Which part of the line the adjustment reduces. Values: `"none"`, `"gross"`, `"tax"`. `applies_to`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1adjustments-variant-1-fields-1applies_to). |
| `reason` | Optional | [RefundAdjustmentReasonPreviousAttributes](../models/RefundAdjustmentReasonPreviousAttributes.md#refundadjustmentreasonpreviousattributes) or null | Why the amount was withheld. |
| `refund_line_item_adjustment_id` | Optional | string or null | Unique identifier for this refund line item adjustment, prefixed `rlia_`. `refund_line_item_adjustment_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1adjustments-variant-1-fields-1refund_line_item_adjustment_id). |
| `refunded_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Part of the withheld amount that later refunds have returned. |
| `remaining_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Part of the withheld amount that can still be refunded: `amount_money` less `refunded_money`. |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 1.[] fields 1.adjustment_type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 1.[] fields 1.adjustment_type variant 1

anyOf variant 1: What kind of adjustment this is..

- Value shape: string. What kind of adjustment this is. Values: `"restocking_fee"`, `"withheld_amount"`, `"refund_adjustment"`, `"tax_adjustment"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 1.[] fields 1.adjustment_type variant 2

anyOf variant 2.

- Value shape: null. What kind of adjustment this is. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 1.[] fields 1.applies_to

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 1.[] fields 1.applies_to variant 1

anyOf variant 1: Which part of the line the adjustment reduces..

- Value shape: string. Which part of the line the adjustment reduces. Values: `"none"`, `"gross"`, `"tax"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 1.[] fields 1.applies_to variant 2

anyOf variant 2.

- Value shape: null. Which part of the line the adjustment reduces. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 1.[] fields 1.refund_line_item_adjustment_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 1.[] fields 1.refund_line_item_adjustment_id variant 1

anyOf variant 1: Unique identifier for this refund line item adjustment, prefixed `rlia_`..

- Value shape: string. Unique identifier for this refund line item adjustment, prefixed `rlia_`. Unique identifier for this refund line item adjustment, prefixed `rlia_`. Example: `"rlia_01KEZF7C00GA968004EWM2QQBC"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.adjustments variant 1.[] fields 1.refund_line_item_adjustment_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this refund line item adjustment, prefixed `rlia_`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.bundle_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.bundle_id variant 1

anyOf variant 1: ID of the bundle the line was sold from..

- Value shape: string. ID of the bundle the line was sold from. ID of the bundle the line was sold from. Example: `"bun_01KEZF7C00TQ6S76Z6CVQF5SVN"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.bundle_id variant 2

anyOf variant 2.

- Value shape: null. ID of the bundle the line was sold from. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories variant 1

anyOf variant 1: Catalog categories of the item..

- Value shape: Array of [CategoryReferencePreviousAttributes](../models/CategoryReferencePreviousAttributes.md#categoryreferencepreviousattributes). Catalog categories of the item. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories variant 2

anyOf variant 2.

- Value shape: null. Catalog categories of the item. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `category_id` | Optional | string or null | Stable identifier of the category. `category_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1categories-variant-1-fields-1category_id). |
| `handle` | Optional | string or null | Immutable handle of the referenced category. Read the category resource for its current name. `handle`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1categories-variant-1-fields-1handle). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories variant 1.[] fields 1.category_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories variant 1.[] fields 1.category_id variant 1

anyOf variant 1: Stable identifier of the category..

- Value shape: string. Stable identifier of the category. Stable identifier of the category. Example: `"ctg_01KEZF7C001T4WWBPVGWRZD88Q"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories variant 1.[] fields 1.category_id variant 2

anyOf variant 2.

- Value shape: null. Stable identifier of the category. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories variant 1.[] fields 1.handle

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories variant 1.[] fields 1.handle variant 1

anyOf variant 1: Immutable handle of the referenced category. Read the category resource for its current name..

- Value shape: string. Immutable handle of the referenced category. Read the category resource for its current name. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.categories variant 1.[] fields 1.handle variant 2

anyOf variant 2.

- Value shape: null. Immutable handle of the referenced category. Read the category resource for its current name. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1

anyOf variant 1: The part of the refund that applies to each modifier on the line..

- Value shape: Array of [RefundLineItemModifierAllocationPreviousAttributes](../models/RefundLineItemModifierAllocationPreviousAttributes.md#refundlineitemmodifierallocationpreviousattributes). The part of the refund that applies to each modifier on the line. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 2

anyOf variant 2.

- Value shape: null. The part of the refund that applies to each modifier on the line. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allocation_basis` | Optional | string or null | Whether the line item was refunded by quantity or by amount. Values: `"quantity"`, `"amount"`. `allocation_basis`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1allocation_basis). |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Part of the line's refund that applies to this modifier. |
| `modifier_group_name` | Optional | string or null | Name of the modifier group the modifier belongs to. `modifier_group_name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1modifier_group_name). |
| `name` | Optional | string or null | Name of the selected modifier recorded on the order line item. `name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1name). |
| `order_line_item_modifier_id` | Optional | string or null | ID of the modifier on the order line item that this part of the refund applies to. `order_line_item_modifier_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1order_line_item_modifier_id). |
| `quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity). |
| `refund_line_item_modifier_allocation_id` | Optional | string or null | Unique identifier for this modifier's share of the refund, prefixed rlima_. `refund_line_item_modifier_allocation_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1refund_line_item_modifier_allocation_id). |
| `show_on_fulfillment` | Optional | boolean or null | Whether this selection appears in fulfillment details, recorded when selected. `show_on_fulfillment`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1show_on_fulfillment). |
| `show_on_receipt` | Optional | boolean or null | Whether this selection appears on buyer receipts, recorded when selected. `show_on_receipt`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1show_on_receipt). |
| `source_type` | Optional | string or null | Whether the selection is a catalog list modifier or buyer-entered text. Values: `"catalog_modifier"`, `"text"`. `source_type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1source_type). |
| `text_value` | Optional | string or null | Buyer-entered text recorded for a text modifier selection. `text_value`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1modifiers-variant-1-fields-1text_value). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.allocation_basis

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.allocation_basis variant 1

anyOf variant 1: Whether the line item was refunded by quantity or by amount..

- Value shape: string. Whether the line item was refunded by quantity or by amount. Values: `"quantity"`, `"amount"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.allocation_basis variant 2

anyOf variant 2.

- Value shape: null. Whether the line item was refunded by quantity or by amount. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.modifier_group_name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.modifier_group_name variant 1

anyOf variant 1: Name of the modifier group the modifier belongs to..

- Value shape: string. Name of the modifier group the modifier belongs to. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.modifier_group_name variant 2

anyOf variant 2.

- Value shape: null. Name of the modifier group the modifier belongs to. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.name variant 1

anyOf variant 1: Name of the selected modifier recorded on the order line item..

- Value shape: string. Name of the selected modifier recorded on the order line item. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.name variant 2

anyOf variant 2.

- Value shape: null. Name of the selected modifier recorded on the order line item. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.order_line_item_modifier_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.order_line_item_modifier_id variant 1

anyOf variant 1: ID of the modifier on the order line item that this part of the refund applies to..

- Value shape: string. ID of the modifier on the order line item that this part of the refund applies to. ID of the modifier on the order line item that this part of the refund applies to. Example: `"olim_01KEZF7C00YP0WSZGRAD25EB1Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.order_line_item_modifier_id variant 2

anyOf variant 2.

- Value shape: null. ID of the modifier on the order line item that this part of the refund applies to. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.quantity

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.refund_line_item_modifier_allocation_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.refund_line_item_modifier_allocation_id variant 1

anyOf variant 1: Unique identifier for this modifier's share of the refund, prefixed rlima_..

- Value shape: string. Unique identifier for this modifier's share of the refund, prefixed rlima_. Unique identifier for this modifier's share of the refund, prefixed rlima_. Example: `"rlima_01KEZF7C00SRZH0NHAKJB05NEM"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.refund_line_item_modifier_allocation_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this modifier's share of the refund, prefixed rlima_. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.show_on_fulfillment

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.show_on_fulfillment variant 1

anyOf variant 1: Whether this selection appears in fulfillment details, recorded when selected..

- Value shape: boolean. Whether this selection appears in fulfillment details, recorded when selected. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.show_on_fulfillment variant 2

anyOf variant 2.

- Value shape: null. Whether this selection appears in fulfillment details, recorded when selected. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.show_on_receipt

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.show_on_receipt variant 1

anyOf variant 1: Whether this selection appears on buyer receipts, recorded when selected..

- Value shape: boolean. Whether this selection appears on buyer receipts, recorded when selected. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.show_on_receipt variant 2

anyOf variant 2.

- Value shape: null. Whether this selection appears on buyer receipts, recorded when selected. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.source_type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.source_type variant 1

anyOf variant 1: Whether the selection is a catalog list modifier or buyer-entered text..

- Value shape: string. Whether the selection is a catalog list modifier or buyer-entered text. Values: `"catalog_modifier"`, `"text"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.source_type variant 2

anyOf variant 2.

- Value shape: null. Whether the selection is a catalog list modifier or buyer-entered text. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.text_value

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.text_value variant 1

anyOf variant 1: Buyer-entered text recorded for a text modifier selection..

- Value shape: string. Buyer-entered text recorded for a text modifier selection. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.modifiers variant 1.[] fields 1.text_value variant 2

anyOf variant 2.

- Value shape: null. Buyer-entered text recorded for a text modifier selection. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.order_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.order_id variant 1

anyOf variant 1: ID of the order that owns the refunded line item..

- Value shape: string. ID of the order that owns the refunded line item. ID of the order that owns the refunded line item. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order that owns the refunded line item. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.order_line_item_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.order_line_item_id variant 1

anyOf variant 1: ID of the order line item this allocation refunded..

- Value shape: string. ID of the order line item this allocation refunded. ID of the order line item this allocation refunded. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.order_line_item_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order line item this allocation refunded. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.product_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.product_id variant 1

anyOf variant 1: ID of the catalog product the line was sold from..

- Value shape: string. ID of the catalog product the line was sold from. ID of the catalog product the line was sold from. Example: `"prod_01KEZF7C00BVSHCNWVH528HB66"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.product_id variant 2

anyOf variant 2.

- Value shape: null. ID of the catalog product the line was sold from. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.quantity

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1line_items-variant-1-fields-1quantity).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1

anyOf variant 1: Variant options selected for the item, such as size and color..

- Value shape: Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes). Variant options selected for the item, such as size and color. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 2

anyOf variant 2.

- Value shape: null. Variant options selected for the item, such as size and color. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `option_id` | Optional | string or null | Identifier of the selected product option. `option_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1option_id). |
| `option_name` | Optional | string or null | Name of the selected product option. `option_name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1option_name). |
| `option_value_id` | Optional | string or null | Identifier of the selected option value. `option_value_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1option_value_id). |
| `value` | Optional | string or null | Selected value of the product option. `value`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1value). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.option_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.option_id variant 1

anyOf variant 1: Identifier of the selected product option..

- Value shape: string. Identifier of the selected product option. Identifier of the selected product option. Example: `"opt_01KEZF7C008R5Q9BG9B4B4KQH8"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.option_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the selected product option. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.option_name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.option_name variant 1

anyOf variant 1: Name of the selected product option..

- Value shape: string. Name of the selected product option. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.option_name variant 2

anyOf variant 2.

- Value shape: null. Name of the selected product option. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.option_value_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.option_value_id variant 1

anyOf variant 1: Identifier of the selected option value..

- Value shape: string. Identifier of the selected option value. Identifier of the selected option value. Example: `"optv_01KEZF7C0078SVZ1T7PVRXQK7F"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.option_value_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the selected option value. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.value

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.value variant 1

anyOf variant 1: Selected value of the product option..

- Value shape: string. Selected value of the product option. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1.value variant 2

anyOf variant 2.

- Value shape: null. Selected value of the product option. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.sku

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.sku variant 1

anyOf variant 1: SKU of the item as sold..

- Value shape: string. SKU of the item as sold. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.sku variant 2

anyOf variant 2.

- Value shape: null. SKU of the item as sold. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.source_type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.source_type variant 1

anyOf variant 1: Whether the line was sold as a catalog `variant` or a `bundle`..

- Value shape: string. Whether the line was sold as a catalog `variant` or a `bundle`. Values: `"variant"`, `"bundle"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.source_type variant 2

anyOf variant 2.

- Value shape: null. Whether the line was sold as a catalog `variant` or a `bundle`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1

anyOf variant 1: Tax reversed for each jurisdiction on this line..

- Value shape: Array of [RefundTaxBreakdownRefundPreviousAttributes](../models/RefundTaxBreakdownRefundPreviousAttributes.md#refundtaxbreakdownrefundpreviousattributes). Tax reversed for each jurisdiction on this line. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 2

anyOf variant 2.

- Value shape: null. Tax reversed for each jurisdiction on this line. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `order_charge_id` | Optional | string or null | ID of the order charge whose tax this reverses. Present only in the refund's top-level `tax_breakdown_refunds`. `order_charge_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1tax_breakdown_refunds-variant-1-fields-1order_charge_id). |
| `order_id` | Optional | string or null | ID of the order that owns this tax breakdown and its line item or charge, when present. `order_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1tax_breakdown_refunds-variant-1-fields-1order_id). |
| `tax_breakdown_id` | Optional | string or null | ID of the tax breakdown (one jurisdiction's tax) this entry reverses. `tax_breakdown_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1tax_breakdown_refunds-variant-1-fields-1tax_breakdown_id). |
| `tax_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Tax reversed for this breakdown. |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1.order_charge_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1.order_charge_id variant 1

anyOf variant 1: ID of the order charge whose tax this reverses. Present only in the refund's top-level `tax_breakdown_refunds`..

- Value shape: string. ID of the order charge whose tax this reverses. Present only in the refund's top-level `tax_breakdown_refunds`. ID of the order charge whose tax this reverses. Present only in the refund's top-level `tax_breakdown_refunds`. Example: `"och_01KEZF7C00XX8AKACP0GHKFWWT"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1.order_charge_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order charge whose tax this reverses. Present only in the refund's top-level `tax_breakdown_refunds`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1.order_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1.order_id variant 1

anyOf variant 1: ID of the order that owns this tax breakdown and its line item or charge, when present..

- Value shape: string. ID of the order that owns this tax breakdown and its line item or charge, when present. ID of the order that owns this tax breakdown and its line item or charge, when present. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order that owns this tax breakdown and its line item or charge, when present. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1.tax_breakdown_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1.tax_breakdown_id variant 1

anyOf variant 1: ID of the tax breakdown (one jurisdiction's tax) this entry reverses..

- Value shape: string. ID of the tax breakdown (one jurisdiction's tax) this entry reverses. ID of the tax breakdown (one jurisdiction's tax) this entry reverses. Example: `"txb_01KEZF7C00SHMN8QWCA8PT1HSB"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1.tax_breakdown_id variant 2

anyOf variant 2.

- Value shape: null. ID of the tax breakdown (one jurisdiction's tax) this entry reverses. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_refund_mode

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_refund_mode variant 1

anyOf variant 1: Whether Flint calculated the tax refunded (`automatic`) or you set it (`explicit`)..

- Value shape: string. Whether Flint calculated the tax refunded (`automatic`) or you set it (`explicit`). Values: `"automatic"`, `"explicit"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_refund_mode variant 2

anyOf variant 2.

- Value shape: null. Whether Flint calculated the tax refunded (`automatic`) or you set it (`explicit`). 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.variant_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.variant_id variant 1

anyOf variant 1: ID of the catalog variant the line was sold from..

- Value shape: string. ID of the catalog variant the line was sold from. ID of the catalog variant the line was sold from. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.variant_id variant 2

anyOf variant 2.

- Value shape: null. ID of the catalog variant the line was sold from. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order

The order summary for `order_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `closed_at` | Conditional | string or null | When the order last closed. Present exactly when status is closed. `closed_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1closed_at). |
| `closed_reason` | Conditional | string or null | Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values. Values: `"invoice_voided"`, `"paid"`, `"closed_by_merchant"`, `"checkout_expired"`, `"written_off"`, `"superseded"`, `"return_resolution_canceled"`, `"other"`. `closed_reason`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1closed_reason). |
| `created_at` | Conditional | string or null | When the order was created, in RFC3339 format. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1created_at). |
| `customer_id` | Conditional | string or null | Customer associated with the order, when one is set. `customer_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1customer_id). |
| `deferred_promotions` | Conditional | Array of [DeferredPromotionPreviousAttributes](../models/DeferredPromotionPreviousAttributes.md#deferredpromotionpreviousattributes) or null | Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred. `deferred_promotions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1deferred_promotions). |
| `fulfillment_status` | Conditional | string or null | Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required. Values: `"not_fulfilled"`, `"partially_fulfilled"`, `"fulfilled"`, `"canceled"`, `"not_applicable"`, `"closed"`. `fulfillment_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1fulfillment_status). |
| `governing_delivery_selection_id` | Conditional | string or null | ID of the delivery selection that governs this order. Null when no selection governs the order. `governing_delivery_selection_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1governing_delivery_selection_id). |
| `is_on_payment_terms` | Conditional | boolean or null | Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off. `is_on_payment_terms`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1is_on_payment_terms). |
| `order_id` | Conditional | string or null | Stable identifier of the expanded order. `order_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1order_id). |
| `order_number` | Conditional | string or null | Human-readable order number for receipts and merchant reference. `order_number`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1order_number). |
| `paid_at` | Conditional | string or null | When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid. `paid_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1paid_at). |
| `payment_intent_ids` | Conditional | Array of string or null | Payment intents associated with the order. `payment_intent_ids`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1payment_intent_ids). |
| `payment_status` | Conditional | string or null | Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount. Values: `"unpaid"`, `"partially_paid"`, `"paid"`. `payment_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1payment_status). |
| `placed_on_account_at` | Conditional | string or null | When the buyer placed this order on account at checkout. Null when it was not placed on account. `placed_on_account_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1placed_on_account_at). |
| `pricing_amounts` | Conditional | [PricingAmountsPreviousAttributes](../models/PricingAmountsPreviousAttributes.md#pricingamountspreviousattributes) or null | Order totals before accounting for collected payments and refunds. |
| `refund_status` | Conditional | string or null | Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count. Values: `"none"`, `"partially_refunded"`, `"refunded"`. `refund_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1refund_status). |
| `settlement_amounts` | Conditional | [OrderSettlementAmountsPreviousAttributes](../models/OrderSettlementAmountsPreviousAttributes.md#ordersettlementamountspreviousattributes) or null | Payments, refunds, credits, and amounts still owed for the order. |
| `status` | Conditional | string or null | Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order. Values: `"open"`, `"closed"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1status). |
| `updated_at` | Conditional | string or null | When the order was last updated, in RFC3339 format. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1updated_at). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1

anyOf BuyerExpandedOrderSummaryPreviousAttributes.

- Optional: `closed_at`, `closed_reason`, `created_at`, `customer_id`, `deferred_promotions`, `fulfillment_status`, `governing_delivery_selection_id`, `is_on_payment_terms`, `order_id`, `order_number`, `paid_at`, `payment_intent_ids`, `payment_status`, `placed_on_account_at`, `pricing_amounts`, `refund_status`, `settlement_amounts`, `status`, `updated_at`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 2

anyOf variant 2.

- Undeclared: `closed_at`, `closed_reason`, `created_at`, `customer_id`, `deferred_promotions`, `fulfillment_status`, `governing_delivery_selection_id`, `is_on_payment_terms`, `order_id`, `order_number`, `paid_at`, `payment_intent_ids`, `payment_status`, `placed_on_account_at`, `pricing_amounts`, `refund_status`, `settlement_amounts`, `status`, `updated_at`.
- Value shape: null. The order summary for `order_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.closed_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.closed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1closed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.closed_reason

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.closed_reason](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1closed_reason).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.created_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1created_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.customer_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.customer_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1customer_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.deferred_promotions

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.deferred_promotions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1deferred_promotions).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.fulfillment_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.fulfillment_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1fulfillment_status).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.governing_delivery_selection_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.governing_delivery_selection_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1governing_delivery_selection_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.is_on_payment_terms

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.is_on_payment_terms](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1is_on_payment_terms).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.order_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.order_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1order_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.order_number

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.order_number](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1order_number).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.paid_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.paid_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1paid_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.payment_intent_ids

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.payment_intent_ids](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1payment_intent_ids).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.payment_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.payment_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1payment_status).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.placed_on_account_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.placed_on_account_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1placed_on_account_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.refund_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.refund_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1refund_status).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1status).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.order variant 1.updated_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesorder-variant-1updated_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order_edit_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order_edit_id variant 1

anyOf variant 1: ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit..

- Value shape: string. ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit. ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit. Example: `"oed_01KEZF7C00A6BQ4TBGWFDJ944A"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order_edit_id variant 2

anyOf variant 2.

- Value shape: null. ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order_id variant 1

anyOf variant 1: ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund..

- Value shape: string. ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund. ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.origin

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.origin variant 1

anyOf variant 1: `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside Flint on a payment Flint created..

- Value shape: string. `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside Flint on a payment Flint created. Values: `"flint"`, `"provider_dashboard"`, `"imported"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.origin variant 2

anyOf variant 2.

- Value shape: null. `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside Flint on a payment Flint created. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent

The payment summary for `payment_intent_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The amount requested from the buyer, including any tip_money. Capturing doesn't change it: after a partial capture it still shows the requested amount, and captured_money shows what was collected. On a standalone payment intent, PATCH can change it only before the first confirmation attempt. An amount_money or tip_money change that leaves too little for stored splits returns LIMIT_EXCEEDED at the changed field with minimum_money. |
| `capture_method` | Conditional | string or null | When money is collected. Defaults to automatic. Values: `"automatic"`, `"manual"`. `capture_method`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1capture_method). |
| `created_at` | Conditional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `customer_id` | Conditional | string or null | Customer linked to this payment intent. `customer_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1customer_id). |
| `dispute_status` | Conditional | string or null | Dispute state of this payment. none means no dispute or inquiry is open or recorded. The inquiry_ values track an issuer inquiry or early warning that isn't a chargeback. Read the dispute with GET /v1/disputes for its deadline and evidence. Values: [10 declared values](#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_intent-dispute_status-values). `dispute_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1dispute_status). |
| `order_id` | Conditional | string or null | Order this payment intent belongs to. Create it through the order and confirm it with POST /v1/orders/{order_id}/pay. Capture and cancel use POST /v1/payment-intents/{payment_intent_id}/capture or /cancel for every payment intent. Order-owned intents accept PATCH for metadata and external_reference_id. `order_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1order_id). |
| `payment_intent_id` | Conditional | string or null | Flint payment intent ID. `payment_intent_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1payment_intent_id). |
| `payment_source` | Conditional | [PaymentSourceSummaryPreviousAttributes](../models/PaymentSourceSummaryPreviousAttributes.md#paymentsourcesummarypreviousattributes) or null | Summary of the card or bank account used for the payment. Absent until a payment source is attached. |
| `refund_status` | Conditional | string or null | How much of captured_money has been refunded to the original payment method, based on refunded_money. Values: `"none"`, `"partially_refunded"`, `"refunded"`. `refund_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1refund_status). |
| `status` | Conditional | string or null | Lifecycle status. requires_payment_method covers both a new payment intent and one whose last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are final. Refunds and disputes never change status. Values: `"requires_payment_method"`, `"requires_confirmation"`, `"requires_action"`, `"processing"`, `"requires_capture"`, `"canceled"`, `"succeeded"`, `"expired"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1status). |
| `updated_at` | Conditional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `version` | Conditional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version). |

#### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent dispute_status values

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

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 1

anyOf BuyerExpandedPaymentIntentSummaryPreviousAttributes.

- Optional: `amount_money`, `capture_method`, `created_at`, `customer_id`, `dispute_status`, `order_id`, `payment_intent_id`, `payment_source`, `refund_status`, `status`, `updated_at`, `version`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 2

anyOf variant 2.

- Undeclared: `amount_money`, `capture_method`, `created_at`, `customer_id`, `dispute_status`, `order_id`, `payment_intent_id`, `payment_source`, `refund_status`, `status`, `updated_at`, `version`.
- Value shape: null. The payment summary for `payment_intent_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 1.capture_method

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.capture_method](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1capture_method).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 1.customer_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.customer_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1customer_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 1.dispute_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.dispute_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1dispute_status).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 1.order_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.order_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1order_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 1.payment_intent_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.payment_intent_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1payment_intent_id).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 1.refund_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.refund_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1refund_status).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 1.status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents variant 1.[] fields 1.status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents-variant-1-fields-1status).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent variant 1.version

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent_id variant 1

anyOf variant 1: ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through..

- Value shape: string. ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through. ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through. Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent_id variant 2

anyOf variant 2.

- Value shape: null. ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1

anyOf variant 1: The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit..

- Value shape: Array of [BuyerPaymentRefundPreviousAttributes](../models/BuyerPaymentRefundPreviousAttributes.md#buyerpaymentrefundpreviousattributes). The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 2

anyOf variant 2.

- Value shape: null. The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount refunded through this payment, including `refunded_tip_money`. |
| `failure_reason` | Optional | string or null | Why a refund failed or a payment refund was canceled. Check the remaining refundable amount before retrying a failed or canceled refund. An active dispute blocks refunds on its payment. If the buyer won, their bank returned the disputed money. A payment_returned refund that failed with refund_abandoned can't be retried through Flint: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed. Values: [13 declared values](BuyerPaymentRefundInput.md#buyerpaymentrefundinput-failure_reason-values). `failure_reason`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_refunds-variant-1-fields-1failure_reason). |
| `payment_intent` | Optional | [BuyerExpandedPaymentIntentSummaryPreviousAttributes](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributes.md#buyerexpandedpaymentintentsummarypreviousattributes) or null | The payment summary for `payment_intent_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. `payment_intent`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_intent). |
| `payment_intent_id` | Optional | string or null | The payment this part of the refund returned money through. `payment_intent_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_refunds-variant-1-fields-1payment_intent_id). |
| `refunded_platform_fee_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The platform fee this payment refund returns to you, present when the payment carries a collected platform fee: its share when the refund was created with refund_platform_fee true, 0 when the partner app keeps the fee. Flint returns it once this payment refund succeeds. If this payment refund then fails, Flint doesn't take the returned fee back. See Platform fees. |
| `refunded_tip_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Share of `amount_money` that refunds tips. |
| `status` | Optional | string or null | Status of this payment refund or tender allocation. A succeeded refund can still fail after a bank rejection. Parent status transitions send refund.succeeded, refund.partially_succeeded, or refund.failed; other public changes send refund.updated. Values: `"pending"`, `"requires_action"`, `"succeeded"`, `"failed"`, `"canceled"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_refunds-variant-1-fields-1status). |
| `succeeded_at` | Optional | string or null | When this payment refund's `status` first became `succeeded`, as Flint recorded the processor's outcome. It keeps that time if the part fails and later succeeds again. The refund's `tender_allocations` entry for the same payment has the same value. Present only while `status` is `succeeded`. `succeeded_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_refunds-variant-1-fields-1succeeded_at). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.failure_reason

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.failure_reason variant 1

anyOf variant 1: Why a refund failed or a payment refund was canceled. Check the remaining refundable amount before retrying a failed or canceled refund. An active dispute blocks refunds on its payment. If the buyer won, their bank returned the disputed money. A payment_returned refund that failed with refund_abandoned can't be retried through Flint: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed..

- Value shape: string. Why a refund failed or a payment refund was canceled. Check the remaining refundable amount before retrying a failed or canceled refund. An active dispute blocks refunds on its payment. If the buyer won, their bank returned the disputed money. A payment_returned refund that failed with refund_abandoned can't be retried through Flint: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed. Values: `"expired_or_canceled_card"`, `"lost_or_stolen_card"`, `"insufficient_funds"`, `"insufficient_available_balance"`, `"declined"`, `"merchant_request"`, `"payment_disputed"`, `"already_refunded"`, `"amount_exceeds_refundable"`, `"refund_abandoned"`, `"payment_refund_failed"`, `"payment_refund_not_attempted"`, `"refund_failed"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.failure_reason variant 2

anyOf variant 2.

- Value shape: null. Why a refund failed or a payment refund was canceled. Check the remaining refundable amount before retrying a failed or canceled refund. An active dispute blocks refunds on its payment. If the buyer won, their bank returned the disputed money. A payment_returned refund that failed with refund_abandoned can't be retried through Flint: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.payment_intent

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_intent](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_intent).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.payment_intent_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.payment_intent_id variant 1

anyOf variant 1: The payment this part of the refund returned money through..

- Value shape: string. The payment this part of the refund returned money through. The payment this part of the refund returned money through. Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.payment_intent_id variant 2

anyOf variant 2.

- Value shape: null. The payment this part of the refund returned money through. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.status variant 1

anyOf variant 1: Status of this payment refund or tender allocation. A succeeded refund can still fail after a bank rejection. Parent status transitions send refund.succeeded, refund.partially_succeeded, or refund.failed; other public changes send refund.updated..

- Value shape: string. Status of this payment refund or tender allocation. A succeeded refund can still fail after a bank rejection. Parent status transitions send refund.succeeded, refund.partially_succeeded, or refund.failed; other public changes send refund.updated. Values: `"pending"`, `"requires_action"`, `"succeeded"`, `"failed"`, `"canceled"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.status variant 2

anyOf variant 2.

- Value shape: null. Status of this payment refund or tender allocation. A succeeded refund can still fail after a bank rejection. Parent status transitions send refund.succeeded, refund.partially_succeeded, or refund.failed; other public changes send refund.updated. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.succeeded_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.succeeded_at variant 1

anyOf variant 1: When this payment refund's `status` first became `succeeded`, as Flint recorded the processor's outcome. It keeps that time if the part fails and later succeeds again. The refund's `tender_allocations` entry for the same payment has the same value. Present only while `status` is `succeeded`..

- Value shape: string. When this payment refund's `status` first became `succeeded`, as Flint recorded the processor's outcome. It keeps that time if the part fails and later succeeds again. The refund's `tender_allocations` entry for the same payment has the same value. Present only while `status` is `succeeded`. When this payment refund's `status` first became `succeeded`, as Flint recorded the processor's outcome. It keeps that time if the part fails and later succeeds again. The refund's `tender_allocations` entry for the same payment has the same value. Present only while `status` is `succeeded`. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.succeeded_at variant 2

anyOf variant 2.

- Value shape: null. When this payment refund's `status` first became `succeeded`, as Flint recorded the processor's outcome. It keeps that time if the part fails and later succeeds again. The refund's `tender_allocations` entry for the same payment has the same value. Present only while `status` is `succeeded`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.pending_reason

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.pending_reason variant 1

anyOf variant 1: Why a pending refund is waiting. `null` when the refund has no reported hold or its status is no longer `pending`..

- Value shape: string. Why a pending refund is waiting. `null` when the refund has no reported hold or its status is no longer `pending`. Values: `"manual_review"`, `"awaiting_split_recovery"`, `null`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.pending_reason variant 2

anyOf variant 2.

- Value shape: null. Why a pending refund is waiting. `null` when the refund has no reported hold or its status is no longer `pending`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.processed_by

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.processed_by variant 1

anyOf variant 1: Who moved or is moving the money for this refund. Flint processes refunds through a processor or a gift card; merchant means the merchant returned the money outside Flint and recorded it here. Existing refunds are processed by Flint..

- Value shape: string. Who moved or is moving the money for this refund. Flint processes refunds through a processor or a gift card; merchant means the merchant returned the money outside Flint and recorded it here. Existing refunds are processed by Flint. Values: `"flint"`, `"merchant"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.processed_by variant 2

anyOf variant 2.

- Value shape: null. Who moved or is moving the money for this refund. Flint processes refunds through a processor or a gift card; merchant means the merchant returned the money outside Flint and recorded it here. Existing refunds are processed by Flint. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.reason

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.reason variant 1

anyOf variant 1: `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers..

- Value shape: string. `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers. Values: `"payment_returned"`, `null`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.reason variant 2

anyOf variant 2.

- Value shape: null. `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.reason_message

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.reason_message variant 1

anyOf variant 1: Note explaining the refund, up to 1,024 characters..

- Value shape: string. Note explaining the refund, up to 1,024 characters. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.reason_message variant 2

anyOf variant 2.

- Value shape: null. Note explaining the refund, up to 1,024 characters. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.refund_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.refund_id variant 1

anyOf variant 1: Unique identifier for this refund, prefixed `ref_`..

- Value shape: string. Unique identifier for this refund, prefixed `ref_`. Unique identifier for this refund, prefixed `ref_`. Example: `"ref_01KEZF7C003DTD59WKYHEXYQ1K"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.refund_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this refund, prefixed `ref_`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.refund_reference

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.refund_reference variant 1

anyOf variant 1: The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID..

- Value shape: string. The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID. The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID. minLength: `1`. maxLength: `255`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.refund_reference variant 2

anyOf variant 2.

- Value shape: null. The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.refunded_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.refunded_at variant 1

anyOf variant 1: When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant..

- Value shape: string. When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant. When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.refunded_at variant 2

anyOf variant 2.

- Value shape: null. When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.return_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.return_id variant 1

anyOf variant 1: ID of the return this refund paid out. Present only on refunds issued by a return..

- Value shape: string. ID of the return this refund paid out. Present only on refunds issued by a return. ID of the return this refund paid out. Present only on refunds issued by a return. Example: `"ret_01KEZF7C00PG93650ZKVQNGF7X"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.return_id variant 2

anyOf variant 2.

- Value shape: null. ID of the return this refund paid out. Present only on refunds issued by a return. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.return_resolution_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.return_resolution_id variant 1

anyOf variant 1: ID of the return resolution that issued this refund. Present only on refunds issued by a return..

- Value shape: string. ID of the return resolution that issued this refund. Present only on refunds issued by a return. ID of the return resolution that issued this refund. Present only on refunds issued by a return. Example: `"retres_01KEZF7C00C7RZJN31W9SGMEQ3"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.return_resolution_id variant 2

anyOf variant 2.

- Value shape: null. ID of the return resolution that issued this refund. Present only on refunds issued by a return. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.status variant 1

anyOf variant 1: Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and partially_succeeded can still change when a bank rejects a refund after accepting it. A refund Flint made to return a payment it couldn't accept goes from succeeded back to pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its outcome changes, and refund.updated for other changes..

- Value shape: string. Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and partially_succeeded can still change when a bank rejects a refund after accepting it. A refund Flint made to return a payment it couldn't accept goes from succeeded back to pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its outcome changes, and refund.updated for other changes. Values: `"pending"`, `"succeeded"`, `"partially_succeeded"`, `"failed"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.status variant 2

anyOf variant 2.

- Value shape: null. Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and partially_succeeded can still change when a bank rejects a refund after accepting it. A refund Flint made to return a payment it couldn't accept goes from succeeded back to pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its outcome changes, and refund.updated for other changes. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.succeeded_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.succeeded_at variant 1

anyOf variant 1: When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time..

- Value shape: string. When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time. When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.succeeded_at variant 2

anyOf variant 2.

- Value shape: null. When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tax_breakdown_refunds

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tax_breakdown_refunds variant 1

anyOf variant 1: Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`..

- Value shape: Array of [RefundTaxBreakdownRefundPreviousAttributes](../models/RefundTaxBreakdownRefundPreviousAttributes.md#refundtaxbreakdownrefundpreviousattributes). Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tax_breakdown_refunds variant 2

anyOf variant 2.

- Value shape: null. Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.tax_breakdown_refunds variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1tax_breakdown_refunds-variant-1-fields-1).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1

anyOf variant 1: Every tender the refund drew from, payment or gift card, with its amount, tip share, status, and destination..

- Value shape: Array of [RefundTenderAllocationPreviousAttributes](../models/RefundTenderAllocationPreviousAttributes.md#refundtenderallocationpreviousattributes). Every tender the refund drew from, payment or gift card, with its amount, tip share, status, and destination. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 2

anyOf variant 2.

- Value shape: null. Every tender the refund drew from, payment or gift card, with its amount, tip share, status, and destination. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount of the refund that went to this tender, including `refunded_tip_money`. |
| `destination` | Optional | string or null | Where this allocation is refunded. original returns value to the tender that paid; new_gift_card issues new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions. Values: `"original"`, `"new_gift_card"`. `destination`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1tender_allocations-variant-1-fields-1destination). |
| `destination_cards` | Optional | Array of [RefundGiftCardDestinationPreviousAttributes](../models/RefundGiftCardDestinationPreviousAttributes.md#refundgiftcarddestinationpreviousattributes) or null | The gift cards that received this allocation's value, with the amount each received. Absent when the value went back to a payment. `destination_cards`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1tender_allocations-variant-1-fields-1destination_cards). |
| `failure_reason` | Optional | string or null | Why a refund failed or a payment refund was canceled. Check the remaining refundable amount before retrying a failed or canceled refund. An active dispute blocks refunds on its payment. If the buyer won, their bank returned the disputed money. A payment_returned refund that failed with refund_abandoned can't be retried through Flint: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed. Values: [13 declared values](BuyerPaymentRefundInput.md#buyerpaymentrefundinput-failure_reason-values). `failure_reason`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_refunds-variant-1-fields-1failure_reason). |
| `gift_card_id` | Optional | string or null | The gift card whose redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`. `gift_card_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1tender_allocations-variant-1-fields-1gift_card_id). |
| `gift_card_redemption_id` | Optional | string or null | The gift card redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`. `gift_card_redemption_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1tender_allocations-variant-1-fields-1gift_card_redemption_id). |
| `payment_intent_id` | Optional | string or null | The payment this allocation refunded. Present when `tender_type` is `payment_intent`. `payment_intent_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1tender_allocations-variant-1-fields-1payment_intent_id). |
| `refund_allocation_id` | Optional | string or null | Unique identifier for this tender allocation, prefixed `rta_`. `refund_allocation_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1tender_allocations-variant-1-fields-1refund_allocation_id). |
| `refunded_tip_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Share of this allocation's `amount_money` that refunds tips. |
| `status` | Optional | string or null | Status of this payment refund or tender allocation. A succeeded refund can still fail after a bank rejection. Parent status transitions send refund.succeeded, refund.partially_succeeded, or refund.failed; other public changes send refund.updated. Values: `"pending"`, `"requires_action"`, `"succeeded"`, `"failed"`, `"canceled"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_refunds-variant-1-fields-1status). |
| `succeeded_at` | Optional | string or null | When this tender's `status` first became `succeeded`. Gift card credit and store credit (`destination` `new_gift_card`) succeed when the refund is created. A `payment_intent` tender with `destination` `original` has the same value as its `payment_refunds` entry; store credit has no `payment_refunds` entry. Tax reports use it as `refund_succeeded_at` on the rows for this tender. Present only while `status` is `succeeded`. `succeeded_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1tender_allocations-variant-1-fields-1succeeded_at). |
| `tender_type` | Optional | string or null | Which kind of original tender this allocation refunded. Values: `"payment_intent"`, `"gift_card_redemption"`. `tender_type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1tender_allocations-variant-1-fields-1tender_type). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.destination

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.destination variant 1

anyOf variant 1: Where this allocation is refunded. original returns value to the tender that paid; new_gift_card issues new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions..

- Value shape: string. Where this allocation is refunded. original returns value to the tender that paid; new_gift_card issues new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions. Where this allocation is refunded. original returns value to the tender that paid; new_gift_card issues new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions. Default: `"original"`. Values: `"original"`, `"new_gift_card"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.destination variant 2

anyOf variant 2.

- Value shape: null. Where this allocation is refunded. original returns value to the tender that paid; new_gift_card issues new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.destination_cards

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.destination_cards variant 1

anyOf variant 1: The gift cards that received this allocation's value, with the amount each received. Absent when the value went back to a payment..

- Value shape: Array of [RefundGiftCardDestinationPreviousAttributes](../models/RefundGiftCardDestinationPreviousAttributes.md#refundgiftcarddestinationpreviousattributes). The gift cards that received this allocation's value, with the amount each received. Absent when the value went back to a payment. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.destination_cards variant 2

anyOf variant 2.

- Value shape: null. The gift cards that received this allocation's value, with the amount each received. Absent when the value went back to a payment. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.destination_cards variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount credited to this gift card. |
| `gift_card_id` | Optional | string or null | ID of the gift card that received the value. `gift_card_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1tender_allocations-variant-1-fields-1destination_cards-variant-1-fields-1gift_card_id). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.destination_cards variant 1.[] fields 1.gift_card_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.destination_cards variant 1.[] fields 1.gift_card_id variant 1

anyOf variant 1: ID of the gift card that received the value..

- Value shape: string. ID of the gift card that received the value. ID of the gift card that received the value. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.destination_cards variant 1.[] fields 1.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. ID of the gift card that received the value. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.failure_reason

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.failure_reason](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_refunds-variant-1-fields-1failure_reason).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.gift_card_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.gift_card_id variant 1

anyOf variant 1: The gift card whose redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`..

- Value shape: string. The gift card whose redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`. The gift card whose redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.gift_card_id variant 2

anyOf variant 2.

- Value shape: null. The gift card whose redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.gift_card_redemption_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.gift_card_redemption_id variant 1

anyOf variant 1: The gift card redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`..

- Value shape: string. The gift card redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`. The gift card redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`. Example: `"gcr_01KEZF7C002YD2G2J734RRZTWT"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.gift_card_redemption_id variant 2

anyOf variant 2.

- Value shape: null. The gift card redemption this allocation refunded. Present when `tender_type` is `gift_card_redemption`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.payment_intent_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.payment_intent_id variant 1

anyOf variant 1: The payment this allocation refunded. Present when `tender_type` is `payment_intent`..

- Value shape: string. The payment this allocation refunded. Present when `tender_type` is `payment_intent`. The payment this allocation refunded. Present when `tender_type` is `payment_intent`. Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.payment_intent_id variant 2

anyOf variant 2.

- Value shape: null. The payment this allocation refunded. Present when `tender_type` is `payment_intent`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.refund_allocation_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.refund_allocation_id variant 1

anyOf variant 1: Unique identifier for this tender allocation, prefixed `rta_`..

- Value shape: string. Unique identifier for this tender allocation, prefixed `rta_`. Unique identifier for this tender allocation, prefixed `rta_`. Example: `"rta_01KEZF7C00KQJTFKK6C47RSMB8"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.refund_allocation_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this tender allocation, prefixed `rta_`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.payment_refunds variant 1.[] fields 1.status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1payment_refunds-variant-1-fields-1status).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.succeeded_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.succeeded_at variant 1

anyOf variant 1: When this tender's `status` first became `succeeded`. Gift card credit and store credit (`destination` `new_gift_card`) succeed when the refund is created. A `payment_intent` tender with `destination` `original` has the same value as its `payment_refunds` entry; store credit has no `payment_refunds` entry. Tax reports use it as `refund_succeeded_at` on the rows for this tender. Present only while `status` is `succeeded`..

- Value shape: string. When this tender's `status` first became `succeeded`. Gift card credit and store credit (`destination` `new_gift_card`) succeed when the refund is created. A `payment_intent` tender with `destination` `original` has the same value as its `payment_refunds` entry; store credit has no `payment_refunds` entry. Tax reports use it as `refund_succeeded_at` on the rows for this tender. Present only while `status` is `succeeded`. When this tender's `status` first became `succeeded`. Gift card credit and store credit (`destination` `new_gift_card`) succeed when the refund is created. A `payment_intent` tender with `destination` `original` has the same value as its `payment_refunds` entry; store credit has no `payment_refunds` entry. Tax reports use it as `refund_succeeded_at` on the rows for this tender. Present only while `status` is `succeeded`. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.succeeded_at variant 2

anyOf variant 2.

- Value shape: null. When this tender's `status` first became `succeeded`. Gift card credit and store credit (`destination` `new_gift_card`) succeed when the refund is created. A `payment_intent` tender with `destination` `original` has the same value as its `payment_refunds` entry; store credit has no `payment_refunds` entry. Tax reports use it as `refund_succeeded_at` on the rows for this tender. Present only while `status` is `succeeded`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.tender_type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.tender_type variant 1

anyOf variant 1: Which kind of original tender this allocation refunded..

- Value shape: string. Which kind of original tender this allocation refunded. Values: `"payment_intent"`, `"gift_card_redemption"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.tender_allocations variant 1.[] fields 1.tender_type variant 2

anyOf variant 2.

- Value shape: null. Which kind of original tender this allocation refunded. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.version

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.shop_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.shop_id variant 1

anyOf variant 1: ID of the shop that started checkout..

- Value shape: string. ID of the shop that started checkout. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.shop_id variant 2

anyOf variant 2.

- Value shape: null. ID of the shop that started checkout. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.status

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.status variant 1

anyOf variant 1: Where the session is in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a session that is not open ended..

- Value shape: string. Where the session is in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a session that is not open ended. Values: `"open"`, `"paid"`, `"partially_paid"`, `"expired"`, `"closed"`, `"invalidated"`, `"placed"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. Where the session is in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a session that is not open ended. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_ids

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_ids variant 1

anyOf variant 1: IDs of subscriptions created by this session. Empty until provisioning finishes and for sessions paid before Flint recorded this link. This list can change without a session event or version change. Subscribe to subscription.created for new links..

- Value shape: Array of string. IDs of subscriptions created by this session. Empty until provisioning finishes and for sessions paid before Flint recorded this link. This list can change without a session event or version change. Subscribe to subscription.created for new links. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of subscriptions created by this session. Empty until provisioning finishes and for sessions paid before Flint recorded this link. This list can change without a session event or version change. Subscribe to subscription.created for new links. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_plan_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_plan_id variant 1

anyOf variant 1: ID of the subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for other types..

- Value shape: string. ID of the subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for other types. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_plan_id variant 2

anyOf variant 2.

- Value shape: null. ID of the subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for other types. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms

Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order was created, so later plan changes do not alter them. Absent when the checkout starts no subscription.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_interval` | Conditional | string or null | Unit of the billing period this checkout currently charges on. It starts as the interval chosen when the checkout session was created, or the plan's default when none was chosen, and changes when the buyer picks another option. Read with `billing_interval_count`. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`. `billing_interval`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1billing_interval). |
| `billing_interval_count` | Conditional | integer or null | Number of billing intervals between recurring charges. `billing_interval_count`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1billing_interval_count). |
| `billing_interval_options` | Conditional | Array of [SubscriptionIntervalOptionPreviousAttributes](../models/SubscriptionIntervalOptionPreviousAttributes.md#subscriptionintervaloptionpreviousattributes) or null | Billing intervals the buyer can choose from, frozen from the plan when the session was created. `billing_interval_options`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1billing_interval_options). |
| `contract_term_months` | Conditional | integer or null | The term agreed with the buyer, in months, when configured. Flint records it on the subscription and does not stop the buyer from canceling earlier. `contract_term_months`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1contract_term_months). |
| `deliveries_per_period` | Conditional | integer or null | Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of lines that ship are per delivery. `deliveries_per_period`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1deliveries_per_period). |
| `delivery_interval` | Conditional | string or null | Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is made per billing period. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`, `null`. `delivery_interval`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1delivery_interval). |
| `delivery_interval_count` | Conditional | integer or null | Number of delivery intervals between deliveries. Null when no separate delivery cadence is set. `delivery_interval_count`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1delivery_interval_count). |
| `delivery_required` | Conditional | boolean or null | Whether any line in the subscription plan's frozen checkout terms requires delivery. Available before delivery selection. One-time order lines do not affect this value. `delivery_required`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1delivery_required). |
| `early_termination_fee_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The fee agreed for canceling before the recorded term ends, when configured. Flint records it on the subscription but never charges it. |
| `end_after` | Conditional | [SubscriptionEndAfterCyclesPreviousAttributes](../models/SubscriptionEndAfterCyclesPreviousAttributes.md#subscriptionendaftercyclespreviousattributes) or null | The automatic end condition frozen with the order. Omitted for subscriptions with no automatic end. |
| `gift_recipient` | Conditional | [SubscriptionGiftRecipientPreviousAttributes](../models/SubscriptionGiftRecipientPreviousAttributes.md#subscriptiongiftrecipientpreviousattributes) or null | Who receives the gift. The subscription this checkout starts gets it, and the buyer stays the purchaser. Null when the buyer hasn't named one. `gift_recipient`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient). |
| `gifts_enabled` | Conditional | boolean or null | Whether the buyer can name a gift recipient, frozen from the plan's gifts_enabled when the session was created. `gifts_enabled`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gifts_enabled). |
| `line_items` | Conditional | Array of object or null | Identified frozen plan lines with buyer quantity permissions and bounds. `line_items`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items). |
| `plan_name` | Conditional | string or null | Plan name shown to the buyer. `plan_name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1plan_name). |
| `recurring_price_phases` | Conditional | Array of [CheckoutSubscriptionPricePhasePreviousAttributes](../models/CheckoutSubscriptionPricePhasePreviousAttributes.md#checkoutsubscriptionpricephasepreviousattributes) or null | Ordered recurring merchandise prices from the first paid billing period, after any trial, with frozen signup promotions applied. Each finite phase is followed by the next phase; the final phase has a null billing_period_count. The subscription’s end_after condition can end any phase. Tax and shipping are additional. Always contains at least one phase. `recurring_price_phases`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1recurring_price_phases). |
| `recurring_shipping` | Conditional | [CheckoutSubscriptionRecurringShippingPreviousAttributes](../models/CheckoutSubscriptionRecurringShippingPreviousAttributes.md#checkoutsubscriptionrecurringshippingpreviousattributes) or null | Shipping that renews with each charge, for the delivery method the buyer chose. Omitted when no delivery method applies to the plan's lines. |
| `recurring_total_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Charge for one billing period before tax and shipping, including prepaid deliveries and modifiers. |
| `setup_fee_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | One-time fee charged with the first payment, when the plan has one. |
| `subscription_plan_id` | Conditional | string or null | Flint subscription plan ID the terms come from. `subscription_plan_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1subscription_plan_id). |
| `trial_period_days` | Conditional | integer or null | Days before the first recurring charge, when the plan has a trial. `trial_period_days`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1trial_period_days). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1

anyOf CheckoutSubscriptionTermsPreviousAttributes.

- Optional: `billing_interval`, `billing_interval_count`, `billing_interval_options`, `contract_term_months`, `deliveries_per_period`, `delivery_interval`, `delivery_interval_count`, `delivery_required`, `early_termination_fee_money`, `end_after`, `gift_recipient`, `gifts_enabled`, `line_items`, `plan_name`, `recurring_price_phases`, `recurring_shipping`, `recurring_total_money`, `setup_fee_money`, `subscription_plan_id`, `trial_period_days`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 2

anyOf variant 2.

- Undeclared: `billing_interval`, `billing_interval_count`, `billing_interval_options`, `contract_term_months`, `deliveries_per_period`, `delivery_interval`, `delivery_interval_count`, `delivery_required`, `early_termination_fee_money`, `end_after`, `gift_recipient`, `gifts_enabled`, `line_items`, `plan_name`, `recurring_price_phases`, `recurring_shipping`, `recurring_total_money`, `setup_fee_money`, `subscription_plan_id`, `trial_period_days`.
- Value shape: null. Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order was created, so later plan changes do not alter them. Absent when the checkout starts no subscription. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval variant 1

anyOf variant 1: Unit of the billing period this checkout currently charges on. It starts as the interval chosen when the checkout session was created, or the plan's default when none was chosen, and changes when the buyer picks another option. Read with `billing_interval_count`..

- Value shape: string. Unit of the billing period this checkout currently charges on. It starts as the interval chosen when the checkout session was created, or the plan's default when none was chosen, and changes when the buyer picks another option. Read with `billing_interval_count`. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval variant 2

anyOf variant 2.

- Value shape: null. Unit of the billing period this checkout currently charges on. It starts as the interval chosen when the checkout session was created, or the plan's default when none was chosen, and changes when the buyer picks another option. Read with `billing_interval_count`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval_count

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval_count variant 1

anyOf variant 1: Number of billing intervals between recurring charges..

- Value shape: integer. Number of billing intervals between recurring charges. Number of billing intervals between recurring charges. Format: `int32`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval_count variant 2

anyOf variant 2.

- Value shape: null. Number of billing intervals between recurring charges. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval_options

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval_options variant 1

anyOf variant 1: Billing intervals the buyer can choose from, frozen from the plan when the session was created..

- Value shape: Array of [SubscriptionIntervalOptionPreviousAttributes](../models/SubscriptionIntervalOptionPreviousAttributes.md#subscriptionintervaloptionpreviousattributes). Billing intervals the buyer can choose from, frozen from the plan when the session was created. Billing intervals the buyer can choose from, frozen from the plan when the session was created. minItems: `1`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval_options variant 2

anyOf variant 2.

- Value shape: null. Billing intervals the buyer can choose from, frozen from the plan when the session was created. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.contract_term_months

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.contract_term_months variant 1

anyOf variant 1: The term agreed with the buyer, in months, when configured. Flint records it on the subscription and does not stop the buyer from canceling earlier..

- Value shape: integer. The term agreed with the buyer, in months, when configured. Flint records it on the subscription and does not stop the buyer from canceling earlier. The term agreed with the buyer, in months, when configured. Flint records it on the subscription and does not stop the buyer from canceling earlier. Format: `int32`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.contract_term_months variant 2

anyOf variant 2.

- Value shape: null. The term agreed with the buyer, in months, when configured. Flint records it on the subscription and does not stop the buyer from canceling earlier. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.deliveries_per_period

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.deliveries_per_period variant 1

anyOf variant 1: Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of lines that ship are per delivery..

- Value shape: integer. Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of lines that ship are per delivery. Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of lines that ship are per delivery. Format: `int32`. minimum: `1`. maximum: `24`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.deliveries_per_period variant 2

anyOf variant 2.

- Value shape: null. Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of lines that ship are per delivery. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_interval

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_interval variant 1

anyOf variant 1: Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is made per billing period..

- Value shape: string. Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is made per billing period. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`, `null`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_interval variant 2

anyOf variant 2.

- Value shape: null. Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is made per billing period. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_interval_count

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_interval_count variant 1

anyOf variant 1: Number of delivery intervals between deliveries. Null when no separate delivery cadence is set..

- Value shape: integer. Number of delivery intervals between deliveries. Null when no separate delivery cadence is set. Number of delivery intervals between deliveries. Null when no separate delivery cadence is set. Format: `int32`. minimum: `1`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_interval_count variant 2

anyOf variant 2.

- Value shape: null. Number of delivery intervals between deliveries. Null when no separate delivery cadence is set. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_required

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_required variant 1

anyOf variant 1: Whether any line in the subscription plan's frozen checkout terms requires delivery. Available before delivery selection. One-time order lines do not affect this value..

- Value shape: boolean. Whether any line in the subscription plan's frozen checkout terms requires delivery. Available before delivery selection. One-time order lines do not affect this value. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_required variant 2

anyOf variant 2.

- Value shape: null. Whether any line in the subscription plan's frozen checkout terms requires delivery. Available before delivery selection. One-time order lines do not affect this value. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient

Who receives the gift. The subscription this checkout starts gets it, and the buyer stays the purchaser. Null when the buyer hasn't named one.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `email` | Conditional | string or null | The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email. `email`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient-variant-1email). |
| `message` | Conditional | string or null | A note from the purchaser, shown in the recipient's gift notice. Up to 200 characters. Null when there is no note. `message`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient-variant-1message). |
| `name` | Conditional | string or null | The recipient's name, shown in their gift emails. Null when no name was given. `name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient-variant-1name). |
| `sender_name` | Conditional | string or null | Name to show as the sender in gift emails, when provided. `sender_name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient-variant-1sender_name). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1

anyOf SubscriptionGiftRecipientPreviousAttributes.

- Optional: `email`, `message`, `name`, `sender_name`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 2

anyOf variant 2.

- Undeclared: `email`, `message`, `name`, `sender_name`.
- Value shape: null. Who receives the gift. The subscription this checkout starts gets it, and the buyer stays the purchaser. Null when the buyer hasn't named one. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.email

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.email variant 1

anyOf variant 1: The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email..

- Value shape: string. The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email. The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email. Format: `email`. Example: `"buyer@example.com"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.email variant 2

anyOf variant 2.

- Value shape: null. The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.message

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.message variant 1

anyOf variant 1: A note from the purchaser, shown in the recipient's gift notice. Up to 200 characters. Null when there is no note..

- Value shape: string. A note from the purchaser, shown in the recipient's gift notice. Up to 200 characters. Null when there is no note. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.message variant 2

anyOf variant 2.

- Value shape: null. A note from the purchaser, shown in the recipient's gift notice. Up to 200 characters. Null when there is no note. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.name variant 1

anyOf variant 1: The recipient's name, shown in their gift emails. Null when no name was given..

- Value shape: string. The recipient's name, shown in their gift emails. Null when no name was given. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.name variant 2

anyOf variant 2.

- Value shape: null. The recipient's name, shown in their gift emails. Null when no name was given. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.sender_name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.sender_name variant 1

anyOf variant 1: Name to show as the sender in gift emails, when provided..

- Value shape: string. Name to show as the sender in gift emails, when provided. Name to show as the sender in gift emails, when provided. maxLength: `255`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.sender_name variant 2

anyOf variant 2.

- Value shape: null. Name to show as the sender in gift emails, when provided. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gifts_enabled

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gifts_enabled variant 1

anyOf variant 1: Whether the buyer can name a gift recipient, frozen from the plan's gifts_enabled when the session was created..

- Value shape: boolean. Whether the buyer can name a gift recipient, frozen from the plan's gifts_enabled when the session was created. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gifts_enabled variant 2

anyOf variant 2.

- Value shape: null. Whether the buyer can name a gift recipient, frozen from the plan's gifts_enabled when the session was created. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1

anyOf variant 1: Identified frozen plan lines with buyer quantity permissions and bounds..

- Value shape: Array of object. Identified frozen plan lines with buyer quantity permissions and bounds. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 2

anyOf variant 2.

- Value shape: null. Identified frozen plan lines with buyer quantity permissions and bounds. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allow_quantity_adjustment` | Optional | boolean or null | Whether the buyer may adjust this line quantity. `allow_quantity_adjustment`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1allow_quantity_adjustment). |
| `max_quantity` | Optional | integer or null | Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional quantities are not supported. `max_quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1max_quantity). |
| `min_quantity` | Optional | integer or null | Minimum buyer quantity, defaulting to 1. Whole-number quantity; fractional quantities are not supported. `min_quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1min_quantity). |
| `name` | Optional | string or null | The captured line name. `name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1name). |
| `quantity` | Optional | integer or null | The line quantity is the seat count. Nothing multiplies it. Whole-number quantity; fractional quantities are not supported. `quantity`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1quantity). |
| `subscription_plan_line_item_id` | Optional | string or null | The plan line whose terms were captured. Absent when an older snapshot did not record its plan line ID. `subscription_plan_line_item_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1line_items-variant-1-fields-1subscription_plan_line_item_id). |
| `unit_price_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The captured unit price. |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.allow_quantity_adjustment

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.allow_quantity_adjustment variant 1

anyOf variant 1: Whether the buyer may adjust this line quantity..

- Value shape: boolean. Whether the buyer may adjust this line quantity. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.allow_quantity_adjustment variant 2

anyOf variant 2.

- Value shape: null. Whether the buyer may adjust this line quantity. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.max_quantity

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.max_quantity variant 1

anyOf variant 1: Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional quantities are not supported..

- Value shape: integer. Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional quantities are not supported. Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional quantities are not supported. Format: `int32`. minimum: `1`. maximum: `9999`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.max_quantity variant 2

anyOf variant 2.

- Value shape: null. Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional quantities are not supported. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.min_quantity

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.min_quantity variant 1

anyOf variant 1: Minimum buyer quantity, defaulting to 1. Whole-number quantity; fractional quantities are not supported..

- Value shape: integer. Minimum buyer quantity, defaulting to 1. Whole-number quantity; fractional quantities are not supported. Minimum buyer quantity, defaulting to 1. Whole-number quantity; fractional quantities are not supported. Format: `int32`. minimum: `1`. maximum: `9999`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.min_quantity variant 2

anyOf variant 2.

- Value shape: null. Minimum buyer quantity, defaulting to 1. Whole-number quantity; fractional quantities are not supported. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.name variant 1

anyOf variant 1: The captured line name..

- Value shape: string. The captured line name. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.name variant 2

anyOf variant 2.

- Value shape: null. The captured line name. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.quantity

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.quantity variant 1

anyOf variant 1: The line quantity is the seat count. Nothing multiplies it. Whole-number quantity; fractional quantities are not supported..

- Value shape: integer. The line quantity is the seat count. Nothing multiplies it. Whole-number quantity; fractional quantities are not supported. The line quantity is the seat count. Nothing multiplies it. Whole-number quantity; fractional quantities are not supported. Format: `int32`. minimum: `1`. maximum: `9999`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.quantity variant 2

anyOf variant 2.

- Value shape: null. The line quantity is the seat count. Nothing multiplies it. Whole-number quantity; fractional quantities are not supported. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.subscription_plan_line_item_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.subscription_plan_line_item_id variant 1

anyOf variant 1: The plan line whose terms were captured. Absent when an older snapshot did not record its plan line ID..

- Value shape: string. The plan line whose terms were captured. Absent when an older snapshot did not record its plan line ID. The plan line whose terms were captured. Absent when an older snapshot did not record its plan line ID. pattern: `^spli_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"spli_01KEZF7C00H9FGC2KBRF82H87N"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.line_items variant 1.[] fields 1.subscription_plan_line_item_id variant 2

anyOf variant 2.

- Value shape: null. The plan line whose terms were captured. Absent when an older snapshot did not record its plan line ID. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.plan_name

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.plan_name variant 1

anyOf variant 1: Plan name shown to the buyer..

- Value shape: string. Plan name shown to the buyer. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.plan_name variant 2

anyOf variant 2.

- Value shape: null. Plan name shown to the buyer. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases variant 1

anyOf variant 1: Ordered recurring merchandise prices from the first paid billing period, after any trial, with frozen signup promotions applied. Each finite phase is followed by the next phase; the final phase has a null billing_period_count. The subscription’s end_after condition can end any phase. Tax and shipping are additional. Always contains at least one phase..

- Value shape: Array of [CheckoutSubscriptionPricePhasePreviousAttributes](../models/CheckoutSubscriptionPricePhasePreviousAttributes.md#checkoutsubscriptionpricephasepreviousattributes). Ordered recurring merchandise prices from the first paid billing period, after any trial, with frozen signup promotions applied. Each finite phase is followed by the next phase; the final phase has a null billing_period_count. The subscription’s end_after condition can end any phase. Tax and shipping are additional. Always contains at least one phase. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases variant 2

anyOf variant 2.

- Value shape: null. Ordered recurring merchandise prices from the first paid billing period, after any trial, with frozen signup promotions applied. Each finite phase is followed by the next phase; the final phase has a null billing_period_count. The subscription’s end_after condition can end any phase. Tax and shipping are additional. Always contains at least one phase. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_period_count` | Optional | integer or null | Number of paid billing periods at this price. Null when the price continues until cancellation. `billing_period_count`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1recurring_price_phases-variant-1-fields-1billing_period_count). |
| `recurring_total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Recurring merchandise charge per billing period after discounts, before tax and shipping. |
| `starts_at` | Optional | string or null | Fixed start of this phase, when known. Null when the buyer has not paid and the billing start depends on when they pay. `starts_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1recurring_price_phases-variant-1-fields-1starts_at). |

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases variant 1.[] fields 1.billing_period_count

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases variant 1.[] fields 1.billing_period_count variant 1

anyOf variant 1: Number of paid billing periods at this price. Null when the price continues until cancellation..

- Value shape: integer. Number of paid billing periods at this price. Null when the price continues until cancellation. Number of paid billing periods at this price. Null when the price continues until cancellation. Format: `int32`. minimum: `1`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases variant 1.[] fields 1.billing_period_count variant 2

anyOf variant 2.

- Value shape: null. Number of paid billing periods at this price. Null when the price continues until cancellation. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases variant 1.[] fields 1.starts_at

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases variant 1.[] fields 1.starts_at variant 1

anyOf variant 1: Fixed start of this phase, when known. Null when the buyer has not paid and the billing start depends on when they pay..

- Value shape: string. Fixed start of this phase, when known. Null when the buyer has not paid and the billing start depends on when they pay. Fixed start of this phase, when known. Null when the buyer has not paid and the billing start depends on when they pay. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases variant 1.[] fields 1.starts_at variant 2

anyOf variant 2.

- Value shape: null. Fixed start of this phase, when known. Null when the buyer has not paid and the billing start depends on when they pay. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.subscription_plan_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.subscription_plan_id variant 1

anyOf variant 1: Flint subscription plan ID the terms come from..

- Value shape: string. Flint subscription plan ID the terms come from. Flint subscription plan ID the terms come from. Example: `"plan_01KEZF7C004CY5ZR33XST2AASV"`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.subscription_plan_id variant 2

anyOf variant 2.

- Value shape: null. Flint subscription plan ID the terms come from. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.trial_period_days

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.trial_period_days variant 1

anyOf variant 1: Days before the first recurring charge, when the plan has a trial..

- Value shape: integer. Days before the first recurring charge, when the plan has a trial. Days before the first recurring charge, when the plan has a trial. Format: `int32`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.trial_period_days variant 2

anyOf variant 2.

- Value shape: null. Days before the first recurring charge, when the plan has a trial. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.superseding_checkout_session_id

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.superseding_checkout_session_id variant 1

anyOf variant 1: ID of the session that replaced this one. Present when `terminal_reason` is `superseded`..

- Value shape: string. ID of the session that replaced this one. Present when `terminal_reason` is `superseded`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.superseding_checkout_session_id variant 2

anyOf variant 2.

- Value shape: null. ID of the session that replaced this one. Present when `terminal_reason` is `superseded`. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.supported_actions

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts now, computed from stored checkout state without checking the caller's permissions. Contains close while open and place_on_account when the current customer and order qualify. Empty when the session ends..

- Value shape: Array of string. Lifecycle actions Flint accepts now, computed from stored checkout state without checking the caller's permissions. Contains close while open and place_on_account when the current customer and order qualify. Empty when the session ends. Items values: `"close"`, `"place_on_account"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts now, computed from stored checkout state without checking the caller's permissions. Contains close while open and place_on_account when the current customer and order qualify. Empty when the session ends. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.surface

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.surface variant 1

anyOf variant 1: How the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout from your page. A headless session uses your own checkout UI..

- Value shape: string. How the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout from your page. A headless session uses your own checkout UI. Values: `"hosted"`, `"headless"`, `"embedded"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.surface variant 2

anyOf variant 2.

- Value shape: null. How the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout from your page. A headless session uses your own checkout UI. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.terminal_reason

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.terminal_reason variant 1

anyOf variant 1: Why the session ended. The checkout credential can still read its own closed, expired, or placed session. placed_on_account means the buyer placed the order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially succeeds outside the session. order_mutated applies when an edit closes or completes its order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A session already past expires_at ends with expired before the edit is applied..

- Value shape: string. Why the session ended. The checkout credential can still read its own closed, expired, or placed session. placed_on_account means the buyer placed the order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially succeeds outside the session. order_mutated applies when an edit closes or completes its order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A session already past expires_at ends with expired before the edit is applied. Values: `"payment_succeeded"`, `"payment_partially_succeeded"`, `"expired"`, `"closed_by_merchant"`, `"order_mutated"`, `"superseded"`, `"order_paid_elsewhere"`, `"invoice_paid_elsewhere"`, `"invoice_voided"`, `"invoice_uncollectible"`, `"invoice_balance_changed"`, `"placed_on_account"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.terminal_reason variant 2

anyOf variant 2.

- Value shape: null. Why the session ended. The checkout credential can still read its own closed, expired, or placed session. placed_on_account means the buyer placed the order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially succeeds outside the session. order_mutated applies when an edit closes or completes its order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A session already past expires_at ends with expired before the edit is applied. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.type

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.type variant 1

anyOf variant 1: What the session collects payment for, fixed at creation..

- Value shape: string. What the session collects payment for, fixed at creation. Values: `"order"`, `"quick_pay"`, `"subscription_plan"`, `"invoice"`, `"payment_link"`, `"shop"`.

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.type variant 2

anyOf variant 2.

- Value shape: null. What the session collects payment for, fixed at creation. 

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.updated_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### CheckoutSessionPlacedEvent.data fields 1.previous_attributes.version

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version).

