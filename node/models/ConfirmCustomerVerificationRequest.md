[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ConfirmCustomerVerificationRequest

The request body for: Confirm a customer email verification.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Required | string | The six-digit code Flint sent to the customer's email. minLength: `1`. pattern: `^[0-9]{6}$`. |

