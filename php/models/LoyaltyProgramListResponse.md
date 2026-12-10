[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyProgramListResponse

A page of `LoyaltyProgram` objects.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | Array of [LoyaltyProgram](../models/LoyaltyProgram.md#loyaltyprogram) | Resource, collection, or operation result returned by this request. `data[]`: [field definitions](../models/LoyaltyProgramListResponse.md#loyaltyprogramlistresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `next_page_token` | Optional | string | Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no next page. |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### LoyaltyProgramListResponse.data[]

The merchant environment's rules and settings for earning and redeeming points.

Field definitions: [shared fields](LoyaltyProgramResponse.md#loyaltyprogramresponsedata).

### LoyaltyProgramListResponse.data[].earning_rules[]

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules).

### LoyaltyProgramListResponse.data[].metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### LoyaltyProgramListResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

