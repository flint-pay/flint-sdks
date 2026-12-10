[API index](../REFERENCE.md) · [Models](../MODELS.md) · [Runtime guide](../RUNTIME.md)

# loyaltyRewardPreviews

### loyaltyRewardPreviews.create

Evaluates active rewards against an order for its customer. A checkout credential can preview only its own order after email verification. Merchant credentials need both the order and loyalty read scopes. The response gives each reward's availability and discount.

`POST /v1/loyalty-reward-previews`

Signature: `create(params: LoyaltyRewardPreviewsCreateParams, options?: _SdkWithoutIdempotency<RequestOptions<"checkout" | "merchant">>)`

#### Request fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `Flint-Merchant-Id` | Optional | string | Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: `^mer_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `Flint-Mode` | Optional | string | Mode of the request context, live or test. Optional; it must match the credential's mode. Values: `"test"`, `"live"`. |
| `Flint-Sandbox-Id` | Optional | string | Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: `^test_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `body` | Required | [LoyaltyRewardPreviewRequestInput](../models/LoyaltyRewardPreviewRequest.md#loyaltyrewardpreviewrequest) | The order to evaluate against the loyalty catalog. |

Body model: [LoyaltyRewardPreviewRequestInput](../models/LoyaltyRewardPreviewRequest.md#loyaltyrewardpreviewrequest).

#### loyaltyRewardPreviews.create body fields

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `order_id` | Required | string | The order to evaluate. minLength: `1`. pattern: `^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |

#### Response

Returned payload: [LoyaltyRewardPreview](../models/LoyaltyRewardPreview.md#loyaltyrewardpreview).

#### Errors

| Status | Error class |
| --- | --- |
| 400 | InvalidRequestError |
| 401 | AuthenticationError |
| 403 | PermissionError |
| 404 | NotFoundError |
| 409 | ConflictError |
| 413 | ApiError |
| 415 | ApiError |
| 429 | RateLimitError |
| 500 | ServerError |
| 503 | ServerError |

Other failures: [runtime error reference](../RUNTIME.md#error-reference).

#### Request behavior

Attempt limit: 1; retry statuses: none; transport retries: disabled. See [retries and idempotency](../RUNTIME.md#retries-and-idempotency).

Complete body and metadata: lastResponse. See [response modes](../RUNTIME.md#responses-and-errors).

Authentication modes: `merchant`, `checkout`. [Credential setup](../RUNTIME.md#authentication).

#### Example

```typescript
const result = await client.loyaltyRewardPreviews.create({order_id: "ord_01KEZF7C0054GQKJ142A8X367A"}, {  });
```

[Complete runnable example](../examples/loyaltyRewardPreviews-create.mjs)

