[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyAccountArchivedMerchantEventDataPreviousAttributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `archived_reason` | Optional | string or null | Why the account was archived. Null when the account is still open. Values: `"merchant"`, `"customer_request"`, `"customer_deleted"`, `null`. `archived_reason`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesarchived_reason). |
| `available_points` | Optional | integer or null | Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. `available_points`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesavailable_points). |
| `created_at` | Optional | string or null | When the resource was created. `created_at`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributescreated_at). |
| `customer_id` | Optional | string or null | The Flint ID of the customer. `customer_id`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributescustomer_id). |
| `enrolled_at` | Optional | string or null | When this account joined the program. `enrolled_at`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesenrolled_at). |
| `last_activity_at` | Optional | string or null | When the latest earn or redemption posted. Null when neither has posted. `last_activity_at`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributeslast_activity_at). |
| `lifetime_points` | Optional | integer or null | The sum of earns and earn reversals, or zero if the sum is negative. `lifetime_points`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributeslifetime_points). |
| `loyalty_account_id` | Optional | string or null | The Flint ID of the account. `loyalty_account_id`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesloyalty_account_id). |
| `loyalty_program_id` | Optional | string or null | The Flint ID of the program. `loyalty_program_id`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesloyalty_program_id). |
| `metadata` | Optional | Map of string or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata). |
| `points_balance` | Optional | integer or null | The total points in the account, including reserved points. An earn reversal can leave a negative balance. `points_balance`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributespoints_balance). |
| `reserved_points` | Optional | integer or null | Points held for payment in progress. `reserved_points`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesreserved_points). |
| `status` | Optional | string or null | The account's enrollment status. Values: `"active"`, `"inactive"`, `"archived"`. `status`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesstatus). |
| `updated_at` | Optional | string or null | When the account last changed. `updated_at`: [declared alternatives](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesupdated_at). |
| `version` | Optional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version). |

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.archived_reason

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.archived_reason variant 1

anyOf variant 1: Why the account was archived. Null when the account is still open..

- Value shape: string. Why the account was archived. Null when the account is still open. Values: `"merchant"`, `"customer_request"`, `"customer_deleted"`, `null`.

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.archived_reason variant 2

anyOf variant 2.

- Value shape: null. Why the account was archived. Null when the account is still open. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.available_points

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.available_points variant 1

anyOf variant 1: Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative..

- Value shape: integer. Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. Format: `int64`. minimum: `0`. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.available_points variant 2

anyOf variant 2.

- Value shape: null. Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.created_at

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.created_at variant 1

anyOf variant 1: When the resource was created..

- Value shape: string. When the resource was created. When the resource was created. Format: `date-time`. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.created_at variant 2

anyOf variant 2.

- Value shape: null. When the resource was created. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.customer_id

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.customer_id variant 1

anyOf variant 1: The Flint ID of the customer..

- Value shape: string. The Flint ID of the customer. The Flint ID of the customer. pattern: `^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.customer_id variant 2

anyOf variant 2.

- Value shape: null. The Flint ID of the customer. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.enrolled_at

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.enrolled_at variant 1

anyOf variant 1: When this account joined the program..

- Value shape: string. When this account joined the program. When this account joined the program. Format: `date-time`. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.enrolled_at variant 2

anyOf variant 2.

- Value shape: null. When this account joined the program. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.last_activity_at

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.last_activity_at variant 1

anyOf variant 1: When the latest earn or redemption posted. Null when neither has posted..

- Value shape: string. When the latest earn or redemption posted. Null when neither has posted. When the latest earn or redemption posted. Null when neither has posted. Format: `date-time`. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.last_activity_at variant 2

anyOf variant 2.

- Value shape: null. When the latest earn or redemption posted. Null when neither has posted. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.lifetime_points

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.lifetime_points variant 1

anyOf variant 1: The sum of earns and earn reversals, or zero if the sum is negative..

- Value shape: integer. The sum of earns and earn reversals, or zero if the sum is negative. The sum of earns and earn reversals, or zero if the sum is negative. Format: `int64`. minimum: `0`. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.lifetime_points variant 2

anyOf variant 2.

- Value shape: null. The sum of earns and earn reversals, or zero if the sum is negative. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.loyalty_account_id

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.loyalty_account_id variant 1

anyOf variant 1: The Flint ID of the account..

- Value shape: string. The Flint ID of the account. The Flint ID of the account. pattern: `^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.loyalty_account_id variant 2

anyOf variant 2.

- Value shape: null. The Flint ID of the account. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.loyalty_program_id

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.loyalty_program_id variant 1

anyOf variant 1: The Flint ID of the program..

- Value shape: string. The Flint ID of the program. The Flint ID of the program. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.loyalty_program_id variant 2

anyOf variant 2.

- Value shape: null. The Flint ID of the program. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.metadata

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata).

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.points_balance

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.points_balance variant 1

anyOf variant 1: The total points in the account, including reserved points. An earn reversal can leave a negative balance..

- Value shape: integer. The total points in the account, including reserved points. An earn reversal can leave a negative balance. The total points in the account, including reserved points. An earn reversal can leave a negative balance. Format: `int64`. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.points_balance variant 2

anyOf variant 2.

- Value shape: null. The total points in the account, including reserved points. An earn reversal can leave a negative balance. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.reserved_points

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.reserved_points variant 1

anyOf variant 1: Points held for payment in progress..

- Value shape: integer. Points held for payment in progress. Points held for payment in progress. Format: `int64`. minimum: `0`. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.reserved_points variant 2

anyOf variant 2.

- Value shape: null. Points held for payment in progress. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.status

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.status variant 1

anyOf variant 1: The account's enrollment status..

- Value shape: string. The account's enrollment status. Values: `"active"`, `"inactive"`, `"archived"`.

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. The account's enrollment status. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.updated_at

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.updated_at variant 1

anyOf variant 1: When the account last changed..

- Value shape: string. When the account last changed. When the account last changed. Format: `date-time`. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the account last changed. 

### LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.version

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version).

