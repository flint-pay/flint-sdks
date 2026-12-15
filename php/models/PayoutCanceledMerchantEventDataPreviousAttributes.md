[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PayoutCanceledMerchantEventDataPreviousAttributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount moved between your bank and Flint. Always positive. |
| `arrival_date` | Optional | string or null | Expected settlement date of the transfer, in YYYY-MM-DD format using the UTC date of the expected arrival. `arrival_date`: [declared alternatives](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesarrival_date). |
| `balance_source_type` | Optional | string or null | Balance source this payout draws from. Flint chooses the source when balance_source_type is omitted at create. Clients must accept source types added in future releases. Values: `"card"`, `"bank_account"`. `balance_source_type`: [declared alternatives](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesbalance_source_type). |
| `created_at` | Optional | string or null | When the payout was created. `created_at`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributescreated_at). |
| `created_by` | Optional | [ResourceReferencePreviousAttributes](../models/ResourceReferencePreviousAttributes.md#resourcereferencepreviousattributes) or null | The user, API key, partner app, or other credential that created this payout through Flint. Absent for scheduled and platform-initiated payouts, payouts created outside Flint, and payouts created before Flint recorded creators. `created_by`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributescreated_by). |
| `currency` | Optional | string or null | ISO 4217 currency code. `currency`: [declared alternatives](../models/MerchantBillingBalanceUpdatedEvent.md#merchantbillingbalanceupdatedeventdata-fields-1previous_attributescurrency). |
| `description` | Optional | string or null | Description sent when the payout was created. Absent when there is none. `description`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesdescription). |
| `direction` | Optional | string or null | Direction of the money movement. Outbound payouts deposit funds in your bank; inbound payouts withdraw funds to cover a negative Flint balance. Values: `"outbound"`, `"inbound"`. `direction`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesdirection). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `external_reference_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesexternal_reference_id). |
| `failure_code` | Optional | string or null | Flint-normalized payout failure code. Unknown provider values are returned as payout_failed. Values: [16 declared values](PayoutInput.md#payoutinput-failure_code-values). `failure_code`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesfailure_code). |
| `failure_message` | Optional | string or null | Flint-authored payout failure message. This is stable explanatory text, not a raw provider message. `failure_message`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesfailure_message). |
| `fee_amount_status` | Optional | string or null | Whether the payout fee is estimated or final. not_applicable means no applicable fee status is known, including unmapped fee states. Values: `"estimated"`, `"final"`, `"not_applicable"`. `fee_amount_status`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesfee_amount_status). |
| `fee_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Fee for this payout, never negative. Payouts carry no fee, so this is 0 once your processor records the payout. `null` when your processor hasn't recorded the payout yet. |
| `idempotency_key` | Optional | string or null | The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. `idempotency_key`: [declared alternatives](../models/CreditNoteAllocationReversedMerchantEventDataPreviousAttributes.md#creditnoteallocationreversedmerchanteventdatapreviousattributesidempotency_key). |
| `initiated_by` | Optional | string or null | What started the payout. Inbound payouts are always platform initiated. An outbound payout imported from your processor follows the processor: scheduled when it sent the payout automatically, otherwise manual. Only scheduled outbound payouts list their balance transactions through GET /v1/balance-transactions?payout_id=; other payouts return 409 with reason not_itemized. Unmapped sources are returned as other. Values: `"manual"`, `"scheduled"`, `"platform"`, `"other"`. `initiated_by`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesinitiated_by). |
| `merchant_id` | Optional | string or null | Merchant whose balance the payout changes. `merchant_id`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesmerchant_id). |
| `metadata` | Optional | Map of string or null | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. `metadata`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1metadata). |
| `method` | Optional | string or null | Payouts Flint sends, by API, Dashboard or schedule, are always `standard`. `instant` appears only on a payout Flint recorded from the processor that was sent outside Flint. `other` is a method Flint doesn't map. Values: `"standard"`, `"instant"`, `"other"`. `method`: [declared alternatives](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesmethod). |
| `net_money` | Optional | [SignedMoneyPreviousAttributes](../models/SignedMoneyPreviousAttributes.md#signedmoneypreviousattributes) or null | Signed effect of this payout on your Flint balance. Negative for outbound payouts and positive for inbound payouts. `null` when your processor hasn't recorded the payout yet. |
| `original_payout` | Optional | [ExpandedPayoutSummaryPreviousAttributes](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributes) or null | The payout this one reverses, inlined when you request expand=original_payout. null when expanded and original_payout_id is absent. Present only when `expand` includes `original_payout`; `null` when expanded and there is no related payout. `original_payout`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesoriginal_payout). |
| `original_payout_id` | Optional | string or null | On a payout that reverses another payout, the payout it reverses. Present only when Flint has the matching original payout. A payout has at most one of original_payout_id and reversed_by_payout_id. `original_payout_id`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesoriginal_payout_id). |
| `payout_destination` | Optional | [ExpandedPayoutDestinationSummaryPreviousAttributes](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributes) or null | The payout destination, inlined when you request expand=payout_destination. null when expanded and payout_destination_id is absent. Present only when `expand` includes `payout_destination`; `null` when expanded and there is no related payout destination. `payout_destination`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributespayout_destination). |
| `payout_destination_id` | Optional | string or null | Bank account or debit card used for the payout. Absent when Flint can't match your processor's destination to a payout destination. `payout_destination_id`: [declared alternatives](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributespayout_destination_id). |
| `payout_id` | Optional | string or null | Stable identifier of the payout. `payout_id`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributespayout_id). |
| `reversal_status` | Optional | string or null | Whether Flint has pulled a paid payout back from your bank: none until the reversal completes, then reversed. A payout_reversal balance transaction returns the money, and status stays succeeded. Values: `"none"`, `"reversed"`. `reversal_status`: [declared alternatives](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesreversal_status). |
| `reversed_by_payout` | Optional | [ExpandedPayoutSummaryPreviousAttributes](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributes) or null | The payout reversing this one, inlined when you request expand=reversed_by_payout. null when expanded and reversed_by_payout_id is absent. Present only when `expand` includes `reversed_by_payout`; `null` when expanded and there is no related payout. `reversed_by_payout`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesreversed_by_payout). |
| `reversed_by_payout_id` | Optional | string or null | The separate payout reversing this one, when Flint has the matching payout. Its presence does not mean the reversal has completed; read reversal_status. A payout has at most one of original_payout_id and reversed_by_payout_id. `reversed_by_payout_id`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesreversed_by_payout_id). |
| `statement_descriptor` | Optional | string or null | Text shown on your bank statement for the transfer, when one was set. `statement_descriptor`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesstatement_descriptor). |
| `status` | Optional | string or null | Where the payout is: pending until it is sent, in_transit moving between Flint and your bank, then succeeded or failed. A succeeded payout can still become failed if the bank returns the transfer, and canceled means a manual payout was canceled while pending. Values: `"pending"`, `"in_transit"`, `"succeeded"`, `"failed"`, `"canceled"`. `status`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesstatus). |
| `supported_actions` | Optional | Array of string or null | Lifecycle actions Flint accepts now. cancel is offered while an outbound payout is pending unless it was scheduled automatically. Inbound payouts offer no actions. Items values: `"cancel"`. `supported_actions`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributessupported_actions). |
| `trace_id` | Optional | [PayoutTraceIDPreviousAttributes](../models/PayoutTraceIDPreviousAttributes.md#payouttraceidpreviousattributes) or null | The bank's trace number for the transfer, which your bank can use to locate it. Its status says whether the number is pending, available, or unsupported, and value holds the number when Flint has it. Absent when Flint has no trace information. |
| `updated_at` | Optional | string or null | When the payout last changed. `updated_at`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesupdated_at). |

### PayoutCanceledMerchantEventDataPreviousAttributes.arrival_date

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.arrival_date](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesarrival_date).

### PayoutCanceledMerchantEventDataPreviousAttributes.balance_source_type

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.balance_source_type](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesbalance_source_type).

### PayoutCanceledMerchantEventDataPreviousAttributes.created_at

### PayoutCanceledMerchantEventDataPreviousAttributes.created_at variant 1

anyOf variant 1: When the payout was created..

- Value shape: string. When the payout was created. When the payout was created. Format: `date-time`. 

### PayoutCanceledMerchantEventDataPreviousAttributes.created_at variant 2

anyOf variant 2.

- Value shape: null. When the payout was created. 

### PayoutCanceledMerchantEventDataPreviousAttributes.created_by

The user, API key, partner app, or other credential that created this payout through Flint. Absent for scheduled and platform-initiated payouts, payouts created outside Flint, and payouts created before Flint recorded creators.

Field definitions: [shared fields](ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_by).

### PayoutCanceledMerchantEventDataPreviousAttributes.created_by variant 1

anyOf ResourceReferencePreviousAttributes.

- Optional: `resource_id`, `resource_type`.

### PayoutCanceledMerchantEventDataPreviousAttributes.created_by variant 2

anyOf variant 2.

- Undeclared: `resource_id`, `resource_type`.
- Value shape: null. The user, API key, partner app, or other credential that created this payout through Flint. Absent for scheduled and platform-initiated payouts, payouts created outside Flint, and payouts created before Flint recorded creators. 

### PayoutCanceledMerchantEventDataPreviousAttributes.created_by variant 1.resource_id

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_by variant 1.resource_id](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_by-variant-1resource_id).

### PayoutCanceledMerchantEventDataPreviousAttributes.created_by variant 1.resource_type

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_by variant 1.resource_type](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_by-variant-1resource_type).

### PayoutCanceledMerchantEventDataPreviousAttributes.currency

Declared alternatives: [MerchantBillingBalanceUpdatedEvent.data fields 1.previous_attributes.currency](../models/MerchantBillingBalanceUpdatedEvent.md#merchantbillingbalanceupdatedeventdata-fields-1previous_attributescurrency).

### PayoutCanceledMerchantEventDataPreviousAttributes.description

### PayoutCanceledMerchantEventDataPreviousAttributes.description variant 1

anyOf variant 1: Description sent when the payout was created. Absent when there is none..

- Value shape: string. Description sent when the payout was created. Absent when there is none. 

### PayoutCanceledMerchantEventDataPreviousAttributes.description variant 2

anyOf variant 2.

- Value shape: null. Description sent when the payout was created. Absent when there is none. 

### PayoutCanceledMerchantEventDataPreviousAttributes.direction

### PayoutCanceledMerchantEventDataPreviousAttributes.direction variant 1

anyOf variant 1: Direction of the money movement. Outbound payouts deposit funds in your bank; inbound payouts withdraw funds to cover a negative Flint balance..

- Value shape: string. Direction of the money movement. Outbound payouts deposit funds in your bank; inbound payouts withdraw funds to cover a negative Flint balance. Values: `"outbound"`, `"inbound"`.

### PayoutCanceledMerchantEventDataPreviousAttributes.direction variant 2

anyOf variant 2.

- Value shape: null. Direction of the money movement. Outbound payouts deposit funds in your bank; inbound payouts withdraw funds to cover a negative Flint balance. 

### PayoutCanceledMerchantEventDataPreviousAttributes.external_reference_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.external_reference_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesexternal_reference_id).

### PayoutCanceledMerchantEventDataPreviousAttributes.failure_code

### PayoutCanceledMerchantEventDataPreviousAttributes.failure_code variant 1

anyOf variant 1: Flint-normalized payout failure code. Unknown provider values are returned as payout_failed..

- Value shape: string. Flint-normalized payout failure code. Unknown provider values are returned as payout_failed. Values: `"account_closed"`, `"account_frozen"`, `"bank_account_restricted"`, `"bank_ownership_changed"`, `"could_not_process"`, `"debit_not_authorized"`, `"declined"`, `"insufficient_funds"`, `"invalid_account_number"`, `"incorrect_account_holder_name"`, `"incorrect_account_holder_address"`, `"incorrect_account_holder_tax_id"`, `"invalid_currency"`, `"no_account"`, `"unsupported_card"`, `"payout_failed"`.

### PayoutCanceledMerchantEventDataPreviousAttributes.failure_code variant 2

anyOf variant 2.

- Value shape: null. Flint-normalized payout failure code. Unknown provider values are returned as payout_failed. 

### PayoutCanceledMerchantEventDataPreviousAttributes.failure_message

### PayoutCanceledMerchantEventDataPreviousAttributes.failure_message variant 1

anyOf variant 1: Flint-authored payout failure message. This is stable explanatory text, not a raw provider message..

- Value shape: string. Flint-authored payout failure message. This is stable explanatory text, not a raw provider message. 

### PayoutCanceledMerchantEventDataPreviousAttributes.failure_message variant 2

anyOf variant 2.

- Value shape: null. Flint-authored payout failure message. This is stable explanatory text, not a raw provider message. 

### PayoutCanceledMerchantEventDataPreviousAttributes.fee_amount_status

### PayoutCanceledMerchantEventDataPreviousAttributes.fee_amount_status variant 1

anyOf variant 1: Whether the payout fee is estimated or final. not_applicable means no applicable fee status is known, including unmapped fee states..

- Value shape: string. Whether the payout fee is estimated or final. not_applicable means no applicable fee status is known, including unmapped fee states. Values: `"estimated"`, `"final"`, `"not_applicable"`.

### PayoutCanceledMerchantEventDataPreviousAttributes.fee_amount_status variant 2

anyOf variant 2.

- Value shape: null. Whether the payout fee is estimated or final. not_applicable means no applicable fee status is known, including unmapped fee states. 

### PayoutCanceledMerchantEventDataPreviousAttributes.idempotency_key

Declared alternatives: [CreditNoteAllocationReversedMerchantEventDataPreviousAttributes.idempotency_key](../models/CreditNoteAllocationReversedMerchantEventDataPreviousAttributes.md#creditnoteallocationreversedmerchanteventdatapreviousattributesidempotency_key).

### PayoutCanceledMerchantEventDataPreviousAttributes.initiated_by

### PayoutCanceledMerchantEventDataPreviousAttributes.initiated_by variant 1

anyOf variant 1: What started the payout. Inbound payouts are always platform initiated. An outbound payout imported from your processor follows the processor: scheduled when it sent the payout automatically, otherwise manual. Only scheduled outbound payouts list their balance transactions through GET /v1/balance-transactions?payout_id=; other payouts return 409 with reason not_itemized. Unmapped sources are returned as other..

- Value shape: string. What started the payout. Inbound payouts are always platform initiated. An outbound payout imported from your processor follows the processor: scheduled when it sent the payout automatically, otherwise manual. Only scheduled outbound payouts list their balance transactions through GET /v1/balance-transactions?payout_id=; other payouts return 409 with reason not_itemized. Unmapped sources are returned as other. Values: `"manual"`, `"scheduled"`, `"platform"`, `"other"`.

### PayoutCanceledMerchantEventDataPreviousAttributes.initiated_by variant 2

anyOf variant 2.

- Value shape: null. What started the payout. Inbound payouts are always platform initiated. An outbound payout imported from your processor follows the processor: scheduled when it sent the payout automatically, otherwise manual. Only scheduled outbound payouts list their balance transactions through GET /v1/balance-transactions?payout_id=; other payouts return 409 with reason not_itemized. Unmapped sources are returned as other. 

### PayoutCanceledMerchantEventDataPreviousAttributes.merchant_id

### PayoutCanceledMerchantEventDataPreviousAttributes.merchant_id variant 1

anyOf variant 1: Merchant whose balance the payout changes..

- Value shape: string. Merchant whose balance the payout changes. 

### PayoutCanceledMerchantEventDataPreviousAttributes.merchant_id variant 2

anyOf variant 2.

- Value shape: null. Merchant whose balance the payout changes. 

### PayoutCanceledMerchantEventDataPreviousAttributes.metadata

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.metadata](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1metadata).

### PayoutCanceledMerchantEventDataPreviousAttributes.method

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.method](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesmethod).

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout

The payout this one reverses, inlined when you request expand=original_payout. null when expanded and original_payout_id is absent. Present only when `expand` includes `original_payout`; `null` when expanded and there is no related payout.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Conditional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount moved between your bank and Flint. Always positive. |
| `arrival_date` | Conditional | string or null | Expected settlement date of the transfer, in YYYY-MM-DD format using the UTC date of the expected arrival. `arrival_date`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesoriginal_payout-variant-1arrival_date). |
| `balance_source_type` | Conditional | string or null | Balance source this payout draws from. Flint chooses the source when balance_source_type is omitted at create. Clients must accept source types added in future releases. Values: `"card"`, `"bank_account"`. `balance_source_type`: [declared alternatives](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesbalance_source_type). |
| `created_at` | Conditional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `currency` | Conditional | string or null | ISO 4217 currency code. `currency`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1currency). |
| `direction` | Conditional | string or null | Direction of the money movement. Values: `"outbound"`, `"inbound"`. `direction`: [declared alternatives](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesdirection). |
| `method` | Conditional | string or null | Payouts Flint sends, by API, Dashboard or schedule, are always `standard`. `instant` appears only on a payout Flint recorded from the processor that was sent outside Flint. `other` is a method Flint doesn't map. Values: `"standard"`, `"instant"`, `"other"`. `method`: [declared alternatives](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesmethod). |
| `payout_destination_id` | Conditional | string or null | Bank account or debit card used for the payout. Absent when Flint can't match your processor's destination to a payout destination. `payout_destination_id`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesoriginal_payout-variant-1payout_destination_id). |
| `payout_id` | Conditional | string or null | Unique identifier for this payout, prefixed `po_`. `payout_id`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesoriginal_payout-variant-1payout_id). |
| `reversal_status` | Conditional | string or null | Whether Flint has pulled a paid payout back from your bank: none until the reversal completes, then reversed. A payout_reversal balance transaction returns the money, and status stays succeeded. Values: `"none"`, `"reversed"`. `reversal_status`: [declared alternatives](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesreversal_status). |
| `status` | Conditional | string or null | Where the payout is: pending until it is sent, in_transit on its way to your bank, then succeeded or failed. A succeeded payout can still become failed if the bank returns the deposit, and canceled means a manual payout was canceled while pending. Values: `"pending"`, `"in_transit"`, `"succeeded"`, `"failed"`, `"canceled"`. `status`: [declared alternatives](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesstatus). |
| `supported_actions` | Conditional | Array of string or null | Lifecycle actions Flint accepts now. Items values: `"cancel"`. `supported_actions`: [declared alternatives](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributessupported_actions). |
| `updated_at` | Conditional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1

anyOf ExpandedPayoutSummaryPreviousAttributes.

- Optional: `amount_money`, `arrival_date`, `balance_source_type`, `created_at`, `currency`, `direction`, `method`, `payout_destination_id`, `payout_id`, `reversal_status`, `status`, `supported_actions`, `updated_at`.

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 2

anyOf variant 2.

- Undeclared: `amount_money`, `arrival_date`, `balance_source_type`, `created_at`, `currency`, `direction`, `method`, `payout_destination_id`, `payout_id`, `reversal_status`, `status`, `supported_actions`, `updated_at`.
- Value shape: null. The payout this one reverses, inlined when you request expand=original_payout. null when expanded and original_payout_id is absent. Present only when `expand` includes `original_payout`; `null` when expanded and there is no related payout. 

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.arrival_date

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.arrival_date variant 1

anyOf variant 1: Expected settlement date of the transfer, in YYYY-MM-DD format using the UTC date of the expected arrival..

- Value shape: string. Expected settlement date of the transfer, in YYYY-MM-DD format using the UTC date of the expected arrival. Expected settlement date of the transfer, in YYYY-MM-DD format using the UTC date of the expected arrival. Format: `date`. Example: `"2026-08-02"`. 

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.arrival_date variant 2

anyOf variant 2.

- Value shape: null. Expected settlement date of the transfer, in YYYY-MM-DD format using the UTC date of the expected arrival. 

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.balance_source_type

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.balance_source_type](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesbalance_source_type).

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.currency

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.currency](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1currency).

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.direction

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.direction](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesdirection).

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.method

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.method](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesmethod).

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.payout_destination_id

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.payout_destination_id variant 1

anyOf variant 1: Bank account or debit card used for the payout. Absent when Flint can't match your processor's destination to a payout destination..

- Value shape: string. Bank account or debit card used for the payout. Absent when Flint can't match your processor's destination to a payout destination. Bank account or debit card used for the payout. Absent when Flint can't match your processor's destination to a payout destination. Example: `"pdest_01KEZF7C00M55HZDZXZP6YVE6B"`. 

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.payout_destination_id variant 2

anyOf variant 2.

- Value shape: null. Bank account or debit card used for the payout. Absent when Flint can't match your processor's destination to a payout destination. 

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.payout_id

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.payout_id variant 1

anyOf variant 1: Unique identifier for this payout, prefixed `po_`..

- Value shape: string. Unique identifier for this payout, prefixed `po_`. Unique identifier for this payout, prefixed `po_`. Example: `"po_01KEZF7C00PXK8XREWJA6K4FGV"`. 

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.payout_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this payout, prefixed `po_`. 

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.reversal_status

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.reversal_status](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesreversal_status).

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.status

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.status](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesstatus).

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.supported_actions

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.supported_actions](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributessupported_actions).

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout_id

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout_id variant 1

anyOf variant 1: On a payout that reverses another payout, the payout it reverses. Present only when Flint has the matching original payout. A payout has at most one of original_payout_id and reversed_by_payout_id..

- Value shape: string. On a payout that reverses another payout, the payout it reverses. Present only when Flint has the matching original payout. A payout has at most one of original_payout_id and reversed_by_payout_id. 

### PayoutCanceledMerchantEventDataPreviousAttributes.original_payout_id variant 2

anyOf variant 2.

- Value shape: null. On a payout that reverses another payout, the payout it reverses. Present only when Flint has the matching original payout. A payout has at most one of original_payout_id and reversed_by_payout_id. 

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination

The payout destination, inlined when you request expand=payout_destination. null when expanded and payout_destination_id is absent. Present only when `expand` includes `payout_destination`; `null` when expanded and there is no related payout destination.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_payout_methods` | Conditional | Array of string or null | Payout methods available through Flint for this destination. Only standard is currently available. Items values: `"standard"`. `available_payout_methods`: [declared alternatives](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributesavailable_payout_methods). |
| `bank_name` | Conditional | string or null | Name of the bank, when your processor reports it. `bank_name`: [declared alternatives](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributesbank_name). |
| `country` | Conditional | string or null | ISO 3166-1 alpha-2 country code. `country`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1country). |
| `created_at` | Conditional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `currency` | Conditional | string or null | Currency of the destination, when known. Uses ISO 4217 currency codes. `currency`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributespayout_destination-variant-1currency). |
| `is_default_for_currency` | Conditional | boolean or null | Whether this is the default destination for its currency. Scheduled payouts, and payouts created without payout_destination_id, go to the default, and only an active destination can be it. `is_default_for_currency`: [declared alternatives](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributesis_default_for_currency). |
| `last4` | Conditional | string or null | Last four digits of the account or card number. `last4`: [declared alternatives](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributeslast4). |
| `payout_destination_id` | Conditional | string or null | Unique identifier for this payout destination, prefixed `pdest_`. `payout_destination_id`: [declared alternatives](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributespayout_destination-variant-1payout_destination_id). |
| `status` | Conditional | string or null | Current status. Archived: deleted, and still readable by ID. Values: `"pending"`, `"active"`, `"verification_required"`, `"disabled"`, `"archived"`, `"failed"`. `status`: [declared alternatives](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributesstatus). |
| `type` | Conditional | string or null | Destination type. Unmapped destination types are returned as other. Values: `"bank_account"`, `"debit_card"`, `"other"`. `type`: [declared alternatives](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributestype). |
| `updated_at` | Conditional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at). |
| `version` | Conditional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version). |

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1

anyOf ExpandedPayoutDestinationSummaryPreviousAttributes.

- Optional: `available_payout_methods`, `bank_name`, `country`, `created_at`, `currency`, `is_default_for_currency`, `last4`, `payout_destination_id`, `status`, `type`, `updated_at`, `version`.

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 2

anyOf variant 2.

- Undeclared: `available_payout_methods`, `bank_name`, `country`, `created_at`, `currency`, `is_default_for_currency`, `last4`, `payout_destination_id`, `status`, `type`, `updated_at`, `version`.
- Value shape: null. The payout destination, inlined when you request expand=payout_destination. null when expanded and payout_destination_id is absent. Present only when `expand` includes `payout_destination`; `null` when expanded and there is no related payout destination. 

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.available_payout_methods

Declared alternatives: [ExpandedPayoutDestinationSummaryPreviousAttributes.available_payout_methods](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributesavailable_payout_methods).

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.bank_name

Declared alternatives: [ExpandedPayoutDestinationSummaryPreviousAttributes.bank_name](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributesbank_name).

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.country

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.country](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1country).

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.currency

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.currency variant 1

anyOf variant 1: Currency of the destination, when known. Uses ISO 4217 currency codes..

- Value shape: string. Currency of the destination, when known. Uses ISO 4217 currency codes. Currency of the destination, when known. Uses ISO 4217 currency codes. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Example: `"USD"`. 

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.currency variant 2

anyOf variant 2.

- Value shape: null. Currency of the destination, when known. Uses ISO 4217 currency codes. 

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.is_default_for_currency

Declared alternatives: [ExpandedPayoutDestinationSummaryPreviousAttributes.is_default_for_currency](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributesis_default_for_currency).

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.last4

Declared alternatives: [ExpandedPayoutDestinationSummaryPreviousAttributes.last4](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributeslast4).

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.payout_destination_id

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.payout_destination_id variant 1

anyOf variant 1: Unique identifier for this payout destination, prefixed `pdest_`..

- Value shape: string. Unique identifier for this payout destination, prefixed `pdest_`. Unique identifier for this payout destination, prefixed `pdest_`. Example: `"pdest_01KEZF7C00M55HZDZXZP6YVE6B"`. 

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.payout_destination_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this payout destination, prefixed `pdest_`. 

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.status

Declared alternatives: [ExpandedPayoutDestinationSummaryPreviousAttributes.status](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributesstatus).

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.type

Declared alternatives: [ExpandedPayoutDestinationSummaryPreviousAttributes.type](../models/ExpandedPayoutDestinationSummaryPreviousAttributes.md#expandedpayoutdestinationsummarypreviousattributestype).

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination variant 1.version

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version).

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_destination_id

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.payout_destination_id](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributespayout_destination_id).

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_id

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_id variant 1

anyOf variant 1: Stable identifier of the payout..

- Value shape: string. Stable identifier of the payout. 

### PayoutCanceledMerchantEventDataPreviousAttributes.payout_id variant 2

anyOf variant 2.

- Value shape: null. Stable identifier of the payout. 

### PayoutCanceledMerchantEventDataPreviousAttributes.reversal_status

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.reversal_status](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesreversal_status).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout

The payout reversing this one, inlined when you request expand=reversed_by_payout. null when expanded and reversed_by_payout_id is absent. Present only when `expand` includes `reversed_by_payout`; `null` when expanded and there is no related payout.

Field definitions: [shared fields](#payoutcanceledmerchanteventdatapreviousattributesoriginal_payout).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1

anyOf ExpandedPayoutSummaryPreviousAttributes.

- Optional: `amount_money`, `arrival_date`, `balance_source_type`, `created_at`, `currency`, `direction`, `method`, `payout_destination_id`, `payout_id`, `reversal_status`, `status`, `supported_actions`, `updated_at`.

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 2

anyOf variant 2.

- Undeclared: `amount_money`, `arrival_date`, `balance_source_type`, `created_at`, `currency`, `direction`, `method`, `payout_destination_id`, `payout_id`, `reversal_status`, `status`, `supported_actions`, `updated_at`.
- Value shape: null. The payout reversing this one, inlined when you request expand=reversed_by_payout. null when expanded and reversed_by_payout_id is absent. Present only when `expand` includes `reversed_by_payout`; `null` when expanded and there is no related payout. 

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.arrival_date

Declared alternatives: [PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.arrival_date](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesoriginal_payout-variant-1arrival_date).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.balance_source_type

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.balance_source_type](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesbalance_source_type).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.created_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.currency

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.currency](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1currency).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.direction

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.direction](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesdirection).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.method

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.method](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesmethod).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.payout_destination_id

Declared alternatives: [PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.payout_destination_id](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesoriginal_payout-variant-1payout_destination_id).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.payout_id

Declared alternatives: [PayoutCanceledMerchantEventDataPreviousAttributes.original_payout variant 1.payout_id](../models/PayoutCanceledMerchantEventDataPreviousAttributes.md#payoutcanceledmerchanteventdatapreviousattributesoriginal_payout-variant-1payout_id).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.reversal_status

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.reversal_status](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesreversal_status).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.status

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.status](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributesstatus).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.supported_actions

Declared alternatives: [ExpandedPayoutSummaryPreviousAttributes.supported_actions](../models/ExpandedPayoutSummaryPreviousAttributes.md#expandedpayoutsummarypreviousattributessupported_actions).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout variant 1.updated_at

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.completed_at](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1completed_at).

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout_id

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout_id variant 1

anyOf variant 1: The separate payout reversing this one, when Flint has the matching payout. Its presence does not mean the reversal has completed; read reversal_status. A payout has at most one of original_payout_id and reversed_by_payout_id..

- Value shape: string. The separate payout reversing this one, when Flint has the matching payout. Its presence does not mean the reversal has completed; read reversal_status. A payout has at most one of original_payout_id and reversed_by_payout_id. 

### PayoutCanceledMerchantEventDataPreviousAttributes.reversed_by_payout_id variant 2

anyOf variant 2.

- Value shape: null. The separate payout reversing this one, when Flint has the matching payout. Its presence does not mean the reversal has completed; read reversal_status. A payout has at most one of original_payout_id and reversed_by_payout_id. 

### PayoutCanceledMerchantEventDataPreviousAttributes.statement_descriptor

### PayoutCanceledMerchantEventDataPreviousAttributes.statement_descriptor variant 1

anyOf variant 1: Text shown on your bank statement for the transfer, when one was set..

- Value shape: string. Text shown on your bank statement for the transfer, when one was set. 

### PayoutCanceledMerchantEventDataPreviousAttributes.statement_descriptor variant 2

anyOf variant 2.

- Value shape: null. Text shown on your bank statement for the transfer, when one was set. 

### PayoutCanceledMerchantEventDataPreviousAttributes.status

### PayoutCanceledMerchantEventDataPreviousAttributes.status variant 1

anyOf variant 1: Where the payout is: pending until it is sent, in_transit moving between Flint and your bank, then succeeded or failed. A succeeded payout can still become failed if the bank returns the transfer, and canceled means a manual payout was canceled while pending..

- Value shape: string. Where the payout is: pending until it is sent, in_transit moving between Flint and your bank, then succeeded or failed. A succeeded payout can still become failed if the bank returns the transfer, and canceled means a manual payout was canceled while pending. Values: `"pending"`, `"in_transit"`, `"succeeded"`, `"failed"`, `"canceled"`.

### PayoutCanceledMerchantEventDataPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. Where the payout is: pending until it is sent, in_transit moving between Flint and your bank, then succeeded or failed. A succeeded payout can still become failed if the bank returns the transfer, and canceled means a manual payout was canceled while pending. 

### PayoutCanceledMerchantEventDataPreviousAttributes.supported_actions

### PayoutCanceledMerchantEventDataPreviousAttributes.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts now. cancel is offered while an outbound payout is pending unless it was scheduled automatically. Inbound payouts offer no actions..

- Value shape: Array of string. Lifecycle actions Flint accepts now. cancel is offered while an outbound payout is pending unless it was scheduled automatically. Inbound payouts offer no actions. Items values: `"cancel"`.

### PayoutCanceledMerchantEventDataPreviousAttributes.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts now. cancel is offered while an outbound payout is pending unless it was scheduled automatically. Inbound payouts offer no actions. 

### PayoutCanceledMerchantEventDataPreviousAttributes.updated_at

### PayoutCanceledMerchantEventDataPreviousAttributes.updated_at variant 1

anyOf variant 1: When the payout last changed..

- Value shape: string. When the payout last changed. When the payout last changed. Format: `date-time`. 

### PayoutCanceledMerchantEventDataPreviousAttributes.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the payout last changed. 

