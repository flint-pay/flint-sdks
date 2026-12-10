[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmount

The credited share of a frozen invoice tax row on a credit note line.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation_type` | Required | string | How the invoice calculated this tax, using a percentage rate or a fixed amount. Values: `"flat_amount"`. |
| `credit_note_line_item_id` | Required | string | The corrected line in this credit note's line_items. |
| `flat_money` | Required | [CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountFlatMoney](../models/CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountFlatMoney.md#creditnotebalanceupdatedinstalledmerchantseventdataobjecttaxbreakdownsitemflatamountflatmoney) | The flat rate on the source invoice. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `invoice_tax_breakdown_id` | Required | string | The source tax_breakdown_id in the invoice snapshot. |
| `jurisdiction` | Required | [CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountJurisdiction](../models/CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountJurisdiction.md#creditnotebalanceupdatedinstalledmerchantseventdataobjecttaxbreakdownsitemflatamountjurisdiction) | The taxing authority that collected the tax on the invoice. A taxing jurisdiction with its level, such as state or city, name, state, and country. |
| `percent` | Optional | number | The original tax rate in percentage points, with up to four decimal places. Present on percentage rows. minimum: `0`. maximum: `100`. multipleOf: `0.0001`. |
| `price_mode` | Required | string | Whether the invoice price already included the tax. Values: `"additive"`, `"inclusive"`. |
| `tax_money` | Required | [CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountTaxMoney](../models/CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountTaxMoney.md#creditnotebalanceupdatedinstalledmerchantseventdataobjecttaxbreakdownsitemflatamounttaxmoney) | The tax amount credited by this row in the invoice currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `tax_type` | Required | string | The kind of tax credited by this row. Values: `"sales_tax"`, `"use_tax"`, `"retail_delivery_fee"`, `"vat"`, `"gst"`, `"hst"`, `"pst"`, `"qst"`, `"none"`. |
| `taxability_reason` | Required | string | Why the source invoice charged tax at this rate or charged no tax. Values: [10 declared values](#creditnotebalanceupdatedinstalledmerchantseventdataobjecttaxbreakdownsitemflatamount-taxability_reason-values). |
| `taxable_money` | Required | [CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountTaxableMoney](../models/CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmountTaxableMoney.md#creditnotebalanceupdatedinstalledmerchantseventdataobjecttaxbreakdownsitemflatamounttaxablemoney) | The taxable amount credited by this row in the invoice currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

#### CreditNoteBalanceUpdatedInstalledMerchantsEventDataObjectTaxBreakdownsItemFlatAmount taxability_reason values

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

