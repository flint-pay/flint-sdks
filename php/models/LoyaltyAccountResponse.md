[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyAccountResponse

A response containing `LoyaltyAccount` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [LoyaltyAccount](../models/LoyaltyAccount.md#loyaltyaccount) | Resource, collection, or operation result returned by this request. A customer's membership and points in a loyalty program. `data`: [field definitions](../models/LoyaltyAccountResponse.md#loyaltyaccountresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### LoyaltyAccountResponse.data

Resource, collection, or operation result returned by this request. A customer's membership and points in a loyalty program.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `archived_reason` | Required | string or null | Why the account was archived. Null when the account is still open. Values: `"merchant"`, `"customer_request"`, `"customer_deleted"`, `null`. |
| `available_points` | Required | integer | Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. Format: `int64`. minimum: `0`. |
| `created_at` | Required | string | When the resource was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `customer_id` | Required | string | The Flint ID of the customer. pattern: `^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `enrolled_at` | Required | string | When this account joined the program. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `last_activity_at` | Required | string or null | When the latest earn or redemption posted. Null when neither has posted. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `lifetime_points` | Required | integer | The sum of earns and earn reversals, or zero if the sum is negative. Format: `int64`. minimum: `0`. |
| `loyalty_account_id` | Required | string | The Flint ID of the account. pattern: `^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lya_01KEZF7C00RBTT7GJAWBT2GDH2"`. |
| `loyalty_program_id` | Required | string | The Flint ID of the program. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |
| `metadata` | Required | Map of string | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/OrderResponse.md#orderresponsedatachargesmetadata). |
| `points_balance` | Required | integer | The total points in the account, including reserved points. An earn reversal can leave a negative balance. Format: `int64`. |
| `reserved_points` | Required | integer | Points held for payment in progress. Format: `int64`. minimum: `0`. |
| `status` | Required | string | The account's enrollment status. Values: `"active"`, `"inactive"`, `"archived"`. |
| `updated_at` | Required | string | When the account last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Required | integer | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. |

### LoyaltyAccountResponse.data.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### LoyaltyAccountResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

