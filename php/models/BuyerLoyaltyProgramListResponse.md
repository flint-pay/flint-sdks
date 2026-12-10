[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerLoyaltyProgramListResponse

A page of `BuyerLoyaltyProgram` objects.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | Array of [BuyerLoyaltyProgram](../models/BuyerLoyaltyProgram.md#buyerloyaltyprogram) | Resource, collection, or operation result returned by this request. `data[]`: [field definitions](../models/BuyerLoyaltyProgramListResponse.md#buyerloyaltyprogramlistresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `next_page_token` | Optional | string | Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no next page. |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### BuyerLoyaltyProgramListResponse.data[]

The merchant environment's rules and settings for earning and redeeming points.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Required | string | When the resource was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `earning_rules` | Required | Array of Alternative shapes (see declared variants) | Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: `20`. `earning_rules[]`: [declared alternatives](../models/BuyerLoyaltyProgramListResponse.md#buyerloyaltyprogramlistresponsedataearning_rules). |
| `loyalty_program_id` | Required | string | The program's Flint ID. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. |
| `name` | Required | string | Name of the program shown to buyers. minLength: `1`. maxLength: `255`. |
| `points_name` | Required | [LoyaltyPointsName](../models/LoyaltyPointsName.md#loyaltypointsname) | The singular and plural names of the program's points. The singular and plural names buyers see for program points. |
| `status` | Required | string | Whether the program is active or paused. Paused programs have status inactive. Values: `"active"`, `"inactive"`. |
| `updated_at` | Required | string | When the resource last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

### BuyerLoyaltyProgramListResponse.data[].earning_rules[]

The earning rule details visible to buyers.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `item_rules` | Conditional | Varies by condition | `item_rules`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1item_rules), [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-3item_rules). |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [LoyaltyEarningSchedule](../models/LoyaltyEarningSchedule.md#loyaltyearningschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rulesschedule). |
| `spend_money` | Conditional | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/LoyaltyProgramEarningRulesItemSpendSpendMoney.md#loyaltyprogramearningrulesitemspendspendmoney). |
| `type` | Required | string | Selects how the rule earns points. |

### BuyerLoyaltyProgramListResponse.data[].earning_rules[] variant 1: `type` = `"spend"`

oneOf with type: "spend": The `spend` variant of `BuyerLoyaltyEarningRule`..

- Required: `item_rules`, `spend_money`.
- Constraints for `item_rules`: Alternative shapes (see declared variants) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.
- Constraints for `type`: Values: `"spend"`.

### BuyerLoyaltyProgramListResponse.data[].earning_rules[] variant 2: `type` = `"order"`

oneOf with type: "order": The `order` variant of `BuyerLoyaltyEarningRule`..

- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### BuyerLoyaltyProgramListResponse.data[].earning_rules[] variant 3: `type` = `"item"`

oneOf with type: "item": The `item` variant of `BuyerLoyaltyEarningRule`..

- Required: `item_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: Alternative shapes (see declared variants). Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
- Constraints for `type`: Values: `"item"`.

### BuyerLoyaltyProgramListResponse.data[].earning_rules[] variant 4: `type` = `"enrollment"`

oneOf with type: "enrollment": The `enrollment` variant of `BuyerLoyaltyEarningRule`..

- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### BuyerLoyaltyProgramListResponse.data[].earning_rules[] variant 1.item_rules

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 1.item_rules](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-1item_rules).

### BuyerLoyaltyProgramListResponse.data[].earning_rules[].schedule

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[].schedule](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rulesschedule).

### BuyerLoyaltyProgramListResponse.data[].earning_rules[] variant 1.spend_money

Field definitions: [LoyaltyProgramEarningRulesItemSpendSpendMoney](../models/LoyaltyProgramEarningRulesItemSpendSpendMoney.md#loyaltyprogramearningrulesitemspendspendmoney).

### BuyerLoyaltyProgramListResponse.data[].earning_rules[] variant 3.item_rules

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[] variant 3.item_rules](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules-variant-3item_rules).

### BuyerLoyaltyProgramListResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

