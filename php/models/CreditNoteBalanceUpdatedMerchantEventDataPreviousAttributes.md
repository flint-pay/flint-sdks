[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allocated_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Credit applied to the invoice, net of reversed allocations. |
| `available_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Credit available to allocate or refund. Zero on draft and voided notes. On issued notes, total_money equals allocated_money plus pending_refund_money plus refunded_money plus available_money. |
| `buyer_tax_identity` | Optional | [TaxIdentityPreviousAttributes](../models/TaxIdentityPreviousAttributes.md#taxidentitypreviousattributes) or null | Identity frozen on the source invoice at issue. Later profile edits do not change this document. `null` when no buyer tax identity was captured on the source invoice. Customer deletion preserves identities captured on issued invoices and credit notes. |
| `created_at` | Optional | string or null | When the credit note was created. `created_at`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributescreated_at). |
| `credit_note_id` | Optional | string or null | Unique identifier of the credit note. `credit_note_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributescredit_note_id). |
| `credit_note_number` | Optional | string or null | Assigned at issue and stable from then on. Absent while the credit note is a draft. `credit_note_number`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributescredit_note_number). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `null` when unset. `external_reference_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesexternal_reference_id). |
| `invoice` | Optional | [ExpandedInvoiceSummaryPreviousAttributes](../models/ExpandedInvoiceSummaryPreviousAttributes.md#expandedinvoicesummarypreviousattributes) or null | Summary of the source invoice. Returned only with expand=invoice. `invoice`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesinvoice). |
| `invoice_id` | Optional | string or null | The invoice this credit note corrects. `invoice_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesinvoice_id). |
| `issued_at` | Optional | string or null | When the credit note was issued. Absent on a draft. `issued_at`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesissued_at). |
| `latest_refund_status` | Optional | string or null | Status of the latest refund requested through this credit note. Absent when the note has no requested refund. Values: `"pending"`, `"succeeded"`, `"partially_succeeded"`, `"failed"`. `latest_refund_status`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributeslatest_refund_status). |
| `line_items` | Optional | Array of [CreditNoteLineItemPreviousAttributes](../models/CreditNoteLineItemPreviousAttributes.md#creditnotelineitempreviousattributes) or null | Itemized corrections against frozen invoice lines. Amount and quantity corrections share each source line's remaining value, discount, and tax across issued credit notes that have not been voided. Drafts reserve no credit. `line_items`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesline_items). |
| `memo` | Optional | string or null | Free text shown on the credit note, up to 4096 characters. `null` when unset. `memo`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesmemo). |
| `merchant_id` | Optional | string or null | The merchant that owns the credit note. `merchant_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesmerchant_id). |
| `pending_refund_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Credit reserved by linked refunds that have not resolved yet. Released if a refund fails or is canceled. |
| `reason` | Optional | string or null | Why the invoice is being corrected. Shown on the credit note document. Values: `"returned_goods"`, `"order_adjustment"`, `"billing_error"`, `"goodwill"`, `"other"`. `reason`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesreason). |
| `refunded_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Credit consumed by linked refunds that succeeded. |
| `seller_tax_identity` | Optional | [TaxIdentityPreviousAttributes](../models/TaxIdentityPreviousAttributes.md#taxidentitypreviousattributes) or null | Identity frozen on the source invoice at issue. Later profile edits do not change this document. `null` when no seller tax identity was captured. |
| `status` | Optional | string or null | draft while the credit note is editable, issued once it is numbered and frozen, voided once withdrawn. Values: `"draft"`, `"issued"`, `"voided"`. `status`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesstatus). |
| `supported_actions` | Optional | Array of string or null | Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available. Items values: `"issue"`, `"void"`. `supported_actions`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributessupported_actions). |
| `tax_breakdowns` | Optional | Array of (object and Alternative shapes (see declared variants)) or null | Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the corrections. `tax_breakdowns`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_breakdowns). |
| `tax_currency_conversions` | Optional | Array of [TaxCurrencyConversionPreviousAttributes](../models/TaxCurrencyConversionPreviousAttributes.md#taxcurrencyconversionpreviousattributes) or null | The credit note's VAT stated in the currency of the country that charges it, frozen at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount converted the same way. Always [] on drafts and when the invoice froze no conversion. The credit note PDF prints the same figures. `tax_currency_conversions`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_currency_conversions). |
| `total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The face value of the credit note, the sum of its lines. |
| `updated_at` | Optional | string or null | When the credit note last changed. `updated_at`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesupdated_at). |
| `version` | Optional | integer or null | Current credit note version. Send this as expected_version when updating the draft. `version`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesversion). |
| `voided_at` | Optional | string or null | When the credit note was voided. Absent unless its status is voided. `voided_at`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesvoided_at). |

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.created_at

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.created_at variant 1

anyOf variant 1: When the credit note was created..

- Value shape: string. When the credit note was created. When the credit note was created. Format: `date-time`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.created_at variant 2

anyOf variant 2.

- Value shape: null. When the credit note was created. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.credit_note_id

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.credit_note_id variant 1

anyOf variant 1: Unique identifier of the credit note..

- Value shape: string. Unique identifier of the credit note. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.credit_note_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier of the credit note. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.credit_note_number

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.credit_note_number variant 1

anyOf variant 1: Assigned at issue and stable from then on. Absent while the credit note is a draft..

- Value shape: string. Assigned at issue and stable from then on. Absent while the credit note is a draft. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.credit_note_number variant 2

anyOf variant 2.

- Value shape: null. Assigned at issue and stable from then on. Absent while the credit note is a draft. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.external_reference_id

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.external_reference_id variant 1

anyOf variant 1: Caller-owned identifier for this resource in an external system. `null` when unset..

- Value shape: string. Caller-owned identifier for this resource in an external system. `null` when unset. Caller-owned identifier for this resource in an external system. `null` when unset. minLength: `1`. maxLength: `255`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.external_reference_id variant 2

anyOf variant 2.

- Value shape: null. Caller-owned identifier for this resource in an external system. `null` when unset. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice

Summary of the source invoice. Returned only with expand=invoice.

Field definitions: [shared fields](CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1

anyOf ExpandedInvoiceSummaryPreviousAttributes.

- Optional: `collection_block_status`, `created_at`, `customer_id`, `due_date`, `invoice_id`, `invoice_number`, `is_overdue`, `order_id`, `pricing_amounts`, `refund_status`, `settlement_amounts`, `status`, `supported_actions`, `updated_at`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 2

anyOf variant 2.

- Undeclared: `collection_block_status`, `created_at`, `customer_id`, `due_date`, `invoice_id`, `invoice_number`, `is_overdue`, `order_id`, `pricing_amounts`, `refund_status`, `settlement_amounts`, `status`, `supported_actions`, `updated_at`.
- Value shape: null. Summary of the source invoice. Returned only with expand=invoice. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.collection_block_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.collection_block_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1collection_block_status).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.created_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1created_at).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.customer_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.customer_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1customer_id).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.due_date

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.due_date](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1due_date).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.invoice_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.invoice_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1invoice_id).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.invoice_number

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.invoice_number](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1invoice_number).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.is_overdue

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.is_overdue](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1is_overdue).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.order_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.order_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1order_id).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.refund_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.refund_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1refund_status).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1status).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.supported_actions

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.supported_actions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1supported_actions).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.invoice variant 1.updated_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesinvoice-variant-1updated_at).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice_id

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice_id variant 1

anyOf variant 1: The invoice this credit note corrects..

- Value shape: string. The invoice this credit note corrects. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.invoice_id variant 2

anyOf variant 2.

- Value shape: null. The invoice this credit note corrects. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.issued_at

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.issued_at variant 1

anyOf variant 1: When the credit note was issued. Absent on a draft..

- Value shape: string. When the credit note was issued. Absent on a draft. When the credit note was issued. Absent on a draft. Format: `date-time`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.issued_at variant 2

anyOf variant 2.

- Value shape: null. When the credit note was issued. Absent on a draft. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.latest_refund_status

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.latest_refund_status variant 1

anyOf variant 1: Status of the latest refund requested through this credit note. Absent when the note has no requested refund..

- Value shape: string. Status of the latest refund requested through this credit note. Absent when the note has no requested refund. Values: `"pending"`, `"succeeded"`, `"partially_succeeded"`, `"failed"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.latest_refund_status variant 2

anyOf variant 2.

- Value shape: null. Status of the latest refund requested through this credit note. Absent when the note has no requested refund. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items variant 1

anyOf variant 1: Itemized corrections against frozen invoice lines. Amount and quantity corrections share each source line's remaining value, discount, and tax across issued credit notes that have not been voided. Drafts reserve no credit..

- Value shape: Array of [CreditNoteLineItemPreviousAttributes](../models/CreditNoteLineItemPreviousAttributes.md#creditnotelineitempreviousattributes). Itemized corrections against frozen invoice lines. Amount and quantity corrections share each source line's remaining value, discount, and tax across issued credit notes that have not been voided. Drafts reserve no credit. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items variant 2

anyOf variant 2.

- Value shape: null. Itemized corrections against frozen invoice lines. Amount and quantity corrections share each source line's remaining value, discount, and tax across issued credit notes that have not been voided. Drafts reserve no credit. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `correction` | Optional | object and Alternative shapes (see declared variants) or null | The correction that produced this line, using the same shape accepted by draft writes. Amount corrections return the requested billed value in amount_money, equal to total_money. `correction`: [declared alternatives](../models/CreditNoteLineItemPreviousAttributes.md#creditnotelineitempreviousattributescorrection). |
| `credit_note_line_item_id` | Optional | string or null | Unique identifier of the credit note line item. `credit_note_line_item_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesline_items-variant-1-fields-1credit_note_line_item_id). |
| `discount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The credited share of the frozen line's remaining allocated merchandise discount, rounded half up in currency minor units. |
| `invoice_line_item_id` | Optional | string or null | The invoice snapshot line this corrects. `invoice_line_item_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributesline_items-variant-1-fields-1invoice_line_item_id). |
| `name` | Optional | string or null | Label of the credited invoice line. `name`: [declared alternatives](../models/CreditNoteLineItemPreviousAttributes.md#creditnotelineitempreviousattributesname). |
| `subtotal_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Credited subtotal before the credited discount, in the source line's inclusive or additive price units. Balances the total after tax and discount are rounded from the remaining pool; it is not a rounded per-unit price. |
| `tax_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The credited share of the frozen line's remaining tax, rounded half up in currency minor units. Included tax is already part of total_money. Tax-exclusive consideration is total_money minus tax_money. |
| `total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Billed value credited by this line. For inclusive tax, subtotal_money minus discount_money. For additive tax, subtotal_money minus discount_money plus tax_money. A full remaining-value correction consumes the exact remaining components. |

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items variant 1.[] fields 1.correction

Declared alternatives: [CreditNoteLineItemPreviousAttributes.correction](../models/CreditNoteLineItemPreviousAttributes.md#creditnotelineitempreviousattributescorrection).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items variant 1.[] fields 1.credit_note_line_item_id

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items variant 1.[] fields 1.credit_note_line_item_id variant 1

anyOf variant 1: Unique identifier of the credit note line item..

- Value shape: string. Unique identifier of the credit note line item. Unique identifier of the credit note line item. Example: `"cnli_01KEZF7C006N101PGMWKNHFD1J"`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items variant 1.[] fields 1.credit_note_line_item_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier of the credit note line item. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items variant 1.[] fields 1.invoice_line_item_id

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items variant 1.[] fields 1.invoice_line_item_id variant 1

anyOf variant 1: The invoice snapshot line this corrects..

- Value shape: string. The invoice snapshot line this corrects. The invoice snapshot line this corrects. Example: `"invli_01KEZF7C00H767MAT1DY7ZWSVW"`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items variant 1.[] fields 1.invoice_line_item_id variant 2

anyOf variant 2.

- Value shape: null. The invoice snapshot line this corrects. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.line_items variant 1.[] fields 1.name

Declared alternatives: [CreditNoteLineItemPreviousAttributes.name](../models/CreditNoteLineItemPreviousAttributes.md#creditnotelineitempreviousattributesname).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.memo

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.memo variant 1

anyOf variant 1: Free text shown on the credit note, up to 4096 characters. `null` when unset..

- Value shape: string. Free text shown on the credit note, up to 4096 characters. `null` when unset. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.memo variant 2

anyOf variant 2.

- Value shape: null. Free text shown on the credit note, up to 4096 characters. `null` when unset. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.merchant_id

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.merchant_id variant 1

anyOf variant 1: The merchant that owns the credit note..

- Value shape: string. The merchant that owns the credit note. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.merchant_id variant 2

anyOf variant 2.

- Value shape: null. The merchant that owns the credit note. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.reason

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.reason variant 1

anyOf variant 1: Why the invoice is being corrected. Shown on the credit note document..

- Value shape: string. Why the invoice is being corrected. Shown on the credit note document. Values: `"returned_goods"`, `"order_adjustment"`, `"billing_error"`, `"goodwill"`, `"other"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.reason variant 2

anyOf variant 2.

- Value shape: null. Why the invoice is being corrected. Shown on the credit note document. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.status

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.status variant 1

anyOf variant 1: draft while the credit note is editable, issued once it is numbered and frozen, voided once withdrawn..

- Value shape: string. draft while the credit note is editable, issued once it is numbered and frozen, voided once withdrawn. Values: `"draft"`, `"issued"`, `"voided"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. draft while the credit note is editable, issued once it is numbered and frozen, voided once withdrawn. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.supported_actions

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available..

- Value shape: Array of string. Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available. Items values: `"issue"`, `"void"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1

anyOf variant 1: Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the corrections..

- Value shape: Array of (object and Alternative shapes (see declared variants) and object and Alternative shapes (see declared variants)). Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the corrections. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 2

anyOf variant 2.

- Value shape: null. Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the corrections. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation_type` | Optional | (string or null) | How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`, `"flat_amount"`. `calculation_type`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_breakdowns-variant-1-fields-1-variant-1calculation_type), [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_breakdowns-variant-1-fields-1-variant-2calculation_type). |
| `credit_note_line_item_id` | Optional | string or null | The corrected line in this credit note's line_items. `credit_note_line_item_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_breakdowns-variant-1-fields-1credit_note_line_item_id). |
| `flat_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The flat rate on the source invoice. |
| `invoice_tax_breakdown_id` | Optional | string or null | The source tax_breakdown_id in the invoice snapshot. `invoice_tax_breakdown_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_breakdowns-variant-1-fields-1invoice_tax_breakdown_id). |
| `jurisdiction` | Optional | [TaxJurisdictionPreviousAttributes](../models/TaxJurisdictionPreviousAttributes.md#taxjurisdictionpreviousattributes) or null | The taxing authority that collected the tax on the invoice. |
| `percent` | Optional | number or null | The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. `percent`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_breakdowns-variant-1-fields-1percent). |
| `price_mode` | Optional | string or null | Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`. `price_mode`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_breakdowns-variant-1-fields-1price_mode). |
| `tax_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The tax amount credited by this row in the invoice currency. |
| `tax_type` | Optional | string or null | The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`. `tax_type`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_breakdowns-variant-1-fields-1tax_type). |
| `taxability_reason` | Optional | string or null | Why the source invoice charged tax at this rate or charged no tax. Values: [10 declared values](#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_breakdowns-variant-1-fields-1-taxability_reason-values). `taxability_reason`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_breakdowns-variant-1-fields-1taxability_reason). |
| `taxable_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The taxable amount credited by this row in the invoice currency. |

#### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1 taxability_reason values

- `"standard_rated"`
- `"not_taxable"`
- `"customer_exempt"`
- `"tax_disabled"`
- `"location_required"`
- `"calculation_incomplete"`
- `"reverse_charge"`
- `"not_collecting"`
- `"not_supported"`
- `"not_subject_to_tax"`

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 1: `calculation_type` = `"percentage"`

anyOf CreditNoteTaxBreakdownPercentagePreviousAttributes.

- Constraints for `calculation_type`: Values: `"percentage"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 2: `calculation_type` = `"flat_amount"`

anyOf CreditNoteTaxBreakdownFlatAmountPreviousAttributes.

- Constraints for `calculation_type`: Values: `"flat_amount"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 1.calculation_type

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 1.calculation_type variant 1

anyOf group 1 variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`, `"flat_amount"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 1.calculation_type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the invoice calculated this tax, using a percentage rate or a fixed amount. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 1.calculation_type variant 3

anyOf group 2 variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.credit_note_line_item_id

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.credit_note_line_item_id variant 1

anyOf variant 1: The corrected line in this credit note's line_items..

- Value shape: string. The corrected line in this credit note's line_items. The corrected line in this credit note's line_items. Example: `"cnli_01KEZF7C006N101PGMWKNHFD1J"`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.credit_note_line_item_id variant 2

anyOf variant 2.

- Value shape: null. The corrected line in this credit note's line_items. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.invoice_tax_breakdown_id

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.invoice_tax_breakdown_id variant 1

anyOf variant 1: The source tax_breakdown_id in the invoice snapshot..

- Value shape: string. The source tax_breakdown_id in the invoice snapshot. The source tax_breakdown_id in the invoice snapshot. Example: `"txb_01KEZF7C00SHMN8QWCA8PT1HSB"`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.invoice_tax_breakdown_id variant 2

anyOf variant 2.

- Value shape: null. The source tax_breakdown_id in the invoice snapshot. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.percent

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.percent variant 1

anyOf variant 1: The original tax rate in percentage points, with up to four decimal places. Present on percentage rows..

- Value shape: number. The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. minimum: `0`. maximum: `100`. multipleOf: `0.0001`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.percent variant 2

anyOf variant 2.

- Value shape: null. The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.price_mode

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.price_mode variant 1

anyOf variant 1: Whether the invoice price already included the tax..

- Value shape: string. Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.price_mode variant 2

anyOf variant 2.

- Value shape: null. Whether the invoice price already included the tax. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.tax_type

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.tax_type variant 1

anyOf variant 1: The kind of tax credited by this row..

- Value shape: string. The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.tax_type variant 2

anyOf variant 2.

- Value shape: null. The kind of tax credited by this row. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.taxability_reason

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.taxability_reason variant 1

anyOf variant 1: Why the source invoice charged tax at this rate or charged no tax..

- Value shape: string. Why the source invoice charged tax at this rate or charged no tax. Values: `"standard_rated"`, `"not_taxable"`, `"customer_exempt"`, `"tax_disabled"`, `"location_required"`, `"calculation_incomplete"`, `"reverse_charge"`, `"not_collecting"`, `"not_supported"`, `"not_subject_to_tax"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1.taxability_reason variant 2

anyOf variant 2.

- Value shape: null. Why the source invoice charged tax at this rate or charged no tax. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 2.calculation_type

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 2.calculation_type variant 1

anyOf group 1 variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`, `"flat_amount"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 2.calculation_type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the invoice calculated this tax, using a percentage rate or a fixed amount. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 2.calculation_type variant 3

anyOf group 2 variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"flat_amount"`.

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions variant 1

anyOf variant 1: The credit note's VAT stated in the currency of the country that charges it, frozen at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount converted the same way. Always [] on drafts and when the invoice froze no conversion. The credit note PDF prints the same figures..

- Value shape: Array of [TaxCurrencyConversionPreviousAttributes](../models/TaxCurrencyConversionPreviousAttributes.md#taxcurrencyconversionpreviousattributes). The credit note's VAT stated in the currency of the country that charges it, frozen at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount converted the same way. Always [] on drafts and when the invoice froze no conversion. The credit note PDF prints the same figures. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions variant 2

anyOf variant 2.

- Value shape: null. The credit note's VAT stated in the currency of the country that charges it, frozen at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount converted the same way. Always [] on drafts and when the invoice froze no conversion. The credit note PDF prints the same figures. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `currency` | Optional | string or null | ISO 4217 code of the currency the VAT is stated in: the euro or the member state's national currency in the EU, sterling in the UK. `currency`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_currency_conversions-variant-1-fields-1currency). |
| `exchange_rate` | Optional | number or null | Units of currency for one unit of the invoice currency, rounded half up to at most 10 decimal places. tax_money and taxable_money are calculated from this value. `exchange_rate`: [declared alternatives](../models/TaxCurrencyConversionPreviousAttributes.md#taxcurrencyconversionpreviousattributesexchange_rate). |
| `rate_date` | Optional | string or null | The ECB reference day, or the first day of the month an HMRC rate covers. `rate_date`: [declared alternatives](../models/CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.md#creditnotebalanceupdatedmerchanteventdatapreviousattributestax_currency_conversions-variant-1-fields-1rate_date). |
| `rate_source` | Optional | string or null | Who published the rate. Ignore values you don't recognize. Values: `"ecb"`, `"hmrc"`. `rate_source`: [declared alternatives](../models/TaxCurrencyConversionPreviousAttributes.md#taxcurrencyconversionpreviousattributesrate_source). |
| `tax_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The document's VAT for this currency: VAT summed in the invoice currency, times exchange_rate, rounded half up to the currency's minor units. |
| `taxable_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The amount the VAT was charged on, converted the same way. |

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions variant 1.[] fields 1.currency

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions variant 1.[] fields 1.currency variant 1

anyOf variant 1: ISO 4217 code of the currency the VAT is stated in: the euro or the member state's national currency in the EU, sterling in the UK..

- Value shape: string. ISO 4217 code of the currency the VAT is stated in: the euro or the member state's national currency in the EU, sterling in the UK. ISO 4217 code of the currency the VAT is stated in: the euro or the member state's national currency in the EU, sterling in the UK. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Example: `"USD"`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions variant 1.[] fields 1.currency variant 2

anyOf variant 2.

- Value shape: null. ISO 4217 code of the currency the VAT is stated in: the euro or the member state's national currency in the EU, sterling in the UK. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions variant 1.[] fields 1.exchange_rate

Declared alternatives: [TaxCurrencyConversionPreviousAttributes.exchange_rate](../models/TaxCurrencyConversionPreviousAttributes.md#taxcurrencyconversionpreviousattributesexchange_rate).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions variant 1.[] fields 1.rate_date

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions variant 1.[] fields 1.rate_date variant 1

anyOf variant 1: The ECB reference day, or the first day of the month an HMRC rate covers..

- Value shape: string. The ECB reference day, or the first day of the month an HMRC rate covers. The ECB reference day, or the first day of the month an HMRC rate covers. Format: `date`. Example: `"2026-08-02"`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions variant 1.[] fields 1.rate_date variant 2

anyOf variant 2.

- Value shape: null. The ECB reference day, or the first day of the month an HMRC rate covers. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.tax_currency_conversions variant 1.[] fields 1.rate_source

Declared alternatives: [TaxCurrencyConversionPreviousAttributes.rate_source](../models/TaxCurrencyConversionPreviousAttributes.md#taxcurrencyconversionpreviousattributesrate_source).

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.updated_at

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.updated_at variant 1

anyOf variant 1: When the credit note last changed..

- Value shape: string. When the credit note last changed. When the credit note last changed. Format: `date-time`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the credit note last changed. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.version

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.version variant 1

anyOf variant 1: Current credit note version. Send this as expected_version when updating the draft..

- Value shape: integer. Current credit note version. Send this as expected_version when updating the draft. Current credit note version. Send this as expected_version when updating the draft. Format: `int64`. minimum: `1`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.version variant 2

anyOf variant 2.

- Value shape: null. Current credit note version. Send this as expected_version when updating the draft. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.voided_at

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.voided_at variant 1

anyOf variant 1: When the credit note was voided. Absent unless its status is voided..

- Value shape: string. When the credit note was voided. Absent unless its status is voided. When the credit note was voided. Absent unless its status is voided. Format: `date-time`. 

### CreditNoteBalanceUpdatedMerchantEventDataPreviousAttributes.voided_at variant 2

anyOf variant 2.

- Value shape: null. When the credit note was voided. Absent unless its status is voided. 

