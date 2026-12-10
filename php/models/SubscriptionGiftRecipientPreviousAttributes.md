[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SubscriptionGiftRecipientPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `email` | Optional | string or null | The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email. `email`: [declared alternatives](../models/SubscriptionGiftRecipientPreviousAttributes.md#subscriptiongiftrecipientpreviousattributesemail). |
| `message` | Optional | string or null | A note from the purchaser, shown in the recipient's gift notice. Up to 200 characters. Null when there is no note. `message`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient-variant-1message). |
| `name` | Optional | string or null | The recipient's name, shown in their gift emails. Null when no name was given. `name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient-variant-1name). |
| `sender_name` | Optional | string or null | Name to show as the sender in gift emails, when provided. `sender_name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient-variant-1sender_name). |

### SubscriptionGiftRecipientPreviousAttributes.email

### SubscriptionGiftRecipientPreviousAttributes.email variant 1

anyOf variant 1: The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email..

- Value shape: string. The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email. The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email. Format: `email`. 

### SubscriptionGiftRecipientPreviousAttributes.email variant 2

anyOf variant 2.

- Value shape: null. The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email. 

### SubscriptionGiftRecipientPreviousAttributes.message

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.message](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient-variant-1message).

### SubscriptionGiftRecipientPreviousAttributes.name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient-variant-1name).

### SubscriptionGiftRecipientPreviousAttributes.sender_name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient variant 1.sender_name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient-variant-1sender_name).

