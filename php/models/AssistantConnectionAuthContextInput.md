[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## AssistantConnectionAuthContextInput

Non-secret metadata for the calling credential, selected by auth_type.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `access` | Required | string | Access level; scoped tokens always have restricted access. Values: `"restricted"`. |
| `auth_type` | Required | string | Credential type that selects this object's fields. Values: `"assistant_connection"`. |
| `client_id` | Required | string | Registered OAuth client ID for the assistant. Example: `"https://claude.ai/oauth/mcp-oauth-client-metadata"`. |
| `client_name` | Required | string | Flint’s display name for the assistant. |
| `merchant_id` | Required | string | Merchant the credential acts for. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `mode` | Required | string | Whether the credential acts in test or live mode. Values: `"test"`, `"live"`. |
| `oauth_grant_id` | Required | string | ID of the authorization grant backing the CLI login or assistant connection. Example: `"clg_01KEZF7C00F8Q8XM1TZ6Y1GB31"`. |
| `oauth_session_id` | Required | string | Stable ID of the CLI session or assistant connection. It matches oauth_session_id in the token response. Example: `"session_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"`. |
| `sandbox_id` | Optional | string | Sandbox the credential is bound to, present only in test mode. Example: `"test_01KEZF7C00JC77HTMTB2XHNPE0"`. |
| `scopes` | Required | Array of string | Current granted API scopes, resolved at request time for full and read_only keys. |
| `user_id` | Required | string | User the session acts for. Example: `"usr_01KEZF7C00YC8757ZYP9727JM0"`. |

