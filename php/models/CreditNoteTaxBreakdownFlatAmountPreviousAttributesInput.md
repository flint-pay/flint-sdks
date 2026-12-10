[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation_type` | Optional | string or null | How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"flat_amount"`. `calculation_type`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputcalculation_type). |
| `credit_note_line_item_id` | Optional | string or null | The corrected line in this credit note's line_items. `credit_note_line_item_id`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputcredit_note_line_item_id). |
| `flat_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The flat rate on the source invoice. |
| `invoice_tax_breakdown_id` | Optional | string or null | The source tax_breakdown_id in the invoice snapshot. `invoice_tax_breakdown_id`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputinvoice_tax_breakdown_id). |
| `jurisdiction` | Optional | [TaxJurisdictionPreviousAttributesInput](../models/TaxJurisdictionPreviousAttributesInput.md#taxjurisdictionpreviousattributesinput) or null | The taxing authority that collected the tax on the invoice. |
| `percent` | Optional | number or null | The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. `percent`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputpercent). |
| `price_mode` | Optional | string or null | Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`. `price_mode`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputprice_mode). |
| `tax_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The tax amount credited by this row in the invoice currency. |
| `tax_type` | Optional | string or null | The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`. `tax_type`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputtax_type). |
| `taxability_reason` | Optional | string or null | Why the source invoice charged tax at this rate or charged no tax. Values: [10 declared values](#creditnotetaxbreakdownflatamountpreviousattributesinput-taxability_reason-values). `taxability_reason`: [declared alternatives](../models/CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.md#creditnotetaxbreakdownflatamountpreviousattributesinputtaxability_reason). |
| `taxable_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The taxable amount credited by this row in the invoice currency. |

#### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput taxability_reason values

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

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.calculation_type

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.calculation_type variant 1

anyOf variant 1: How the invoice calculated this tax, using a percentage rate or a fixed amount..

- Value shape: string. How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"flat_amount"`.

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.calculation_type variant 2

anyOf variant 2.

- Value shape: null. How the invoice calculated this tax, using a percentage rate or a fixed amount. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.credit_note_line_item_id

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.credit_note_line_item_id variant 1

anyOf variant 1: The corrected line in this credit note's line_items..

- Value shape: string. The corrected line in this credit note's line_items. The corrected line in this credit note's line_items. Example: `"cnli_01KEZF7C006N101PGMWKNHFD1J"`. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.credit_note_line_item_id variant 2

anyOf variant 2.

- Value shape: null. The corrected line in this credit note's line_items. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.invoice_tax_breakdown_id

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.invoice_tax_breakdown_id variant 1

anyOf variant 1: The source tax_breakdown_id in the invoice snapshot..

- Value shape: string. The source tax_breakdown_id in the invoice snapshot. The source tax_breakdown_id in the invoice snapshot. Example: `"txb_01KEZF7C00SHMN8QWCA8PT1HSB"`. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.invoice_tax_breakdown_id variant 2

anyOf variant 2.

- Value shape: null. The source tax_breakdown_id in the invoice snapshot. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.percent

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.percent variant 1

anyOf variant 1: The original tax rate in percentage points, with up to four decimal places. Present on percentage rows..

- Value shape: number. The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. minimum: `0`. maximum: `100`. multipleOf: `0.0001`. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.percent variant 2

anyOf variant 2.

- Value shape: null. The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.price_mode

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.price_mode variant 1

anyOf variant 1: Whether the invoice price already included the tax..

- Value shape: string. Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`.

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.price_mode variant 2

anyOf variant 2.

- Value shape: null. Whether the invoice price already included the tax. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.tax_type

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.tax_type variant 1

anyOf variant 1: The kind of tax credited by this row..

- Value shape: string. The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`.

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.tax_type variant 2

anyOf variant 2.

- Value shape: null. The kind of tax credited by this row. 

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.taxability_reason

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.taxability_reason variant 1

anyOf variant 1: Why the source invoice charged tax at this rate or charged no tax..

- Value shape: string. Why the source invoice charged tax at this rate or charged no tax. Values: `"standard_rated"`, `"not_taxable"`, `"customer_exempt"`, `"tax_disabled"`, `"location_required"`, `"calculation_incomplete"`, `"reverse_charge"`, `"not_collecting"`, `"not_supported"`, `"not_subject_to_tax"`.

### CreditNoteTaxBreakdownFlatAmountPreviousAttributesInput.taxability_reason variant 2

anyOf variant 2.

- Value shape: null. Why the source invoice charged tax at this rate or charged no tax. 

