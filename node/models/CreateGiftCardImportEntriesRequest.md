[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateGiftCardImportEntriesRequest

The `gift_cards` variant of `CreateImportEntriesRequest`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `entries` | Required | Array of [GiftCardImportEntryRequest](../models/GiftCardImportEntryRequest.md#giftcardimportentryrequest) | The gift card entries to add in submission order. minItems: `1`. maxItems: `1000`. |
| `import_type` | Required | string | The type of records in this batch. Must match the import. Values: `"gift_cards"`. |

