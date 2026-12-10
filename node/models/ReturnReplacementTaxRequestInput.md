[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnReplacementTaxRequestInput

Request input. Response: [OrderCalculatedLineItemTax](../models/OrderCalculatedLineItemTax.md#ordercalculatedlineitemtax).

Tax inputs for replacement merchandise. Only merchants can supply these inputs.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation` | Optional | [OrderDraftLineItemTaxCalculationRequestModelInput](../models/OrderDraftLineItemTaxCalculationRequestModelInput.md#orderdraftlineitemtaxcalculationrequestmodelinput) | Percentage tax components and price mode. Required when supplying tax for an external-tax replacement. A tax calculation you supply for a draft order line item, made of tax components and a price mode. |
| `line_item_tax_category` | Optional | string | Tax category for custom replacement merchandise on automatic-tax orders. Omit to use the order's default category. Values: [12 declared values](#returnreplacementtaxrequestinput-line_item_tax_category-values). |
| `taxable` | Optional | boolean | Whether custom replacement merchandise is taxable. Defaults to true with automatic tax or a supplied calculation. Catalog merchandise uses its catalog taxability. |

#### ReturnReplacementTaxRequestInput line_item_tax_category values

- `"general"`
- `"physical_goods"`
- `"digital_goods"`
- `"software"`
- `"saas"`
- `"services"`
- `"professional_services"`
- `"food"`
- `"prepared_food"`
- `"clothing"`
- `"medical_goods"`
- `"admission"`

