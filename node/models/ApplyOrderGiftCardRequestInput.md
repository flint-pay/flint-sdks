[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ApplyOrderGiftCardRequestInput

Request input. Response: [ApplyOrderGiftCardRequest](../models/ApplyOrderGiftCardRequest.md#applyordergiftcardrequest).

The request body for: Apply a gift card to an order.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Conditional | string | The gift card's code. Case, spaces and hyphens are ignored. minLength: `1`. maxLength: `64`. Input only. |
| `expected_version` | Optional | integer | Optional order version from the last order read. The mutation fails if the order changed. Format: `int64`. minimum: `1`. |
| `store_credit_id` | Conditional | string | ID of a card in available_store_credit. Use the headless checkout token for the customer you attached to the order, or the credential issued by checkout email confirmation. Send either this field or code. minLength: `1`. pattern: `^gc_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. |

### ApplyOrderGiftCardRequestInput variant 1

oneOf Gift card code.

- Condition: not (present(`store_credit_id`)).
- Required: `code`.
- Optional: `store_credit_id`.

### ApplyOrderGiftCardRequestInput variant 2

oneOf Store credit ID.

- Condition: not (present(`code`)).
- Required: `store_credit_id`.
- Optional: `code`.

