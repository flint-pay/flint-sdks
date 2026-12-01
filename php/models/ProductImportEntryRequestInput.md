[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ProductImportEntryRequestInput

A product to import or a row the caller rejected.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `key` | Required | string | The source product key. Matching is byte for byte. Keep personal data out of this field. minLength: `1`. maxLength: `255`. |
| `product` | Conditional | [ImportProductRequestInput](../models/ImportProductRequestInput.md#importproductrequestinput) | The product to create with its variants. A product to create during an import. |
| `rejection` | Conditional | [ImportEntryRejectionInput](../models/ImportEntryRejectionInput.md#importentryrejectioninput) | Why the caller rejected the row before importing it. Why the caller rejected a row before importing it. |
| `source_reference` | Optional | string | Where the entry came from, such as a range of file lines. minLength: `1`. maxLength: `255`. |

### ProductImportEntryRequestInput variant 1

oneOf Record to import.

- Condition: not (present(`rejection`)).
- Required: `product`.
- Optional: `rejection`.

### ProductImportEntryRequestInput variant 2

oneOf Rejected row.

- Condition: not (present(`product`)).
- Required: `rejection`.
- Optional: `product`.

