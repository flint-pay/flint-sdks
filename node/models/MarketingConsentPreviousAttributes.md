[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## MarketingConsentPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `checkout_session_id` | Optional | string or null | The session where the buyer opted in. Present for checkout grants. `checkout_session_id`: [declared alternatives](../models/MarketingConsentPreviousAttributes.md#marketingconsentpreviousattributescheckout_session_id). |
| `consent_text` | Optional | string or null | The words the buyer agreed to. `consent_text`: [declared alternatives](../models/MarketingConsentPreviousAttributes.md#marketingconsentpreviousattributesconsent_text). |
| `email` | Optional | string or null | The address covered by this grant. Later changes to the customer's address leave this value unchanged. `email`: [declared alternatives](../models/MarketingConsentPreviousAttributes.md#marketingconsentpreviousattributesemail). |
| `granted_at` | Optional | string or null | When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. `granted_at`: [declared alternatives](../models/MarketingConsentPreviousAttributes.md#marketingconsentpreviousattributesgranted_at). |
| `source` | Optional | string or null | Where the consent was collected. Values: `"checkout"`, `"merchant"`. `source`: [declared alternatives](../models/MarketingConsentPreviousAttributes.md#marketingconsentpreviousattributessource). |
| `status` | Optional | string or null | Send marketing email only while this is granted. Values: `"granted"`, `"withdrawn"`. `status`: [declared alternatives](../models/MarketingConsentPreviousAttributes.md#marketingconsentpreviousattributesstatus). |
| `withdrawal_source` | Optional | string or null | Who withdrew this grant. Present after withdrawal. Values: `"buyer"`, `"merchant"`. `withdrawal_source`: [declared alternatives](../models/MarketingConsentPreviousAttributes.md#marketingconsentpreviousattributeswithdrawal_source). |
| `withdrawn_at` | Optional | string or null | When the buyer or merchant withdrew this grant. Present after withdrawal. `withdrawn_at`: [declared alternatives](../models/MarketingConsentPreviousAttributes.md#marketingconsentpreviousattributeswithdrawn_at). |

### MarketingConsentPreviousAttributes.checkout_session_id

### MarketingConsentPreviousAttributes.checkout_session_id variant 1

anyOf variant 1: The session where the buyer opted in. Present for checkout grants..

- Value shape: string. The session where the buyer opted in. Present for checkout grants. The session where the buyer opted in. Present for checkout grants. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. 

### MarketingConsentPreviousAttributes.checkout_session_id variant 2

anyOf variant 2.

- Value shape: null. The session where the buyer opted in. Present for checkout grants. 

### MarketingConsentPreviousAttributes.consent_text

### MarketingConsentPreviousAttributes.consent_text variant 1

anyOf variant 1: The words the buyer agreed to..

- Value shape: string. The words the buyer agreed to. 

### MarketingConsentPreviousAttributes.consent_text variant 2

anyOf variant 2.

- Value shape: null. The words the buyer agreed to. 

### MarketingConsentPreviousAttributes.email

### MarketingConsentPreviousAttributes.email variant 1

anyOf variant 1: The address covered by this grant. Later changes to the customer's address leave this value unchanged..

- Value shape: string. The address covered by this grant. Later changes to the customer's address leave this value unchanged. The address covered by this grant. Later changes to the customer's address leave this value unchanged. Format: `email`. Example: `"buyer@example.com"`. 

### MarketingConsentPreviousAttributes.email variant 2

anyOf variant 2.

- Value shape: null. The address covered by this grant. Later changes to the customer's address leave this value unchanged. 

### MarketingConsentPreviousAttributes.granted_at

### MarketingConsentPreviousAttributes.granted_at variant 1

anyOf variant 1: When the buyer started payment with the box ticked or when they gave consent recorded by the merchant..

- Value shape: string. When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### MarketingConsentPreviousAttributes.granted_at variant 2

anyOf variant 2.

- Value shape: null. When the buyer started payment with the box ticked or when they gave consent recorded by the merchant. 

### MarketingConsentPreviousAttributes.source

### MarketingConsentPreviousAttributes.source variant 1

anyOf variant 1: Where the consent was collected..

- Value shape: string. Where the consent was collected. Values: `"checkout"`, `"merchant"`.

### MarketingConsentPreviousAttributes.source variant 2

anyOf variant 2.

- Value shape: null. Where the consent was collected. 

### MarketingConsentPreviousAttributes.status

### MarketingConsentPreviousAttributes.status variant 1

anyOf variant 1: Send marketing email only while this is granted..

- Value shape: string. Send marketing email only while this is granted. Values: `"granted"`, `"withdrawn"`.

### MarketingConsentPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. Send marketing email only while this is granted. 

### MarketingConsentPreviousAttributes.withdrawal_source

### MarketingConsentPreviousAttributes.withdrawal_source variant 1

anyOf variant 1: Who withdrew this grant. Present after withdrawal..

- Value shape: string. Who withdrew this grant. Present after withdrawal. Values: `"buyer"`, `"merchant"`.

### MarketingConsentPreviousAttributes.withdrawal_source variant 2

anyOf variant 2.

- Value shape: null. Who withdrew this grant. Present after withdrawal. 

### MarketingConsentPreviousAttributes.withdrawn_at

### MarketingConsentPreviousAttributes.withdrawn_at variant 1

anyOf variant 1: When the buyer or merchant withdrew this grant. Present after withdrawal..

- Value shape: string. When the buyer or merchant withdrew this grant. Present after withdrawal. When the buyer or merchant withdrew this grant. Present after withdrawal. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### MarketingConsentPreviousAttributes.withdrawn_at variant 2

anyOf variant 2.

- Value shape: null. When the buyer or merchant withdrew this grant. Present after withdrawal. 

