[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## DeliveryMerchantDiagnosticPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Optional | string or null | Stable reason the method did not produce an option. - `eligibility_no_match`: The configured eligibility expression excluded the method. - `method_unavailable`: The method was unavailable for this evaluation. - `input_required`: The buyer or caller must provide more information to evaluate the method. - `checkout_context_required`: A checkout session is required to evaluate the method. - `dependency_failure`: Flint could not check whether the method is available. - `dependency_revoked`: The method revision or a dependency was revoked. Publish a corrected revision, rotate the callback signing secret, or choose another method. Values: `"eligibility_no_match"`, `"method_unavailable"`, `"input_required"`, `"checkout_context_required"`, `"dependency_failure"`, `"dependency_revoked"`. `code`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1code). |
| `delivery_method_id` | Optional | string or null | ID of the method that was evaluated. Omitted when the diagnostic is about a Location. `delivery_method_id`: [declared alternatives](../models/DeliveryMerchantDiagnosticPreviousAttributes.md#deliverymerchantdiagnosticpreviousattributesdelivery_method_id). |
| `delivery_method_revision_id` | Optional | string or null | ID of the method revision that was evaluated. Omitted when the diagnostic is about a Location. `delivery_method_revision_id`: [declared alternatives](../models/DeliveryMerchantDiagnosticPreviousAttributes.md#deliverymerchantdiagnosticpreviousattributesdelivery_method_revision_id). |
| `diagnostic_id` | Optional | string or null | ID to quote when you ask Flint about this diagnostic. `diagnostic_id`: [declared alternatives](../models/DeliveryMerchantDiagnosticPreviousAttributes.md#deliverymerchantdiagnosticpreviousattributesdiagnostic_id). |
| `eligibility_mismatches` | Optional | Array of [DeliveryEligibilityMismatchPreviousAttributes](../models/DeliveryEligibilityMismatchPreviousAttributes.md#deliveryeligibilitymismatchpreviousattributes) or null | Configured eligibility predicates that conclusively rejected the method. Present only for eligibility_no_match. `eligibility_mismatches`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1eligibility_mismatches). |
| `occurred_at` | Optional | string or null | Time Flint recorded this diagnostic. `occurred_at`: [declared alternatives](../models/DeliveryMerchantDiagnosticPreviousAttributes.md#deliverymerchantdiagnosticpreviousattributesoccurred_at). |
| `outcome` | Optional | string or null | What happened when Flint evaluated the method or Location. Values: `"unavailable"`, `"input_required"`, `"cannot_calculate"`, `"requires_checkout_context"`. `outcome`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1outcome). |
| `recommended_action` | Optional | string or null | What the merchant can do to get an option. Values: `"review_configuration"`, `"provide_input"`, `"create_checkout"`, `"retry"`. `recommended_action`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1recommended_action). |
| `retryable` | Optional | boolean or null | Whether trying again later can succeed. `retryable`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1retryable). |
| `scope` | Optional | string or null | What the diagnostic is about. Values: `"method"`. `scope`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1scope). |
| `summary` | Optional | string or null | Plain-language explanation for the merchant. `summary`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1summary). |

### DeliveryMerchantDiagnosticPreviousAttributes.code

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.code](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1code).

### DeliveryMerchantDiagnosticPreviousAttributes.delivery_method_id

### DeliveryMerchantDiagnosticPreviousAttributes.delivery_method_id variant 1

anyOf variant 1: ID of the method that was evaluated. Omitted when the diagnostic is about a Location..

- Value shape: string. ID of the method that was evaluated. Omitted when the diagnostic is about a Location. 

### DeliveryMerchantDiagnosticPreviousAttributes.delivery_method_id variant 2

anyOf variant 2.

- Value shape: null. ID of the method that was evaluated. Omitted when the diagnostic is about a Location. 

### DeliveryMerchantDiagnosticPreviousAttributes.delivery_method_revision_id

### DeliveryMerchantDiagnosticPreviousAttributes.delivery_method_revision_id variant 1

anyOf variant 1: ID of the method revision that was evaluated. Omitted when the diagnostic is about a Location..

- Value shape: string. ID of the method revision that was evaluated. Omitted when the diagnostic is about a Location. 

### DeliveryMerchantDiagnosticPreviousAttributes.delivery_method_revision_id variant 2

anyOf variant 2.

- Value shape: null. ID of the method revision that was evaluated. Omitted when the diagnostic is about a Location. 

### DeliveryMerchantDiagnosticPreviousAttributes.diagnostic_id

### DeliveryMerchantDiagnosticPreviousAttributes.diagnostic_id variant 1

anyOf variant 1: ID to quote when you ask Flint about this diagnostic..

- Value shape: string. ID to quote when you ask Flint about this diagnostic. 

### DeliveryMerchantDiagnosticPreviousAttributes.diagnostic_id variant 2

anyOf variant 2.

- Value shape: null. ID to quote when you ask Flint about this diagnostic. 

### DeliveryMerchantDiagnosticPreviousAttributes.eligibility_mismatches

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.eligibility_mismatches](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1eligibility_mismatches).

### DeliveryMerchantDiagnosticPreviousAttributes.occurred_at

### DeliveryMerchantDiagnosticPreviousAttributes.occurred_at variant 1

anyOf variant 1: Time Flint recorded this diagnostic..

- Value shape: string. Time Flint recorded this diagnostic. Time Flint recorded this diagnostic. Format: `date-time`. 

### DeliveryMerchantDiagnosticPreviousAttributes.occurred_at variant 2

anyOf variant 2.

- Value shape: null. Time Flint recorded this diagnostic. 

### DeliveryMerchantDiagnosticPreviousAttributes.outcome

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.outcome](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1outcome).

### DeliveryMerchantDiagnosticPreviousAttributes.recommended_action

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.recommended_action](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1recommended_action).

### DeliveryMerchantDiagnosticPreviousAttributes.retryable

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.retryable](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1retryable).

### DeliveryMerchantDiagnosticPreviousAttributes.scope

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.scope](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1scope).

### DeliveryMerchantDiagnosticPreviousAttributes.summary

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.merchant_diagnostics variant 1.[] fields 1.summary](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1merchant_diagnostics-variant-1-fields-1summary).

