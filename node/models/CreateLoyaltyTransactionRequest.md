[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateLoyaltyTransactionRequest

The request body for: Post a loyalty transaction.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `description` | Optional | string or null | Description shown to the buyer. Flint trims surrounding whitespace. Supply 1 to 255 characters after trimming, or send null to leave the description empty. minLength: `1`. maxLength: `255`. |
| `loyalty_account_id` | Required | string | The Flint ID of the account. minLength: `1`. pattern: `^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lya_01KEZF7C00RBTT7GJAWBT2GDH2"`. |
| `loyalty_reward_id` | Optional | string or null | Reward ID for a redemption or redemption reversal. Use a reward from the account's program. Omit or send null to leave the posting unlinked. minLength: `1`. pattern: `^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: `50`. Map values: minLength: `1`. maxLength: `4096`. `metadata`: [field definitions](../models/CreateBundleRequest.md#createbundlerequestmetadata). |
| `order_id` | Optional | string or null | Order ID in this merchant environment. Labels the posting without affecting order earning. Omit or send null to leave the posting unlinked. minLength: `1`. pattern: `^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `points` | Required | integer | Positive for earn and redeem_reversal, negative for earn_reversal and redeem, and either sign for adjustment. Zero is invalid. Format: `int64`. minimum: `-10000000`. maximum: `10000000`. |
| `transaction_type` | Required | string | The kind of posting. Forfeiture is recorded by Flint when an account closes. Values: `"earn"`, `"earn_reversal"`, `"redeem"`, `"redeem_reversal"`, `"adjustment"`. |

### CreateLoyaltyTransactionRequest.metadata

Field definitions: [CreateBundleRequest.metadata](../models/CreateBundleRequest.md#createbundlerequestmetadata).

