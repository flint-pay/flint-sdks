[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## GiftCardImportEntryRequestInput

A gift card to import or a row the caller rejected.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `gift_card` | Conditional | [ImportGiftCardRequestInput](../models/ImportGiftCardRequestInput.md#importgiftcardrequestinput) | The gift card and value to import. A gift card with imported value. Send its existing code, a notification to email a new code, or both. |
| `key` | Required | string | The ID of the card in your old system. Matching is byte for byte. Keep the gift card code out of this field. minLength: `1`. maxLength: `255`. |
| `rejection` | Conditional | [ImportEntryRejectionInput](../models/ImportEntryRejectionInput.md#importentryrejectioninput) | Why the caller rejected the row. Keep the gift card code out of this field. Why the caller rejected a row before importing it. |
| `source_reference` | Optional | string | Where the entry came from, such as a file line. Keep the gift card code out of this field. minLength: `1`. maxLength: `255`. |

### GiftCardImportEntryRequestInput variant 1

oneOf Record to import.

- Condition: not (present(`rejection`)).
- Required: `gift_card`.
- Optional: `rejection`.

### GiftCardImportEntryRequestInput variant 2

oneOf Rejected row.

- Condition: not (present(`gift_card`)).
- Required: `rejection`.
- Optional: `gift_card`.

