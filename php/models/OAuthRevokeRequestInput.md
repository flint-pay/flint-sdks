[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OAuthRevokeRequestInput

The request body for: Revoke an OAuth token.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `client_assertion` | Optional | string | Signed RFC 7523 JWT for partner or ChatGPT client authentication. Send client_id and client_assertion_type, without HTTP Basic or client_secret. minLength: `1`. maxLength: `8192`. |
| `client_assertion_type` | Optional | string | Required with client_assertion for private_key_jwt authentication. Values: `"urn:ietf:params:oauth:client-assertion-type:jwt-bearer"`. |
| `client_id` | Optional | string | Partner client ID for client_secret_post, or the registered ID for a CLI or assistant client. Example: `"fpc_00112233445566778899aabbccddeeff"`. |
| `client_secret` | Optional | string | Partner client secret for client_secret_post. Omit when using HTTP Basic; flint-cli never sends a secret. |
| `token` | Required | string | Partner app token, or a CLI or assistant access or refresh token, to revoke. |
| `token_type_hint` | Optional | string | Optional token lookup hint. Values: `"refresh_token"`, `"access_token"`. |

