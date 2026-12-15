[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## InvoiceActivityListResponse

A page of `InvoiceActivity` objects.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | Array of [InvoiceActivity](../models/InvoiceActivity.md#invoiceactivity) | Resource, collection, or operation result returned by this request. `data[]`: [field definitions](../models/InvoiceActivityListResponse.md#invoiceactivitylistresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `next_page_token` | Optional | string | Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no next page. |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### InvoiceActivityListResponse.data[]

Read-only invoice history row for timeline rendering and debugging. Detail fields are present only on the activity types their descriptions list. The invoice and the referenced resources remain authoritative for state and money movement.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `activity_type` | Required | string | What happened. other means an activity this API version doesn't describe yet. New values may be added; treat an unrecognized value like `other`. Values: [32 declared values](InvoiceActivityInput.md#invoiceactivityinput-activity_type-values). |
| `actor_id` | Optional | string | Merchant ID of the actor, when actor_type is merchant. Some system activities also carry the merchant ID. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `actor_type` | Optional | string | Who performed the activity: the merchant (an API key or dashboard user), the buyer, or Flint on a schedule or in response to a payment event. Absent when no actor was recorded. Example: `"merchant"`. Values: `"merchant"`, `"buyer"`, `"system"`. |
| `amount_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Amount of the payment, credit allocation, refund, or late fee. Present on payment_applied, payment_failed, payment_canceled, payment_returned, credit_note_allocated, credit_note_allocation_reversed, manual_payment_recorded, manual_payment_reversed, refund_succeeded, late_fee_assessed, and late_fee_waived, and on updated when a card refund changed or a credit note refund was requested. On payment_canceled this is the attempted amount. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `cancellation_reason` | Optional | string | Why the attempt ended. Present on payment_canceled. The value is expired when the attempt reached its expiry, or payment_canceled when no specific reason was recorded. Values: [10 declared values](#invoiceactivitylistresponsedata-cancellation_reason-values). |
| `channel` | Optional | string | Delivery channel. Present on delivery_sent and reminder_sent. Values: `"email"`. |
| `checkout_session_id` | Optional | string | Checkout session the buyer paid through. Present on payment_attempt_started for hosted payments. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. |
| `collection_block_reason` | Optional | string | Why collection was blocked or unblocked. Present on collection_blocked and collection_block_resolved. Values: `"inventory_unavailable"`, `"inventory_restored"`. |
| `created_at` | Required | string | When the activity happened. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `credit_note_allocation_id` | Optional | string | The reversed credit note allocation. Present on credit_note_allocation_reversed. Example: `"cna_01KEZF7C00EH6DMS9BD8F72CMA"`. |
| `credit_note_id` | Optional | string | Credit note that changed the balance. Present on credit_note_allocated, credit_note_allocation_reversed, and on updated when a credit note refund was requested or changed. Example: `"cn_01KEZF7C00N1TRRCVDNY8S471H"`. |
| `credit_note_number` | Optional | string | Number printed on the credit note. Present on credit_note_allocated and credit_note_allocation_reversed. |
| `credited_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Total credit applied to the invoice. Present on credited. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `description` | Required | string | Human-readable Flint description of the activity. |
| `dispute_id` | Optional | string | Bank return case. Present on payment_returned. Example: `"du_01KEZF7C00DEJSF1KTXRT4BBQD"`. |
| `due_at` | Optional | string | Due date that triggered the activity. Present on overdue, reminder_due, and late_fee_due. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `error_code` | Optional | string | Public error code of the failed scheduled issue. Present on issue_failed. |
| `expected_amount_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Amount the processing payment is expected to settle. Present on payment_processing. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `invoice_activity_id` | Required | string | Flint invoice activity ID. IDs begin with inevt_. Example: `"inevt_01KEZF7C00RQVKGDVE88YNX9FQ"`. |
| `invoice_delivery_attempt_id` | Optional | string | The delivery attempt that sent the email. Present on delivery_sent and reminder_sent. Example: `"indel_01KEZF7C001BBS41T0ZVY8VMEQ"`. |
| `invoice_id` | Required | string | Invoice whose history contains this activity and owns its referenced delivery attempt, late fee, or manual payment. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. |
| `invoice_late_fee_id` | Optional | string | The late fee. Present on late_fee_assessed and late_fee_waived. Example: `"inlf_01KEZF7C00NVR97MBH5AHR4W1X"`. |
| `invoice_manual_payment_id` | Optional | string | The manual payment. Present on manual_payment_recorded and manual_payment_reversed. Example: `"omp_01KEZF7C007J18203RBJKB9TYE"`. |
| `invoice_payment_attempt_id` | Optional | string | The payment attempt. Present on payment_attempt_started, payment_processing, payment_failed, and payment_canceled. Example: `"invpa_01KEZF7C00PMWEDPAYYEKDTPBX"`. |
| `invoice_schedule_entry_id` | Optional | string | Schedule entry the activity applies to. Present on overdue, reminder_due, late_fee_due, late_fee_assessed, and late_fee_waived when the invoice has a payment schedule. Example: `"invse_01KEZF7C006JCPQBD8VZ0RNT6R"`. |
| `payment_failure_code` | Optional | string | Public payment failure code, when known. Present on payment_failed. |
| `payment_intent_id` | Optional | string | Payment intent whose funds were applied or returned. Present on payment_applied and payment_returned, and on payment_canceled when an intent was linked. Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. |
| `rail` | Optional | string | Payment rail. Present on payment_processing, payment_failed, and payment_returned. Values: `"card"`, `"ach_debit"`. |
| `refund_id` | Optional | string | Related refund. Present on refund_succeeded, and on updated when a card refund changed or a credit note refund was requested or changed. Read the refund for its current status. Example: `"ref_01KEZF7C003DTD59WKYHEXYQ1K"`. |
| `to_email` | Optional | string | Recipient of the email. Present on delivery_sent and reminder_sent. |
| `written_off_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Balance written off. Present on marked_uncollectible. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

#### InvoiceActivityListResponse.data[] cancellation_reason values

- `"requested_by_customer"`
- `"duplicate"`
- `"fraudulent"`
- `"abandoned"`
- `"invoice_payment_failed"`
- `"invoice_voided"`
- `"order_closed"`
- `"payment_canceled"`
- `"payment_returned"`
- `"expired"`

### InvoiceActivityListResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

