[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ResolvePaymentLinkResponse

A response containing `ResolvedPaymentLinkCheckout` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [ResolvedPaymentLinkCheckout](../models/ResolvedPaymentLinkCheckout.md#resolvedpaymentlinkcheckout) | The buyer checkout session and its checkout credential, created from the payment link. The buyer checkout session created from the payment link, with its launch credential and optional buyer order. The checkout session with any newly issued checkout credential. Hosted launches return url without checkout_auth_token. Headless launches return checkout_auth_token without url. Customer binding confirmation returns its newly issued credential for either surface. A session in which a buyer completes an order's payment. The checkout session with any newly issued checkout credential. Hosted launches return url without checkout_auth_token. Headless launches return checkout_auth_token without url. Customer binding confirmation returns its newly issued credential for either surface. A session in which a buyer completes an order's payment. A session in which a buyer completes an order's payment. `data`: [field definitions](../models/ResolvePaymentLinkResponse.md#resolvepaymentlinkresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### ResolvePaymentLinkResponse.data

The buyer checkout session and its checkout credential, created from the payment link. The buyer checkout session created from the payment link, with its launch credential and optional buyer order. The checkout session with any newly issued checkout credential. Hosted launches return url without checkout_auth_token. Headless launches return checkout_auth_token without url. Customer binding confirmation returns its newly issued credential for either surface. A session in which a buyer completes an order's payment.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `active_payment_attempt` | Optional | [BuyerOrderPaymentAttempt](../models/BuyerOrderPaymentAttempt.md#buyerorderpaymentattempt) | The payment attempt now collecting this checkout's order, the same attempt as the order's active_payment_attempt. Read it to recover after losing a pay response, and resume it only when is_resumable is true. Omitted when no attempt is active. Pending actions that open a URL are left out; the pay response carries them. An attempt to pay an order. `active_payment_attempt`: [field definitions](../models/BuyerCheckoutSessionLaunchResponse.md#buyercheckoutsessionlaunchresponsedataactive_payment_attempt). |
| `buyer_contact` | Optional | [CheckoutBuyerContact](../models/CheckoutBuyerContact.md#checkoutbuyercontact) | Contact the buyer entered in checkout before paying, saved with the session's checkout credential. Separate from merchant-supplied prefill and customer_prefill from the customer record. Omitted until the buyer saves or clears a field. When a checkout session payment omits buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint clears the contact 30 days after the session ends, and when a customer linked to the session is deleted. Buyer contact supplied with payment or saved during checkout. `buyer_contact`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatabuyer_contact). |
| `buyer_fields` | Optional | [CheckoutBuyerFields](../models/CheckoutBuyerFields.md#checkoutbuyerfields) | What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here. |
| `can_apply_customer_prices` | Optional | boolean | Whether the order is eligible for repricing and the merchant has an active price list with at least one price. This flag is independent of the buyer's email. Returned only to the checkout credential. Returned only to the checkout credential; never in webhook payloads. |
| `can_apply_promotion_code` | Required | boolean | Whether to offer promotion-code entry now. True only while the session is open, is not in recovery, and merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins; null offers entry only when this merchant has an active code promotion whose schedule includes now, in the session's environment. Recomputed on each read. This hint does not change code admission: checkout lifecycle, promotion_config, and merchant policy still apply. |
| `can_identify_customer` | Optional | boolean | Whether this open checkout can request an identify_customer email code. The order and the calling credential have no customer, and email verification is available. Returned only to the checkout credential. Returned only to the checkout credential; never in webhook payloads. |
| `can_place_on_account` | Optional | boolean | Whether the buyer is eligible to order on account with this credential. The order is ready to place on account now when supported_actions includes place_on_account. Present when payments.on_account_enabled is true. Returned only to the checkout credential; never in webhook payloads. |
| `can_retry_refunded_signup` | Optional | boolean | True when this open checkout can offer another card for an unpaid subscription signup after the earlier payment was fully refunded. Omitted when the buyer cannot retry or when Flint cannot read eligibility. Present only on single-session GET responses. PayOrder verifies the refund before accepting a new payment. Returned only to the checkout credential; never in webhook payloads. |
| `can_save_payment_method` | Optional | boolean | Whether checkout offers the buyer the option to save the card they type for faster checkout at this merchant. When true, PayOrder accepts save_payment_method: true for one newly collected card. False when the merchant turned checkout.saved_payment_details off, customer accounts are merchant hosted, card is not an available payment option, the checkout collects an invoice, a subscription, or a return, or the checkout acts for no customer and Flint cannot email the buyer a verification code. Returned only to the checkout credential; never in webhook payloads. |
| `can_save_payment_method_with_phone` | Optional | boolean | Whether the buyer can save the card they type by giving a US or Canadian mobile phone number with the payment, in save_payment_method_phone on POST /v1/orders/{order_id}/pay, and confirming it with a texted code after paying. True while Flint can send texts and either save_payment_method_requires_verification is true, so the number replaces confirming an email before paying, or the checkout acts for the customer whose email the buyer confirmed with this credential, so the number joins that customer's saved details once the buyer confirms it. Returned only to the checkout credential; never in webhook payloads. |
| `checkout_session_id` | Required | string | Unique identifier for this checkout session, prefixed `cs_`. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. |
| `completion_outcome` | Optional | string or null | The buyer's outcome, derived from the session status and its active payment attempt. Null when the buyer has not finished or the session ended without payment. payment_intent.processing and payment_intent.payment_failed signal changes while a payment is settling, without advancing the session version. Values: `"paid"`, `"partially_paid"`, `"placed_on_account"`, `"processing"`, `null`. |
| `created_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `custom_fields` | Optional | Array of [CustomField](../models/CustomField.md#customfield) | Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field. maxItems: `20`. |
| `custom_text` | Optional | [CheckoutCustomTextConfig](../models/CheckoutCustomTextConfig.md#checkoutcustomtextconfig) | The custom text this session shows in checkout. Custom text shown in checkout: an order summary message and a shipping address label. |
| `customer_account_url` | Optional | string | The store's customer account, where the buyer can see this purchase and manage a subscription it starts. A stable link that opens the account wherever the merchant's `customer_account` settings put it; the buyer signs in there if needed. Pass it as Apple Pay's `managementURL` for a subscription. Omitted from webhooks, and when the account can't be resolved. Format: `uri`. Example: `"https://example.com/receipt"`. |
| `customer_id` | Optional | string | The customer of the session's order. Omitted when the order has none. A checkout credential issued for this session acts for this customer. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `customer_prefill` | Optional | [CheckoutCustomerPrefill](../models/CheckoutCustomerPrefill.md#checkoutcustomerprefill) | Contact and default addresses of the customer the checkout acts for, with the recipient name on its default shipping address: the customer the merchant created the session for, or the customer whose email the buyer confirmed in it. Present on GET and PATCH responses while the session is open and acts for a customer. Separate from merchant-supplied prefill and buyer_contact saved by the buyer. Returned only to the checkout credential; never in webhook payloads. Details the buyer's checkout can prefill from the customer it acts for. |
| `delivery` | Optional | [CheckoutDerivedDeliveryResource](../models/CheckoutDerivedDeliveryResource.md#checkoutderiveddeliveryresource) | Current delivery choices for Flint-owned pricing. External pricing reports requires_explicit_quote; reading this field does not request a delivery quote. Omitted when the session is not open, has no order, or Flint cannot read its delivery. The delivery options Flint derived for a checkout as a buyer sees them: choice groups, input requirements, and evaluation status. `delivery`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatadelivery). |
| `delivery_method_ids` | Required | Array of string | Immutable delivery method assignment captured when the checkout was created. Items: Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. |
| `delivery_selection_required` | Required | boolean | Whether the order has at least one remaining quote-resolved fulfillment choice that must be selected before payment. |
| `expires_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `expires_in_seconds` | Optional | integer | The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice. Format: `int64`. |
| `gift_card_challenge` | Optional | [CheckoutGiftCardChallenge](../models/CheckoutGiftCardChallenge.md#checkoutgiftcardchallenge) | Where the buyer completes a gift card challenge for this checkout. Returned on single-session reads, session create and update responses, checkout launch results, and customer verification confirmation results while the session is open and can show the challenge. Omitted from lists, webhooks, expanded resources, and delivery selection results. A URL to load in an iframe when applying a gift card returns `GIFT_CARD_CHALLENGE_REQUIRED`. `gift_card_challenge`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatagift_card_challenge). |
| `inventory_availability` | Optional | [LicenseKeyInventoryAvailability](../models/LicenseKeyInventoryAvailability.md#licensekeyinventoryavailability) | Stock for order lines that use imported license keys. Returned when reading an open or partially paid checkout session or launching an open session, while the order remains open and has not been paid in full. Keys held for the order count as available. For each pool, Flint divides available keys by the most keys any one line needs per unit, then rounds down. Components of a bundle that use the same pool count together. Flint checks each pool against the order's total demand. It reports the pool with the fewest purchase units within the highest-priority status, in order of out_of_stock, low_stock, then in_stock. This check holds no stock. Current stock of imported license keys for a purchase. Generated keys have no pool stock limit. `inventory_availability`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatainventory_availability). |
| `invoice_id` | Optional | string | ID of the invoice a session of type invoice collects payment for. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. |
| `is_in_recovery` | Required | boolean | Whether the checkout is in its payment recovery window after its deadline. The checkout credential can recover only an attempt it started. Merchant reads can also report a merchant-started attempt. |
| `legal` | Optional | [CheckoutLegalConfig](../models/CheckoutLegalConfig.md#checkoutlegalconfig) | The terms and policy links this session shows the buyer, and whether the buyer must accept the terms. Legal settings for a checkout: whether buyers must accept terms, and links to the terms, refund policy, shipping policy, and contract. |
| `merchant_icon` | Optional | [Image](../models/Image.md#image) | The merchant's square icon, shown in browser tabs and compact headers. Returned by `GET /v1/checkout-sessions/{checkout_session_id}` when the merchant has one; other responses and webhooks omit it. An image with its URL, size, and alt text. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `merchant_logo` | Optional | [Image](../models/Image.md#image) | The merchant's logo. Returned by `GET /v1/checkout-sessions/{checkout_session_id}` when the merchant has one; other responses and webhooks omit it. An image with its URL, size, and alt text. |
| `merchant_name` | Optional | string | The merchant's business name, which hosted checkout shows when `theme.title` is unset. Reads `Merchant` when the merchant has not set a business name. Returned by `GET /v1/checkout-sessions/{checkout_session_id}`; other responses and webhooks omit it. |
| `merchant_support` | Optional | [CheckoutMerchantSupport](../models/CheckoutMerchantSupport.md#checkoutmerchantsupport) | How the buyer can reach the merchant for help: the support email, phone, and URL the merchant set. Present on GET and PATCH responses when the merchant set at least one of them. Show it where your checkout tells the buyer to contact the merchant, such as an expired or closed checkout, or your receipt. Returned only to the checkout credential; never in webhook payloads. The merchant's support contact. Each field is omitted when the merchant has not set it. `merchant_support`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatamerchant_support). |
| `on_account_invoice_id` | Optional | string | ID of the invoice Flint issued when the buyer placed the order on account. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. |
| `on_account_terms` | Optional | [CheckoutOnAccountTerms](../models/CheckoutOnAccountTerms.md#checkoutonaccountterms) | The invoice terms shown to the buyer. Present when can_place_on_account is true, or after placement when the credential acts for the customer and the terms are available. If the placement response omits them, read the placed checkout session to retrieve them. Returned only to the checkout credential; never in webhook payloads. Invoice terms for an eligible on-account order. `on_account_terms`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedataon_account_terms). |
| `on_account_unavailable_reason` | Optional | string or null | The first reason this credential cannot place the order on account. Null when can_place_on_account is true. Present when payments.on_account_enabled is true. Returned only to the checkout credential; never in webhook payloads. Values: [10 declared values](#resolvepaymentlinkresponsedata-on_account_unavailable_reason-values). |
| `order_id` | Optional | string | ID of the order the session collects payment for, fixed at creation. Absent when the session has no order. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `page_origin` | Optional | string | Origin of the merchant's page for this headless or embedded checkout. Omitted when unset. |
| `pay_to_new_address_requires_verification` | Optional | boolean | Whether at least one saved card this checkout lists would be refused for the current delivery destination because the paying credential last confirmed a code more than 15 minutes ago. Request a code with purpose pay_to_new_address, without email or channel, and confirm it with this credential before paying. A Flint wallet card can still pay to an address in that wallet while this is true for a store saved card. Pickup and orders that ship nothing never require this verification. Returned only to the checkout credential. Returned only to the checkout credential; never in webhook payloads. |
| `payment_collection` | Optional | [BuyerPaymentCollection](../models/BuyerPaymentCollection.md#buyerpaymentcollection) | Guidance for collecting a payment source. Checkout-credential reads include it only while the session is open. Returned only to the checkout credential; never in webhook payloads. What a client needs to collect payment for a buyer's order. The `stripe` field holds the Stripe values. |
| `payment_intent_ids` | Optional | Array of string | IDs of the payment intents for the session's order. Absent when the order has none. Items: Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. |
| `payment_link_id` | Optional | string | ID of the payment link that started this session. Omitted from buyer reads when the session has ended after a failed bank payment. Also absent for sessions created without a payment link. Example: `"pl_01KEZF7C007WDMA5P9BPZ8J2AM"`. |
| `payment_link_image` | Optional | [Image](../models/Image.md#image) | The current image of the payment link that opened this session. Returned by `GET /v1/checkout-sessions/{checkout_session_id}` when that link has an image; other responses and webhooks omit it. An image with its URL, size, and alt text. |
| `payment_method_save` | Optional | [CheckoutPaymentMethodSave](../models/CheckoutPaymentMethodSave.md#checkoutpaymentmethodsave) | The card the buyer saved pending with this checkout's payment, and whether they confirmed it. Present on GET and PATCH responses after a payment that paid the order in full, or that was approved for the merchant to capture later, and saved a card this way. Without a number, confirmation requires an emailed code. A checkout whose payment is approved stays open until the capture. Returned only to the checkout credential; never in webhook payloads. A card the buyer saved with this checkout's payment that waits for a code. It works for nothing until the buyer confirms it with a code: request one with POST /v1/checkout-sessions/{checkout_session_id}/customer-verifications and purpose confirm_saved_payment_method. `payment_method_save`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatapayment_method_save). |
| `payment_return_url` | Optional | string | Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters. Format: `uri`. maxLength: `2048`. Example: `"https://example.com/receipt"`. |
| `payments` | Optional | [CheckoutPaymentConfig](../models/CheckoutPaymentConfig.md#checkoutpaymentconfig) | Configured payment options for merchant credentials; currently available payment options for the checkout credential. Payment settings for a checkout: the enabled payment options and a note shown with payment. |
| `prefill` | Optional | [CheckoutPrefill](../models/CheckoutPrefill.md#checkoutprefill) | Contact details and addresses to fill in for the buyer, who can change them. For a customer with saved addresses, Flint fills in any address you leave out, and reads include it. With quick_pay or subscription_plan and automatic tax on, a prefilled address sets the order's tax location. Not changed by what the buyer types; for that, read buyer_contact. customer_prefill is what the checkout credential reads from the customer record. |
| `problems` | Required | Array of [BuyerCheckoutProblemResource](../models/BuyerCheckoutProblemResource.md#buyercheckoutproblemresource) | Named conditions that affect checkout completion. Follow each problem's remediation action instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means another payment for the order must finish before this checkout can complete. When Flint cannot read the checkout's delivery, the read still succeeds and reports delivery_unreadable; its remediation says whether reading the session again can succeed, and its next action's reason_code names the error. |
| `promotion_config` | Optional | [CheckoutPromotionConfig](../models/CheckoutPromotionConfig.md#checkoutpromotionconfig) | Whether automatic promotions apply to this session and whether the buyer can enter promotion codes. Promotion settings for a checkout: whether automatic promotions apply and whether the buyer can apply promotion codes. |
| `recovery_expires_at` | Optional | string or null | When the restricted payment-attempt recovery window ends. `null` when the session has no recovery window. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `recovery_payment_attempt_id` | Optional | string | The payment attempt in the recovery window. Only merchant reads report a merchant-started attempt. Example: `"opat_01KEZF7C00B5PW9F2R8A4YSH5D"`. |
| `redirects` | Optional | [CheckoutRedirects](../models/CheckoutRedirects.md#checkoutredirects) | Where Flint Checkout sends the buyer. For embedded checkout, only success_url is accepted and it must be on page_origin. Embedded checkout reports cancel and expiry to the opening page through events. For headless checkout, use payment_return_url. Where hosted checkout sends the buyer. Not allowed when surface is headless; use payment_return_url. `redirects`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedataredirects). |
| `refunds` | Optional | Array of [BuyerRefund](../models/BuyerRefund.md#buyerrefund) | All buyer-visible refunds on this session’s order, including refunds made by the store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are none, and omitted from other responses and webhooks. A failed refund with failure_reason refund_abandoned could not be completed: tell the buyer to contact the store to get their money back. `refunds[]`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatarefunds). |
| `save_payment_method_requires_verification` | Optional | boolean | Whether saving a new card or using saved cards needs the buyer to confirm their email with a code. A new card can be saved pending with the payment and confirmed on the receipt; using saved cards still needs the code before paying. True when can_save_payment_method is true and the checkout acts for no customer for this credential: the merchant created it without one, and either the buyer has not confirmed an email with this credential, or the customer whose email they confirmed has since changed that email or been deleted. A credential other than the one a confirmation returned, such as the hosted checkout link opened on another device, reads true. Send the code with POST /v1/checkout-sessions/{checkout_session_id}/customer-verifications. False while the checkout acts for a customer, and whenever can_save_payment_method is false. Returned only to the checkout credential; never in webhook payloads. |
| `save_payment_method_types` | Optional | Array of string | What save_payment_method keeps, present when can_save_payment_method is true: card, a card the buyer types into checkout. Show the save option with that payment method only. A pay request that sends save_payment_method: true with Apple Pay, Google Pay, a bank account, or Affirm, through a confirmation token created with setup_future_usage none, still pays, and its payment attempt's payment_method_save reports not_saved. The values can grow. Returned only to the checkout credential; never in webhook payloads. Items values: `"card"`. |
| `setup_collection` | Optional | [BuyerSetupCollection](../models/BuyerSetupCollection.md#buyersetupcollection) | Guidance for collecting a payment method to save. Checkout-credential reads include it only while the session is open. Returned only to the checkout credential; never in webhook payloads. Client guidance for saving a payment method on the merchant's connected account. |
| `shop_id` | Optional | string | ID of the shop that started checkout. Example: `"shop_01KEZF7C005VQBPV4FZHDZPAHE"`. |
| `show_flint_mark` | Optional | boolean | Whether Flint's hosted pages show the Powered by Flint mark for this merchant. `false` when the merchant's agreement with Flint removes it. Returned by `GET /v1/checkout-sessions/{checkout_session_id}`; other responses and webhooks omit it. |
| `status` | Required | string | Where the session is in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a session that is not open ended. Values: `"open"`, `"paid"`, `"partially_paid"`, `"expired"`, `"closed"`, `"invalidated"`, `"placed"`. |
| `subscription_ids` | Optional | Array of string | IDs of subscriptions created by this session. Empty until provisioning finishes and for sessions paid before Flint recorded this link. This list can change without a session event or version change. Subscribe to subscription.created for new links. Items: Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |
| `subscription_plan_id` | Optional | string | ID of the subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for other types. Example: `"plan_01KEZF7C004CY5ZR33XST2AASV"`. |
| `subscription_terms` | Optional | [CheckoutSubscriptionTerms](../models/CheckoutSubscriptionTerms.md#checkoutsubscriptionterms) | Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order was created, so later plan changes do not alter them. Absent when the checkout starts no subscription. Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order was created, so later plan changes do not alter them. `subscription_terms`: [field definitions](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatasubscription_terms). |
| `superseding_checkout_session_id` | Optional | string | ID of the session that replaced this one. Present when `terminal_reason` is `superseded`. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. |
| `surface` | Required | string | How the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout from your page. A headless session uses your own checkout UI. Values: `"hosted"`, `"headless"`, `"embedded"`. |
| `tax` | Optional | [CheckoutSessionTax](../models/CheckoutSessionTax.md#checkoutsessiontax) | The session's tax settings. Omitted when the session sets none. Tax settings of a checkout session: whether it collects tax and any tax location the merchant fixed. |
| `terminal_reason` | Optional | string | Why the session ended. The checkout credential can still read its own closed, expired, or placed session. placed_on_account means the buyer placed the order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially succeeds outside the session. order_mutated applies when an edit closes or completes its order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A session already past expires_at ends with expired before the edit is applied. Values: [12 declared values](BuyerCheckoutSessionInput.md#buyercheckoutsessioninput-terminal_reason-values). |
| `theme` | Optional | [CheckoutTheme](../models/CheckoutTheme.md#checkouttheme) | The theme checkout renders with: your branding settings, with the session's `title`, `primary_color`, and `accent_color` over them. A session sets only those three; the other fields come from branding settings. Omitted when neither sets a value. Colors, corner radius, font family, and title that style a checkout, taken from the session or link theme or the merchant's branding settings. |
| `tip` | Optional | [CheckoutTipConfig](../models/CheckoutTipConfig.md#checkouttipconfig) | The tip options this session offers the buyer. Tip settings for a checkout: whether tips are enabled, the percent or fixed amount options, the default tip, and custom tips. |
| `type` | Required | string | What the session collects payment for, fixed at creation. Values: `"order"`, `"quick_pay"`, `"subscription_plan"`, `"invoice"`, `"payment_link"`, `"shop"`. |
| `updated_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `url` | Optional | string | Hosted checkout URL that carries a one-time launch credential. Send the buyer here to pay. Present only for hosted sessions read with a merchant credential that can manage checkout sessions. Launch results include it for hosted sessions: create, payment-link resolve, and invoice and return-resolution checkout. |
| `version` | Required | integer | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. |
| `checkout_auth_token` | Optional | string | Checkout credential. Send it as Authorization: Bearer &lt;checkout_auth_token>. Present on headless checkout launch and customer binding confirmation. Omitted on hosted checkout launch and when a saved-card confirmation keeps the current credential. |
| `remembered_buyer_token` | Optional | string | One-time identity token returned only when a successful code confirmation remembered the buyer. Store it on your backend or in an HttpOnly cookie. It never opens saved cards. minLength: `47`. maxLength: `47`. pattern: `^rbt_[A-Za-z0-9_-]{43}$`. |
| `checkout_order` | Optional | [BuyerOrder](../models/BuyerOrder.md#buyerorder) | The buyer order included when a payment link creates a new hosted checkout with include_checkout=true. A customer's purchase and its payment and fulfillment progress. `checkout_order`: [field definitions](../models/ResolvePaymentLinkResponse.md#resolvepaymentlinkresponsedatacheckout_order). |

#### ResolvePaymentLinkResponse.data on_account_unavailable_reason values

- `"verification_required"`
- `"customer_not_approved"`
- `"payment_terms_missing"`
- `"customer_email_missing"`
- `"order_not_eligible"`
- `"gift_card_applied"`
- `"currency_not_supported"`
- `"credit_limit_exceeded"`
- `"payment_in_progress"`
- `null`

### ResolvePaymentLinkResponse.data.active_payment_attempt

Field definitions: [BuyerCheckoutSessionLaunchResponse.data.active_payment_attempt](../models/BuyerCheckoutSessionLaunchResponse.md#buyercheckoutsessionlaunchresponsedataactive_payment_attempt).

### ResolvePaymentLinkResponse.data.buyer_contact

Field definitions: [CheckoutSessionResponse.data.buyer_contact](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatabuyer_contact).

### ResolvePaymentLinkResponse.data.delivery

Field definitions: [CheckoutSessionResponse.data.delivery](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatadelivery).

### ResolvePaymentLinkResponse.data.gift_card_challenge

Field definitions: [CheckoutSessionResponse.data.gift_card_challenge](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatagift_card_challenge).

### ResolvePaymentLinkResponse.data.inventory_availability

Field definitions: [CheckoutSessionResponse.data.inventory_availability](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatainventory_availability).

### ResolvePaymentLinkResponse.data.merchant_support

Field definitions: [CheckoutSessionResponse.data.merchant_support](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatamerchant_support).

### ResolvePaymentLinkResponse.data.on_account_terms

Field definitions: [CheckoutSessionResponse.data.on_account_terms](../models/CheckoutSessionResponse.md#checkoutsessionresponsedataon_account_terms).

### ResolvePaymentLinkResponse.data.payment_method_save

Field definitions: [CheckoutSessionResponse.data.payment_method_save](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatapayment_method_save).

### ResolvePaymentLinkResponse.data.redirects

Field definitions: [CheckoutSessionResponse.data.redirects](../models/CheckoutSessionResponse.md#checkoutsessionresponsedataredirects).

### ResolvePaymentLinkResponse.data.refunds[]

Field definitions: [CheckoutSessionResponse.data.refunds[]](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatarefunds).

### ResolvePaymentLinkResponse.data.subscription_terms

Field definitions: [CheckoutSessionResponse.data.subscription_terms](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatasubscription_terms).

### ResolvePaymentLinkResponse.data.checkout_order

The buyer order included when a payment link creates a new hosted checkout with include_checkout=true. A customer's purchase and its payment and fulfillment progress.

Field definitions: [shared fields](BuyerOrderResponse.md#buyerorderresponsedata).

### ResolvePaymentLinkResponse.data.checkout_order.active_payment_attempt

Field definitions: [BuyerSubscriptionPlanChangeResultResponse.data.order variant 1.active_payment_attempt](../models/BuyerSubscriptionPlanChangeResultResponse.md#buyersubscriptionplanchangeresultresponsedataorder-variant-1active_payment_attempt).

### ResolvePaymentLinkResponse.data.checkout_order.authorization_amounts

Field definitions: [OrderResponse.data.authorization_amounts](../models/OrderResponse.md#orderresponsedataauthorization_amounts).

### ResolvePaymentLinkResponse.data.checkout_order.available_store_credit[]

Field definitions: [OrderResponse.data.available_store_credit[]](../models/OrderResponse.md#orderresponsedataavailable_store_credit).

### ResolvePaymentLinkResponse.data.checkout_order.buyer_actions[]

Field definitions: [OrderResponse.data.buyer_actions[]](../models/OrderResponse.md#orderresponsedatabuyer_actions).

### ResolvePaymentLinkResponse.data.checkout_order.buyer_contact

Field definitions: [OrderResponse.data.buyer_contact](../models/OrderResponse.md#orderresponsedatabuyer_contact).

### ResolvePaymentLinkResponse.data.checkout_order.charges[]

Field definitions: [BuyerSubscriptionPlanChangeResultResponse.data.order variant 1.charges[]](../models/BuyerSubscriptionPlanChangeResultResponse.md#buyersubscriptionplanchangeresultresponsedataorder-variant-1charges).

### ResolvePaymentLinkResponse.data.checkout_order.deferred_promotions[]

Field definitions: [DisputeResponse.data.order variant 1.deferred_promotions[]](../models/DisputeResponse.md#disputeresponsedataorder-variant-1deferred_promotions).

### ResolvePaymentLinkResponse.data.checkout_order.delivery

Field definitions: [OrderResponse.data.delivery](../models/OrderResponse.md#orderresponsedatadelivery).

### ResolvePaymentLinkResponse.data.checkout_order.delivery_destination

Field definitions: [OrderResponse.data.delivery_destination](../models/OrderResponse.md#orderresponsedatadelivery_destination).

### ResolvePaymentLinkResponse.data.checkout_order.discounts[]

Field definitions: [OrderResponse.data.discounts[]](../models/OrderResponse.md#orderresponsedatadiscounts).

### ResolvePaymentLinkResponse.data.checkout_order.fulfillments[]

Field definitions: [BuyerSubscriptionPlanChangeResultResponse.data.order variant 1.fulfillments[]](../models/BuyerSubscriptionPlanChangeResultResponse.md#buyersubscriptionplanchangeresultresponsedataorder-variant-1fulfillments).

### ResolvePaymentLinkResponse.data.checkout_order.gift_card_settlements[]

Field definitions: [OrderResponse.data.gift_card_settlements[]](../models/OrderResponse.md#orderresponsedatagift_card_settlements).

### ResolvePaymentLinkResponse.data.checkout_order.gift_cards[]

Field definitions: [OrderResponse.data.available_store_credit[]](../models/OrderResponse.md#orderresponsedataavailable_store_credit).

### ResolvePaymentLinkResponse.data.checkout_order.line_items[]

Field definitions: [BuyerSubscriptionPlanChangeResultResponse.data.order variant 1.line_items[]](../models/BuyerSubscriptionPlanChangeResultResponse.md#buyersubscriptionplanchangeresultresponsedataorder-variant-1line_items).

### ResolvePaymentLinkResponse.data.checkout_order.loyalty

Declared alternatives: [OrderResponse.data.loyalty](../models/OrderResponse.md#orderresponsedataloyalty).

### ResolvePaymentLinkResponse.data.checkout_order.return_credit_settlements[]

Field definitions: [OrderResponse.data.return_credit_settlements[]](../models/OrderResponse.md#orderresponsedatareturn_credit_settlements).

### ResolvePaymentLinkResponse.data.checkout_order.tax

Field definitions: [BuyerSubscriptionPlanChangeResultResponse.data.order variant 1.tax](../models/BuyerSubscriptionPlanChangeResultResponse.md#buyersubscriptionplanchangeresultresponsedataorder-variant-1tax).

### ResolvePaymentLinkResponse.data.checkout_order.ticketed_event

Field definitions: [OrderResponse.data.ticketed_event](../models/OrderResponse.md#orderresponsedataticketed_event).

### ResolvePaymentLinkResponse.data.checkout_order.tips[]

Field definitions: [BuyerSubscriptionPlanChangeResultResponse.data.order variant 1.tips[]](../models/BuyerSubscriptionPlanChangeResultResponse.md#buyersubscriptionplanchangeresultresponsedataorder-variant-1tips).

### ResolvePaymentLinkResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

