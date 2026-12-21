[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerCustomerSessionResponse

A customer session's state without its authentication credentials.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [BuyerCustomerSession](../models/BuyerCustomerSession.md#buyercustomersession) | The customer session, including its status and credential expiry times. A credential for the /v1/me routes that acts as one customer. By default it can read and change the customer's account and commerce data, including saved payment methods and account deletion requests. Explicit capabilities or access-link resource grants narrow that authority. `data`: [field definitions](../models/BuyerCustomerSessionResponse.md#buyercustomersessionresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Metadata about this response, including idempotency replay and warnings when present. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/CustomerDeletionRequestResponse.md#customerdeletionrequestresponsemeta). |
| `request_id` | Required | string | ID of this API request. Include it when asking Flint to investigate the response. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### BuyerCustomerSessionResponse.data

The customer session, including its status and credential expiry times. A credential for the /v1/me routes that acts as one customer. By default it can read and change the customer's account and commerce data, including saved payment methods and account deletion requests. Explicit capabilities or access-link resource grants narrow that authority.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `capabilities` | Optional | Array of string | Granted operation capabilities. Default sessions report the full capability catalog. Refresh never widens an explicit grant. |
| `created_at` | Required | string | When the session was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `customer_id` | Required | string | ID of the customer the session acts as. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `customer_session_id` | Required | string | ID of this session. Use it to tell sessions apart; it is not a credential. Example: `"cses_01KEZF7C00FBVRP25FZTW7KWZV"`. |
| `expires_at` | Required | string | When the current secret stops authenticating account calls. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `refresh_token_expires_at` | Required | string | When the refresh token expires. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `revoked_at` | Optional | string | When the session was first revoked. Present exactly when status is revoked. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `scopes` | Optional | Array of string | Granted operation scopes. Default sessions report the full scope catalog. Refresh never widens an explicit grant. uniqueItems: `true`. Items values: [17 declared values](BuyerCustomerSessionInput.md#buyercustomersessioninput-scopes--values). |
| `status` | Required | string | active means the session can be refreshed and its secret works until expires_at; revoked means none of its credentials work. Values: `"active"`, `"revoked"`. |

### BuyerCustomerSessionResponse.meta

Field definitions: [CustomerDeletionRequestResponse.meta](../models/CustomerDeletionRequestResponse.md#customerdeletionrequestresponsemeta).

