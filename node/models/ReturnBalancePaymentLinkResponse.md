[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnBalancePaymentLinkResponse

A response containing `ReturnBalancePaymentLink` data.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [ReturnBalancePaymentLink](../models/ReturnBalancePaymentLink.md#returnbalancepaymentlink) | Resource, collection, or operation result returned by this request. A hosted link to collect the current balance on a guest exchange. `data`: [field definitions](../models/ReturnBalancePaymentLinkResponse.md#returnbalancepaymentlinkresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"req_01KWM6WAHG3N9Q8T2V5XRZ7C4D"`. |

### ReturnBalancePaymentLinkResponse.data

Resource, collection, or operation result returned by this request. A hosted link to collect the current balance on a guest exchange.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expires_at` | Required | string | When the link expires. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `url` | Required | string | The hosted exchange payment link to share with the buyer. Format: `uri`. Example: `"https://example.com/receipt"`. |

