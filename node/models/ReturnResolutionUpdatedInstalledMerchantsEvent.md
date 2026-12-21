[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnResolutionUpdatedInstalledMerchantsEvent

The `return_resolution.updated` webhook payload for the `installed_merchants` event source.

Fields shared by partner webhook payloads.



| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/ReturnResolutionUpdatedInstalledMerchantsEvent.md#returnresolutionupdatedinstalledmerchantseventdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"installed_merchants"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"return_resolution.updated"`. |
| `partner_app_id` | Required | string | ID of the partner app that owns the receiving endpoint. Example: `"papp_01KEZF7C00Y8VMXYZ1GNPP3WHV"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `source` | Required | [WebhookEventSource](../models/WebhookEventSource.md#webhookeventsource) and object | The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events. `source`: [field definitions](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource). |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### ReturnResolutionUpdatedInstalledMerchantsEvent.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object and [WebhookReturnResolution](../models/WebhookReturnResolution.md#webhookreturnresolution) | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The return resolution snapshot, without expansions. `object`: [field definitions](../models/ReturnResolutionCreatedInstalledMerchantsEvent.md#returnresolutioncreatedinstalledmerchantseventdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/ReturnResolutionUpdatedInstalledMerchantsEvent.md#returnresolutionupdatedinstalledmerchantseventdataprevious_attributes). |

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.object

Field definitions: [ReturnResolutionCreatedInstalledMerchantsEvent.data.object](../models/ReturnResolutionCreatedInstalledMerchantsEvent.md#returnresolutioncreatedinstalledmerchantseventdataobject).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `action_reason` | Optional | string or null | Why a requires_action resolution is waiting. buyer_payment means the buyer must pay the exchange balance; manual_release means the merchant must release the resolution. Values: `"buyer_payment"`, `"manual_release"`. `action_reason`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesaction_reason). |
| `action_required_by` | Optional | string or null | Who has to act while the resolution's status is `requires_action`. Values: `"buyer"`, `"merchant"`. `action_required_by`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesaction_required_by). |
| `adjustments` | Optional | Array of [ReturnResolutionAdjustmentPreviousAttributes](../models/ReturnResolutionAdjustmentPreviousAttributes.md#returnresolutionadjustmentpreviousattributes) or null | Fees and credits applied to the resolution's amounts. `adjustments`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesadjustments). |
| `buyer_payment_amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount the buyer owes when deduction_money and replacement_total_money exceed returned_total_money plus credit_adjustment_money. Zero when the buyer is owed a refund and for no_monetary_action. `buyer_payment_amount_money`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesbuyer_payment_amount_money). |
| `buyer_refund_amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Value returned to the buyer: returned_total_money plus credit_adjustment_money, minus deduction_money and replacement_total_money, when that balance is zero or more. For store_credit, the value issued on new gift cards. Zero for no_monetary_action. `buyer_refund_amount_money`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesbuyer_refund_amount_money). |
| `canceled_at` | Optional | string or null | RFC3339 timestamp. `canceled_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at). |
| `canceled_by` | Optional | [ReturnActorPreviousAttributes](../models/ReturnActorPreviousAttributes.md#returnactorpreviousattributes) or null | Who canceled the resolution. Merchant reads only. |
| `cancellation_reason` | Optional | string or null | Why the resolution was canceled. Values: `"buyer_request"`, `"merchant_request"`, `"duplicate"`, `"expired"`, `"created_in_error"`, `"other"`. `cancellation_reason`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributescancellation_reason). |
| `cancellation_reason_message` | Optional | string or null | Detail sent with the cancellation. Merchant reads only. `cancellation_reason_message`: [declared alternatives](../models/ReturnCanceledInstalledMerchantsEvent.md#returncanceledinstalledmerchantseventdataprevious_attributescancellation_reason_message). |
| `confirmed_at` | Optional | string or null | RFC3339 timestamp. `confirmed_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at). |
| `confirmed_by` | Optional | [ReturnActorPreviousAttributes](../models/ReturnActorPreviousAttributes.md#returnactorpreviousattributes) or null | Who confirmed the resolution. |
| `corrects_return_resolution_id` | Optional | string or null | ID of the settled resolution this correction adjusts. Present only when `resolution_type` is `correction`. `corrects_return_resolution_id`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributescorrects_return_resolution_id). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at). |
| `created_by` | Optional | [ReturnActorPreviousAttributes](../models/ReturnActorPreviousAttributes.md#returnactorpreviousattributes) or null | Who created the resolution. |
| `credit_adjustment_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Credits added by the resolution's adjustments. `credit_adjustment_money`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributescredit_adjustment_money). |
| `deduction_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Deductions taken by the resolution's adjustments, such as a restocking fee. `deduction_money`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesdeduction_money). |
| `dispute_covered_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Refund entitlement already covered by a lost dispute or bank return. Null until execution. `dispute_covered_money`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesdispute_covered_money). |
| `execution_blockers` | Optional | Array of [ReturnResolutionExecutionBlockerPreviousAttributes](../models/ReturnResolutionExecutionBlockerPreviousAttributes.md#returnresolutionexecutionblockerpreviousattributes) or null | What a confirmed resolution is still waiting for. Empty when nothing is. `execution_blockers`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesexecution_blockers). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `external_reference_id`: [declared alternatives](../models/BundleArchivedInstalledMerchantsEvent.md#bundlearchivedinstalledmerchantseventdataprevious_attributesexternal_reference_id). |
| `failure_code` | Optional | string or null | Reason code for a failed Return resolution, when available. refund_payment_balance_unavailable means the original payments cannot fund the resolution; check for disputes and previous refunds before adjusting the resolution. refund_payment_disputed means a dispute blocked the refund. Retry after the dispute closes in your favor. refund_line_value_unavailable means another refund already returned part of an order line, so retrying cannot succeed; cancel the resolution and resolve the line for fewer units or without a refund. replacement_fulfillment_canceled means the replacement Order's fulfillment was canceled, so it won't be sent. gift_card_refund_destination_required means the original gift card cannot accept the refund; retry with gift_card_refund_destination set to new_gift_card. store_credit_unavailable means the original payment cannot fund store credit; cancel the resolution and create a refund resolution. Values: [13 declared values](BuyerReturnResolution.md#buyerreturnresolution-failure_code-values). `failure_code`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesfailure_code). |
| `failure_message` | Optional | string or null | Explanation of a failed Return resolution, when available. `failure_message`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesfailure_message). |
| `fulfilled_at` | Optional | string or null | When the resolution completed. `fulfilled_at`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesfulfilled_at). |
| `gift_card_refund_destination` | Optional | string or null | Where the gift-card-paid portion is refunded. original credits the original gift card; new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a correction of store_credit. Omit for store_credit, replacement, and no_monetary_action; sending it returns INVALID_REQUEST with a NOT_ALLOWED detail at gift_card_refund_destination and conflicting_fields naming resolution_type. Store credit and its corrections always issue new gift cards. PATCH can change it only while proposed. Retry persists the chosen destination before starting the new attempt. Values: `"original"`, `"new_gift_card"`. `gift_card_refund_destination`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesgift_card_refund_destination). |
| `line_items` | Optional | Array of [ReturnResolutionLineItemPreviousAttributes](../models/ReturnResolutionLineItemPreviousAttributes.md#returnresolutionlineitempreviousattributes) or null | Return lines and quantities the resolution covers. Absent on a correction. `line_items`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesline_items). |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesmetadata). |
| `payment_intent_ids` | Optional | Array of string or null | IDs of the payment intents that collect the buyer's balance for this resolution, in the order Flint linked them. Empty until a payment exists. `payment_intent_ids`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributespayment_intent_ids). |
| `payment_intents` | Optional | Array of [ExpandedPaymentIntentSummaryPreviousAttributes](../models/ExpandedPaymentIntentSummaryPreviousAttributes.md#expandedpaymentintentsummarypreviousattributes) or null | Present only when `expand` includes `payment_intents`. Summaries of the payment intents in `payment_intent_ids`, in the same order. `payment_intents`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributespayment_intents). |
| `pricing_basis` | Optional | string or null | How replacement lines are priced. Present on exchanges and replacements. Values: `"original_price"`, `"current_price"`, `"merchant_agreed_price"`. `pricing_basis`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributespricing_basis). |
| `refund_ids` | Optional | Array of string or null | IDs of the Refunds that pay the buyer for this resolution, in the order Flint linked them. Empty until a Refund exists. `refund_ids`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesrefund_ids). |
| `refunds` | Optional | Array of [RefundPreviousAttributes](../models/RefundPreviousAttributes.md#refundpreviousattributes) or null | Present only when `expand` includes `refunds`. The refunds in `refund_ids`, in the same order. `refunds`: [declared alternatives](../models/ReturnResolutionUpdatedInstalledMerchantsEvent.md#returnresolutionupdatedinstalledmerchantseventdataprevious_attributesrefunds). |
| `replacement_line_items` | Optional | Array of [ReturnReplacementLineItemPreviousAttributes](../models/ReturnReplacementLineItemPreviousAttributes.md#returnreplacementlineitempreviousattributes) or null | Merchandise the buyer receives instead, for an exchange or replacement. `replacement_line_items`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreplacement_line_items). |
| `replacement_order` | Optional | [ExpandedOrderSummaryPreviousAttributes](../models/ExpandedOrderSummaryPreviousAttributes.md#expandedordersummarypreviousattributes) or null | Present only when `expand` includes `replacement_order`; `null` when expanded and there is no related order. |
| `replacement_order_id` | Optional | string or null | ID of the replacement Order Flint created for an exchange or replacement. Absent until it exists. `replacement_order_id`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreplacement_order_id). |
| `replacement_total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Total of the replacement items the buyer receives. `replacement_total_money`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreplacement_total_money). |
| `resolution_type` | Optional | string or null | What the buyer gets for the approved quantity. Values: `"refund"`, `"exchange"`, `"replacement"`, `"store_credit"`, `"no_monetary_action"`, `"correction"`. `resolution_type`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesresolution_type). |
| `return_id` | Optional | string or null | ID of the Return the resolution belongs to. `return_id`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreturn_id). |
| `return_policy_id` | Optional | string or null | Policy that owns return_policy_revision_id. `null` when return_policy_revision_id is null. `return_policy_id`: [declared alternatives](../models/ReturnResolutionAdjustmentPreviousAttributes.md#returnresolutionadjustmentpreviousattributesreturn_policy_id). |
| `return_policy_revision_id` | Optional | string or null | ID of the return policy revision that judged the lines. Set only when Flint created the resolution itself and no merchant decision overrode the policy. Absent otherwise, including on resolutions you create and on corrections. `return_policy_revision_id`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreturn_policy_revision_id). |
| `return_resolution_id` | Optional | string or null | Unique identifier for this return resolution, prefixed `retres_`. `return_resolution_id`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreturn_resolution_id). |
| `returned_total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Value of the returned units this resolution covers. `returned_total_money`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreturned_total_money). |
| `status` | Optional | string or null | completed means the buyer has the value: every linked Refund succeeded, any balance was collected, and any replacement Order's fulfillment_status is fulfilled or not_applicable. Values: `"proposed"`, `"pending"`, `"requires_action"`, `"completed"`, `"failed"`, `"canceled"`. `status`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesstatus). |
| `supported_actions` | Optional | Array of string or null | Actions that can succeed now. checkout_session is listed while a replacement Order needs a buyer payment, including when the parent Return is not open. Other actions require an open Return. A failed resolution lists retry while it has a failed effect and its failure code permits retry. It lists cancel when it never created a Refund, PaymentIntent, or Order. Items values: `"cancel"`, `"checkout_session"`, `"confirm"`, `"release"`, `"retry"`. `supported_actions`: [declared alternatives](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributessupported_actions). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at). |
| `version` | Optional | integer or null | Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write. `version`: [declared alternatives](../models/ReturnDispositionPreviousAttributes.md#returndispositionpreviousattributesversion). |

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.action_reason

Declared alternatives: [ReturnResolutionPreviousAttributes.action_reason](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesaction_reason).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.action_required_by

Declared alternatives: [ReturnResolutionPreviousAttributes.action_required_by](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesaction_required_by).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.adjustments

Declared alternatives: [ReturnResolutionPreviousAttributes.adjustments](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesadjustments).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.buyer_payment_amount_money

Declared alternatives: [ReturnResolutionPreviousAttributes.buyer_payment_amount_money](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesbuyer_payment_amount_money).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.buyer_refund_amount_money

Declared alternatives: [ReturnResolutionPreviousAttributes.buyer_refund_amount_money](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesbuyer_refund_amount_money).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.canceled_at

Declared alternatives: [ApiKeyRevokedEvent.data.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.cancellation_reason

Declared alternatives: [ReturnResolutionPreviousAttributes.cancellation_reason](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributescancellation_reason).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.cancellation_reason_message

Declared alternatives: [ReturnCanceledInstalledMerchantsEvent.data.previous_attributes.cancellation_reason_message](../models/ReturnCanceledInstalledMerchantsEvent.md#returncanceledinstalledmerchantseventdataprevious_attributescancellation_reason_message).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.confirmed_at

Declared alternatives: [ApiKeyRevokedEvent.data.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.corrects_return_resolution_id

Declared alternatives: [ReturnResolutionPreviousAttributes.corrects_return_resolution_id](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributescorrects_return_resolution_id).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.created_at

Declared alternatives: [ApiKeyRevokedEvent.data.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.credit_adjustment_money

Declared alternatives: [ReturnResolutionPreviousAttributes.credit_adjustment_money](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributescredit_adjustment_money).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.deduction_money

Declared alternatives: [ReturnResolutionPreviousAttributes.deduction_money](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesdeduction_money).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.dispute_covered_money

Declared alternatives: [ReturnResolutionPreviousAttributes.dispute_covered_money](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesdispute_covered_money).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.execution_blockers

Declared alternatives: [ReturnResolutionPreviousAttributes.execution_blockers](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesexecution_blockers).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.external_reference_id

Declared alternatives: [BundleArchivedInstalledMerchantsEvent.data.previous_attributes.external_reference_id](../models/BundleArchivedInstalledMerchantsEvent.md#bundlearchivedinstalledmerchantseventdataprevious_attributesexternal_reference_id).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.failure_code

Declared alternatives: [ReturnResolutionPreviousAttributes.failure_code](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesfailure_code).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.failure_message

Declared alternatives: [ReturnResolutionPreviousAttributes.failure_message](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesfailure_message).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.fulfilled_at

Declared alternatives: [ReturnResolutionPreviousAttributes.fulfilled_at](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesfulfilled_at).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.gift_card_refund_destination

Declared alternatives: [ReturnResolutionPreviousAttributes.gift_card_refund_destination](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesgift_card_refund_destination).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.line_items

Declared alternatives: [ReturnResolutionPreviousAttributes.line_items](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesline_items).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.metadata

Declared alternatives: [CheckoutSessionClosedInstalledMerchantsEvent.data.previous_attributes.metadata](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesmetadata).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.payment_intent_ids

Declared alternatives: [ReturnResolutionPreviousAttributes.payment_intent_ids](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributespayment_intent_ids).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.payment_intents

Declared alternatives: [ReturnResolutionPreviousAttributes.payment_intents](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributespayment_intents).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.pricing_basis

Declared alternatives: [ReturnResolutionPreviousAttributes.pricing_basis](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributespricing_basis).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.refund_ids

Declared alternatives: [ReturnResolutionPreviousAttributes.refund_ids](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesrefund_ids).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.refunds

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.refunds variant 1

anyOf variant 1: Present only when `expand` includes `refunds`. The refunds in `refund_ids`, in the same order..

- Value shape: Array of [RefundPreviousAttributes](../models/RefundPreviousAttributes.md#refundpreviousattributes). Present only when `expand` includes `refunds`. The refunds in `refund_ids`, in the same order. 

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.refunds variant 2

anyOf variant 2.

- Value shape: null. Present only when `expand` includes `refunds`. The refunds in `refund_ids`, in the same order. 

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.replacement_line_items

Declared alternatives: [ReturnResolutionPreviousAttributes.replacement_line_items](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreplacement_line_items).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.replacement_order_id

Declared alternatives: [ReturnResolutionPreviousAttributes.replacement_order_id](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreplacement_order_id).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.replacement_total_money

Declared alternatives: [ReturnResolutionPreviousAttributes.replacement_total_money](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreplacement_total_money).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.resolution_type

Declared alternatives: [ReturnResolutionPreviousAttributes.resolution_type](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesresolution_type).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.return_id

Declared alternatives: [ReturnResolutionPreviousAttributes.return_id](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreturn_id).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.return_policy_id

Declared alternatives: [ReturnResolutionAdjustmentPreviousAttributes.return_policy_id](../models/ReturnResolutionAdjustmentPreviousAttributes.md#returnresolutionadjustmentpreviousattributesreturn_policy_id).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.return_policy_revision_id

Declared alternatives: [ReturnResolutionPreviousAttributes.return_policy_revision_id](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreturn_policy_revision_id).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.return_resolution_id

Declared alternatives: [ReturnResolutionPreviousAttributes.return_resolution_id](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreturn_resolution_id).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.returned_total_money

Declared alternatives: [ReturnResolutionPreviousAttributes.returned_total_money](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesreturned_total_money).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.status

Declared alternatives: [ReturnResolutionPreviousAttributes.status](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributesstatus).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.supported_actions

Declared alternatives: [ReturnResolutionPreviousAttributes.supported_actions](../models/ReturnResolutionPreviousAttributes.md#returnresolutionpreviousattributessupported_actions).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.updated_at

Declared alternatives: [ApiKeyRevokedEvent.data.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at).

### ReturnResolutionUpdatedInstalledMerchantsEvent.data.previous_attributes.version

Declared alternatives: [ReturnDispositionPreviousAttributes.version](../models/ReturnDispositionPreviousAttributes.md#returndispositionpreviousattributesversion).

### ReturnResolutionUpdatedInstalledMerchantsEvent.source

Field definitions: [BalanceTransactionCreatedInstalledMerchantsEvent.source](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource).

