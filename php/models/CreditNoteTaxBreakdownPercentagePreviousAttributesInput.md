[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreditNoteTaxBreakdownPercentagePreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation_type` | Optional | string or null | How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`. `calculation_type`: [declared alternatives](../models/CreditNoteTaxBreakdownPercentagePreviousAttributesInput.md#creditnotetaxbreakdownpercentagepreviousattributesinputcalculation_type). |
| `credit_note_line_item_id` | Optional | string or null | The corrected line in this credit note's line_items. `credit_note_line_item_id`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputcredit_note_line_item_id). |
| `flat_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The flat rate on the source invoice. |
| `invoice_tax_breakdown_id` | Optional | string or null | The source tax_breakdown_id in the invoice snapshot. `invoice_tax_breakdown_id`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputinvoice_tax_breakdown_id). |
| `jurisdiction` | Optional | [TaxJurisdictionPreviousAttributesInput](../models/TaxJurisdictionPreviousAttributesInput.md#taxjurisdictionpreviousattributesinput) or null | The taxing authority that collected the tax on the invoice. |
| `percent` | Optional | number or null | The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. `percent`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputpercent). |
| `price_mode` | Optional | string or null | Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`. `price_mode`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputprice_mode). |
| `tax_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The tax amount credited by this row in the invoice currency. |
| `tax_type` | Optional | string or null | The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`. `tax_type`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputtax_type). |
| `taxability_reason` | Optional | string or null | Why the source invoice charged tax at this rate or charged no tax. Values: [10 declared values](#creditnotetaxbreakdownpercentagepreviousattributesinput-taxability_reason-values). `taxability_reason`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputtaxability_reason). |
| `taxable_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The taxable amount credited by this row in the invoice currency. |

#### CreditNoteTaxBreakdownPercentagePreviousAttributesInput taxability_reason values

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

### CreditNoteTaxBreakdownPercentagePreviousAttributesInput.calculation_type

### CreditNoteTaxBreakdownPercentagePreviousAttributesInput.calculation_type variant 1

anyOf variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`.

### CreditNoteTaxBreakdownPercentagePreviousAttributesInput.calculation_type variant 2

anyOf variant 2.

- Value shape: null. How the invoice calculated this tax, using a percentage rate or a fixed amount. 

### CreditNoteTaxBreakdownPercentagePreviousAttributesInput.credit_note_line_item_id

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.credit_note_line_item_id](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputcredit_note_line_item_id).

### CreditNoteTaxBreakdownPercentagePreviousAttributesInput.invoice_tax_breakdown_id

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.invoice_tax_breakdown_id](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputinvoice_tax_breakdown_id).

### CreditNoteTaxBreakdownPercentagePreviousAttributesInput.percent

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.percent](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputpercent).

### CreditNoteTaxBreakdownPercentagePreviousAttributesInput.price_mode

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.price_mode](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputprice_mode).

### CreditNoteTaxBreakdownPercentagePreviousAttributesInput.tax_type

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.tax_type](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputtax_type).

### CreditNoteTaxBreakdownPercentagePreviousAttributesInput.taxability_reason

Declared alternatives: [CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.taxability_reason](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputtaxability_reason).

