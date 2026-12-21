[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnResolutionUpdatedInstalledMerchantsEventInput

The `return_resolution.updated` webhook payload for the `installed_merchants` event source.

Fields shared by partner webhook payloads.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/ReturnResolutionUpdatedInstalledMerchantsEventInput.md#returnresolutionupdatedinstalledmerchantseventinputdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"installed_merchants"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"return_resolution.updated"`. |
| `partner_app_id` | Required | string | ID of the partner app that owns the receiving endpoint. Example: `"papp_01KEZF7C00Y8VMXYZ1GNPP3WHV"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `source` | Required | [PartnerWebhookEnvelopeSourceInput](../models/PartnerWebhookEnvelopeSourceInput.md#partnerwebhookenvelopesourceinput) and object | The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events. `source`: [field definitions](../models/BalanceTransactionCreatedInstalledMerchantsEventInput.md#balancetransactioncreatedinstalledmerchantseventinputsource). |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActorInput](../models/ReturnActorInput.md#returnactorinput) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object and [WebhookReturnResolutionInput](../models/WebhookReturnResolutionInput.md#webhookreturnresolutioninput) | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The return resolution snapshot, without expansions. `object`: [field definitions](../models/ReturnResolutionCreatedInstalledMerchantsEventInput.md#returnresolutioncreatedinstalledmerchantseventinputdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/ReturnResolutionUpdatedInstalledMerchantsEventInput.md#returnresolutionupdatedinstalledmerchantseventinputdataprevious_attributes). |

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.object

Field definitions: [ReturnResolutionCreatedInstalledMerchantsEventInput.data.object](../models/ReturnResolutionCreatedInstalledMerchantsEventInput.md#returnresolutioncreatedinstalledmerchantseventinputdataobject).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `action_reason` | Optional | string or null | Why a requires_action resolution is waiting. buyer_payment means the buyer must pay the exchange balance; manual_release means the merchant must release the resolution. Values: `"buyer_payment"`, `"manual_release"`. `action_reason`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputaction_reason). |
| `action_required_by` | Optional | string or null | Who has to act while the resolution's status is `requires_action`. Values: `"buyer"`, `"merchant"`. `action_required_by`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputaction_required_by). |
| `adjustments` | Optional | Array of [ReturnResolutionAdjustmentPreviousAttributesInput](../models/ReturnResolutionAdjustmentPreviousAttributesInput.md#returnresolutionadjustmentpreviousattributesinput) or null | Fees and credits applied to the resolution's amounts. `adjustments`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputadjustments). |
| `buyer_payment_amount_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Amount the buyer owes when deduction_money and replacement_total_money exceed returned_total_money plus credit_adjustment_money. Zero when the buyer is owed a refund and for no_monetary_action. |
| `buyer_refund_amount_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Value returned to the buyer: returned_total_money plus credit_adjustment_money, minus deduction_money and replacement_total_money, when that balance is zero or more. For store_credit, the value issued on new gift cards. Zero for no_monetary_action. |
| `canceled_at` | Optional | string or null | RFC3339 timestamp. `canceled_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `canceled_by` | Optional | [ReturnActorPreviousAttributesInput](../models/ReturnActorPreviousAttributesInput.md#returnactorpreviousattributesinput) or null | Who canceled the resolution. Merchant reads only. |
| `cancellation_reason` | Optional | string or null | Why the resolution was canceled. Values: `"buyer_request"`, `"merchant_request"`, `"duplicate"`, `"expired"`, `"created_in_error"`, `"other"`. `cancellation_reason`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputcancellation_reason). |
| `cancellation_reason_message` | Optional | string or null | Detail sent with the cancellation. Merchant reads only. `cancellation_reason_message`: [declared alternatives](../models/ReturnCanceledInstalledMerchantsEventInput.md#returncanceledinstalledmerchantseventinputdataprevious_attributescancellation_reason_message). |
| `confirmed_at` | Optional | string or null | RFC3339 timestamp. `confirmed_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `confirmed_by` | Optional | [ReturnActorPreviousAttributesInput](../models/ReturnActorPreviousAttributesInput.md#returnactorpreviousattributesinput) or null | Who confirmed the resolution. |
| `corrects_return_resolution_id` | Optional | string or null | ID of the settled resolution this correction adjusts. Present only when `resolution_type` is `correction`. `corrects_return_resolution_id`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputcorrects_return_resolution_id). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `created_by` | Optional | [ReturnActorPreviousAttributesInput](../models/ReturnActorPreviousAttributesInput.md#returnactorpreviousattributesinput) or null | Who created the resolution. |
| `credit_adjustment_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Credits added by the resolution's adjustments. |
| `deduction_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Deductions taken by the resolution's adjustments, such as a restocking fee. |
| `dispute_covered_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Refund entitlement already covered by a lost dispute or bank return. Null until execution. |
| `execution_blockers` | Optional | Array of [ReturnResolutionExecutionBlockerPreviousAttributesInput](../models/ReturnResolutionExecutionBlockerPreviousAttributesInput.md#returnresolutionexecutionblockerpreviousattributesinput) or null | What a confirmed resolution is still waiting for. Empty when nothing is. `execution_blockers`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputexecution_blockers). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `external_reference_id`: [declared alternatives](../models/BundleArchivedInstalledMerchantsEventInput.md#bundlearchivedinstalledmerchantseventinputdataprevious_attributesexternal_reference_id). |
| `failure_code` | Optional | string or null | Reason code for a failed Return resolution, when available. refund_payment_balance_unavailable means the original payments cannot fund the resolution; check for disputes and previous refunds before adjusting the resolution. refund_payment_disputed means a dispute blocked the refund. Retry after the dispute closes in your favor. refund_line_value_unavailable means another refund already returned part of an order line, so retrying cannot succeed; cancel the resolution and resolve the line for fewer units or without a refund. replacement_fulfillment_canceled means the replacement Order's fulfillment was canceled, so it won't be sent. gift_card_refund_destination_required means the original gift card cannot accept the refund; retry with gift_card_refund_destination set to new_gift_card. store_credit_unavailable means the original payment cannot fund store credit; cancel the resolution and create a refund resolution. Values: [13 declared values](BuyerReturnResolutionInput.md#buyerreturnresolutioninput-failure_code-values). `failure_code`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputfailure_code). |
| `failure_message` | Optional | string or null | Explanation of a failed Return resolution, when available. `failure_message`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputfailure_message). |
| `fulfilled_at` | Optional | string or null | When the resolution completed. `fulfilled_at`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputfulfilled_at). |
| `gift_card_refund_destination` | Optional | string or null | Where the gift-card-paid portion is refunded. original credits the original gift card; new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a correction of store_credit. Omit for store_credit, replacement, and no_monetary_action; sending it returns INVALID_REQUEST with a NOT_ALLOWED detail at gift_card_refund_destination and conflicting_fields naming resolution_type. Store credit and its corrections always issue new gift cards. PATCH can change it only while proposed. Retry persists the chosen destination before starting the new attempt. Values: `"original"`, `"new_gift_card"`. `gift_card_refund_destination`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputgift_card_refund_destination). |
| `line_items` | Optional | Array of [ReturnResolutionLineItemPreviousAttributesInput](../models/ReturnResolutionLineItemPreviousAttributesInput.md#returnresolutionlineitempreviousattributesinput) or null | Return lines and quantities the resolution covers. Absent on a correction. `line_items`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputline_items). |
| `metadata` | Optional | [MetadataMapPreviousAttributesInput](../models/MetadataMapPreviousAttributesInput.md#metadatamappreviousattributesinput) or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. |
| `payment_intent_ids` | Optional | Array of string or null | IDs of the payment intents that collect the buyer's balance for this resolution, in the order Flint linked them. Empty until a payment exists. `payment_intent_ids`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputpayment_intent_ids). |
| `payment_intents` | Optional | Array of [ExpandedPaymentIntentSummaryPreviousAttributesInput](../models/ExpandedPaymentIntentSummaryPreviousAttributesInput.md#expandedpaymentintentsummarypreviousattributesinput) or null | Present only when `expand` includes `payment_intents`. Summaries of the payment intents in `payment_intent_ids`, in the same order. `payment_intents`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputpayment_intents). |
| `pricing_basis` | Optional | string or null | How replacement lines are priced. Present on exchanges and replacements. Values: `"original_price"`, `"current_price"`, `"merchant_agreed_price"`. `pricing_basis`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputpricing_basis). |
| `refund_ids` | Optional | Array of string or null | IDs of the Refunds that pay the buyer for this resolution, in the order Flint linked them. Empty until a Refund exists. `refund_ids`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputrefund_ids). |
| `refunds` | Optional | Array of [WebhookSnapshotRefundPreviousAttributesInput](../models/WebhookSnapshotRefundPreviousAttributesInput.md#webhooksnapshotrefundpreviousattributesinput) or null | Present only when `expand` includes `refunds`. The refunds in `refund_ids`, in the same order. `refunds`: [declared alternatives](../models/ReturnResolutionUpdatedInstalledMerchantsEventInput.md#returnresolutionupdatedinstalledmerchantseventinputdataprevious_attributesrefunds). |
| `replacement_line_items` | Optional | Array of [ReturnReplacementLineItemPreviousAttributesInput](../models/ReturnReplacementLineItemPreviousAttributesInput.md#returnreplacementlineitempreviousattributesinput) or null | Merchandise the buyer receives instead, for an exchange or replacement. `replacement_line_items`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputreplacement_line_items). |
| `replacement_order` | Optional | [ExpandedOrderSummaryPreviousAttributesInput](../models/ExpandedOrderSummaryPreviousAttributesInput.md#expandedordersummarypreviousattributesinput) or null | Present only when `expand` includes `replacement_order`; `null` when expanded and there is no related order. |
| `replacement_order_id` | Optional | string or null | ID of the replacement Order Flint created for an exchange or replacement. Absent until it exists. `replacement_order_id`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputreplacement_order_id). |
| `replacement_total_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Total of the replacement items the buyer receives. |
| `resolution_type` | Optional | string or null | What the buyer gets for the approved quantity. Values: `"refund"`, `"exchange"`, `"replacement"`, `"store_credit"`, `"no_monetary_action"`, `"correction"`. `resolution_type`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputresolution_type). |
| `return_id` | Optional | string or null | ID of the Return the resolution belongs to. `return_id`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputreturn_id). |
| `return_policy_id` | Optional | string or null | Policy that owns return_policy_revision_id. `null` when return_policy_revision_id is null. `return_policy_id`: [declared alternatives](../models/ReturnResolutionAdjustmentPreviousAttributesInput.md#returnresolutionadjustmentpreviousattributesinputreturn_policy_id). |
| `return_policy_revision_id` | Optional | string or null | ID of the return policy revision that judged the lines. Set only when Flint created the resolution itself and no merchant decision overrode the policy. Absent otherwise, including on resolutions you create and on corrections. `return_policy_revision_id`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputreturn_policy_revision_id). |
| `return_resolution_id` | Optional | string or null | Unique identifier for this return resolution, prefixed `retres_`. `return_resolution_id`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputreturn_resolution_id). |
| `returned_total_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Value of the returned units this resolution covers. |
| `status` | Optional | string or null | completed means the buyer has the value: every linked Refund succeeded, any balance was collected, and any replacement Order's fulfillment_status is fulfilled or not_applicable. Values: `"proposed"`, `"pending"`, `"requires_action"`, `"completed"`, `"failed"`, `"canceled"`. `status`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputstatus). |
| `supported_actions` | Optional | Array of string or null | Actions that can succeed now. checkout_session is listed while a replacement Order needs a buyer payment, including when the parent Return is not open. Other actions require an open Return. A failed resolution lists retry while it has a failed effect and its failure code permits retry. It lists cancel when it never created a Refund, PaymentIntent, or Order. Items values: `"cancel"`, `"checkout_session"`, `"confirm"`, `"release"`, `"retry"`. `supported_actions`: [declared alternatives](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputsupported_actions). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `version` | Optional | integer or null | Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write. `version`: [declared alternatives](../models/ReturnDispositionPreviousAttributesInput.md#returndispositionpreviousattributesinputversion). |

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.action_reason

Declared alternatives: [ReturnResolutionPreviousAttributesInput.action_reason](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputaction_reason).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.action_required_by

Declared alternatives: [ReturnResolutionPreviousAttributesInput.action_required_by](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputaction_required_by).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.adjustments

Declared alternatives: [ReturnResolutionPreviousAttributesInput.adjustments](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputadjustments).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.canceled_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.cancellation_reason

Declared alternatives: [ReturnResolutionPreviousAttributesInput.cancellation_reason](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputcancellation_reason).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.cancellation_reason_message

Declared alternatives: [ReturnCanceledInstalledMerchantsEventInput.data.previous_attributes.cancellation_reason_message](../models/ReturnCanceledInstalledMerchantsEventInput.md#returncanceledinstalledmerchantseventinputdataprevious_attributescancellation_reason_message).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.confirmed_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.corrects_return_resolution_id

Declared alternatives: [ReturnResolutionPreviousAttributesInput.corrects_return_resolution_id](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputcorrects_return_resolution_id).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.created_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.execution_blockers

Declared alternatives: [ReturnResolutionPreviousAttributesInput.execution_blockers](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputexecution_blockers).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.external_reference_id

Declared alternatives: [BundleArchivedInstalledMerchantsEventInput.data.previous_attributes.external_reference_id](../models/BundleArchivedInstalledMerchantsEventInput.md#bundlearchivedinstalledmerchantseventinputdataprevious_attributesexternal_reference_id).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.failure_code

Declared alternatives: [ReturnResolutionPreviousAttributesInput.failure_code](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputfailure_code).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.failure_message

Declared alternatives: [ReturnResolutionPreviousAttributesInput.failure_message](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputfailure_message).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.fulfilled_at

Declared alternatives: [ReturnResolutionPreviousAttributesInput.fulfilled_at](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputfulfilled_at).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.gift_card_refund_destination

Declared alternatives: [ReturnResolutionPreviousAttributesInput.gift_card_refund_destination](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputgift_card_refund_destination).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.line_items

Declared alternatives: [ReturnResolutionPreviousAttributesInput.line_items](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputline_items).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.payment_intent_ids

Declared alternatives: [ReturnResolutionPreviousAttributesInput.payment_intent_ids](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputpayment_intent_ids).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.payment_intents

Declared alternatives: [ReturnResolutionPreviousAttributesInput.payment_intents](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputpayment_intents).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.pricing_basis

Declared alternatives: [ReturnResolutionPreviousAttributesInput.pricing_basis](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputpricing_basis).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.refund_ids

Declared alternatives: [ReturnResolutionPreviousAttributesInput.refund_ids](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputrefund_ids).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.refunds

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.refunds variant 1

anyOf variant 1: Present only when `expand` includes `refunds`. The refunds in `refund_ids`, in the same order..

- Value shape: Array of ([WebhookSnapshotRefundPreviousAttributesInput](../models/WebhookSnapshotRefundPreviousAttributesInput.md#webhooksnapshotrefundpreviousattributesinput) and [RefundPreviousAttributesInput](../models/RefundPreviousAttributesInput.md#refundpreviousattributesinput)). Present only when `expand` includes `refunds`. The refunds in `refund_ids`, in the same order. 

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.refunds variant 2

anyOf variant 2.

- Value shape: null. Present only when `expand` includes `refunds`. The refunds in `refund_ids`, in the same order. 

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.replacement_line_items

Declared alternatives: [ReturnResolutionPreviousAttributesInput.replacement_line_items](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputreplacement_line_items).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.replacement_order_id

Declared alternatives: [ReturnResolutionPreviousAttributesInput.replacement_order_id](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputreplacement_order_id).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.resolution_type

Declared alternatives: [ReturnResolutionPreviousAttributesInput.resolution_type](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputresolution_type).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.return_id

Declared alternatives: [ReturnResolutionPreviousAttributesInput.return_id](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputreturn_id).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.return_policy_id

Declared alternatives: [ReturnResolutionAdjustmentPreviousAttributesInput.return_policy_id](../models/ReturnResolutionAdjustmentPreviousAttributesInput.md#returnresolutionadjustmentpreviousattributesinputreturn_policy_id).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.return_policy_revision_id

Declared alternatives: [ReturnResolutionPreviousAttributesInput.return_policy_revision_id](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputreturn_policy_revision_id).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.return_resolution_id

Declared alternatives: [ReturnResolutionPreviousAttributesInput.return_resolution_id](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputreturn_resolution_id).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.status

Declared alternatives: [ReturnResolutionPreviousAttributesInput.status](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputstatus).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.supported_actions

Declared alternatives: [ReturnResolutionPreviousAttributesInput.supported_actions](../models/ReturnResolutionPreviousAttributesInput.md#returnresolutionpreviousattributesinputsupported_actions).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.updated_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.data.previous_attributes.version

Declared alternatives: [ReturnDispositionPreviousAttributesInput.version](../models/ReturnDispositionPreviousAttributesInput.md#returndispositionpreviousattributesinputversion).

### ReturnResolutionUpdatedInstalledMerchantsEventInput.source

Field definitions: [BalanceTransactionCreatedInstalledMerchantsEventInput.source](../models/BalanceTransactionCreatedInstalledMerchantsEventInput.md#balancetransactioncreatedinstalledmerchantseventinputsource).

