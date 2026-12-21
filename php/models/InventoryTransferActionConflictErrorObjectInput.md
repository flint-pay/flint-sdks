[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## InventoryTransferActionConflictErrorObjectInput

An action-not-allowed error for the inventory transfer current state.

The error returned for a failed request: `type`, `code`, `message`, `remediation`, `request_id`, and a list of `details` for individual failures.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Required | string | Stable Flint error code from the closed vocabulary for this API version. Each operation lists its codes in x-flint-error-codes, and each error response lists the codes it can carry at that status. Values: `"ACTION_NOT_ALLOWED"`. |
| `details` | Required | Array of ([ErrorDetailInput](../models/ErrorDetailInput.md#errordetailinput) and [InventoryTransferActionConflictErrorDetailInput](../models/InventoryTransferActionConflictErrorDetailInput.md#inventorytransferactionconflicterrordetailinput) and object) | Individual failures belonging to this error. Present on every validation error and every error carrying facts. On non-validation errors the first item repeats the top-level code and param. Facts appear only in typed detail fields; param contains public request field paths. minItems: `1`. |
| `doc_url` | Required | string | Error reference at https://developers.withflintpay.com/docs/errors# followed by the lowercase error code. |
| `error_source` | Required | string | Who must act before the request can succeed. It depends only on code and details[0].reason; the errors reference lists the value for each. Use it to route the failure, and code and details[0].reason for the fix. Values: `"caller"`, `"merchant"`, `"merchant_endpoint"`, `"flint"`. |
| `message` | Required | string | Human-readable explanation for your logs. The wording can change, so branch on code, and do not show it to buyers as is. |
| `param` | Optional | string | Path of the one input to change: a body path such as line_items[0].name or metadata.order_ref, a path or query parameter name, a header name such as Idempotency-Key, or body for the whole body. Present on every validation error and whenever one input is responsible. |
| `remediation` | Required | [ErrorRemediationInput](../models/ErrorRemediationInput.md#errorremediationinput) | Recovery guidance: whether retrying can succeed and what to do next. Recovery guidance for an error: whether and how to `retry`, plus next steps and suggested actions. |
| `request_id` | Required | string | ID of this request, also sent in the X-Request-Id response header. Include it when you ask Flint for help at https://help.withflintpay.com. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"req_01KWM6WAHG3N9Q8T2V5XRZ7C4D"`. |
| `request_log_url` | Optional | string | Path of this request's log in the request-logs API, present when the credential can read it. The detail endpoint waits up to three seconds for a recent request log to become available. |
| `type` | Required | string | Coarse category determined by the HTTP status. 400: validation_error; 401: authentication_error; 403: authorization_error; 404: not_found_error; 405, 410, 413, 415, 499: protocol_error; 409: conflict_error; 429: rate_limit_error; 502: external_service_error; 503: unavailable_error; 504: timeout_error. All other error statuses: internal_error. Values: `"conflict_error"`. |

