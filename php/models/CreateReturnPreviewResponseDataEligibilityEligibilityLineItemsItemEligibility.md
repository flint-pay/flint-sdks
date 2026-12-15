[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibility

How the policy judged this line.

Whether a return line is eligible under policy, with the eligible quantity, allowed resolution types, and any policy adjustments.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allowed_resolution_types` | Required | Array of string | Resolution types the policy allows for this line. Items values: `"refund"`, `"exchange"`, `"replacement"`, `"no_monetary_action"`, `"store_credit"`. |
| `decision_proposal` | Optional | [CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibilityDecisionProposal](../models/CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibilityDecisionProposal.md#createreturnpreviewresponsedataeligibilityeligibilitylineitemsitemeligibilitydecisionproposal) | Terms the policy proposes if the line is approved. Absent when the policy can't propose any. The pinned policy decision recomputed for based_on_quantity. A decide with only approved_quantity commits these values. Policy automatic resolution selects the policy automatic_resolution_type for policy_default or the line's requested_resolution_type for buyer_requested. When buyer_requested has no requested_resolution_type, the proposal still exists without automatic_resolution_type, so resolution is manual. Manual policy resolution also has no automatic_resolution_type. An unset release_timing is filled with after_inspection when merchandise and inspection are required, after_receipt when merchandise is required without inspection, or after_approval when no merchandise is required. `decision_proposal`: [field definitions](../models/CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibility.md#createreturnpreviewresponsedataeligibilityeligibilitylineitemsitemeligibilitydecision_proposal). |
| `eligible_quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Format: `int64`. |
| `evaluated_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. |
| `expires_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. |
| `ineligibility_reason` | Optional | string | The matched policy's declared exclusion reason. Present exactly when reason is policy_ineligible. Values: `"final_sale"`, `"product_excluded"`, `"category_excluded"`, `"market_restricted"`, `"channel_restricted"`, `"outside_return_window"`, `"other"`. |
| `policy_adjustment_proposals` | Required | Array of ([CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibilityPolicyAdjustmentProposalsItem](../models/CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibilityPolicyAdjustmentProposalsItem.md#createreturnpreviewresponsedataeligibilityeligibilitylineitemsitemeligibilitypolicyadjustmentproposalsitem) and [ReturnPolicyAdjustmentProposal](../models/ReturnPolicyAdjustmentProposal.md#returnpolicyadjustmentproposal)) | Fees or credits the policy proposes for this line, to add to a resolution as adjustments. |
| `reason` | Required | string | Why the line got this result. Values: [9 declared values](#createreturnpreviewresponsedataeligibilityeligibilitylineitemsitemeligibility-reason-values). |
| `reason_message` | Required | string | Explanation of `reason`. |
| `return_policy_id` | Optional | string | ID of the policy that judged the line. Absent when none matched. |
| `return_policy_revision_id` | Optional | string | ID of the policy revision that judged the line. Absent when none matched. |
| `return_shipping_payer` | Required | (string or null) or null | Values: `"merchant"`, `"buyer"`, `null`. `return_shipping_payer`: [declared alternatives](../models/BuyerReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibility.md#buyerreturnpreviewresponsedataeligibilityeligibilitylineitemsitemeligibilityreturn_shipping_payer). |
| `status` | Required | string | Whether the policy lets the buyer return this. `review_required` means the merchant decides. Values: `"eligible"`, `"ineligible"`, `"review_required"`. |
| `unavailable_resolution_types` | Optional | Array of ([CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibilityUnavailableResolutionTypesItem](../models/CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibilityUnavailableResolutionTypesItem.md#createreturnpreviewresponsedataeligibilityeligibilitylineitemsitemeligibilityunavailableresolutiontypesitem) and [ReturnResolutionUnavailability](../models/ReturnResolutionUnavailability.md#returnresolutionunavailability)) | Resolutions the original order's current payments cannot fund, regardless of return policy. Computed on a merchant Return detail or line read. Empty when payments allow every resolution type. |

#### CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibility reason values

- `"eligible_under_policy"`
- `"manual_review_required"`
- `"return_window_expired"`
- `"quantity_unavailable"`
- `"policy_ineligible"`
- `"resolution_not_allowed"`
- `"reason_not_allowed"`
- `"policy_conflict"`
- `"no_matching_policy"`

### CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibility.decision_proposal

Terms the policy proposes if the line is approved. Absent when the policy can't propose any. The pinned policy decision recomputed for based_on_quantity. A decide with only approved_quantity commits these values. Policy automatic resolution selects the policy automatic_resolution_type for policy_default or the line's requested_resolution_type for buyer_requested. When buyer_requested has no requested_resolution_type, the proposal still exists without automatic_resolution_type, so resolution is manual. Manual policy resolution also has no automatic_resolution_type. An unset release_timing is filled with after_inspection when merchandise and inspection are required, after_receipt when merchandise is required without inspection, or after_approval when no merchandise is required.

Field definitions: [shared fields](ReturnLineItemDecisionProposalInput.md#returnlineitemdecisionproposalinput).

### CreateReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibility.return_shipping_payer

Declared alternatives: [BuyerReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibility.return_shipping_payer](../models/BuyerReturnPreviewResponseDataEligibilityEligibilityLineItemsItemEligibility.md#buyerreturnpreviewresponsedataeligibilityeligibilitylineitemsitemeligibilityreturn_shipping_payer).

