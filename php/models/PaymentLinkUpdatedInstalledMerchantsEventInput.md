[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentLinkUpdatedInstalledMerchantsEventInput

The `payment_link.updated` webhook payload for the `installed_merchants` event source.

Fields shared by partner webhook payloads.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"installed_merchants"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"payment_link.updated"`. |
| `partner_app_id` | Required | string | ID of the partner app that owns the receiving endpoint. Example: `"papp_01KEZF7C00Y8VMXYZ1GNPP3WHV"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `source` | Required | [PartnerWebhookEnvelopeSourceInput](../models/PartnerWebhookEnvelopeSourceInput.md#partnerwebhookenvelopesourceinput) and object | The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events. `source`: [field definitions](../models/BalanceTransactionCreatedInstalledMerchantsEventInput.md#balancetransactioncreatedinstalledmerchantseventinputsource). |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### PaymentLinkUpdatedInstalledMerchantsEventInput.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActorInput](../models/ReturnActorInput.md#returnactorinput) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/PaymentLinkCreatedInstalledMerchantsEventInput.md#paymentlinkcreatedinstalledmerchantseventinputdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdataprevious_attributes). |

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.object

Field definitions: [PaymentLinkCreatedInstalledMerchantsEventInput.data.object](../models/PaymentLinkCreatedInstalledMerchantsEventInput.md#paymentlinkcreatedinstalledmerchantseventinputdataobject).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `buyer_fields` | Optional | [CheckoutBuyerFieldsPreviousAttributesInput](../models/CheckoutBuyerFieldsPreviousAttributesInput.md#checkoutbuyerfieldspreviousattributesinput) or null | What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here. |
| `checkout_session_expires_in_seconds` | Optional | integer or null | Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that. `checkout_session_expires_in_seconds`: [declared alternatives](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdataprevious_attributescheckout_session_expires_in_seconds). |
| `completed_count` | Optional | integer or null | Number of paid checkout sessions started from this link. `completed_count`: [declared alternatives](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputcompleted_count). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `custom_fields` | Optional | Array of [PaymentLinkCustomFieldPreviousAttributesInput](../models/PaymentLinkCustomFieldPreviousAttributesInput.md#paymentlinkcustomfieldpreviousattributesinput) or null | Questions buyers answer before paying. Answers are recorded on the order and checkout session in `custom_field_answers`. `custom_fields`: [declared alternatives](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdataprevious_attributescustom_fields). |
| `custom_text` | Optional | [CheckoutCustomTextConfigPreviousAttributesInput](../models/CheckoutCustomTextConfigPreviousAttributesInput.md#checkoutcustomtextconfigpreviousattributesinput) or null | Custom text for checkouts started from this link. |
| `delivery_method_ids` | Optional | Array of string or null | Delivery methods the link offers. Empty when the link has none, and then its checkouts offer settings.checkout.default_delivery_methods when the order has items to deliver. `delivery_method_ids`: [declared alternatives](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdataprevious_attributesdelivery_method_ids). |
| `description` | Optional | string or null | Text about what the link sells, returned to buyers when they open it. `description`: [declared alternatives](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputdescription). |
| `donation_max_amount_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Largest amount a buyer can give on a donation link. Must be greater than zero and greater than or equal to donation_min_amount_money. Omit on create for no maximum. |
| `donation_min_amount_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Smallest amount a buyer can give on a donation link. |
| `donation_suggested_amount_money_options` | Optional | Array of [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Amounts a donation link offers as one-tap choices. Use the same currency for all suggested amounts and both bounds. `donation_suggested_amount_money_options`: [declared alternatives](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdataprevious_attributesdonation_suggested_amount_money_options). |
| `event_config` | Optional | [PaymentLinkEventConfigPreviousAttributesInput](../models/PaymentLinkEventConfigPreviousAttributesInput.md#paymentlinkeventconfigpreviousattributesinput) or null | Event details for an `event` link: when and where it takes place and how many tickets it sells. |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `external_reference_id`: [declared alternatives](../models/BundleArchivedInstalledMerchantsEventInput.md#bundlearchivedinstalledmerchantseventinputdataprevious_attributesexternal_reference_id). |
| `image` | Optional | [ImageAttachmentPreviousAttributesInput](../models/ImageAttachmentPreviousAttributesInput.md#imageattachmentpreviousattributesinput) or null | Image shown to buyers with the link. |
| `inactive_message` | Optional | string or null | Message to show the buyer when the link is inactive. `inactive_message`: [declared alternatives](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdataprevious_attributesinactive_message). |
| `inventory_routing_source` | Optional | [InventoryRoutingSourcePreviousAttributesInput](../models/InventoryRoutingSourcePreviousAttributesInput.md#inventoryroutingsourcepreviousattributesinput) or null | The inventory location or routing policy that supplies stock for the link's catalog lines. Absent when using the implicit single-Location fallback, which is evaluated again on use. |
| `is_sold_out` | Optional | boolean or null | True when event capacity is exhausted, every event tier is sold out, or a required catalog line cannot be bought at its minimum. A choice line is sold out when every offered variant is sold out. Evaluated independently of status and the sales window on reads and when Flint renders a webhook. Omitted when stock could not be read and on write responses. `is_sold_out`: [declared alternatives](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdataprevious_attributesis_sold_out). |
| `legal` | Optional | [CheckoutLegalConfigPreviousAttributesInput](../models/CheckoutLegalConfigPreviousAttributesInput.md#checkoutlegalconfigpreviousattributesinput) or null | The terms and policy links checkouts started from this link show the buyer. |
| `line_items` | Optional | Array of [PaymentLinkLineItemPreviousAttributesInput](../models/PaymentLinkLineItemPreviousAttributesInput.md#paymentlinklineitempreviousattributesinput) or null | What the link sells. `line_items`: [declared alternatives](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdataprevious_attributesline_items). |
| `max_completions` | Optional | integer or null | Most payments the link accepts, counted by `completed_count`. Absent means no limit. Once the limit is reached, resolving the link fails with a request error. It can't be set below `completed_count`. `max_completions`: [declared alternatives](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdataprevious_attributesmax_completions). |
| `merchant_id` | Optional | string or null | ID of the merchant this resource belongs to. `merchant_id`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributesmerchant_id). |
| `metadata` | Optional | [MetadataMapPreviousAttributesInput](../models/MetadataMapPreviousAttributesInput.md#metadatamappreviousattributesinput) or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. |
| `name` | Optional | string or null | Name of the payment link. `name`: [declared alternatives](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputname). |
| `payment_link_id` | Optional | string or null | Unique identifier for this payment link, prefixed `pl_`. `payment_link_id`: [declared alternatives](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputpayment_link_id). |
| `payment_link_type` | Optional | string or null | What kind of link this is. Values: `"standard"`, `"donation"`, `"event"`. `payment_link_type`: [declared alternatives](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputpayment_link_type). |
| `payments` | Optional | [CheckoutPaymentConfigPreviousAttributesInput](../models/CheckoutPaymentConfigPreviousAttributesInput.md#checkoutpaymentconfigpreviousattributesinput) or null | Payment options for checkouts started from this link. |
| `platform_fee_rule` | Optional | [PlatformFeeRulePreviousAttributesInput](../models/PlatformFeeRulePreviousAttributesInput.md#platformfeerulepreviousattributesinput) or null | The platform fee rule copied to checkouts started from this link. |
| `promotion_config` | Optional | [CheckoutPromotionConfigPreviousAttributesInput](../models/CheckoutPromotionConfigPreviousAttributesInput.md#checkoutpromotionconfigpreviousattributesinput) or null | Whether automatic promotions apply to checkouts started from this link and whether buyers can enter promotion codes. |
| `redirects` | Optional | [CheckoutRedirectsPreviousAttributesInput](../models/CheckoutRedirectsPreviousAttributesInput.md#checkoutredirectspreviousattributesinput) or null | Where checkout sessions started from this payment link send the buyer after payment, cancellation, or expiration. |
| `sales_end_at` | Optional | string or null | RFC3339 timestamp after which the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own, except that an event link without sales_end_at stops selling at event_config.event_at. A checkout opened before the end can still start payment for up to 15 minutes after it. `sales_end_at`: [declared alternatives](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdataprevious_attributessales_end_at). |
| `sales_start_at` | Optional | string or null | RFC3339 timestamp when buyers can first start a checkout from this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end, including the event start when no explicit end is set. `sales_start_at`: [declared alternatives](../models/PaymentLinkUpdatedInstalledMerchantsEventInput.md#paymentlinkupdatedinstalledmerchantseventinputdataprevious_attributessales_start_at). |
| `sales_summary` | Optional | [PaymentLinkSalesSummaryPreviousAttributesInput](../models/PaymentLinkSalesSummaryPreviousAttributesInput.md#paymentlinksalessummarypreviousattributesinput) or null | Present only with expand=sales_summary on GET /v1/payment-links or GET /v1/payment-links/{payment_link_id}. Available to merchant callers, including dashboard sessions and API keys with checkouts.payment_links.read. Uses the same paid-order definition as the merchant sales summary. |
| `status` | Optional | string or null | Whether the link can start new checkouts. Values: `"active"`, `"inactive"`. `status`: [declared alternatives](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputstatus). |
| `subscription_plan` | Optional | [ExpandedSubscriptionPlanSummaryPreviousAttributesInput](../models/ExpandedSubscriptionPlanSummaryPreviousAttributesInput.md#expandedsubscriptionplansummarypreviousattributesinput) or null | Present only when `expand` includes `subscription_plan`; `null` when expanded and there is no related subscription plan. |
| `subscription_plan_id` | Optional | string or null | ID of the subscription plan the link sells. Absent for a link that doesn't sell a subscription. `subscription_plan_id`: [declared alternatives](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputsubscription_plan_id). |
| `tax` | Optional | [CheckoutTaxConfigPreviousAttributesInput](../models/CheckoutTaxConfigPreviousAttributesInput.md#checkouttaxconfigpreviousattributesinput) or null | Tax settings for checkouts started from this link. |
| `theme` | Optional | [ThemeConfigPreviousAttributesInput](../models/ThemeConfigPreviousAttributesInput.md#themeconfigpreviousattributesinput) or null | The title and colors for checkouts started from this link, over your branding settings. |
| `tip` | Optional | [CheckoutTipConfigPreviousAttributesInput](../models/CheckoutTipConfigPreviousAttributesInput.md#checkouttipconfigpreviousattributesinput) or null | Tip options for checkouts started from this link. |
| `total_quantity_sold` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. `total_quantity_sold`: [declared alternatives](../models/BundleComponentPreviousAttributesInput.md#bundlecomponentpreviousattributesinputquantity). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `url` | Optional | string or null | URL buyers open to use the link. `url`: [declared alternatives](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputurl). |
| `version` | Optional | integer or null | Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write. `version`: [declared alternatives](../models/GiftCardFundingDisputePreviousAttributesInput.md#giftcardfundingdisputepreviousattributesinputversion). |

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.checkout_session_expires_in_seconds

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.checkout_session_expires_in_seconds variant 1

anyOf variant 1: Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that..

- Value shape: integer. Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that. Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that. Format: `int64`. minimum: `60`. maximum: `86400`. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.checkout_session_expires_in_seconds variant 2

anyOf variant 2.

- Value shape: null. Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.completed_count

Declared alternatives: [ExpandedPaymentLinkSummaryPreviousAttributesInput.completed_count](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputcompleted_count).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.created_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.custom_fields

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.custom_fields variant 1

anyOf variant 1: Questions buyers answer before paying. Answers are recorded on the order and checkout session in `custom_field_answers`..

- Value shape: Array of [PaymentLinkCustomFieldPreviousAttributesInput](../models/PaymentLinkCustomFieldPreviousAttributesInput.md#paymentlinkcustomfieldpreviousattributesinput). Questions buyers answer before paying. Answers are recorded on the order and checkout session in `custom_field_answers`. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.custom_fields variant 2

anyOf variant 2.

- Value shape: null. Questions buyers answer before paying. Answers are recorded on the order and checkout session in `custom_field_answers`. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.delivery_method_ids

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.delivery_method_ids variant 1

anyOf variant 1: Delivery methods the link offers. Empty when the link has none, and then its checkouts offer settings.checkout.default_delivery_methods when the order has items to deliver..

- Value shape: Array of string. Delivery methods the link offers. Empty when the link has none, and then its checkouts offer settings.checkout.default_delivery_methods when the order has items to deliver. Items: Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.delivery_method_ids variant 2

anyOf variant 2.

- Value shape: null. Delivery methods the link offers. Empty when the link has none, and then its checkouts offer settings.checkout.default_delivery_methods when the order has items to deliver. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.description

Declared alternatives: [ExpandedPaymentLinkSummaryPreviousAttributesInput.description](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputdescription).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.donation_suggested_amount_money_options

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.donation_suggested_amount_money_options variant 1

anyOf variant 1: Amounts a donation link offers as one-tap choices. Use the same currency for all suggested amounts and both bounds..

- Value shape: Array of [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput). Amounts a donation link offers as one-tap choices. Use the same currency for all suggested amounts and both bounds. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.donation_suggested_amount_money_options variant 2

anyOf variant 2.

- Value shape: null. Amounts a donation link offers as one-tap choices. Use the same currency for all suggested amounts and both bounds. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.external_reference_id

Declared alternatives: [BundleArchivedInstalledMerchantsEventInput.data.previous_attributes.external_reference_id](../models/BundleArchivedInstalledMerchantsEventInput.md#bundlearchivedinstalledmerchantseventinputdataprevious_attributesexternal_reference_id).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.inactive_message

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.inactive_message variant 1

anyOf variant 1: Message to show the buyer when the link is inactive..

- Value shape: string. Message to show the buyer when the link is inactive. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.inactive_message variant 2

anyOf variant 2.

- Value shape: null. Message to show the buyer when the link is inactive. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.is_sold_out

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.is_sold_out variant 1

anyOf variant 1: True when event capacity is exhausted, every event tier is sold out, or a required catalog line cannot be bought at its minimum. A choice line is sold out when every offered variant is sold out. Evaluated independently of status and the sales window on reads and when Flint renders a webhook. Omitted when stock could not be read and on write responses..

- Value shape: boolean. True when event capacity is exhausted, every event tier is sold out, or a required catalog line cannot be bought at its minimum. A choice line is sold out when every offered variant is sold out. Evaluated independently of status and the sales window on reads and when Flint renders a webhook. Omitted when stock could not be read and on write responses. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.is_sold_out variant 2

anyOf variant 2.

- Value shape: null. True when event capacity is exhausted, every event tier is sold out, or a required catalog line cannot be bought at its minimum. A choice line is sold out when every offered variant is sold out. Evaluated independently of status and the sales window on reads and when Flint renders a webhook. Omitted when stock could not be read and on write responses. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.line_items

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.line_items variant 1

anyOf variant 1: What the link sells..

- Value shape: (Array of ([PaymentLinkLineItemPreviousAttributesInput](../models/PaymentLinkLineItemPreviousAttributesInput.md#paymentlinklineitempreviousattributesinput) and ([PaymentLinkLineItemVariantPreviousAttributesInput](../models/PaymentLinkLineItemVariantPreviousAttributesInput.md#paymentlinklineitemvariantpreviousattributesinput) or [PaymentLinkLineItemBundlePreviousAttributesInput](../models/PaymentLinkLineItemBundlePreviousAttributesInput.md#paymentlinklineitembundlepreviousattributesinput) or [PaymentLinkLineItemCustomFixedPreviousAttributesInput](../models/PaymentLinkLineItemCustomFixedPreviousAttributesInput.md#paymentlinklineitemcustomfixedpreviousattributesinput) or [PaymentLinkLineItemCustomVariablePreviousAttributesInput](../models/PaymentLinkLineItemCustomVariablePreviousAttributesInput.md#paymentlinklineitemcustomvariablepreviousattributesinput)))). What the link sells. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.line_items variant 2

anyOf variant 2.

- Value shape: null. What the link sells. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.max_completions

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.max_completions variant 1

anyOf variant 1: Most payments the link accepts, counted by `completed_count`. Absent means no limit. Once the limit is reached, resolving the link fails with a request error. It can't be set below `completed_count`..

- Value shape: integer. Most payments the link accepts, counted by `completed_count`. Absent means no limit. Once the limit is reached, resolving the link fails with a request error. It can't be set below `completed_count`. Most payments the link accepts, counted by `completed_count`. Absent means no limit. Once the limit is reached, resolving the link fails with a request error. It can't be set below `completed_count`. Format: `int32`. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.max_completions variant 2

anyOf variant 2.

- Value shape: null. Most payments the link accepts, counted by `completed_count`. Absent means no limit. Once the limit is reached, resolving the link fails with a request error. It can't be set below `completed_count`. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.merchant_id

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.merchant_id](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributesmerchant_id).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.name

Declared alternatives: [ExpandedPaymentLinkSummaryPreviousAttributesInput.name](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputname).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.payment_link_id

Declared alternatives: [ExpandedPaymentLinkSummaryPreviousAttributesInput.payment_link_id](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputpayment_link_id).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.payment_link_type

Declared alternatives: [ExpandedPaymentLinkSummaryPreviousAttributesInput.payment_link_type](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputpayment_link_type).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.sales_end_at

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.sales_end_at variant 1

anyOf variant 1: RFC3339 timestamp after which the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own, except that an event link without sales_end_at stops selling at event_config.event_at. A checkout opened before the end can still start payment for up to 15 minutes after it..

- Value shape: string. RFC3339 timestamp after which the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own, except that an event link without sales_end_at stops selling at event_config.event_at. A checkout opened before the end can still start payment for up to 15 minutes after it. RFC3339 timestamp after which the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own, except that an event link without sales_end_at stops selling at event_config.event_at. A checkout opened before the end can still start payment for up to 15 minutes after it. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.sales_end_at variant 2

anyOf variant 2.

- Value shape: null. RFC3339 timestamp after which the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own, except that an event link without sales_end_at stops selling at event_config.event_at. A checkout opened before the end can still start payment for up to 15 minutes after it. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.sales_start_at

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.sales_start_at variant 1

anyOf variant 1: RFC3339 timestamp when buyers can first start a checkout from this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end, including the event start when no explicit end is set..

- Value shape: string. RFC3339 timestamp when buyers can first start a checkout from this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end, including the event start when no explicit end is set. RFC3339 timestamp when buyers can first start a checkout from this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end, including the event start when no explicit end is set. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.sales_start_at variant 2

anyOf variant 2.

- Value shape: null. RFC3339 timestamp when buyers can first start a checkout from this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end, including the event start when no explicit end is set. 

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.status

Declared alternatives: [ExpandedPaymentLinkSummaryPreviousAttributesInput.status](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputstatus).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.subscription_plan_id

Declared alternatives: [ExpandedPaymentLinkSummaryPreviousAttributesInput.subscription_plan_id](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputsubscription_plan_id).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.total_quantity_sold

Declared alternatives: [BundleComponentPreviousAttributesInput.quantity](../models/BundleComponentPreviousAttributesInput.md#bundlecomponentpreviousattributesinputquantity).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.updated_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.url

Declared alternatives: [ExpandedPaymentLinkSummaryPreviousAttributesInput.url](../models/ExpandedPaymentLinkSummaryPreviousAttributesInput.md#expandedpaymentlinksummarypreviousattributesinputurl).

### PaymentLinkUpdatedInstalledMerchantsEventInput.data.previous_attributes.version

Declared alternatives: [GiftCardFundingDisputePreviousAttributesInput.version](../models/GiftCardFundingDisputePreviousAttributesInput.md#giftcardfundingdisputepreviousattributesinputversion).

### PaymentLinkUpdatedInstalledMerchantsEventInput.source

Field definitions: [BalanceTransactionCreatedInstalledMerchantsEventInput.source](../models/BalanceTransactionCreatedInstalledMerchantsEventInput.md#balancetransactioncreatedinstalledmerchantseventinputsource).

