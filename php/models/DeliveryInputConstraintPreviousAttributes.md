[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## DeliveryInputConstraintPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allowed_values` | Optional | Array of string or null | Values the input must be one of. `allowed_values`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1allowed_values). |
| `earliest_at` | Optional | string or null | Earliest time the input can name. `earliest_at`: [declared alternatives](../models/DeliveryInputConstraintPreviousAttributes.md#deliveryinputconstraintpreviousattributesearliest_at). |
| `format` | Optional | string or null | Format the input must follow. `format`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1format). |
| `latest_at` | Optional | string or null | Latest time the input can name. `latest_at`: [declared alternatives](../models/DeliveryInputConstraintPreviousAttributes.md#deliveryinputconstraintpreviousattributeslatest_at). |
| `maximum_length` | Optional | integer or null | Most characters the input can have. `maximum_length`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1maximum_length). |
| `minimum_length` | Optional | integer or null | Fewest characters the input can have. `minimum_length`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1minimum_length). |
| `offered_windows` | Optional | Array of [DeliveryWindowResourcePreviousAttributes](../models/DeliveryWindowResourcePreviousAttributes.md#deliverywindowresourcepreviousattributes) or null | Delivery windows the buyer can choose from. `offered_windows`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1offered_windows). |
| `supported_countries` | Optional | Array of string or null | Sorted ISO 3166-1 alpha-2 countries the delivery methods can serve, derived from eligibility and rate-table conditions. Only methods that need this address contribute countries. Alternative methods are unioned within each choice group; intersect across groups and intersect with order.tax.supported_countries when the order includes it. A listed country may still require state, postal code, or other eligibility input. Excludes CU, IR, KP, and SY; sanctioned regions within UA and RU are excluded when address data identifies them. `supported_countries`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1supported_countries). |
| `type` | Optional | string or null | Kind of input the requirement asks for. Values: `"string"`, `"address_field"`, `"email"`, `"phone"`, `"time_window"`, `"coordinate"`, `"caller_supplied_rate"`. `type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1type). |

### DeliveryInputConstraintPreviousAttributes.allowed_values

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.allowed_values](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1allowed_values).

### DeliveryInputConstraintPreviousAttributes.earliest_at

### DeliveryInputConstraintPreviousAttributes.earliest_at variant 1

anyOf variant 1: Earliest time the input can name..

- Value shape: string. Earliest time the input can name. Earliest time the input can name. Format: `date-time`. 

### DeliveryInputConstraintPreviousAttributes.earliest_at variant 2

anyOf variant 2.

- Value shape: null. Earliest time the input can name. 

### DeliveryInputConstraintPreviousAttributes.format

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.format](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1format).

### DeliveryInputConstraintPreviousAttributes.latest_at

### DeliveryInputConstraintPreviousAttributes.latest_at variant 1

anyOf variant 1: Latest time the input can name..

- Value shape: string. Latest time the input can name. Latest time the input can name. Format: `date-time`. 

### DeliveryInputConstraintPreviousAttributes.latest_at variant 2

anyOf variant 2.

- Value shape: null. Latest time the input can name. 

### DeliveryInputConstraintPreviousAttributes.maximum_length

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.maximum_length](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1maximum_length).

### DeliveryInputConstraintPreviousAttributes.minimum_length

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.minimum_length](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1minimum_length).

### DeliveryInputConstraintPreviousAttributes.offered_windows

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.offered_windows](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1offered_windows).

### DeliveryInputConstraintPreviousAttributes.supported_countries

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.supported_countries](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1supported_countries).

### DeliveryInputConstraintPreviousAttributes.type

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.delivery variant 1.choice_groups variant 1.[] fields 1.candidate_outcomes variant 1.{} fields 1.input_requirements variant 1.[] fields 1.constraint variant 1.type](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesdelivery-variant-1choice_groups-variant-1-fields-1candidate_outcomes-variant-1-fields-1input_requirements-variant-1-fields-1constraint-variant-1type).

