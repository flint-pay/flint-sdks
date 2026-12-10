[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateImportRequestInput

The request body for: Create an import.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `import_type` | Required | string | The type of records to create. Values: `"customers"`, `"products"`, `"gift_cards"`. |
| `name` | Optional | string | A label for the import, such as the source file name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `send_webhook_events` | Optional | boolean | Send ordinary events for records created or removed by this import. Default: `true`. |

