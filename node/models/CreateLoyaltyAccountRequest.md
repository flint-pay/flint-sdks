[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateLoyaltyAccountRequest

The request body for: Create a loyalty account.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `customer_id` | Required | string | The Flint ID of the customer. minLength: `1`. pattern: `^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `loyalty_program_id` | Required | string | The Flint ID of the program. minLength: `1`. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: `50`. Map values: minLength: `1`. maxLength: `4096`. `metadata`: [field definitions](../models/CreateBundleRequest.md#createbundlerequestmetadata). |
| `status` | Optional | string | The initial account status. Defaults to active. Default: `"active"`. Values: `"active"`, `"inactive"`. |

### CreateLoyaltyAccountRequest.metadata

Field definitions: [CreateBundleRequest.metadata](../models/CreateBundleRequest.md#createbundlerequestmetadata).

