[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## GiftCardImportAllowanceListResponse

A page of `GiftCardImportAllowance` objects.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | Array of [GiftCardImportAllowance](../models/GiftCardImportAllowance.md#giftcardimportallowance) | Resource, collection, or operation result returned by this request. `data[]`: [field definitions](../models/GiftCardImportAllowanceListResponse.md#giftcardimportallowancelistresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `next_page_token` | Optional | string | Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no next page. |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### GiftCardImportAllowanceListResponse.data[]

Additional gift card import value approved for a fixed window in one environment.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The amount approved, in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `approved_by_user_id` | Required | string | The Dashboard user who approved the allowance. Example: `"usr_01KEZF7C00YC8757ZYP9727JM0"`. |
| `canceled_at` | Optional | string | When the allowance was canceled or replaced. Present when status is canceled. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `canceled_by_user_id` | Optional | string | The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. Example: `"usr_01KEZF7C00YC8757ZYP9727JM0"`. |
| `created_at` | Required | string | When the allowance was approved and became available. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `expires_at` | Required | string | The exclusive end of the approved window. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `gift_card_import_allowance_id` | Required | string | The unique ID of this approval. Example: `"gcia_01KEZF7C00BNW626J5KDAZ1886"`. |
| `import_id` | Optional | string | The waiting import this allowance was approved for, when present. Example: `"imp_01KEZF7C001SNC628JC5FXZ3KT"`. |
| `remaining_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The unused amount in USD while active. Zero after the allowance ends. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `status` | Required | string | The current status. The allowance reads as expired once its window ends. Values: `"active"`, `"used_up"`, `"expired"`, `"canceled"`. |
| `used_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The value already drawn from this allowance, in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `used_up_at` | Optional | string | When the allowance was fully drawn. Present when status is used_up. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

### GiftCardImportAllowanceListResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

