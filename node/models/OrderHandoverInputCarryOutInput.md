[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderHandoverInputCarryOutInput

Request input. Response: [OrderHandoverCarryOut](../models/OrderHandoverCarryOut.md#orderhandovercarryout).

How the buyer receives goods at a location in place of a delivery selection.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location_id` | Required | string | Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. minLength: `1`. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. |
| `type` | Required | string | Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`. |

