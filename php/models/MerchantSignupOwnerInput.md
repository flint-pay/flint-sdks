[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## MerchantSignupOwnerInput

The person who will own the new merchant, as the platform supplied them.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `email` | Required | string | The owner's email address, lowercased, at most 254 characters. Flint emails the code here, and it becomes the new merchant's account email and the owner's Flint login. Use the business owner's own address for their signup. To test before Flint approves your app, use an active team member's verified Flint sign-in email. |
| `first_name` | Required | string | The owner's first name, 1 to 100 characters. It becomes the Flint user's first name when Flint creates the user. |
| `last_name` | Required | string | The owner's last name, 1 to 100 characters. It becomes the Flint user's last name when Flint creates the user. |

