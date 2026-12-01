[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomerImportEntryRequestInput

A customer to import or a row the caller rejected.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `customer` | Conditional | [CreateCustomerRequestInput](../models/CreateCustomerRequestInput.md#createcustomerrequestinput) | The customer to create. The request body for: Create customer. |
| `key` | Required | string | The source record key. Matching is byte for byte. Keep personal data out of this field. minLength: `1`. maxLength: `255`. |
| `rejection` | Conditional | [ImportEntryRejectionInput](../models/ImportEntryRejectionInput.md#importentryrejectioninput) | Why the caller rejected the row before importing it. Why the caller rejected a row before importing it. |
| `source_reference` | Optional | string | Where the entry came from, such as a file line. minLength: `1`. maxLength: `255`. |

### CustomerImportEntryRequestInput variant 1

oneOf Record to import.

- Condition: not (present(`rejection`)).
- Required: `customer`.
- Optional: `rejection`.

### CustomerImportEntryRequestInput variant 2

oneOf Rejected row.

- Condition: not (present(`customer`)).
- Required: `rejection`.
- Optional: `customer`.

