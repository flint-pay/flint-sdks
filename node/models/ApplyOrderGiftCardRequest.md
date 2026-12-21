[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ApplyOrderGiftCardRequest

The request body for: Apply a gift card to an order.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_version` | Optional | integer | Optional order version from the last order read. The mutation fails if the order changed. Format: `int64`. minimum: `1`. |
| `gift_card_id` | Conditional | string | ID of a card in available_store_credit. Use the headless checkout token for the customer you attached to the order, or the credential issued by checkout email confirmation. Send either this field or code. minLength: `1`. pattern: `^gc_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. |
| `store_credit_id` | Conditional | string | ID of a card in available_store_credit. Use the headless checkout token for the customer you attached to the order, or the credential issued by checkout email confirmation. Send either this field or code. minLength: `1`. pattern: `^gc_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. |

### ApplyOrderGiftCardRequest variant 1

oneOf Gift card code.

- Condition: not (at least one(present(`store_credit_id`); present(`gift_card_id`))).
- Optional: `gift_card_id`, `store_credit_id`.

### ApplyOrderGiftCardRequest variant 2

oneOf Store credit ID; anyOf variant 1.

- Condition: not (present(`code`)).
- Required: `store_credit_id`.
- Optional: `gift_card_id`.

### ApplyOrderGiftCardRequest variant 3

oneOf Store credit ID; anyOf variant 2.

- Condition: not (present(`code`)).
- Required: `gift_card_id`.
- Optional: `store_credit_id`.

