[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerLoyaltyAccountResponse

A response containing `BuyerLoyaltyAccount` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [BuyerLoyaltyAccount](../models/BuyerLoyaltyAccount.md#buyerloyaltyaccount) | Resource, collection, or operation result returned by this request. A customer's membership and points in a loyalty program. `data`: [field definitions](../models/BuyerLoyaltyAccountResponse.md#buyerloyaltyaccountresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### BuyerLoyaltyAccountResponse.data

Resource, collection, or operation result returned by this request. A customer's membership and points in a loyalty program.

Field definitions: [shared fields](BuyerLoyaltyAccountInput.md#buyerloyaltyaccountinput).

### BuyerLoyaltyAccountResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

