[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ResponseWarning

A non-blocking condition reported with a response. The `code` identifies the condition and `severity` says how urgent it is.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `capability` | Optional | string | Merchant capability for merchant_onboarding_deadline, merchant_capability_pending, or merchant_capability_inactive. Allowed for `merchant_onboarding_deadline`, `merchant_capability_pending`, `merchant_capability_inactive` warnings. Values: [9 declared values](CapabilityReadiness.md#capabilityreadiness-capability-values). |
| `code` | Required | string | Warning code. Clients must accept values added in future releases. Values: [16 declared values](#responsewarning-code-values). |
| `due_at` | Optional | string | Time by which the merchant must submit onboarding requirements, as an RFC 3339 UTC timestamp. Present only for merchant_onboarding_deadline or merchant_onboarding_past_due when a submission deadline is set. Allowed for `merchant_onboarding_past_due`, `merchant_onboarding_deadline` warnings. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `message` | Required | string | Description of the non-blocking condition. |
| `next_actions` | Optional | Array of [NextAction](../models/NextAction.md#nextaction) | Suggested actions for addressing the warning. Allowed for `merchant_onboarding_past_due`, `merchant_onboarding_deadline`, `merchant_capability_pending`, `merchant_capability_inactive`, `payout_settings_reconciling`, `delivery_requote_required` warnings. |
| `observed_at` | Optional | string | Last synchronization time for merchant_onboarding_past_due, merchant_onboarding_deadline, merchant_capability_pending, or merchant_capability_inactive, when available. Allowed for `merchant_onboarding_past_due`, `merchant_onboarding_deadline`, `merchant_capability_pending`, `merchant_capability_inactive` warnings. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `param` | Optional | string | Request field that triggered the warning, such as custom_fields[1].label. Allowed for `custom_field_sensitive_prompt` warnings. |
| `previous_stage` | Optional | string | Previous risk rule evaluation stage for rule_evaluation_stage_changed. Allowed for `rule_evaluation_stage_changed` warnings. Values: `"pre_authorization"`, `"post_authorization"`. |
| `promotion_code` | Optional | string | Promotion code that was accepted but did not apply, on a promotion_declined warning, or the code of a removed promotion discount, on a promotion_removed warning. Allowed for `promotion_declined`, `promotion_removed` warnings. |
| `reason` | Optional | string | Stable Flint reason code. On a promotion_declined or promotion_removed warning this is the promotion decline reason (for example superseded_by_better_offer); an unrecognized value falls back to not_eligible. See the Promotions reference for the full list. Allowed for `promotion_declined`, `promotion_removed` warnings. Values: [24 declared values](PromotionCandidate.md#promotioncandidate-promotion_decline_reason-values). |
| `resets_at` | Optional | string | End of the original order reservation's usage period, at the start of a New York calendar month, as an RFC 3339 UTC timestamp. Replays preserve this original reset time. Allowed for `external_paid_orders_over_allowance` warnings. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `resource_id` | Optional | string | Resource ID, paired with resource_type when the warning identifies a resource. Allowed for `custom_field_sensitive_prompt`, `billing_interval_options_same_price`, `merchant_onboarding_past_due`, `merchant_onboarding_deadline`, `merchant_capability_pending`, `merchant_capability_inactive`, `payout_settings_reconciling`, `promotion_declined`, `promotion_removed`, `delivery_requote_required`, `ach_transaction_purpose_unresolved`, `automatic_tax_origin_unsupported`, `risk_rule_limit_reached`, `rule_evaluation_stage_changed`, `external_paid_orders_over_allowance`, `replacement_codes_unavailable` warnings. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `resource_type` | Optional | string | Type of the resource identified by resource_id. Allowed for `custom_field_sensitive_prompt`, `billing_interval_options_same_price`, `merchant_onboarding_past_due`, `merchant_onboarding_deadline`, `merchant_capability_pending`, `merchant_capability_inactive`, `payout_settings_reconciling`, `promotion_declined`, `promotion_removed`, `delivery_requote_required`, `ach_transaction_purpose_unresolved`, `automatic_tax_origin_unsupported`, `risk_rule_limit_reached`, `rule_evaluation_stage_changed`, `external_paid_orders_over_allowance`, `replacement_codes_unavailable` warnings. Example: `"order"`. Values: [164 declared values](APIKey.md#apikeycreated_by-resource_type-values). |
| `severity` | Required | string | Warning severity. Values: `"warning"`, `"critical"`. |
| `stage` | Optional | string | New risk rule evaluation stage for rule_evaluation_stage_changed. Allowed for `rule_evaluation_stage_changed` warnings. Values: `"pre_authorization"`, `"post_authorization"`. |
| `would_have_applied_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Discount amount this promotion would have applied had it won, on a promotion_declined warning, or the amount a removed promotion discount applied before removal, on a promotion_removed warning. Allowed for `promotion_declined`, `promotion_removed` warnings. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `would_have_applied_money`: [field definitions](../models/ResponseWarning.md#responsewarningwould_have_applied_money). |

#### ResponseWarning code values

- `"custom_field_sensitive_prompt"`
- `"billing_interval_options_same_price"`
- `"merchant_onboarding_past_due"`
- `"merchant_onboarding_deadline"`
- `"merchant_capability_pending"`
- `"merchant_capability_inactive"`
- `"payout_settings_reconciling"`
- `"promotion_declined"`
- `"promotion_removed"`
- `"delivery_requote_required"`
- `"ach_transaction_purpose_unresolved"`
- `"automatic_tax_origin_unsupported"`
- `"risk_rule_limit_reached"`
- `"rule_evaluation_stage_changed"`
- `"external_paid_orders_over_allowance"`
- `"replacement_codes_unavailable"`

### ResponseWarning.would_have_applied_money

Discount amount this promotion would have applied had it won, on a promotion_declined warning, or the amount a removed promotion discount applied before removal, on a promotion_removed warning. Allowed for `promotion_declined`, `promotion_removed` warnings. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

