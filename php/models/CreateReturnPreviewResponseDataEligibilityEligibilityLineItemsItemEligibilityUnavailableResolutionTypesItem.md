[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibilityUnavailableResolutionTypesItem

One resolution type the order's current payments rule out.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `reason` | Required | string | Why the order cannot fund this resolution type. Values: `"refund_unavailable"`, `"payment_disputed"`, `"bank_debit_returned"`, `"store_credit_unavailable"`. |
| `resolution_type` | Required | string | The resolution type the order cannot fund. Values: `"refund"`, `"store_credit"`. |

