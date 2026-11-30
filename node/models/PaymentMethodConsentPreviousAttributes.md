[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentMethodConsentPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `accepted_at` | Optional | string or null | When the buyer accepted the wording, recorded when the payment attempt began or the buyer submitted the card setup. `accepted_at`: [declared alternatives](../models/PaymentMethodConsentPreviousAttributes.md#paymentmethodconsentpreviousattributesaccepted_at). |
| `text` | Optional | string or null | The wording the buyer agreed to when saving the card. `text`: [declared alternatives](../models/PaymentMethodConsentPreviousAttributes.md#paymentmethodconsentpreviousattributestext). |

### PaymentMethodConsentPreviousAttributes.accepted_at

### PaymentMethodConsentPreviousAttributes.accepted_at variant 1

anyOf variant 1: When the buyer accepted the wording, recorded when the payment attempt began or the buyer submitted the card setup..

- Value shape: string. When the buyer accepted the wording, recorded when the payment attempt began or the buyer submitted the card setup. When the buyer accepted the wording, recorded when the payment attempt began or the buyer submitted the card setup. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### PaymentMethodConsentPreviousAttributes.accepted_at variant 2

anyOf variant 2.

- Value shape: null. When the buyer accepted the wording, recorded when the payment attempt began or the buyer submitted the card setup. 

### PaymentMethodConsentPreviousAttributes.text

### PaymentMethodConsentPreviousAttributes.text variant 1

anyOf variant 1: The wording the buyer agreed to when saving the card..

- Value shape: string. The wording the buyer agreed to when saving the card. 

### PaymentMethodConsentPreviousAttributes.text variant 2

anyOf variant 2.

- Value shape: null. The wording the buyer agreed to when saving the card. 

