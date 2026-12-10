[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreditNoteTaxBreakdownPercentagePreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation_type` | Optional | string or null | How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`. `calculation_type`: [declared alternatives](../models/CreditNoteTaxBreakdownPercentagePreviousAttributes.md#creditnotetaxbreakdownpercentagepreviousattributescalculation_type). |
| `credit_note_line_item_id` | Optional | string or null | The corrected line in this credit note's line_items. `credit_note_line_item_id`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributescredit_note_line_item_id). |
| `flat_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The flat rate on the source invoice. `flat_money`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesflat_money). |
| `invoice_tax_breakdown_id` | Optional | string or null | The source tax_breakdown_id in the invoice snapshot. `invoice_tax_breakdown_id`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesinvoice_tax_breakdown_id). |
| `jurisdiction` | Optional | [TaxJurisdictionPreviousAttributes](../models/TaxJurisdictionPreviousAttributes.md#taxjurisdictionpreviousattributes) or null | The taxing authority that collected the tax on the invoice. |
| `percent` | Optional | number or null | The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. `percent`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributespercent). |
| `price_mode` | Optional | string or null | Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`. `price_mode`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesprice_mode). |
| `tax_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The tax amount credited by this row in the invoice currency. `tax_money`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestax_money). |
| `tax_type` | Optional | string or null | The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`. `tax_type`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestax_type). |
| `taxability_reason` | Optional | string or null | Why the source invoice charged tax at this rate or charged no tax. Values: [10 declared values](#creditnotetaxbreakdownpercentagepreviousattributes-taxability_reason-values). `taxability_reason`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestaxability_reason). |
| `taxable_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The taxable amount credited by this row in the invoice currency. `taxable_money`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestaxable_money). |

#### CreditNoteTaxBreakdownPercentagePreviousAttributes taxability_reason values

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

### CreditNoteTaxBreakdownPercentagePreviousAttributes.calculation_type

### CreditNoteTaxBreakdownPercentagePreviousAttributes.calculation_type variant 1

anyOf variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`.

### CreditNoteTaxBreakdownPercentagePreviousAttributes.calculation_type variant 2

anyOf variant 2.

- Value shape: null. How the invoice calculated this tax, using a percentage rate or a fixed amount. 

### CreditNoteTaxBreakdownPercentagePreviousAttributes.credit_note_line_item_id

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.credit_note_line_item_id](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributescredit_note_line_item_id).

### CreditNoteTaxBreakdownPercentagePreviousAttributes.flat_money

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.flat_money](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesflat_money).

### CreditNoteTaxBreakdownPercentagePreviousAttributes.invoice_tax_breakdown_id

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.invoice_tax_breakdown_id](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesinvoice_tax_breakdown_id).

### CreditNoteTaxBreakdownPercentagePreviousAttributes.percent

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.percent](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributespercent).

### CreditNoteTaxBreakdownPercentagePreviousAttributes.price_mode

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.price_mode](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributesprice_mode).

### CreditNoteTaxBreakdownPercentagePreviousAttributes.tax_money

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_money](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestax_money).

### CreditNoteTaxBreakdownPercentagePreviousAttributes.tax_type

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.tax_type](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestax_type).

### CreditNoteTaxBreakdownPercentagePreviousAttributes.taxability_reason

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxability_reason](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestaxability_reason).

### CreditNoteTaxBreakdownPercentagePreviousAttributes.taxable_money

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributes.taxable_money](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributes.md#creditnotetaxbreakdownflatamountpreviousattributestaxable_money).

