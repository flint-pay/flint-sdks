[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ExpandedSubscriptionSummaryPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_anchor_day` | Optional | integer or null | Day of the month used for monthly and yearly billing in the subscription's billing timezone. Applies only to Flint-owned schedules; 0 when no anchor day is set. `billing_anchor_day`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1billing_anchor_day). |
| `cancel_at_period_end` | Optional | boolean or null | True when the subscription is scheduled to cancel instead of renewing. `cancel_at_period_end`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1cancel_at_period_end). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `current_period_end_at` | Optional | string or null | RFC3339 timestamp. `current_period_end_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `current_period_start_at` | Optional | string or null | RFC3339 timestamp. `current_period_start_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `customer_id` | Optional | string or null | The customer this subscription bills. `customer_id`: [declared alternatives](../models/ExpandedSubscriptionSummaryPreviousAttributes.md#expandedsubscriptionsummarypreviousattributescustomer_id). |
| `next_billing_at` | Optional | string or null | When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or active subscription has a billing date and isn't set to cancel at the end of its period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports is_awaiting_billing_schedule. `next_billing_at`: [declared alternatives](../models/ExpandedSubscriptionSummaryPreviousAttributes.md#expandedsubscriptionsummarypreviousattributesnext_billing_at). |
| `status` | Optional | string or null | Where the subscription is in its lifecycle. Each value says what it means. Values: `"trialing"`, `"active"`, `"paused"`, `"past_due"`, `"canceled"`, `"incomplete"`, `"scheduled"`. `status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1status). |
| `subscription_id` | Optional | string or null | Unique identifier for this subscription, prefixed `sub_`. `subscription_id`: [declared alternatives](../models/ExpandedSubscriptionSummaryPreviousAttributes.md#expandedsubscriptionsummarypreviousattributessubscription_id). |
| `subscription_plan_id` | Optional | string or null | ID of the subscription plan the terms come from. An empty string when `terms_type` is `subscription_offer`. `subscription_plan_id`: [declared alternatives](../models/ExpandedSubscriptionSummaryPreviousAttributes.md#expandedsubscriptionsummarypreviousattributessubscription_plan_id). |
| `supported_actions` | Optional | Array of string or null | Merchant lifecycle actions accepted by the subscription's current state. Always present with merchant credentials. Items values: `"cancel"`, `"pause"`, `"resume"`, `"skip_cycle"`, `"renew"`, `"change_plan"`, `"change_quantity"`. `supported_actions`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1supported_actions). |
| `terms_type` | Optional | string or null | Terms come from the subscription plan in subscription_plan_id, or from subscription offers identified on each offer line by subscription_offer_id. Values: `"subscription_plan"`, `"subscription_offer"`. `terms_type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1terms_type). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |

### ExpandedSubscriptionSummaryPreviousAttributes.billing_anchor_day

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.billing_anchor_day](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1billing_anchor_day).

### ExpandedSubscriptionSummaryPreviousAttributes.cancel_at_period_end

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.cancel_at_period_end](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1cancel_at_period_end).

### ExpandedSubscriptionSummaryPreviousAttributes.created_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ExpandedSubscriptionSummaryPreviousAttributes.current_period_end_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ExpandedSubscriptionSummaryPreviousAttributes.current_period_start_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ExpandedSubscriptionSummaryPreviousAttributes.customer_id

### ExpandedSubscriptionSummaryPreviousAttributes.customer_id variant 1

anyOf variant 1: The customer this subscription bills..

- Value shape: string. The customer this subscription bills. 

### ExpandedSubscriptionSummaryPreviousAttributes.customer_id variant 2

anyOf variant 2.

- Value shape: null. The customer this subscription bills. 

### ExpandedSubscriptionSummaryPreviousAttributes.next_billing_at

### ExpandedSubscriptionSummaryPreviousAttributes.next_billing_at variant 1

anyOf variant 1: When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or active subscription has a billing date and isn't set to cancel at the end of its period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports is_awaiting_billing_schedule..

- Value shape: string. When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or active subscription has a billing date and isn't set to cancel at the end of its period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports is_awaiting_billing_schedule. When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or active subscription has a billing date and isn't set to cancel at the end of its period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports is_awaiting_billing_schedule. Format: `date-time`. 

### ExpandedSubscriptionSummaryPreviousAttributes.next_billing_at variant 2

anyOf variant 2.

- Value shape: null. When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or active subscription has a billing date and isn't set to cancel at the end of its period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports is_awaiting_billing_schedule. 

### ExpandedSubscriptionSummaryPreviousAttributes.status

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.status](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1status).

### ExpandedSubscriptionSummaryPreviousAttributes.subscription_id

### ExpandedSubscriptionSummaryPreviousAttributes.subscription_id variant 1

anyOf variant 1: Unique identifier for this subscription, prefixed `sub_`..

- Value shape: string. Unique identifier for this subscription, prefixed `sub_`. 

### ExpandedSubscriptionSummaryPreviousAttributes.subscription_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this subscription, prefixed `sub_`. 

### ExpandedSubscriptionSummaryPreviousAttributes.subscription_plan_id

### ExpandedSubscriptionSummaryPreviousAttributes.subscription_plan_id variant 1

anyOf variant 1: ID of the subscription plan the terms come from. An empty string when `terms_type` is `subscription_offer`..

- Value shape: string. ID of the subscription plan the terms come from. An empty string when `terms_type` is `subscription_offer`. 

### ExpandedSubscriptionSummaryPreviousAttributes.subscription_plan_id variant 2

anyOf variant 2.

- Value shape: null. ID of the subscription plan the terms come from. An empty string when `terms_type` is `subscription_offer`. 

### ExpandedSubscriptionSummaryPreviousAttributes.supported_actions

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.supported_actions](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1supported_actions).

### ExpandedSubscriptionSummaryPreviousAttributes.terms_type

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription variant 1.terms_type](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription-variant-1terms_type).

### ExpandedSubscriptionSummaryPreviousAttributes.updated_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

