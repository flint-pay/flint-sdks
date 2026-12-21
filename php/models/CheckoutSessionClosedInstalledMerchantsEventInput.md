[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutSessionClosedInstalledMerchantsEventInput

The `checkout_session.closed` webhook payload for the `installed_merchants` event source.

Fields shared by partner webhook payloads.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"installed_merchants"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"checkout_session.closed"`. |
| `partner_app_id` | Required | string | ID of the partner app that owns the receiving endpoint. Example: `"papp_01KEZF7C00Y8VMXYZ1GNPP3WHV"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `source` | Required | [PartnerWebhookEnvelopeSourceInput](../models/PartnerWebhookEnvelopeSourceInput.md#partnerwebhookenvelopesourceinput) and object | The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events. `source`: [field definitions](../models/BalanceTransactionCreatedInstalledMerchantsEventInput.md#balancetransactioncreatedinstalledmerchantseventinputsource). |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### CheckoutSessionClosedInstalledMerchantsEventInput.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActorInput](../models/ReturnActorInput.md#returnactorinput) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object and [WebhookCheckoutSessionInput](../models/WebhookCheckoutSessionInput.md#webhookcheckoutsessioninput) | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `can_place_on_account`, `on_account_unavailable_reason`, `on_account_terms`, `custom_field_values`, `url`, `recovery_payment_attempt_id`, `recovery_expires_at`, `can_identify_customer`, `can_apply_customer_prices`, `can_retry_refunded_signup`, `can_save_payment_method`, `save_payment_method_types`, `save_payment_method_requires_verification`, `pay_to_new_address_requires_verification`, `can_save_payment_method_with_phone`, `payment_method_save`, `customer_prefill`, `merchant_support`, `merchant_name`, `show_flint_mark`, `merchant_logo`, `merchant_icon`, `payment_link_image`, `platform_fee`, `customer_account_url`. `object`: [field definitions](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributes). |

### CheckoutSessionClosedInstalledMerchantsEventInput.data.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `can_place_on_account`, `on_account_unavailable_reason`, `on_account_terms`, `custom_field_values`, `url`, `recovery_payment_attempt_id`, `recovery_expires_at`, `can_identify_customer`, `can_apply_customer_prices`, `can_retry_refunded_signup`, `can_save_payment_method`, `save_payment_method_types`, `save_payment_method_requires_verification`, `pay_to_new_address_requires_verification`, `can_save_payment_method_with_phone`, `payment_method_save`, `customer_prefill`, `merchant_support`, `merchant_name`, `show_flint_mark`, `merchant_logo`, `merchant_icon`, `payment_link_image`, `platform_fee`, `customer_account_url`.

Field definitions: [shared fields](WebhookCheckoutSessionInput.md#webhookcheckoutsessioninput).

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active_payment_attempt` | Optional | [WebhookSnapshotOrderPaymentAttemptPreviousAttributesInput](../models/WebhookSnapshotOrderPaymentAttemptPreviousAttributesInput.md#webhooksnapshotorderpaymentattemptpreviousattributesinput) or null | The payment attempt now collecting this checkout's order, the same attempt as the order's active_payment_attempt. Read it to recover after losing a pay response, and resume it only when is_resumable is true. Omitted when no attempt is active. Pending actions that open a URL are left out; the pay response carries them. |
| `buyer_contact` | Optional | [CheckoutBuyerContactPreviousAttributesInput](../models/CheckoutBuyerContactPreviousAttributesInput.md#checkoutbuyercontactpreviousattributesinput) or null | Contact the buyer entered in checkout before paying, saved with the session's checkout credential. Separate from merchant-supplied prefill and customer_prefill from the customer record. Omitted until the buyer saves or clears a field. When a checkout session payment omits buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint clears the contact 30 days after the session ends, and when a customer linked to the session is deleted. |
| `buyer_fields` | Optional | [CheckoutBuyerFieldsPreviousAttributesInput](../models/CheckoutBuyerFieldsPreviousAttributesInput.md#checkoutbuyerfieldspreviousattributesinput) or null | What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here. |
| `can_apply_promotion_code` | Optional | boolean or null | Whether to offer promotion-code entry now. True only while the session is open, is not in recovery, and merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins; null offers entry only when this merchant has an active code promotion whose schedule includes now, in the session's environment. Recomputed on each read. This hint does not change code admission: checkout lifecycle, promotion_config, and merchant policy still apply. `can_apply_promotion_code`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributescan_apply_promotion_code). |
| `checkout_session_id` | Optional | string or null | Unique identifier for this checkout session, prefixed `cs_`. `checkout_session_id`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributescheckout_session_id). |
| `client_reference` | Optional | string or null | Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. `client_reference`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesclient_reference). |
| `closed_reason_message` | Optional | string or null | The note supplied when the checkout session was closed. `closed_reason_message`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesclosed_reason_message). |
| `completion_outcome` | Optional | string or null | The buyer's outcome, derived from the session status and its active payment attempt. Null when the buyer has not finished or the session ended without payment. payment_intent.processing and payment_intent.payment_failed signal changes while a payment is settling, without advancing the session version. Values: `"paid"`, `"partially_paid"`, `"placed_on_account"`, `"processing"`, `null`. `completion_outcome`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributescompletion_outcome). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `custom_field_answers` | Optional | Array of [CustomFieldAnswerPreviousAttributesInput](../models/CustomFieldAnswerPreviousAttributesInput.md#customfieldanswerpreviousattributesinput) or null | Saved answers in question order. An unchecked checkbox appears as false when that answer was saved. For payment link sessions, these are the answers recorded on the order when the link was resolved. Empty when there are no answers or the answers were erased. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. `custom_field_answers`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributescustom_field_answers). |
| `custom_fields` | Optional | Array of [CustomFieldPreviousAttributesInput](../models/CustomFieldPreviousAttributesInput.md#customfieldpreviousattributesinput) or null | Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field. `custom_fields`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributescustom_fields). |
| `custom_text` | Optional | [CheckoutCustomTextConfigPreviousAttributesInput](../models/CheckoutCustomTextConfigPreviousAttributesInput.md#checkoutcustomtextconfigpreviousattributesinput) or null | The custom text this session shows in checkout. |
| `customer` | Optional | [ExpandedCustomerSummaryPreviousAttributesInput](../models/ExpandedCustomerSummaryPreviousAttributesInput.md#expandedcustomersummarypreviousattributesinput) or null | Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. |
| `customer_id` | Optional | string or null | The customer of the session's order. Omitted when the order has none. A checkout credential issued for this session acts for this customer. Add expand=customer to include the customer. `customer_id`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributescustomer_id). |
| `delivery` | Optional | [CheckoutDerivedDeliveryResourcePreviousAttributesInput](../models/CheckoutDerivedDeliveryResourcePreviousAttributesInput.md#checkoutderiveddeliveryresourcepreviousattributesinput) or null | Current delivery choices for Flint-owned pricing. External pricing reports requires_explicit_quote; reading this field does not request a delivery quote. Omitted when the session is not open, has no order, or Flint cannot read its delivery. |
| `delivery_method_ids` | Optional | Array of string or null | Immutable delivery method assignment captured when the checkout was created. `delivery_method_ids`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesdelivery_method_ids). |
| `delivery_selection_required` | Optional | boolean or null | Whether the order has at least one remaining quote-resolved fulfillment choice that must be selected before payment. `delivery_selection_required`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesdelivery_selection_required). |
| `expires_at` | Optional | string or null | RFC3339 timestamp. `expires_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `expires_in_seconds` | Optional | integer or null | The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice. `expires_in_seconds`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesexpires_in_seconds). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `external_reference_id`: [declared alternatives](../models/BundleArchivedInstalledMerchantsEventInput.md#bundlearchivedinstalledmerchantseventinputdataprevious_attributesexternal_reference_id). |
| `gift_card_challenge` | Optional | [CheckoutGiftCardChallengePreviousAttributesInput](../models/CheckoutGiftCardChallengePreviousAttributesInput.md#checkoutgiftcardchallengepreviousattributesinput) or null | Where the buyer completes a gift card challenge for this checkout. Returned on single-session reads, session create and update responses, checkout launch results, and customer verification confirmation results while the session is open and can show the challenge. Omitted from lists, webhooks, expanded resources, and delivery selection results. |
| `inventory_availability` | Optional | [LicenseKeyInventoryAvailabilityPreviousAttributesInput](../models/LicenseKeyInventoryAvailabilityPreviousAttributesInput.md#licensekeyinventoryavailabilitypreviousattributesinput) or null | Stock for order lines that use imported license keys. Returned when reading an open or partially paid checkout session or launching an open session, while the order remains open and has not been paid in full. Keys held for the order count as available. For each pool, Flint divides available keys by the most keys any one line needs per unit, then rounds down. Components of a bundle that use the same pool count together. Flint checks each pool against the order's total demand. It reports the pool with the fewest purchase units within the highest-priority status, in order of out_of_stock, low_stock, then in_stock. This check holds no stock. |
| `inventory_reservation_ids` | Optional | Array of string or null | Immutable cart hold IDs authorized by the merchant at session creation. Omitted when empty and from checkout-credential responses. Buyer and merchant delivery requests that omit IDs use eligible bound holds; explicit merchant IDs replace the binding for that request. First adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot adopt stock, and replacements never inherit the binding. Unused cart units retain their own release and expiration lifecycle. `inventory_reservation_ids`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesinventory_reservation_ids). |
| `invoice` | Optional | [ExpandedInvoiceSummaryPreviousAttributesInput](../models/ExpandedInvoiceSummaryPreviousAttributesInput.md#expandedinvoicesummarypreviousattributesinput) or null | Present only when `expand` includes `invoice`; `null` when expanded and there is no related invoice. |
| `invoice_id` | Optional | string or null | ID of the invoice a session of type invoice collects payment for. `invoice_id`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesinvoice_id). |
| `is_in_recovery` | Optional | boolean or null | Whether the checkout is in its payment recovery window after its deadline. The checkout credential can recover only an attempt it started. Merchant reads can also report a merchant-started attempt. `is_in_recovery`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesis_in_recovery). |
| `legal` | Optional | [CheckoutLegalConfigPreviousAttributesInput](../models/CheckoutLegalConfigPreviousAttributesInput.md#checkoutlegalconfigpreviousattributesinput) or null | The terms and policy links this session shows the buyer, and whether the buyer must accept the terms. |
| `merchant_id` | Optional | string or null | ID of the merchant this resource belongs to. `merchant_id`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributesmerchant_id). |
| `metadata` | Optional | [MetadataMapPreviousAttributesInput](../models/MetadataMapPreviousAttributesInput.md#metadatamappreviousattributesinput) or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. |
| `on_account_invoice_id` | Optional | string or null | ID of the invoice Flint issued when the buyer placed the order on account. `on_account_invoice_id`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributeson_account_invoice_id). |
| `order` | Optional | [ExpandedOrderSummaryPreviousAttributesInput](../models/ExpandedOrderSummaryPreviousAttributesInput.md#expandedordersummarypreviousattributesinput) or null | Present only when `expand` includes `order`; `null` when expanded and there is no related order. |
| `order_id` | Optional | string or null | ID of the order the session collects payment for, fixed at creation. Absent when the session has no order. `order_id`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesorder_id). |
| `page_origin` | Optional | string or null | Origin of the merchant's page for this headless or embedded checkout. Omitted when unset. `page_origin`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributespage_origin). |
| `payment_collection` | Optional | [PaymentCollectionPreviousAttributesInput](../models/PaymentCollectionPreviousAttributesInput.md#paymentcollectionpreviousattributesinput) or null | Guidance for collecting a payment source. Checkout-credential reads include it only while the session is open. Returned only to the checkout credential; never in webhook payloads. |
| `payment_intent_ids` | Optional | Array of string or null | IDs of the payment intents for the session's order. Absent when the order has none. `payment_intent_ids`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributespayment_intent_ids). |
| `payment_intents` | Optional | Array of [ExpandedPaymentIntentSummaryPreviousAttributesInput](../models/ExpandedPaymentIntentSummaryPreviousAttributesInput.md#expandedpaymentintentsummarypreviousattributesinput) or null | Present only when `expand` includes `payment_intents`: summaries of the payment intents in `payment_intent_ids`. `payment_intents`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributespayment_intents). |
| `payment_link` | Optional | [ExpandedPaymentLinkSummaryPreviousAttributesInput](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinput) or null | Present only when `expand` includes `payment_link`; `null` when expanded and there is no related payment link. |
| `payment_link_id` | Optional | string or null | ID of the payment link that started this session. Omitted from buyer reads when the session has ended after a failed bank payment. Also absent for sessions created without a payment link. `payment_link_id`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributespayment_link_id). |
| `payment_return_url` | Optional | string or null | Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters. `payment_return_url`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributespayment_return_url). |
| `payments` | Optional | [CheckoutPaymentConfigPreviousAttributesInput](../models/CheckoutPaymentConfigPreviousAttributesInput.md#checkoutpaymentconfigpreviousattributesinput) or null | Configured payment options for merchant credentials; currently available payment options for the checkout credential. |
| `platform_fee_rule` | Optional | [PlatformFeeRulePreviousAttributesInput](../models/PlatformFeeRulePreviousAttributesInput.md#platformfeerulepreviousattributesinput) or null | The platform fee rule that the session was created with. |
| `prefill` | Optional | [CheckoutPrefillPreviousAttributesInput](../models/CheckoutPrefillPreviousAttributesInput.md#checkoutprefillpreviousattributesinput) or null | Contact details and addresses to fill in for the buyer, who can change them. For a customer with saved addresses, Flint fills in any address you leave out, and reads include it. With quick_pay or subscription_plan and automatic tax on, a prefilled address sets the order's tax location. Not changed by what the buyer types; for that, read buyer_contact. customer_prefill is what the checkout credential reads from the customer record. |
| `problems` | Optional | Array of [CheckoutProblemResourcePreviousAttributesInput](../models/CheckoutProblemResourcePreviousAttributesInput.md#checkoutproblemresourcepreviousattributesinput) or null | Named conditions that affect checkout completion. Follow each problem's remediation action instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means another payment for the order must finish before this checkout can complete. When Flint cannot read the checkout's delivery, the read still succeeds and reports delivery_unreadable; its remediation says whether reading the session again can succeed, and its next action's reason_code names the error. `problems`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesproblems). |
| `promotion_config` | Optional | [CheckoutPromotionConfigPreviousAttributesInput](../models/CheckoutPromotionConfigPreviousAttributesInput.md#checkoutpromotionconfigpreviousattributesinput) or null | Whether automatic promotions apply to this session and whether the buyer can enter promotion codes. |
| `redirects` | Optional | [CheckoutRedirectsPreviousAttributesInput](../models/CheckoutRedirectsPreviousAttributesInput.md#checkoutredirectspreviousattributesinput) or null | Where Flint Checkout sends the buyer. For embedded checkout, only success_url is accepted and it must be on page_origin. Embedded checkout reports cancel and expiry to the opening page through events. For headless checkout, use payment_return_url. |
| `refunds` | Optional | Array of [WebhookSnapshotBuyerRefundPreviousAttributesInput](../models/WebhookSnapshotBuyerRefundPreviousAttributesInput.md#webhooksnapshotbuyerrefundpreviousattributesinput) or null | All buyer-visible refunds on this session’s order, including refunds made by the store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are none, and omitted from other responses and webhooks. A failed refund with failure_reason refund_abandoned could not be completed: tell the buyer to contact the store to get their money back. `refunds`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesrefunds). |
| `setup_collection` | Optional | [SetupCollectionPreviousAttributesInput](../models/SetupCollectionPreviousAttributesInput.md#setupcollectionpreviousattributesinput) or null | Guidance for collecting a payment method to save. Checkout-credential reads include it only while the session is open. Returned only to the checkout credential; never in webhook payloads. |
| `shop_id` | Optional | string or null | ID of the shop that started checkout. `shop_id`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesshop_id). |
| `status` | Optional | string or null | Where the session is in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a session that is not open ended. Values: `"open"`, `"paid"`, `"partially_paid"`, `"expired"`, `"closed"`, `"invalidated"`, `"placed"`. `status`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesstatus). |
| `subscription_ids` | Optional | Array of string or null | IDs of subscriptions created by this session. Empty until provisioning finishes and for sessions paid before Flint recorded this link. This list can change without a session event or version change. Subscribe to subscription.created for new links. `subscription_ids`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributessubscription_ids). |
| `subscription_plan_id` | Optional | string or null | ID of the subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for other types. `subscription_plan_id`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributessubscription_plan_id). |
| `subscription_terms` | Optional | [CheckoutSubscriptionTermsPreviousAttributesInput](../models/CheckoutSubscriptionTermsPreviousAttributesInput.md#checkoutsubscriptiontermspreviousattributesinput) or null | Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order was created, so later plan changes do not alter them. Absent when the checkout starts no subscription. |
| `superseding_checkout_session_id` | Optional | string or null | ID of the session that replaced this one. Present when `terminal_reason` is `superseded`. `superseding_checkout_session_id`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributessuperseding_checkout_session_id). |
| `supported_actions` | Optional | Array of string or null | Lifecycle actions Flint accepts now, computed from stored checkout state without checking the caller's permissions. Contains close while open and place_on_account when the current customer and order qualify. Empty when the session ends. Items values: `"close"`, `"place_on_account"`. `supported_actions`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributessupported_actions). |
| `surface` | Optional | string or null | How the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout from your page. A headless session uses your own checkout UI. Values: `"hosted"`, `"headless"`, `"embedded"`. `surface`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributessurface). |
| `tax` | Optional | [CheckoutSessionTaxPreviousAttributesInput](../models/CheckoutSessionTaxPreviousAttributesInput.md#checkoutsessiontaxpreviousattributesinput) or null | The session's tax settings. Omitted when the session sets none. |
| `terminal_reason` | Optional | string or null | Why the session ended. The checkout credential can still read its own closed, expired, or placed session. placed_on_account means the buyer placed the order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially succeeds outside the session. order_mutated applies when an edit closes or completes its order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A session already past expires_at ends with expired before the edit is applied. Values: [12 declared values](BuyerCheckoutSessionInput.md#buyercheckoutsessioninput-terminal_reason-values). `terminal_reason`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributesterminal_reason). |
| `theme` | Optional | [CheckoutThemePreviousAttributesInput](../models/CheckoutThemePreviousAttributesInput.md#checkoutthemepreviousattributesinput) or null | The theme checkout renders with: your branding settings, with the session's `title`, `primary_color`, and `accent_color` over them. A session sets only those three; the other fields come from branding settings. Omitted when neither sets a value. |
| `tip` | Optional | [CheckoutTipConfigPreviousAttributesInput](../models/CheckoutTipConfigPreviousAttributesInput.md#checkouttipconfigpreviousattributesinput) or null | The tip options this session offers the buyer. |
| `type` | Optional | string or null | What the session collects payment for, fixed at creation. Values: `"order"`, `"quick_pay"`, `"subscription_plan"`, `"invoice"`, `"payment_link"`, `"shop"`. `type`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEventInput.md#checkoutsessionclosedinstalledmerchantseventinputdataprevious_attributestype). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `version` | Optional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributesInput.md#buyerexpandedpaymentintentsummarypreviousattributesinputversion). |

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.can_apply_promotion_code

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.can_apply_promotion_code variant 1

anyOf variant 1: Whether to offer promotion-code entry now. True only while the session is open, is not in recovery, and merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins; null offers entry only when this merchant has an active code promotion whose schedule includes now, in the session's environment. Recomputed on each read. This hint does not change code admission: checkout lifecycle, promotion_config, and merchant policy still apply..

- Value shape: boolean. Whether to offer promotion-code entry now. True only while the session is open, is not in recovery, and merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins; null offers entry only when this merchant has an active code promotion whose schedule includes now, in the session's environment. Recomputed on each read. This hint does not change code admission: checkout lifecycle, promotion_config, and merchant policy still apply. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.can_apply_promotion_code variant 2

anyOf variant 2.

- Value shape: null. Whether to offer promotion-code entry now. True only while the session is open, is not in recovery, and merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins; null offers entry only when this merchant has an active code promotion whose schedule includes now, in the session's environment. Recomputed on each read. This hint does not change code admission: checkout lifecycle, promotion_config, and merchant policy still apply. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.checkout_session_id

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.checkout_session_id variant 1

anyOf variant 1: Unique identifier for this checkout session, prefixed `cs_`..

- Value shape: string. Unique identifier for this checkout session, prefixed `cs_`. Unique identifier for this checkout session, prefixed `cs_`. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.checkout_session_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this checkout session, prefixed `cs_`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.client_reference

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.client_reference variant 1

anyOf variant 1: Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials..

- Value shape: string. Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. minLength: `1`. maxLength: `255`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.client_reference variant 2

anyOf variant 2.

- Value shape: null. Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.closed_reason_message

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.closed_reason_message variant 1

anyOf variant 1: The note supplied when the checkout session was closed..

- Value shape: string. The note supplied when the checkout session was closed. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.closed_reason_message variant 2

anyOf variant 2.

- Value shape: null. The note supplied when the checkout session was closed. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.completion_outcome

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.completion_outcome variant 1

anyOf variant 1: The buyer's outcome, derived from the session status and its active payment attempt. Null when the buyer has not finished or the session ended without payment. payment_intent.processing and payment_intent.payment_failed signal changes while a payment is settling, without advancing the session version..

- Value shape: string. The buyer's outcome, derived from the session status and its active payment attempt. Null when the buyer has not finished or the session ended without payment. payment_intent.processing and payment_intent.payment_failed signal changes while a payment is settling, without advancing the session version. Values: `"paid"`, `"partially_paid"`, `"placed_on_account"`, `"processing"`, `null`.

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.completion_outcome variant 2

anyOf variant 2.

- Value shape: null. The buyer's outcome, derived from the session status and its active payment attempt. Null when the buyer has not finished or the session ended without payment. payment_intent.processing and payment_intent.payment_failed signal changes while a payment is settling, without advancing the session version. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.created_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.custom_field_answers

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.custom_field_answers variant 1

anyOf variant 1: Saved answers in question order. An unchecked checkbox appears as false when that answer was saved. For payment link sessions, these are the answers recorded on the order when the link was resolved. Empty when there are no answers or the answers were erased. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials..

- Value shape: (Array of ([CustomFieldAnswerPreviousAttributesInput](../models/CustomFieldAnswerPreviousAttributesInput.md#customfieldanswerpreviousattributesinput) and ([CustomFieldAnswerTextPreviousAttributesInput](../models/CustomFieldAnswerTextPreviousAttributesInput.md#customfieldanswertextpreviousattributesinput) or [CustomFieldAnswerTextareaPreviousAttributesInput](../models/CustomFieldAnswerTextareaPreviousAttributesInput.md#customfieldanswertextareapreviousattributesinput) or [CustomFieldAnswerDropdownPreviousAttributesInput](../models/CustomFieldAnswerDropdownPreviousAttributesInput.md#customfieldanswerdropdownpreviousattributesinput) or [CustomFieldAnswerCheckboxPreviousAttributesInput](../models/CustomFieldAnswerCheckboxPreviousAttributesInput.md#customfieldanswercheckboxpreviousattributesinput)))). Saved answers in question order. An unchecked checkbox appears as false when that answer was saved. For payment link sessions, these are the answers recorded on the order when the link was resolved. Empty when there are no answers or the answers were erased. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. Saved answers in question order. An unchecked checkbox appears as false when that answer was saved. For payment link sessions, these are the answers recorded on the order when the link was resolved. Empty when there are no answers or the answers were erased. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. maxItems: `20`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.custom_field_answers variant 2

anyOf variant 2.

- Value shape: null. Saved answers in question order. An unchecked checkbox appears as false when that answer was saved. For payment link sessions, these are the answers recorded on the order when the link was resolved. Empty when there are no answers or the answers were erased. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.custom_fields

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.custom_fields variant 1

anyOf variant 1: Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field..

- Value shape: Array of [CustomFieldPreviousAttributesInput](../models/CustomFieldPreviousAttributesInput.md#customfieldpreviousattributesinput). Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field. Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field. maxItems: `20`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.custom_fields variant 2

anyOf variant 2.

- Value shape: null. Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.customer_id

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.customer_id variant 1

anyOf variant 1: The customer of the session's order. Omitted when the order has none. A checkout credential issued for this session acts for this customer. Add expand=customer to include the customer..

- Value shape: string. The customer of the session's order. Omitted when the order has none. A checkout credential issued for this session acts for this customer. Add expand=customer to include the customer. The customer of the session's order. Omitted when the order has none. A checkout credential issued for this session acts for this customer. Add expand=customer to include the customer. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.customer_id variant 2

anyOf variant 2.

- Value shape: null. The customer of the session's order. Omitted when the order has none. A checkout credential issued for this session acts for this customer. Add expand=customer to include the customer. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.delivery_method_ids

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.delivery_method_ids variant 1

anyOf variant 1: Immutable delivery method assignment captured when the checkout was created..

- Value shape: Array of string. Immutable delivery method assignment captured when the checkout was created. Items: Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.delivery_method_ids variant 2

anyOf variant 2.

- Value shape: null. Immutable delivery method assignment captured when the checkout was created. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.delivery_selection_required

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.delivery_selection_required variant 1

anyOf variant 1: Whether the order has at least one remaining quote-resolved fulfillment choice that must be selected before payment..

- Value shape: boolean. Whether the order has at least one remaining quote-resolved fulfillment choice that must be selected before payment. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.delivery_selection_required variant 2

anyOf variant 2.

- Value shape: null. Whether the order has at least one remaining quote-resolved fulfillment choice that must be selected before payment. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.expires_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.expires_in_seconds

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.expires_in_seconds variant 1

anyOf variant 1: The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice..

- Value shape: integer. The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice. The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice. Format: `int64`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.expires_in_seconds variant 2

anyOf variant 2.

- Value shape: null. The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.external_reference_id

Declared alternatives: [BundleArchivedInstalledMerchantsEventInput.data.previous_attributes.external_reference_id](../models/BundleArchivedInstalledMerchantsEventInput.md#bundlearchivedinstalledmerchantseventinputdataprevious_attributesexternal_reference_id).

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.inventory_reservation_ids

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.inventory_reservation_ids variant 1

anyOf variant 1: Immutable cart hold IDs authorized by the merchant at session creation. Omitted when empty and from checkout-credential responses. Buyer and merchant delivery requests that omit IDs use eligible bound holds; explicit merchant IDs replace the binding for that request. First adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot adopt stock, and replacements never inherit the binding. Unused cart units retain their own release and expiration lifecycle..

- Value shape: Array of string. Immutable cart hold IDs authorized by the merchant at session creation. Omitted when empty and from checkout-credential responses. Buyer and merchant delivery requests that omit IDs use eligible bound holds; explicit merchant IDs replace the binding for that request. First adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot adopt stock, and replacements never inherit the binding. Unused cart units retain their own release and expiration lifecycle. Items: Example: `"invr_01KEZF7C0041ENRR0C2NF3AP12"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.inventory_reservation_ids variant 2

anyOf variant 2.

- Value shape: null. Immutable cart hold IDs authorized by the merchant at session creation. Omitted when empty and from checkout-credential responses. Buyer and merchant delivery requests that omit IDs use eligible bound holds; explicit merchant IDs replace the binding for that request. First adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot adopt stock, and replacements never inherit the binding. Unused cart units retain their own release and expiration lifecycle. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.invoice_id

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.invoice_id variant 1

anyOf variant 1: ID of the invoice a session of type invoice collects payment for..

- Value shape: string. ID of the invoice a session of type invoice collects payment for. ID of the invoice a session of type invoice collects payment for. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.invoice_id variant 2

anyOf variant 2.

- Value shape: null. ID of the invoice a session of type invoice collects payment for. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.is_in_recovery

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.is_in_recovery variant 1

anyOf variant 1: Whether the checkout is in its payment recovery window after its deadline. The checkout credential can recover only an attempt it started. Merchant reads can also report a merchant-started attempt..

- Value shape: boolean. Whether the checkout is in its payment recovery window after its deadline. The checkout credential can recover only an attempt it started. Merchant reads can also report a merchant-started attempt. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.is_in_recovery variant 2

anyOf variant 2.

- Value shape: null. Whether the checkout is in its payment recovery window after its deadline. The checkout credential can recover only an attempt it started. Merchant reads can also report a merchant-started attempt. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.merchant_id

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.merchant_id](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributesmerchant_id).

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.on_account_invoice_id

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.on_account_invoice_id variant 1

anyOf variant 1: ID of the invoice Flint issued when the buyer placed the order on account..

- Value shape: string. ID of the invoice Flint issued when the buyer placed the order on account. ID of the invoice Flint issued when the buyer placed the order on account. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.on_account_invoice_id variant 2

anyOf variant 2.

- Value shape: null. ID of the invoice Flint issued when the buyer placed the order on account. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.order_id

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.order_id variant 1

anyOf variant 1: ID of the order the session collects payment for, fixed at creation. Absent when the session has no order..

- Value shape: string. ID of the order the session collects payment for, fixed at creation. Absent when the session has no order. ID of the order the session collects payment for, fixed at creation. Absent when the session has no order. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.order_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order the session collects payment for, fixed at creation. Absent when the session has no order. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.page_origin

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.page_origin variant 1

anyOf variant 1: Origin of the merchant's page for this headless or embedded checkout. Omitted when unset..

- Value shape: string. Origin of the merchant's page for this headless or embedded checkout. Omitted when unset. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.page_origin variant 2

anyOf variant 2.

- Value shape: null. Origin of the merchant's page for this headless or embedded checkout. Omitted when unset. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_intent_ids

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_intent_ids variant 1

anyOf variant 1: IDs of the payment intents for the session's order. Absent when the order has none..

- Value shape: Array of string. IDs of the payment intents for the session's order. Absent when the order has none. Items: Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_intent_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of the payment intents for the session's order. Absent when the order has none. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_intents

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_intents variant 1

anyOf variant 1: Present only when `expand` includes `payment_intents`: summaries of the payment intents in `payment_intent_ids`..

- Value shape: Array of [ExpandedPaymentIntentSummaryPreviousAttributesInput](../models/ExpandedPaymentIntentSummaryPreviousAttributesInput.md#expandedpaymentintentsummarypreviousattributesinput). Present only when `expand` includes `payment_intents`: summaries of the payment intents in `payment_intent_ids`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_intents variant 2

anyOf variant 2.

- Value shape: null. Present only when `expand` includes `payment_intents`: summaries of the payment intents in `payment_intent_ids`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_link_id

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_link_id variant 1

anyOf variant 1: ID of the payment link that started this session. Omitted from buyer reads when the session has ended after a failed bank payment. Also absent for sessions created without a payment link..

- Value shape: string. ID of the payment link that started this session. Omitted from buyer reads when the session has ended after a failed bank payment. Also absent for sessions created without a payment link. ID of the payment link that started this session. Omitted from buyer reads when the session has ended after a failed bank payment. Also absent for sessions created without a payment link. Example: `"pl_01KEZF7C007WDMA5P9BPZ8J2AM"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_link_id variant 2

anyOf variant 2.

- Value shape: null. ID of the payment link that started this session. Omitted from buyer reads when the session has ended after a failed bank payment. Also absent for sessions created without a payment link. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_return_url

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_return_url variant 1

anyOf variant 1: Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters..

- Value shape: string. Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters. Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters. Format: `uri`. maxLength: `2048`. Example: `"https://example.com/receipt"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.payment_return_url variant 2

anyOf variant 2.

- Value shape: null. Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.problems

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.problems variant 1

anyOf variant 1: Named conditions that affect checkout completion. Follow each problem's remediation action instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means another payment for the order must finish before this checkout can complete. When Flint cannot read the checkout's delivery, the read still succeeds and reports delivery_unreadable; its remediation says whether reading the session again can succeed, and its next action's reason_code names the error..

- Value shape: Array of [CheckoutProblemResourcePreviousAttributesInput](../models/CheckoutProblemResourcePreviousAttributesInput.md#checkoutproblemresourcepreviousattributesinput). Named conditions that affect checkout completion. Follow each problem's remediation action instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means another payment for the order must finish before this checkout can complete. When Flint cannot read the checkout's delivery, the read still succeeds and reports delivery_unreadable; its remediation says whether reading the session again can succeed, and its next action's reason_code names the error. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.problems variant 2

anyOf variant 2.

- Value shape: null. Named conditions that affect checkout completion. Follow each problem's remediation action instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means another payment for the order must finish before this checkout can complete. When Flint cannot read the checkout's delivery, the read still succeeds and reports delivery_unreadable; its remediation says whether reading the session again can succeed, and its next action's reason_code names the error. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.refunds

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.refunds variant 1

anyOf variant 1: All buyer-visible refunds on this session’s order, including refunds made by the store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are none, and omitted from other responses and webhooks. A failed refund with failure_reason refund_abandoned could not be completed: tell the buyer to contact the store to get their money back..

- Value shape: Array of [WebhookSnapshotBuyerRefundPreviousAttributesInput](../models/WebhookSnapshotBuyerRefundPreviousAttributesInput.md#webhooksnapshotbuyerrefundpreviousattributesinput). All buyer-visible refunds on this session’s order, including refunds made by the store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are none, and omitted from other responses and webhooks. A failed refund with failure_reason refund_abandoned could not be completed: tell the buyer to contact the store to get their money back. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.refunds variant 2

anyOf variant 2.

- Value shape: null. All buyer-visible refunds on this session’s order, including refunds made by the store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are none, and omitted from other responses and webhooks. A failed refund with failure_reason refund_abandoned could not be completed: tell the buyer to contact the store to get their money back. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.shop_id

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.shop_id variant 1

anyOf variant 1: ID of the shop that started checkout..

- Value shape: string. ID of the shop that started checkout. ID of the shop that started checkout. Example: `"shop_01KEZF7C005VQBPV4FZHDZPAHE"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.shop_id variant 2

anyOf variant 2.

- Value shape: null. ID of the shop that started checkout. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.status

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.status variant 1

anyOf variant 1: Where the session is in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a session that is not open ended..

- Value shape: string. Where the session is in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a session that is not open ended. Values: `"open"`, `"paid"`, `"partially_paid"`, `"expired"`, `"closed"`, `"invalidated"`, `"placed"`.

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. Where the session is in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a session that is not open ended. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.subscription_ids

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.subscription_ids variant 1

anyOf variant 1: IDs of subscriptions created by this session. Empty until provisioning finishes and for sessions paid before Flint recorded this link. This list can change without a session event or version change. Subscribe to subscription.created for new links..

- Value shape: Array of string. IDs of subscriptions created by this session. Empty until provisioning finishes and for sessions paid before Flint recorded this link. This list can change without a session event or version change. Subscribe to subscription.created for new links. Items: Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.subscription_ids variant 2

anyOf variant 2.

- Value shape: null. IDs of subscriptions created by this session. Empty until provisioning finishes and for sessions paid before Flint recorded this link. This list can change without a session event or version change. Subscribe to subscription.created for new links. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.subscription_plan_id

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.subscription_plan_id variant 1

anyOf variant 1: ID of the subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for other types..

- Value shape: string. ID of the subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for other types. ID of the subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for other types. Example: `"plan_01KEZF7C004CY5ZR33XST2AASV"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.subscription_plan_id variant 2

anyOf variant 2.

- Value shape: null. ID of the subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for other types. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.superseding_checkout_session_id

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.superseding_checkout_session_id variant 1

anyOf variant 1: ID of the session that replaced this one. Present when `terminal_reason` is `superseded`..

- Value shape: string. ID of the session that replaced this one. Present when `terminal_reason` is `superseded`. ID of the session that replaced this one. Present when `terminal_reason` is `superseded`. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.superseding_checkout_session_id variant 2

anyOf variant 2.

- Value shape: null. ID of the session that replaced this one. Present when `terminal_reason` is `superseded`. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.supported_actions

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts now, computed from stored checkout state without checking the caller's permissions. Contains close while open and place_on_account when the current customer and order qualify. Empty when the session ends..

- Value shape: Array of string. Lifecycle actions Flint accepts now, computed from stored checkout state without checking the caller's permissions. Contains close while open and place_on_account when the current customer and order qualify. Empty when the session ends. Items values: `"close"`, `"place_on_account"`.

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts now, computed from stored checkout state without checking the caller's permissions. Contains close while open and place_on_account when the current customer and order qualify. Empty when the session ends. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.surface

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.surface variant 1

anyOf variant 1: How the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout from your page. A headless session uses your own checkout UI..

- Value shape: string. How the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout from your page. A headless session uses your own checkout UI. Values: `"hosted"`, `"headless"`, `"embedded"`.

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.surface variant 2

anyOf variant 2.

- Value shape: null. How the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout from your page. A headless session uses your own checkout UI. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.terminal_reason

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.terminal_reason variant 1

anyOf variant 1: Why the session ended. The checkout credential can still read its own closed, expired, or placed session. placed_on_account means the buyer placed the order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially succeeds outside the session. order_mutated applies when an edit closes or completes its order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A session already past expires_at ends with expired before the edit is applied..

- Value shape: string. Why the session ended. The checkout credential can still read its own closed, expired, or placed session. placed_on_account means the buyer placed the order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially succeeds outside the session. order_mutated applies when an edit closes or completes its order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A session already past expires_at ends with expired before the edit is applied. Values: `"payment_succeeded"`, `"payment_partially_succeeded"`, `"expired"`, `"closed_by_merchant"`, `"order_mutated"`, `"superseded"`, `"order_paid_elsewhere"`, `"invoice_paid_elsewhere"`, `"invoice_voided"`, `"invoice_uncollectible"`, `"invoice_balance_changed"`, `"placed_on_account"`.

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.terminal_reason variant 2

anyOf variant 2.

- Value shape: null. Why the session ended. The checkout credential can still read its own closed, expired, or placed session. placed_on_account means the buyer placed the order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially succeeds outside the session. order_mutated applies when an edit closes or completes its order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A session already past expires_at ends with expired before the edit is applied. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.type

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.type variant 1

anyOf variant 1: What the session collects payment for, fixed at creation..

- Value shape: string. What the session collects payment for, fixed at creation. Values: `"order"`, `"quick_pay"`, `"subscription_plan"`, `"invoice"`, `"payment_link"`, `"shop"`.

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.type variant 2

anyOf variant 2.

- Value shape: null. What the session collects payment for, fixed at creation. 

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.updated_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### CheckoutSessionClosedInstalledMerchantsEventInput.data.previous_attributes.version

Declared alternatives: [BuyerExpandedPaymentIntentSummaryPreviousAttributesInput.version](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributesInput.md#buyerexpandedpaymentintentsummarypreviousattributesinputversion).

### CheckoutSessionClosedInstalledMerchantsEventInput.source

Field definitions: [BalanceTransactionCreatedInstalledMerchantsEventInput.source](../models/BalanceTransactionCreatedInstalledMerchantsEventInput.md#balancetransactioncreatedinstalledmerchantseventinputsource).

