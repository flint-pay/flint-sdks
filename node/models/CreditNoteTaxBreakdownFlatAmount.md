[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreditNoteTaxBreakdownFlatAmount

The credited share of a frozen invoice tax row on a credit note line.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation_type` | Required | string | How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"flat_amount"`. |
| `credit_note_line_item_id` | Required | string | The corrected line in this credit note's line_items. Example: `"cnli_01KEZF7C006N101PGMWKNHFD1J"`. |
| `flat_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The flat rate on the source invoice. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `flat_money`: [field definitions](../models/CreditNoteTaxBreakdown.md#creditnotetaxbreakdownflat_money). |
| `invoice_tax_breakdown_id` | Required | string | The source tax_breakdown_id in the invoice snapshot. Example: `"txb_01KEZF7C00SHMN8QWCA8PT1HSB"`. |
| `jurisdiction` | Required | [TaxJurisdiction](../models/TaxJurisdiction.md#taxjurisdiction) | The taxing authority that collected the tax on the invoice. A taxing jurisdiction with its level, such as state or city, name, state, and country. `jurisdiction`: [field definitions](../models/CreditNoteTaxBreakdown.md#creditnotetaxbreakdownjurisdiction). |
| `percent` | Optional | number | The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. minimum: `0`. maximum: `100`. multipleOf: `0.0001`. |
| `price_mode` | Required | string | Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`. |
| `tax_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The tax amount credited by this row in the invoice currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `tax_money`: [field definitions](../models/CreditNoteTaxBreakdown.md#creditnotetaxbreakdowntax_money). |
| `tax_type` | Required | string | The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`. |
| `taxability_reason` | Required | string | Why the source invoice charged tax at this rate or charged no tax. Values: [10 declared values](#creditnotetaxbreakdownflatamount-taxability_reason-values). |
| `taxable_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The taxable amount credited by this row in the invoice currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `taxable_money`: [field definitions](../models/CreditNoteTaxBreakdown.md#creditnotetaxbreakdowntaxable_money). |

#### CreditNoteTaxBreakdownFlatAmount taxability_reason values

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

### CreditNoteTaxBreakdownFlatAmount.flat_money

Field definitions: [CreditNoteTaxBreakdown.flat_money](../models/CreditNoteTaxBreakdown.md#creditnotetaxbreakdownflat_money).

### CreditNoteTaxBreakdownFlatAmount.jurisdiction

Field definitions: [CreditNoteTaxBreakdown.jurisdiction](../models/CreditNoteTaxBreakdown.md#creditnotetaxbreakdownjurisdiction).

### CreditNoteTaxBreakdownFlatAmount.tax_money

Field definitions: [CreditNoteTaxBreakdown.tax_money](../models/CreditNoteTaxBreakdown.md#creditnotetaxbreakdowntax_money).

### CreditNoteTaxBreakdownFlatAmount.taxable_money

Field definitions: [CreditNoteTaxBreakdown.taxable_money](../models/CreditNoteTaxBreakdown.md#creditnotetaxbreakdowntaxable_money).

