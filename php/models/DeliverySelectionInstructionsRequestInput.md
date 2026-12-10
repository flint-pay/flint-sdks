[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## DeliverySelectionInstructionsRequestInput

Buyer input for a selected delivery option: a `delivery_window_id` where the option uses delivery windows, and optional `instructions`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `delivery_window_id` | Optional | string | ID from the option's offered_windows. Required when window_selection is offered; omit it otherwise. minLength: `1`. Example: `"fwin_f3539d59e7d8e9ea803c681d0d155ecdce9de54aa27b90aec630cae8f086b31d"`. |
| `instructions` | Optional | string | Buyer instructions for the selected option, without leading or trailing whitespace or Unicode bidirectional embedding, override, or isolate characters. Send this field only when buyer_instructions.enabled is true. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. minLength: `1`. maxLength: `2000`. |

