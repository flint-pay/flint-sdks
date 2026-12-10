[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PromotionSchedulePreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `ends_at` | Optional | string or null | `ends_at`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule-variant-1ends_at), [declared alternatives](../models/PromotionArchivedInstalledMerchantsEvent.md#promotionarchivedinstalledmerchantseventdataprevious_attributesschedule-variant-1ends_at). |
| `starts_at` | Optional | string or null | `starts_at`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule-variant-1starts_at), [declared alternatives](../models/PromotionArchivedInstalledMerchantsEvent.md#promotionarchivedinstalledmerchantseventdataprevious_attributesschedule-variant-1starts_at). |
| `timezone` | Optional | string or null | `timezone`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule-variant-1timezone), [declared alternatives](../models/PromotionArchivedInstalledMerchantsEvent.md#promotionarchivedinstalledmerchantseventdataprevious_attributesschedule-variant-1timezone). |

### PromotionSchedulePreviousAttributes variant 1

anyOf variant 1: Declared schema LoyaltyEarningSchedulePreviousAttributes. .

- Constraints for `ends_at`: Time when the rule stops applying. Omit for no end time.
- Constraints for `starts_at`: Earliest time the rule applies. Omit for no start time.
- Constraints for `timezone`: IANA timezone used for display. The timestamps are absolute.

### PromotionSchedulePreviousAttributes variant 2

anyOf variant 2: Declared schema PromotionSchedulePreviousAttributes. .

- Constraints for `ends_at`: Time after which the promotion can no longer apply, as an absolute RFC3339 timestamp. Omitted when it has no end time.
- Constraints for `starts_at`: Earliest time the promotion can apply, as an absolute RFC3339 timestamp. Omitted when it has no start time.
- Constraints for `timezone`: IANA zone the schedule was entered in, used for display. starts_at and ends_at are absolute timestamps, so this does not change when the promotion starts or ends.

### PromotionSchedulePreviousAttributes variant 1.ends_at

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.schedule variant 1.ends_at](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule-variant-1ends_at).

### PromotionSchedulePreviousAttributes variant 1.starts_at

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.schedule variant 1.starts_at](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule-variant-1starts_at).

### PromotionSchedulePreviousAttributes variant 1.timezone

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.schedule variant 1.timezone](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule-variant-1timezone).

### PromotionSchedulePreviousAttributes variant 2.ends_at

Declared alternatives: [PromotionArchivedInstalledMerchantsEvent.data.previous_attributes.schedule variant 1.ends_at](../models/PromotionArchivedInstalledMerchantsEvent.md#promotionarchivedinstalledmerchantseventdataprevious_attributesschedule-variant-1ends_at).

### PromotionSchedulePreviousAttributes variant 2.starts_at

Declared alternatives: [PromotionArchivedInstalledMerchantsEvent.data.previous_attributes.schedule variant 1.starts_at](../models/PromotionArchivedInstalledMerchantsEvent.md#promotionarchivedinstalledmerchantseventdataprevious_attributesschedule-variant-1starts_at).

### PromotionSchedulePreviousAttributes variant 2.timezone

Declared alternatives: [PromotionArchivedInstalledMerchantsEvent.data.previous_attributes.schedule variant 1.timezone](../models/PromotionArchivedInstalledMerchantsEvent.md#promotionarchivedinstalledmerchantseventdataprevious_attributesschedule-variant-1timezone).

