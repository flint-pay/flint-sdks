[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreditNoteTaxBreakdownFlatAmountPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation_type` | Optional | string or null | How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"flat_amount"`. `calculation_type`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributescalculation_type). |
| `credit_note_line_item_id` | Optional | string or null | The corrected line in this credit note's line_items. `credit_note_line_item_id`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributescredit_note_line_item_id). |
| `flat_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The flat rate on the source invoice. `flat_money`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesflat_money). |
| `invoice_tax_breakdown_id` | Optional | string or null | The source tax_breakdown_id in the invoice snapshot. `invoice_tax_breakdown_id`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesinvoice_tax_breakdown_id). |
| `jurisdiction` | Optional | [TaxJurisdictionPreviousAttributes](../models/TaxJurisdictionPreviousAttributes.md#taxjurisdictionpreviousattributes) or null | The taxing authority that collected the tax on the invoice. |
| `percent` | Optional | number or null | The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. `percent`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributespercent). |
| `price_mode` | Optional | string or null | Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`. `price_mode`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesprice_mode). |
| `tax_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The tax amount credited by this row in the invoice currency. `tax_money`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestax_money). |
| `tax_type` | Optional | string or null | The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`. `tax_type`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestax_type). |
| `taxability_reason` | Optional | string or null | Why the source invoice charged tax at this rate or charged no tax. Values: [10 declared values](#creditnotetaxbreakdownflatamountpreviousattributes-taxability_reason-values). `taxability_reason`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestaxability_reason). |
| `taxable_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The taxable amount credited by this row in the invoice currency. `taxable_money`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestaxable_money). |

#### CreditNoteTaxBreakdownFlatAmountPreviousAttributes taxability_reason values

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

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.calculation_type

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.calculation_type variant 1

anyOf variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"flat_amount"`.

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.calculation_type variant 2

anyOf variant 2.

- Value shape: null. How the invoice calculated this tax, using a percentage rate or a fixed amount. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.credit_note_line_item_id

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.credit_note_line_item_id variant 1

anyOf variant 1: The corrected line in this credit note's line_items..

- Value shape: string. The corrected line in this credit note's line_items. The corrected line in this credit note's line_items. Example: `"cnli_01KEZF7C006N101PGMWKNHFD1J"`. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.credit_note_line_item_id variant 2

anyOf variant 2.

- Value shape: null. The corrected line in this credit note's line_items. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.flat_money

The flat rate on the source invoice.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.flat_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.flat_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The flat rate on the source invoice. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.flat_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.flat_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.invoice_tax_breakdown_id

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.invoice_tax_breakdown_id variant 1

anyOf variant 1: The source tax_breakdown_id in the invoice snapshot..

- Value shape: string. The source tax_breakdown_id in the invoice snapshot. The source tax_breakdown_id in the invoice snapshot. Example: `"txb_01KEZF7C00SHMN8QWCA8PT1HSB"`. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.invoice_tax_breakdown_id variant 2

anyOf variant 2.

- Value shape: null. The source tax_breakdown_id in the invoice snapshot. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.percent

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.percent variant 1

anyOf variant 1: The original tax rate in percentage points, with up to four decimal places. Present on percentage rows..

- Value shape: number. The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. minimum: `0`. maximum: `100`. multipleOf: `0.0001`. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.percent variant 2

anyOf variant 2.

- Value shape: null. The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.price_mode

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.price_mode variant 1

anyOf variant 1: Whether the invoice price already included the tax..

- Value shape: string. Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`.

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.price_mode variant 2

anyOf variant 2.

- Value shape: null. Whether the invoice price already included the tax. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_money

The tax amount credited by this row in the invoice currency.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The tax amount credited by this row in the invoice currency. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_type

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_type variant 1

anyOf variant 1: The kind of tax credited by this row..

- Value shape: string. The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`.

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_type variant 2

anyOf variant 2.

- Value shape: null. The kind of tax credited by this row. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxability_reason

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxability_reason variant 1

anyOf variant 1: Why the source invoice charged tax at this rate or charged no tax..

- Value shape: string. Why the source invoice charged tax at this rate or charged no tax. Values: `"standard_rated"`, `"not_taxable"`, `"customer_exempt"`, `"tax_disabled"`, `"location_required"`, `"calculation_incomplete"`, `"reverse_charge"`, `"not_collecting"`, `"not_supported"`, `"not_subject_to_tax"`.

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxability_reason variant 2

anyOf variant 2.

- Value shape: null. Why the source invoice charged tax at this rate or charged no tax. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxable_money

The taxable amount credited by this row in the invoice currency.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxable_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxable_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The taxable amount credited by this row in the invoice currency. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxable_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxable_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

