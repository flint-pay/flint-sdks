[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateImportEntriesRequest

A batch of entries to add to a draft import.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `entries` | Required | Varies by condition | minItems: `1`. maxItems: `1000`. |
| `import_type` | Required | string | The type of records in this batch. Must match the import. |

### CreateImportEntriesRequest variant 1: `import_type` = `"customers"`

oneOf with import_type: "customers": The `customers` variant of `CreateImportEntriesRequest`..

- Constraints for `entries`: Array of [CustomerImportEntryRequest](../models/CustomerImportEntryRequest.md#customerimportentryrequest). The customer entries to add in submission order.
- Constraints for `import_type`: Values: `"customers"`.

### CreateImportEntriesRequest variant 2: `import_type` = `"products"`

oneOf with import_type: "products": The `products` variant of `CreateImportEntriesRequest`..

- Constraints for `entries`: Array of [ProductImportEntryRequest](../models/ProductImportEntryRequest.md#productimportentryrequest). The product entries to add in submission order.
- Constraints for `import_type`: Values: `"products"`.

### CreateImportEntriesRequest variant 3: `import_type` = `"gift_cards"`

oneOf with import_type: "gift_cards": The `gift_cards` variant of `CreateImportEntriesRequest`..

- Constraints for `entries`: Array of [GiftCardImportEntryRequest](../models/GiftCardImportEntryRequest.md#giftcardimportentryrequest). The gift card entries to add in submission order.
- Constraints for `import_type`: Values: `"gift_cards"`.

