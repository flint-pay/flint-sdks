[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreditNoteIssuedMerchantEventDataObjectTaxBreakdownsItemPercentage

The credited share of a frozen invoice tax row on a credit note line.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation_type` | Required | string | How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"percentage"`. |
| `credit_note_line_item_id` | Required | string | The corrected line in this credit note's line_items. |
| `flat_money` | Optional | [CreditNoteIssuedMerchantEventDataObjectTaxBreakdownsItemPercentageFlatMoney](../models/CreditNoteIssuedMerchantEventDataObjectTaxBreakdownsItemPercentageFlatMoney.md#creditnoteissuedmerchanteventdataobjecttaxbreakdownsitempercentageflatmoney) | The flat rate on the source invoice. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `invoice_tax_breakdown_id` | Required | string | The source tax_breakdown_id in the invoice snapshot. |
| `jurisdiction` | Required | [CreditNoteIssuedMerchantEventDataObjectTaxBreakdownsItemPercentageJurisdiction](../models/CreditNoteIssuedMerchantEventDataObjectTaxBreakdownsItemPercentageJurisdiction.md#creditnoteissuedmerchanteventdataobjecttaxbreakdownsitempercentagejurisdiction) | The taxing authority that collected the tax on the invoice. A taxing jurisdiction with its level, such as state or city, name, state, and country. |
| `percent` | Required | number | The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. minimum: `0`. maximum: `100`. multipleOf: `0.0001`. |
| `price_mode` | Required | string | Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`. |
| `tax_money` | Required | [CreditNoteIssuedMerchantEventDataObjectTaxBreakdownsItemPercentageTaxMoney](../models/CreditNoteIssuedMerchantEventDataObjectTaxBreakdownsItemPercentageTaxMoney.md#creditnoteissuedmerchanteventdataobjecttaxbreakdownsitempercentagetaxmoney) | The tax amount credited by this row in the invoice currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `tax_type` | Required | string | The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`. |
| `taxability_reason` | Required | string | Why the source invoice charged tax at this rate or charged no tax. Values: [10 declared values](#creditnoteissuedmerchanteventdataobjecttaxbreakdownsitempercentage-taxability_reason-values). |
| `taxable_money` | Required | [CreditNoteIssuedMerchantEventDataObjectTaxBreakdownsItemPercentageTaxableMoney](../models/CreditNoteIssuedMerchantEventDataObjectTaxBreakdownsItemPercentageTaxableMoney.md#creditnoteissuedmerchanteventdataobjecttaxbreakdownsitempercentagetaxablemoney) | The taxable amount credited by this row in the invoice currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

#### CreditNoteIssuedMerchantEventDataObjectTaxBreakdownsItemPercentage taxability_reason values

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

