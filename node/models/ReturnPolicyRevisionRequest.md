[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnPolicyRevisionRequest

The rules for a return policy revision: scope, eligibility, return window, approval and resolution modes, shipping, and restocking fee.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allowed_resolution_types` | Conditional | Array of string | Resolution types a request can use under this policy. A value can't repeat. Items values: `"refund"`, `"exchange"`, `"replacement"`, `"no_monetary_action"`, `"store_credit"`. |
| `approval_mode` | Conditional | string | Whether Flint approves eligible lines automatically or waits for merchant review. Required for `eligible` and `review_required`. If omitted on an `ineligible` revision, Flint stores `manual`. Values: `"automatic"`, `"manual"`. |
| `automatic_resolution_type` | Optional | string | Outcome Flint creates and confirms itself when `resolution_selection_mode` is `policy_default`. Must be one of `allowed_resolution_types`. Values: `"refund"`, `"store_credit"`, `"no_monetary_action"`. |
| `completion_mode` | Conditional | string | Whether Flint completes a Return judged under this policy when its last completion blocker clears (`automatic`) or waits for you (`manual`). Values: `"manual"`, `"automatic"`. |
| `eligibility_result` | Required | string | Whether merchandise matching this scope may be returned. An ineligible revision commits no resolution behavior: allowed_resolution_types, resolution_mode, release_timing, and completion_mode must all be omitted. Eligible and review_required revisions require allowed_resolution_types, resolution_mode, and completion_mode. What the policy decides for items it covers. Whether merchandise matching this scope may be returned. An ineligible revision commits no resolution behavior: allowed_resolution_types, resolution_mode, release_timing, and completion_mode must all be omitted. Eligible and review_required revisions require allowed_resolution_types, resolution_mode, and completion_mode. What the policy decides for items it covers. Values: `"eligible"`, `"ineligible"`, `"review_required"`. |
| `ineligibility_reason` | Conditional | string | Why the policy refuses returns. Set only when `eligibility_result` is `ineligible`. Values: `"final_sale"`, `"product_excluded"`, `"category_excluded"`, `"market_restricted"`, `"channel_restricted"`, `"outside_return_window"`, `"other"`. |
| `is_inspection_required` | Optional | boolean | Whether returned merchandise must be inspected. Leave out when no merchandise has to come back. |
| `is_merchandise_return_required` | Conditional | boolean | Whether the buyer has to send the merchandise back. Required for `eligible` and `review_required`. On an `ineligible` revision, omit this field or set it to `false`. |
| `priority` | Required | integer | Which policy wins when several cover an item: the highest priority applies. Zero or higher. Format: `int32`. minimum: `0`. |
| `receipt_disposition_mode` | Optional | string | Controls verified merchandise after receipt. automatic creates a disposition at the receiving location with reason inspection_result: sellable without inspection; after an accepted inspection, new and unopened map to sellable, opened, used, incomplete, and undetermined map to quality_control, and damaged and defective map to damaged. Successful tracked dispositions also create an inventory receipt and movement. Untracked merchandise has no inventory effect. If the inventory item is unmapped, the observation is recorded and the generated disposition is failed with failure_code inventory_item_unmapped. Cancel it or create a replacement; retry is unavailable. manual leaves inventory unchanged until an explicit disposition succeeds. When omitted, the value defaults to automatic. Default: `"automatic"`. Values: `"automatic"`, `"manual"`. |
| `receiving_location_id` | Conditional | string | ID of the Location buyers send merchandise to. Required on `eligible` and `review_required` revisions when `is_merchandise_return_required` is `true`. Omit on an `ineligible` revision. A Location sent with a revision must exist. When the policy is active, that Location must also be active and have a postal address. minLength: `1`. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. |
| `release_timing` | Optional | string | Required whenever allowed_resolution_types contains refund or store_credit. For other types, an omitted timing defaults to after_inspection when merchandise and inspection are required, after_receipt when merchandise is required without inspection, or after_approval when merchandise is not required. after_handoff and after_receipt require is_merchandise_return_required, and after_inspection also requires is_inspection_required. Applies to every resolution type, including exchanges and replacements. manual is held until a merchant calls POST /v1/return-resolutions/{id}/release. Values: `"after_approval"`, `"after_handoff"`, `"after_receipt"`, `"after_inspection"`, `"manual"`. |
| `resolution_mode` | Conditional | string | Whether Flint creates the buyer's outcome itself (`automatic`) or leaves it to you (`manual`). Values: `"automatic"`, `"manual"`. |
| `resolution_selection_mode` | Conditional | string | Who picks an automatic outcome. Values: `"policy_default"`, `"buyer_requested"`. |
| `restocking_fee` | Optional | [ReturnRestockingFeePolicy](../models/ReturnRestockingFeePolicy.md#returnrestockingfeepolicy) | Fee proposed for each eligible line. Omitted when no fee was supplied. On an ineligible revision, the fee is stored but ignored; its percent must still be from 1 through 100 with at most four decimal places. A restocking fee in a return policy, charged as a flat amount or a percent. `restocking_fee`: [field definitions](../models/ReturnPolicyRevisionInputIneligible.md#returnpolicyrevisioninputineligiblerestocking_fee). |
| `return_shipping` | Optional | [ReturnShippingPolicy](../models/ReturnShippingPolicy.md#returnshippingpolicy) | Who pays for shipping the goods back. Who pays for return shipping in a return policy: the merchant or the buyer. `return_shipping`: [field definitions](../models/ReturnPolicyRevisionInputIneligible.md#returnpolicyrevisioninputineligiblereturn_shipping). |
| `return_window` | Optional | [ReturnWindow](../models/ReturnWindow.md#returnwindow) | How long after its starting event a line can be returned. Leave out for no deadline. How long after an event, such as fulfillment or delivery, an order can be returned under a return policy. `return_window`: [field definitions](../models/ReturnPolicyRevisionInputIneligible.md#returnpolicyrevisioninputineligiblereturn_window). |
| `scope` | Required | [ReturnPolicyScope](../models/ReturnPolicyScope.md#returnpolicyscope) | Which items the policy covers. The products, variants, categories, channels, or locations a return policy revision applies to, or all of them. `scope`: [declared alternatives](../models/ReturnPolicyRevisionInputIneligible.md#returnpolicyrevisioninputineligiblescope). |

### ReturnPolicyRevisionRequest variant 1: `eligibility_result` = `"ineligible"`, `is_merchandise_return_required` = `false`

oneOf with eligibility_result: "ineligible": The `ineligible` variant of `ReturnPolicyRevisionInput`..

- Condition: not (at least one(present(`allowed_resolution_types`); present(`resolution_mode`); present(`release_timing`); present(`completion_mode`); present(`receiving_location_id`))).
- Required: `ineligibility_reason`.
- Optional: `allowed_resolution_types`, `approval_mode`, `completion_mode`, `is_merchandise_return_required`, `receiving_location_id`, `resolution_mode`, `resolution_selection_mode`.
- Constraints for `eligibility_result`: Values: `"ineligible"`.
- Constraints for `is_merchandise_return_required`: Omit this field or set it to `false`. Values: `false`.

### ReturnPolicyRevisionRequest variant 2: `resolution_mode` = `"manual"`

oneOf with eligibility_result: "eligible" | "review_required": The `eligible` variant of `ReturnPolicyRevisionInput`. The `review_required` variant of `ReturnPolicyRevisionInput`.; anyOf group 1 variant 1.

- Condition: not (at least one(present(`ineligibility_reason`))).
- Condition: not (at least one(present(`resolution_selection_mode`); present(`automatic_resolution_type`))).
- Required: `allowed_resolution_types`, `approval_mode`, `completion_mode`, `is_merchandise_return_required`, `resolution_mode`.
- Optional: `ineligibility_reason`, `receiving_location_id`, `resolution_selection_mode`.
- Constraints for `eligibility_result`: Values: `"eligible"`, `"review_required"`.
- Constraints for `resolution_mode`: Values: `"manual"`.

### ReturnPolicyRevisionRequest variant 3: `resolution_mode` = `"automatic"`

oneOf with eligibility_result: "eligible" | "review_required": The `eligible` variant of `ReturnPolicyRevisionInput`. The `review_required` variant of `ReturnPolicyRevisionInput`.; anyOf group 1 variant 2.

- Condition: not (at least one(present(`ineligibility_reason`))).
- Required: `allowed_resolution_types`, `approval_mode`, `completion_mode`, `is_merchandise_return_required`, `resolution_mode`, `resolution_selection_mode`.
- Optional: `ineligibility_reason`, `receiving_location_id`.
- Constraints for `eligibility_result`: Values: `"eligible"`, `"review_required"`.
- Constraints for `resolution_mode`: Values: `"automatic"`.

### ReturnPolicyRevisionRequest variant 4: `is_merchandise_return_required` = `false`

oneOf with eligibility_result: "eligible" | "review_required": The `eligible` variant of `ReturnPolicyRevisionInput`. The `review_required` variant of `ReturnPolicyRevisionInput`.; anyOf group 2 variant 1.

- Condition: not (at least one(present(`ineligibility_reason`))).
- Required: `allowed_resolution_types`, `approval_mode`, `completion_mode`, `is_merchandise_return_required`, `resolution_mode`.
- Optional: `ineligibility_reason`, `receiving_location_id`, `resolution_selection_mode`.
- Constraints for `eligibility_result`: Values: `"eligible"`, `"review_required"`.
- Constraints for `is_merchandise_return_required`: Whether the buyer has to send the merchandise back. When `false`, the buyer keeps it and the Return settles the money. Values: `false`.

### ReturnPolicyRevisionRequest variant 5: `is_merchandise_return_required` = `true`

oneOf with eligibility_result: "eligible" | "review_required": The `eligible` variant of `ReturnPolicyRevisionInput`. The `review_required` variant of `ReturnPolicyRevisionInput`.; anyOf group 2 variant 2.

- Condition: not (at least one(present(`ineligibility_reason`))).
- Required: `allowed_resolution_types`, `approval_mode`, `completion_mode`, `is_merchandise_return_required`, `receiving_location_id`, `resolution_mode`.
- Optional: `ineligibility_reason`, `resolution_selection_mode`.
- Constraints for `eligibility_result`: Values: `"eligible"`, `"review_required"`.
- Constraints for `is_merchandise_return_required`: Whether the buyer has to send the merchandise back. When `false`, the buyer keeps it and the Return settles the money. Values: `true`.

### ReturnPolicyRevisionRequest.restocking_fee

Field definitions: [ReturnPolicyRevisionInputIneligible.restocking_fee](../models/ReturnPolicyRevisionInputIneligible.md#returnpolicyrevisioninputineligiblerestocking_fee).

### ReturnPolicyRevisionRequest.return_shipping

Field definitions: [ReturnPolicyRevisionInputIneligible.return_shipping](../models/ReturnPolicyRevisionInputIneligible.md#returnpolicyrevisioninputineligiblereturn_shipping).

### ReturnPolicyRevisionRequest.return_window

Field definitions: [ReturnPolicyRevisionInputIneligible.return_window](../models/ReturnPolicyRevisionInputIneligible.md#returnpolicyrevisioninputineligiblereturn_window).

### ReturnPolicyRevisionRequest.scope

Declared alternatives: [ReturnPolicyRevisionInputIneligible.scope](../models/ReturnPolicyRevisionInputIneligible.md#returnpolicyrevisioninputineligiblescope).

