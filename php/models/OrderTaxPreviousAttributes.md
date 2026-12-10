[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderTaxPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `attention` | Optional | [OrderTaxAttentionPreviousAttributes](../models/OrderTaxAttentionPreviousAttributes.md#ordertaxattentionpreviousattributes) or null | Tax information that needs merchant attention. Null when no tax attention is outstanding. Captured payments and refunds remain recorded; contact Flint support before changing tax. Omitted from buyer responses. Always present with merchant credentials. `attention`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesattention). |
| `automatic_profile` | Optional | string or null | Identifies which automatic tax behavior applies to this order. connected means the account's tax connection calculated it. standard marks an order calculated before automatic tax required a tax connection. Values: `"standard"`, `"connected"`. `automatic_profile`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesautomatic_profile). |
| `available_location_inputs` | Optional | Array of string or null | How you can give Flint a tax location while `status` is `requires_location`. `provided` means send `tax.location`. `available_location_inputs`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesavailable_location_inputs). |
| `callback_evaluation` | Optional | [OrderTaxCallbackEvaluationPreviousAttributes](../models/OrderTaxCallbackEvaluationPreviousAttributes.md#ordertaxcallbackevaluationpreviousattributes) or null | The tax calculation callback evaluation whose components the order's tax uses. Returned only on a `callback` order after your callback has answered; absent while tax is `requires_location` or `incomplete`, and on orders with nothing to tax. `callback_evaluation`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributescallback_evaluation). |
| `components_source` | Optional | string or null | Where the order's external tax components come from: `provided` when you send them, or `callback` when Flint asks your selected tax calculation callback. Returned only while tax is enabled in external mode; absent for automatic tax and when tax is off. Values: `"provided"`, `"callback"`. `components_source`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributescomponents_source). |
| `delivery_charge_calculation` | Optional | [DeliveryChargeTaxCalculationRequestPreviousAttributes](../models/DeliveryChargeTaxCalculationRequestPreviousAttributes.md#deliverychargetaxcalculationrequestpreviousattributes) or null | The percentage tax template for checkout-generated delivery charges, including paid pickup. Returned only when tax is enabled in external mode with `components_source` `provided` and a template is set. Existing charges retain their own tax.calculation. |
| `enabled` | Optional | boolean or null | Whether Flint calculates tax for the order. When `false`, `status` is `not_required`. `enabled`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesenabled). |
| `exemption` | Optional | [OrderTaxExemptionPreviousAttributes](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributes) or null | The exemption assessment recorded for this sale, when one exists. Frozen when tax commits; older snapshots omit details that were never recorded. `exemption`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesexemption). |
| `location` | Optional | [OrderTaxLocationPreviousAttributes](../models/OrderTaxLocationPreviousAttributes.md#ordertaxlocationpreviousattributes) or null | The order's tax location, once one is established. Flint taxes items and charges without a fulfillment destination of their own there. Omitted when every taxable item and charge is taxed at its own fulfillment destination and those destinations differ, unless you provided one. `location`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributeslocation). |
| `mode` | Optional | string or null | Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`). Values: `"automatic"`, `"external"`. `mode`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesmode). |
| `price_mode` | Optional | string or null | Whether the order's prices include tax (`inclusive`) or tax is added to them (`additive`). Present on every order Flint renders after 2026-10-20; a response replayed for an idempotent retry of an earlier request omits it. Each line item and charge also states its own mode in `tax.calculation.price_mode`, which decides that item's tax. Values: `"additive"`, `"inclusive"`. `price_mode`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesprice_mode). |
| `reverse_charge` | Optional | [TaxReverseChargePreviousAttributes](../models/TaxReverseChargePreviousAttributes.md#taxreversechargepreviousattributes) or null | Set when the buyer accounts for the tax: automatic tax got a reverse-charge result for the customer's tax ID, or an external component sent `taxability_reason` `reverse_charge`. Its rows carry no tax. Invoices freeze it. `null` when no reverse charge applies. |
| `status` | Optional | string or null | Whether the order's tax is ready. Payment requires `calculated`, `exempt`, or `not_required`. Values: `"not_required"`, `"requires_location"`, `"calculated"`, `"exempt"`, `"incomplete"`. `status`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesstatus). |
| `supported_countries` | Optional | Array of string or null | Read-only. Present only when automatic tax limits the countries this order can be taxed in. Lists the sorted ISO 3166-1 alpha-2 countries it accepts. Empty when automatic tax can't calculate the order anywhere until its setup is fixed. Omitted when automatic tax accepts every country. `supported_countries`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributessupported_countries). |
| `tax_breakdowns` | Optional | Array of (object and Alternative shapes (see declared variants)) or null | One row per jurisdiction for each line item and charge, plus any flat order taxes. External tax always produces rows. Automatic tax produces rows outside the US, one per national or provincial tax; US automatic tax doesn't produce rows. `tax_breakdowns`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns). |

### OrderTaxPreviousAttributes.attention

Tax information that needs merchant attention. Null when no tax attention is outstanding. Captured payments and refunds remain recorded; contact Flint support before changing tax. Omitted from buyer responses. Always present with merchant credentials.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Conditional | string or null | tax_commitment_failed means Flint could not verify the order's recorded tax information. New codes may be added. Values: `"tax_commitment_failed"`. `code`: [declared alternatives](../models/OrderTaxAttentionPreviousAttributes.md#ordertaxattentionpreviousattributescode). |
| `message` | Conditional | string or null | Merchant-facing explanation and next step. `message`: [declared alternatives](../models/OrderTaxAttentionPreviousAttributes.md#ordertaxattentionpreviousattributesmessage). |
| `started_at` | Conditional | string or null | When this outstanding tax issue was first recorded, in UTC. `started_at`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesattention-variant-1started_at). |

### OrderTaxPreviousAttributes.attention variant 1: `code` = `"tax_commitment_failed"`

anyOf OrderTaxAttentionPreviousAttributes.

- Optional: `code`, `message`, `started_at`.

### OrderTaxPreviousAttributes.attention variant 2

anyOf variant 2.

- Undeclared: `code`, `message`, `started_at`.
- Value shape: null. Tax information that needs merchant attention. Null when no tax attention is outstanding. Captured payments and refunds remain recorded; contact Flint support before changing tax. Omitted from buyer responses. Always present with merchant credentials. 

### OrderTaxPreviousAttributes.attention variant 1.code

Declared alternatives: [OrderTaxAttentionPreviousAttributes.code](../models/OrderTaxAttentionPreviousAttributes.md#ordertaxattentionpreviousattributescode).

### OrderTaxPreviousAttributes.attention variant 1.message

Declared alternatives: [OrderTaxAttentionPreviousAttributes.message](../models/OrderTaxAttentionPreviousAttributes.md#ordertaxattentionpreviousattributesmessage).

### OrderTaxPreviousAttributes.attention variant 1.started_at

### OrderTaxPreviousAttributes.attention variant 1.started_at variant 1

anyOf variant 1: When this outstanding tax issue was first recorded, in UTC..

- Value shape: string. When this outstanding tax issue was first recorded, in UTC. When this outstanding tax issue was first recorded, in UTC. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderTaxPreviousAttributes.attention variant 1.started_at variant 2

anyOf variant 2.

- Value shape: null. When this outstanding tax issue was first recorded, in UTC. 

### OrderTaxPreviousAttributes.automatic_profile

### OrderTaxPreviousAttributes.automatic_profile variant 1

anyOf variant 1: Identifies which automatic tax behavior applies to this order. connected means the account's tax connection calculated it. standard marks an order calculated before automatic tax required a tax connection..

- Value shape: string. Identifies which automatic tax behavior applies to this order. connected means the account's tax connection calculated it. standard marks an order calculated before automatic tax required a tax connection. Values: `"standard"`, `"connected"`.

### OrderTaxPreviousAttributes.automatic_profile variant 2

anyOf variant 2.

- Value shape: null. Identifies which automatic tax behavior applies to this order. connected means the account's tax connection calculated it. standard marks an order calculated before automatic tax required a tax connection. 

### OrderTaxPreviousAttributes.available_location_inputs

### OrderTaxPreviousAttributes.available_location_inputs variant 1

anyOf variant 1: How you can give Flint a tax location while `status` is `requires_location`. `provided` means send `tax.location`..

- Value shape: Array of string. How you can give Flint a tax location while `status` is `requires_location`. `provided` means send `tax.location`. 

### OrderTaxPreviousAttributes.available_location_inputs variant 2

anyOf variant 2.

- Value shape: null. How you can give Flint a tax location while `status` is `requires_location`. `provided` means send `tax.location`. 

### OrderTaxPreviousAttributes.callback_evaluation

The tax calculation callback evaluation whose components the order's tax uses. Returned only on a `callback` order after your callback has answered; absent while tax is `requires_location` or `incomplete`, and on orders with nothing to tax.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `evaluated_at` | Conditional | string or null | When Flint saved your callback's answer for the order's current inputs. A change that recalculates tax with identical inputs after the 15-minute cache updates it; a payment that confirms an unchanged answer doesn't. Payment calls your callback again when it is more than 24 hours old. `evaluated_at`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributescallback_evaluation-variant-1evaluated_at). |
| `tax_calculation_evaluation_id` | Conditional | string or null | The evaluation ID (`tce_...`) Flint sent your callback as `tax_calculation_evaluation_id` and `webhook-id`. Identical inputs keep the same ID. `tax_calculation_evaluation_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributescallback_evaluation-variant-1tax_calculation_evaluation_id). |

### OrderTaxPreviousAttributes.callback_evaluation variant 1

anyOf OrderTaxCallbackEvaluationPreviousAttributes.

- Optional: `evaluated_at`, `tax_calculation_evaluation_id`.

### OrderTaxPreviousAttributes.callback_evaluation variant 2

anyOf variant 2.

- Undeclared: `evaluated_at`, `tax_calculation_evaluation_id`.
- Value shape: null. The tax calculation callback evaluation whose components the order's tax uses. Returned only on a `callback` order after your callback has answered; absent while tax is `requires_location` or `incomplete`, and on orders with nothing to tax. 

### OrderTaxPreviousAttributes.callback_evaluation variant 1.evaluated_at

### OrderTaxPreviousAttributes.callback_evaluation variant 1.evaluated_at variant 1

anyOf variant 1: When Flint saved your callback's answer for the order's current inputs. A change that recalculates tax with identical inputs after the 15-minute cache updates it; a payment that confirms an unchanged answer doesn't. Payment calls your callback again when it is more than 24 hours old..

- Value shape: string. When Flint saved your callback's answer for the order's current inputs. A change that recalculates tax with identical inputs after the 15-minute cache updates it; a payment that confirms an unchanged answer doesn't. Payment calls your callback again when it is more than 24 hours old. When Flint saved your callback's answer for the order's current inputs. A change that recalculates tax with identical inputs after the 15-minute cache updates it; a payment that confirms an unchanged answer doesn't. Payment calls your callback again when it is more than 24 hours old. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### OrderTaxPreviousAttributes.callback_evaluation variant 1.evaluated_at variant 2

anyOf variant 2.

- Value shape: null. When Flint saved your callback's answer for the order's current inputs. A change that recalculates tax with identical inputs after the 15-minute cache updates it; a payment that confirms an unchanged answer doesn't. Payment calls your callback again when it is more than 24 hours old. 

### OrderTaxPreviousAttributes.callback_evaluation variant 1.tax_calculation_evaluation_id

### OrderTaxPreviousAttributes.callback_evaluation variant 1.tax_calculation_evaluation_id variant 1

anyOf variant 1: The evaluation ID (`tce_...`) Flint sent your callback as `tax_calculation_evaluation_id` and `webhook-id`. Identical inputs keep the same ID..

- Value shape: string. The evaluation ID (`tce_...`) Flint sent your callback as `tax_calculation_evaluation_id` and `webhook-id`. Identical inputs keep the same ID. The evaluation ID (`tce_...`) Flint sent your callback as `tax_calculation_evaluation_id` and `webhook-id`. Identical inputs keep the same ID. Example: `"tce_01KEZF7C00Z61NNPEAF0CNSXP4"`. 

### OrderTaxPreviousAttributes.callback_evaluation variant 1.tax_calculation_evaluation_id variant 2

anyOf variant 2.

- Value shape: null. The evaluation ID (`tce_...`) Flint sent your callback as `tax_calculation_evaluation_id` and `webhook-id`. Identical inputs keep the same ID. 

### OrderTaxPreviousAttributes.components_source

### OrderTaxPreviousAttributes.components_source variant 1

anyOf variant 1: Where the order's external tax components come from: `provided` when you send them, or `callback` when Flint asks your selected tax calculation callback. Returned only while tax is enabled in external mode; absent for automatic tax and when tax is off..

- Value shape: string. Where the order's external tax components come from: `provided` when you send them, or `callback` when Flint asks your selected tax calculation callback. Returned only while tax is enabled in external mode; absent for automatic tax and when tax is off. Values: `"provided"`, `"callback"`.

### OrderTaxPreviousAttributes.components_source variant 2

anyOf variant 2.

- Value shape: null. Where the order's external tax components come from: `provided` when you send them, or `callback` when Flint asks your selected tax calculation callback. Returned only while tax is enabled in external mode; absent for automatic tax and when tax is off. 

### OrderTaxPreviousAttributes.enabled

### OrderTaxPreviousAttributes.enabled variant 1

anyOf variant 1: Whether Flint calculates tax for the order. When `false`, `status` is `not_required`..

- Value shape: boolean. Whether Flint calculates tax for the order. When `false`, `status` is `not_required`. 

### OrderTaxPreviousAttributes.enabled variant 2

anyOf variant 2.

- Value shape: null. Whether Flint calculates tax for the order. When `false`, `status` is `not_required`. 

### OrderTaxPreviousAttributes.exemption

The exemption assessment recorded for this sale, when one exists. Frozen when tax commits; older snapshots omit details that were never recorded.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `certificate_number` | Conditional | string or null | Certificate number recorded at assessment. Omitted when none was recorded. `certificate_number`: [declared alternatives](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributescertificate_number). |
| `coverage` | Conditional | object and Alternative shapes (see declared variants) or null | Jurisdictions covered by the exemption at assessment. Omitted when no coverage was recorded. `coverage`: [declared alternatives](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributescoverage). |
| `customer_id` | Conditional | string or null | ID of the customer the exemption was assessed from, when one was linked. `customer_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesexemption-variant-1customer_id). |
| `customer_tax_exemption_id` | Conditional | string or null | Customer exemption record used for this assessment. Omitted for blanket flags, order declarations, and older snapshots. `customer_tax_exemption_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesexemption-variant-1customer_tax_exemption_id). |
| `end_date` | Conditional | string or null | Last day of the selected record's exemption, inclusive. Omitted when no end date was recorded. `end_date`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesexemption-variant-1end_date). |
| `evidence_reference` | Conditional | string or null | Merchant-only reference to supporting evidence recorded at assessment. Buyer views omit it. Never printed on buyer documents. `evidence_reference`: [declared alternatives](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributesevidence_reference). |
| `reason` | Conditional | string or null | Exemption reason recorded at assessment. Omitted when no reason was recorded. Values: [13 declared values](BuyerOrderTaxExemptionInput.md#buyerordertaxexemptioninput-reason-values). `reason`: [declared alternatives](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributesreason). |
| `source` | Conditional | string or null | The source of the tax exemption assessment. Omitted when the source has not been established. Values: `"none"`, `"customer"`, `"order"`. `source`: [declared alternatives](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributessource). |
| `start_date` | Conditional | string or null | First day of the selected record's exemption, inclusive. Omitted when no date was recorded. `start_date`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributesexemption-variant-1start_date). |
| `tax_exempt` | Conditional | boolean or null | Whether an exemption applied to this sale. An exempt sale has zero tax and taxability_reason customer_exempt. `tax_exempt`: [declared alternatives](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributestax_exempt). |

### OrderTaxPreviousAttributes.exemption variant 1

anyOf OrderTaxExemptionPreviousAttributes.

- Optional: `certificate_number`, `coverage`, `customer_id`, `customer_tax_exemption_id`, `end_date`, `evidence_reference`, `reason`, `source`, `start_date`, `tax_exempt`.

### OrderTaxPreviousAttributes.exemption variant 2

anyOf variant 2.

- Undeclared: `certificate_number`, `coverage`, `customer_id`, `customer_tax_exemption_id`, `end_date`, `evidence_reference`, `reason`, `source`, `start_date`, `tax_exempt`.
- Value shape: null. The exemption assessment recorded for this sale, when one exists. Frozen when tax commits; older snapshots omit details that were never recorded. 

### OrderTaxPreviousAttributes.exemption variant 1.certificate_number

Declared alternatives: [OrderTaxExemptionPreviousAttributes.certificate_number](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributescertificate_number).

### OrderTaxPreviousAttributes.exemption variant 1.coverage

Declared alternatives: [OrderTaxExemptionPreviousAttributes.coverage](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributescoverage).

### OrderTaxPreviousAttributes.exemption variant 1.customer_id

### OrderTaxPreviousAttributes.exemption variant 1.customer_id variant 1

anyOf variant 1: ID of the customer the exemption was assessed from, when one was linked..

- Value shape: string. ID of the customer the exemption was assessed from, when one was linked. ID of the customer the exemption was assessed from, when one was linked. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### OrderTaxPreviousAttributes.exemption variant 1.customer_id variant 2

anyOf variant 2.

- Value shape: null. ID of the customer the exemption was assessed from, when one was linked. 

### OrderTaxPreviousAttributes.exemption variant 1.customer_tax_exemption_id

### OrderTaxPreviousAttributes.exemption variant 1.customer_tax_exemption_id variant 1

anyOf variant 1: Customer exemption record used for this assessment. Omitted for blanket flags, order declarations, and older snapshots..

- Value shape: string. Customer exemption record used for this assessment. Omitted for blanket flags, order declarations, and older snapshots. Customer exemption record used for this assessment. Omitted for blanket flags, order declarations, and older snapshots. Example: `"ctex_01KEZF7C009N0YTK0NMWP1XZPW"`. 

### OrderTaxPreviousAttributes.exemption variant 1.customer_tax_exemption_id variant 2

anyOf variant 2.

- Value shape: null. Customer exemption record used for this assessment. Omitted for blanket flags, order declarations, and older snapshots. 

### OrderTaxPreviousAttributes.exemption variant 1.end_date

### OrderTaxPreviousAttributes.exemption variant 1.end_date variant 1

anyOf variant 1: Last day of the selected record's exemption, inclusive. Omitted when no end date was recorded..

- Value shape: string. Last day of the selected record's exemption, inclusive. Omitted when no end date was recorded. Last day of the selected record's exemption, inclusive. Omitted when no end date was recorded. Format: `date`. Example: `"2026-08-02"`. 

### OrderTaxPreviousAttributes.exemption variant 1.end_date variant 2

anyOf variant 2.

- Value shape: null. Last day of the selected record's exemption, inclusive. Omitted when no end date was recorded. 

### OrderTaxPreviousAttributes.exemption variant 1.evidence_reference

Declared alternatives: [OrderTaxExemptionPreviousAttributes.evidence_reference](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributesevidence_reference).

### OrderTaxPreviousAttributes.exemption variant 1.reason

Declared alternatives: [OrderTaxExemptionPreviousAttributes.reason](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributesreason).

### OrderTaxPreviousAttributes.exemption variant 1.source

Declared alternatives: [OrderTaxExemptionPreviousAttributes.source](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributessource).

### OrderTaxPreviousAttributes.exemption variant 1.start_date

### OrderTaxPreviousAttributes.exemption variant 1.start_date variant 1

anyOf variant 1: First day of the selected record's exemption, inclusive. Omitted when no date was recorded..

- Value shape: string. First day of the selected record's exemption, inclusive. Omitted when no date was recorded. First day of the selected record's exemption, inclusive. Omitted when no date was recorded. Format: `date`. Example: `"2026-08-02"`. 

### OrderTaxPreviousAttributes.exemption variant 1.start_date variant 2

anyOf variant 2.

- Value shape: null. First day of the selected record's exemption, inclusive. Omitted when no date was recorded. 

### OrderTaxPreviousAttributes.exemption variant 1.tax_exempt

Declared alternatives: [OrderTaxExemptionPreviousAttributes.tax_exempt](../models/OrderTaxExemptionPreviousAttributes.md#ordertaxexemptionpreviousattributestax_exempt).

### OrderTaxPreviousAttributes.location

The order's tax location, once one is established. Flint taxes items and charges without a fulfillment destination of their own there. Omitted when every taxable item and charge is taxed at its own fulfillment destination and those destinations differ, unless you provided one.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Conditional | [AddressPreviousAttributes](../models/AddressPreviousAttributes.md#addresspreviousattributes) or null | Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `address`: [declared alternatives](../models/DeliveryAddressAdvisoryResourcePreviousAttributes.md#deliveryaddressadvisoryresourcepreviousattributessuggested_address). |
| `address_source` | Conditional | string or null | Where the tax address came from. Values: `"provided"`, `"fulfillment"`, `"customer"`, `"location"`, `"merchant"`. `address_source`: [declared alternatives](../models/OrderTaxLocationPreviousAttributes.md#ordertaxlocationpreviousattributesaddress_source). |
| `address_type` | Conditional | string or null | The kind of address Flint used to calculate tax. Values: `"postal_code"`, `"tax_address"`, `"billing_address"`, `"shipping_address"`, `"business_address"`. `address_type`: [declared alternatives](../models/OrderTaxLocationPreviousAttributes.md#ordertaxlocationpreviousattributesaddress_type). |
| `customer_id` | Conditional | string or null | ID of the customer whose saved address Flint used, when `address_source` is `customer`. `customer_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributeslocation-variant-1customer_id). |
| `fulfillment_id` | Conditional | string or null | ID of the fulfillment whose shipping address Flint used. Absent when the address is the order's `delivery_destination`. `fulfillment_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributeslocation-variant-1fulfillment_id). |
| `location_id` | Conditional | string or null | ID of the pickup store whose address Flint used, when `address_source` is `location`. `location_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributeslocation-variant-1location_id). |

### OrderTaxPreviousAttributes.location variant 1

anyOf OrderTaxLocationPreviousAttributes.

- Optional: `address`, `address_source`, `address_type`, `customer_id`, `fulfillment_id`, `location_id`.

### OrderTaxPreviousAttributes.location variant 2

anyOf variant 2.

- Undeclared: `address`, `address_source`, `address_type`, `customer_id`, `fulfillment_id`, `location_id`.
- Value shape: null. The order's tax location, once one is established. Flint taxes items and charges without a fulfillment destination of their own there. Omitted when every taxable item and charge is taxed at its own fulfillment destination and those destinations differ, unless you provided one. 

### OrderTaxPreviousAttributes.location variant 1.address

Declared alternatives: [DeliveryAddressAdvisoryResourcePreviousAttributes.suggested_address](../models/DeliveryAddressAdvisoryResourcePreviousAttributes.md#deliveryaddressadvisoryresourcepreviousattributessuggested_address).

### OrderTaxPreviousAttributes.location variant 1.address_source

Declared alternatives: [OrderTaxLocationPreviousAttributes.address_source](../models/OrderTaxLocationPreviousAttributes.md#ordertaxlocationpreviousattributesaddress_source).

### OrderTaxPreviousAttributes.location variant 1.address_type

Declared alternatives: [OrderTaxLocationPreviousAttributes.address_type](../models/OrderTaxLocationPreviousAttributes.md#ordertaxlocationpreviousattributesaddress_type).

### OrderTaxPreviousAttributes.location variant 1.customer_id

### OrderTaxPreviousAttributes.location variant 1.customer_id variant 1

anyOf variant 1: ID of the customer whose saved address Flint used, when `address_source` is `customer`..

- Value shape: string. ID of the customer whose saved address Flint used, when `address_source` is `customer`. ID of the customer whose saved address Flint used, when `address_source` is `customer`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### OrderTaxPreviousAttributes.location variant 1.customer_id variant 2

anyOf variant 2.

- Value shape: null. ID of the customer whose saved address Flint used, when `address_source` is `customer`. 

### OrderTaxPreviousAttributes.location variant 1.fulfillment_id

### OrderTaxPreviousAttributes.location variant 1.fulfillment_id variant 1

anyOf variant 1: ID of the fulfillment whose shipping address Flint used. Absent when the address is the order's `delivery_destination`..

- Value shape: string. ID of the fulfillment whose shipping address Flint used. Absent when the address is the order's `delivery_destination`. ID of the fulfillment whose shipping address Flint used. Absent when the address is the order's `delivery_destination`. Example: `"ful_01KEZF7C00F24WVSTTWR1FQX5T"`. 

### OrderTaxPreviousAttributes.location variant 1.fulfillment_id variant 2

anyOf variant 2.

- Value shape: null. ID of the fulfillment whose shipping address Flint used. Absent when the address is the order's `delivery_destination`. 

### OrderTaxPreviousAttributes.location variant 1.location_id

### OrderTaxPreviousAttributes.location variant 1.location_id variant 1

anyOf variant 1: ID of the pickup store whose address Flint used, when `address_source` is `location`..

- Value shape: string. ID of the pickup store whose address Flint used, when `address_source` is `location`. ID of the pickup store whose address Flint used, when `address_source` is `location`. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. 

### OrderTaxPreviousAttributes.location variant 1.location_id variant 2

anyOf variant 2.

- Value shape: null. ID of the pickup store whose address Flint used, when `address_source` is `location`. 

### OrderTaxPreviousAttributes.mode

### OrderTaxPreviousAttributes.mode variant 1

anyOf variant 1: Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`)..

- Value shape: string. Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`). Values: `"automatic"`, `"external"`.

### OrderTaxPreviousAttributes.mode variant 2

anyOf variant 2.

- Value shape: null. Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`). 

### OrderTaxPreviousAttributes.price_mode

### OrderTaxPreviousAttributes.price_mode variant 1

anyOf variant 1: Whether the order's prices include tax (`inclusive`) or tax is added to them (`additive`). Present on every order Flint renders after 2026-10-20; a response replayed for an idempotent retry of an earlier request omits it. Each line item and charge also states its own mode in `tax.calculation.price_mode`, which decides that item's tax..

- Value shape: string. Whether the order's prices include tax (`inclusive`) or tax is added to them (`additive`). Present on every order Flint renders after 2026-10-20; a response replayed for an idempotent retry of an earlier request omits it. Each line item and charge also states its own mode in `tax.calculation.price_mode`, which decides that item's tax. Values: `"additive"`, `"inclusive"`.

### OrderTaxPreviousAttributes.price_mode variant 2

anyOf variant 2.

- Value shape: null. Whether the order's prices include tax (`inclusive`) or tax is added to them (`additive`). Present on every order Flint renders after 2026-10-20; a response replayed for an idempotent retry of an earlier request omits it. Each line item and charge also states its own mode in `tax.calculation.price_mode`, which decides that item's tax. 

### OrderTaxPreviousAttributes.status

### OrderTaxPreviousAttributes.status variant 1

anyOf variant 1: Whether the order's tax is ready. Payment requires `calculated`, `exempt`, or `not_required`..

- Value shape: string. Whether the order's tax is ready. Payment requires `calculated`, `exempt`, or `not_required`. Values: `"not_required"`, `"requires_location"`, `"calculated"`, `"exempt"`, `"incomplete"`.

### OrderTaxPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. Whether the order's tax is ready. Payment requires `calculated`, `exempt`, or `not_required`. 

### OrderTaxPreviousAttributes.supported_countries

### OrderTaxPreviousAttributes.supported_countries variant 1

anyOf variant 1: Read-only. Present only when automatic tax limits the countries this order can be taxed in. Lists the sorted ISO 3166-1 alpha-2 countries it accepts. Empty when automatic tax can't calculate the order anywhere until its setup is fixed. Omitted when automatic tax accepts every country..

- Value shape: Array of string. Read-only. Present only when automatic tax limits the countries this order can be taxed in. Lists the sorted ISO 3166-1 alpha-2 countries it accepts. Empty when automatic tax can't calculate the order anywhere until its setup is fixed. Omitted when automatic tax accepts every country. 

### OrderTaxPreviousAttributes.supported_countries variant 2

anyOf variant 2.

- Value shape: null. Read-only. Present only when automatic tax limits the countries this order can be taxed in. Lists the sorted ISO 3166-1 alpha-2 countries it accepts. Empty when automatic tax can't calculate the order anywhere until its setup is fixed. Omitted when automatic tax accepts every country. 

### OrderTaxPreviousAttributes.tax_breakdowns

### OrderTaxPreviousAttributes.tax_breakdowns variant 1

anyOf variant 1: One row per jurisdiction for each line item and charge, plus any flat order taxes. External tax always produces rows. Automatic tax produces rows outside the US, one per national or provincial tax; US automatic tax doesn't produce rows..

- Value shape: Array of (object and Alternative shapes (see declared variants) and object and Alternative shapes (see declared variants)). One row per jurisdiction for each line item and charge, plus any flat order taxes. External tax always produces rows. Automatic tax produces rows outside the US, one per national or provincial tax; US automatic tax doesn't produce rows. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 2

anyOf variant 2.

- Value shape: null. One row per jurisdiction for each line item and charge, plus any flat order taxes. External tax always produces rows. Automatic tax produces rows outside the US, one per national or provincial tax; US automatic tax doesn't produce rows. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation_type` | Optional | (string or null) | How the tax is figured: a percentage of the taxable amount, or a fixed amount. Values: `"percentage"`, `"flat_amount"`. `calculation_type`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1-variant-1calculation_type), [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1-variant-2calculation_type). |
| `flat_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The fixed tax amount. Present on `flat_amount` rows. |
| `fulfillment_choice_group_id` | Optional | string or null | ID of the delivery choice group whose delivery this row's tax covers. On a line item row, the row taxes the share of the line item that group delivers. On a charge row, it taxes that group's delivery charge. Set only on automatic tax rows outside the US, and only when delivery was chosen from a delivery quote. A delivery charge's row gets it only when the `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by payment or by issuing an invoice keeps the value it had. A delivery charge priced with `taxable_items_share` after its delivery choice is no longer available can carry the ID of the fulfillment that holds the charge instead. Omitted on external tax rows and on every other row. `fulfillment_choice_group_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1fulfillment_choice_group_id). |
| `jurisdiction` | Optional | [TaxJurisdictionPreviousAttributes](../models/TaxJurisdictionPreviousAttributes.md#taxjurisdictionpreviousattributes) or null | The taxing authority this row's tax is owed to. |
| `location_id` | Optional | string or null | ID of the location whose address was the seller origin for this row's tax: the location the goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for goods and charges that a fulfillment sends from one location. Separate shares of a line item can have different origin locations. Omitted when the tax was sourced from the merchant's legal origin, which covers services, goods with no fulfilling location yet, goods whose fulfillments can't be split by location, a charge whose fulfillments leave from more than one location, and every external tax row. `location_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1location_id). |
| `order_charge_id` | Optional | string or null | ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax. `order_charge_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1order_charge_id). |
| `order_id` | Optional | string or null | ID of the order this tax row belongs to, including the parent of any order_line_item_id or order_charge_id reference. `order_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1order_id). |
| `order_line_item_id` | Optional | string or null | ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax. `order_line_item_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1order_line_item_id). |
| `percent` | Optional | number or null | Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Present on `percentage` rows. `percent`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1percent). |
| `price_mode` | Optional | string or null | Whether the price this row taxes already includes the tax. Values: `"additive"`, `"inclusive"`. `price_mode`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1price_mode). |
| `tax_breakdown_id` | Optional | string or null | ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax. `tax_breakdown_id`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1tax_breakdown_id). |
| `tax_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The tax this row adds up to. Zero when the amount isn't taxable or the customer is tax-exempt. |
| `tax_type` | Optional | string or null | The kind of tax this row collects. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`. `tax_type`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1tax_type). |
| `taxability_reason` | Optional | string or null | Why the row's tax is what it is. Values: [10 declared values](#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1-taxability_reason-values). `taxability_reason`: [declared alternatives](../models/OrderTaxPreviousAttributes.md#ordertaxpreviousattributestax_breakdowns-variant-1-fields-1taxability_reason). |
| `taxable_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The amount this row's tax is based on. On an additive percentage row it is the price, on an inclusive row it is the price minus the tax in it, and on a flat row it is the order's taxable amount. Zero when the amount isn't taxable. |

#### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1 taxability_reason values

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

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 1: `calculation_type` = `"percentage"`

anyOf TaxBreakdownPercentagePreviousAttributes.

- Constraints for `calculation_type`: Values: `"percentage"`.

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 2: `calculation_type` = `"flat_amount"`

anyOf TaxBreakdownFlatAmountPreviousAttributes.

- Constraints for `calculation_type`: Values: `"flat_amount"`.

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 1.calculation_type

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 1.calculation_type variant 1

anyOf group 1 variant 1: How the tax is figured: a percentage of the taxable amount, or a fixed amount..

- Value shape: string. How the tax is figured: a percentage of the taxable amount, or a fixed amount. Values: `"percentage"`, `"flat_amount"`.

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 1.calculation_type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the tax is figured: a percentage of the taxable amount, or a fixed amount. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 1.calculation_type variant 3

anyOf group 2 variant 1: How the tax is figured: a percentage of the taxable amount, or a fixed amount..

- Value shape: string. How the tax is figured: a percentage of the taxable amount, or a fixed amount. Values: `"percentage"`.

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.fulfillment_choice_group_id

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.fulfillment_choice_group_id variant 1

anyOf variant 1: ID of the delivery choice group whose delivery this row's tax covers. On a line item row, the row taxes the share of the line item that group delivers. On a charge row, it taxes that group's delivery charge. Set only on automatic tax rows outside the US, and only when delivery was chosen from a delivery quote. A delivery charge's row gets it only when the `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by payment or by issuing an invoice keeps the value it had. A delivery charge priced with `taxable_items_share` after its delivery choice is no longer available can carry the ID of the fulfillment that holds the charge instead. Omitted on external tax rows and on every other row..

- Value shape: string. ID of the delivery choice group whose delivery this row's tax covers. On a line item row, the row taxes the share of the line item that group delivers. On a charge row, it taxes that group's delivery charge. Set only on automatic tax rows outside the US, and only when delivery was chosen from a delivery quote. A delivery charge's row gets it only when the `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by payment or by issuing an invoice keeps the value it had. A delivery charge priced with `taxable_items_share` after its delivery choice is no longer available can carry the ID of the fulfillment that holds the charge instead. Omitted on external tax rows and on every other row. ID of the delivery choice group whose delivery this row's tax covers. On a line item row, the row taxes the share of the line item that group delivers. On a charge row, it taxes that group's delivery charge. Set only on automatic tax rows outside the US, and only when delivery was chosen from a delivery quote. A delivery charge's row gets it only when the `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by payment or by issuing an invoice keeps the value it had. A delivery charge priced with `taxable_items_share` after its delivery choice is no longer available can carry the ID of the fulfillment that holds the charge instead. Omitted on external tax rows and on every other row. Example: `"dcgrp_01KEZF7C00KYKJQ897HWM86AT8"`. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.fulfillment_choice_group_id variant 2

anyOf variant 2.

- Value shape: null. ID of the delivery choice group whose delivery this row's tax covers. On a line item row, the row taxes the share of the line item that group delivers. On a charge row, it taxes that group's delivery charge. Set only on automatic tax rows outside the US, and only when delivery was chosen from a delivery quote. A delivery charge's row gets it only when the `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by payment or by issuing an invoice keeps the value it had. A delivery charge priced with `taxable_items_share` after its delivery choice is no longer available can carry the ID of the fulfillment that holds the charge instead. Omitted on external tax rows and on every other row. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.location_id

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.location_id variant 1

anyOf variant 1: ID of the location whose address was the seller origin for this row's tax: the location the goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for goods and charges that a fulfillment sends from one location. Separate shares of a line item can have different origin locations. Omitted when the tax was sourced from the merchant's legal origin, which covers services, goods with no fulfilling location yet, goods whose fulfillments can't be split by location, a charge whose fulfillments leave from more than one location, and every external tax row..

- Value shape: string. ID of the location whose address was the seller origin for this row's tax: the location the goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for goods and charges that a fulfillment sends from one location. Separate shares of a line item can have different origin locations. Omitted when the tax was sourced from the merchant's legal origin, which covers services, goods with no fulfilling location yet, goods whose fulfillments can't be split by location, a charge whose fulfillments leave from more than one location, and every external tax row. ID of the location whose address was the seller origin for this row's tax: the location the goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for goods and charges that a fulfillment sends from one location. Separate shares of a line item can have different origin locations. Omitted when the tax was sourced from the merchant's legal origin, which covers services, goods with no fulfilling location yet, goods whose fulfillments can't be split by location, a charge whose fulfillments leave from more than one location, and every external tax row. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.location_id variant 2

anyOf variant 2.

- Value shape: null. ID of the location whose address was the seller origin for this row's tax: the location the goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for goods and charges that a fulfillment sends from one location. Separate shares of a line item can have different origin locations. Omitted when the tax was sourced from the merchant's legal origin, which covers services, goods with no fulfilling location yet, goods whose fulfillments can't be split by location, a charge whose fulfillments leave from more than one location, and every external tax row. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.order_charge_id

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.order_charge_id variant 1

anyOf variant 1: ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax..

- Value shape: string. ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax. ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax. Example: `"och_01KEZF7C00XX8AKACP0GHKFWWT"`. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.order_charge_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.order_id

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.order_id variant 1

anyOf variant 1: ID of the order this tax row belongs to, including the parent of any order_line_item_id or order_charge_id reference..

- Value shape: string. ID of the order this tax row belongs to, including the parent of any order_line_item_id or order_charge_id reference. ID of the order this tax row belongs to, including the parent of any order_line_item_id or order_charge_id reference. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.order_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order this tax row belongs to, including the parent of any order_line_item_id or order_charge_id reference. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.order_line_item_id

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.order_line_item_id variant 1

anyOf variant 1: ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax..

- Value shape: string. ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax. ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.order_line_item_id variant 2

anyOf variant 2.

- Value shape: null. ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.percent

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.percent variant 1

anyOf variant 1: Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Present on `percentage` rows..

- Value shape: number. Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Present on `percentage` rows. Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Present on `percentage` rows. minimum: `0`. maximum: `100`. multipleOf: `0.0001`. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.percent variant 2

anyOf variant 2.

- Value shape: null. Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Present on `percentage` rows. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.price_mode

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.price_mode variant 1

anyOf variant 1: Whether the price this row taxes already includes the tax..

- Value shape: string. Whether the price this row taxes already includes the tax. Values: `"additive"`, `"inclusive"`.

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.price_mode variant 2

anyOf variant 2.

- Value shape: null. Whether the price this row taxes already includes the tax. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.tax_breakdown_id

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.tax_breakdown_id variant 1

anyOf variant 1: ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax..

- Value shape: string. ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax. ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax. Example: `"txb_01KEZF7C00SHMN8QWCA8PT1HSB"`. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.tax_breakdown_id variant 2

anyOf variant 2.

- Value shape: null. ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.tax_type

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.tax_type variant 1

anyOf variant 1: The kind of tax this row collects..

- Value shape: string. The kind of tax this row collects. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`.

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.tax_type variant 2

anyOf variant 2.

- Value shape: null. The kind of tax this row collects. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.taxability_reason

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.taxability_reason variant 1

anyOf variant 1: Why the row's tax is what it is..

- Value shape: string. Why the row's tax is what it is. Values: `"standard_rated"`, `"not_taxable"`, `"customer_exempt"`, `"tax_disabled"`, `"location_required"`, `"calculation_incomplete"`, `"reverse_charge"`, `"not_collecting"`, `"not_supported"`, `"not_subject_to_tax"`.

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1.taxability_reason variant 2

anyOf variant 2.

- Value shape: null. Why the row's tax is what it is. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 2.calculation_type

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 2.calculation_type variant 1

anyOf group 1 variant 1: How the tax is figured: a percentage of the taxable amount, or a fixed amount..

- Value shape: string. How the tax is figured: a percentage of the taxable amount, or a fixed amount. Values: `"percentage"`, `"flat_amount"`.

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 2.calculation_type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the tax is figured: a percentage of the taxable amount, or a fixed amount. 

### OrderTaxPreviousAttributes.tax_breakdowns variant 1.[] fields 1 variant 2.calculation_type variant 3

anyOf group 2 variant 1: How the tax is figured: a percentage of the taxable amount, or a fixed amount..

- Value shape: string. How the tax is figured: a percentage of the taxable amount, or a fixed amount. Values: `"flat_amount"`.

