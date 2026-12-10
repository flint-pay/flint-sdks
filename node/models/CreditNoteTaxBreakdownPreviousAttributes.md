[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreditNoteTaxBreakdownPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation_type` | Optional | (string or null) | How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`, `"flat_amount"`. `calculation_type`: [declared alternatives](../models/CreditNoteTaxBreakdownPreviousAttributes.md#creditnotetaxbreakdownpreviousattributes-variant-1calculation_type), [declared alternatives](../models/CreditNoteTaxBreakdownPreviousAttributes.md#creditnotetaxbreakdownpreviousattributes-variant-2calculation_type). |
| `credit_note_line_item_id` | Optional | string or null | The corrected line in this credit note's line_items. `credit_note_line_item_id`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributescredit_note_line_item_id). |
| `flat_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The flat rate on the source invoice. `flat_money`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesflat_money). |
| `invoice_tax_breakdown_id` | Optional | string or null | The source tax_breakdown_id in the invoice snapshot. `invoice_tax_breakdown_id`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesinvoice_tax_breakdown_id). |
| `jurisdiction` | Optional | [TaxJurisdictionPreviousAttributes](../models/TaxJurisdictionPreviousAttributes.md#taxjurisdictionpreviousattributes) or null | The taxing authority that collected the tax on the invoice. |
| `percent` | Optional | number or null | The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. `percent`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributespercent). |
| `price_mode` | Optional | string or null | Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`. `price_mode`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesprice_mode). |
| `tax_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The tax amount credited by this row in the invoice currency. `tax_money`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestax_money). |
| `tax_type` | Optional | string or null | The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`. `tax_type`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestax_type). |
| `taxability_reason` | Optional | string or null | Why the source invoice charged tax at this rate or charged no tax. Values: [10 declared values](#creditnotetaxbreakdownpreviousattributes-taxability_reason-values). `taxability_reason`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestaxability_reason). |
| `taxable_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The taxable amount credited by this row in the invoice currency. `taxable_money`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestaxable_money). |

#### CreditNoteTaxBreakdownPreviousAttributes taxability_reason values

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

### CreditNoteTaxBreakdownPreviousAttributes variant 1: `calculation_type` = `"percentage"`

anyOf CreditNoteTaxBreakdownPercentagePreviousAttributes.

- Constraints for `calculation_type`: Values: `"percentage"`.

### CreditNoteTaxBreakdownPreviousAttributes variant 2: `calculation_type` = `"flat_amount"`

anyOf CreditNoteTaxBreakdownFlatAmountPreviousAttributes.

- Constraints for `calculation_type`: Values: `"flat_amount"`.

### CreditNoteTaxBreakdownPreviousAttributes variant 1.calculation_type

### CreditNoteTaxBreakdownPreviousAttributes variant 1.calculation_type variant 1

anyOf group 1 variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`, `"flat_amount"`.

### CreditNoteTaxBreakdownPreviousAttributes variant 1.calculation_type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the invoice calculated this tax, using a percentage rate or a fixed amount. 

### CreditNoteTaxBreakdownPreviousAttributes variant 1.calculation_type variant 3

anyOf group 2 variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`.

### CreditNoteTaxBreakdownPreviousAttributes.credit_note_line_item_id

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.credit_note_line_item_id](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributescredit_note_line_item_id).

### CreditNoteTaxBreakdownPreviousAttributes.flat_money

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.flat_money](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesflat_money).

### CreditNoteTaxBreakdownPreviousAttributes.invoice_tax_breakdown_id

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.invoice_tax_breakdown_id](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesinvoice_tax_breakdown_id).

### CreditNoteTaxBreakdownPreviousAttributes.percent

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.percent](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributespercent).

### CreditNoteTaxBreakdownPreviousAttributes.price_mode

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.price_mode](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesprice_mode).

### CreditNoteTaxBreakdownPreviousAttributes.tax_money

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_money](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestax_money).

### CreditNoteTaxBreakdownPreviousAttributes.tax_type

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_type](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestax_type).

### CreditNoteTaxBreakdownPreviousAttributes.taxability_reason

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxability_reason](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestaxability_reason).

### CreditNoteTaxBreakdownPreviousAttributes.taxable_money

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxable_money](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestaxable_money).

### CreditNoteTaxBreakdownPreviousAttributes variant 2.calculation_type

### CreditNoteTaxBreakdownPreviousAttributes variant 2.calculation_type variant 1

anyOf group 1 variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`, `"flat_amount"`.

### CreditNoteTaxBreakdownPreviousAttributes variant 2.calculation_type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the invoice calculated this tax, using a percentage rate or a fixed amount. 

### CreditNoteTaxBreakdownPreviousAttributes variant 2.calculation_type variant 3

anyOf group 2 variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"flat_amount"`.

