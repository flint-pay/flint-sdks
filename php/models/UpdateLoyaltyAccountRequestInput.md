[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## UpdateLoyaltyAccountRequestInput

The request body for: Update a loyalty account.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_version` | Optional | integer | Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying. Format: `uint64`. minimum: `1`. |
| `metadata` | Conditional | [MetadataPatchRequestInput](../models/MetadataPatchRequestInput.md#metadatapatchrequestinput) or null | Merchant-defined key-value patch. Send null to clear all merchant metadata. |
| `status` | Conditional | string | Set active to resume the account or inactive to pause it. Values: `"active"`, `"inactive"`. |

### UpdateLoyaltyAccountRequestInput variant 1

anyOf variant 1.

- Required: `status`.
- Optional: `metadata`.

### UpdateLoyaltyAccountRequestInput variant 2

anyOf variant 2.

- Required: `metadata`.
- Optional: `status`.

