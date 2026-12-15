[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## TicketLookupEvent

The event a verified ticket belongs to.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `event_at` | Optional | string | When the event starts. Omitted when no date is set. Format: `date-time`. |
| `name` | Required | string | The event name. |
| `timezone` | Optional | string | IANA time zone of the event. Omitted when no time zone is set. |

