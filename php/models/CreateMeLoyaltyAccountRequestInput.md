[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateMeLoyaltyAccountRequestInput

The request body for: Join a loyalty program.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_program_id` | Required | string | The Flint ID of the program. minLength: `1`. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |

