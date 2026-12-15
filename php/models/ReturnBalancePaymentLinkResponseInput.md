[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnBalancePaymentLinkResponseInput

A response containing `ReturnBalancePaymentLink` data.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [ReturnBalancePaymentLinkInput](../models/ReturnBalancePaymentLinkInput.md#returnbalancepaymentlinkinput) | Resource, collection, or operation result returned by this request. A hosted link to collect the current balance on a guest exchange. |
| `meta` | Optional | [ResponseMetaInput](../models/ResponseMetaInput.md#responsemetainput) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"req_01KWM6WAHG3N9Q8T2V5XRZ7C4D"`. |

