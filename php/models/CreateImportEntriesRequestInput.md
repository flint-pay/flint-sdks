[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateImportEntriesRequestInput

A batch of entries to add to a draft import.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `entries` | Required | Varies by condition | minItems: `1`. maxItems: `1000`. |
| `import_type` | Required | string | The type of records in this batch. Must match the import. |

### CreateImportEntriesRequestInput variant 1: `import_type` = `"customers"`

oneOf with import_type: "customers": The `customers` variant of `CreateImportEntriesRequest`..

- Constraints for `entries`: Array of [CustomerImportEntryRequestInput](../models/CustomerImportEntryRequestInput.md#customerimportentryrequestinput). The customer entries to add in submission order.
- Constraints for `import_type`: Values: `"customers"`.

### CreateImportEntriesRequestInput variant 2: `import_type` = `"products"`

oneOf with import_type: "products": The `products` variant of `CreateImportEntriesRequest`..

- Constraints for `entries`: Array of [ProductImportEntryRequestInput](../models/ProductImportEntryRequestInput.md#productimportentryrequestinput). The product entries to add in submission order.
- Constraints for `import_type`: Values: `"products"`.

### CreateImportEntriesRequestInput variant 3: `import_type` = `"gift_cards"`

oneOf with import_type: "gift_cards": The `gift_cards` variant of `CreateImportEntriesRequest`..

- Constraints for `entries`: Array of [GiftCardImportEntryRequestInput](../models/GiftCardImportEntryRequestInput.md#giftcardimportentryrequestinput). The gift card entries to add in submission order.
- Constraints for `import_type`: Values: `"gift_cards"`.

