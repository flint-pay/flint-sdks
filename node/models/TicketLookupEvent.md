[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## TicketLookupEvent

The event a verified ticket belongs to.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `event_at` | Optional | string | When the event starts. Omitted when no date is set. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `name` | Required | string | The event name. |
| `timezone` | Optional | string | IANA time zone of the event. Omitted when no time zone is set. |

