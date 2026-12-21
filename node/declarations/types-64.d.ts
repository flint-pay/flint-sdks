import type {
    PromotionCombinesWithPatch,
    Promotion,
    PromotionApplicationMethodPreviousAttributes,
    PromotionCodesSummaryPreviousAttributes,
    PromotionCombinesWithPreviousAttributes
} from './types-63.js';
import type { MerchantWebhookEnvelope, MetadataMap } from './types-48.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type { WebhookPromotion } from './types-86.js';
import type { ResponseMeta } from './types-68.js';
import type { MoneyValue, MoneyValuePreviousAttributes, MoneyValueInput } from './types-49.js';
import type { InputValue } from '../runtime.js';
import type { CreatePromotionRequestInput } from './types-14.js';
import type { CategoriesDeleteParams } from './types-6.js';
import type { DisputesAcceptParams } from './types-28.js';
import type { UpdatePromotionRequestInput } from './types-84.js';
import type { TextModifierRequest } from './types-81.js';
import type { PublicCatalogTextModifierRequestInput } from './types-65.js';
/**
 * Which promotion discount classes this promotion can combine with. Omitted classes default to
 * true.
 */
export type PromotionCombinesWithRequestInput = PromotionCombinesWithPatch;
export type PromotionCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookPromotion;
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "promotion.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookPromotion;
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "promotion.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "promotion.created";
});
/**
 * The `promotion.created` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type PromotionCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookPromotion}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `codes`.
     */
    "data"?: {
        /** The resource snapshot, without expansions. Webhooks omit these fields: `codes`. */
        "object": WebhookPromotion;
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "promotion.created". */
    "event_type"?: "promotion.created";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `promotion.created` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type PromotionCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookPromotion}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `codes`.
     */
    "data"?: {
        /** The resource snapshot, without expansions. Webhooks omit these fields: `codes`. */
        "object": WebhookPromotion;
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "promotion.created". */
    "event_type"?: "promotion.created";
});
/** Only one promotion in an exclusivity group continues. See Promotion for the evaluation order. */
export type PromotionExclusivity = {
    /**
     * Exact, case-sensitive group name, 1 to 100 characters after trimming. minLength: 1.
     * maxLength: 100.
     */
    "group": string;
    /**
     * Higher priority wins. Equal priorities favor the larger standalone discount, then the
     * earlier created_at, then the lower promotion_id. Format: int32. Default: 0.
     */
    "priority": number;
};
/**
 * Send only fields to change. Omitted fields keep their stored values. Send priority 0 to reset
 * it. An empty object is invalid. minProperties: 1.
 */
export type PromotionExclusivityPatch = {
    /**
     * Exact, case-sensitive group name, 1 to 100 characters after trimming. minLength: 1.
     * maxLength: 100.
     */
    "group"?: string;
    /**
     * Higher priority wins. Equal priorities favor the larger standalone discount, then the
     * earlier created_at, then the lower promotion_id. Format: int32. Default: 0.
     */
    "priority"?: number;
};
/**
 * Send only fields to change. Omitted fields keep their stored values. Send priority 0 to reset
 * it. An empty object is invalid. minProperties: 1.
 */
export type PromotionExclusivityPatchInput = PromotionExclusivityPatch;
export type PromotionExclusivityPreviousAttributes = {
    /**
     * Exact, case-sensitive group name, 1 to 100 characters after trimming. anyOf[1] (Value):
     * string. Exact, case-sensitive group name, 1 to 100 characters after trimming. minLength: 1.
     * maxLength: 100. anyOf[2] (Value): null.
     */
    "group"?: ((string) | (null));
    /**
     * Higher priority wins. Equal priorities favor the larger standalone discount, then the
     * earlier created_at, then the lower promotion_id. anyOf[1] (Value): integer. Higher priority
     * wins. Equal priorities favor the larger standalone discount, then the earlier created_at,
     * then the lower promotion_id. Format: int32. Default: 0. anyOf[2] (Value): null.
     */
    "priority"?: ((number) | (null));
};
/** Only one promotion in an exclusivity group continues. See Promotion for the evaluation order. */
export type PromotionExclusivityRequest = {
    /**
     * Exact, case-sensitive group name, 1 to 100 characters after trimming. minLength: 1.
     * maxLength: 100.
     */
    "group": string;
    /**
     * Higher priority wins. Equal priorities favor the larger standalone discount, then the
     * earlier created_at, then the lower promotion_id. Format: int32. Default: 0.
     */
    "priority"?: number;
};
/** Only one promotion in an exclusivity group continues. See Promotion for the evaluation order. */
export type PromotionExclusivityRequestInput = PromotionExclusivityRequest;
/** A page of `Promotion` objects. */
export type PromotionListResponse = {
    /**
     * Promotions returned in the requested sort order. [] (Value): {@link Promotion}. Promotion
     * evaluation order: manual discounts stay, do not count toward the cap, and are ignored by
     * combines_with. Frozen subscription-term promotions are admitted first and are exempt from
     * exclusivity, combines_with, and the cap. Candidates include codes being applied, existing
     * promotion discounts, and qualifying automatic promotions. Each exclusivity group keeps its
     * highest-priority member, then the larger standalone discount, earlier created_at, and lower
     * promotion_id. Remaining candidates rank by standalone discount, then earlier created_at and
     * lower promotion_id; each is admitted unless max_promotions_per_order is reached or both
     * promotions do not allow each other's discount class. Admitted promotions price line item
     * first, then order, then service charge. A zero-value promotion is dropped and selection runs
     * again.
     */
    "data": Array<Promotion>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /** Token for the next page. Omitted when there are no more results. */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, useful when contacting support. maxLength: 128. pattern:
     * ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** The `percent_off` variant of `PromotionApplicationMethod`. */
export type PromotionPercentOffMethod = {
    /**
     * How the effect is applied across the matched items or charges. each applies the effect to
     * every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items
     * discounts 30 USD, each capped at the item price), and a percent_off is taken from each item.
     * across applies the effect once to the matched set as a whole: a fixed amount_off is the
     * whole amount one time (10 USD off the group total, not prorated per item), and a percent_off
     * is taken from the combined subtotal. For percent_off the two produce the same total and
     * differ only in how the discount is attributed to individual line items; for amount_off they
     * differ by the number of matched items, so set it deliberately. Defaults to each for
     * line_item and service_charge promotions and across for order promotions.
     * max_discounted_quantity requires each. Value enum: "each", "across".
     */
    "allocation"?: "each" | "across" | (string & {});
    /**
     * What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used
     * by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Value enum:
     * "subtotal_pre_tax", "subtotal_post_tax".
     */
    "calculation_basis"?: "subtotal_pre_tax" | "subtotal_post_tax" | (string & {});
    /**
     * Which line items receive the discount. Required for service_charge promotions, and for
     * line_item promotions whose eligibility_rules include any non-line-item condition (for
     * example order.subtotal or a customer condition). It is optional only when eligibility_rules
     * consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the
     * matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST`
     * with `param` naming this field. A rule group is an object with exactly one nonempty all
     * (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are
     * invalid. Omit the field for no rules, or send null where the field is clearable. Responses
     * list rules before nested groups. Under any, a nested group containing only one rule reads
     * back as that rule. Under all, nested groups keep their boundaries to preserve
     * matched_items.subtotal scope. These deterministic normalizations stabilize after one round
     * trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the
     * same all group, including its nested groups.
     */
    "discounted_item_rules"?: PromotionRuleGroup;
    /**
     * Maximum number of matched units that receive the discount. Only valid when type is
     * percent_off, and requires allocation each. Sending it with amount_off or buy_x_get_y returns
     * `400 INVALID_REQUEST` naming this field. Whole-number quantity; fractional quantities are
     * not supported. Flint discounts the first matched units in line-item order (the order items
     * were added), not the cheapest. Format: int32. minimum: 1.
     */
    "max_discounted_quantity"?: number;
    /** Percentage to discount, from 1 to 100. minimum: 1. maximum: 100. multipleOf: 0.0001. */
    "percent_off": number;
    /**
     * Optional recurrence for subscription payments: once applies to the first charged payment,
     * repeating applies for period_count charged payments, and forever applies to every payment.
     * One-time orders apply the promotion once. How often a promotion's discount repeats on a
     * subscription: once, for a number of charged payments, or forever.
     */
    "recurrence"?: PromotionRecurrence;
    /**
     * Selects the percent_off discount effect and its allowed fields. Value enum: "percent_off".
     */
    "type": "percent_off" | (string & {});
};
export type PromotionPercentOffMethodPreviousAttributes = {
    /**
     * How the effect is applied across the matched items or charges. each applies the effect to
     * every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items
     * discounts 30 USD, each capped at the item price), and a percent_off is taken from each item.
     * across applies the effect once to the matched set as a whole: a fixed amount_off is the
     * whole amount one time (10 USD off the group total, not prorated per item), and a percent_off
     * is taken from the combined subtotal. For percent_off the two produce the same total and
     * differ only in how the discount is attributed to individual line items; for amount_off they
     * differ by the number of matched items, so set it deliberately. Defaults to each for
     * line_item and service_charge promotions and across for order promotions.
     * max_discounted_quantity requires each. Value enum: "each", "across". anyOf[1] (Value):
     * string. How the effect is applied across the matched items or charges. each applies the
     * effect to every matched item independently: a fixed amount_off is charged per item (10 USD
     * off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken
     * from each item. across applies the effect once to the matched set as a whole: a fixed
     * amount_off is the whole amount one time (10 USD off the group total, not prorated per item),
     * and a percent_off is taken from the combined subtotal. For percent_off the two produce the
     * same total and differ only in how the discount is attributed to individual line items; for
     * amount_off they differ by the number of matched items, so set it deliberately. Defaults to
     * each for line_item and service_charge promotions and across for order promotions.
     * max_discounted_quantity requires each. Value enum: "each", "across". anyOf[2] (Value): null.
     */
    "allocation"?: (("each" | "across" | (string & {})) | (null));
    /**
     * What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used
     * by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Value enum:
     * "subtotal_pre_tax", "subtotal_post_tax". anyOf[1] (Value): string. What a merchandise
     * discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge
     * promotions; sending it there returns `400 INVALID_REQUEST`. Value enum: "subtotal_pre_tax",
     * "subtotal_post_tax". anyOf[2] (Value): null.
     */
    "calculation_basis"?: (("subtotal_pre_tax" | "subtotal_post_tax" | (string & {})) | (null));
    /**
     * Which line items receive the discount. Required for service_charge promotions, and for
     * line_item promotions whose eligibility_rules include any non-line-item condition (for
     * example order.subtotal or a customer condition). It is optional only when eligibility_rules
     * consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the
     * matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST`
     * with `param` naming this field. anyOf[1] (Value): {@link
     * PromotionRuleGroupPreviousAttributes}. A rule group is an object with exactly one nonempty
     * all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key
     * are invalid. Omit the field for no rules, or send null where the field is clearable.
     * Responses list rules before nested groups. Under any, a nested group containing only one
     * rule reads back as that rule. Under all, nested groups keep their boundaries to preserve
     * matched_items.subtotal scope. These deterministic normalizations stabilize after one round
     * trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the
     * same all group, including its nested groups. anyOf[2] (Value): null.
     */
    "discounted_item_rules"?: ((PromotionRuleGroupPreviousAttributes) | (null) | (unknown));
    /**
     * Maximum number of matched units that receive the discount. Only valid when type is
     * percent_off, and requires allocation each. Sending it with amount_off or buy_x_get_y returns
     * `400 INVALID_REQUEST` naming this field. Whole-number quantity; fractional quantities are
     * not supported. Flint discounts the first matched units in line-item order (the order items
     * were added), not the cheapest. anyOf[1] (Value): integer. Maximum number of matched units
     * that receive the discount. Only valid when type is percent_off, and requires allocation
     * each. Sending it with amount_off or buy_x_get_y returns `400 INVALID_REQUEST` naming this
     * field. Whole-number quantity; fractional quantities are not supported. Flint discounts the
     * first matched units in line-item order (the order items were added), not the cheapest.
     * Format: int32. minimum: 1. anyOf[2] (Value): null.
     */
    "max_discounted_quantity"?: ((number) | (null));
    /**
     * Percentage to discount, from 1 to 100. anyOf[1] (Value): number. Percentage to discount,
     * from 1 to 100. minimum: 1. maximum: 100. multipleOf: 0.0001. anyOf[2] (Value): null.
     */
    "percent_off"?: ((number) | (null));
    /**
     * Optional recurrence for subscription payments: once applies to the first charged payment,
     * repeating applies for period_count charged payments, and forever applies to every payment.
     * One-time orders apply the promotion once. anyOf[1] (Value): {@link
     * PromotionRecurrencePreviousAttributes}. anyOf[2] (Value): null.
     */
    "recurrence"?: ((PromotionRecurrencePreviousAttributes) | (null));
    /**
     * Selects the percent_off discount effect and its allowed fields. Value enum: "percent_off".
     * anyOf[1] (Value): string. Selects the percent_off discount effect and its allowed fields.
     * Value enum: "percent_off". anyOf[2] (Value): null.
     */
    "type"?: (("percent_off" | (string & {})) | (null));
};
/** The `percent_off` variant of `PromotionApplicationMethodInput`. */
export type PromotionPercentOffMethodRequest = {
    /**
     * How the effect is applied across the matched items or charges. each applies the effect to
     * every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items
     * discounts 30 USD, each capped at the item price), and a percent_off is taken from each item.
     * across applies the effect once to the matched set as a whole: a fixed amount_off is the
     * whole amount one time (10 USD off the group total, not prorated per item), and a percent_off
     * is taken from the combined subtotal. For percent_off the two produce the same total and
     * differ only in how the discount is attributed to individual line items; for amount_off they
     * differ by the number of matched items, so set it deliberately. Defaults to each for
     * line_item and service_charge promotions and across for order promotions.
     * max_discounted_quantity requires each. Value enum: "each", "across".
     */
    "allocation"?: "each" | "across" | (string & {});
    /**
     * What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used
     * by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Value enum:
     * "subtotal_pre_tax", "subtotal_post_tax".
     */
    "calculation_basis"?: "subtotal_pre_tax" | "subtotal_post_tax" | (string & {});
    /**
     * Which line items receive the discount. Required for service_charge promotions, and for
     * line_item promotions whose eligibility_rules include any non-line-item condition (for
     * example order.subtotal or a customer condition). It is optional only when eligibility_rules
     * consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the
     * matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST`
     * with `param` naming this field. A rule group is an object with exactly one nonempty all
     * (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are
     * invalid. Omit the field for no rules, or send null where the field is clearable. Responses
     * list rules before nested groups. Under any, a nested group containing only one rule reads
     * back as that rule. Under all, nested groups keep their boundaries to preserve
     * matched_items.subtotal scope. These deterministic normalizations stabilize after one round
     * trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the
     * same all group, including its nested groups.
     */
    "discounted_item_rules"?: PromotionRuleGroupRequest;
    /**
     * Maximum number of matched units that receive the discount. Only valid when type is
     * percent_off, and requires allocation each. Sending it with amount_off or buy_x_get_y returns
     * `400 INVALID_REQUEST` naming this field. Whole-number quantity; fractional quantities are
     * not supported. Flint discounts the first matched units in line-item order (the order items
     * were added), not the cheapest. Format: int32. minimum: 1.
     */
    "max_discounted_quantity"?: number;
    /** Percentage to discount, from 1 to 100. minimum: 1. maximum: 100. multipleOf: 0.0001. */
    "percent_off": number;
    /**
     * Optional recurrence for subscription payments: once applies to the first charged payment,
     * repeating applies for period_count charged payments, and forever applies to every payment.
     * One-time orders apply the promotion once. How often a promotion's discount repeats on a
     * subscription: once, for a number of charged payments, or forever.
     */
    "recurrence"?: PromotionRecurrence;
    /**
     * Selects the percent_off discount effect and its allowed fields. Value enum: "percent_off".
     */
    "type": "percent_off" | (string & {});
};
/** The `percent_off` variant of `PromotionApplicationMethodInput`. */
export type PromotionPercentOffMethodRequestInput = {
    /**
     * How the effect is applied across the matched items or charges. each applies the effect to
     * every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items
     * discounts 30 USD, each capped at the item price), and a percent_off is taken from each item.
     * across applies the effect once to the matched set as a whole: a fixed amount_off is the
     * whole amount one time (10 USD off the group total, not prorated per item), and a percent_off
     * is taken from the combined subtotal. For percent_off the two produce the same total and
     * differ only in how the discount is attributed to individual line items; for amount_off they
     * differ by the number of matched items, so set it deliberately. Defaults to each for
     * line_item and service_charge promotions and across for order promotions.
     * max_discounted_quantity requires each. Value enum: "each", "across".
     */
    "allocation"?: "each" | "across";
    /**
     * What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used
     * by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Value enum:
     * "subtotal_pre_tax", "subtotal_post_tax".
     */
    "calculation_basis"?: "subtotal_pre_tax" | "subtotal_post_tax";
    /**
     * Which line items receive the discount. Required for service_charge promotions, and for
     * line_item promotions whose eligibility_rules include any non-line-item condition (for
     * example order.subtotal or a customer condition). It is optional only when eligibility_rules
     * consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the
     * matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST`
     * with `param` naming this field. A rule group is an object with exactly one nonempty all
     * (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are
     * invalid. Omit the field for no rules, or send null where the field is clearable. Responses
     * list rules before nested groups. Under any, a nested group containing only one rule reads
     * back as that rule. Under all, nested groups keep their boundaries to preserve
     * matched_items.subtotal scope. These deterministic normalizations stabilize after one round
     * trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the
     * same all group, including its nested groups.
     */
    "discounted_item_rules"?: PromotionRuleGroupRequestInput;
    /**
     * Maximum number of matched units that receive the discount. Only valid when type is
     * percent_off, and requires allocation each. Sending it with amount_off or buy_x_get_y returns
     * `400 INVALID_REQUEST` naming this field. Whole-number quantity; fractional quantities are
     * not supported. Flint discounts the first matched units in line-item order (the order items
     * were added), not the cheapest. Format: int32. minimum: 1.
     */
    "max_discounted_quantity"?: number;
    /** Percentage to discount, from 1 to 100. minimum: 1. maximum: 100. multipleOf: 0.0001. */
    "percent_off": number;
    /**
     * Optional recurrence for subscription payments: once applies to the first charged payment,
     * repeating applies for period_count charged payments, and forever applies to every payment.
     * One-time orders apply the promotion once. How often a promotion's discount repeats on a
     * subscription: once, for a number of charged payments, or forever.
     */
    "recurrence"?: PromotionRecurrenceRequestInput;
    /**
     * Selects the percent_off discount effect and its allowed fields. Value enum: "percent_off".
     */
    "type": "percent_off";
};
/**
 * How often a promotion's discount repeats on a subscription: once, for a number of charged
 * payments, or forever.
 */
export type PromotionRecurrence = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. minimum: 1.
     */
    "period_count"?: number;
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum: "once",
     * "repeating", "forever".
     */
    "type": "once" | "repeating" | "forever" | (string & {});
})
    & ((Exclude<PromotionRecurrenceOnce & object, readonly unknown[]>)
    | (Exclude<PromotionRecurrenceRepeating & object, readonly unknown[]>)
    | (Exclude<PromotionRecurrenceForever & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** The `forever` variant of `PromotionRecurrence`. */
export type PromotionRecurrenceForever = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. minimum: 1.
     */
    "period_count"?: number;
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum:
     * "forever".
     */
    "type": "forever" | (string & {});
})
    & (({
    /** Apply the promotion to every charged subscription payment. Value enum: "forever". */
    "type": unknown;
}));
export type PromotionRecurrenceForeverPreviousAttributes = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. anyOf[1]
     * (Value): integer. Number of charged payments for repeating recurrence. Omit for once and
     * forever. minimum: 1. anyOf[2] (Value): null.
     */
    "period_count"?: ((number) | (null));
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum:
     * "forever". anyOf[1] (Value): string. Use once for the first charged payment, repeating for a
     * fixed number of charged payments, or forever for every payment. period_count is required
     * only for repeating. Value enum: "forever". anyOf[2] (Value): null.
     */
    "type"?: (("forever" | (string & {})) | (null));
})
    & ({
    /**
     * Apply the promotion to every charged subscription payment. Value enum: "forever". anyOf[1]
     * (Value): any. Apply the promotion to every charged subscription payment. Value enum:
     * "forever". anyOf[2] (Value): null.
     */
    "type"?: ((unknown) | (null) | (unknown));
});
/** The `forever` variant of `PromotionRecurrence`. */
export type PromotionRecurrenceForeverRequestInput = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. minimum: 1.
     */
    "period_count"?: number;
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum:
     * "forever".
     */
    "type": "forever";
})
    & (({
    /** Apply the promotion to every charged subscription payment. Value enum: "forever". */
    "type": ("forever") & ("forever");
})
    & ({
    "period_count"?: never;
}));
/** The `once` variant of `PromotionRecurrence`. */
export type PromotionRecurrenceOnce = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. minimum: 1.
     */
    "period_count"?: number;
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum: "once".
     */
    "type": "once" | (string & {});
})
    & (({
    /** Apply the promotion to the first charged subscription payment. Value enum: "once". */
    "type": unknown;
}));
export type PromotionRecurrenceOncePreviousAttributes = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. anyOf[1]
     * (Value): integer. Number of charged payments for repeating recurrence. Omit for once and
     * forever. minimum: 1. anyOf[2] (Value): null.
     */
    "period_count"?: ((number) | (null));
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum: "once".
     * anyOf[1] (Value): string. Use once for the first charged payment, repeating for a fixed
     * number of charged payments, or forever for every payment. period_count is required only for
     * repeating. Value enum: "once". anyOf[2] (Value): null.
     */
    "type"?: (("once" | (string & {})) | (null));
})
    & ({
    /**
     * Apply the promotion to the first charged subscription payment. Value enum: "once". anyOf[1]
     * (Value): any. Apply the promotion to the first charged subscription payment. Value enum:
     * "once". anyOf[2] (Value): null.
     */
    "type"?: ((unknown) | (null) | (unknown));
});
/** The `once` variant of `PromotionRecurrence`. */
export type PromotionRecurrenceOnceRequestInput = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. minimum: 1.
     */
    "period_count"?: number;
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum: "once".
     */
    "type": "once";
})
    & (({
    /** Apply the promotion to the first charged subscription payment. Value enum: "once". */
    "type": ("once") & ("once");
})
    & ({
    "period_count"?: never;
}));
export type PromotionRecurrencePreviousAttributes = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. anyOf[1]
     * (Value): integer. Number of charged payments for repeating recurrence. Omit for once and
     * forever. minimum: 1. anyOf[2] (Value): null.
     */
    "period_count"?: ((number) | (null));
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum: "once",
     * "repeating", "forever". anyOf[1] (Value): string. Use once for the first charged payment,
     * repeating for a fixed number of charged payments, or forever for every payment. period_count
     * is required only for repeating. Value enum: "once", "repeating", "forever". anyOf[2]
     * (Value): null.
     */
    "type"?: (("once" | "repeating" | "forever" | (string & {})) | (null));
})
    & (((Exclude<PromotionRecurrenceOncePreviousAttributes & object, readonly unknown[]>)
    | (Exclude<PromotionRecurrenceRepeatingPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<PromotionRecurrenceForeverPreviousAttributes & object, readonly unknown[]>)
    | (Record<string, unknown>)));
/** The `repeating` variant of `PromotionRecurrence`. */
export type PromotionRecurrenceRepeating = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. minimum: 1.
     */
    "period_count": number;
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum:
     * "repeating".
     */
    "type": "repeating" | (string & {});
})
    & ({
    /**
     * Apply the promotion to period_count charged subscription payments. Value enum: "repeating".
     */
    "type": unknown;
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. minimum: 1.
     */
    "period_count": number;
});
export type PromotionRecurrenceRepeatingPreviousAttributes = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. anyOf[1]
     * (Value): integer. Number of charged payments for repeating recurrence. Omit for once and
     * forever. minimum: 1. anyOf[2] (Value): null.
     */
    "period_count"?: ((number) | (null));
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum:
     * "repeating". anyOf[1] (Value): string. Use once for the first charged payment, repeating for
     * a fixed number of charged payments, or forever for every payment. period_count is required
     * only for repeating. Value enum: "repeating". anyOf[2] (Value): null.
     */
    "type"?: (("repeating" | (string & {})) | (null));
})
    & ({
    /**
     * Apply the promotion to period_count charged subscription payments. Value enum: "repeating".
     * anyOf[1] (Value): any. Apply the promotion to period_count charged subscription payments.
     * Value enum: "repeating". anyOf[2] (Value): null.
     */
    "type"?: ((unknown) | (null) | (unknown));
});
/** The `repeating` variant of `PromotionRecurrence`. */
export type PromotionRecurrenceRepeatingRequestInput = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. minimum: 1.
     */
    "period_count": number;
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum:
     * "repeating".
     */
    "type": "repeating";
})
    & ({
    /**
     * Apply the promotion to period_count charged subscription payments. Value enum: "repeating".
     */
    "type": ("repeating") & ("repeating");
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. minimum: 1.
     */
    "period_count": number;
});
/**
 * How often a promotion's discount repeats on a subscription: once, for a number of charged
 * payments, or forever.
 */
export type PromotionRecurrenceRequestInput = ({
    /**
     * Number of charged payments for repeating recurrence. Omit for once and forever. minimum: 1.
     */
    "period_count"?: number;
    /**
     * Use once for the first charged payment, repeating for a fixed number of charged payments, or
     * forever for every payment. period_count is required only for repeating. Value enum: "once",
     * "repeating", "forever".
     */
    "type": "once" | "repeating" | "forever";
})
    & ((Exclude<PromotionRecurrenceOnceRequestInput & object, readonly unknown[]>)
    | (Exclude<PromotionRecurrenceRepeatingRequestInput & object, readonly unknown[]>)
    | (Exclude<PromotionRecurrenceForeverRequestInput & object, readonly unknown[]>));
/** The `Promotion code` variant of `PromotionRefInput`. */
export type PromotionRefInputPromotionCode = ({
    /** Human-entered promotion code to apply. minLength: 1. */
    "promotion_code": string;
    /**
     * Promotion to apply by ID, including a code-gated promotion applied without a code. Counts
     * only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
     * minLength: 1. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V".
     */
    "promotion_id"?: string;
});
/** The `Promotion code` variant of `PromotionRefInput`. */
export type PromotionRefInputPromotionCodeInput = ({
    /** Human-entered promotion code to apply. minLength: 1. */
    "promotion_code": string;
    /**
     * Promotion to apply by ID, including a code-gated promotion applied without a code. Counts
     * only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
     * minLength: 1. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V".
     */
    "promotion_id"?: string;
})
    & (({
    "promotion_id"?: never;
}));
/** The `Promotion ID` variant of `PromotionRefInput`. */
export type PromotionRefInputPromotionID = ({
    /** Human-entered promotion code to apply. minLength: 1. */
    "promotion_code"?: string;
    /**
     * Promotion to apply by ID, including a code-gated promotion applied without a code. Counts
     * only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
     * minLength: 1. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V".
     */
    "promotion_id": string;
});
/** The `Promotion ID` variant of `PromotionRefInput`. */
export type PromotionRefInputPromotionIDInput = ({
    /** Human-entered promotion code to apply. minLength: 1. */
    "promotion_code"?: string;
    /**
     * Promotion to apply by ID, including a code-gated promotion applied without a code. Counts
     * only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
     * minLength: 1. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V".
     */
    "promotion_id": string;
})
    & (({
    "promotion_code"?: never;
}));
/** Identifies the promotion to apply, by promotion code or by promotion ID. */
export type PromotionRefRequest = ({
    /** Human-entered promotion code to apply. minLength: 1. */
    "promotion_code"?: string;
    /**
     * Promotion to apply by ID, including a code-gated promotion applied without a code. Counts
     * only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
     * minLength: 1. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V".
     */
    "promotion_id"?: string;
})
    & ((Exclude<PromotionRefInputPromotionID & object, readonly unknown[]>)
    | (Exclude<PromotionRefInputPromotionCode & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** Identifies the promotion to apply, by promotion code or by promotion ID. */
export type PromotionRefRequestInput = ({
    /** Human-entered promotion code to apply. minLength: 1. */
    "promotion_code"?: string;
    /**
     * Promotion to apply by ID, including a code-gated promotion applied without a code. Counts
     * only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
     * minLength: 1. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V".
     */
    "promotion_id"?: string;
})
    & ((Exclude<PromotionRefInputPromotionIDInput & object, readonly unknown[]>)
    | (Exclude<PromotionRefInputPromotionCodeInput & object, readonly unknown[]>));
/** A response containing `Promotion` data. */
export type PromotionResponse = {
    /**
     * The requested promotion. Promotion evaluation order: manual discounts stay, do not count
     * toward the cap, and are ignored by combines_with. Frozen subscription-term promotions are
     * admitted first and are exempt from exclusivity, combines_with, and the cap. Candidates
     * include codes being applied, existing promotion discounts, and qualifying automatic
     * promotions. Each exclusivity group keeps its highest-priority member, then the larger
     * standalone discount, earlier created_at, and lower promotion_id. Remaining candidates rank
     * by standalone discount, then earlier created_at and lower promotion_id; each is admitted
     * unless max_promotions_per_order is reached or both promotions do not allow each other's
     * discount class. Admitted promotions price line item first, then order, then service charge.
     * A zero-value promotion is dropped and selection runs again.
     */
    "data": Promotion;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, useful when contacting support. maxLength: 128. pattern:
     * ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * One condition in a promotion rule group, which tests an attribute with an operator and values.
 */
export type PromotionRule = {
    /**
     * Field the rule tests. The attribute fixes the value type and the operators that are legal
     * for it: money attributes accept comparison operators but not eq or in, booleans accept eq
     * only, and so on. The full attribute/type/operator matrix is machine-readable in
     * x-flint-rule-attributes on this schema. metadata.<key> reads a string from the customer's
     * metadata and accepts the string operators. A disallowed operator returns `400
     * INVALID_REQUEST` naming the operator, and the message lists the operators the attribute
     * allows. customer.paid_order_count counts the customer's other orders in the same merchant
     * and environment, with live and test mode counted separately, that have at least one
     * successfully settled payment above zero, including partial payments, or are completed
     * zero-total orders, including orders completed with a 100% promotion or gift card. Later
     * refunds and disputes do not remove an order. The current order, failed, canceled, or expired
     * attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked
     * through link_guest_purchases count; unlinked guest orders are never matched by email. The
     * order's customer takes precedence over a checkout session's merchant-named or email-verified
     * customer; typed email alone does not identify a customer. Without an identified customer the
     * promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for
     * a first-order guarantee across concurrent checkouts.
     */
    "attribute": string;
    /**
     * Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency
     * must match its key. * (Value): {@link MoneyValue}. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "currency_options"?: Record<string, MoneyValue>;
    /**
     * Comparison to apply to the attribute. The attribute determines which operators are allowed.
     * Value enum: "eq", "ne", "gt", "gte", "lt", "lte", "in", "contains", "is_defined".
     */
    "operator": "eq" | "ne" | "gt" | "gte" | "lt" | "lte" | "in" | "contains" | "is_defined" | (string & {});
    /**
     * Comparison values with the type required by the attribute. Omit for is_defined, which tests
     * whether the attribute is present. [] (Value): {@link PromotionRuleValue}. Rule comparison
     * value. Use a primitive string, number, boolean, or a money object.
     */
    "values"?: Array<PromotionRuleValue>;
};
/**
 * A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
 * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules,
 * or send null where the field is clearable. Responses list rules before nested groups. Under any,
 * a nested group containing only one rule reads back as that rule. Under all, nested groups keep
 * their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations
 * stabilize after one round trip. matched_items.subtotal sums the line items matched by the
 * line_item.* rules in the same all group, including its nested groups.
 */
export type PromotionRuleGroup = (({
    /**
     * Rules and nested groups that must all match. minItems: 1. [] (Value): {@link PromotionRule}
     * or {@link PromotionRuleGroup}. [].oneOf[1] (Value): {@link PromotionRule}. One condition in
     * a promotion rule group, which tests an attribute with an operator and values. [].oneOf[2]
     * (Value): {@link PromotionRuleGroup}. A rule group is an object with exactly one nonempty all
     * (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are
     * invalid. Omit the field for no rules, or send null where the field is clearable. Responses
     * list rules before nested groups. Under any, a nested group containing only one rule reads
     * back as that rule. Under all, nested groups keep their boundaries to preserve
     * matched_items.subtotal scope. These deterministic normalizations stabilize after one round
     * trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the
     * same all group, including its nested groups.
     */
    "all": Array<((PromotionRule) | (PromotionRuleGroup) | (unknown))>;
})
    | ({
    /**
     * Rules and nested groups of which at least one must match. minItems: 1. [] (Value): {@link
     * PromotionRule} or {@link PromotionRuleGroup}. [].oneOf[1] (Value): {@link PromotionRule}.
     * One condition in a promotion rule group, which tests an attribute with an operator and
     * values. [].oneOf[2] (Value): {@link PromotionRuleGroup}. A rule group is an object with
     * exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty
     * groups, and a rules key are invalid. Omit the field for no rules, or send null where the
     * field is clearable. Responses list rules before nested groups. Under any, a nested group
     * containing only one rule reads back as that rule. Under all, nested groups keep their
     * boundaries to preserve matched_items.subtotal scope. These deterministic normalizations
     * stabilize after one round trip. matched_items.subtotal sums the line items matched by the
     * line_item.* rules in the same all group, including its nested groups.
     */
    "any": Array<((PromotionRule) | (PromotionRuleGroup) | (unknown))>;
})
    | (Record<string, unknown>));
/**
 * A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
 * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules,
 * or send null where the field is clearable. Responses list rules before nested groups. Under any,
 * a nested group containing only one rule reads back as that rule. Under all, nested groups keep
 * their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations
 * stabilize after one round trip. matched_items.subtotal sums the line items matched by the
 * line_item.* rules in the same all group, including its nested groups.
 */
export type PromotionRuleGroupPreviousAttributes = ((({
    /**
     * Rules and nested groups that must all match. anyOf[1] (Value): Array of (({@link
     * PromotionRulePreviousAttributes} or {@link PromotionRuleGroupPreviousAttributes})). Rules
     * and nested groups that must all match. minItems: 1. anyOf[1][] (Value): ({@link
     * PromotionRulePreviousAttributes} or {@link PromotionRuleGroupPreviousAttributes}).
     * anyOf[1][].anyOf[1] (Value): {@link PromotionRulePreviousAttributes}. anyOf[1][].anyOf[2]
     * (Value): {@link PromotionRuleGroupPreviousAttributes}. A rule group is an object with
     * exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty
     * groups, and a rules key are invalid. Omit the field for no rules, or send null where the
     * field is clearable. Responses list rules before nested groups. Under any, a nested group
     * containing only one rule reads back as that rule. Under all, nested groups keep their
     * boundaries to preserve matched_items.subtotal scope. These deterministic normalizations
     * stabilize after one round trip. matched_items.subtotal sums the line items matched by the
     * line_item.* rules in the same all group, including its nested groups. anyOf[2] (Value):
     * null.
     */
    "all"?: ((Array<(((PromotionRulePreviousAttributes) | (PromotionRuleGroupPreviousAttributes) | (unknown)))>)
        | (null));
})
    | ({
    /**
     * Rules and nested groups of which at least one must match. anyOf[1] (Value): Array of
     * (({@link PromotionRulePreviousAttributes} or {@link PromotionRuleGroupPreviousAttributes})).
     * Rules and nested groups of which at least one must match. minItems: 1. anyOf[1][] (Value):
     * ({@link PromotionRulePreviousAttributes} or {@link PromotionRuleGroupPreviousAttributes}).
     * anyOf[1][].anyOf[1] (Value): {@link PromotionRulePreviousAttributes}. anyOf[1][].anyOf[2]
     * (Value): {@link PromotionRuleGroupPreviousAttributes}. A rule group is an object with
     * exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty
     * groups, and a rules key are invalid. Omit the field for no rules, or send null where the
     * field is clearable. Responses list rules before nested groups. Under any, a nested group
     * containing only one rule reads back as that rule. Under all, nested groups keep their
     * boundaries to preserve matched_items.subtotal scope. These deterministic normalizations
     * stabilize after one round trip. matched_items.subtotal sums the line items matched by the
     * line_item.* rules in the same all group, including its nested groups. anyOf[2] (Value):
     * null.
     */
    "any"?: ((Array<(((PromotionRulePreviousAttributes) | (PromotionRuleGroupPreviousAttributes) | (unknown)))>)
        | (null));
})
    | (Record<string, unknown>)));
/**
 * A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
 * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules,
 * or send null where the field is clearable. Responses list rules before nested groups. Under any,
 * a nested group containing only one rule reads back as that rule. Under all, nested groups keep
 * their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations
 * stabilize after one round trip. matched_items.subtotal sums the line items matched by the
 * line_item.* rules in the same all group, including its nested groups.
 */
export type PromotionRuleGroupRequest = (({
    /**
     * Rules and nested groups that must all match. minItems: 1. [] (Value): {@link PromotionRule}
     * or {@link PromotionRuleGroupRequest}. [].oneOf[1] (Value): {@link PromotionRule}. One
     * condition you set in a promotion rule group, which tests an attribute with an operator and
     * values. [].oneOf[2] (Value): {@link PromotionRuleGroupRequest}. A rule group is an object
     * with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays,
     * empty groups, and a rules key are invalid. Omit the field for no rules, or send null where
     * the field is clearable. Responses list rules before nested groups. Under any, a nested group
     * containing only one rule reads back as that rule. Under all, nested groups keep their
     * boundaries to preserve matched_items.subtotal scope. These deterministic normalizations
     * stabilize after one round trip. matched_items.subtotal sums the line items matched by the
     * line_item.* rules in the same all group, including its nested groups.
     */
    "all": Array<((PromotionRule) | (PromotionRuleGroupRequest) | (unknown))>;
})
    | ({
    /**
     * Rules and nested groups of which at least one must match. minItems: 1. [] (Value): {@link
     * PromotionRule} or {@link PromotionRuleGroupRequest}. [].oneOf[1] (Value): {@link
     * PromotionRule}. One condition you set in a promotion rule group, which tests an attribute
     * with an operator and values. [].oneOf[2] (Value): {@link PromotionRuleGroupRequest}. A rule
     * group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested
     * groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or
     * send null where the field is clearable. Responses list rules before nested groups. Under
     * any, a nested group containing only one rule reads back as that rule. Under all, nested
     * groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic
     * normalizations stabilize after one round trip. matched_items.subtotal sums the line items
     * matched by the line_item.* rules in the same all group, including its nested groups.
     */
    "any": Array<((PromotionRule) | (PromotionRuleGroupRequest) | (unknown))>;
})
    | (Record<string, unknown>));
/**
 * A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
 * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules,
 * or send null where the field is clearable. Responses list rules before nested groups. Under any,
 * a nested group containing only one rule reads back as that rule. Under all, nested groups keep
 * their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations
 * stabilize after one round trip. matched_items.subtotal sums the line items matched by the
 * line_item.* rules in the same all group, including its nested groups.
 */
export type PromotionRuleGroupRequestInput = (({
    /**
     * Rules and nested groups that must all match. minItems: 1. [] (Value): {@link
     * PromotionRuleRequestInput} or {@link PromotionRuleGroupRequestInput}. [].oneOf[1] (Value):
     * {@link PromotionRuleRequestInput}. One condition you set in a promotion rule group, which
     * tests an attribute with an operator and values. [].oneOf[2] (Value): {@link
     * PromotionRuleGroupRequestInput}. A rule group is an object with exactly one nonempty all
     * (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are
     * invalid. Omit the field for no rules, or send null where the field is clearable. Responses
     * list rules before nested groups. Under any, a nested group containing only one rule reads
     * back as that rule. Under all, nested groups keep their boundaries to preserve
     * matched_items.subtotal scope. These deterministic normalizations stabilize after one round
     * trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the
     * same all group, including its nested groups.
     */
    "all": Array<((PromotionRuleRequestInput) | (PromotionRuleGroupRequestInput))>;
})
    | ({
    /**
     * Rules and nested groups of which at least one must match. minItems: 1. [] (Value): {@link
     * PromotionRuleRequestInput} or {@link PromotionRuleGroupRequestInput}. [].oneOf[1] (Value):
     * {@link PromotionRuleRequestInput}. One condition you set in a promotion rule group, which
     * tests an attribute with an operator and values. [].oneOf[2] (Value): {@link
     * PromotionRuleGroupRequestInput}. A rule group is an object with exactly one nonempty all
     * (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are
     * invalid. Omit the field for no rules, or send null where the field is clearable. Responses
     * list rules before nested groups. Under any, a nested group containing only one rule reads
     * back as that rule. Under all, nested groups keep their boundaries to preserve
     * matched_items.subtotal scope. These deterministic normalizations stabilize after one round
     * trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the
     * same all group, including its nested groups.
     */
    "any": Array<((PromotionRuleRequestInput) | (PromotionRuleGroupRequestInput))>;
}));
export type PromotionRulePreviousAttributes = {
    /**
     * Field the rule tests. The attribute fixes the value type and the operators that are legal
     * for it: money attributes accept comparison operators but not eq or in, booleans accept eq
     * only, and so on. The full attribute/type/operator matrix is machine-readable in
     * x-flint-rule-attributes on this schema. metadata.<key> reads a string from the customer's
     * metadata and accepts the string operators. A disallowed operator returns `400
     * INVALID_REQUEST` naming the operator, and the message lists the operators the attribute
     * allows. customer.paid_order_count counts the customer's other orders in the same merchant
     * and environment, with live and test mode counted separately, that have at least one
     * successfully settled payment above zero, including partial payments, or are completed
     * zero-total orders, including orders completed with a 100% promotion or gift card. Later
     * refunds and disputes do not remove an order. The current order, failed, canceled, or expired
     * attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked
     * through link_guest_purchases count; unlinked guest orders are never matched by email. The
     * order's customer takes precedence over a checkout session's merchant-named or email-verified
     * customer; typed email alone does not identify a customer. Without an identified customer the
     * promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for
     * a first-order guarantee across concurrent checkouts. anyOf[1] (Value): string. Field the
     * rule tests. The attribute fixes the value type and the operators that are legal for it:
     * money attributes accept comparison operators but not eq or in, booleans accept eq only, and
     * so on. The full attribute/type/operator matrix is machine-readable in
     * x-flint-rule-attributes on this schema. metadata.<key> reads a string from the customer's
     * metadata and accepts the string operators. A disallowed operator returns `400
     * INVALID_REQUEST` naming the operator, and the message lists the operators the attribute
     * allows. customer.paid_order_count counts the customer's other orders in the same merchant
     * and environment, with live and test mode counted separately, that have at least one
     * successfully settled payment above zero, including partial payments, or are completed
     * zero-total orders, including orders completed with a 100% promotion or gift card. Later
     * refunds and disputes do not remove an order. The current order, failed, canceled, or expired
     * attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked
     * through link_guest_purchases count; unlinked guest orders are never matched by email. The
     * order's customer takes precedence over a checkout session's merchant-named or email-verified
     * customer; typed email alone does not identify a customer. Without an identified customer the
     * promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for
     * a first-order guarantee across concurrent checkouts. anyOf[2] (Value): null.
     */
    "attribute"?: ((string) | (null));
    /**
     * Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency
     * must match its key. anyOf[1] (Value): Map of {@link MoneyValuePreviousAttributes}.
     * anyOf[1].* (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "currency_options"?: ((Record<string, MoneyValuePreviousAttributes>) | (null));
    /**
     * Comparison to apply to the attribute. The attribute determines which operators are allowed.
     * Value enum: "eq", "ne", "gt", "gte", "lt", "lte", "in", "contains", "is_defined". anyOf[1]
     * (Value): string. Comparison to apply to the attribute. The attribute determines which
     * operators are allowed. Value enum: "eq", "ne", "gt", "gte", "lt", "lte", "in", "contains",
     * "is_defined". anyOf[2] (Value): null.
     */
    "operator"?: (("eq" | "ne" | "gt" | "gte" | "lt" | "lte" | "in" | "contains" | "is_defined" | (string & {}))
        | (null));
    /**
     * Comparison values with the type required by the attribute. Omit for is_defined, which tests
     * whether the attribute is present. anyOf[1] (Value): Array of {@link
     * PromotionRuleValuePreviousAttributes}. Comparison values with the type required by the
     * attribute. Omit for is_defined, which tests whether the attribute is present. anyOf[1][]
     * (Value): {@link PromotionRuleValuePreviousAttributes}. Rule comparison value. Use a
     * primitive string, number, boolean, or a money object. anyOf[2] (Value): null.
     */
    "values"?: ((Array<PromotionRuleValuePreviousAttributes>) | (null));
};
/**
 * One condition you set in a promotion rule group, which tests an attribute with an operator and
 * values.
 */
export type PromotionRuleRequestInput = {
    /**
     * Field the rule tests. The attribute fixes the value type and the operators that are legal
     * for it: money attributes accept comparison operators but not eq or in, booleans accept eq
     * only, and so on. The full attribute/type/operator matrix is machine-readable in
     * x-flint-rule-attributes on this schema. metadata.<key> reads a string from the customer's
     * metadata and accepts the string operators. A disallowed operator returns `400
     * INVALID_REQUEST` naming the operator, and the message lists the operators the attribute
     * allows. customer.paid_order_count counts the customer's other orders in the same merchant
     * and environment, with live and test mode counted separately, that have at least one
     * successfully settled payment above zero, including partial payments, or are completed
     * zero-total orders, including orders completed with a 100% promotion or gift card. Later
     * refunds and disputes do not remove an order. The current order, failed, canceled, or expired
     * attempts, unpaid drafts, and unpaid open invoices do not count. Guest purchases linked
     * through link_guest_purchases count; unlinked guest orders are never matched by email. The
     * order's customer takes precedence over a checkout session's merchant-named or email-verified
     * customer; typed email alone does not identify a customer. Without an identified customer the
     * promotion is declined with customer_required. Combine eq 0 with max_uses_per_customer: 1 for
     * a first-order guarantee across concurrent checkouts. minLength: 1.
     */
    "attribute": string;
    /**
     * Alternative thresholds for money-valued rules, keyed by currency code. Each Money currency
     * must match its key. * (Value): {@link MoneyValueInput}. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "currency_options"?: Record<string, MoneyValueInput>;
    /**
     * Comparison to apply to the attribute. The attribute determines which operators are allowed.
     * Value enum: "eq", "ne", "gt", "gte", "lt", "lte", "in", "contains", "is_defined".
     */
    "operator": "eq" | "ne" | "gt" | "gte" | "lt" | "lte" | "in" | "contains" | "is_defined";
    /**
     * Comparison values with the type required by the attribute. Omit for is_defined, which tests
     * whether the attribute is present. [] (Value): {@link PromotionRuleValueRequestInput}. Rule
     * comparison value. Use a primitive string, number, boolean, or a money object.
     */
    "values"?: Array<PromotionRuleValueRequestInput>;
};
/** Rule comparison value. Use a primitive string, number, boolean, or a money object. */
export type PromotionRuleValue = ((string) | (number) | (boolean) | (MoneyValue) | (unknown));
/** Rule comparison value. Use a primitive string, number, boolean, or a money object. */
export type PromotionRuleValuePreviousAttributes = (((string) | (number) | (boolean) | (MoneyValuePreviousAttributes) | (unknown)));
/** Rule comparison value. Use a primitive string, number, boolean, or a money object. */
export type PromotionRuleValueRequestInput = ((string) | (number) | (boolean) | (MoneyValueInput));
/**
 * When a promotion is active, with a start time, an end time, and the time zone it was entered in.
 */
export type PromotionSchedule = {
    /**
     * Time after which the promotion can no longer apply, as an absolute RFC3339 timestamp.
     * Omitted when it has no end time. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "ends_at"?: string;
    /**
     * Earliest time the promotion can apply, as an absolute RFC3339 timestamp. Omitted when it has
     * no start time. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "starts_at"?: string;
    /**
     * IANA zone the schedule was entered in, used for display. starts_at and ends_at are absolute
     * timestamps, so this does not change when the promotion starts or ends. minLength: 1.
     * maxLength: 255.
     */
    "timezone"?: string;
};
/**
 * Send only fields to change. Omitted fields keep their stored values. null clears nullable
 * subfields. An empty object is invalid. minProperties: 1.
 */
export type PromotionSchedulePatch = {
    /**
     * Time after which the promotion can no longer apply, as an absolute RFC3339 timestamp.
     * Omission keeps the stored value; null clears it. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "ends_at"?: string | null;
    /**
     * Earliest time the promotion can apply, as an absolute RFC3339 timestamp. Omission keeps the
     * stored value; null clears it. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "starts_at"?: string | null;
    /**
     * IANA zone the schedule was entered in, used for display. starts_at and ends_at are absolute
     * timestamps, so this does not change when the promotion starts or ends. Send null to clear
     * it. minLength: 1. maxLength: 255.
     */
    "timezone"?: string | null;
};
/**
 * Send only fields to change. Omitted fields keep their stored values. null clears nullable
 * subfields. An empty object is invalid. minProperties: 1.
 */
export type PromotionSchedulePatchInput = {
    /**
     * Time after which the promotion can no longer apply, as an absolute RFC3339 timestamp.
     * Omission keeps the stored value; null clears it. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "ends_at"?: string | globalThis.Date | null;
    /**
     * Earliest time the promotion can apply, as an absolute RFC3339 timestamp. Omission keeps the
     * stored value; null clears it. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "starts_at"?: string | globalThis.Date | null;
    /**
     * IANA zone the schedule was entered in, used for display. starts_at and ends_at are absolute
     * timestamps, so this does not change when the promotion starts or ends. Send null to clear
     * it. minLength: 1. maxLength: 255.
     */
    "timezone"?: string | null;
};
export type PromotionSchedulePreviousAttributes = {
    /**
     * Time after which the promotion can no longer apply, as an absolute RFC3339 timestamp.
     * Omitted when it has no end time. anyOf[1] (Value): string. Time after which the promotion
     * can no longer apply, as an absolute RFC3339 timestamp. Omitted when it has no end time.
     * Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "ends_at"?: ((string) | (null));
    /**
     * Earliest time the promotion can apply, as an absolute RFC3339 timestamp. Omitted when it has
     * no start time. anyOf[1] (Value): string. Earliest time the promotion can apply, as an
     * absolute RFC3339 timestamp. Omitted when it has no start time. Format: date-time. minLength:
     * 1. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "starts_at"?: ((string) | (null));
    /**
     * IANA zone the schedule was entered in, used for display. starts_at and ends_at are absolute
     * timestamps, so this does not change when the promotion starts or ends. anyOf[1] (Value):
     * string. IANA zone the schedule was entered in, used for display. starts_at and ends_at are
     * absolute timestamps, so this does not change when the promotion starts or ends. minLength:
     * 1. maxLength: 255. anyOf[2] (Value): null.
     */
    "timezone"?: ((string) | (null));
};
/**
 * When a promotion is active, with a start time, an end time, and the time zone it was entered in.
 */
export type PromotionScheduleRequestInput = {
    /**
     * Time after which the promotion can no longer apply, as an absolute RFC3339 timestamp.
     * Omitted when it has no end time. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "ends_at"?: string | globalThis.Date;
    /**
     * Earliest time the promotion can apply, as an absolute RFC3339 timestamp. Omitted when it has
     * no start time. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "starts_at"?: string | globalThis.Date;
    /**
     * IANA zone the schedule was entered in, used for display. starts_at and ends_at are absolute
     * timestamps, so this does not change when the promotion starts or ends. minLength: 1.
     * maxLength: 255.
     */
    "timezone"?: string;
};
/**
 * Merchant promotion settings: whether automatic promotions and codes are enabled, and how many
 * promotions can apply to one order.
 */
export type PromotionSettings = {
    /**
     * Whether automatic promotions apply to this merchant's orders, checkout sessions and payment
     * links. Omitted means true. Explicit false stops them everywhere, and a checkout session or
     * payment link can't turn them back on.
     */
    "automatic_enabled"?: boolean;
    /**
     * Merchant promotion code redemption policy. Explicit false rejects promotion-code application
     * even when a checkout or payment link asks to show code entry.
     */
    "codes_enabled"?: boolean;
    /**
     * Maximum promotion discounts on an order, from 1 to 10, default 2. Manual discounts do not
     * count. See Promotion for the evaluation order. Format: int32. minimum: 1. maximum: 10.
     * Default: 2.
     */
    "max_promotions_per_order"?: number;
};
/**
 * Merchant promotion settings: whether automatic promotions and codes are enabled, and how many
 * promotions can apply to one order.
 */
export type PromotionSettingsRequestInput = PromotionSettings;
export type PromotionUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookPromotion;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "application_method"?: ((PromotionApplicationMethodPreviousAttributes) | (null) | (unknown));
            "available"?: ((boolean) | (null));
            "codes_summary"?: ((PromotionCodesSummaryPreviousAttributes) | (null));
            "combines_with"?: ((PromotionCombinesWithPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "description"?: ((string) | (null));
            "discount_class"?: (("order" | "line_item" | "service_charge" | (string & {})) | (null));
            "display_name"?: ((string) | (null));
            "eligibility_rules"?: ((PromotionRuleGroupPreviousAttributes) | (null) | (unknown));
            "exclusivity"?: ((PromotionExclusivityPreviousAttributes) | (null));
            "external_reference_id"?: ((string) | (null));
            "max_uses"?: ((number) | (null));
            "max_uses_per_customer"?: ((number) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "promotion_id"?: ((string) | (null));
            "redemption_type"?: (("automatic" | "code" | (string & {})) | (null));
            "schedule"?: ((PromotionSchedulePreviousAttributes) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "unavailable_reason"?: (("inactive"
                | "archived"
                | "not_yet_started"
                | "expired"
                | "exhausted"
                | "no_active_codes"
                | (string & {}))
                | (null));
            "updated_at"?: ((string) | (null));
            "uses_count"?: ((number) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "promotion.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": WebhookPromotion;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "application_method"?: ((PromotionApplicationMethodPreviousAttributes) | (null) | (unknown));
            "available"?: ((boolean) | (null));
            "codes_summary"?: ((PromotionCodesSummaryPreviousAttributes) | (null));
            "combines_with"?: ((PromotionCombinesWithPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "description"?: ((string) | (null));
            "discount_class"?: (("order" | "line_item" | "service_charge" | (string & {})) | (null));
            "display_name"?: ((string) | (null));
            "eligibility_rules"?: ((PromotionRuleGroupPreviousAttributes) | (null) | (unknown));
            "exclusivity"?: ((PromotionExclusivityPreviousAttributes) | (null));
            "external_reference_id"?: ((string) | (null));
            "max_uses"?: ((number) | (null));
            "max_uses_per_customer"?: ((number) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "promotion_id"?: ((string) | (null));
            "redemption_type"?: (("automatic" | "code" | (string & {})) | (null));
            "schedule"?: ((PromotionSchedulePreviousAttributes) | (null));
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            "unavailable_reason"?: (("inactive"
                | "archived"
                | "not_yet_started"
                | "expired"
                | "exhausted"
                | "no_active_codes"
                | (string & {}))
                | (null));
            "updated_at"?: ((string) | (null));
            "uses_count"?: ((number) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "promotion.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "promotion.updated";
});
/**
 * The `promotion.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type PromotionUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookPromotion}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `codes`. previous_attributes (Optional): object. Previous values
     * of changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.application_method (Optional): {@link
     * PromotionApplicationMethodPreviousAttributes} or null. Discount effect and how it applies to
     * eligible items or charges. previous_attributes.application_method.anyOf[1] (Value): {@link
     * PromotionApplicationMethodPreviousAttributes}. A flat application method whose type selects
     * its effect fields. previous_attributes.application_method.anyOf[2] (Value): null.
     * previous_attributes.available (Optional): boolean or null. Whether the promotion can apply
     * right now: it is active, inside its schedule, under its max_uses, and, when code-gated, has
     * at least one redeemable code. previous_attributes.available.anyOf[1] (Value): boolean.
     * Whether the promotion can apply right now: it is active, inside its schedule, under its
     * max_uses, and, when code-gated, has at least one redeemable code.
     * previous_attributes.available.anyOf[2] (Value): null. previous_attributes.codes_summary
     * (Optional): {@link PromotionCodesSummaryPreviousAttributes} or null. Read-only rollup of
     * this promotion's codes. Present only on code-gated promotions; automatic promotions omit it.
     * previous_attributes.codes_summary.anyOf[1] (Value): {@link
     * PromotionCodesSummaryPreviousAttributes}. previous_attributes.codes_summary.anyOf[2]
     * (Value): null. previous_attributes.combines_with (Optional): {@link
     * PromotionCombinesWithPreviousAttributes} or null. Which promotion discount classes this
     * promotion may share an order with. Both promotions must allow each other's class. Manual
     * discounts are ignored. See Promotion for the evaluation order.
     * previous_attributes.combines_with.anyOf[1] (Value): {@link
     * PromotionCombinesWithPreviousAttributes}. previous_attributes.combines_with.anyOf[2]
     * (Value): null. previous_attributes.created_at (Optional): string or null. When the promotion
     * was created, as an RFC3339 timestamp. previous_attributes.created_at.anyOf[1] (Value):
     * string. When the promotion was created, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null.
     * previous_attributes.description (Optional): string or null. Optional description of the
     * promotion for your own records. previous_attributes.description.anyOf[1] (Value): string.
     * Optional description of the promotion for your own records.
     * previous_attributes.description.anyOf[2] (Value): null. previous_attributes.discount_class
     * (Optional): string or null. Whether the promotion discounts the order, individual line
     * items, or service charges. Value enum: "order", "line_item", "service_charge".
     * previous_attributes.discount_class.anyOf[1] (Value): string. Whether the promotion discounts
     * the order, individual line items, or service charges. Value enum: "order", "line_item",
     * "service_charge". previous_attributes.discount_class.anyOf[2] (Value): null.
     * previous_attributes.display_name (Optional): string or null. Buyer-facing promotion name
     * shown in checkout and order discount surfaces. previous_attributes.display_name.anyOf[1]
     * (Value): string. Buyer-facing promotion name shown in checkout and order discount surfaces.
     * previous_attributes.display_name.anyOf[2] (Value): null.
     * previous_attributes.eligibility_rules (Optional): {@link
     * PromotionRuleGroupPreviousAttributes} or null. Conditions an order must satisfy for the
     * promotion to apply. Omitted when the promotion has no eligibility conditions.
     * previous_attributes.eligibility_rules.anyOf[1] (Value): {@link
     * PromotionRuleGroupPreviousAttributes}. A rule group is an object with exactly one nonempty
     * all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key
     * are invalid. Omit the field for no rules, or send null where the field is clearable.
     * Responses list rules before nested groups. Under any, a nested group containing only one
     * rule reads back as that rule. Under all, nested groups keep their boundaries to preserve
     * matched_items.subtotal scope. These deterministic normalizations stabilize after one round
     * trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the
     * same all group, including its nested groups. previous_attributes.eligibility_rules.anyOf[2]
     * (Value): null. previous_attributes.exclusivity (Optional): {@link
     * PromotionExclusivityPreviousAttributes} or null. Optional group and priority used to choose
     * one promotion from competing promotions in the same group. See Promotion for the evaluation
     * order. previous_attributes.exclusivity.anyOf[1] (Value): {@link
     * PromotionExclusivityPreviousAttributes}. previous_attributes.exclusivity.anyOf[2] (Value):
     * null. previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.max_uses (Optional): integer or null. Maximum number of redemptions
     * across all codes and automatic applications. Omitted when there is no redemption limit.
     * previous_attributes.max_uses.anyOf[1] (Value): integer. Maximum number of redemptions across
     * all codes and automatic applications. Omitted when there is no redemption limit. Format:
     * int64. previous_attributes.max_uses.anyOf[2] (Value): null.
     * previous_attributes.max_uses_per_customer (Optional): integer or null. Maximum reserved and
     * redeemed uses per identified customer across every code and automatic or ID-based
     * application. Checked atomically when payment starts. Failed, canceled, or expired attempts
     * release their reservation; refunds do not restore uses. Counts only within the same merchant
     * and environment; live and test mode are separate. Without an identified customer, returns
     * 409 PROMOTION_DECLINED with reason customer_required. Null when there is no per-customer
     * limit. previous_attributes.max_uses_per_customer.anyOf[1] (Value): integer. Maximum reserved
     * and redeemed uses per identified customer across every code and automatic or ID-based
     * application. Checked atomically when payment starts. Failed, canceled, or expired attempts
     * release their reservation; refunds do not restore uses. Counts only within the same merchant
     * and environment; live and test mode are separate. Without an identified customer, returns
     * 409 PROMOTION_DECLINED with reason customer_required. Null when there is no per-customer
     * limit. Format: int64. minimum: 1. previous_attributes.max_uses_per_customer.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. Identifier of the
     * merchant that owns the promotion. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * Identifier of the merchant that owns the promotion. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". previous_attributes.merchant_id.anyOf[2] (Value): null.
     * previous_attributes.metadata (Optional): {@link MetadataMap} or null. Key-value data you
     * attach to the promotion. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. Internal promotion name for dashboards, searching, and reporting.
     * previous_attributes.name.anyOf[1] (Value): string. Internal promotion name for dashboards,
     * searching, and reporting. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.promotion_id (Optional): string or null. Unique identifier for the
     * promotion. previous_attributes.promotion_id.anyOf[1] (Value): string. Unique identifier for
     * the promotion. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V".
     * previous_attributes.promotion_id.anyOf[2] (Value): null. previous_attributes.redemption_type
     * (Optional): string or null. Whether the promotion applies automatically when its rules match
     * or requires a promotion code. Value enum: "automatic", "code".
     * previous_attributes.redemption_type.anyOf[1] (Value): string. Whether the promotion applies
     * automatically when its rules match or requires a promotion code. Value enum: "automatic",
     * "code". previous_attributes.redemption_type.anyOf[2] (Value): null.
     * previous_attributes.schedule (Optional): {@link PromotionSchedulePreviousAttributes} or
     * null. Optional start and end times that limit when the promotion can apply.
     * previous_attributes.schedule.anyOf[1] (Value): {@link PromotionSchedulePreviousAttributes}.
     * previous_attributes.schedule.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Lifecycle status. Set active or inactive with PATCH; DELETE sets archived.
     * An active promotion can still be unavailable: read available. Value enum: "active",
     * "inactive", "archived". previous_attributes.status.anyOf[1] (Value): string. Lifecycle
     * status. Set active or inactive with PATCH; DELETE sets archived. An active promotion can
     * still be unavailable: read available. Value enum: "active", "inactive", "archived".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.unavailable_reason
     * (Optional): string or null. Why available is false. Present only when available is false.
     * Value enum: "inactive", "archived", "not_yet_started", "expired", "exhausted",
     * "no_active_codes". previous_attributes.unavailable_reason.anyOf[1] (Value): string. Why
     * available is false. Present only when available is false. Value enum: "inactive",
     * "archived", "not_yet_started", "expired", "exhausted", "no_active_codes".
     * previous_attributes.unavailable_reason.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the promotion was last
     * updated, as an RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string.
     * When the promotion was last updated, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null.
     * previous_attributes.uses_count (Optional): integer or null. Number of times the promotion
     * has been redeemed. previous_attributes.uses_count.anyOf[1] (Value): integer. Number of times
     * the promotion has been redeemed. Format: int64. previous_attributes.uses_count.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Persisted
     * owned-state version. Clock-based availability and expanded resources do not advance this
     * counter. previous_attributes.version.anyOf[1] (Value): integer. Persisted owned-state
     * version. Clock-based availability and expanded resources do not advance this counter.
     * Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /** The resource snapshot, without expansions. Webhooks omit these fields: `codes`. */
        "object": WebhookPromotion;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. application_method (Optional): {@link
         * PromotionApplicationMethodPreviousAttributes} or null. Discount effect and how it
         * applies to eligible items or charges. application_method.anyOf[1] (Value): {@link
         * PromotionApplicationMethodPreviousAttributes}. A flat application method whose type
         * selects its effect fields. application_method.anyOf[2] (Value): null. available
         * (Optional): boolean or null. Whether the promotion can apply right now: it is active,
         * inside its schedule, under its max_uses, and, when code-gated, has at least one
         * redeemable code. available.anyOf[1] (Value): boolean. Whether the promotion can apply
         * right now: it is active, inside its schedule, under its max_uses, and, when code-gated,
         * has at least one redeemable code. available.anyOf[2] (Value): null. codes_summary
         * (Optional): {@link PromotionCodesSummaryPreviousAttributes} or null. Read-only rollup of
         * this promotion's codes. Present only on code-gated promotions; automatic promotions omit
         * it. codes_summary.anyOf[1] (Value): {@link PromotionCodesSummaryPreviousAttributes}.
         * codes_summary.anyOf[2] (Value): null. combines_with (Optional): {@link
         * PromotionCombinesWithPreviousAttributes} or null. Which promotion discount classes this
         * promotion may share an order with. Both promotions must allow each other's class. Manual
         * discounts are ignored. See Promotion for the evaluation order. combines_with.anyOf[1]
         * (Value): {@link PromotionCombinesWithPreviousAttributes}. combines_with.anyOf[2]
         * (Value): null. created_at (Optional): string or null. When the promotion was created, as
         * an RFC3339 timestamp. created_at.anyOf[1] (Value): string. When the promotion was
         * created, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. description (Optional): string or null. Optional
         * description of the promotion for your own records. description.anyOf[1] (Value): string.
         * Optional description of the promotion for your own records. description.anyOf[2]
         * (Value): null. discount_class (Optional): string or null. Whether the promotion
         * discounts the order, individual line items, or service charges. Value enum: "order",
         * "line_item", "service_charge". discount_class.anyOf[1] (Value): string. Whether the
         * promotion discounts the order, individual line items, or service charges. Value enum:
         * "order", "line_item", "service_charge". discount_class.anyOf[2] (Value): null.
         * display_name (Optional): string or null. Buyer-facing promotion name shown in checkout
         * and order discount surfaces. display_name.anyOf[1] (Value): string. Buyer-facing
         * promotion name shown in checkout and order discount surfaces. display_name.anyOf[2]
         * (Value): null. eligibility_rules (Optional): {@link
         * PromotionRuleGroupPreviousAttributes} or null. Conditions an order must satisfy for the
         * promotion to apply. Omitted when the promotion has no eligibility conditions.
         * eligibility_rules.anyOf[1] (Value): {@link PromotionRuleGroupPreviousAttributes}. A rule
         * group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
         * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no
         * rules, or send null where the field is clearable. Responses list rules before nested
         * groups. Under any, a nested group containing only one rule reads back as that rule.
         * Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope.
         * These deterministic normalizations stabilize after one round trip.
         * matched_items.subtotal sums the line items matched by the line_item.* rules in the same
         * all group, including its nested groups. eligibility_rules.anyOf[2] (Value): null.
         * exclusivity (Optional): {@link PromotionExclusivityPreviousAttributes} or null. Optional
         * group and priority used to choose one promotion from competing promotions in the same
         * group. See Promotion for the evaluation order. exclusivity.anyOf[1] (Value): {@link
         * PromotionExclusivityPreviousAttributes}. exclusivity.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null. max_uses
         * (Optional): integer or null. Maximum number of redemptions across all codes and
         * automatic applications. Omitted when there is no redemption limit. max_uses.anyOf[1]
         * (Value): integer. Maximum number of redemptions across all codes and automatic
         * applications. Omitted when there is no redemption limit. Format: int64.
         * max_uses.anyOf[2] (Value): null. max_uses_per_customer (Optional): integer or null.
         * Maximum reserved and redeemed uses per identified customer across every code and
         * automatic or ID-based application. Checked atomically when payment starts. Failed,
         * canceled, or expired attempts release their reservation; refunds do not restore uses.
         * Counts only within the same merchant and environment; live and test mode are separate.
         * Without an identified customer, returns 409 PROMOTION_DECLINED with reason
         * customer_required. Null when there is no per-customer limit.
         * max_uses_per_customer.anyOf[1] (Value): integer. Maximum reserved and redeemed uses per
         * identified customer across every code and automatic or ID-based application. Checked
         * atomically when payment starts. Failed, canceled, or expired attempts release their
         * reservation; refunds do not restore uses. Counts only within the same merchant and
         * environment; live and test mode are separate. Without an identified customer, returns
         * 409 PROMOTION_DECLINED with reason customer_required. Null when there is no per-customer
         * limit. Format: int64. minimum: 1. max_uses_per_customer.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. Identifier of the merchant that owns the
         * promotion. merchant_id.anyOf[1] (Value): string. Identifier of the merchant that owns
         * the promotion. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value):
         * null. metadata (Optional): {@link MetadataMap} or null. Key-value data you attach to the
         * promotion. metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value):
         * null. name (Optional): string or null. Internal promotion name for dashboards,
         * searching, and reporting. name.anyOf[1] (Value): string. Internal promotion name for
         * dashboards, searching, and reporting. name.anyOf[2] (Value): null. promotion_id
         * (Optional): string or null. Unique identifier for the promotion. promotion_id.anyOf[1]
         * (Value): string. Unique identifier for the promotion. Example:
         * "promo_01KEZF7C00QQ8EZ74BDYSZ315V". promotion_id.anyOf[2] (Value): null. redemption_type
         * (Optional): string or null. Whether the promotion applies automatically when its rules
         * match or requires a promotion code. Value enum: "automatic", "code".
         * redemption_type.anyOf[1] (Value): string. Whether the promotion applies automatically
         * when its rules match or requires a promotion code. Value enum: "automatic", "code".
         * redemption_type.anyOf[2] (Value): null. schedule (Optional): {@link
         * PromotionSchedulePreviousAttributes} or null. Optional start and end times that limit
         * when the promotion can apply. schedule.anyOf[1] (Value): {@link
         * PromotionSchedulePreviousAttributes}. schedule.anyOf[2] (Value): null. status
         * (Optional): string or null. Lifecycle status. Set active or inactive with PATCH; DELETE
         * sets archived. An active promotion can still be unavailable: read available. Value enum:
         * "active", "inactive", "archived". status.anyOf[1] (Value): string. Lifecycle status. Set
         * active or inactive with PATCH; DELETE sets archived. An active promotion can still be
         * unavailable: read available. Value enum: "active", "inactive", "archived".
         * status.anyOf[2] (Value): null. unavailable_reason (Optional): string or null. Why
         * available is false. Present only when available is false. Value enum: "inactive",
         * "archived", "not_yet_started", "expired", "exhausted", "no_active_codes".
         * unavailable_reason.anyOf[1] (Value): string. Why available is false. Present only when
         * available is false. Value enum: "inactive", "archived", "not_yet_started", "expired",
         * "exhausted", "no_active_codes". unavailable_reason.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. When the promotion was last updated, as an RFC3339
         * timestamp. updated_at.anyOf[1] (Value): string. When the promotion was last updated, as
         * an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. uses_count (Optional): integer or null. Number of
         * times the promotion has been redeemed. uses_count.anyOf[1] (Value): integer. Number of
         * times the promotion has been redeemed. Format: int64. uses_count.anyOf[2] (Value): null.
         * version (Optional): integer or null. Persisted owned-state version. Clock-based
         * availability and expanded resources do not advance this counter. version.anyOf[1]
         * (Value): integer. Persisted owned-state version. Clock-based availability and expanded
         * resources do not advance this counter. Format: uint64. minimum: 1. version.anyOf[2]
         * (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Discount effect and how it applies to eligible items or charges. anyOf[1] (Value):
             * {@link PromotionApplicationMethodPreviousAttributes}. A flat application method
             * whose type selects its effect fields. anyOf[2] (Value): null.
             */
            "application_method"?: ((PromotionApplicationMethodPreviousAttributes) | (null) | (unknown));
            /**
             * Whether the promotion can apply right now: it is active, inside its schedule, under
             * its max_uses, and, when code-gated, has at least one redeemable code. anyOf[1]
             * (Value): boolean. Whether the promotion can apply right now: it is active, inside
             * its schedule, under its max_uses, and, when code-gated, has at least one redeemable
             * code. anyOf[2] (Value): null.
             */
            "available"?: ((boolean) | (null));
            /**
             * Read-only rollup of this promotion's codes. Present only on code-gated promotions;
             * automatic promotions omit it. anyOf[1] (Value): {@link
             * PromotionCodesSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "codes_summary"?: ((PromotionCodesSummaryPreviousAttributes) | (null));
            /**
             * Which promotion discount classes this promotion may share an order with. Both
             * promotions must allow each other's class. Manual discounts are ignored. See
             * Promotion for the evaluation order. anyOf[1] (Value): {@link
             * PromotionCombinesWithPreviousAttributes}. anyOf[2] (Value): null.
             */
            "combines_with"?: ((PromotionCombinesWithPreviousAttributes) | (null));
            /**
             * When the promotion was created, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When the promotion was created, as an RFC3339 timestamp. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Optional description of the promotion for your own records. anyOf[1] (Value):
             * string. Optional description of the promotion for your own records. anyOf[2]
             * (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Whether the promotion discounts the order, individual line items, or service
             * charges. Value enum: "order", "line_item", "service_charge". anyOf[1] (Value):
             * string. Whether the promotion discounts the order, individual line items, or service
             * charges. Value enum: "order", "line_item", "service_charge". anyOf[2] (Value): null.
             */
            "discount_class"?: (("order" | "line_item" | "service_charge" | (string & {})) | (null));
            /**
             * Buyer-facing promotion name shown in checkout and order discount surfaces. anyOf[1]
             * (Value): string. Buyer-facing promotion name shown in checkout and order discount
             * surfaces. anyOf[2] (Value): null.
             */
            "display_name"?: ((string) | (null));
            /**
             * Conditions an order must satisfy for the promotion to apply. Omitted when the
             * promotion has no eligibility conditions. anyOf[1] (Value): {@link
             * PromotionRuleGroupPreviousAttributes}. A rule group is an object with exactly one
             * nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty
             * groups, and a rules key are invalid. Omit the field for no rules, or send null where
             * the field is clearable. Responses list rules before nested groups. Under any, a
             * nested group containing only one rule reads back as that rule. Under all, nested
             * groups keep their boundaries to preserve matched_items.subtotal scope. These
             * deterministic normalizations stabilize after one round trip. matched_items.subtotal
             * sums the line items matched by the line_item.* rules in the same all group,
             * including its nested groups. anyOf[2] (Value): null.
             */
            "eligibility_rules"?: ((PromotionRuleGroupPreviousAttributes) | (null) | (unknown));
            /**
             * Optional group and priority used to choose one promotion from competing promotions
             * in the same group. See Promotion for the evaluation order. anyOf[1] (Value): {@link
             * PromotionExclusivityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "exclusivity"?: ((PromotionExclusivityPreviousAttributes) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Maximum number of redemptions across all codes and automatic applications. Omitted
             * when there is no redemption limit. anyOf[1] (Value): integer. Maximum number of
             * redemptions across all codes and automatic applications. Omitted when there is no
             * redemption limit. Format: int64. anyOf[2] (Value): null.
             */
            "max_uses"?: ((number) | (null));
            /**
             * Maximum reserved and redeemed uses per identified customer across every code and
             * automatic or ID-based application. Checked atomically when payment starts. Failed,
             * canceled, or expired attempts release their reservation; refunds do not restore
             * uses. Counts only within the same merchant and environment; live and test mode are
             * separate. Without an identified customer, returns 409 PROMOTION_DECLINED with reason
             * customer_required. Null when there is no per-customer limit. anyOf[1] (Value):
             * integer. Maximum reserved and redeemed uses per identified customer across every
             * code and automatic or ID-based application. Checked atomically when payment starts.
             * Failed, canceled, or expired attempts release their reservation; refunds do not
             * restore uses. Counts only within the same merchant and environment; live and test
             * mode are separate. Without an identified customer, returns 409 PROMOTION_DECLINED
             * with reason customer_required. Null when there is no per-customer limit. Format:
             * int64. minimum: 1. anyOf[2] (Value): null.
             */
            "max_uses_per_customer"?: ((number) | (null));
            /**
             * Identifier of the merchant that owns the promotion. anyOf[1] (Value): string.
             * Identifier of the merchant that owns the promotion. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Key-value data you attach to the promotion. anyOf[1] (Value): {@link MetadataMap}.
             * anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Internal promotion name for dashboards, searching, and reporting. anyOf[1] (Value):
             * string. Internal promotion name for dashboards, searching, and reporting. anyOf[2]
             * (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Unique identifier for the promotion. anyOf[1] (Value): string. Unique identifier for
             * the promotion. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V". anyOf[2] (Value): null.
             */
            "promotion_id"?: ((string) | (null));
            /**
             * Whether the promotion applies automatically when its rules match or requires a
             * promotion code. Value enum: "automatic", "code". anyOf[1] (Value): string. Whether
             * the promotion applies automatically when its rules match or requires a promotion
             * code. Value enum: "automatic", "code". anyOf[2] (Value): null.
             */
            "redemption_type"?: (("automatic" | "code" | (string & {})) | (null));
            /**
             * Optional start and end times that limit when the promotion can apply. anyOf[1]
             * (Value): {@link PromotionSchedulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "schedule"?: ((PromotionSchedulePreviousAttributes) | (null));
            /**
             * Lifecycle status. Set active or inactive with PATCH; DELETE sets archived. An active
             * promotion can still be unavailable: read available. Value enum: "active",
             * "inactive", "archived". anyOf[1] (Value): string. Lifecycle status. Set active or
             * inactive with PATCH; DELETE sets archived. An active promotion can still be
             * unavailable: read available. Value enum: "active", "inactive", "archived". anyOf[2]
             * (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * Why available is false. Present only when available is false. Value enum:
             * "inactive", "archived", "not_yet_started", "expired", "exhausted",
             * "no_active_codes". anyOf[1] (Value): string. Why available is false. Present only
             * when available is false. Value enum: "inactive", "archived", "not_yet_started",
             * "expired", "exhausted", "no_active_codes". anyOf[2] (Value): null.
             */
            "unavailable_reason"?: (("inactive"
                | "archived"
                | "not_yet_started"
                | "expired"
                | "exhausted"
                | "no_active_codes"
                | (string & {}))
                | (null));
            /**
             * When the promotion was last updated, as an RFC3339 timestamp. anyOf[1] (Value):
             * string. When the promotion was last updated, as an RFC3339 timestamp. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Number of times the promotion has been redeemed. anyOf[1] (Value): integer. Number
             * of times the promotion has been redeemed. Format: int64. anyOf[2] (Value): null.
             */
            "uses_count"?: ((number) | (null));
            /**
             * Persisted owned-state version. Clock-based availability and expanded resources do
             * not advance this counter. anyOf[1] (Value): integer. Persisted owned-state version.
             * Clock-based availability and expanded resources do not advance this counter. Format:
             * uint64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "promotion.updated". */
    "event_type"?: "promotion.updated";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `promotion.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type PromotionUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): {@link WebhookPromotion}. The resource snapshot, without expansions.
     * Webhooks omit these fields: `codes`. previous_attributes (Optional): object. Previous values
     * of changed top-level fields in data.object, at this delivery's API version. Nested changes
     * include the whole previous top-level value. A value is null when the field was absent before
     * the change. Omitted when Flint did not record the previous state, including synthetic test
     * events. previous_attributes.application_method (Optional): {@link
     * PromotionApplicationMethodPreviousAttributes} or null. Discount effect and how it applies to
     * eligible items or charges. previous_attributes.application_method.anyOf[1] (Value): {@link
     * PromotionApplicationMethodPreviousAttributes}. A flat application method whose type selects
     * its effect fields. previous_attributes.application_method.anyOf[2] (Value): null.
     * previous_attributes.available (Optional): boolean or null. Whether the promotion can apply
     * right now: it is active, inside its schedule, under its max_uses, and, when code-gated, has
     * at least one redeemable code. previous_attributes.available.anyOf[1] (Value): boolean.
     * Whether the promotion can apply right now: it is active, inside its schedule, under its
     * max_uses, and, when code-gated, has at least one redeemable code.
     * previous_attributes.available.anyOf[2] (Value): null. previous_attributes.codes_summary
     * (Optional): {@link PromotionCodesSummaryPreviousAttributes} or null. Read-only rollup of
     * this promotion's codes. Present only on code-gated promotions; automatic promotions omit it.
     * previous_attributes.codes_summary.anyOf[1] (Value): {@link
     * PromotionCodesSummaryPreviousAttributes}. previous_attributes.codes_summary.anyOf[2]
     * (Value): null. previous_attributes.combines_with (Optional): {@link
     * PromotionCombinesWithPreviousAttributes} or null. Which promotion discount classes this
     * promotion may share an order with. Both promotions must allow each other's class. Manual
     * discounts are ignored. See Promotion for the evaluation order.
     * previous_attributes.combines_with.anyOf[1] (Value): {@link
     * PromotionCombinesWithPreviousAttributes}. previous_attributes.combines_with.anyOf[2]
     * (Value): null. previous_attributes.created_at (Optional): string or null. When the promotion
     * was created, as an RFC3339 timestamp. previous_attributes.created_at.anyOf[1] (Value):
     * string. When the promotion was created, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null.
     * previous_attributes.description (Optional): string or null. Optional description of the
     * promotion for your own records. previous_attributes.description.anyOf[1] (Value): string.
     * Optional description of the promotion for your own records.
     * previous_attributes.description.anyOf[2] (Value): null. previous_attributes.discount_class
     * (Optional): string or null. Whether the promotion discounts the order, individual line
     * items, or service charges. Value enum: "order", "line_item", "service_charge".
     * previous_attributes.discount_class.anyOf[1] (Value): string. Whether the promotion discounts
     * the order, individual line items, or service charges. Value enum: "order", "line_item",
     * "service_charge". previous_attributes.discount_class.anyOf[2] (Value): null.
     * previous_attributes.display_name (Optional): string or null. Buyer-facing promotion name
     * shown in checkout and order discount surfaces. previous_attributes.display_name.anyOf[1]
     * (Value): string. Buyer-facing promotion name shown in checkout and order discount surfaces.
     * previous_attributes.display_name.anyOf[2] (Value): null.
     * previous_attributes.eligibility_rules (Optional): {@link
     * PromotionRuleGroupPreviousAttributes} or null. Conditions an order must satisfy for the
     * promotion to apply. Omitted when the promotion has no eligibility conditions.
     * previous_attributes.eligibility_rules.anyOf[1] (Value): {@link
     * PromotionRuleGroupPreviousAttributes}. A rule group is an object with exactly one nonempty
     * all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key
     * are invalid. Omit the field for no rules, or send null where the field is clearable.
     * Responses list rules before nested groups. Under any, a nested group containing only one
     * rule reads back as that rule. Under all, nested groups keep their boundaries to preserve
     * matched_items.subtotal scope. These deterministic normalizations stabilize after one round
     * trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the
     * same all group, including its nested groups. previous_attributes.eligibility_rules.anyOf[2]
     * (Value): null. previous_attributes.exclusivity (Optional): {@link
     * PromotionExclusivityPreviousAttributes} or null. Optional group and priority used to choose
     * one promotion from competing promotions in the same group. See Promotion for the evaluation
     * order. previous_attributes.exclusivity.anyOf[1] (Value): {@link
     * PromotionExclusivityPreviousAttributes}. previous_attributes.exclusivity.anyOf[2] (Value):
     * null. previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.max_uses (Optional): integer or null. Maximum number of redemptions
     * across all codes and automatic applications. Omitted when there is no redemption limit.
     * previous_attributes.max_uses.anyOf[1] (Value): integer. Maximum number of redemptions across
     * all codes and automatic applications. Omitted when there is no redemption limit. Format:
     * int64. previous_attributes.max_uses.anyOf[2] (Value): null.
     * previous_attributes.max_uses_per_customer (Optional): integer or null. Maximum reserved and
     * redeemed uses per identified customer across every code and automatic or ID-based
     * application. Checked atomically when payment starts. Failed, canceled, or expired attempts
     * release their reservation; refunds do not restore uses. Counts only within the same merchant
     * and environment; live and test mode are separate. Without an identified customer, returns
     * 409 PROMOTION_DECLINED with reason customer_required. Null when there is no per-customer
     * limit. previous_attributes.max_uses_per_customer.anyOf[1] (Value): integer. Maximum reserved
     * and redeemed uses per identified customer across every code and automatic or ID-based
     * application. Checked atomically when payment starts. Failed, canceled, or expired attempts
     * release their reservation; refunds do not restore uses. Counts only within the same merchant
     * and environment; live and test mode are separate. Without an identified customer, returns
     * 409 PROMOTION_DECLINED with reason customer_required. Null when there is no per-customer
     * limit. Format: int64. minimum: 1. previous_attributes.max_uses_per_customer.anyOf[2]
     * (Value): null. previous_attributes.merchant_id (Optional): string or null. Identifier of the
     * merchant that owns the promotion. previous_attributes.merchant_id.anyOf[1] (Value): string.
     * Identifier of the merchant that owns the promotion. Example:
     * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". previous_attributes.merchant_id.anyOf[2] (Value): null.
     * previous_attributes.metadata (Optional): {@link MetadataMap} or null. Key-value data you
     * attach to the promotion. previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. Internal promotion name for dashboards, searching, and reporting.
     * previous_attributes.name.anyOf[1] (Value): string. Internal promotion name for dashboards,
     * searching, and reporting. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.promotion_id (Optional): string or null. Unique identifier for the
     * promotion. previous_attributes.promotion_id.anyOf[1] (Value): string. Unique identifier for
     * the promotion. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V".
     * previous_attributes.promotion_id.anyOf[2] (Value): null. previous_attributes.redemption_type
     * (Optional): string or null. Whether the promotion applies automatically when its rules match
     * or requires a promotion code. Value enum: "automatic", "code".
     * previous_attributes.redemption_type.anyOf[1] (Value): string. Whether the promotion applies
     * automatically when its rules match or requires a promotion code. Value enum: "automatic",
     * "code". previous_attributes.redemption_type.anyOf[2] (Value): null.
     * previous_attributes.schedule (Optional): {@link PromotionSchedulePreviousAttributes} or
     * null. Optional start and end times that limit when the promotion can apply.
     * previous_attributes.schedule.anyOf[1] (Value): {@link PromotionSchedulePreviousAttributes}.
     * previous_attributes.schedule.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Lifecycle status. Set active or inactive with PATCH; DELETE sets archived.
     * An active promotion can still be unavailable: read available. Value enum: "active",
     * "inactive", "archived". previous_attributes.status.anyOf[1] (Value): string. Lifecycle
     * status. Set active or inactive with PATCH; DELETE sets archived. An active promotion can
     * still be unavailable: read available. Value enum: "active", "inactive", "archived".
     * previous_attributes.status.anyOf[2] (Value): null. previous_attributes.unavailable_reason
     * (Optional): string or null. Why available is false. Present only when available is false.
     * Value enum: "inactive", "archived", "not_yet_started", "expired", "exhausted",
     * "no_active_codes". previous_attributes.unavailable_reason.anyOf[1] (Value): string. Why
     * available is false. Present only when available is false. Value enum: "inactive",
     * "archived", "not_yet_started", "expired", "exhausted", "no_active_codes".
     * previous_attributes.unavailable_reason.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. When the promotion was last
     * updated, as an RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string.
     * When the promotion was last updated, as an RFC3339 timestamp. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null.
     * previous_attributes.uses_count (Optional): integer or null. Number of times the promotion
     * has been redeemed. previous_attributes.uses_count.anyOf[1] (Value): integer. Number of times
     * the promotion has been redeemed. Format: int64. previous_attributes.uses_count.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Persisted
     * owned-state version. Clock-based availability and expanded resources do not advance this
     * counter. previous_attributes.version.anyOf[1] (Value): integer. Persisted owned-state
     * version. Clock-based availability and expanded resources do not advance this counter.
     * Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /** The resource snapshot, without expansions. Webhooks omit these fields: `codes`. */
        "object": WebhookPromotion;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. application_method (Optional): {@link
         * PromotionApplicationMethodPreviousAttributes} or null. Discount effect and how it
         * applies to eligible items or charges. application_method.anyOf[1] (Value): {@link
         * PromotionApplicationMethodPreviousAttributes}. A flat application method whose type
         * selects its effect fields. application_method.anyOf[2] (Value): null. available
         * (Optional): boolean or null. Whether the promotion can apply right now: it is active,
         * inside its schedule, under its max_uses, and, when code-gated, has at least one
         * redeemable code. available.anyOf[1] (Value): boolean. Whether the promotion can apply
         * right now: it is active, inside its schedule, under its max_uses, and, when code-gated,
         * has at least one redeemable code. available.anyOf[2] (Value): null. codes_summary
         * (Optional): {@link PromotionCodesSummaryPreviousAttributes} or null. Read-only rollup of
         * this promotion's codes. Present only on code-gated promotions; automatic promotions omit
         * it. codes_summary.anyOf[1] (Value): {@link PromotionCodesSummaryPreviousAttributes}.
         * codes_summary.anyOf[2] (Value): null. combines_with (Optional): {@link
         * PromotionCombinesWithPreviousAttributes} or null. Which promotion discount classes this
         * promotion may share an order with. Both promotions must allow each other's class. Manual
         * discounts are ignored. See Promotion for the evaluation order. combines_with.anyOf[1]
         * (Value): {@link PromotionCombinesWithPreviousAttributes}. combines_with.anyOf[2]
         * (Value): null. created_at (Optional): string or null. When the promotion was created, as
         * an RFC3339 timestamp. created_at.anyOf[1] (Value): string. When the promotion was
         * created, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. description (Optional): string or null. Optional
         * description of the promotion for your own records. description.anyOf[1] (Value): string.
         * Optional description of the promotion for your own records. description.anyOf[2]
         * (Value): null. discount_class (Optional): string or null. Whether the promotion
         * discounts the order, individual line items, or service charges. Value enum: "order",
         * "line_item", "service_charge". discount_class.anyOf[1] (Value): string. Whether the
         * promotion discounts the order, individual line items, or service charges. Value enum:
         * "order", "line_item", "service_charge". discount_class.anyOf[2] (Value): null.
         * display_name (Optional): string or null. Buyer-facing promotion name shown in checkout
         * and order discount surfaces. display_name.anyOf[1] (Value): string. Buyer-facing
         * promotion name shown in checkout and order discount surfaces. display_name.anyOf[2]
         * (Value): null. eligibility_rules (Optional): {@link
         * PromotionRuleGroupPreviousAttributes} or null. Conditions an order must satisfy for the
         * promotion to apply. Omitted when the promotion has no eligibility conditions.
         * eligibility_rules.anyOf[1] (Value): {@link PromotionRuleGroupPreviousAttributes}. A rule
         * group is an object with exactly one nonempty all (AND) or any (OR) array of rules or
         * nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no
         * rules, or send null where the field is clearable. Responses list rules before nested
         * groups. Under any, a nested group containing only one rule reads back as that rule.
         * Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope.
         * These deterministic normalizations stabilize after one round trip.
         * matched_items.subtotal sums the line items matched by the line_item.* rules in the same
         * all group, including its nested groups. eligibility_rules.anyOf[2] (Value): null.
         * exclusivity (Optional): {@link PromotionExclusivityPreviousAttributes} or null. Optional
         * group and priority used to choose one promotion from competing promotions in the same
         * group. See Promotion for the evaluation order. exclusivity.anyOf[1] (Value): {@link
         * PromotionExclusivityPreviousAttributes}. exclusivity.anyOf[2] (Value): null.
         * external_reference_id (Optional): string or null. Caller-owned identifier for this
         * resource in an external system. external_reference_id.anyOf[1] (Value): string.
         * Caller-owned identifier for this resource in an external system. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null. max_uses
         * (Optional): integer or null. Maximum number of redemptions across all codes and
         * automatic applications. Omitted when there is no redemption limit. max_uses.anyOf[1]
         * (Value): integer. Maximum number of redemptions across all codes and automatic
         * applications. Omitted when there is no redemption limit. Format: int64.
         * max_uses.anyOf[2] (Value): null. max_uses_per_customer (Optional): integer or null.
         * Maximum reserved and redeemed uses per identified customer across every code and
         * automatic or ID-based application. Checked atomically when payment starts. Failed,
         * canceled, or expired attempts release their reservation; refunds do not restore uses.
         * Counts only within the same merchant and environment; live and test mode are separate.
         * Without an identified customer, returns 409 PROMOTION_DECLINED with reason
         * customer_required. Null when there is no per-customer limit.
         * max_uses_per_customer.anyOf[1] (Value): integer. Maximum reserved and redeemed uses per
         * identified customer across every code and automatic or ID-based application. Checked
         * atomically when payment starts. Failed, canceled, or expired attempts release their
         * reservation; refunds do not restore uses. Counts only within the same merchant and
         * environment; live and test mode are separate. Without an identified customer, returns
         * 409 PROMOTION_DECLINED with reason customer_required. Null when there is no per-customer
         * limit. Format: int64. minimum: 1. max_uses_per_customer.anyOf[2] (Value): null.
         * merchant_id (Optional): string or null. Identifier of the merchant that owns the
         * promotion. merchant_id.anyOf[1] (Value): string. Identifier of the merchant that owns
         * the promotion. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value):
         * null. metadata (Optional): {@link MetadataMap} or null. Key-value data you attach to the
         * promotion. metadata.anyOf[1] (Value): {@link MetadataMap}. metadata.anyOf[2] (Value):
         * null. name (Optional): string or null. Internal promotion name for dashboards,
         * searching, and reporting. name.anyOf[1] (Value): string. Internal promotion name for
         * dashboards, searching, and reporting. name.anyOf[2] (Value): null. promotion_id
         * (Optional): string or null. Unique identifier for the promotion. promotion_id.anyOf[1]
         * (Value): string. Unique identifier for the promotion. Example:
         * "promo_01KEZF7C00QQ8EZ74BDYSZ315V". promotion_id.anyOf[2] (Value): null. redemption_type
         * (Optional): string or null. Whether the promotion applies automatically when its rules
         * match or requires a promotion code. Value enum: "automatic", "code".
         * redemption_type.anyOf[1] (Value): string. Whether the promotion applies automatically
         * when its rules match or requires a promotion code. Value enum: "automatic", "code".
         * redemption_type.anyOf[2] (Value): null. schedule (Optional): {@link
         * PromotionSchedulePreviousAttributes} or null. Optional start and end times that limit
         * when the promotion can apply. schedule.anyOf[1] (Value): {@link
         * PromotionSchedulePreviousAttributes}. schedule.anyOf[2] (Value): null. status
         * (Optional): string or null. Lifecycle status. Set active or inactive with PATCH; DELETE
         * sets archived. An active promotion can still be unavailable: read available. Value enum:
         * "active", "inactive", "archived". status.anyOf[1] (Value): string. Lifecycle status. Set
         * active or inactive with PATCH; DELETE sets archived. An active promotion can still be
         * unavailable: read available. Value enum: "active", "inactive", "archived".
         * status.anyOf[2] (Value): null. unavailable_reason (Optional): string or null. Why
         * available is false. Present only when available is false. Value enum: "inactive",
         * "archived", "not_yet_started", "expired", "exhausted", "no_active_codes".
         * unavailable_reason.anyOf[1] (Value): string. Why available is false. Present only when
         * available is false. Value enum: "inactive", "archived", "not_yet_started", "expired",
         * "exhausted", "no_active_codes". unavailable_reason.anyOf[2] (Value): null. updated_at
         * (Optional): string or null. When the promotion was last updated, as an RFC3339
         * timestamp. updated_at.anyOf[1] (Value): string. When the promotion was last updated, as
         * an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. uses_count (Optional): integer or null. Number of
         * times the promotion has been redeemed. uses_count.anyOf[1] (Value): integer. Number of
         * times the promotion has been redeemed. Format: int64. uses_count.anyOf[2] (Value): null.
         * version (Optional): integer or null. Persisted owned-state version. Clock-based
         * availability and expanded resources do not advance this counter. version.anyOf[1]
         * (Value): integer. Persisted owned-state version. Clock-based availability and expanded
         * resources do not advance this counter. Format: uint64. minimum: 1. version.anyOf[2]
         * (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Discount effect and how it applies to eligible items or charges. anyOf[1] (Value):
             * {@link PromotionApplicationMethodPreviousAttributes}. A flat application method
             * whose type selects its effect fields. anyOf[2] (Value): null.
             */
            "application_method"?: ((PromotionApplicationMethodPreviousAttributes) | (null) | (unknown));
            /**
             * Whether the promotion can apply right now: it is active, inside its schedule, under
             * its max_uses, and, when code-gated, has at least one redeemable code. anyOf[1]
             * (Value): boolean. Whether the promotion can apply right now: it is active, inside
             * its schedule, under its max_uses, and, when code-gated, has at least one redeemable
             * code. anyOf[2] (Value): null.
             */
            "available"?: ((boolean) | (null));
            /**
             * Read-only rollup of this promotion's codes. Present only on code-gated promotions;
             * automatic promotions omit it. anyOf[1] (Value): {@link
             * PromotionCodesSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "codes_summary"?: ((PromotionCodesSummaryPreviousAttributes) | (null));
            /**
             * Which promotion discount classes this promotion may share an order with. Both
             * promotions must allow each other's class. Manual discounts are ignored. See
             * Promotion for the evaluation order. anyOf[1] (Value): {@link
             * PromotionCombinesWithPreviousAttributes}. anyOf[2] (Value): null.
             */
            "combines_with"?: ((PromotionCombinesWithPreviousAttributes) | (null));
            /**
             * When the promotion was created, as an RFC3339 timestamp. anyOf[1] (Value): string.
             * When the promotion was created, as an RFC3339 timestamp. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Optional description of the promotion for your own records. anyOf[1] (Value):
             * string. Optional description of the promotion for your own records. anyOf[2]
             * (Value): null.
             */
            "description"?: ((string) | (null));
            /**
             * Whether the promotion discounts the order, individual line items, or service
             * charges. Value enum: "order", "line_item", "service_charge". anyOf[1] (Value):
             * string. Whether the promotion discounts the order, individual line items, or service
             * charges. Value enum: "order", "line_item", "service_charge". anyOf[2] (Value): null.
             */
            "discount_class"?: (("order" | "line_item" | "service_charge" | (string & {})) | (null));
            /**
             * Buyer-facing promotion name shown in checkout and order discount surfaces. anyOf[1]
             * (Value): string. Buyer-facing promotion name shown in checkout and order discount
             * surfaces. anyOf[2] (Value): null.
             */
            "display_name"?: ((string) | (null));
            /**
             * Conditions an order must satisfy for the promotion to apply. Omitted when the
             * promotion has no eligibility conditions. anyOf[1] (Value): {@link
             * PromotionRuleGroupPreviousAttributes}. A rule group is an object with exactly one
             * nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty
             * groups, and a rules key are invalid. Omit the field for no rules, or send null where
             * the field is clearable. Responses list rules before nested groups. Under any, a
             * nested group containing only one rule reads back as that rule. Under all, nested
             * groups keep their boundaries to preserve matched_items.subtotal scope. These
             * deterministic normalizations stabilize after one round trip. matched_items.subtotal
             * sums the line items matched by the line_item.* rules in the same all group,
             * including its nested groups. anyOf[2] (Value): null.
             */
            "eligibility_rules"?: ((PromotionRuleGroupPreviousAttributes) | (null) | (unknown));
            /**
             * Optional group and priority used to choose one promotion from competing promotions
             * in the same group. See Promotion for the evaluation order. anyOf[1] (Value): {@link
             * PromotionExclusivityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "exclusivity"?: ((PromotionExclusivityPreviousAttributes) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Maximum number of redemptions across all codes and automatic applications. Omitted
             * when there is no redemption limit. anyOf[1] (Value): integer. Maximum number of
             * redemptions across all codes and automatic applications. Omitted when there is no
             * redemption limit. Format: int64. anyOf[2] (Value): null.
             */
            "max_uses"?: ((number) | (null));
            /**
             * Maximum reserved and redeemed uses per identified customer across every code and
             * automatic or ID-based application. Checked atomically when payment starts. Failed,
             * canceled, or expired attempts release their reservation; refunds do not restore
             * uses. Counts only within the same merchant and environment; live and test mode are
             * separate. Without an identified customer, returns 409 PROMOTION_DECLINED with reason
             * customer_required. Null when there is no per-customer limit. anyOf[1] (Value):
             * integer. Maximum reserved and redeemed uses per identified customer across every
             * code and automatic or ID-based application. Checked atomically when payment starts.
             * Failed, canceled, or expired attempts release their reservation; refunds do not
             * restore uses. Counts only within the same merchant and environment; live and test
             * mode are separate. Without an identified customer, returns 409 PROMOTION_DECLINED
             * with reason customer_required. Null when there is no per-customer limit. Format:
             * int64. minimum: 1. anyOf[2] (Value): null.
             */
            "max_uses_per_customer"?: ((number) | (null));
            /**
             * Identifier of the merchant that owns the promotion. anyOf[1] (Value): string.
             * Identifier of the merchant that owns the promotion. Example:
             * "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Key-value data you attach to the promotion. anyOf[1] (Value): {@link MetadataMap}.
             * anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Internal promotion name for dashboards, searching, and reporting. anyOf[1] (Value):
             * string. Internal promotion name for dashboards, searching, and reporting. anyOf[2]
             * (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Unique identifier for the promotion. anyOf[1] (Value): string. Unique identifier for
             * the promotion. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V". anyOf[2] (Value): null.
             */
            "promotion_id"?: ((string) | (null));
            /**
             * Whether the promotion applies automatically when its rules match or requires a
             * promotion code. Value enum: "automatic", "code". anyOf[1] (Value): string. Whether
             * the promotion applies automatically when its rules match or requires a promotion
             * code. Value enum: "automatic", "code". anyOf[2] (Value): null.
             */
            "redemption_type"?: (("automatic" | "code" | (string & {})) | (null));
            /**
             * Optional start and end times that limit when the promotion can apply. anyOf[1]
             * (Value): {@link PromotionSchedulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "schedule"?: ((PromotionSchedulePreviousAttributes) | (null));
            /**
             * Lifecycle status. Set active or inactive with PATCH; DELETE sets archived. An active
             * promotion can still be unavailable: read available. Value enum: "active",
             * "inactive", "archived". anyOf[1] (Value): string. Lifecycle status. Set active or
             * inactive with PATCH; DELETE sets archived. An active promotion can still be
             * unavailable: read available. Value enum: "active", "inactive", "archived". anyOf[2]
             * (Value): null.
             */
            "status"?: (("active" | "inactive" | "archived" | (string & {})) | (null));
            /**
             * Why available is false. Present only when available is false. Value enum:
             * "inactive", "archived", "not_yet_started", "expired", "exhausted",
             * "no_active_codes". anyOf[1] (Value): string. Why available is false. Present only
             * when available is false. Value enum: "inactive", "archived", "not_yet_started",
             * "expired", "exhausted", "no_active_codes". anyOf[2] (Value): null.
             */
            "unavailable_reason"?: (("inactive"
                | "archived"
                | "not_yet_started"
                | "expired"
                | "exhausted"
                | "no_active_codes"
                | (string & {}))
                | (null));
            /**
             * When the promotion was last updated, as an RFC3339 timestamp. anyOf[1] (Value):
             * string. When the promotion was last updated, as an RFC3339 timestamp. Format:
             * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Number of times the promotion has been redeemed. anyOf[1] (Value): integer. Number
             * of times the promotion has been redeemed. Format: int64. anyOf[2] (Value): null.
             */
            "uses_count"?: ((number) | (null));
            /**
             * Persisted owned-state version. Clock-based availability and expanded resources do
             * not advance this counter. anyOf[1] (Value): integer. Persisted owned-state version.
             * Clock-based availability and expanded resources do not advance this counter. Format:
             * uint64. minimum: 1. anyOf[2] (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "promotion.updated". */
    "event_type"?: "promotion.updated";
});
export type PromotionsCreateParams = (InputValue<CreatePromotionRequestInput>)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type PromotionsDeleteParams = CategoriesDeleteParams;
export type PromotionsGetParams = DisputesAcceptParams;
export type PromotionsListParams = {
    /**
     * Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: 1. maximum:
     * 100. Default: 20.
     */
    "page_size"?: InputValue<number>;
    /**
     * Opaque, signed next_page_token from the previous response, bound to the list and caller.
     * Omit on the first request. You may change `page_size` between pages. Reuse it with the same
     * endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered,
     * invalid, expired, or mismatched token returns a validation error.
     */
    "page_token"?: InputValue<string>;
    /**
     * Filter by status. Omitted, the list leaves out archived rows; name archived to include them.
     * Values are trimmed and deduplicated in first-seen order; empty or unknown entries are
     * rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "active",
     * "inactive", "archived". Value enum: "active", "inactive", "archived". anyOf[1] (Value):
     * Array of string. minItems: 1. [] enum: "active", "inactive", "archived". anyOf[1][] (Value):
     * string. Value enum: "active", "inactive", "archived". anyOf[2] (Value): string. Value enum:
     * "active", "inactive", "archived".
     */
    "status"?: InputValue<("active" | "inactive" | "archived") | readonly ("active" | "inactive" | "archived")[]>;
    /**
     * Filter by whether a promotion can apply now or why it cannot. available matches available:
     * true; every other value matches unavailable_reason. This filter is ANDed with status.
     * Archived promotions still require status=archived. Values are trimmed and deduplicated in
     * first-seen order; empty or unknown entries are rejected. Values within this filter are ORed;
     * separate filters are ANDed. [] enum: "available", "inactive", "archived", "not_yet_started",
     * "expired", "exhausted", "no_active_codes". Value enum: "available", "inactive", "archived",
     * "not_yet_started", "expired", "exhausted", "no_active_codes". anyOf[1] (Value): Array of
     * string. minItems: 1. [] enum: "available", "inactive", "archived", "not_yet_started",
     * "expired", "exhausted", "no_active_codes". anyOf[1][] (Value): string. Value enum:
     * "available", "inactive", "archived", "not_yet_started", "expired", "exhausted",
     * "no_active_codes". anyOf[2] (Value): string. Value enum: "available", "inactive",
     * "archived", "not_yet_started", "expired", "exhausted", "no_active_codes".
     */
    "availability"?: InputValue<("available"
        | "inactive"
        | "archived"
        | "not_yet_started"
        | "expired"
        | "exhausted"
        | "no_active_codes")
        | readonly ("available"
        | "inactive"
        | "archived"
        | "not_yet_started"
        | "expired"
        | "exhausted"
        | "no_active_codes")[]>;
    /**
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /**
     * Search across promotion ID, external reference ID, name, display name, description, and
     * promotion codes. Text fields match any part of the value, and %, _ and \ are ordinary
     * characters, not wildcards. IDs match from the start and need the type prefix, such as
     * promo_01.
     */
    "query"?: InputValue<string>;
    /**
     * Filter to promotions with an explicit product target rule. Universal promotions are not
     * included by catalog target filters. pattern: ^prod_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_id"?: InputValue<string>;
    /**
     * Filter to promotions with an explicit variant target rule. Universal promotions are not
     * included by catalog target filters. pattern: ^var_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id"?: InputValue<string>;
    /**
     * Filter to promotions with an explicit bundle target rule. Universal promotions are not
     * included by catalog target filters. pattern: ^bun_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "bun_01KEZF7C00TQ6S76Z6CVQF5SVN".
     */
    "bundle_id"?: InputValue<string>;
    /**
     * Filter to promotions with an explicit category target rule. Universal promotions are not
     * included by catalog target filters. maxLength: 100. pattern: ^[a-z0-9]+(-[a-z0-9]+)*$.
     */
    "category_handle"?: InputValue<string>;
    /**
     * Filter by promotion redemption type. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "automatic", "code". Value enum: "automatic", "code". anyOf[1]
     * (Value): Array of string. minItems: 1. [] enum: "automatic", "code". anyOf[1][] (Value):
     * string. Value enum: "automatic", "code". anyOf[2] (Value): string. Value enum: "automatic",
     * "code".
     */
    "redemption_type"?: InputValue<("automatic" | "code") | readonly ("automatic" | "code")[]>;
    /**
     * Filter by promotion discount class. Values are trimmed and deduplicated in first-seen order;
     * empty or unknown entries are rejected. Values within this filter are ORed; separate filters
     * are ANDed. [] enum: "order", "line_item", "service_charge". Value enum: "order",
     * "line_item", "service_charge". anyOf[1] (Value): Array of string. minItems: 1. [] enum:
     * "order", "line_item", "service_charge". anyOf[1][] (Value): string. Value enum: "order",
     * "line_item", "service_charge". anyOf[2] (Value): string. Value enum: "order", "line_item",
     * "service_charge".
     */
    "discount_class"?: InputValue<("order" | "line_item" | "service_charge") | readonly ("order" | "line_item" | "service_charge")[]>;
    /**
     * Field to sort by. Defaults to created_at; ties are broken by promotion_id. Default:
     * "created_at". Value enum: "name", "created_at", "updated_at".
     */
    "sort_by"?: InputValue<"name" | "created_at" | "updated_at">;
    /** Sort direction. Defaults to desc. Default: "desc". Value enum: "asc", "desc". */
    "sort_direction"?: InputValue<"asc" | "desc">;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /** Inclusive lower bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_before"?: InputValue<string | globalThis.Date>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type PromotionsUpdateParams = (InputValue<UpdatePromotionRequestInput>)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
/** The `catalog` variant of `PublicCatalogModifierInput`. */
export type PublicCatalogModifierInputCatalog = ({
    /**
     * ID of the modifier option the buyer chose. Required for `type: catalog`; omit for `type:
     * text`. minLength: 1. Example: "mod_01KEZF7C00SAWDZBQJX5H0XW1S".
     */
    "modifier_id": string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity"?: number;
    /**
     * The text the buyer entered for a text modifier group. Required for `type: text`; omit for
     * `type: catalog`. The text a buyer entered for a text modifier group.
     */
    "text"?: TextModifierRequest;
    /** Selects a catalog modifier or a text modifier. Value enum: "catalog". */
    "type": "catalog" | (string & {});
})
    & (({
    /** Selects a catalog modifier or a text modifier. Value enum: "catalog". */
    "type": "catalog" | (string & {});
    /**
     * ID of the modifier option the buyer chose. Required for `type: catalog`; omit for `type:
     * text`. minLength: 1. Example: "mod_01KEZF7C00SAWDZBQJX5H0XW1S".
     */
    "modifier_id": string;
}));
/** The `catalog` variant of `PublicCatalogModifierInput`. */
export type PublicCatalogModifierInputCatalogInput = ({
    /**
     * ID of the modifier option the buyer chose. Required for `type: catalog`; omit for `type:
     * text`. minLength: 1. Example: "mod_01KEZF7C00SAWDZBQJX5H0XW1S".
     */
    "modifier_id": string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity"?: number;
    /**
     * The text the buyer entered for a text modifier group. Required for `type: text`; omit for
     * `type: catalog`. The text a buyer entered for a text modifier group.
     */
    "text"?: PublicCatalogTextModifierRequestInput;
    /** Selects a catalog modifier or a text modifier. Value enum: "catalog". */
    "type": "catalog";
})
    & (({
    /** Selects a catalog modifier or a text modifier. Value enum: "catalog". */
    "type": ("catalog") & ("catalog");
    /**
     * ID of the modifier option the buyer chose. Required for `type: catalog`; omit for `type:
     * text`. minLength: 1. Example: "mod_01KEZF7C00SAWDZBQJX5H0XW1S".
     */
    "modifier_id": string;
})
    & ({
    "text"?: never;
}));
/** The `text` variant of `PublicCatalogModifierInput`. */
export type PublicCatalogModifierInputText = ({
    /**
     * ID of the modifier option the buyer chose. Required for `type: catalog`; omit for `type:
     * text`. minLength: 1. Example: "mod_01KEZF7C00SAWDZBQJX5H0XW1S".
     */
    "modifier_id"?: string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity"?: number;
    /**
     * The text the buyer entered for a text modifier group. Required for `type: text`; omit for
     * `type: catalog`. The text a buyer entered for a text modifier group.
     */
    "text": TextModifierRequest;
    /** Selects a catalog modifier or a text modifier. Value enum: "text". */
    "type": "text" | (string & {});
})
    & (({
    /** Selects a catalog modifier or a text modifier. Value enum: "text". */
    "type": "text" | (string & {});
    /**
     * The text the buyer entered for a text modifier group. Required for `type: text`; omit for
     * `type: catalog`. The text a buyer entered for a text modifier group.
     */
    "text": TextModifierRequest;
}));
/** The `text` variant of `PublicCatalogModifierInput`. */
export type PublicCatalogModifierInputTextInput = ({
    /**
     * ID of the modifier option the buyer chose. Required for `type: catalog`; omit for `type:
     * text`. minLength: 1. Example: "mod_01KEZF7C00SAWDZBQJX5H0XW1S".
     */
    "modifier_id"?: string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity"?: number;
    /**
     * The text the buyer entered for a text modifier group. Required for `type: text`; omit for
     * `type: catalog`. The text a buyer entered for a text modifier group.
     */
    "text": PublicCatalogTextModifierRequestInput;
    /** Selects a catalog modifier or a text modifier. Value enum: "text". */
    "type": "text";
})
    & (({
    /** Selects a catalog modifier or a text modifier. Value enum: "text". */
    "type": ("text") & ("text");
    /**
     * The text the buyer entered for a text modifier group. Required for `type: text`; omit for
     * `type: catalog`. The text a buyer entered for a text modifier group.
     */
    "text": PublicCatalogTextModifierRequestInput;
})
    & (({
    "modifier_id"?: never;
}) & ({
    "quantity"?: never;
})));
/** A buyer's modifier choice for one line of a checkout started without an API key. */
export type PublicCatalogModifierRequest = ({
    /**
     * ID of the modifier option the buyer chose. Required for `type: catalog`; omit for `type:
     * text`. minLength: 1. Example: "mod_01KEZF7C00SAWDZBQJX5H0XW1S".
     */
    "modifier_id"?: string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quantity"?: number;
    /**
     * The text the buyer entered for a text modifier group. Required for `type: text`; omit for
     * `type: catalog`. The text a buyer entered for a text modifier group.
     */
    "text"?: TextModifierRequest;
    /** Selects a catalog modifier or a text modifier. Value enum: "catalog", "text". */
    "type": "catalog" | "text" | (string & {});
})
    & ((Exclude<PublicCatalogModifierInputCatalog & object, readonly unknown[]>)
    | (Exclude<PublicCatalogModifierInputText & object, readonly unknown[]>)
    | (Record<string, unknown>));
