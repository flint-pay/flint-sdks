[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutProblemResourceInput

A problem with a checkout session, such as a stale delivery selection, with its `code`, whether it blocks completion, and remediation.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `blocks_completion` | Required | boolean | Whether the checkout cannot complete until the problem is resolved. |
| `code` | Required | string | Which condition affects the checkout. Values: [7 declared values](#checkoutproblemresourceinput-code-values). |
| `remediation` | Optional | [ErrorRemediationInput](../models/ErrorRemediationInput.md#errorremediationinput) | What the caller can do about the problem, and whether retrying the same request can help. Recovery guidance for an error: whether and how to `retry`, plus next steps and suggested actions. |
| `severity` | Required | string | How serious the problem is. Values: `"error"`. |

#### CheckoutProblemResourceInput code values

- `"delivery_selection_stale"`
- `"delivery_selection_invalid"`
- `"delivery_unreadable"`
- `"payment_in_progress"`
- `"processor_payments_paused"`
- `"payment_account_disconnected"`
- `"out_of_stock"`

