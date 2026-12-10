import type { InputValue } from '../runtime.js';
import type { DisputesAcceptParams } from './types-27.js';
import type {
    DeliveryPricingTierBand,
    DeliveryPricingTierBandRequestInput,
    DeliveryPricingTierBandPreviousAttributes
} from './types-23.js';
import type {
    DeliveryBusinessDayRange,
    DeliveryBusinessDayRangePreviousAttributes,
    DeliveryBusinessDayRangeRequestInput
} from './types-19.js';
import type { MoneyValue, MoneyValuePreviousAttributes, MoneyValueInput, MetadataMap, MerchantWebhookEnvelope } from './types-48.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type {
    DeliveryPostalCodeCondition,
    DeliveryPostalCodeConditionPreviousAttributes,
    DeliveryPostalCodeConditionRequestInput
} from './types-22.js';
import type {
    DeliveryRadiusCondition,
    DeliveryRadiusConditionPreviousAttributes,
    DeliveryRadiusConditionRequestInput
} from './types-24.js';
import type { DeliveryCountryConditionRequestInput } from './types-20.js';
import type { ResponseMeta } from './types-68.js';
import type { CreateDeliveryZoneRequestInput, CreateDemoSessionRequestInput } from './types-10.js';
import type { DeliveryLocationSetsDeleteParams } from './types-21.js';
import type { UpdateDeliveryZoneRequestInput } from './types-82.js';
import type { ResetDemoSessionRequestInput } from './types-67.js';
import type { InventoryProvenanceRequest, InventoryProvenanceRequestInput } from './types-35.js';
export type DeliverySelectionsGetParams = DisputesAcceptParams;
export type DeliverySelectionsListParams = {
    /**
     * List this checkout session's selections. Send this or order_id. Required with a checkout
     * credential, and must be the credential's own checkout session. pattern:
     * ^cs_[0-9A-HJKMNP-TV-Z]{26}$. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "checkout_session_id"?: InputValue<string>;
    /**
     * List this order's selections. Send this or checkout_session_id. pattern:
     * ^ord_[0-9A-HJKMNP-TV-Z]{26}$. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: InputValue<string>;
    /**
     * Filter by current lifecycle status. Values are trimmed and deduplicated in first-seen order;
     * empty or unknown entries are rejected. Values within this filter are ORed; separate filters
     * are ANDed. [] enum: "selected", "locked_for_payment", "committed", "superseded", "expired",
     * "released". Value enum: "selected", "locked_for_payment", "committed", "superseded",
     * "expired", "released". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "selected",
     * "locked_for_payment", "committed", "superseded", "expired", "released". anyOf[1][] (Value):
     * string. Current selection lifecycle status. - `selected`: These choices are provisional and
     * can be replaced before payment. - `locked_for_payment`: A payment attempt owns these
     * choices. They are frozen until payment finishes. - `committed`: Payment fixed these choices
     * on the order. - `superseded`: A newer selection replaced these choices. - `expired`: The
     * selection is no longer usable because its deadline passed. - `released`: These choices were
     * withdrawn. Create a new selection before paying for delivery. Value enum: "selected",
     * "locked_for_payment", "committed", "superseded", "expired", "released". anyOf[2] (Value):
     * string. Current selection lifecycle status. - `selected`: These choices are provisional and
     * can be replaced before payment. - `locked_for_payment`: A payment attempt owns these
     * choices. They are frozen until payment finishes. - `committed`: Payment fixed these choices
     * on the order. - `superseded`: A newer selection replaced these choices. - `expired`: The
     * selection is no longer usable because its deadline passed. - `released`: These choices were
     * withdrawn. Create a new selection before paying for delivery. Value enum: "selected",
     * "locked_for_payment", "committed", "superseded", "expired", "released".
     */
    "status"?: InputValue<("selected" | "locked_for_payment" | "committed" | "superseded" | "expired" | "released")
        | readonly ("selected" | "locked_for_payment" | "committed" | "superseded" | "expired" | "released")[]>;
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
export type DeliverySelectionsReleaseParams = DisputesAcceptParams;
/**
 * Shipment-specific details of a delivery option or choice: the `service_level` and buyer
 * `instructions`.
 */
export type DeliveryShipmentDetails = {
    /** Buyer-facing instructions for this delivery service. */
    "instructions"?: string;
    /** Merchant's service-level label. Flint does not enforce the timing implied by the label. */
    "service_level"?: string;
};
export type DeliveryShipmentDetailsPreviousAttributes = {
    /**
     * Buyer-facing instructions for this delivery service. anyOf[1] (Value): string. Buyer-facing
     * instructions for this delivery service. anyOf[2] (Value): null.
     */
    "instructions"?: ((string) | (null));
    /**
     * Merchant's service-level label. Flint does not enforce the timing implied by the label.
     * anyOf[1] (Value): string. Merchant's service-level label. Flint does not enforce the timing
     * implied by the label. anyOf[2] (Value): null.
     */
    "service_level"?: ((string) | (null));
};
/**
 * Eligibility condition that matches when the destination or buyer location is in one of the
 * listed states or provinces, given as ISO 3166-2 codes.
 */
export type DeliveryStateCondition = {
    /**
     * Address facts tested by this condition. destination_address is the shipping destination.
     * buyer_location is the buyer's current pickup or local-delivery location. Default:
     * "destination_address". Value enum: "destination_address", "buyer_location".
     */
    "subject"?: "destination_address" | "buyer_location" | (string & {});
    /**
     * ISO 3166-2 subdivision codes, such as US-NY or DE-BY. For a US state or Canadian province
     * you can send the two-letter code, such as NY or ON, and Flint stores US-NY or CA-ON. USPS
     * military codes AA, AE, and AP are also accepted and stored as US-AA, US-AE, and US-AP. An
     * address matches when its state names one of these subdivisions of its country, whether it
     * was sent as NY, US-NY, or New York. If the address country is listed by the condition but
     * state names no subdivision of that country, the condition cannot be decided: the method or
     * rate is left out as cannot_calculate (invalid_buyer_input). [] (Value): string. minLength:
     * 1.
     */
    "values": Array<string>;
};
export type DeliveryStateConditionPreviousAttributes = {
    /**
     * Address facts tested by this condition. destination_address is the shipping destination.
     * buyer_location is the buyer's current pickup or local-delivery location. Value enum:
     * "destination_address", "buyer_location". anyOf[1] (Value): string. Address facts tested by
     * this condition. destination_address is the shipping destination. buyer_location is the
     * buyer's current pickup or local-delivery location. Default: "destination_address". Value
     * enum: "destination_address", "buyer_location". anyOf[2] (Value): null.
     */
    "subject"?: (("destination_address" | "buyer_location" | (string & {})) | (null));
    /**
     * ISO 3166-2 subdivision codes, such as US-NY or DE-BY. For a US state or Canadian province
     * you can send the two-letter code, such as NY or ON, and Flint stores US-NY or CA-ON. USPS
     * military codes AA, AE, and AP are also accepted and stored as US-AA, US-AE, and US-AP. An
     * address matches when its state names one of these subdivisions of its country, whether it
     * was sent as NY, US-NY, or New York. If the address country is listed by the condition but
     * state names no subdivision of that country, the condition cannot be decided: the method or
     * rate is left out as cannot_calculate (invalid_buyer_input). anyOf[1] (Value): Array of
     * string. ISO 3166-2 subdivision codes, such as US-NY or DE-BY. For a US state or Canadian
     * province you can send the two-letter code, such as NY or ON, and Flint stores US-NY or
     * CA-ON. USPS military codes AA, AE, and AP are also accepted and stored as US-AA, US-AE, and
     * US-AP. An address matches when its state names one of these subdivisions of its country,
     * whether it was sent as NY, US-NY, or New York. If the address country is listed by the
     * condition but state names no subdivision of that country, the condition cannot be decided:
     * the method or rate is left out as cannot_calculate (invalid_buyer_input). anyOf[1][]
     * (Value): string. minLength: 1. anyOf[2] (Value): null.
     */
    "values"?: ((Array<string>) | (null));
};
/**
 * Eligibility condition that matches when the destination or buyer location is in one of the
 * listed states or provinces, given as ISO 3166-2 codes.
 */
export type DeliveryStateConditionRequestInput = {
    /**
     * Address facts tested by this condition. destination_address is the shipping destination.
     * buyer_location is the buyer's current pickup or local-delivery location. Default:
     * "destination_address". Value enum: "destination_address", "buyer_location".
     */
    "subject"?: "destination_address" | "buyer_location";
    /**
     * ISO 3166-2 subdivision codes, such as US-NY or DE-BY. For a US state or Canadian province
     * you can send the two-letter code, such as NY or ON, and Flint stores US-NY or CA-ON. USPS
     * military codes AA, AE, and AP are also accepted and stored as US-AA, US-AE, and US-AP. An
     * address matches when its state names one of these subdivisions of its country, whether it
     * was sent as NY, US-NY, or New York. If the address country is listed by the condition but
     * state names no subdivision of that country, the condition cannot be decided: the method or
     * rate is left out as cannot_calculate (invalid_buyer_input). [] (Value): string. minLength:
     * 1.
     */
    "values": Array<string>;
};
/**
 * Pricing strategy that charges by band. The `basis` value, such as total weight or subtotal,
 * selects a band, and `unit` applies to weight bases.
 */
export type DeliveryTieredPricingStrategy = ({
    /**
     * One to 25 contiguous bands in ascending order. The final band has no upper bound. minItems:
     * 1. maxItems: 25. [] (Value): {@link DeliveryPricingTierBand}. One band of a tiered pricing
     * strategy, covering values of the strategy's `basis` from `from` to `to`, with a price per
     * currency.
     */
    "bands": Array<DeliveryPricingTierBand>;
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.total_weight", "choice_group.fulfillment_quantity",
     * "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key".
     */
    "basis": "choice_group.total_weight"
        | "choice_group.fulfillment_quantity"
        | "choice_group.merchandise_subtotal_before_discounts"
        | "choice_group.merchandise_subtotal_after_line_item_discounts"
        | "order.merchandise_subtotal_before_discounts"
        | "order.merchandise_subtotal_after_line_item_discounts"
        | "caller.tier_key"
        | (string & {});
    /**
     * Required only for choice_group.total_weight and forbidden for every other basis. Value enum:
     * "gram", "kilogram", "ounce", "pound".
     */
    "unit"?: "gram" | "kilogram" | "ounce" | "pound" | (string & {});
})
    & ((Exclude<DeliveryTieredPricingStrategyWeight & object, readonly unknown[]>)
    | (Exclude<DeliveryTieredPricingStrategyQuantityOrMoney & object, readonly unknown[]>)
    | (Record<string, unknown>));
/**
 * The `caller.tier_key` variant of `DeliveryTieredPricingStrategyInput`. The
 * `choice_group.fulfillment_quantity` variant of `DeliveryTieredPricingStrategyInput`. The
 * `choice_group.merchandise_subtotal_after_line_item_discounts` variant of
 * `DeliveryTieredPricingStrategyInput`. The `choice_group.merchandise_subtotal_before_discounts`
 * variant of `DeliveryTieredPricingStrategyInput`. The
 * `order.merchandise_subtotal_after_line_item_discounts` variant of
 * `DeliveryTieredPricingStrategyInput`. The `order.merchandise_subtotal_before_discounts` variant
 * of `DeliveryTieredPricingStrategyInput`.
 */
export type DeliveryTieredPricingStrategyInputQuantityOrMoneyInput = ({
    /**
     * One to 25 contiguous bands in ascending order. The final band has no upper bound. minItems:
     * 1. maxItems: 25. [] (Value): {@link DeliveryPricingTierBandRequestInput}. One band of a
     * tiered pricing strategy you supply, covering values of the strategy's `basis` from `from` to
     * `to`, with a price per currency.
     */
    "bands": Array<DeliveryPricingTierBandRequestInput>;
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.fulfillment_quantity",
     * "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key".
     */
    "basis": "choice_group.fulfillment_quantity"
        | "choice_group.merchandise_subtotal_before_discounts"
        | "choice_group.merchandise_subtotal_after_line_item_discounts"
        | "order.merchandise_subtotal_before_discounts"
        | "order.merchandise_subtotal_after_line_item_discounts"
        | "caller.tier_key";
    /**
     * Required only for choice_group.total_weight and forbidden for every other basis. Value enum:
     * "gram", "kilogram", "ounce", "pound".
     */
    "unit"?: "gram" | "kilogram" | "ounce" | "pound";
})
    & (({
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.fulfillment_quantity",
     * "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key".
     */
    "basis"?: "choice_group.fulfillment_quantity"
        | "choice_group.merchandise_subtotal_before_discounts"
        | "choice_group.merchandise_subtotal_after_line_item_discounts"
        | "order.merchandise_subtotal_before_discounts"
        | "order.merchandise_subtotal_after_line_item_discounts"
        | "caller.tier_key";
})
    & ({
    "unit"?: never;
}));
/** The `choice_group.total_weight` variant of `DeliveryTieredPricingStrategyInput`. */
export type DeliveryTieredPricingStrategyInputWeightInput = ({
    /**
     * One to 25 contiguous bands in ascending order. The final band has no upper bound. minItems:
     * 1. maxItems: 25. [] (Value): {@link DeliveryPricingTierBandRequestInput}. One band of a
     * tiered pricing strategy you supply, covering values of the strategy's `basis` from `from` to
     * `to`, with a price per currency.
     */
    "bands": Array<DeliveryPricingTierBandRequestInput>;
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.total_weight".
     */
    "basis": "choice_group.total_weight";
    /**
     * Required only for choice_group.total_weight and forbidden for every other basis. Value enum:
     * "gram", "kilogram", "ounce", "pound".
     */
    "unit": "gram" | "kilogram" | "ounce" | "pound";
})
    & ({
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.total_weight".
     */
    "basis"?: "choice_group.total_weight";
    /**
     * Required only for choice_group.total_weight and forbidden for every other basis. Value enum:
     * "gram", "kilogram", "ounce", "pound".
     */
    "unit": "gram" | "kilogram" | "ounce" | "pound";
});
export type DeliveryTieredPricingStrategyPreviousAttributes = ({
    /**
     * One to 25 contiguous bands in ascending order. The final band has no upper bound. anyOf[1]
     * (Value): Array of {@link DeliveryPricingTierBandPreviousAttributes}. One to 25 contiguous
     * bands in ascending order. The final band has no upper bound. minItems: 1. maxItems: 25.
     * anyOf[1][] (Value): {@link DeliveryPricingTierBandPreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "bands"?: ((Array<DeliveryPricingTierBandPreviousAttributes>) | (null));
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.total_weight", "choice_group.fulfillment_quantity",
     * "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key". anyOf[1] (Value):
     * string. Value matched against the numeric tier bands. Money subtotal bases use minor
     * currency units; caller.tier_key uses the nonnegative tier_key supplied when creating the
     * checkout delivery quote. Value enum: "choice_group.total_weight",
     * "choice_group.fulfillment_quantity", "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key". anyOf[2] (Value):
     * null.
     */
    "basis"?: (("choice_group.total_weight"
        | "choice_group.fulfillment_quantity"
        | "choice_group.merchandise_subtotal_before_discounts"
        | "choice_group.merchandise_subtotal_after_line_item_discounts"
        | "order.merchandise_subtotal_before_discounts"
        | "order.merchandise_subtotal_after_line_item_discounts"
        | "caller.tier_key"
        | (string & {}))
        | (null));
    /**
     * Required only for choice_group.total_weight and forbidden for every other basis. Value enum:
     * "gram", "kilogram", "ounce", "pound". anyOf[1] (Value): string. Required only for
     * choice_group.total_weight and forbidden for every other basis. Value enum: "gram",
     * "kilogram", "ounce", "pound". anyOf[2] (Value): null.
     */
    "unit"?: (("gram" | "kilogram" | "ounce" | "pound" | (string & {})) | (null));
})
    & (((Exclude<DeliveryTieredPricingStrategyWeightPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<DeliveryTieredPricingStrategyQuantityOrMoneyPreviousAttributes & object, readonly unknown[]>)
    | (Record<string, unknown>)));
/**
 * The `caller.tier_key` variant of `DeliveryTieredPricingStrategy`. The
 * `choice_group.fulfillment_quantity` variant of `DeliveryTieredPricingStrategy`. The
 * `choice_group.merchandise_subtotal_after_line_item_discounts` variant of
 * `DeliveryTieredPricingStrategy`. The `choice_group.merchandise_subtotal_before_discounts`
 * variant of `DeliveryTieredPricingStrategy`. The
 * `order.merchandise_subtotal_after_line_item_discounts` variant of
 * `DeliveryTieredPricingStrategy`. The `order.merchandise_subtotal_before_discounts` variant of
 * `DeliveryTieredPricingStrategy`.
 */
export type DeliveryTieredPricingStrategyQuantityOrMoney = ({
    /**
     * One to 25 contiguous bands in ascending order. The final band has no upper bound. minItems:
     * 1. maxItems: 25. [] (Value): {@link DeliveryPricingTierBand}. One band of a tiered pricing
     * strategy, covering values of the strategy's `basis` from `from` to `to`, with a price per
     * currency.
     */
    "bands": Array<DeliveryPricingTierBand>;
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.fulfillment_quantity",
     * "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key".
     */
    "basis": "choice_group.fulfillment_quantity"
        | "choice_group.merchandise_subtotal_before_discounts"
        | "choice_group.merchandise_subtotal_after_line_item_discounts"
        | "order.merchandise_subtotal_before_discounts"
        | "order.merchandise_subtotal_after_line_item_discounts"
        | "caller.tier_key"
        | (string & {});
    /**
     * Required only for choice_group.total_weight and forbidden for every other basis. Value enum:
     * "gram", "kilogram", "ounce", "pound".
     */
    "unit"?: "gram" | "kilogram" | "ounce" | "pound" | (string & {});
})
    & (({
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.fulfillment_quantity",
     * "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key".
     */
    "basis"?: "choice_group.fulfillment_quantity"
        | "choice_group.merchandise_subtotal_before_discounts"
        | "choice_group.merchandise_subtotal_after_line_item_discounts"
        | "order.merchandise_subtotal_before_discounts"
        | "order.merchandise_subtotal_after_line_item_discounts"
        | "caller.tier_key"
        | (string & {});
}));
export type DeliveryTieredPricingStrategyQuantityOrMoneyPreviousAttributes = ({
    /**
     * One to 25 contiguous bands in ascending order. The final band has no upper bound. anyOf[1]
     * (Value): Array of {@link DeliveryPricingTierBandPreviousAttributes}. One to 25 contiguous
     * bands in ascending order. The final band has no upper bound. minItems: 1. maxItems: 25.
     * anyOf[1][] (Value): {@link DeliveryPricingTierBandPreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "bands"?: ((Array<DeliveryPricingTierBandPreviousAttributes>) | (null));
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.fulfillment_quantity",
     * "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key". anyOf[1] (Value):
     * string. Value matched against the numeric tier bands. Money subtotal bases use minor
     * currency units; caller.tier_key uses the nonnegative tier_key supplied when creating the
     * checkout delivery quote. Value enum: "choice_group.fulfillment_quantity",
     * "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key". anyOf[2] (Value):
     * null.
     */
    "basis"?: (("choice_group.fulfillment_quantity"
        | "choice_group.merchandise_subtotal_before_discounts"
        | "choice_group.merchandise_subtotal_after_line_item_discounts"
        | "order.merchandise_subtotal_before_discounts"
        | "order.merchandise_subtotal_after_line_item_discounts"
        | "caller.tier_key"
        | (string & {}))
        | (null));
    /**
     * Required only for choice_group.total_weight and forbidden for every other basis. Value enum:
     * "gram", "kilogram", "ounce", "pound". anyOf[1] (Value): string. Required only for
     * choice_group.total_weight and forbidden for every other basis. Value enum: "gram",
     * "kilogram", "ounce", "pound". anyOf[2] (Value): null.
     */
    "unit"?: (("gram" | "kilogram" | "ounce" | "pound" | (string & {})) | (null));
})
    & ({
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.fulfillment_quantity",
     * "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key". anyOf[1] (Value):
     * string. Value matched against the numeric tier bands. Money subtotal bases use minor
     * currency units; caller.tier_key uses the nonnegative tier_key supplied when creating the
     * checkout delivery quote. Value enum: "choice_group.fulfillment_quantity",
     * "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key". anyOf[2] (Value):
     * null.
     */
    "basis"?: (("choice_group.fulfillment_quantity"
        | "choice_group.merchandise_subtotal_before_discounts"
        | "choice_group.merchandise_subtotal_after_line_item_discounts"
        | "order.merchandise_subtotal_before_discounts"
        | "order.merchandise_subtotal_after_line_item_discounts"
        | "caller.tier_key"
        | (string & {}))
        | (null));
});
/**
 * Tiered pricing strategy you supply for a delivery method: a `basis`, a list of bands with
 * prices, and a weight `unit` when the basis is total weight.
 */
export type DeliveryTieredPricingStrategyRequestInput = ({
    /**
     * One to 25 contiguous bands in ascending order. The final band has no upper bound. minItems:
     * 1. maxItems: 25. [] (Value): {@link DeliveryPricingTierBandRequestInput}. One band of a
     * tiered pricing strategy you supply, covering values of the strategy's `basis` from `from` to
     * `to`, with a price per currency.
     */
    "bands": Array<DeliveryPricingTierBandRequestInput>;
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.total_weight", "choice_group.fulfillment_quantity",
     * "choice_group.merchandise_subtotal_before_discounts",
     * "choice_group.merchandise_subtotal_after_line_item_discounts",
     * "order.merchandise_subtotal_before_discounts",
     * "order.merchandise_subtotal_after_line_item_discounts", "caller.tier_key".
     */
    "basis": "choice_group.total_weight"
        | "choice_group.fulfillment_quantity"
        | "choice_group.merchandise_subtotal_before_discounts"
        | "choice_group.merchandise_subtotal_after_line_item_discounts"
        | "order.merchandise_subtotal_before_discounts"
        | "order.merchandise_subtotal_after_line_item_discounts"
        | "caller.tier_key";
    /**
     * Required only for choice_group.total_weight and forbidden for every other basis. Value enum:
     * "gram", "kilogram", "ounce", "pound".
     */
    "unit"?: "gram" | "kilogram" | "ounce" | "pound";
})
    & ((Exclude<DeliveryTieredPricingStrategyInputWeightInput & object, readonly unknown[]>)
    | (Exclude<DeliveryTieredPricingStrategyInputQuantityOrMoneyInput & object, readonly unknown[]>));
/** The `choice_group.total_weight` variant of `DeliveryTieredPricingStrategy`. */
export type DeliveryTieredPricingStrategyWeight = ({
    /**
     * One to 25 contiguous bands in ascending order. The final band has no upper bound. minItems:
     * 1. maxItems: 25. [] (Value): {@link DeliveryPricingTierBand}. One band of a tiered pricing
     * strategy, covering values of the strategy's `basis` from `from` to `to`, with a price per
     * currency.
     */
    "bands": Array<DeliveryPricingTierBand>;
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.total_weight".
     */
    "basis": "choice_group.total_weight" | (string & {});
    /**
     * Required only for choice_group.total_weight and forbidden for every other basis. Value enum:
     * "gram", "kilogram", "ounce", "pound".
     */
    "unit": "gram" | "kilogram" | "ounce" | "pound" | (string & {});
})
    & ({
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.total_weight".
     */
    "basis"?: "choice_group.total_weight" | (string & {});
    /**
     * Required only for choice_group.total_weight and forbidden for every other basis. Value enum:
     * "gram", "kilogram", "ounce", "pound".
     */
    "unit": "gram" | "kilogram" | "ounce" | "pound" | (string & {});
});
export type DeliveryTieredPricingStrategyWeightPreviousAttributes = ({
    /**
     * One to 25 contiguous bands in ascending order. The final band has no upper bound. anyOf[1]
     * (Value): Array of {@link DeliveryPricingTierBandPreviousAttributes}. One to 25 contiguous
     * bands in ascending order. The final band has no upper bound. minItems: 1. maxItems: 25.
     * anyOf[1][] (Value): {@link DeliveryPricingTierBandPreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "bands"?: ((Array<DeliveryPricingTierBandPreviousAttributes>) | (null));
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.total_weight". anyOf[1] (Value): string. Value matched
     * against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.total_weight". anyOf[2] (Value): null.
     */
    "basis"?: (("choice_group.total_weight" | (string & {})) | (null));
    /**
     * Required only for choice_group.total_weight and forbidden for every other basis. Value enum:
     * "gram", "kilogram", "ounce", "pound". anyOf[1] (Value): string. Required only for
     * choice_group.total_weight and forbidden for every other basis. Value enum: "gram",
     * "kilogram", "ounce", "pound". anyOf[2] (Value): null.
     */
    "unit"?: (("gram" | "kilogram" | "ounce" | "pound" | (string & {})) | (null));
})
    & ({
    /**
     * Value matched against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.total_weight". anyOf[1] (Value): string. Value matched
     * against the numeric tier bands. Money subtotal bases use minor currency units;
     * caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery
     * quote. Value enum: "choice_group.total_weight". anyOf[2] (Value): null.
     */
    "basis"?: (("choice_group.total_weight" | (string & {})) | (null));
});
/**
 * Estimate rule giving a delivery method's handling time and transit time as ranges of business
 * days.
 */
export type DeliveryTransitTimeRule = {
    /**
     * Business days the merchant needs to prepare the order. A minimum and maximum number of
     * business days, used in transit time estimates.
     */
    "handling_days": DeliveryBusinessDayRange;
    /**
     * Business days the order spends in transit. A minimum and maximum number of business days,
     * used in transit time estimates.
     */
    "transit_days": DeliveryBusinessDayRange;
};
export type DeliveryTransitTimeRulePreviousAttributes = {
    /**
     * Business days the merchant needs to prepare the order. anyOf[1] (Value): {@link
     * DeliveryBusinessDayRangePreviousAttributes}. anyOf[2] (Value): null.
     */
    "handling_days"?: ((DeliveryBusinessDayRangePreviousAttributes) | (null));
    /**
     * Business days the order spends in transit. anyOf[1] (Value): {@link
     * DeliveryBusinessDayRangePreviousAttributes}. anyOf[2] (Value): null.
     */
    "transit_days"?: ((DeliveryBusinessDayRangePreviousAttributes) | (null));
};
/**
 * Estimate rule giving a delivery method's handling time and transit time as ranges of business
 * days.
 */
export type DeliveryTransitTimeRuleRequestInput = {
    /**
     * Business days the merchant needs to prepare the order. A minimum and maximum number of
     * business days, used in transit time estimates.
     */
    "handling_days": DeliveryBusinessDayRangeRequestInput;
    /**
     * Business days the order spends in transit. A minimum and maximum number of business days,
     * used in transit time estimates.
     */
    "transit_days": DeliveryBusinessDayRangeRequestInput;
};
/**
 * A recurring weekly span, from a start weekday and minute to an end weekday and minute, used in a
 * delivery method's availability schedule.
 */
export type DeliveryWeeklyInterval = {
    /** Minute of the day the span ends, from 0 to 1439, in the schedule's timezone. */
    "end_minute": number;
    /** Weekday the span ends, from 0 for Sunday to 6 for Saturday. */
    "end_weekday": number;
    /** Minute of the day the span starts, from 0 to 1439, in the schedule's timezone. */
    "start_minute": number;
    /** Weekday the span starts, from 0 for Sunday to 6 for Saturday. */
    "start_weekday": number;
};
export type DeliveryWeeklyIntervalPreviousAttributes = {
    /**
     * Minute of the day the span ends, from 0 to 1439, in the schedule's timezone. anyOf[1]
     * (Value): integer. Minute of the day the span ends, from 0 to 1439, in the schedule's
     * timezone. anyOf[2] (Value): null.
     */
    "end_minute"?: ((number) | (null));
    /**
     * Weekday the span ends, from 0 for Sunday to 6 for Saturday. anyOf[1] (Value): integer.
     * Weekday the span ends, from 0 for Sunday to 6 for Saturday. anyOf[2] (Value): null.
     */
    "end_weekday"?: ((number) | (null));
    /**
     * Minute of the day the span starts, from 0 to 1439, in the schedule's timezone. anyOf[1]
     * (Value): integer. Minute of the day the span starts, from 0 to 1439, in the schedule's
     * timezone. anyOf[2] (Value): null.
     */
    "start_minute"?: ((number) | (null));
    /**
     * Weekday the span starts, from 0 for Sunday to 6 for Saturday. anyOf[1] (Value): integer.
     * Weekday the span starts, from 0 for Sunday to 6 for Saturday. anyOf[2] (Value): null.
     */
    "start_weekday"?: ((number) | (null));
};
/**
 * A recurring weekly span, from a start weekday and minute to an end weekday and minute, used in a
 * delivery method's availability schedule.
 */
export type DeliveryWeeklyIntervalRequestInput = DeliveryWeeklyInterval;
/**
 * Price per unit of weight for calculated pricing: a price per currency for each `unit_quantity`
 * of the chosen weight `unit`.
 */
export type DeliveryWeightUnitPrice = {
    /**
     * Price by ISO 4217 currency code. Each key must equal the currency of its Money value. *
     * (Value): {@link MoneyValue}. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code.
     */
    "currency_options": Record<string, MoneyValue>;
    /** Weight unit used by unit_quantity. Value enum: "gram", "kilogram", "ounce", "pound". */
    "unit": "gram" | "kilogram" | "ounce" | "pound" | (string & {});
    /**
     * Whole-number quantity of the selected unit charged at each configured currency price;
     * fractional quantities are not supported. Format: int64. minimum: 1.
     */
    "unit_quantity": number;
};
export type DeliveryWeightUnitPricePreviousAttributes = {
    /**
     * Price by ISO 4217 currency code. Each key must equal the currency of its Money value.
     * anyOf[1] (Value): Map of {@link MoneyValuePreviousAttributes}. anyOf[1].* (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "currency_options"?: ((Record<string, MoneyValuePreviousAttributes>) | (null));
    /**
     * Weight unit used by unit_quantity. Value enum: "gram", "kilogram", "ounce", "pound".
     * anyOf[1] (Value): string. Weight unit used by unit_quantity. Value enum: "gram", "kilogram",
     * "ounce", "pound". anyOf[2] (Value): null.
     */
    "unit"?: (("gram" | "kilogram" | "ounce" | "pound" | (string & {})) | (null));
    /**
     * Whole-number quantity of the selected unit charged at each configured currency price;
     * fractional quantities are not supported. anyOf[1] (Value): integer. Whole-number quantity of
     * the selected unit charged at each configured currency price; fractional quantities are not
     * supported. Format: int64. minimum: 1. anyOf[2] (Value): null.
     */
    "unit_quantity"?: ((number) | (null));
};
/**
 * Price per unit of weight you supply for calculated pricing: a price per currency for each
 * `unit_quantity` of the chosen weight `unit`.
 */
export type DeliveryWeightUnitPriceRequestInput = {
    /**
     * Price by ISO 4217 currency code. Each key must equal the currency of its Money value. *
     * (Value): {@link MoneyValueInput}. Monetary amount represented as integer minor units plus an
     * ISO 4217 currency code.
     */
    "currency_options": Record<string, MoneyValueInput>;
    /** Weight unit used by unit_quantity. Value enum: "gram", "kilogram", "ounce", "pound". */
    "unit": "gram" | "kilogram" | "ounce" | "pound";
    /**
     * Whole-number quantity of the selected unit charged at each configured currency price;
     * fractional quantities are not supported. Format: int64. minimum: 1.
     */
    "unit_quantity": number;
};
/**
 * A delivery window you supply in a caller-supplied delivery outcome, with its time range, price,
 * and the last moment a buyer can choose it.
 */
export type DeliveryWindowRequest = {
    /**
     * Price of delivery in this window. Monetary amount represented as integer minor units plus an
     * ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * ID of this window. The buyer sends it to choose the window. minLength: 1. Example:
     * "fwin_f3539d59e7d8e9ea803c681d0d155ecdce9de54aa27b90aec630cae8f086b31d".
     */
    "delivery_window_id": string;
    /**
     * End of this delivery window. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "end_at": string;
    /**
     * Last moment a delivery selection can lock this window's price. It must be later than the
     * evaluation time and no later than the outcome's selection_guarantee_expires_at. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expires_at": string;
    /**
     * Start of this delivery window. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "start_at": string;
};
/**
 * A delivery window you supply in a caller-supplied delivery outcome, with its time range, price,
 * and the last moment a buyer can choose it.
 */
export type DeliveryWindowRequestInput = {
    /**
     * Price of delivery in this window. Monetary amount represented as integer minor units plus an
     * ISO 4217 currency code.
     */
    "amount_money": MoneyValueInput;
    /**
     * ID of this window. The buyer sends it to choose the window. minLength: 1. Example:
     * "fwin_f3539d59e7d8e9ea803c681d0d155ecdce9de54aa27b90aec630cae8f086b31d".
     */
    "delivery_window_id": string;
    /**
     * End of this delivery window. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "end_at": string | globalThis.Date;
    /**
     * Last moment a delivery selection can lock this window's price. It must be later than the
     * evaluation time and no later than the outcome's selection_guarantee_expires_at. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expires_at": string | globalThis.Date;
    /**
     * Start of this delivery window. Format: date-time. minLength: 1. Example:
     * "2026-08-02T16:00:00Z".
     */
    "start_at": string | globalThis.Date;
};
export type DeliveryWindowResourcePreviousAttributes = {
    /**
     * Price of delivery in this window. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * ID of this window. The buyer sends it to choose the window. anyOf[1] (Value): string. ID of
     * this window. The buyer sends it to choose the window. Example:
     * "fwin_f3539d59e7d8e9ea803c681d0d155ecdce9de54aa27b90aec630cae8f086b31d". anyOf[2] (Value):
     * null.
     */
    "delivery_window_id"?: ((string) | (null));
    /**
     * End of this delivery window. anyOf[1] (Value): string. End of this delivery window. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "end_at"?: ((string) | (null));
    /**
     * Last moment the buyer can choose this window. For a schedule_window method it is the
     * preparation lead time before the window starts, or the same-day cutoff when that is earlier.
     * anyOf[1] (Value): string. Last moment the buyer can choose this window. For a
     * schedule_window method it is the preparation lead time before the window starts, or the
     * same-day cutoff when that is earlier. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * anyOf[2] (Value): null.
     */
    "expires_at"?: ((string) | (null));
    /**
     * Start of this delivery window. anyOf[1] (Value): string. Start of this delivery window.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "start_at"?: ((string) | (null));
};
/**
 * Eligibility condition that matches by time of day, using `start_minute` and `end_minute`, on the
 * listed `weekdays`.
 */
export type DeliveryWindowTimeCondition = {
    /**
     * Minute of the day at which matching stops, counted from midnight in the window's timezone,
     * from 1 to 1440 and after `start_minute`. The minute itself does not match. Send it with
     * `start_minute`.
     */
    "end_minute"?: number;
    /**
     * First minute of the day that matches, counted from midnight in the window's timezone, from 0
     * to 1439. Send it with `end_minute`.
     */
    "start_minute"?: number;
    /**
     * Lowercase weekday names, such as `monday`, with no duplicates. Omit it to match every
     * weekday. [] (Value): string. minLength: 1.
     */
    "weekdays"?: Array<string>;
};
/**
 * Eligibility condition that matches by time of day, using `start_minute` and `end_minute`, on the
 * listed `weekdays`.
 */
export type DeliveryWindowTimeConditionInput = DeliveryWindowTimeCondition;
export type DeliveryWindowTimeConditionPreviousAttributes = {
    /**
     * Minute of the day at which matching stops, counted from midnight in the window's timezone,
     * from 1 to 1440 and after `start_minute`. The minute itself does not match. Send it with
     * `start_minute`. anyOf[1] (Value): integer. Minute of the day at which matching stops,
     * counted from midnight in the window's timezone, from 1 to 1440 and after `start_minute`. The
     * minute itself does not match. Send it with `start_minute`. anyOf[2] (Value): null.
     */
    "end_minute"?: ((number) | (null));
    /**
     * First minute of the day that matches, counted from midnight in the window's timezone, from 0
     * to 1439. Send it with `end_minute`. anyOf[1] (Value): integer. First minute of the day that
     * matches, counted from midnight in the window's timezone, from 0 to 1439. Send it with
     * `end_minute`. anyOf[2] (Value): null.
     */
    "start_minute"?: ((number) | (null));
    /**
     * Lowercase weekday names, such as `monday`, with no duplicates. Omit it to match every
     * weekday. anyOf[1] (Value): Array of string. Lowercase weekday names, such as `monday`, with
     * no duplicates. Omit it to match every weekday. anyOf[1][] (Value): string. minLength: 1.
     * anyOf[2] (Value): null.
     */
    "weekdays"?: ((Array<string>) | (null));
};
/** A geographic area served by a delivery method. */
export type DeliveryZone = {
    /**
     * Current geographic eligibility conditions. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions.
     */
    "configuration": DeliveryZoneConfiguration;
    /** Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** Immutable revision used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". */
    "current_delivery_zone_revision_id": string;
    /** Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP". */
    "delivery_zone_id": string;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Caller-owned metadata. Caller-owned key-value data stored on a resource. Keys starting with
     * flint_ are reserved for Flint and are not returned. Writes follow the limits on
     * MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /** Merchant-facing zone name. */
    "name": string;
    /** Current zone lifecycle status. Value enum: "active", "archived". */
    "status": "active" | "archived" | (string & {});
    /** Time the zone last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /** Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1. */
    "version": number;
};
export type DeliveryZoneArchivedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "configuration": DeliveryZoneConfiguration;
            "created_at": string;
            "current_delivery_zone_revision_id": string;
            "delivery_zone_id": string;
            "external_reference_id"?: string;
            "metadata"?: MetadataMap;
            "name": string;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "configuration"?: ((DeliveryZoneConfigurationPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "current_delivery_zone_revision_id"?: ((string) | (null));
            "delivery_zone_id"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "status"?: (("active" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "delivery_zone.archived";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "configuration": DeliveryZoneConfiguration;
            "created_at": string;
            "current_delivery_zone_revision_id": string;
            "delivery_zone_id": string;
            "external_reference_id"?: string;
            "metadata"?: MetadataMap;
            "name": string;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "configuration"?: ((DeliveryZoneConfigurationPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "current_delivery_zone_revision_id"?: ((string) | (null));
            "delivery_zone_id"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "status"?: (("active" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "delivery_zone.archived";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "delivery_zone.archived";
});
/**
 * The `delivery_zone.archived` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type DeliveryZoneArchivedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.configuration (Required): {@link DeliveryZoneConfiguration}.
     * Current geographic eligibility conditions. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions. object.created_at (Required): string.
     * Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.current_delivery_zone_revision_id (Required): string. Immutable revision used for new
     * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". object.delivery_zone_id (Required):
     * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
     * object.external_reference_id (Optional): string. Caller-owned identifier for this resource
     * in an external system. maxLength: 255. Example: "warehouse-1842". object.metadata
     * (Optional): {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored
     * on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Merchant-facing zone name.
     * object.status (Required): string. Current zone lifecycle status. Value enum: "active",
     * "archived". object.updated_at (Required): string. Time the zone last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.version (Required): integer.
     * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.configuration (Optional): {@link
     * DeliveryZoneConfigurationPreviousAttributes} or null. Current geographic eligibility
     * conditions. previous_attributes.configuration.anyOf[1] (Value): {@link
     * DeliveryZoneConfigurationPreviousAttributes}. previous_attributes.configuration.anyOf[2]
     * (Value): null. previous_attributes.created_at (Optional): string or null. Time the zone was
     * created. previous_attributes.created_at.anyOf[1] (Value): string. Time the zone was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.current_delivery_zone_revision_id (Optional): string or
     * null. Immutable revision used for new quotes.
     * previous_attributes.current_delivery_zone_revision_id.anyOf[1] (Value): string. Immutable
     * revision used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6".
     * previous_attributes.current_delivery_zone_revision_id.anyOf[2] (Value): null.
     * previous_attributes.delivery_zone_id (Optional): string or null. Stable delivery zone ID.
     * previous_attributes.delivery_zone_id.anyOf[1] (Value): string. Stable delivery zone ID.
     * Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP". previous_attributes.delivery_zone_id.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.metadata (Optional): {@link MetadataMap} or null. Caller-owned metadata.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. Merchant-facing zone name. previous_attributes.name.anyOf[1] (Value):
     * string. Merchant-facing zone name. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Current zone lifecycle status. Value
     * enum: "active", "archived". previous_attributes.status.anyOf[1] (Value): string. Current
     * zone lifecycle status. Value enum: "active", "archived". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.updated_at (Optional): string or null. Time the zone last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. Time the zone last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Optimistic-concurrency version for zone writes.
     * previous_attributes.version.anyOf[1] (Value): integer. Optimistic-concurrency version for
     * zone writes. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * configuration (Required): {@link DeliveryZoneConfiguration}. Current geographic
         * eligibility conditions. A reusable geographic predicate containing only country, state,
         * postal_code, and radius conditions. created_at (Required): string. Time the zone was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * current_delivery_zone_revision_id (Required): string. Immutable revision used for new
         * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". delivery_zone_id (Required):
         * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
         * external_reference_id (Optional): string. Caller-owned identifier for this resource in
         * an external system. maxLength: 255. Example: "warehouse-1842". metadata (Optional):
         * {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored on a
         * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
         * follow the limits on MetadataInput and MetadataPatchInput; maps written before those
         * limits may not satisfy them. name (Required): string. Merchant-facing zone name. status
         * (Required): string. Current zone lifecycle status. Value enum: "active", "archived".
         * updated_at (Required): string. Time the zone last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Optimistic-concurrency version for
         * zone writes. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Current geographic eligibility conditions. A reusable geographic predicate
             * containing only country, state, postal_code, and radius conditions.
             */
            "configuration": DeliveryZoneConfiguration;
            /** Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Immutable revision used for new quotes. Example:
             * "dzoner_01KEZF7C00DF2H9VW29JN861K6".
             */
            "current_delivery_zone_revision_id": string;
            /** Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP". */
            "delivery_zone_id": string;
            /**
             * Caller-owned identifier for this resource in an external system. maxLength: 255.
             * Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Caller-owned metadata. Caller-owned key-value data stored on a resource. Keys
             * starting with flint_ are reserved for Flint and are not returned. Writes follow the
             * limits on MetadataInput and MetadataPatchInput; maps written before those limits may
             * not satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Merchant-facing zone name. */
            "name": string;
            /** Current zone lifecycle status. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /** Time the zone last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /** Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1. */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. configuration (Optional): {@link
         * DeliveryZoneConfigurationPreviousAttributes} or null. Current geographic eligibility
         * conditions. configuration.anyOf[1] (Value): {@link
         * DeliveryZoneConfigurationPreviousAttributes}. configuration.anyOf[2] (Value): null.
         * created_at (Optional): string or null. Time the zone was created. created_at.anyOf[1]
         * (Value): string. Time the zone was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * current_delivery_zone_revision_id (Optional): string or null. Immutable revision used
         * for new quotes. current_delivery_zone_revision_id.anyOf[1] (Value): string. Immutable
         * revision used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6".
         * current_delivery_zone_revision_id.anyOf[2] (Value): null. delivery_zone_id (Optional):
         * string or null. Stable delivery zone ID. delivery_zone_id.anyOf[1] (Value): string.
         * Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
         * delivery_zone_id.anyOf[2] (Value): null. external_reference_id (Optional): string or
         * null. Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. metadata (Optional): {@link MetadataMap}
         * or null. Caller-owned metadata. metadata.anyOf[1] (Value): {@link MetadataMap}.
         * metadata.anyOf[2] (Value): null. name (Optional): string or null. Merchant-facing zone
         * name. name.anyOf[1] (Value): string. Merchant-facing zone name. name.anyOf[2] (Value):
         * null. status (Optional): string or null. Current zone lifecycle status. Value enum:
         * "active", "archived". status.anyOf[1] (Value): string. Current zone lifecycle status.
         * Value enum: "active", "archived". status.anyOf[2] (Value): null. updated_at (Optional):
         * string or null. Time the zone last changed. updated_at.anyOf[1] (Value): string. Time
         * the zone last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null.
         * Optimistic-concurrency version for zone writes. version.anyOf[1] (Value): integer.
         * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Current geographic eligibility conditions. anyOf[1] (Value): {@link
             * DeliveryZoneConfigurationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "configuration"?: ((DeliveryZoneConfigurationPreviousAttributes) | (null));
            /**
             * Time the zone was created. anyOf[1] (Value): string. Time the zone was created.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Immutable revision used for new quotes. anyOf[1] (Value): string. Immutable revision
             * used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". anyOf[2] (Value):
             * null.
             */
            "current_delivery_zone_revision_id"?: ((string) | (null));
            /**
             * Stable delivery zone ID. anyOf[1] (Value): string. Stable delivery zone ID. Example:
             * "dzone_01KEZF7C005RY7KGCN4M2CH5WP". anyOf[2] (Value): null.
             */
            "delivery_zone_id"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Caller-owned metadata. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value):
             * null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Merchant-facing zone name. anyOf[1] (Value): string. Merchant-facing zone name.
             * anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Current zone lifecycle status. Value enum: "active", "archived". anyOf[1] (Value):
             * string. Current zone lifecycle status. Value enum: "active", "archived". anyOf[2]
             * (Value): null.
             */
            "status"?: (("active" | "archived" | (string & {})) | (null));
            /**
             * Time the zone last changed. anyOf[1] (Value): string. Time the zone last changed.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Optimistic-concurrency version for zone writes. anyOf[1] (Value): integer.
             * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "delivery_zone.archived". */
    "event_type"?: "delivery_zone.archived";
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
 * The `delivery_zone.archived` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type DeliveryZoneArchivedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.configuration (Required): {@link DeliveryZoneConfiguration}.
     * Current geographic eligibility conditions. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions. object.created_at (Required): string.
     * Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.current_delivery_zone_revision_id (Required): string. Immutable revision used for new
     * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". object.delivery_zone_id (Required):
     * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
     * object.external_reference_id (Optional): string. Caller-owned identifier for this resource
     * in an external system. maxLength: 255. Example: "warehouse-1842". object.metadata
     * (Optional): {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored
     * on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Merchant-facing zone name.
     * object.status (Required): string. Current zone lifecycle status. Value enum: "active",
     * "archived". object.updated_at (Required): string. Time the zone last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.version (Required): integer.
     * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.configuration (Optional): {@link
     * DeliveryZoneConfigurationPreviousAttributes} or null. Current geographic eligibility
     * conditions. previous_attributes.configuration.anyOf[1] (Value): {@link
     * DeliveryZoneConfigurationPreviousAttributes}. previous_attributes.configuration.anyOf[2]
     * (Value): null. previous_attributes.created_at (Optional): string or null. Time the zone was
     * created. previous_attributes.created_at.anyOf[1] (Value): string. Time the zone was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.current_delivery_zone_revision_id (Optional): string or
     * null. Immutable revision used for new quotes.
     * previous_attributes.current_delivery_zone_revision_id.anyOf[1] (Value): string. Immutable
     * revision used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6".
     * previous_attributes.current_delivery_zone_revision_id.anyOf[2] (Value): null.
     * previous_attributes.delivery_zone_id (Optional): string or null. Stable delivery zone ID.
     * previous_attributes.delivery_zone_id.anyOf[1] (Value): string. Stable delivery zone ID.
     * Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP". previous_attributes.delivery_zone_id.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.metadata (Optional): {@link MetadataMap} or null. Caller-owned metadata.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. Merchant-facing zone name. previous_attributes.name.anyOf[1] (Value):
     * string. Merchant-facing zone name. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Current zone lifecycle status. Value
     * enum: "active", "archived". previous_attributes.status.anyOf[1] (Value): string. Current
     * zone lifecycle status. Value enum: "active", "archived". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.updated_at (Optional): string or null. Time the zone last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. Time the zone last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Optimistic-concurrency version for zone writes.
     * previous_attributes.version.anyOf[1] (Value): integer. Optimistic-concurrency version for
     * zone writes. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * configuration (Required): {@link DeliveryZoneConfiguration}. Current geographic
         * eligibility conditions. A reusable geographic predicate containing only country, state,
         * postal_code, and radius conditions. created_at (Required): string. Time the zone was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * current_delivery_zone_revision_id (Required): string. Immutable revision used for new
         * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". delivery_zone_id (Required):
         * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
         * external_reference_id (Optional): string. Caller-owned identifier for this resource in
         * an external system. maxLength: 255. Example: "warehouse-1842". metadata (Optional):
         * {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored on a
         * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
         * follow the limits on MetadataInput and MetadataPatchInput; maps written before those
         * limits may not satisfy them. name (Required): string. Merchant-facing zone name. status
         * (Required): string. Current zone lifecycle status. Value enum: "active", "archived".
         * updated_at (Required): string. Time the zone last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Optimistic-concurrency version for
         * zone writes. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Current geographic eligibility conditions. A reusable geographic predicate
             * containing only country, state, postal_code, and radius conditions.
             */
            "configuration": DeliveryZoneConfiguration;
            /** Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Immutable revision used for new quotes. Example:
             * "dzoner_01KEZF7C00DF2H9VW29JN861K6".
             */
            "current_delivery_zone_revision_id": string;
            /** Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP". */
            "delivery_zone_id": string;
            /**
             * Caller-owned identifier for this resource in an external system. maxLength: 255.
             * Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Caller-owned metadata. Caller-owned key-value data stored on a resource. Keys
             * starting with flint_ are reserved for Flint and are not returned. Writes follow the
             * limits on MetadataInput and MetadataPatchInput; maps written before those limits may
             * not satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Merchant-facing zone name. */
            "name": string;
            /** Current zone lifecycle status. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /** Time the zone last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /** Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1. */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. configuration (Optional): {@link
         * DeliveryZoneConfigurationPreviousAttributes} or null. Current geographic eligibility
         * conditions. configuration.anyOf[1] (Value): {@link
         * DeliveryZoneConfigurationPreviousAttributes}. configuration.anyOf[2] (Value): null.
         * created_at (Optional): string or null. Time the zone was created. created_at.anyOf[1]
         * (Value): string. Time the zone was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * current_delivery_zone_revision_id (Optional): string or null. Immutable revision used
         * for new quotes. current_delivery_zone_revision_id.anyOf[1] (Value): string. Immutable
         * revision used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6".
         * current_delivery_zone_revision_id.anyOf[2] (Value): null. delivery_zone_id (Optional):
         * string or null. Stable delivery zone ID. delivery_zone_id.anyOf[1] (Value): string.
         * Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
         * delivery_zone_id.anyOf[2] (Value): null. external_reference_id (Optional): string or
         * null. Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. metadata (Optional): {@link MetadataMap}
         * or null. Caller-owned metadata. metadata.anyOf[1] (Value): {@link MetadataMap}.
         * metadata.anyOf[2] (Value): null. name (Optional): string or null. Merchant-facing zone
         * name. name.anyOf[1] (Value): string. Merchant-facing zone name. name.anyOf[2] (Value):
         * null. status (Optional): string or null. Current zone lifecycle status. Value enum:
         * "active", "archived". status.anyOf[1] (Value): string. Current zone lifecycle status.
         * Value enum: "active", "archived". status.anyOf[2] (Value): null. updated_at (Optional):
         * string or null. Time the zone last changed. updated_at.anyOf[1] (Value): string. Time
         * the zone last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null.
         * Optimistic-concurrency version for zone writes. version.anyOf[1] (Value): integer.
         * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Current geographic eligibility conditions. anyOf[1] (Value): {@link
             * DeliveryZoneConfigurationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "configuration"?: ((DeliveryZoneConfigurationPreviousAttributes) | (null));
            /**
             * Time the zone was created. anyOf[1] (Value): string. Time the zone was created.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Immutable revision used for new quotes. anyOf[1] (Value): string. Immutable revision
             * used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". anyOf[2] (Value):
             * null.
             */
            "current_delivery_zone_revision_id"?: ((string) | (null));
            /**
             * Stable delivery zone ID. anyOf[1] (Value): string. Stable delivery zone ID. Example:
             * "dzone_01KEZF7C005RY7KGCN4M2CH5WP". anyOf[2] (Value): null.
             */
            "delivery_zone_id"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Caller-owned metadata. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value):
             * null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Merchant-facing zone name. anyOf[1] (Value): string. Merchant-facing zone name.
             * anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Current zone lifecycle status. Value enum: "active", "archived". anyOf[1] (Value):
             * string. Current zone lifecycle status. Value enum: "active", "archived". anyOf[2]
             * (Value): null.
             */
            "status"?: (("active" | "archived" | (string & {})) | (null));
            /**
             * Time the zone last changed. anyOf[1] (Value): string. Time the zone last changed.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Optimistic-concurrency version for zone writes. anyOf[1] (Value): integer.
             * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "delivery_zone.archived". */
    "event_type"?: "delivery_zone.archived";
});
/**
 * Eligibility condition that matches when the destination or buyer location falls inside the
 * delivery zone `delivery_zone_id`.
 */
export type DeliveryZoneCondition = {
    /**
     * ID of the delivery zone the address must be inside. minLength: 1. Example:
     * "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
     */
    "delivery_zone_id": string;
    /**
     * Address facts tested by this condition. destination_address is the shipping destination.
     * buyer_location is the buyer's current pickup or local-delivery location. Default:
     * "destination_address". Value enum: "destination_address", "buyer_location".
     */
    "subject"?: "destination_address" | "buyer_location" | (string & {});
};
export type DeliveryZoneConditionPreviousAttributes = {
    /**
     * ID of the delivery zone the address must be inside. anyOf[1] (Value): string. ID of the
     * delivery zone the address must be inside. minLength: 1. Example:
     * "dzone_01KEZF7C005RY7KGCN4M2CH5WP". anyOf[2] (Value): null.
     */
    "delivery_zone_id"?: ((string) | (null));
    /**
     * Address facts tested by this condition. destination_address is the shipping destination.
     * buyer_location is the buyer's current pickup or local-delivery location. Value enum:
     * "destination_address", "buyer_location". anyOf[1] (Value): string. Address facts tested by
     * this condition. destination_address is the shipping destination. buyer_location is the
     * buyer's current pickup or local-delivery location. Default: "destination_address". Value
     * enum: "destination_address", "buyer_location". anyOf[2] (Value): null.
     */
    "subject"?: (("destination_address" | "buyer_location" | (string & {})) | (null));
};
/**
 * Eligibility condition that matches when the destination or buyer location falls inside the
 * delivery zone `delivery_zone_id`.
 */
export type DeliveryZoneConditionRequestInput = {
    /**
     * ID of the delivery zone the address must be inside. minLength: 1. Example:
     * "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
     */
    "delivery_zone_id": string;
    /**
     * Address facts tested by this condition. destination_address is the shipping destination.
     * buyer_location is the buyer's current pickup or local-delivery location. Default:
     * "destination_address". Value enum: "destination_address", "buyer_location".
     */
    "subject"?: "destination_address" | "buyer_location";
};
/**
 * A reusable geographic predicate containing only country, state, postal_code, and radius
 * conditions.
 */
export type DeliveryZoneConfiguration = ({
    /**
     * Matches when every nested expression matches. minItems: 1. maxItems: 100. [] (Value): {@link
     * DeliveryZoneConfiguration}. A reusable geographic predicate containing only country, state,
     * postal_code, and radius conditions.
     */
    "all"?: Array<DeliveryZoneConfiguration>;
    /**
     * Matches when at least one nested expression matches. minItems: 1. maxItems: 100. [] (Value):
     * {@link DeliveryZoneConfiguration}. A reusable geographic predicate containing only country,
     * state, postal_code, and radius conditions.
     */
    "any"?: Array<DeliveryZoneConfiguration>;
    /**
     * Matches when the address is in one of the listed countries. A delivery eligibility condition
     * that matches when the address country is one of `values`.
     */
    "country"?: DeliveryStateCondition;
    /**
     * Matches when the nested expression does not match. A reusable geographic predicate
     * containing only country, state, postal_code, and radius conditions.
     */
    "not"?: DeliveryZoneConfiguration;
    /**
     * Matches when the address postal code matches one of the listed codes. A delivery eligibility
     * condition that matches the address postal code against exact or prefix `values`.
     */
    "postal_code"?: DeliveryPostalCodeCondition;
    /**
     * Matches when the address is within a set distance of an origin. Eligibility condition that
     * matches when the destination or buyer location is within `maximum_distance` of an origin,
     * measured in a straight line.
     */
    "radius"?: DeliveryRadiusCondition;
    /**
     * Matches when the address is in one of the listed states or provinces. Eligibility condition
     * that matches when the destination or buyer location is in one of the listed states or
     * provinces, given as ISO 3166-2 codes.
     */
    "state"?: DeliveryStateCondition;
})
    & (({
    /**
     * Matches when every nested expression matches. minItems: 1. maxItems: 100. [] (Value): {@link
     * DeliveryZoneConfiguration}. A reusable geographic predicate containing only country, state,
     * postal_code, and radius conditions.
     */
    "all": Array<DeliveryZoneConfiguration>;
})
    | ({
    /**
     * Matches when at least one nested expression matches. minItems: 1. maxItems: 100. [] (Value):
     * {@link DeliveryZoneConfiguration}. A reusable geographic predicate containing only country,
     * state, postal_code, and radius conditions.
     */
    "any": Array<DeliveryZoneConfiguration>;
})
    | ({
    /**
     * Matches when the nested expression does not match. A reusable geographic predicate
     * containing only country, state, postal_code, and radius conditions.
     */
    "not": DeliveryZoneConfiguration;
})
    | ({
    /**
     * Matches when the address is in one of the listed countries. A delivery eligibility condition
     * that matches when the address country is one of `values`.
     */
    "country": DeliveryStateCondition;
})
    | ({
    /**
     * Matches when the address is in one of the listed states or provinces. Eligibility condition
     * that matches when the destination or buyer location is in one of the listed states or
     * provinces, given as ISO 3166-2 codes.
     */
    "state": DeliveryStateCondition;
})
    | ({
    /**
     * Matches when the address postal code matches one of the listed codes. A delivery eligibility
     * condition that matches the address postal code against exact or prefix `values`.
     */
    "postal_code": DeliveryPostalCodeCondition;
})
    | ({
    /**
     * Matches when the address is within a set distance of an origin. Eligibility condition that
     * matches when the destination or buyer location is within `maximum_distance` of an origin,
     * measured in a straight line.
     */
    "radius": DeliveryRadiusCondition;
})
    | (Record<string, unknown>));
export type DeliveryZoneConfigurationPreviousAttributes = ({
    /**
     * Matches when every nested expression matches. anyOf[1] (Value): Array of {@link
     * DeliveryZoneConfigurationPreviousAttributes}. Matches when every nested expression matches.
     * minItems: 1. maxItems: 100. anyOf[1][] (Value): {@link
     * DeliveryZoneConfigurationPreviousAttributes}. anyOf[2] (Value): null.
     */
    "all"?: ((Array<DeliveryZoneConfigurationPreviousAttributes>) | (null));
    /**
     * Matches when at least one nested expression matches. anyOf[1] (Value): Array of {@link
     * DeliveryZoneConfigurationPreviousAttributes}. Matches when at least one nested expression
     * matches. minItems: 1. maxItems: 100. anyOf[1][] (Value): {@link
     * DeliveryZoneConfigurationPreviousAttributes}. anyOf[2] (Value): null.
     */
    "any"?: ((Array<DeliveryZoneConfigurationPreviousAttributes>) | (null));
    /**
     * Matches when the address is in one of the listed countries. anyOf[1] (Value): {@link
     * DeliveryStateConditionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "country"?: ((DeliveryStateConditionPreviousAttributes) | (null));
    /**
     * Matches when the nested expression does not match. anyOf[1] (Value): {@link
     * DeliveryZoneConfigurationPreviousAttributes}. anyOf[2] (Value): null.
     */
    "not"?: ((DeliveryZoneConfigurationPreviousAttributes) | (null));
    /**
     * Matches when the address postal code matches one of the listed codes. anyOf[1] (Value):
     * {@link DeliveryPostalCodeConditionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "postal_code"?: ((DeliveryPostalCodeConditionPreviousAttributes) | (null));
    /**
     * Matches when the address is within a set distance of an origin. anyOf[1] (Value): {@link
     * DeliveryRadiusConditionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "radius"?: ((DeliveryRadiusConditionPreviousAttributes) | (null));
    /**
     * Matches when the address is in one of the listed states or provinces. anyOf[1] (Value):
     * {@link DeliveryStateConditionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "state"?: ((DeliveryStateConditionPreviousAttributes) | (null));
})
    & (((unknown)
    | (unknown)
    | (unknown)
    | (unknown)
    | (unknown)
    | (unknown)
    | (unknown)
    | (Record<string, unknown>)));
/**
 * A reusable geographic predicate containing only country, state, postal_code, and radius
 * conditions.
 */
export type DeliveryZoneConfigurationRequest = ({
    /**
     * Matches when every nested expression matches. minItems: 1. maxItems: 100. [] (Value): {@link
     * DeliveryZoneConfigurationRequest}. A reusable geographic predicate containing only country,
     * state, postal_code, and radius conditions.
     */
    "all"?: Array<DeliveryZoneConfigurationRequest>;
    /**
     * Matches when at least one nested expression matches. minItems: 1. maxItems: 100. [] (Value):
     * {@link DeliveryZoneConfigurationRequest}. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions.
     */
    "any"?: Array<DeliveryZoneConfigurationRequest>;
    /**
     * Matches when the address is in one of the listed countries. A delivery eligibility condition
     * that matches when the address country is one of `values`.
     */
    "country"?: DeliveryStateCondition;
    /**
     * Matches when the nested expression does not match. A reusable geographic predicate
     * containing only country, state, postal_code, and radius conditions.
     */
    "not"?: DeliveryZoneConfigurationRequest;
    /**
     * Matches when the address postal code matches one of the listed codes. A delivery eligibility
     * condition that matches the address postal code against exact or prefix `values`.
     */
    "postal_code"?: DeliveryPostalCodeCondition;
    /**
     * Matches when the address is within a set distance of an origin. Eligibility condition that
     * matches when the destination or buyer location is within `maximum_distance` of an origin,
     * measured in a straight line.
     */
    "radius"?: DeliveryRadiusCondition;
    /**
     * Matches when the address is in one of the listed states or provinces. Eligibility condition
     * that matches when the destination or buyer location is in one of the listed states or
     * provinces, given as ISO 3166-2 codes.
     */
    "state"?: DeliveryStateCondition;
})
    & (({
    /**
     * Matches when every nested expression matches. minItems: 1. maxItems: 100. [] (Value): {@link
     * DeliveryZoneConfigurationRequest}. A reusable geographic predicate containing only country,
     * state, postal_code, and radius conditions.
     */
    "all": Array<DeliveryZoneConfigurationRequest>;
})
    | ({
    /**
     * Matches when at least one nested expression matches. minItems: 1. maxItems: 100. [] (Value):
     * {@link DeliveryZoneConfigurationRequest}. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions.
     */
    "any": Array<DeliveryZoneConfigurationRequest>;
})
    | ({
    /**
     * Matches when the nested expression does not match. A reusable geographic predicate
     * containing only country, state, postal_code, and radius conditions.
     */
    "not": DeliveryZoneConfigurationRequest;
})
    | ({
    /**
     * Matches when the address is in one of the listed countries. A delivery eligibility condition
     * that matches when the address country is one of `values`.
     */
    "country": DeliveryStateCondition;
})
    | ({
    /**
     * Matches when the address is in one of the listed states or provinces. Eligibility condition
     * that matches when the destination or buyer location is in one of the listed states or
     * provinces, given as ISO 3166-2 codes.
     */
    "state": DeliveryStateCondition;
})
    | ({
    /**
     * Matches when the address postal code matches one of the listed codes. A delivery eligibility
     * condition that matches the address postal code against exact or prefix `values`.
     */
    "postal_code": DeliveryPostalCodeCondition;
})
    | ({
    /**
     * Matches when the address is within a set distance of an origin. Eligibility condition that
     * matches when the destination or buyer location is within `maximum_distance` of an origin,
     * measured in a straight line.
     */
    "radius": DeliveryRadiusCondition;
})
    | (Record<string, unknown>));
/**
 * A reusable geographic predicate containing only country, state, postal_code, and radius
 * conditions.
 */
export type DeliveryZoneConfigurationRequestInput = {
    /**
     * Matches when every nested expression matches. minItems: 1. maxItems: 100. [] (Value): {@link
     * DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions.
     */
    "all": Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when at least one nested expression matches. minItems: 1. maxItems: 100. [] (Value):
     * {@link DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing
     * only country, state, postal_code, and radius conditions.
     */
    "any"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when the address is in one of the listed countries. A delivery eligibility condition
     * that matches when the address country is one of `values`.
     */
    "country"?: DeliveryCountryConditionRequestInput;
    /**
     * Matches when the nested expression does not match. A reusable geographic predicate
     * containing only country, state, postal_code, and radius conditions.
     */
    "not"?: DeliveryZoneConfigurationRequestInput;
    /**
     * Matches when the address postal code matches one of the listed codes. A delivery eligibility
     * condition that matches the address postal code against exact or prefix `values`.
     */
    "postal_code"?: DeliveryPostalCodeConditionRequestInput;
    /**
     * Matches when the address is within a set distance of an origin. Eligibility condition that
     * matches when the destination or buyer location is within `maximum_distance` of an origin,
     * measured in a straight line.
     */
    "radius"?: DeliveryRadiusConditionRequestInput;
    /**
     * Matches when the address is in one of the listed states or provinces. Eligibility condition
     * that matches when the destination or buyer location is in one of the listed states or
     * provinces, given as ISO 3166-2 codes.
     */
    "state"?: DeliveryStateConditionRequestInput;
}
    | {
    /**
     * Matches when every nested expression matches. minItems: 1. maxItems: 100. [] (Value): {@link
     * DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions.
     */
    "all"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when at least one nested expression matches. minItems: 1. maxItems: 100. [] (Value):
     * {@link DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing
     * only country, state, postal_code, and radius conditions.
     */
    "any": Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when the address is in one of the listed countries. A delivery eligibility condition
     * that matches when the address country is one of `values`.
     */
    "country"?: DeliveryCountryConditionRequestInput;
    /**
     * Matches when the nested expression does not match. A reusable geographic predicate
     * containing only country, state, postal_code, and radius conditions.
     */
    "not"?: DeliveryZoneConfigurationRequestInput;
    /**
     * Matches when the address postal code matches one of the listed codes. A delivery eligibility
     * condition that matches the address postal code against exact or prefix `values`.
     */
    "postal_code"?: DeliveryPostalCodeConditionRequestInput;
    /**
     * Matches when the address is within a set distance of an origin. Eligibility condition that
     * matches when the destination or buyer location is within `maximum_distance` of an origin,
     * measured in a straight line.
     */
    "radius"?: DeliveryRadiusConditionRequestInput;
    /**
     * Matches when the address is in one of the listed states or provinces. Eligibility condition
     * that matches when the destination or buyer location is in one of the listed states or
     * provinces, given as ISO 3166-2 codes.
     */
    "state"?: DeliveryStateConditionRequestInput;
}
    | {
    /**
     * Matches when every nested expression matches. minItems: 1. maxItems: 100. [] (Value): {@link
     * DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions.
     */
    "all"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when at least one nested expression matches. minItems: 1. maxItems: 100. [] (Value):
     * {@link DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing
     * only country, state, postal_code, and radius conditions.
     */
    "any"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when the address is in one of the listed countries. A delivery eligibility condition
     * that matches when the address country is one of `values`.
     */
    "country"?: DeliveryCountryConditionRequestInput;
    /**
     * Matches when the nested expression does not match. A reusable geographic predicate
     * containing only country, state, postal_code, and radius conditions.
     */
    "not": DeliveryZoneConfigurationRequestInput;
    /**
     * Matches when the address postal code matches one of the listed codes. A delivery eligibility
     * condition that matches the address postal code against exact or prefix `values`.
     */
    "postal_code"?: DeliveryPostalCodeConditionRequestInput;
    /**
     * Matches when the address is within a set distance of an origin. Eligibility condition that
     * matches when the destination or buyer location is within `maximum_distance` of an origin,
     * measured in a straight line.
     */
    "radius"?: DeliveryRadiusConditionRequestInput;
    /**
     * Matches when the address is in one of the listed states or provinces. Eligibility condition
     * that matches when the destination or buyer location is in one of the listed states or
     * provinces, given as ISO 3166-2 codes.
     */
    "state"?: DeliveryStateConditionRequestInput;
}
    | {
    /**
     * Matches when every nested expression matches. minItems: 1. maxItems: 100. [] (Value): {@link
     * DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions.
     */
    "all"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when at least one nested expression matches. minItems: 1. maxItems: 100. [] (Value):
     * {@link DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing
     * only country, state, postal_code, and radius conditions.
     */
    "any"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when the address is in one of the listed countries. A delivery eligibility condition
     * that matches when the address country is one of `values`.
     */
    "country": DeliveryCountryConditionRequestInput;
    /**
     * Matches when the nested expression does not match. A reusable geographic predicate
     * containing only country, state, postal_code, and radius conditions.
     */
    "not"?: DeliveryZoneConfigurationRequestInput;
    /**
     * Matches when the address postal code matches one of the listed codes. A delivery eligibility
     * condition that matches the address postal code against exact or prefix `values`.
     */
    "postal_code"?: DeliveryPostalCodeConditionRequestInput;
    /**
     * Matches when the address is within a set distance of an origin. Eligibility condition that
     * matches when the destination or buyer location is within `maximum_distance` of an origin,
     * measured in a straight line.
     */
    "radius"?: DeliveryRadiusConditionRequestInput;
    /**
     * Matches when the address is in one of the listed states or provinces. Eligibility condition
     * that matches when the destination or buyer location is in one of the listed states or
     * provinces, given as ISO 3166-2 codes.
     */
    "state"?: DeliveryStateConditionRequestInput;
}
    | {
    /**
     * Matches when every nested expression matches. minItems: 1. maxItems: 100. [] (Value): {@link
     * DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions.
     */
    "all"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when at least one nested expression matches. minItems: 1. maxItems: 100. [] (Value):
     * {@link DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing
     * only country, state, postal_code, and radius conditions.
     */
    "any"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when the address is in one of the listed countries. A delivery eligibility condition
     * that matches when the address country is one of `values`.
     */
    "country"?: DeliveryCountryConditionRequestInput;
    /**
     * Matches when the nested expression does not match. A reusable geographic predicate
     * containing only country, state, postal_code, and radius conditions.
     */
    "not"?: DeliveryZoneConfigurationRequestInput;
    /**
     * Matches when the address postal code matches one of the listed codes. A delivery eligibility
     * condition that matches the address postal code against exact or prefix `values`.
     */
    "postal_code"?: DeliveryPostalCodeConditionRequestInput;
    /**
     * Matches when the address is within a set distance of an origin. Eligibility condition that
     * matches when the destination or buyer location is within `maximum_distance` of an origin,
     * measured in a straight line.
     */
    "radius"?: DeliveryRadiusConditionRequestInput;
    /**
     * Matches when the address is in one of the listed states or provinces. Eligibility condition
     * that matches when the destination or buyer location is in one of the listed states or
     * provinces, given as ISO 3166-2 codes.
     */
    "state": DeliveryStateConditionRequestInput;
}
    | {
    /**
     * Matches when every nested expression matches. minItems: 1. maxItems: 100. [] (Value): {@link
     * DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions.
     */
    "all"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when at least one nested expression matches. minItems: 1. maxItems: 100. [] (Value):
     * {@link DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing
     * only country, state, postal_code, and radius conditions.
     */
    "any"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when the address is in one of the listed countries. A delivery eligibility condition
     * that matches when the address country is one of `values`.
     */
    "country"?: DeliveryCountryConditionRequestInput;
    /**
     * Matches when the nested expression does not match. A reusable geographic predicate
     * containing only country, state, postal_code, and radius conditions.
     */
    "not"?: DeliveryZoneConfigurationRequestInput;
    /**
     * Matches when the address postal code matches one of the listed codes. A delivery eligibility
     * condition that matches the address postal code against exact or prefix `values`.
     */
    "postal_code": DeliveryPostalCodeConditionRequestInput;
    /**
     * Matches when the address is within a set distance of an origin. Eligibility condition that
     * matches when the destination or buyer location is within `maximum_distance` of an origin,
     * measured in a straight line.
     */
    "radius"?: DeliveryRadiusConditionRequestInput;
    /**
     * Matches when the address is in one of the listed states or provinces. Eligibility condition
     * that matches when the destination or buyer location is in one of the listed states or
     * provinces, given as ISO 3166-2 codes.
     */
    "state"?: DeliveryStateConditionRequestInput;
}
    | {
    /**
     * Matches when every nested expression matches. minItems: 1. maxItems: 100. [] (Value): {@link
     * DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions.
     */
    "all"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when at least one nested expression matches. minItems: 1. maxItems: 100. [] (Value):
     * {@link DeliveryZoneConfigurationRequestInput}. A reusable geographic predicate containing
     * only country, state, postal_code, and radius conditions.
     */
    "any"?: Array<DeliveryZoneConfigurationRequestInput>;
    /**
     * Matches when the address is in one of the listed countries. A delivery eligibility condition
     * that matches when the address country is one of `values`.
     */
    "country"?: DeliveryCountryConditionRequestInput;
    /**
     * Matches when the nested expression does not match. A reusable geographic predicate
     * containing only country, state, postal_code, and radius conditions.
     */
    "not"?: DeliveryZoneConfigurationRequestInput;
    /**
     * Matches when the address postal code matches one of the listed codes. A delivery eligibility
     * condition that matches the address postal code against exact or prefix `values`.
     */
    "postal_code"?: DeliveryPostalCodeConditionRequestInput;
    /**
     * Matches when the address is within a set distance of an origin. Eligibility condition that
     * matches when the destination or buyer location is within `maximum_distance` of an origin,
     * measured in a straight line.
     */
    "radius": DeliveryRadiusConditionRequestInput;
    /**
     * Matches when the address is in one of the listed states or provinces. Eligibility condition
     * that matches when the destination or buyer location is in one of the listed states or
     * provinces, given as ISO 3166-2 codes.
     */
    "state"?: DeliveryStateConditionRequestInput;
};
export type DeliveryZoneCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "configuration": DeliveryZoneConfiguration;
            "created_at": string;
            "current_delivery_zone_revision_id": string;
            "delivery_zone_id": string;
            "external_reference_id"?: string;
            "metadata"?: MetadataMap;
            "name": string;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "delivery_zone.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "configuration": DeliveryZoneConfiguration;
            "created_at": string;
            "current_delivery_zone_revision_id": string;
            "delivery_zone_id": string;
            "external_reference_id"?: string;
            "metadata"?: MetadataMap;
            "name": string;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "delivery_zone.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "delivery_zone.created";
});
/**
 * The `delivery_zone.created` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type DeliveryZoneCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.configuration (Required): {@link DeliveryZoneConfiguration}.
     * Current geographic eligibility conditions. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions. object.created_at (Required): string.
     * Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.current_delivery_zone_revision_id (Required): string. Immutable revision used for new
     * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". object.delivery_zone_id (Required):
     * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
     * object.external_reference_id (Optional): string. Caller-owned identifier for this resource
     * in an external system. maxLength: 255. Example: "warehouse-1842". object.metadata
     * (Optional): {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored
     * on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Merchant-facing zone name.
     * object.status (Required): string. Current zone lifecycle status. Value enum: "active",
     * "archived". object.updated_at (Required): string. Time the zone last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.version (Required): integer.
     * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * configuration (Required): {@link DeliveryZoneConfiguration}. Current geographic
         * eligibility conditions. A reusable geographic predicate containing only country, state,
         * postal_code, and radius conditions. created_at (Required): string. Time the zone was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * current_delivery_zone_revision_id (Required): string. Immutable revision used for new
         * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". delivery_zone_id (Required):
         * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
         * external_reference_id (Optional): string. Caller-owned identifier for this resource in
         * an external system. maxLength: 255. Example: "warehouse-1842". metadata (Optional):
         * {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored on a
         * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
         * follow the limits on MetadataInput and MetadataPatchInput; maps written before those
         * limits may not satisfy them. name (Required): string. Merchant-facing zone name. status
         * (Required): string. Current zone lifecycle status. Value enum: "active", "archived".
         * updated_at (Required): string. Time the zone last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Optimistic-concurrency version for
         * zone writes. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Current geographic eligibility conditions. A reusable geographic predicate
             * containing only country, state, postal_code, and radius conditions.
             */
            "configuration": DeliveryZoneConfiguration;
            /** Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Immutable revision used for new quotes. Example:
             * "dzoner_01KEZF7C00DF2H9VW29JN861K6".
             */
            "current_delivery_zone_revision_id": string;
            /** Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP". */
            "delivery_zone_id": string;
            /**
             * Caller-owned identifier for this resource in an external system. maxLength: 255.
             * Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Caller-owned metadata. Caller-owned key-value data stored on a resource. Keys
             * starting with flint_ are reserved for Flint and are not returned. Writes follow the
             * limits on MetadataInput and MetadataPatchInput; maps written before those limits may
             * not satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Merchant-facing zone name. */
            "name": string;
            /** Current zone lifecycle status. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /** Time the zone last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /** Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1. */
            "version": number;
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "delivery_zone.created". */
    "event_type"?: "delivery_zone.created";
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
 * The `delivery_zone.created` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type DeliveryZoneCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.configuration (Required): {@link DeliveryZoneConfiguration}.
     * Current geographic eligibility conditions. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions. object.created_at (Required): string.
     * Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.current_delivery_zone_revision_id (Required): string. Immutable revision used for new
     * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". object.delivery_zone_id (Required):
     * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
     * object.external_reference_id (Optional): string. Caller-owned identifier for this resource
     * in an external system. maxLength: 255. Example: "warehouse-1842". object.metadata
     * (Optional): {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored
     * on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Merchant-facing zone name.
     * object.status (Required): string. Current zone lifecycle status. Value enum: "active",
     * "archived". object.updated_at (Required): string. Time the zone last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.version (Required): integer.
     * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * configuration (Required): {@link DeliveryZoneConfiguration}. Current geographic
         * eligibility conditions. A reusable geographic predicate containing only country, state,
         * postal_code, and radius conditions. created_at (Required): string. Time the zone was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * current_delivery_zone_revision_id (Required): string. Immutable revision used for new
         * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". delivery_zone_id (Required):
         * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
         * external_reference_id (Optional): string. Caller-owned identifier for this resource in
         * an external system. maxLength: 255. Example: "warehouse-1842". metadata (Optional):
         * {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored on a
         * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
         * follow the limits on MetadataInput and MetadataPatchInput; maps written before those
         * limits may not satisfy them. name (Required): string. Merchant-facing zone name. status
         * (Required): string. Current zone lifecycle status. Value enum: "active", "archived".
         * updated_at (Required): string. Time the zone last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Optimistic-concurrency version for
         * zone writes. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Current geographic eligibility conditions. A reusable geographic predicate
             * containing only country, state, postal_code, and radius conditions.
             */
            "configuration": DeliveryZoneConfiguration;
            /** Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Immutable revision used for new quotes. Example:
             * "dzoner_01KEZF7C00DF2H9VW29JN861K6".
             */
            "current_delivery_zone_revision_id": string;
            /** Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP". */
            "delivery_zone_id": string;
            /**
             * Caller-owned identifier for this resource in an external system. maxLength: 255.
             * Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Caller-owned metadata. Caller-owned key-value data stored on a resource. Keys
             * starting with flint_ are reserved for Flint and are not returned. Writes follow the
             * limits on MetadataInput and MetadataPatchInput; maps written before those limits may
             * not satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Merchant-facing zone name. */
            "name": string;
            /** Current zone lifecycle status. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /** Time the zone last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /** Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1. */
            "version": number;
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "delivery_zone.created". */
    "event_type"?: "delivery_zone.created";
});
/** A page of `DeliveryZone` objects. */
export type DeliveryZoneListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * DeliveryZone}. A geographic area served by a delivery method.
     */
    "data": Array<DeliveryZone>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A response containing `DeliveryZone` data. */
export type DeliveryZoneResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A geographic area served
     * by a delivery method.
     */
    "data": DeliveryZone;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
export type DeliveryZoneUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "configuration": DeliveryZoneConfiguration;
            "created_at": string;
            "current_delivery_zone_revision_id": string;
            "delivery_zone_id": string;
            "external_reference_id"?: string;
            "metadata"?: MetadataMap;
            "name": string;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "configuration"?: ((DeliveryZoneConfigurationPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "current_delivery_zone_revision_id"?: ((string) | (null));
            "delivery_zone_id"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "status"?: (("active" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "delivery_zone.updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "configuration": DeliveryZoneConfiguration;
            "created_at": string;
            "current_delivery_zone_revision_id": string;
            "delivery_zone_id": string;
            "external_reference_id"?: string;
            "metadata"?: MetadataMap;
            "name": string;
            "status": "active" | "archived" | (string & {});
            "updated_at": string;
            "version": number;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "configuration"?: ((DeliveryZoneConfigurationPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "current_delivery_zone_revision_id"?: ((string) | (null));
            "delivery_zone_id"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "name"?: ((string) | (null));
            "status"?: (("active" | "archived" | (string & {})) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "delivery_zone.updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "delivery_zone.updated";
});
/**
 * The `delivery_zone.updated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type DeliveryZoneUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.configuration (Required): {@link DeliveryZoneConfiguration}.
     * Current geographic eligibility conditions. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions. object.created_at (Required): string.
     * Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.current_delivery_zone_revision_id (Required): string. Immutable revision used for new
     * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". object.delivery_zone_id (Required):
     * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
     * object.external_reference_id (Optional): string. Caller-owned identifier for this resource
     * in an external system. maxLength: 255. Example: "warehouse-1842". object.metadata
     * (Optional): {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored
     * on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Merchant-facing zone name.
     * object.status (Required): string. Current zone lifecycle status. Value enum: "active",
     * "archived". object.updated_at (Required): string. Time the zone last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.version (Required): integer.
     * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.configuration (Optional): {@link
     * DeliveryZoneConfigurationPreviousAttributes} or null. Current geographic eligibility
     * conditions. previous_attributes.configuration.anyOf[1] (Value): {@link
     * DeliveryZoneConfigurationPreviousAttributes}. previous_attributes.configuration.anyOf[2]
     * (Value): null. previous_attributes.created_at (Optional): string or null. Time the zone was
     * created. previous_attributes.created_at.anyOf[1] (Value): string. Time the zone was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.current_delivery_zone_revision_id (Optional): string or
     * null. Immutable revision used for new quotes.
     * previous_attributes.current_delivery_zone_revision_id.anyOf[1] (Value): string. Immutable
     * revision used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6".
     * previous_attributes.current_delivery_zone_revision_id.anyOf[2] (Value): null.
     * previous_attributes.delivery_zone_id (Optional): string or null. Stable delivery zone ID.
     * previous_attributes.delivery_zone_id.anyOf[1] (Value): string. Stable delivery zone ID.
     * Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP". previous_attributes.delivery_zone_id.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.metadata (Optional): {@link MetadataMap} or null. Caller-owned metadata.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. Merchant-facing zone name. previous_attributes.name.anyOf[1] (Value):
     * string. Merchant-facing zone name. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Current zone lifecycle status. Value
     * enum: "active", "archived". previous_attributes.status.anyOf[1] (Value): string. Current
     * zone lifecycle status. Value enum: "active", "archived". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.updated_at (Optional): string or null. Time the zone last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. Time the zone last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Optimistic-concurrency version for zone writes.
     * previous_attributes.version.anyOf[1] (Value): integer. Optimistic-concurrency version for
     * zone writes. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * configuration (Required): {@link DeliveryZoneConfiguration}. Current geographic
         * eligibility conditions. A reusable geographic predicate containing only country, state,
         * postal_code, and radius conditions. created_at (Required): string. Time the zone was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * current_delivery_zone_revision_id (Required): string. Immutable revision used for new
         * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". delivery_zone_id (Required):
         * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
         * external_reference_id (Optional): string. Caller-owned identifier for this resource in
         * an external system. maxLength: 255. Example: "warehouse-1842". metadata (Optional):
         * {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored on a
         * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
         * follow the limits on MetadataInput and MetadataPatchInput; maps written before those
         * limits may not satisfy them. name (Required): string. Merchant-facing zone name. status
         * (Required): string. Current zone lifecycle status. Value enum: "active", "archived".
         * updated_at (Required): string. Time the zone last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Optimistic-concurrency version for
         * zone writes. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Current geographic eligibility conditions. A reusable geographic predicate
             * containing only country, state, postal_code, and radius conditions.
             */
            "configuration": DeliveryZoneConfiguration;
            /** Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Immutable revision used for new quotes. Example:
             * "dzoner_01KEZF7C00DF2H9VW29JN861K6".
             */
            "current_delivery_zone_revision_id": string;
            /** Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP". */
            "delivery_zone_id": string;
            /**
             * Caller-owned identifier for this resource in an external system. maxLength: 255.
             * Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Caller-owned metadata. Caller-owned key-value data stored on a resource. Keys
             * starting with flint_ are reserved for Flint and are not returned. Writes follow the
             * limits on MetadataInput and MetadataPatchInput; maps written before those limits may
             * not satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Merchant-facing zone name. */
            "name": string;
            /** Current zone lifecycle status. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /** Time the zone last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /** Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1. */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. configuration (Optional): {@link
         * DeliveryZoneConfigurationPreviousAttributes} or null. Current geographic eligibility
         * conditions. configuration.anyOf[1] (Value): {@link
         * DeliveryZoneConfigurationPreviousAttributes}. configuration.anyOf[2] (Value): null.
         * created_at (Optional): string or null. Time the zone was created. created_at.anyOf[1]
         * (Value): string. Time the zone was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * current_delivery_zone_revision_id (Optional): string or null. Immutable revision used
         * for new quotes. current_delivery_zone_revision_id.anyOf[1] (Value): string. Immutable
         * revision used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6".
         * current_delivery_zone_revision_id.anyOf[2] (Value): null. delivery_zone_id (Optional):
         * string or null. Stable delivery zone ID. delivery_zone_id.anyOf[1] (Value): string.
         * Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
         * delivery_zone_id.anyOf[2] (Value): null. external_reference_id (Optional): string or
         * null. Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. metadata (Optional): {@link MetadataMap}
         * or null. Caller-owned metadata. metadata.anyOf[1] (Value): {@link MetadataMap}.
         * metadata.anyOf[2] (Value): null. name (Optional): string or null. Merchant-facing zone
         * name. name.anyOf[1] (Value): string. Merchant-facing zone name. name.anyOf[2] (Value):
         * null. status (Optional): string or null. Current zone lifecycle status. Value enum:
         * "active", "archived". status.anyOf[1] (Value): string. Current zone lifecycle status.
         * Value enum: "active", "archived". status.anyOf[2] (Value): null. updated_at (Optional):
         * string or null. Time the zone last changed. updated_at.anyOf[1] (Value): string. Time
         * the zone last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null.
         * Optimistic-concurrency version for zone writes. version.anyOf[1] (Value): integer.
         * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Current geographic eligibility conditions. anyOf[1] (Value): {@link
             * DeliveryZoneConfigurationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "configuration"?: ((DeliveryZoneConfigurationPreviousAttributes) | (null));
            /**
             * Time the zone was created. anyOf[1] (Value): string. Time the zone was created.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Immutable revision used for new quotes. anyOf[1] (Value): string. Immutable revision
             * used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". anyOf[2] (Value):
             * null.
             */
            "current_delivery_zone_revision_id"?: ((string) | (null));
            /**
             * Stable delivery zone ID. anyOf[1] (Value): string. Stable delivery zone ID. Example:
             * "dzone_01KEZF7C005RY7KGCN4M2CH5WP". anyOf[2] (Value): null.
             */
            "delivery_zone_id"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Caller-owned metadata. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value):
             * null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Merchant-facing zone name. anyOf[1] (Value): string. Merchant-facing zone name.
             * anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Current zone lifecycle status. Value enum: "active", "archived". anyOf[1] (Value):
             * string. Current zone lifecycle status. Value enum: "active", "archived". anyOf[2]
             * (Value): null.
             */
            "status"?: (("active" | "archived" | (string & {})) | (null));
            /**
             * Time the zone last changed. anyOf[1] (Value): string. Time the zone last changed.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Optimistic-concurrency version for zone writes. anyOf[1] (Value): integer.
             * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "delivery_zone.updated". */
    "event_type"?: "delivery_zone.updated";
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
 * The `delivery_zone.updated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type DeliveryZoneUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.configuration (Required): {@link DeliveryZoneConfiguration}.
     * Current geographic eligibility conditions. A reusable geographic predicate containing only
     * country, state, postal_code, and radius conditions. object.created_at (Required): string.
     * Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.current_delivery_zone_revision_id (Required): string. Immutable revision used for new
     * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". object.delivery_zone_id (Required):
     * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
     * object.external_reference_id (Optional): string. Caller-owned identifier for this resource
     * in an external system. maxLength: 255. Example: "warehouse-1842". object.metadata
     * (Optional): {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored
     * on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
     * follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits
     * may not satisfy them. object.name (Required): string. Merchant-facing zone name.
     * object.status (Required): string. Current zone lifecycle status. Value enum: "active",
     * "archived". object.updated_at (Required): string. Time the zone last changed. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". object.version (Required): integer.
     * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1.
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.configuration (Optional): {@link
     * DeliveryZoneConfigurationPreviousAttributes} or null. Current geographic eligibility
     * conditions. previous_attributes.configuration.anyOf[1] (Value): {@link
     * DeliveryZoneConfigurationPreviousAttributes}. previous_attributes.configuration.anyOf[2]
     * (Value): null. previous_attributes.created_at (Optional): string or null. Time the zone was
     * created. previous_attributes.created_at.anyOf[1] (Value): string. Time the zone was created.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2]
     * (Value): null. previous_attributes.current_delivery_zone_revision_id (Optional): string or
     * null. Immutable revision used for new quotes.
     * previous_attributes.current_delivery_zone_revision_id.anyOf[1] (Value): string. Immutable
     * revision used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6".
     * previous_attributes.current_delivery_zone_revision_id.anyOf[2] (Value): null.
     * previous_attributes.delivery_zone_id (Optional): string or null. Stable delivery zone ID.
     * previous_attributes.delivery_zone_id.anyOf[1] (Value): string. Stable delivery zone ID.
     * Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP". previous_attributes.delivery_zone_id.anyOf[2]
     * (Value): null. previous_attributes.external_reference_id (Optional): string or null.
     * Caller-owned identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.metadata (Optional): {@link MetadataMap} or null. Caller-owned metadata.
     * previous_attributes.metadata.anyOf[1] (Value): {@link MetadataMap}.
     * previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional):
     * string or null. Merchant-facing zone name. previous_attributes.name.anyOf[1] (Value):
     * string. Merchant-facing zone name. previous_attributes.name.anyOf[2] (Value): null.
     * previous_attributes.status (Optional): string or null. Current zone lifecycle status. Value
     * enum: "active", "archived". previous_attributes.status.anyOf[1] (Value): string. Current
     * zone lifecycle status. Value enum: "active", "archived". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.updated_at (Optional): string or null. Time the zone last
     * changed. previous_attributes.updated_at.anyOf[1] (Value): string. Time the zone last
     * changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version
     * (Optional): integer or null. Optimistic-concurrency version for zone writes.
     * previous_attributes.version.anyOf[1] (Value): integer. Optimistic-concurrency version for
     * zone writes. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * configuration (Required): {@link DeliveryZoneConfiguration}. Current geographic
         * eligibility conditions. A reusable geographic predicate containing only country, state,
         * postal_code, and radius conditions. created_at (Required): string. Time the zone was
         * created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * current_delivery_zone_revision_id (Required): string. Immutable revision used for new
         * quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". delivery_zone_id (Required):
         * string. Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
         * external_reference_id (Optional): string. Caller-owned identifier for this resource in
         * an external system. maxLength: 255. Example: "warehouse-1842". metadata (Optional):
         * {@link MetadataMap}. Caller-owned metadata. Caller-owned key-value data stored on a
         * resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes
         * follow the limits on MetadataInput and MetadataPatchInput; maps written before those
         * limits may not satisfy them. name (Required): string. Merchant-facing zone name. status
         * (Required): string. Current zone lifecycle status. Value enum: "active", "archived".
         * updated_at (Required): string. Time the zone last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Optimistic-concurrency version for
         * zone writes. Format: uint64. minimum: 1.
         */
        "object": {
            /**
             * Current geographic eligibility conditions. A reusable geographic predicate
             * containing only country, state, postal_code, and radius conditions.
             */
            "configuration": DeliveryZoneConfiguration;
            /** Time the zone was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "created_at": string;
            /**
             * Immutable revision used for new quotes. Example:
             * "dzoner_01KEZF7C00DF2H9VW29JN861K6".
             */
            "current_delivery_zone_revision_id": string;
            /** Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP". */
            "delivery_zone_id": string;
            /**
             * Caller-owned identifier for this resource in an external system. maxLength: 255.
             * Example: "warehouse-1842".
             */
            "external_reference_id"?: string;
            /**
             * Caller-owned metadata. Caller-owned key-value data stored on a resource. Keys
             * starting with flint_ are reserved for Flint and are not returned. Writes follow the
             * limits on MetadataInput and MetadataPatchInput; maps written before those limits may
             * not satisfy them.
             */
            "metadata"?: MetadataMap;
            /** Merchant-facing zone name. */
            "name": string;
            /** Current zone lifecycle status. Value enum: "active", "archived". */
            "status": "active" | "archived" | (string & {});
            /** Time the zone last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
            "updated_at": string;
            /** Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1. */
            "version": number;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. configuration (Optional): {@link
         * DeliveryZoneConfigurationPreviousAttributes} or null. Current geographic eligibility
         * conditions. configuration.anyOf[1] (Value): {@link
         * DeliveryZoneConfigurationPreviousAttributes}. configuration.anyOf[2] (Value): null.
         * created_at (Optional): string or null. Time the zone was created. created_at.anyOf[1]
         * (Value): string. Time the zone was created. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". created_at.anyOf[2] (Value): null.
         * current_delivery_zone_revision_id (Optional): string or null. Immutable revision used
         * for new quotes. current_delivery_zone_revision_id.anyOf[1] (Value): string. Immutable
         * revision used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6".
         * current_delivery_zone_revision_id.anyOf[2] (Value): null. delivery_zone_id (Optional):
         * string or null. Stable delivery zone ID. delivery_zone_id.anyOf[1] (Value): string.
         * Stable delivery zone ID. Example: "dzone_01KEZF7C005RY7KGCN4M2CH5WP".
         * delivery_zone_id.anyOf[2] (Value): null. external_reference_id (Optional): string or
         * null. Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. metadata (Optional): {@link MetadataMap}
         * or null. Caller-owned metadata. metadata.anyOf[1] (Value): {@link MetadataMap}.
         * metadata.anyOf[2] (Value): null. name (Optional): string or null. Merchant-facing zone
         * name. name.anyOf[1] (Value): string. Merchant-facing zone name. name.anyOf[2] (Value):
         * null. status (Optional): string or null. Current zone lifecycle status. Value enum:
         * "active", "archived". status.anyOf[1] (Value): string. Current zone lifecycle status.
         * Value enum: "active", "archived". status.anyOf[2] (Value): null. updated_at (Optional):
         * string or null. Time the zone last changed. updated_at.anyOf[1] (Value): string. Time
         * the zone last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * updated_at.anyOf[2] (Value): null. version (Optional): integer or null.
         * Optimistic-concurrency version for zone writes. version.anyOf[1] (Value): integer.
         * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1.
         * version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Current geographic eligibility conditions. anyOf[1] (Value): {@link
             * DeliveryZoneConfigurationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "configuration"?: ((DeliveryZoneConfigurationPreviousAttributes) | (null));
            /**
             * Time the zone was created. anyOf[1] (Value): string. Time the zone was created.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Immutable revision used for new quotes. anyOf[1] (Value): string. Immutable revision
             * used for new quotes. Example: "dzoner_01KEZF7C00DF2H9VW29JN861K6". anyOf[2] (Value):
             * null.
             */
            "current_delivery_zone_revision_id"?: ((string) | (null));
            /**
             * Stable delivery zone ID. anyOf[1] (Value): string. Stable delivery zone ID. Example:
             * "dzone_01KEZF7C005RY7KGCN4M2CH5WP". anyOf[2] (Value): null.
             */
            "delivery_zone_id"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Caller-owned metadata. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value):
             * null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * Merchant-facing zone name. anyOf[1] (Value): string. Merchant-facing zone name.
             * anyOf[2] (Value): null.
             */
            "name"?: ((string) | (null));
            /**
             * Current zone lifecycle status. Value enum: "active", "archived". anyOf[1] (Value):
             * string. Current zone lifecycle status. Value enum: "active", "archived". anyOf[2]
             * (Value): null.
             */
            "status"?: (("active" | "archived" | (string & {})) | (null));
            /**
             * Time the zone last changed. anyOf[1] (Value): string. Time the zone last changed.
             * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Optimistic-concurrency version for zone writes. anyOf[1] (Value): integer.
             * Optimistic-concurrency version for zone writes. Format: uint64. minimum: 1. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "delivery_zone.updated". */
    "event_type"?: "delivery_zone.updated";
});
export type DeliveryZonesCreateParams = (InputValue<CreateDeliveryZoneRequestInput>)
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
export type DeliveryZonesDeleteParams = DeliveryLocationSetsDeleteParams;
export type DeliveryZonesGetParams = DisputesAcceptParams;
export type DeliveryZonesListParams = {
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
     * Search across delivery_zone_id, name, and external_reference_id. Text fields match any part
     * of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the
     * start and need the type prefix, such as dzone_01. maxLength: 255.
     */
    "query"?: InputValue<string>;
    /**
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /**
     * Filter by status. Omitted, the list leaves out archived rows; name archived to include them.
     * Values are trimmed and deduplicated in first-seen order; empty or unknown entries are
     * rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "active",
     * "archived". Value enum: "active", "archived". anyOf[1] (Value): Array of string. minItems:
     * 1. [] enum: "active", "archived". anyOf[1][] (Value): string. Value enum: "active",
     * "archived". anyOf[2] (Value): string. Value enum: "active", "archived".
     */
    "status"?: InputValue<("active" | "archived") | readonly ("active" | "archived")[]>;
    /**
     * Filter by an active current method that references this resource. pattern:
     * ^dmet_[0-9A-HJKMNP-TV-Z]{26}$. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
     */
    "delivery_method_id"?: InputValue<string>;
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
export type DeliveryZonesUpdateParams = (UpdateDeliveryZoneRequestInput)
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
/** A demo session with its sandbox, API key, and expiry. */
export type DemoSession = {
    /**
     * The test API key for the session's sandbox. It expires when the session does. The API key
     * issued for a demo session, with its `secret_key` and the scopes it grants.
     */
    "api_key": DemoSessionAPIKey;
    /**
     * Unique identifier for this demo session, prefixed `demo_`. Example:
     * "demo_01KEZF7C001S0675NAS5BPBS0V".
     */
    "demo_session_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "expires_at": string;
    /** ID of the sandbox this resource belongs to. Example: "test_01KEZF7C00JC77HTMTB2XHNPE0". */
    "sandbox_id": string;
};
/** The API key issued for a demo session, with its `secret_key` and the scopes it grants. */
export type DemoSessionAPIKey = {
    /**
     * The scopes the key holds: read products, read and write customers, and read and write
     * orders. The same set for every demo session. [] enum: "accounts.api_keys.read",
     * "accounts.api_keys.write", "accounts.devices.read", "accounts.devices.write",
     * "accounts.workload_identities.read", "accounts.workload_identities.write", "analytics.read",
     * "checkouts.checkout_sessions.read", "checkouts.checkout_sessions.write",
     * "checkouts.payment_links.read", "checkouts.payment_links.write", "checkouts.shops.read",
     * "checkouts.shops.write", "commerce.bundles.read", "commerce.bundles.write",
     * "commerce.catalog.read", "commerce.catalog.write", "commerce.credit_notes.read",
     * "commerce.credit_notes.write", "commerce.delivery.read", "commerce.delivery.write",
     * "commerce.gift_cards.adjustments.write", "commerce.gift_cards.read",
     * "commerce.gift_cards.redemptions.write", "commerce.gift_cards.secrets.write",
     * "commerce.gift_cards.write", "commerce.inventory.allocation.write",
     * "commerce.inventory.policies.write", "commerce.inventory.read", "commerce.inventory.write",
     * "commerce.invoices.read", "commerce.invoices.write", "commerce.license_keys.read",
     * "commerce.license_keys.secrets.write", "commerce.license_keys.write",
     * "commerce.loyalty.points.write", "commerce.loyalty.read", "commerce.loyalty.write",
     * "commerce.orders.read", "commerce.orders.write", "commerce.products.read",
     * "commerce.products.write", "commerce.promotions.read", "commerce.promotions.write",
     * "commerce.refunds.read", "commerce.refunds.tax_overrides.write", "commerce.refunds.write",
     * "commerce.returns.operations.write", "commerce.returns.policies.write",
     * "commerce.returns.read", "commerce.returns.reasons.write",
     * "commerce.returns.resolutions.write", "commerce.returns.write",
     * "commerce.subscription_plans.read", "commerce.subscription_plans.write",
     * "commerce.subscriptions.read", "commerce.subscriptions.write", "commerce.tickets.read",
     * "commerce.tickets.write", "customers.read", "customers.sessions.write", "customers.write",
     * "developer.merchant_signups.read", "developer.merchant_signups.write",
     * "developer.partner_apps.read", "developer.partner_apps.write",
     * "developer.request_logs.read", "developer.request_logs.self.read",
     * "developer.resource_timelines.read", "developer.sandboxes.read",
     * "developer.sandboxes.write", "developer.test_clocks.read", "developer.test_clocks.write",
     * "merchant_billing.read", "merchants.account_sessions.write", "merchants.locations.read",
     * "merchants.locations.write", "merchants.onboarding.read", "merchants.onboarding.write",
     * "merchants.profile.read", "merchants.profile.write",
     * "money_movement.balance_transactions.read", "money_movement.balances.read",
     * "money_movement.payment_splits.read", "money_movement.payout_settings.read",
     * "money_movement.payout_settings.write", "money_movement.payouts.read",
     * "money_movement.payouts.write", "money_movement.platform_fees.read",
     * "payments.disputes.read", "payments.disputes.write", "payments.payment_intents.read",
     * "payments.payment_intents.write", "payments.payment_method_domains.read",
     * "payments.payment_method_domains.write", "payments.payment_methods.read",
     * "payments.payment_methods.write", "payments.readers.read", "payments.readers.write",
     * "reports.read", "reports.write", "risk.controls.write", "risk.read", "risk.reviews.write",
     * "settings.read", "settings.write", "webhooks.read", "webhooks.write". [] (Value): string.
     * Value enum: "accounts.api_keys.read", "accounts.api_keys.write", "accounts.devices.read",
     * "accounts.devices.write", "accounts.workload_identities.read",
     * "accounts.workload_identities.write", "analytics.read", "checkouts.checkout_sessions.read",
     * "checkouts.checkout_sessions.write", "checkouts.payment_links.read",
     * "checkouts.payment_links.write", "checkouts.shops.read", "checkouts.shops.write",
     * "commerce.bundles.read", "commerce.bundles.write", "commerce.catalog.read",
     * "commerce.catalog.write", "commerce.credit_notes.read", "commerce.credit_notes.write",
     * "commerce.delivery.read", "commerce.delivery.write",
     * "commerce.gift_cards.adjustments.write", "commerce.gift_cards.read",
     * "commerce.gift_cards.redemptions.write", "commerce.gift_cards.secrets.write",
     * "commerce.gift_cards.write", "commerce.inventory.allocation.write",
     * "commerce.inventory.policies.write", "commerce.inventory.read", "commerce.inventory.write",
     * "commerce.invoices.read", "commerce.invoices.write", "commerce.license_keys.read",
     * "commerce.license_keys.secrets.write", "commerce.license_keys.write",
     * "commerce.loyalty.points.write", "commerce.loyalty.read", "commerce.loyalty.write",
     * "commerce.orders.read", "commerce.orders.write", "commerce.products.read",
     * "commerce.products.write", "commerce.promotions.read", "commerce.promotions.write",
     * "commerce.refunds.read", "commerce.refunds.tax_overrides.write", "commerce.refunds.write",
     * "commerce.returns.operations.write", "commerce.returns.policies.write",
     * "commerce.returns.read", "commerce.returns.reasons.write",
     * "commerce.returns.resolutions.write", "commerce.returns.write",
     * "commerce.subscription_plans.read", "commerce.subscription_plans.write",
     * "commerce.subscriptions.read", "commerce.subscriptions.write", "commerce.tickets.read",
     * "commerce.tickets.write", "customers.read", "customers.sessions.write", "customers.write",
     * "developer.merchant_signups.read", "developer.merchant_signups.write",
     * "developer.partner_apps.read", "developer.partner_apps.write",
     * "developer.request_logs.read", "developer.request_logs.self.read",
     * "developer.resource_timelines.read", "developer.sandboxes.read",
     * "developer.sandboxes.write", "developer.test_clocks.read", "developer.test_clocks.write",
     * "merchant_billing.read", "merchants.account_sessions.write", "merchants.locations.read",
     * "merchants.locations.write", "merchants.onboarding.read", "merchants.onboarding.write",
     * "merchants.profile.read", "merchants.profile.write",
     * "money_movement.balance_transactions.read", "money_movement.balances.read",
     * "money_movement.payment_splits.read", "money_movement.payout_settings.read",
     * "money_movement.payout_settings.write", "money_movement.payouts.read",
     * "money_movement.payouts.write", "money_movement.platform_fees.read",
     * "payments.disputes.read", "payments.disputes.write", "payments.payment_intents.read",
     * "payments.payment_intents.write", "payments.payment_method_domains.read",
     * "payments.payment_method_domains.write", "payments.payment_methods.read",
     * "payments.payment_methods.write", "payments.readers.read", "payments.readers.write",
     * "reports.read", "reports.write", "risk.controls.write", "risk.read", "risk.reviews.write",
     * "settings.read", "settings.write", "webhooks.read", "webhooks.write".
     */
    "scopes": Array<"accounts.api_keys.read"
        | "accounts.api_keys.write"
        | "accounts.devices.read"
        | "accounts.devices.write"
        | "accounts.workload_identities.read"
        | "accounts.workload_identities.write"
        | "analytics.read"
        | "checkouts.checkout_sessions.read"
        | "checkouts.checkout_sessions.write"
        | "checkouts.payment_links.read"
        | "checkouts.payment_links.write"
        | "checkouts.shops.read"
        | "checkouts.shops.write"
        | "commerce.bundles.read"
        | "commerce.bundles.write"
        | "commerce.catalog.read"
        | "commerce.catalog.write"
        | "commerce.credit_notes.read"
        | "commerce.credit_notes.write"
        | "commerce.delivery.read"
        | "commerce.delivery.write"
        | "commerce.gift_cards.adjustments.write"
        | "commerce.gift_cards.read"
        | "commerce.gift_cards.redemptions.write"
        | "commerce.gift_cards.secrets.write"
        | "commerce.gift_cards.write"
        | "commerce.inventory.allocation.write"
        | "commerce.inventory.policies.write"
        | "commerce.inventory.read"
        | "commerce.inventory.write"
        | "commerce.invoices.read"
        | "commerce.invoices.write"
        | "commerce.license_keys.read"
        | "commerce.license_keys.secrets.write"
        | "commerce.license_keys.write"
        | "commerce.loyalty.points.write"
        | "commerce.loyalty.read"
        | "commerce.loyalty.write"
        | "commerce.orders.read"
        | "commerce.orders.write"
        | "commerce.products.read"
        | "commerce.products.write"
        | "commerce.promotions.read"
        | "commerce.promotions.write"
        | "commerce.refunds.read"
        | "commerce.refunds.tax_overrides.write"
        | "commerce.refunds.write"
        | "commerce.returns.operations.write"
        | "commerce.returns.policies.write"
        | "commerce.returns.read"
        | "commerce.returns.reasons.write"
        | "commerce.returns.resolutions.write"
        | "commerce.returns.write"
        | "commerce.subscription_plans.read"
        | "commerce.subscription_plans.write"
        | "commerce.subscriptions.read"
        | "commerce.subscriptions.write"
        | "commerce.tickets.read"
        | "commerce.tickets.write"
        | "customers.read"
        | "customers.sessions.write"
        | "customers.write"
        | "developer.merchant_signups.read"
        | "developer.merchant_signups.write"
        | "developer.partner_apps.read"
        | "developer.partner_apps.write"
        | "developer.request_logs.read"
        | "developer.request_logs.self.read"
        | "developer.resource_timelines.read"
        | "developer.sandboxes.read"
        | "developer.sandboxes.write"
        | "developer.test_clocks.read"
        | "developer.test_clocks.write"
        | "merchant_billing.read"
        | "merchants.account_sessions.write"
        | "merchants.locations.read"
        | "merchants.locations.write"
        | "merchants.onboarding.read"
        | "merchants.onboarding.write"
        | "merchants.profile.read"
        | "merchants.profile.write"
        | "money_movement.balance_transactions.read"
        | "money_movement.balances.read"
        | "money_movement.payment_splits.read"
        | "money_movement.payout_settings.read"
        | "money_movement.payout_settings.write"
        | "money_movement.payouts.read"
        | "money_movement.payouts.write"
        | "money_movement.platform_fees.read"
        | "payments.disputes.read"
        | "payments.disputes.write"
        | "payments.payment_intents.read"
        | "payments.payment_intents.write"
        | "payments.payment_method_domains.read"
        | "payments.payment_method_domains.write"
        | "payments.payment_methods.read"
        | "payments.payment_methods.write"
        | "payments.readers.read"
        | "payments.readers.write"
        | "reports.read"
        | "reports.write"
        | "risk.controls.write"
        | "risk.read"
        | "risk.reviews.write"
        | "settings.read"
        | "settings.write"
        | "webhooks.read"
        | "webhooks.write"
        | (string & {})>;
    /**
     * The test secret key, sent as a Bearer token. It expires with the session, and a demo session
     * key can call only a small set of customer, product, and order routes even within its scopes.
     */
    "secret_key": string;
};
/** A response containing `DemoSession` data. */
export type DemoSessionResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A demo session with its
     * sandbox, API key, and expiry.
     */
    "data": DemoSession;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
export type DemoSessionsCreateParams = (InputValue<CreateDemoSessionRequestInput> | {
    "template"?: never;
})
    & {
    /**
     * Challenge token from Flint's hosted bot check on the page that offers the demo. Flint
     * identifies the demo client by its IP address.
     */
    "Flint-Challenge-Token": InputValue<string>;
};
export type DemoSessionsResetParams = (InputValue<ResetDemoSessionRequestInput> | {
    "template"?: never;
})
    & {
    /**
     * Challenge token from Flint's hosted bot check on the page that offers the demo. Flint
     * identifies the demo client by its IP address.
     */
    "Flint-Challenge-Token": InputValue<string>;
};
/** Takes stock off the origin location and puts it in transit. */
export type DepartInventoryTransferRequest = {
    /** Transfer version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * Transfer lines this action changes, each with a cumulative target. 1 to 100 lines. minItems:
     * 1. maxItems: 100. [] (Value): object. [].inventory_transfer_line_id (Required): string.
     * Transfer line this action changes. minLength: 1. Example:
     * "invtrln_01KEZF7C00CK297J6QVV5J0PFV". [].target_departed_quantity (Required): integer.
     * Cumulative quantity that should have departed the origin. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. minimum: 0.
     */
    "lines": Array<{
        /**
         * Transfer line this action changes. minLength: 1. Example:
         * "invtrln_01KEZF7C00CK297J6QVV5J0PFV".
         */
        "inventory_transfer_line_id": string;
        /**
         * Cumulative quantity that should have departed the origin. Whole-number quantity;
         * fractional quantities are not supported. Format: int64. minimum: 0.
         */
        "target_departed_quantity": number;
    }>;
    /**
     * When and where the stock moved. Optional; when omitted, the movements record the time Flint
     * received the command as occurred_at and a null source_system. Where and when an inventory
     * event happened: the source system, external actor, and time.
     */
    "provenance"?: InventoryProvenanceRequest;
};
/** Takes stock off the origin location and puts it in transit. */
export type DepartInventoryTransferRequestInput = {
    /** Transfer version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * Transfer lines this action changes, each with a cumulative target. 1 to 100 lines. minItems:
     * 1. maxItems: 100. [] (Value): object. [].inventory_transfer_line_id (Required): string.
     * Transfer line this action changes. minLength: 1. Example:
     * "invtrln_01KEZF7C00CK297J6QVV5J0PFV". [].target_departed_quantity (Required): integer.
     * Cumulative quantity that should have departed the origin. Whole-number quantity; fractional
     * quantities are not supported. Format: int64. minimum: 0.
     */
    "lines": Array<{
        /**
         * Transfer line this action changes. minLength: 1. Example:
         * "invtrln_01KEZF7C00CK297J6QVV5J0PFV".
         */
        "inventory_transfer_line_id": string;
        /**
         * Cumulative quantity that should have departed the origin. Whole-number quantity;
         * fractional quantities are not supported. Format: int64. minimum: 0.
         */
        "target_departed_quantity": number;
    }>;
    /**
     * When and where the stock moved. Optional; when omitted, the movements record the time Flint
     * received the command as occurred_at and a null source_system. Where and when an inventory
     * event happened: the source system, external actor, and time.
     */
    "provenance"?: InventoryProvenanceRequestInput;
};
/**
 * A device registered to the merchant account by hardware fingerprint, optionally assigned to a
 * location. Registering a device doesn't take payments; a reader does.
 */
export type Device = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** Stable identifier of the device. Example: "dev_01KEZF7C0051ZP8MZSGHP989F6". */
    "device_id": string;
    /**
     * Identifier of the physical hardware, compared exactly. Only one active device can hold a
     * fingerprint. Archiving the device releases it, so the field is omitted on archived devices
     * and a new device can register the same hardware.
     */
    "hardware_fingerprint"?: string;
    /**
     * The Location the device is assigned to. Omitted when it has none. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id"?: string;
    /** The merchant that owns the device. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /** Name you gave the device. */
    "name": string;
    /** Whether the device is in use or retired. Value enum: "active", "archived". */
    "status": "active" | "archived" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Starts at 1 and goes up with each update and on archive. Send it as `expected_version` to
     * apply an update only if nothing changed. Format: uint64. minimum: 1.
     */
    "version": number;
};
