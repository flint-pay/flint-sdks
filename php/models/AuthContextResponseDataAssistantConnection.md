[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## AuthContextResponseDataAssistantConnection

Non-secret metadata for the calling credential, selected by auth_type.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `access` | Required | string | Access level; scoped tokens always have restricted access. Values: `"restricted"`. |
| `api_key_id` | Optional | string | ID of the API key. |
| `auth_type` | Required | string | Credential type that selects this object's fields. Values: `"assistant_connection"`. |
| `can_manage_api_keys` | Optional | boolean | Whether the onboarding user's role permits managing API keys. |
| `client_id` | Required | string | Registered OAuth client ID for the assistant. |
| `client_name` | Required | string | Flint’s display name for the assistant. |
| `context_id` | Optional | string | ID of the selected CLI context. |
| `expires_at` | Optional | string | Time the credential expires; absent for keys without an expiry. Format: `date-time`. |
| `fresh_verification_expires_at` | Optional | string | Time fresh identity verification expires; it may be in the past. Format: `date-time`. |
| `merchant_id` | Required | (string or null) and string | Merchant the credential acts for. Null when an onboarding session has no merchant yet. Merchant the credential acts for. Merchant the credential acts for. Null when an onboarding session has no merchant yet. Merchant the credential acts for. |
| `mode` | Required | string | Whether the credential acts in test or live mode. Values: `"test"`, `"live"`. |
| `name` | Optional | string | Name of the key, CLI context, or workload identity. |
| `oauth_grant_id` | Required | string | ID of the authorization grant backing the CLI login or assistant connection. |
| `oauth_session_id` | Required | string | Stable ID of the CLI session or assistant connection. It matches oauth_session_id in the token response. |
| `organization_id` | Optional | string | Organization selected by the key's access scope, when available. |
| `partner_app_id` | Optional | string | ID of the partner app. |
| `partner_app_install_id` | Optional | string or null | ID of the partner app install. Null when the API key is not linked to an install. |
| `sandbox_id` | Optional | (string or null) and string | Public sandbox ID in test mode. Null when an onboarding session has no sandbox yet. Omitted when mode is live. Sandbox the credential is bound to, present only in test mode. Public sandbox ID in test mode. Null when an onboarding session has no sandbox yet. Omitted when mode is live. Sandbox the credential is bound to, present only in test mode. |
| `scopes` | Required | Array of string | Current granted API scopes, resolved at request time for full and read_only keys. |
| `user_id` | Required | string | User the session acts for. |
| `workload_identity_id` | Optional | string | ID of the workload identity. |

