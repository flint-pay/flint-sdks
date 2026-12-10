[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## TicketedEventPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location` | Optional | string or null | Where the event takes place. `location`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1location). |
| `name` | Optional | string or null | Event name when the order was placed. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1name). |
| `starts_at` | Optional | string or null | When the event starts. RFC 3339 timestamp. `starts_at`: [declared alternatives](../models/TicketedEventPreviousAttributes.md#ticketedeventpreviousattributesstarts_at). |
| `ticket_numbers` | Optional | Array of string or null | Ticket numbers issued for this order. Empty while ticket_status is pending. `ticket_numbers`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1ticket_numbers). |
| `ticket_status` | Optional | string or null | Whether the order's tickets are issued. Values: `"pending"`, `"issued"`, `"voided"`. `ticket_status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1ticket_status). |
| `timezone` | Optional | string or null | IANA time zone Flint shows the event in. `timezone`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1timezone). |

### TicketedEventPreviousAttributes.location

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.location](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1location).

### TicketedEventPreviousAttributes.name

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.name](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1name).

### TicketedEventPreviousAttributes.starts_at

### TicketedEventPreviousAttributes.starts_at variant 1

anyOf variant 1: When the event starts. RFC 3339 timestamp..

- Value shape: string. When the event starts. RFC 3339 timestamp. When the event starts. RFC 3339 timestamp. Format: `date-time`. 

### TicketedEventPreviousAttributes.starts_at variant 2

anyOf variant 2.

- Value shape: null. When the event starts. RFC 3339 timestamp. 

### TicketedEventPreviousAttributes.ticket_numbers

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.ticket_numbers](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1ticket_numbers).

### TicketedEventPreviousAttributes.ticket_status

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.ticket_status](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1ticket_status).

### TicketedEventPreviousAttributes.timezone

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.ticketed_event variant 1.timezone](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesticketed_event-variant-1timezone).

