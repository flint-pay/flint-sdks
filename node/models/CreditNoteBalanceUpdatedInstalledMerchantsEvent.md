[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreditNoteBalanceUpdatedInstalledMerchantsEvent

The `credit_note.balance_updated` webhook payload for the `installed_merchants` event source.

Fields shared by partner webhook payloads.



| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"installed_merchants"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"credit_note.balance_updated"`. |
| `partner_app_id` | Required | string | ID of the partner app that owns the receiving endpoint. Example: `"papp_01KEZF7C00Y8VMXYZ1GNPP3WHV"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `source` | Required | [WebhookEventSource](../models/WebhookEventSource.md#webhookeventsource) and object | The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events. `source`: [field definitions](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource). |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributes). |

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](WebhookSnapshotCreditNote.md#webhooksnapshotcreditnote).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.object.allocated_money

Field definitions: [CreditNote.allocated_money](../models/CreditNote.md#creditnoteallocated_money).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.object.available_money

Field definitions: [CreditNote.available_money](../models/CreditNote.md#creditnoteavailable_money).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.object.pending_refund_money

Field definitions: [CreditNote.pending_refund_money](../models/CreditNote.md#creditnotepending_refund_money).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.object.refunded_money

Field definitions: [BuyerCreditNote.refunded_money](../models/BuyerCreditNote.md#buyercreditnoterefunded_money).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.object.total_money

Field definitions: [BuyerCreditNote.total_money](../models/BuyerCreditNote.md#buyercreditnotetotal_money).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allocated_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Credit applied to the invoice, net of reversed allocations. `allocated_money`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesallocated_money). |
| `available_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Credit available to allocate or refund. Zero on draft and voided notes. On issued notes, total_money equals allocated_money plus pending_refund_money plus refunded_money plus available_money. `available_money`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesavailable_money). |
| `buyer_tax_identity` | Optional | [TaxIdentityPreviousAttributes](../models/TaxIdentityPreviousAttributes.md#taxidentitypreviousattributes) or null | Identity frozen on the source invoice at issue. Later profile edits do not change this document. `null` when no buyer tax identity was captured on the source invoice. Customer deletion preserves identities captured on issued invoices and credit notes. |
| `created_at` | Optional | string or null | When the credit note was created. `created_at`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributescreated_at). |
| `credit_note_id` | Optional | string or null | Unique identifier of the credit note. `credit_note_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributescredit_note_id). |
| `credit_note_number` | Optional | string or null | Assigned at issue and stable from then on. Absent while the credit note is a draft. `credit_note_number`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributescredit_note_number). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `null` when unset. `external_reference_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesexternal_reference_id). |
| `invoice` | Optional | [ExpandedInvoiceSummaryPreviousAttributes](../models/ExpandedInvoiceSummaryPreviousAttributes.md#expandedinvoicesummarypreviousattributes) or null | Summary of the source invoice. Returned only with expand=invoice. |
| `invoice_id` | Optional | string or null | The invoice this credit note corrects. `invoice_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesinvoice_id). |
| `issued_at` | Optional | string or null | When the credit note was issued. Absent on a draft. `issued_at`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesissued_at). |
| `latest_refund_status` | Optional | string or null | Status of the latest refund requested through this credit note. Absent when the note has no requested refund. Values: `"pending"`, `"succeeded"`, `"partially_succeeded"`, `"failed"`. `latest_refund_status`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributeslatest_refund_status). |
| `line_items` | Optional | Array of [CreditNoteLineItemPreviousAttributes](../models/CreditNoteLineItemPreviousAttributes.md#creditnotelineitempreviousattributes) or null | Itemized corrections against frozen invoice lines. Amount and quantity corrections share each source line's remaining value, discount, and tax across issued credit notes that have not been voided. Drafts reserve no credit. `line_items`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesline_items). |
| `memo` | Optional | string or null | Free text shown on the credit note, up to 4096 characters. `null` when unset. `memo`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesmemo). |
| `merchant_id` | Optional | string or null | The merchant that owns the credit note. `merchant_id`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesmerchant_id). |
| `pending_refund_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Credit reserved by linked refunds that have not resolved yet. Released if a refund fails or is canceled. `pending_refund_money`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributespending_refund_money). |
| `reason` | Optional | string or null | Why the invoice is being corrected. Shown on the credit note document. Values: `"returned_goods"`, `"order_adjustment"`, `"billing_error"`, `"goodwill"`, `"other"`. `reason`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesreason). |
| `refunded_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Credit consumed by linked refunds that succeeded. `refunded_money`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesrefunded_money). |
| `seller_tax_identity` | Optional | [TaxIdentityPreviousAttributes](../models/TaxIdentityPreviousAttributes.md#taxidentitypreviousattributes) or null | Identity frozen on the source invoice at issue. Later profile edits do not change this document. `null` when no seller tax identity was captured. |
| `status` | Optional | string or null | draft while the credit note is editable, issued once it is numbered and frozen, voided once withdrawn. Values: `"draft"`, `"issued"`, `"voided"`. `status`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesstatus). |
| `supported_actions` | Optional | Array of string or null | Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available. Items values: `"issue"`, `"void"`. `supported_actions`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributessupported_actions). |
| `tax_breakdowns` | Optional | Array of [CreditNoteTaxBreakdownPreviousAttributes](../models/CreditNoteTaxBreakdownPreviousAttributes.md#creditnotetaxbreakdownpreviousattributes) or null | Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the corrections. `tax_breakdowns`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributestax_breakdowns). |
| `tax_currency_conversions` | Optional | Array of [TaxCurrencyConversionPreviousAttributes](../models/TaxCurrencyConversionPreviousAttributes.md#taxcurrencyconversionpreviousattributes) or null | The credit note's VAT stated in the currency of the country that charges it, frozen at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount converted the same way. Always [] on drafts and when the invoice froze no conversion. The credit note PDF prints the same figures. `tax_currency_conversions`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributestax_currency_conversions). |
| `total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The face value of the credit note, the sum of its lines. `total_money`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributestotal_money). |
| `updated_at` | Optional | string or null | When the credit note last changed. `updated_at`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesupdated_at). |
| `version` | Optional | integer or null | Current credit note version. Send this as expected_version when updating the draft. `version`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesversion). |
| `voided_at` | Optional | string or null | When the credit note was voided. Absent unless its status is voided. `voided_at`: [declared alternatives](../models/CreditNoteBalanceUpdatedInstalledMerchantsEvent.md#creditnotebalanceupdatedinstalledmerchantseventdataprevious_attributesvoided_at). |

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.allocated_money

Credit applied to the invoice, net of reversed allocations.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.allocated_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.allocated_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Credit applied to the invoice, net of reversed allocations. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.allocated_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.allocated_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.available_money

Credit available to allocate or refund. Zero on draft and voided notes. On issued notes, total_money equals allocated_money plus pending_refund_money plus refunded_money plus available_money.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.available_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.available_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Credit available to allocate or refund. Zero on draft and voided notes. On issued notes, total_money equals allocated_money plus pending_refund_money plus refunded_money plus available_money. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.available_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.available_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.created_at

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.created_at variant 1

anyOf variant 1: When the credit note was created..

- Value shape: string. When the credit note was created. When the credit note was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.created_at variant 2

anyOf variant 2.

- Value shape: null. When the credit note was created. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.credit_note_id

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.credit_note_id variant 1

anyOf variant 1: Unique identifier of the credit note..

- Value shape: string. Unique identifier of the credit note. Unique identifier of the credit note. Example: `"cn_01KEZF7C00N1TRRCVDNY8S471H"`. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.credit_note_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier of the credit note. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.credit_note_number

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.credit_note_number variant 1

anyOf variant 1: Assigned at issue and stable from then on. Absent while the credit note is a draft..

- Value shape: string. Assigned at issue and stable from then on. Absent while the credit note is a draft. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.credit_note_number variant 2

anyOf variant 2.

- Value shape: null. Assigned at issue and stable from then on. Absent while the credit note is a draft. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.external_reference_id

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.external_reference_id variant 1

anyOf variant 1: Caller-owned identifier for this resource in an external system. `null` when unset..

- Value shape: string. Caller-owned identifier for this resource in an external system. `null` when unset. Caller-owned identifier for this resource in an external system. `null` when unset. minLength: `1`. maxLength: `255`. Example: `"warehouse-1842"`. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.external_reference_id variant 2

anyOf variant 2.

- Value shape: null. Caller-owned identifier for this resource in an external system. `null` when unset. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.invoice_id

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.invoice_id variant 1

anyOf variant 1: The invoice this credit note corrects..

- Value shape: string. The invoice this credit note corrects. The invoice this credit note corrects. Example: `"inv_01KEZF7C00A5GEBMWHEAJFSAR4"`. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.invoice_id variant 2

anyOf variant 2.

- Value shape: null. The invoice this credit note corrects. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.issued_at

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.issued_at variant 1

anyOf variant 1: When the credit note was issued. Absent on a draft..

- Value shape: string. When the credit note was issued. Absent on a draft. When the credit note was issued. Absent on a draft. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.issued_at variant 2

anyOf variant 2.

- Value shape: null. When the credit note was issued. Absent on a draft. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.latest_refund_status

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.latest_refund_status variant 1

anyOf variant 1: Status of the latest refund requested through this credit note. Absent when the note has no requested refund..

- Value shape: string. Status of the latest refund requested through this credit note. Absent when the note has no requested refund. Values: `"pending"`, `"succeeded"`, `"partially_succeeded"`, `"failed"`.

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.latest_refund_status variant 2

anyOf variant 2.

- Value shape: null. Status of the latest refund requested through this credit note. Absent when the note has no requested refund. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.line_items

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.line_items variant 1

anyOf variant 1: Itemized corrections against frozen invoice lines. Amount and quantity corrections share each source line's remaining value, discount, and tax across issued credit notes that have not been voided. Drafts reserve no credit..

- Value shape: Array of [CreditNoteLineItemPreviousAttributes](../models/CreditNoteLineItemPreviousAttributes.md#creditnotelineitempreviousattributes). Itemized corrections against frozen invoice lines. Amount and quantity corrections share each source line's remaining value, discount, and tax across issued credit notes that have not been voided. Drafts reserve no credit. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.line_items variant 2

anyOf variant 2.

- Value shape: null. Itemized corrections against frozen invoice lines. Amount and quantity corrections share each source line's remaining value, discount, and tax across issued credit notes that have not been voided. Drafts reserve no credit. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.memo

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.memo variant 1

anyOf variant 1: Free text shown on the credit note, up to 4096 characters. `null` when unset..

- Value shape: string. Free text shown on the credit note, up to 4096 characters. `null` when unset. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.memo variant 2

anyOf variant 2.

- Value shape: null. Free text shown on the credit note, up to 4096 characters. `null` when unset. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.merchant_id

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.merchant_id variant 1

anyOf variant 1: The merchant that owns the credit note..

- Value shape: string. The merchant that owns the credit note. The merchant that owns the credit note. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.merchant_id variant 2

anyOf variant 2.

- Value shape: null. The merchant that owns the credit note. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.pending_refund_money

Credit reserved by linked refunds that have not resolved yet. Released if a refund fails or is canceled.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.pending_refund_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.pending_refund_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Credit reserved by linked refunds that have not resolved yet. Released if a refund fails or is canceled. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.pending_refund_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.pending_refund_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.reason

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.reason variant 1

anyOf variant 1: Why the invoice is being corrected. Shown on the credit note document..

- Value shape: string. Why the invoice is being corrected. Shown on the credit note document. Values: `"returned_goods"`, `"order_adjustment"`, `"billing_error"`, `"goodwill"`, `"other"`.

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.reason variant 2

anyOf variant 2.

- Value shape: null. Why the invoice is being corrected. Shown on the credit note document. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.refunded_money

Credit consumed by linked refunds that succeeded.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.refunded_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.refunded_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Credit consumed by linked refunds that succeeded. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.refunded_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.refunded_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.status

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.status variant 1

anyOf variant 1: draft while the credit note is editable, issued once it is numbered and frozen, voided once withdrawn..

- Value shape: string. draft while the credit note is editable, issued once it is numbered and frozen, voided once withdrawn. Values: `"draft"`, `"issued"`, `"voided"`.

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. draft while the credit note is editable, issued once it is numbered and frozen, voided once withdrawn. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.supported_actions

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available..

- Value shape: Array of string. Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available. Items values: `"issue"`, `"void"`.

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.tax_breakdowns

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.tax_breakdowns variant 1

anyOf variant 1: Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the corrections..

- Value shape: (Array of ([CreditNoteTaxBreakdownPreviousAttributes](../models/CreditNoteTaxBreakdownPreviousAttributes.md#creditnotetaxbreakdownpreviousattributes) and ([CreditNoteTaxBreakdownPercentagePreviousAttributes](../models/CreditNoteTaxBreakdownPercentagePreviousAttributes.md#creditnotetaxbreakdownpercentagepreviousattributes) or [CreditNoteTaxBreakdownFlatAmountPreviousAttributes](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributes)))). Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the corrections. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.tax_breakdowns variant 2

anyOf variant 2.

- Value shape: null. Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the corrections. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.tax_currency_conversions

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.tax_currency_conversions variant 1

anyOf variant 1: The credit note's VAT stated in the currency of the country that charges it, frozen at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount converted the same way. Always [] on drafts and when the invoice froze no conversion. The credit note PDF prints the same figures..

- Value shape: Array of [TaxCurrencyConversionPreviousAttributes](../models/TaxCurrencyConversionPreviousAttributes.md#taxcurrencyconversionpreviousattributes). The credit note's VAT stated in the currency of the country that charges it, frozen at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount converted the same way. Always [] on drafts and when the invoice froze no conversion. The credit note PDF prints the same figures. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.tax_currency_conversions variant 2

anyOf variant 2.

- Value shape: null. The credit note's VAT stated in the currency of the country that charges it, frozen at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount converted the same way. Always [] on drafts and when the invoice froze no conversion. The credit note PDF prints the same figures. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.total_money

The face value of the credit note, the sum of its lines.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.total_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.total_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The face value of the credit note, the sum of its lines. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.total_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.total_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.updated_at

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.updated_at variant 1

anyOf variant 1: When the credit note last changed..

- Value shape: string. When the credit note last changed. When the credit note last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the credit note last changed. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.version

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.version variant 1

anyOf variant 1: Current credit note version. Send this as expected_version when updating the draft..

- Value shape: integer. Current credit note version. Send this as expected_version when updating the draft. Current credit note version. Send this as expected_version when updating the draft. Format: `int64`. minimum: `1`. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.version variant 2

anyOf variant 2.

- Value shape: null. Current credit note version. Send this as expected_version when updating the draft. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.voided_at

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.voided_at variant 1

anyOf variant 1: When the credit note was voided. Absent unless its status is voided..

- Value shape: string. When the credit note was voided. Absent unless its status is voided. When the credit note was voided. Absent unless its status is voided. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.data.previous_attributes.voided_at variant 2

anyOf variant 2.

- Value shape: null. When the credit note was voided. Absent unless its status is voided. 

### CreditNoteBalanceUpdatedInstalledMerchantsEvent.source

Field definitions: [BalanceTransactionCreatedInstalledMerchantsEvent.source](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource).

