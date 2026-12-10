[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderHandoverCarryOut







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location_id` | Required | string | Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. |
| `type` | Required | string | Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`. |

### OrderHandoverCarryOut variant 1: `type` = `"carry_out"`

anyOf Carry out: Declared schema OrderHandoverCarryOut. How the buyer receives goods at a location in place of a delivery selection..

No additional constraints.

### OrderHandoverCarryOut variant 2: `type` = `"carry_out"`

anyOf Carry out: Declared schema OrderHandoverInputCarryOut. How the buyer receives goods at a location in place of a delivery selection..

- Constraints for `location_id`: minLength: `1`.

