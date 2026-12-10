[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutBuyerContactPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `accepts_marketing` | Optional | boolean or null | Whether the buyer opted into marketing during checkout. On an order, this is the choice recorded when payment started. An omitted value in an older response means false. `accepts_marketing`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1accepts_marketing). |
| `company_name` | Optional | string or null | Company name saved in checkout or recorded when payment started. Null when no company name was saved. Older stored responses may omit it. `company_name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1company_name). |
| `email` | Optional | string or null | Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. `email`: [declared alternatives](../models/CheckoutBuyerContactPreviousAttributes.md#checkoutbuyercontactpreviousattributesemail). |
| `is_email_cleared` | Optional | boolean or null | True when the buyer explicitly cleared the email, including before entering one. Saving an email resets it to false. Do not restore a prefilled email while true. `is_email_cleared`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1is_email_cleared). |
| `is_phone_cleared` | Optional | boolean or null | True when the buyer explicitly cleared the phone, including before entering one. Saving a phone resets it to false. Do not restore a prefilled phone while true. `is_phone_cleared`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1is_phone_cleared). |
| `phone` | Optional | string or null | Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear. `phone`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1phone). |
| `updated_at` | Optional | string or null | When the buyer last changed the saved checkout contact. Omitted on order buyer contact. `updated_at`: [declared alternatives](../models/CheckoutBuyerContactPreviousAttributes.md#checkoutbuyercontactpreviousattributesupdated_at). |

### CheckoutBuyerContactPreviousAttributes.accepts_marketing

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.accepts_marketing](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1accepts_marketing).

### CheckoutBuyerContactPreviousAttributes.company_name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.company_name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1company_name).

### CheckoutBuyerContactPreviousAttributes.email

### CheckoutBuyerContactPreviousAttributes.email variant 1

anyOf variant 1: Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear..

- Value shape: string. Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. Format: `email`. maxLength: `255`. 

### CheckoutBuyerContactPreviousAttributes.email variant 2

anyOf variant 2.

- Value shape: null. Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. 

### CheckoutBuyerContactPreviousAttributes.is_email_cleared

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_email_cleared](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1is_email_cleared).

### CheckoutBuyerContactPreviousAttributes.is_phone_cleared

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.is_phone_cleared](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1is_phone_cleared).

### CheckoutBuyerContactPreviousAttributes.phone

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.buyer_contact variant 1.phone](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesbuyer_contact-variant-1phone).

### CheckoutBuyerContactPreviousAttributes.updated_at

### CheckoutBuyerContactPreviousAttributes.updated_at variant 1

anyOf variant 1: When the buyer last changed the saved checkout contact. Omitted on order buyer contact..

- Value shape: string. When the buyer last changed the saved checkout contact. Omitted on order buyer contact. When the buyer last changed the saved checkout contact. Omitted on order buyer contact. Format: `date-time`. 

### CheckoutBuyerContactPreviousAttributes.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the buyer last changed the saved checkout contact. Omitted on order buyer contact. 

