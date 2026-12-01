[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateGiftCardImportEntriesRequestInput

The `gift_cards` variant of `CreateImportEntriesRequest`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `entries` | Required | Array of [GiftCardImportEntryRequestInput](../models/GiftCardImportEntryRequestInput.md#giftcardimportentryrequestinput) | The gift card entries to add in submission order. minItems: `1`. maxItems: `1000`. |
| `import_type` | Required | string | The type of records in this batch. Must match the import. Values: `"gift_cards"`. |

