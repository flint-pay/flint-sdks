[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyTransactionResponse

A response containing `LoyaltyTransaction` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [LoyaltyTransaction](../models/LoyaltyTransaction.md#loyaltytransaction) | Resource, collection, or operation result returned by this request. An immutable signed change to a loyalty account's points balance. `data`: [field definitions](../models/LoyaltyTransactionResponse.md#loyaltytransactionresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### LoyaltyTransactionResponse.data

Resource, collection, or operation result returned by this request. An immutable signed change to a loyalty account's points balance.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Required | string | When the resource was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `customer_id` | Required | string | The Flint ID of the customer. pattern: `^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `description` | Required | string or null | Description shown to the buyer. Null when no description is recorded. maxLength: `255`. |
| `earnings` | Required | Array of [LoyaltyTransactionEarning](../models/LoyaltyTransactionEarning.md#loyaltytransactionearning) or null | Points per earning rule for program earns and earn reversals. Null when no program earning rules contributed to the posting. |
| `loyalty_account_id` | Required | string | The Flint ID of the account. pattern: `^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lya_01KEZF7C00RBTT7GJAWBT2GDH2"`. |
| `loyalty_program_id` | Required | string | The Flint ID of the program. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |
| `loyalty_reward_id` | Required | string or null | The related reward ID for a redemption or redemption reversal. Null when the posting has no associated reward. The reward must belong to the account's program. pattern: `^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. |
| `loyalty_transaction_id` | Required | string | The Flint ID of the transaction. pattern: `^lyt_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyt_01KEZF7C00T5DD31YDX4MD4FSK"`. |
| `metadata` | Required | Map of string | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/OrderResponse.md#orderresponsedatachargesmetadata). |
| `order_id` | Required | string or null | The related order ID. Null when the posting has no associated order. On an API posting this labels the transaction without affecting order earning. pattern: `^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `origin` | Required | string | Whether Flint or an API caller posted this entry. Values: `"program"`, `"api"`. |
| `points` | Required | integer | The signed change to the account's balance. Always nonzero. Format: `int64`. |
| `transaction_type` | Required | string | Why points were added or removed. Values: `"earn"`, `"earn_reversal"`, `"redeem"`, `"redeem_reversal"`, `"adjustment"`, `"forfeiture"`. |

### LoyaltyTransactionResponse.data.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### LoyaltyTransactionResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

