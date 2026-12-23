[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ConfirmPaymentIntentResponse

A response containing `PaymentIntentWithAction` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [PaymentIntentWithAction](../models/PaymentIntentWithAction.md#paymentintentwithaction) | Resource, collection, or operation result returned by this request. One payment from a buyer, standalone or as a leg of an order. amount_money is the amount requested. Once the payment is authorized, authorized_money equals amount_money (on a payment intent canceled with cancellation_reason payment_returned, the authorization Flint released) and splits into captured_money (collected), capturable_money (still on hold), and released_money (returned without being charged), so authorized_money equals the sum of those three whenever the capture is at most the authorization. An overcapture (see request_overcapture) has capturable_money and released_money zero and captured_money above authorized_money. Reconcile revenue from captured_money. `data`: [field definitions](../models/ConfirmPaymentIntentResponse.md#confirmpaymentintentresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### ConfirmPaymentIntentResponse.data

Resource, collection, or operation result returned by this request. One payment from a buyer, standalone or as a leg of an order. amount_money is the amount requested. Once the payment is authorized, authorized_money equals amount_money (on a payment intent canceled with cancellation_reason payment_returned, the authorization Flint released) and splits into captured_money (collected), capturable_money (still on hold), and released_money (returned without being charged), so authorized_money equals the sum of those three whenever the capture is at most the authorization. An overcapture (see request_overcapture) has capturable_money and released_money zero and captured_money above authorized_money. Reconcile revenue from captured_money.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `add_on_fees` | Optional | Array of [PaymentAddOnFee](../models/PaymentAddOnFee.md#paymentaddonfee) | Itemized invoice, subscription, and automatic tax fees collected with this payment. Available to the merchant only. Empty until fees settle or when no add-ons apply. Refunds do not return or revise these fees. Absent until Flint has determined and verified the fee. If Flint can't verify it when you read the payment intent, the field is omitted rather than shown unverified; read the payment intent again later. |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The amount requested from the buyer, including any tip_money. Capturing doesn't change it: after a partial capture it still shows the requested amount, and captured_money shows what was collected. On a standalone payment intent, PATCH can change it only before the first confirmation attempt. An amount_money or tip_money change that leaves too little for stored splits returns LIMIT_EXCEEDED at the changed field with minimum_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `authorization_expires_at` | Optional | string | Effective Flint deadline to capture a manual-capture hold: the earlier of the provider capture deadline and any order resource guarantee. Order guarantees last at most 24 hours from the payment attempt start and may end earlier. Capture is refused at or after this time, even while status is requires_capture. Omitted until a hold is placed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `authorized_at` | Optional | string | When the processor authorized the payment. Absent until then. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `authorized_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The amount the processor authorized. It always equals amount_money and doesn't change once set, even when a capture collects more. On a payment intent canceled with cancellation_reason payment_returned, it equals the authorization Flint released instead. Absent until the payment is authorized, and on payments canceled before authorization. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `cancellation_reason` | Optional | string | Flint-normalized reason the payment intent was canceled. Present only while status is canceled. A cancellation without a specific reason returns payment_canceled. Absent while last_payment_error.code is payment_blocked and Flint has not identified money to return. Unknown processor values are returned as payment_canceled. Values: [9 declared values](#confirmpaymentintentresponsedata-cancellation_reason-values). |
| `capturable_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The part of the authorization you can still capture. Positive only while status is requires_capture, and zero after you capture or cancel or the authorization expires. The authorization lapses at authorization_expires_at, and a capture attempted after that fails even if this is positive. Absent until the payment is authorized. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `capture_method` | Optional | string | When money is collected. Defaults to automatic. Values: `"automatic"`, `"manual"`. |
| `captured_at` | Optional | string | When money was captured. For automatic capture, this is when the payment succeeded. Absent until capture. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `captured_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The amount collected from the buyer, including captured_tip_money. Reconcile revenue and print receipts from this amount, not amount_money. Zero while a hold is open, and positive whenever status is succeeded. After an overcapture it is above authorized_money. Also positive on a payment intent canceled with cancellation_reason payment_returned: Flint captured the money and is returning it through a refund with reason payment_returned. processing_fee_money, merchant_net_money, and refunds are based on it. Absent until the payment is authorized. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `captured_tip_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The part of captured_money that is a tip: the capture's tip_money when it sent one, otherwise the tip the authorization carried, at most captured_money. tip_money keeps the tip the authorization carried. Refunds return it last. Absent until the payment is captured. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `card_fingerprint` | Optional | string | Fingerprint of the card used on the latest authorized or successful attempt, scoped to your merchant and environment. It uses the same value as PaymentMethod.fingerprint and risk card-fingerprint lists. Absent when no card was authorized or charged, or when no fingerprint was recorded. |
| `checkout_session_id` | Optional | string | Flint checkout session ID associated with this payment, when present. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. |
| `created_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `customer` | Optional | [ExpandedCustomerSummary](../models/ExpandedCustomerSummary.md#expandedcustomersummary) or null | The linked customer. Returned only with expand=customer. Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. `customer`: [declared alternatives](../models/PaymentIntentResponse.md#paymentintentresponsedatacustomer). |
| `customer_id` | Optional | string | Customer linked to this payment intent. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `customer_presence` | Required | string | Whether the customer was present for the most recent confirmation. absent means Flint charged a saved card without them, as a merchant-initiated payment on its stored credential. Subscription renewals and automatic invoice charges are absent, and other payments are absent only when confirmed or paid with customer_presence absent. A customer who pays any of them with a card they enter makes it present. Each confirmation sets it again. Values: `"present"`, `"absent"`. |
| `dispute_status` | Optional | string | Dispute state of this payment. none means no dispute or inquiry is open or recorded. The inquiry_ values track an issuer inquiry or early warning that isn't a chargeback. Read the dispute with GET /v1/disputes for its deadline and evidence. Values: [10 declared values](#confirmpaymentintentresponsedata-dispute_status-values). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `null` when no external reference ID has been set on the payment intent. minLength: `1`. maxLength: `255`. Example: `"warehouse-1842"`. |
| `failed_attempt_count` | Optional | integer | All-time failed-attempt count. Present on merchant reads; omitted for buyer credentials. Format: `int64`. |
| `failed_attempts` | Optional | Array of [FailedPaymentAttempt](../models/FailedPaymentAttempt.md#failedpaymentattempt) | Newest 50 failed attempts, newest first, with merchant-only card and buyer evidence frozen at admission. Older attempts can be included in failed_attempt_count. `failed_attempts[]`: [field definitions](../models/PaymentIntentResponse.md#paymentintentresponsedatafailed_attempts). |
| `fulfillment_hold` | Optional | [PaymentFulfillmentHold](../models/PaymentFulfillmentHold.md#paymentfulfillmenthold) | Present when a payment provider asked Flint to pause fulfillment for this payment. While its status is active, open fulfillments on the order are on hold with reason payment_review. payment_intent.fulfillment_hold_updated is sent when the hold starts and when it lifts. A hold on fulfillment tied to a payment, with the reason, the action required, and whether the hold is active or released. `fulfillment_hold`: [field definitions](../models/PaymentIntentResponse.md#paymentintentresponsedatafulfillment_hold). |
| `idempotency_key` | Required | string or null | The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field. |
| `invoice` | Optional | [ExpandedInvoiceSummary](../models/ExpandedInvoiceSummary.md#expandedinvoicesummary) or null | The linked invoice. Returned only with expand=invoice. Present only when `expand` includes `invoice`; `null` when expanded and there is no related invoice. `invoice`: [declared alternatives](../models/PaymentIntentResponse.md#paymentintentresponsedatainvoice). |
| `invoice_id` | Optional | string | Invoice this payment intent collects, when it pays an invoice. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. |
| `invoice_schedule_entry_id` | Optional | string | The invoice installment this payment collects. Example: `"invse_01KEZF7C006JCPQBD8VZ0RNT6R"`. |
| `last_payment_error` | Required | [PaymentErrorSummary](../models/PaymentErrorSummary.md#paymenterrorsummary) or null | Most recent payment error. Null when no payment error is recorded. `last_payment_error`: [declared alternatives](../models/PaymentIntentResponse.md#paymentintentresponsedatalast_payment_error). |
| `latest_order_payment_attempt_id` | Optional | string or null | The order payment attempt that most recently used this payment intent. Start times count to the second; of attempts that started in the same second, the one with the highest order_payment_attempt_id is named. `null` when no attempt has used it yet; omitted for payment intents without an order. It changes only when an attempt starts using this payment intent, which advances version. Returned with merchant credentials; omitted with buyer and checkout credentials. Example: `"opat_01KEZF7C00B5PW9F2R8A4YSH5D"`. |
| `merchant_id` | Optional | string | Merchant that owns this payment intent. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `merchant_net_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | What you keep from the payment at capture. On a succeeded payment, subtract processing_fee_money, every amount in add_on_fees, platform_fee.amount_money, and each split commitment from captured_money. On your own Stripe account, this amount also subtracts provider_fee_money. To reconcile this amount, use the payment balance transaction's net_money. If Flint returns an overcollected application fee after a partial capture made in Stripe, add the fee credit's net_money. If cancellation_reason is payment_returned on your own Stripe account, the net uses the fees charged at capture, including any original platform fee. Live, succeeded and fully_reversed splits commit their whole amount. Splits canceled with payment_not_completed or install_revoked commit nothing. A failed split commits only money already taken back before failure. Its remainder returns to the collecting merchant. Payment refunds, disputes, and other later assessments or credits are separate balance effects. Absent until Flint verifies the applicable fees, including Stripe's fee on your own account. Read the payment intent again later if the field is absent. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `metadata` | Optional | Map of string | Caller-owned metadata. Keys starting with flint_ are reserved for Flint and aren't returned. Always present with merchant credentials. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/PaymentIntentResponse.md#paymentintentresponsedatametadata). |
| `order` | Optional | [ExpandedOrderSummary](../models/ExpandedOrderSummary.md#expandedordersummary) or null | The linked order. Returned only with expand=order. Present only when `expand` includes `order`; `null` when expanded and there is no related order. `order`: [declared alternatives](../models/PaymentIntentResponse.md#paymentintentresponsedataorder). |
| `order_edit_id` | Optional | string | The order edit whose balance this payment collects. Omitted when this payment doesn't collect an edit's balance. Example: `"oed_01KEZF7C00A6BQ4TBGWFDJ944A"`. |
| `order_id` | Optional | string | Order this payment intent belongs to. Create it through the order and confirm it with POST /v1/orders/{order_id}/pay. Capture and cancel use POST /v1/payment-intents/{payment_intent_id}/capture or /cancel for every payment intent. Order-owned intents accept PATCH for metadata and external_reference_id. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `origin` | Required | string | Always `flint`. Flint created this payment intent, even if the payment was later captured outside Flint. Values: `"flint"`, `"provider_dashboard"`, `"imported"`. |
| `overcapture` | Optional | [PaymentIntentOvercapture](../models/PaymentIntentOvercapture.md#paymentintentovercapture) | Whether one capture can collect more than the authorization, and the most it can collect. Present once a payment with request_overcapture true is authorized. Read it to show the limit; capture enforces it. Whether one capture can collect more than the authorization. |
| `payment_flow` | Required | string | How the payment was started. Fixed when the payment intent is created. Values: `"checkout"`, `"payment_link"`, `"shop"`, `"invoice"`, `"subscription_initial"`, `"subscription_renewal"`, `"virtual_terminal"`, `"api"`. |
| `payment_intent_id` | Required | string | Flint payment intent ID. Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. |
| `payment_options` | Required | Array of string | Payment options the buyer can use for this payment. Items values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`, `"card_present"`. |
| `payment_source` | Optional | [PaymentSourceSummary](../models/PaymentSourceSummary.md#paymentsourcesummary) | Summary of the card or bank account used for the payment. Absent until a payment source is attached. A summary of the payment source used for a payment, by funding-method family, with card or bank account display details. |
| `platform_fee` | Optional | [PaymentIntentPlatformFee](../models/PaymentIntentPlatformFee.md#paymentintentplatformfee) | The platform fee a partner app charges on this payment, when it created the payment with an install token and a fee. Absent when the payment carries none. Returned only to merchant credentials; omitted for buyer and checkout credentials. The platform fee a partner app charges on this payment. The merchant pays it beside processing_fee_money and add_on_fees, and merchant_net_money subtracts it. `platform_fee`: [field definitions](../models/PaymentIntentResponse.md#paymentintentresponsedataplatform_fee). |
| `processing_fee_details` | Optional | Array of [PaymentProcessingFeeDetail](../models/PaymentProcessingFeeDetail.md#paymentprocessingfeedetail) | Applied processing fee components, each with type and amount_money. Amounts sum exactly to processing_fee_money. Conditional components appear only when applied. Derived from immutable pricing inputs retained at fee computation, including historical payments with those inputs. Omitted when no verified fee or retained inputs are available. For sum-before-rounding rates, percentages use differences between successive rounded cumulative amounts in formula order. Minimums and caps adjust base; split concessions reduce components in formula order. |
| `processing_fee_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The fee Flint charges to process this payment. On your own Stripe account, this is Flint's fee only. Stripe bills its fee separately, and Flint reports it in provider_fee_money once recorded. For Flint-priced payments, this is the all-in processing fee. The fee is final once the card payment is captured or the ACH payment succeeds. Canceled payments and failures before success have no fee, except when cancellation_reason is payment_returned. In that case this field shows the fee charged at capture, and Flint returns it to your balance separately. Invoice, subscription, and automatic tax fees appear in add_on_fees. Refunding the payment does not return or revise the processing fee. When Flint corrects an overcollection after a partial capture made in Stripe, this field shows the fee on the captured amount once Flint verifies the correction. Absent until Flint verifies its fee. Read the payment intent again later if the field is absent. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `provider_fee_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The processing fee Stripe charged directly on your own Stripe account for this payment. With merchant credentials, this field shows the verified fee from the payment's balance transaction, including zero when Stripe charged nothing. Absent on other accounts and while Flint is waiting to verify the payment's fees. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `reader_id` | Optional | string | The reader the payment is or was last presented on. Set when Flint presents it and kept afterward. While processing or requires_action with a reader_id and no payment_source.card.card_present, the payment is on that reader now. After a card is read, the payment can stay processing while Flint captures it. Example: `"rdr_01KEZF7C007JA0G24M7SD6P46C"`. |
| `receipt_email` | Optional | string or null | Email address for this payment's receipt. When it isn't set, Flint uses the customer's email. `null` when no receipt email has been set on the payment intent. Format: `email`. maxLength: `255`. Example: `"buyer@example.com"`. |
| `refund_expires_at` | Optional | string or null | Last time Flint can refund this payment through the original payment method. A refund submitted at exactly this time is accepted; after it, refunds through the original payment method are refused. Today only Affirm has a refund window: 120 days after the payment settles. `null` when the method has no refund window, the payment has not succeeded with captured money, or its capture time is missing. Always present with merchant credentials. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `refund_status` | Optional | string | How much of captured_money has been refunded to the original payment method, based on refunded_money. Values: `"none"`, `"partially_refunded"`, `"refunded"`. |
| `refunded_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Total refunded to the original payment method against captured_money, including processor refunds still pending. Failed and canceled refunds aren't counted. Zero when nothing has been refunded. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `released_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The part of the authorization returned to the buyer without being charged: the uncaptured remainder after a partial capture, or the whole authorization after a cancellation or expiry. It was never collected, so it needs no refund and can't be captured later. Zero after a capture at or above the authorization. Absent until the payment is authorized. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `remaining_refundable_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The amount available for an amount refund on this payment. Accounts for pending and completed refunds, order reservations, retained refund adjustments, invoice limits, and funds assigned to standalone gift card loads. Present on merchant payment detail reads when status is succeeded, including when the amount is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `request_overcapture` | Optional | boolean | Whether one capture may collect more than the authorization where the card network allows it. Fixed at create. Always present with merchant credentials; omitted with buyer and checkout credentials. |
| `return_id` | Optional | string | Flint return ID associated with this payment, when present. Example: `"ret_01KEZF7C00PG93650ZKVQNGF7X"`. |
| `return_resolution_id` | Optional | string | The return resolution whose balance this payment collects. Set for exchange balances and corrections. Example: `"retres_01KEZF7C00C7RZJN31W9SGMEQ3"`. |
| `risk` | Optional | [PaymentRisk](../models/PaymentRisk.md#paymentrisk) or null | Risk assessment. Always present with merchant credentials. `null` when the payment intent's latest payment attempt has no completed risk assessment, such as before its first confirmation. Omitted with the checkout credential. `risk`: [declared alternatives](../models/PaymentIntentResponse.md#paymentintentresponsedatarisk). |
| `selected_payment_option` | Optional | string | The payment option the most recent confirmation used. Absent until the payment intent is first confirmed. Values: `"card"`, `"apple_pay"`, `"google_pay"`, `"affirm"`, `"ach_debit"`, `"card_present"`. |
| `splits` | Optional | Array of [PaymentSplit](../models/PaymentSplit.md#paymentsplit) | Top-level PaymentSplit children in their current state, embedded whole. Empty when the payment has no splits. Child changes do not send payment_intent.updated. Omitted for buyer and checkout credentials. `splits[]`: [field definitions](../models/PaymentIntentResponse.md#paymentintentresponsedatasplits). |
| `statement_descriptor` | Required | string or null | The text shown on the buyer's card or bank statement for this payment. `null` until the charge is created. `null` when the provider supplies no descriptor. Frozen when the charge is created. |
| `status` | Required | string | Lifecycle status. requires_payment_method covers both a new payment intent and one whose last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are final. Refunds and disputes never change status. Values: `"requires_payment_method"`, `"requires_confirmation"`, `"requires_action"`, `"processing"`, `"requires_capture"`, `"canceled"`, `"succeeded"`, `"expired"`. |
| `subscription_id` | Optional | string | The subscription whose billing charged this payment: its first charge, a renewal, a retry or a setup fee. Not set for the checkout payment that created a subscription. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |
| `support_reference` | Required | string | Opaque payment reference to share with merchant support. Do not parse its format. |
| `supported_actions` | Required | Array of string | Verbs this payment intent accepts now, each a POST to /v1/payment-intents/{payment_intent_id}/{action}. The list includes stored order facts and can change without a payment intent version change. During a merchant review that pauses captures, live responses omit capture. Order legs list confirm when a single leg can pay the order or an open attempt can continue it. Several unpaid legs, selected gift cards, or automatic tax with a leg below the balance require pay_order instead. Invoice payments list only cancel. An unused first-period subscription payment lists cancel once the subscription is canceled. Order edit payments list confirm while awaiting payment details or action. A listed action can still be refused due to an open risk review, an order payment attempt, a closed order, or the merchant account. A managed_by_owner refusal names the owner and its command in remediation.next_actions. The merchant list is credential-independent. Checkout credentials receive that list filtered to confirm and cancel on their own session's intents, never capture. Customer sessions omit this field. New actions may be added. Items values: `"confirm"`, `"capture"`, `"cancel"`. |
| `tip_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) or null | Portion of amount_money that is a tip. Uses amount_money's currency and is at most amount_money. `null` when no tip is set, and for an order payment until its payment attempt has moved past requires_payment_method and requires_confirmation. An order payment without a tip can return an amount of 0 instead. |
| `transaction_purpose` | Optional | string | Why a bank debit is taken. Set only when payment_options includes ach_debit, and fixed once the payment intent exists. Values: `"goods"`, `"services"`, `"other"`. |
| `updated_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. |
| `current_payment_action` | Required | [PendingPaymentAction](../models/PendingPaymentAction.md#pendingpaymentaction) or null | Typed browser authority for this payment's current action, including an order leg. Complete it, then call the same confirm endpoint without payment_source. `null` when no buyer action is needed or Flint cannot produce the action yet. If status is requires_action and this is `null`, call confirm again without payment_source. `current_payment_action`: [declared alternatives](../models/ConfirmPaymentIntentResponse.md#confirmpaymentintentresponsedatacurrent_payment_action). |

#### ConfirmPaymentIntentResponse.data cancellation_reason values

- `"requested_by_customer"`
- `"duplicate"`
- `"fraudulent"`
- `"abandoned"`
- `"invoice_payment_failed"`
- `"invoice_voided"`
- `"order_closed"`
- `"payment_canceled"`
- `"payment_returned"`

#### ConfirmPaymentIntentResponse.data dispute_status values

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

### ConfirmPaymentIntentResponse.data.customer

Declared alternatives: [PaymentIntentResponse.data.customer](../models/PaymentIntentResponse.md#paymentintentresponsedatacustomer).

### ConfirmPaymentIntentResponse.data.failed_attempts[]

Field definitions: [PaymentIntentResponse.data.failed_attempts[]](../models/PaymentIntentResponse.md#paymentintentresponsedatafailed_attempts).

### ConfirmPaymentIntentResponse.data.fulfillment_hold

Field definitions: [PaymentIntentResponse.data.fulfillment_hold](../models/PaymentIntentResponse.md#paymentintentresponsedatafulfillment_hold).

### ConfirmPaymentIntentResponse.data.invoice

Declared alternatives: [PaymentIntentResponse.data.invoice](../models/PaymentIntentResponse.md#paymentintentresponsedatainvoice).

### ConfirmPaymentIntentResponse.data.last_payment_error

Declared alternatives: [PaymentIntentResponse.data.last_payment_error](../models/PaymentIntentResponse.md#paymentintentresponsedatalast_payment_error).

### ConfirmPaymentIntentResponse.data.metadata

Field definitions: [PaymentIntentResponse.data.metadata](../models/PaymentIntentResponse.md#paymentintentresponsedatametadata).

### ConfirmPaymentIntentResponse.data.order

Declared alternatives: [PaymentIntentResponse.data.order](../models/PaymentIntentResponse.md#paymentintentresponsedataorder).

### ConfirmPaymentIntentResponse.data.platform_fee

Field definitions: [PaymentIntentResponse.data.platform_fee](../models/PaymentIntentResponse.md#paymentintentresponsedataplatform_fee).

### ConfirmPaymentIntentResponse.data.risk

Declared alternatives: [PaymentIntentResponse.data.risk](../models/PaymentIntentResponse.md#paymentintentresponsedatarisk).

### ConfirmPaymentIntentResponse.data.splits[]

Field definitions: [PaymentIntentResponse.data.splits[]](../models/PaymentIntentResponse.md#paymentintentresponsedatasplits).

### ConfirmPaymentIntentResponse.data.current_payment_action

Typed browser authority for this payment's current action, including an order leg. Complete it, then call the same confirm endpoint without payment_source. `null` when no buyer action is needed or Flint cannot produce the action yet. If status is requires_action and this is `null`, call confirm again without payment_source.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `action_type` | Conditional | string | Product-level action type. payment_authentication applies to a payment leg; payment_method_authentication applies to saving a future-billing payment method. card_presentment means present the card on the Tap to Pay reader in your app. Values: `"payment_authentication"`, `"payment_method_authentication"`, `"card_presentment"`. |
| `client_action` | Conditional | Alternative shapes (see declared variants) | How to finish this step before continuing through Flint. Flint's API returns a Stripe client secret only for client_action_type stripe. The url branch carries a bearer URL; Stripe's authentication page receives what it needs to run the challenge. How to finish a payment step. Flint's API returns a Stripe client secret only for client_action_type stripe. With url, Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with cancellation_reason payment_returned. `client_action`: [declared alternatives](../models/OrderResponse.md#orderresponsedataactive_payment_attemptpending_actionsclient_action). |
| `expires_at` | Conditional | string | When this step stops working. For a standalone payment intent, 12 hours after the step was created; for an order payment, when its attempt is canceled. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `pending_action_id` | Conditional | string | Stable Flint action ID. Use this to deduplicate a repeated action projection while resuming an attempt. Example: `"pendact_01KEZF7C00SVMRXWKVZX6R9822"`. |
| `subject` | Conditional | [PendingPaymentActionSubject](../models/PendingPaymentActionSubject.md#pendingpaymentactionsubject) | The attempt subject that requires client action. Exactly one of payment_intent or setup_payment_source is present. Typed subject for a pending order payment action. Exactly one subject is present. |

### ConfirmPaymentIntentResponse.data.current_payment_action variant 1

anyOf PendingPaymentAction: Client-side action required before continuing a payment. Resume an order through PayOrder with order_payment_attempt_id, or continue a standalone PaymentIntent through its confirm endpoint without a replacement credential..

- Required: `action_type`, `client_action`, `expires_at`, `pending_action_id`, `subject`.

### ConfirmPaymentIntentResponse.data.current_payment_action variant 2

anyOf variant 2.

- Undeclared: `action_type`, `client_action`, `expires_at`, `pending_action_id`, `subject`.
- Value shape: null. Typed browser authority for this payment's current action, including an order leg. Complete it, then call the same confirm endpoint without payment_source. `null` when no buyer action is needed or Flint cannot produce the action yet. If status is requires_action and this is `null`, call confirm again without payment_source. 

### ConfirmPaymentIntentResponse.data.current_payment_action variant 1.client_action

Declared alternatives: [OrderResponse.data.active_payment_attempt.pending_actions[].client_action](../models/OrderResponse.md#orderresponsedataactive_payment_attemptpending_actionsclient_action).

### ConfirmPaymentIntentResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

