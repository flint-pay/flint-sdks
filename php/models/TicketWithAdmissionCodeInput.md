[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## TicketWithAdmissionCodeInput

A ticket with the admission code a rotation just minted.

An individual admission, a top-level child of an order. Merchant reads and webhooks never include the bearer admission code.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `admission_code` | Optional | string | The ticket's 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret: only the paid checkout session's own paying credential receives it, on its own order's tickets that aren't voided. A checkout credential from a launch URL a merchant reads or requests after payment never does. Returned only to the checkout credential; never in webhook payloads. minLength: `16`. minLength: `19`. maxLength: `19`. The new bearer admission code, formatted as XXXX-XXXX-XXXX-XXXX. Returned only by the rotation that minted it, and by a retry of that rotation within 24 hours while the ticket is unchanged; omitted otherwise. Encode it in a QR code without hyphens, and treat it like a password. The ticket's 16-character Crockford base32 admission code, the value its QR code holds. A bearer secret: only the paid checkout session's own paying credential receives it, on its own order's tickets that aren't voided. A checkout credential from a launch URL a merchant reads or requests after payment never does. Returned only to the checkout credential; never in webhook payloads. minLength: `16`. minLength: `19`. maxLength: `19`. The new bearer admission code, formatted as XXXX-XXXX-XXXX-XXXX. Returned only by the rotation that minted it, and by a retry of that rotation within 24 hours while the ticket is unchanged; omitted otherwise. Encode it in a QR code without hyphens, and treat it like a password. |
| `admission_code_last4` | Required | string | Last four characters of the current admission code. |
| `attendee_name` | Required | string or null | Optional attendee name. Null when not supplied. minLength: `1`. maxLength: `200`. |
| `check_in_method` | Required | string or null | How the ticket was admitted. Voiding a ticket preserves its check-in method. Null when there is no check-in on record. Values: `"admission_code"`, `"manual"`. `check_in_method`: [declared alternatives](../models/TicketInput.md#ticketinputcheck_in_method). |
| `checked_in_at` | Required | string or null | When the ticket was admitted. Voiding a ticket preserves its check-in time. Null when there is no check-in on record. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `created_at` | Required | string | When the ticket was issued. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `order` | Optional | [ExpandedOrderSummaryInput](../models/ExpandedOrderSummaryInput.md#expandedordersummaryinput) | Order summary, present only with expand=order. Requires commerce.orders.read. An order's summary fields, including status, payment and refund status, and pricing and settlement amounts, returned when the order is expanded. |
| `order_id` | Required | string | The order that purchased this ticket. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `order_line_item_id` | Required | string | The purchased ticket tier. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. |
| `payment_link_id` | Required | string | The event payment link. Example: `"pl_01KEZF7C007WDMA5P9BPZ8J2AM"`. |
| `payment_link_line_item_key` | Optional | string | The payment link's line item key at purchase. Use it with payment_link_id to identify the tier when names repeat. Omitted when the order line has no stored key. |
| `status` | Required | string | The admission lifecycle. Values: `"issued"`, `"checked_in"`, `"voided"`. |
| `supported_actions` | Required | Array of string | Actions currently offered for this ticket. Items values: `"check_in"`, `"undo_check_in"`, `"void"`. |
| `ticket_id` | Required | string | Unique ticket identity with the tkt_ prefix. Example: `"tkt_01KEZF7C00AWVKS6GAX8RMEBZ8"`. |
| `ticket_number` | Required | string | The event prefix and sequence, such as GAL001. Numbers are never reused and do not authorize entry. |
| `tier_name` | Optional | string | Name of the ticket tier on the purchased order line. |
| `updated_at` | Required | string | When the ticket last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. |
| `voided_at` | Required | string or null | When the ticket was permanently voided. Null when the ticket has not been voided. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

### TicketWithAdmissionCodeInput.check_in_method

Declared alternatives: [TicketInput.check_in_method](../models/TicketInput.md#ticketinputcheck_in_method).

